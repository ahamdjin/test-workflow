import type { WorkflowRuntimePolicy } from "./types.js";
export declare const FLOWCORDIA_MACHINE_PRESETS: readonly ["micro", "small-1x", "small-2x", "medium-1x", "medium-2x", "large-1x", "large-2x"];
export declare const FLOWCORDIA_MAX_DURATION_SECONDS = 2147483646;
export declare const FLOWCORDIA_MAX_RETRY_TIMEOUT_MS = 86400000;
export declare const FLOWCORDIA_MAX_RETRY_ATTEMPTS = 10;
export declare const FLOWCORDIA_MAX_RETRY_FACTOR = 10;
export declare const FLOWCORDIA_QUEUE_PATTERN: RegExp;
export type FlowcordiaExecutionPolicyIssueCode = "invalid_queue" | "unsupported_machine" | "invalid_duration" | "unsupported_concurrency" | "invalid_attempts" | "invalid_retry_timeout" | "invalid_retry_factor" | "invalid_retry_order";
export interface FlowcordiaExecutionPolicyIssue {
    code: FlowcordiaExecutionPolicyIssueCode;
    message: string;
}
export declare function isFlowcordiaMachinePreset(value: string): value is (typeof FLOWCORDIA_MACHINE_PRESETS)[number];
export declare function validateFlowcordiaExecutionPolicy(runtime: WorkflowRuntimePolicy | undefined): FlowcordiaExecutionPolicyIssue[];
