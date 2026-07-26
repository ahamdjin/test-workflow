import type { JsonObject } from "./types.js";
export declare const FLOWCORDIA_WEBHOOK_METHODS: readonly ["GET", "POST", "PUT", "PATCH", "DELETE"];
export declare const FLOWCORDIA_WEBHOOK_SIGNATURE_HEADER: "x-flowcordia-signature";
export declare const FLOWCORDIA_WEBHOOK_TIMESTAMP_HEADER: "x-flowcordia-timestamp";
export declare const FLOWCORDIA_WEBHOOK_DELIVERY_HEADER: "x-flowcordia-delivery";
export declare const FLOWCORDIA_WEBHOOK_DEFAULT_MAX_BODY_BYTES = 1048576;
export declare const FLOWCORDIA_WEBHOOK_MAX_BODY_BYTES = 5242880;
export declare const FLOWCORDIA_WEBHOOK_DEFAULT_TIMESTAMP_TOLERANCE_SECONDS = 300;
export declare const FLOWCORDIA_WEBHOOK_MIN_TIMESTAMP_TOLERANCE_SECONDS = 30;
export declare const FLOWCORDIA_WEBHOOK_MAX_TIMESTAMP_TOLERANCE_SECONDS = 900;
export type FlowcordiaWebhookMethod = (typeof FLOWCORDIA_WEBHOOK_METHODS)[number];
export interface FlowcordiaWebhookConfiguration {
    method: FlowcordiaWebhookMethod;
    path: string;
    maxBodyBytes: number;
    timestampToleranceSeconds: number;
}
export interface FlowcordiaWebhookBinding {
    configuration: FlowcordiaWebhookConfiguration;
    credentialReference: string;
    signature: {
        algorithm: "hmac-sha256";
        signatureHeader: typeof FLOWCORDIA_WEBHOOK_SIGNATURE_HEADER;
        timestampHeader: typeof FLOWCORDIA_WEBHOOK_TIMESTAMP_HEADER;
        deliveryHeader: typeof FLOWCORDIA_WEBHOOK_DELIVERY_HEADER;
    };
}
export interface FlowcordiaWebhookIssue {
    code: "invalid_type" | "unknown_property" | "invalid_method" | "invalid_path" | "invalid_limit" | "invalid_credential_reference";
    message: string;
    path: ReadonlyArray<string | number>;
}
export type FlowcordiaWebhookConfigurationResult = {
    success: true;
    configuration: FlowcordiaWebhookConfiguration;
    issues: [];
} | {
    success: false;
    issues: FlowcordiaWebhookIssue[];
};
export type FlowcordiaWebhookBindingResult = {
    success: true;
    binding: FlowcordiaWebhookBinding;
    issues: [];
} | {
    success: false;
    issues: FlowcordiaWebhookIssue[];
};
export declare function parseFlowcordiaWebhookConfiguration(value: unknown): FlowcordiaWebhookConfigurationResult;
export declare function parseFlowcordiaWebhookBinding(input: {
    configuration: unknown;
    credentialReferences: unknown;
}): FlowcordiaWebhookBindingResult;
export declare function serializeFlowcordiaWebhookConfiguration(configuration: FlowcordiaWebhookConfiguration): JsonObject;
