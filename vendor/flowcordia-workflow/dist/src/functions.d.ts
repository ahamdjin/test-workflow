import type { JsonObject, JsonValue, WorkflowNode } from "./types.js";
export declare const CURRENT_WORKFLOW_FUNCTION_CATALOG_VERSION: "0.1";
export interface WorkflowFunctionCodeReference {
    path: string;
    exportName: string;
}
export interface WorkflowFunctionFixture {
    id: string;
    name: string;
    description?: string;
    input: JsonObject;
    mockOutput: JsonObject;
}
export interface WorkflowFunctionDefinition {
    id: string;
    name: string;
    description?: string;
    codeReference: WorkflowFunctionCodeReference;
    inputSchema: JsonObject;
    outputSchema: JsonObject;
    fixtures?: WorkflowFunctionFixture[];
}
export interface WorkflowFunctionCatalog {
    schemaVersion: typeof CURRENT_WORKFLOW_FUNCTION_CATALOG_VERSION;
    functions: WorkflowFunctionDefinition[];
}
export type WorkflowFunctionCatalogIssueCode = "invalid_json" | "invalid_type" | "required" | "unknown_property" | "invalid_value" | "duplicate_id";
export interface WorkflowFunctionCatalogIssue {
    code: WorkflowFunctionCatalogIssueCode;
    message: string;
    path: ReadonlyArray<string | number>;
    functionId?: string;
}
export type WorkflowFunctionCatalogValidationResult = {
    success: true;
    catalog: WorkflowFunctionCatalog;
    issues: [];
} | {
    success: false;
    issues: WorkflowFunctionCatalogIssue[];
};
export declare function isWorkflowCodeReferencePath(path: string): boolean;
export declare function isWorkflowFunctionCodeReferencePath(path: string): boolean;
export declare function isWorkflowCodeExportName(value: string): boolean;
export type WorkflowFunctionFixtureResolution = {
    success: true;
    mockOutput: JsonObject;
} | {
    success: false;
    code: "invalid_target" | "function_mismatch" | "fixture_not_found" | "input_mismatch";
    message: string;
};
export declare function resolveWorkflowFunctionFixture(input: {
    catalog: WorkflowFunctionCatalog;
    node: WorkflowNode;
    fixtureId: string;
    payload: JsonValue;
}): WorkflowFunctionFixtureResolution;
export declare function parseWorkflowFunctionCatalog(input: unknown): WorkflowFunctionCatalogValidationResult;
export declare function validateWorkflowFunctionDefinition(definition: unknown): WorkflowFunctionCatalogIssue[];
