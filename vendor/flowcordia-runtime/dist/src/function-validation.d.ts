import { type JsonObject } from "@flowcordia/workflow";
import type { FlowcordiaCodeHandler } from "./types.js";
export declare const FLOWCORDIA_FUNCTION_VALIDATION_SCHEMA_VERSION: "0.1";
export declare const DEFAULT_MAX_FUNCTION_VALIDATION_CASES = 200;
export declare const DEFAULT_MAX_FUNCTION_VALIDATION_BYTES: number;
export interface FlowcordiaFunctionValidationCase {
    functionId: string;
    fixtureId: string;
    input: JsonObject;
    expectedOutput: JsonObject;
}
export interface FlowcordiaFunctionValidationSuite {
    schemaVersion: typeof FLOWCORDIA_FUNCTION_VALIDATION_SCHEMA_VERSION;
    workflowId: string;
    proposalId: string;
    headSha: string;
    suiteDigest: string;
    cases: FlowcordiaFunctionValidationCase[];
}
export type FlowcordiaFunctionValidationSuiteContent = Omit<FlowcordiaFunctionValidationSuite, "suiteDigest">;
export interface FlowcordiaFunctionValidationDefinition {
    inputSchema: JsonObject;
    outputSchema: JsonObject;
    handler: FlowcordiaCodeHandler;
}
export type FlowcordiaFunctionValidationFailureCode = "function_not_deployed" | "invalid_input" | "invalid_expected_output" | "execution_failed" | "invalid_output" | "output_mismatch";
export interface FlowcordiaFunctionValidationCaseResult {
    functionId: string;
    fixtureId: string;
    status: "PASSED" | "FAILED";
    code?: FlowcordiaFunctionValidationFailureCode;
}
export interface FlowcordiaFunctionValidationResult {
    success: boolean;
    workflowId: string;
    proposalId: string;
    headSha: string;
    suiteDigest: string;
    passedCount: number;
    failedCount: number;
    cases: FlowcordiaFunctionValidationCaseResult[];
    failureCode?: "invalid_suite";
}
export interface FlowcordiaFunctionValidationOptions {
    maxCases?: number;
    maxBytes?: number;
    signal?: AbortSignal;
    onCase?(result: FlowcordiaFunctionValidationCaseResult): Promise<void> | void;
}
export declare function flowcordiaFunctionValidationSuiteDigest(value: FlowcordiaFunctionValidationSuiteContent): string;
export declare function validateFlowcordiaFunctionValidationSuite(value: unknown, options?: Pick<FlowcordiaFunctionValidationOptions, "maxCases" | "maxBytes">): string[];
export declare function executeFlowcordiaFunctionValidationSuite(value: unknown, definitions: Readonly<Record<string, FlowcordiaFunctionValidationDefinition>>, options?: FlowcordiaFunctionValidationOptions): Promise<FlowcordiaFunctionValidationResult>;
