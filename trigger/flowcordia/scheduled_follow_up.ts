import { metadata, schedules, wait } from "@trigger.dev/sdk";
import { createTriggerRuntimeAdapters, executeFlowcordiaWorkflow } from "@flowcordia/runtime";
import type { WorkflowDefinition, JsonObject, JsonValue } from "@flowcordia/workflow";

const workflow = {
  "description": "Run every weekday, wait durably for one minute, and return the scheduled payload.",
  "edges": [
    {
      "id": "schedule_trigger_to_durable_wait",
      "source": "schedule_trigger",
      "target": "durable_wait"
    },
    {
      "id": "durable_wait_to_output",
      "source": "durable_wait",
      "target": "output"
    }
  ],
  "id": "scheduled_follow_up",
  "labels": [
    "example",
    "schedule"
  ],
  "name": "Scheduled follow-up",
  "nodes": [
    {
      "configuration": {
        "cron": "0 9 * * 1-5",
        "timezone": "UTC"
      },
      "id": "schedule_trigger",
      "kind": "trigger",
      "name": "Weekday schedule",
      "operation": "trigger.schedule",
      "position": {
        "x": 80,
        "y": 180
      }
    },
    {
      "configuration": {
        "durationSeconds": 60
      },
      "id": "durable_wait",
      "kind": "control",
      "name": "Wait one minute",
      "operation": "control.wait",
      "position": {
        "x": 390,
        "y": 180
      }
    },
    {
      "configuration": {},
      "id": "output",
      "kind": "output",
      "name": "Return scheduled output",
      "operation": "output.return",
      "position": {
        "x": 720,
        "y": 180
      }
    }
  ],
  "schemaVersion": "0.1"
} as WorkflowDefinition;
const createAdapters = (flowcordiaRunId: string) => createTriggerRuntimeAdapters({
  codeHandlers: {  },
  wait: async (durationSeconds) => { await wait.for({ seconds: durationSeconds }); },
  authorizeHttp: (url) => {
    const origins = new Set((process.env.FLOWCORDIA_HTTP_ORIGIN_ALLOWLIST ?? "")
      .split(",").map((origin) => origin.trim().toLowerCase().replace(/\/$/, "")).filter(Boolean));
    const legacyHosts = new Set((process.env.FLOWCORDIA_HTTP_HOST_ALLOWLIST ?? "")
      .split(",").map((host) => host.trim().toLowerCase()).filter(Boolean));
    const legacyStandardHttps = url.protocol === "https:" && url.port === ""
      && legacyHosts.has(url.hostname.toLowerCase());
    return url.protocol === "https:"
      && (origins.has(url.origin.toLowerCase()) || legacyStandardHttps);
  },
  resolveCredential: async (reference) => {
    const bindings: Record<string, string> = {};
    const environmentName = bindings[reference];
    if (!environmentName) throw new Error(`Credential reference "${reference}" is not bound.`);
    const raw = process.env[environmentName];
    if (!raw) throw new Error(`Credential environment "${environmentName}" is unavailable.`);
    const value = JSON.parse(raw) as unknown;
    if (!value || typeof value !== "object" || Array.isArray(value))
      throw new Error(`Credential environment "${environmentName}" must contain a JSON object.`);
    return value as JsonObject;
  },
});

export const scheduled_follow_upTask = schedules.task({
  id: "flowcordia-scheduled_follow_up",
  cron: {
    pattern: "0 9 * * 1-5",
    timezone: "UTC",
    environments: ["PRODUCTION"],
  },
  run: async (payload, { ctx }) => {
    const flowcordiaNodeStates: Record<string, { operation: string; status: string }> = {};
    const adapters = createAdapters(ctx.run.id);
    const flowcordiaPayload = JSON.parse(JSON.stringify(payload)) as JsonValue;
    const result = await executeFlowcordiaWorkflow(workflow, flowcordiaPayload, adapters, {
      onTrace: async (trace) => {
        flowcordiaNodeStates[trace.nodeId] = {
          operation: trace.operation,
          status: trace.status,
        };
        metadata.set("flowcordia", {
          schemaVersion: "0.1",
          workflowId: workflow.id,
          nodes: flowcordiaNodeStates,
          updatedAt: new Date().toISOString(),
        });
      },
    });
    if (!result.success) throw new Error(result.traces.at(-1)?.message ?? "Flowcordia workflow failed.");
    return result.output;
  },
});
