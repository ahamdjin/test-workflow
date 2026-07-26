export type FlowcordiaWebhookVerificationFailure = "missing_signature" | "invalid_signature" | "missing_timestamp" | "invalid_timestamp" | "expired_timestamp" | "missing_delivery" | "invalid_delivery";
export type FlowcordiaWebhookVerificationResult = {
    verified: true;
    deliveryId: string;
    timestampSeconds: number;
    payloadSha256: string;
} | {
    verified: false;
    reason: FlowcordiaWebhookVerificationFailure;
};
export declare function signFlowcordiaWebhook(input: {
    body: string | Uint8Array;
    timestampSeconds: number;
    deliveryId: string;
    secret: string | Uint8Array;
}): string;
export declare function verifyFlowcordiaWebhookSignature(input: {
    body: string | Uint8Array;
    signature: string | null | undefined;
    timestamp: string | null | undefined;
    deliveryId: string | null | undefined;
    secret: string | Uint8Array;
    toleranceSeconds: number;
    nowMilliseconds?: number;
}): FlowcordiaWebhookVerificationResult;
