import { metadata, task, wait } from "@trigger.dev/sdk";
import { createTriggerRuntimeAdapters, executeFlowcordiaWorkflow } from "@flowcordia/runtime";
import type { WorkflowDefinition, JsonObject, JsonValue } from "@flowcordia/workflow";

const workflow = {
  "description": "Start manually and return the workflow input unchanged.",
  "edges": [
    {
      "id": "manual_trigger_to_output",
      "source": "manual_trigger",
      "target": "output"
    }
  ],
  "id": "manual_echo",
  "labels": [
    "example",
    "manual"
  ],
  "name": "Manual echo",
  "nodes": [
    {
      "configuration": {},
      "id": "manual_trigger",
      "kind": "trigger",
      "name": "Manual trigger",
      "operation": "trigger.manual",
      "position": {
        "x": 120,
        "y": 180
      }
    },
    {
      "configuration": {},
      "id": "output",
      "kind": "output",
      "name": "Return output",
      "operation": "output.return",
      "position": {
        "x": 460,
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

export const manual_echoTask = task({
  id: "flowcordia-manual_echo",
  run: async (payload: JsonValue, { ctx }) => {
    const flowcordiaNodeStates: Record<string, { operation: string; status: string }> = {};
    const adapters = createAdapters(ctx.run.id);
    const result = await executeFlowcordiaWorkflow(workflow, payload, adapters, {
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
