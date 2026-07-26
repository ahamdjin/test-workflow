import type { JsonObject } from "./types.js";
export declare const FLOWCORDIA_HTTP_METHODS: readonly ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"];
export declare const FLOWCORDIA_HTTP_BODY_MODES: readonly ["input", "none"];
export declare const FLOWCORDIA_HTTP_RESPONSE_MODES: readonly ["auto", "json", "text", "none"];
export declare const FLOWCORDIA_HTTP_DEFAULT_TIMEOUT_SECONDS = 30;
export declare const FLOWCORDIA_HTTP_MAX_TIMEOUT_SECONDS = 300;
export declare const FLOWCORDIA_HTTP_DEFAULT_MAX_RESPONSE_BYTES = 1048576;
export declare const FLOWCORDIA_HTTP_MAX_RESPONSE_BYTES = 5242880;
export type FlowcordiaHttpMethod = (typeof FLOWCORDIA_HTTP_METHODS)[number];
export type FlowcordiaHttpBodyMode = (typeof FLOWCORDIA_HTTP_BODY_MODES)[number];
export type FlowcordiaHttpResponseMode = (typeof FLOWCORDIA_HTTP_RESPONSE_MODES)[number];
export interface FlowcordiaHttpConfiguration extends JsonObject {
    method: FlowcordiaHttpMethod;
    url: string;
    bodyMode: FlowcordiaHttpBodyMode;
    responseMode: FlowcordiaHttpResponseMode;
    timeoutSeconds: number;
    maxResponseBytes: number;
}
export type FlowcordiaHttpConfigurationIssueCode = "invalid_type" | "unknown_field" | "invalid_method" | "invalid_url" | "invalid_body_mode" | "invalid_response_mode" | "invalid_timeout" | "invalid_response_limit";
export interface FlowcordiaHttpConfigurationIssue {
    code: FlowcordiaHttpConfigurationIssueCode;
    field?: string;
    message: string;
}
export type FlowcordiaHttpConfigurationResult = {
    success: true;
    configuration: FlowcordiaHttpConfiguration;
    issues: [];
} | {
    success: false;
    issues: FlowcordiaHttpConfigurationIssue[];
};
export declare function parseFlowcordiaHttpConfiguration(input: unknown): FlowcordiaHttpConfigurationResult;
