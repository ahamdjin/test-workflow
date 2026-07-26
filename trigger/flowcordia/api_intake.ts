import { metadata, task, wait } from "@trigger.dev/sdk";
import { createTriggerRuntimeAdapters, executeFlowcordiaWorkflow } from "@flowcordia/runtime";
import type { WorkflowDefinition, JsonObject, JsonValue } from "@flowcordia/workflow";

const workflow = {
  "description": "Normalize an authenticated API request into a reviewed output shape.",
  "edges": [
    {
      "id": "api_trigger_to_normalize_payload",
      "source": "api_trigger",
      "target": "normalize_payload"
    },
    {
      "id": "normalize_payload_to_output",
      "source": "normalize_payload",
      "target": "output"
    }
  ],
  "id": "api_intake",
  "labels": [
    "example",
    "api"
  ],
  "name": "API intake",
  "nodes": [
    {
      "configuration": {},
      "id": "api_trigger",
      "kind": "trigger",
      "name": "Authenticated API",
      "operation": "trigger.api",
      "position": {
        "x": 80,
        "y": 180
      }
    },
    {
      "configuration": {
        "entries": [
          {
            "required": true,
            "source": "",
            "target": "payload"
          },
          {
            "target": "template",
            "value": "api_intake"
          }
        ],
        "mode": "replace"
      },
      "id": "normalize_payload",
      "kind": "control",
      "name": "Normalize payload",
      "operation": "data.map",
      "position": {
        "x": 390,
        "y": 180
      }
    },
    {
      "configuration": {},
      "id": "output",
      "kind": "output",
      "name": "Return normalized output",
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

export const api_intakeTask = task({
  id: "flowcordia-api_intake",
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
