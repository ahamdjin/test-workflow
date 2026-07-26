import type { WorkflowStudioNodeCapability, WorkflowStudioNodeCatalogCategory } from "./catalog.js";
import type { JsonObject, WorkflowNodeKind } from "./types.js";
export declare const CURRENT_WORKFLOW_NODE_PACKAGE_VERSION: "0.1";
export type WorkflowNodePackageCapability = WorkflowStudioNodeCapability | "network_access";
export type WorkflowNodePackageCredentialType = "api_key" | "oauth2" | "basic" | "custom_headers";
export interface WorkflowNodePackageCredentialDefinition {
    id: string;
    label: string;
    type: WorkflowNodePackageCredentialType;
    scope: "project_environment";
}
export interface WorkflowNodePackageRuntimeReference {
    type: "repository";
    path: string;
    exportName: string;
}
export interface WorkflowNodePackageOperation {
    id: string;
    catalogVersion: number;
    label: string;
    description: string;
    category: WorkflowStudioNodeCatalogCategory;
    kind: WorkflowNodeKind;
    operation: string;
    runtime: WorkflowNodePackageRuntimeReference;
    configurationSchema: JsonObject;
    inputSchema: JsonObject;
    outputSchema: JsonObject;
    capabilities: WorkflowNodePackageCapability[];
    credentials?: WorkflowNodePackageCredentialDefinition[];
    network?: {
        origins: string[];
    };
}
export interface WorkflowNodePackageManifest {
    schemaVersion: typeof CURRENT_WORKFLOW_NODE_PACKAGE_VERSION;
    package: {
        id: string;
        version: string;
        name: string;
        description?: string;
    };
    publisher: {
        id: string;
        name: string;
        url?: string;
    };
    operations: WorkflowNodePackageOperation[];
}
export type WorkflowNodePackageIssueCode = "invalid_json" | "invalid_type" | "required" | "unknown_property" | "invalid_value" | "duplicate_id" | "capability_mismatch";
export interface WorkflowNodePackageIssue {
    code: WorkflowNodePackageIssueCode;
    message: string;
    path: ReadonlyArray<string | number>;
    operationId?: string;
}
export type WorkflowNodePackageValidationResult = {
    success: true;
    manifest: WorkflowNodePackageManifest;
    issues: [];
} | {
    success: false;
    issues: WorkflowNodePackageIssue[];
};
export declare function validateWorkflowNodePackageManifest(value: unknown): WorkflowNodePackageValidationResult;
export declare function parseWorkflowNodePackageManifest(source: string): WorkflowNodePackageValidationResult;
export declare function serializeWorkflowNodePackageManifest(manifest: WorkflowNodePackageManifest): string;
export declare function workflowNodePackageDigest(manifest: WorkflowNodePackageManifest): string;
