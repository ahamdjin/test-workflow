import type { JsonObject } from "./types.js";
export declare const FLOWCORDIA_APPROVAL_MIN_TIMEOUT_SECONDS = 60;
export declare const FLOWCORDIA_APPROVAL_MAX_TIMEOUT_SECONDS: number;
export declare const FLOWCORDIA_APPROVAL_MAX_PROMPT_LENGTH = 500;
export declare const FLOWCORDIA_APPROVAL_MAX_INSTRUCTION_LENGTH = 2000;
export declare const FLOWCORDIA_APPROVAL_MAX_COMMENT_LENGTH = 2000;
export declare const FLOWCORDIA_APPROVAL_MIN_POLICY_SECONDS = 60;
export interface FlowcordiaApprovalConfiguration extends JsonObject {
    prompt: string;
    instruction: string;
    timeoutSeconds: number;
    requireComment: boolean;
    reminderAfterSeconds: number | null;
    escalationAfterSeconds: number | null;
}
export interface FlowcordiaApprovalResult extends JsonObject {
    decision: "approved" | "rejected";
    comment: string | null;
    decidedAt: string;
}
export type FlowcordiaApprovalConfigurationResult = {
    success: true;
    configuration: FlowcordiaApprovalConfiguration;
} | {
    success: false;
    issues: Array<{
        path: string;
        message: string;
    }>;
};
export type FlowcordiaApprovalResultParseResult = {
    success: true;
    result: FlowcordiaApprovalResult;
} | {
    success: false;
    message: string;
};
export declare function parseFlowcordiaApprovalConfiguration(value: JsonObject): FlowcordiaApprovalConfigurationResult;
export declare function parseFlowcordiaApprovalResult(value: unknown): FlowcordiaApprovalResultParseResult;
