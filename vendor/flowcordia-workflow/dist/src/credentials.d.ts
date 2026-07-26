export declare const FLOWCORDIA_MAX_CREDENTIAL_REFERENCES = 16;
export declare const FLOWCORDIA_CREDENTIAL_REFERENCE_PATTERN: RegExp;
export interface FlowcordiaCredentialReferenceIssue {
    code: "invalid_reference" | "duplicate_reference" | "too_many_references";
    message: string;
    index?: number;
}
export declare function isFlowcordiaCredentialReference(value: string): boolean;
export declare function flowcordiaCredentialEnvironmentName(reference: string): string;
export declare function flowcordiaWebhookHmacEnvironmentName(reference: string): string;
export declare function validateFlowcordiaCredentialReferences(references: readonly string[]): FlowcordiaCredentialReferenceIssue[];
