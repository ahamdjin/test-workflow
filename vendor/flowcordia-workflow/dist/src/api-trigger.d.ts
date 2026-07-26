import type { JsonObject, JsonValue } from "./types.js";
export declare const FLOWCORDIA_API_TRIGGER_MIN_IDEMPOTENCY_TTL_SECONDS = 60;
export declare const FLOWCORDIA_API_TRIGGER_MAX_IDEMPOTENCY_TTL_SECONDS: number;
export declare const FLOWCORDIA_API_TRIGGER_MIN_QUEUE_TTL_SECONDS = 60;
export declare const FLOWCORDIA_API_TRIGGER_MAX_QUEUE_TTL_SECONDS: number;
export declare const FLOWCORDIA_API_TRIGGER_MAX_IDEMPOTENCY_KEY_LENGTH = 256;
export declare const FLOWCORDIA_API_TRIGGER_DEFAULT_CONFIGURATION: {
    readonly requireIdempotencyKey: true;
    readonly idempotencyKeyTTLSeconds: number;
    readonly queueTTLSeconds: number;
};
export interface FlowcordiaApiTriggerConfiguration extends JsonObject {
    requireIdempotencyKey: boolean;
    idempotencyKeyTTLSeconds: number;
    queueTTLSeconds: number;
}
export type FlowcordiaApiTriggerConfigurationResult = {
    success: true;
    configuration: FlowcordiaApiTriggerConfiguration;
} | {
    success: false;
    issues: Array<{
        path: string;
        message: string;
    }>;
};
export interface FlowcordiaApiTriggerRequest extends JsonObject {
    payload: JsonValue;
    options: JsonObject;
}
export type FlowcordiaApiTriggerRequestResult = {
    success: true;
    configuration: FlowcordiaApiTriggerConfiguration;
    request: FlowcordiaApiTriggerRequest;
} | {
    success: false;
    issues: Array<{
        path: string;
        message: string;
    }>;
};
export declare function parseFlowcordiaApiTriggerConfiguration(value: JsonObject): FlowcordiaApiTriggerConfigurationResult;
export declare function buildFlowcordiaApiTriggerRequest(input: {
    configuration: JsonObject;
    payload: JsonValue;
    idempotencyKey?: string;
}): FlowcordiaApiTriggerRequestResult;
