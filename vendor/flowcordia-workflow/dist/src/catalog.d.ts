import type { JsonObject, WorkflowNodeKind } from "./types.js";
export declare const WORKFLOW_STUDIO_CATALOG_SCHEMA_VERSION: "0.1";
export declare const WORKFLOW_STUDIO_TEMPLATE_IDS: readonly ["manual_trigger", "api_trigger", "schedule_trigger", "webhook_trigger", "http_action", "data_map", "subflow", "condition", "approval", "wait", "output"];
export type WorkflowStudioTemplateId = (typeof WORKFLOW_STUDIO_TEMPLATE_IDS)[number];
export type WorkflowStudioNodeCatalogCategory = "trigger" | "action" | "logic" | "output";
export type WorkflowStudioNodeCatalogReleaseStage = "approved" | "limited";
export type WorkflowStudioNodeCapability = "structural_preview" | "live_execution" | "credential_references" | "governed_code_generation" | "production_binding";
export interface WorkflowStudioNodeTemplate {
    id: WorkflowStudioTemplateId;
    catalogId: string;
    catalogVersion: number;
    label: string;
    description: string;
    category: WorkflowStudioNodeCatalogCategory;
    releaseStage: WorkflowStudioNodeCatalogReleaseStage;
    capabilities: readonly WorkflowStudioNodeCapability[];
    kind: WorkflowNodeKind;
    operation: string;
    defaultName: string;
    defaultConfiguration: JsonObject;
    defaultInputSchema?: JsonObject;
    defaultOutputSchema?: JsonObject;
}
export declare const WORKFLOW_STUDIO_NODE_CATALOG: readonly WorkflowStudioNodeTemplate[];
export declare const WORKFLOW_STUDIO_NODE_TEMPLATES: readonly WorkflowStudioNodeTemplate[];
export declare function workflowStudioNodeCatalogEntry(templateId: WorkflowStudioTemplateId): WorkflowStudioNodeTemplate;
