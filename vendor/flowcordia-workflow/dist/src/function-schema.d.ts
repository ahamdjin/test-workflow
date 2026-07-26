import type { JsonObject, JsonValue } from "./types.js";
type Path = ReadonlyArray<string | number>;
export interface WorkflowFunctionSchemaIssue {
    code: "invalid_type" | "required" | "unknown_property" | "invalid_value" | "limit_exceeded";
    message: string;
    path: Path;
}
export interface WorkflowFunctionValueIssue {
    code: "invalid_type" | "required" | "additional_property" | "constraint";
    message: string;
    path: Path;
}
export declare function validateWorkflowFunctionSchema(value: unknown, options?: {
    requireObjectRoot?: boolean;
}): WorkflowFunctionSchemaIssue[];
export declare function validateWorkflowFunctionValue(schema: JsonObject, value: JsonValue): WorkflowFunctionValueIssue[];
export declare function formatWorkflowFunctionValuePath(path: Path): string;
export declare function createWorkflowFunctionPreviewValue(schema: JsonObject): JsonValue;
export {};
