export const FLOWCORDIA_MAX_CREDENTIAL_REFERENCES = 16;
export const FLOWCORDIA_CREDENTIAL_REFERENCE_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
export function isFlowcordiaCredentialReference(value) {
    return (value.length >= 1 && value.length <= 64 && FLOWCORDIA_CREDENTIAL_REFERENCE_PATTERN.test(value));
}
function credentialEnvironmentSuffix(reference) {
    return reference.toUpperCase().replace(/-/g, "_");
}
export function flowcordiaCredentialEnvironmentName(reference) {
    return `FLOWCORDIA_CREDENTIAL_${credentialEnvironmentSuffix(reference)}`;
}
export function flowcordiaWebhookHmacEnvironmentName(reference) {
    return `FLOWCORDIA_WEBHOOK_HMAC_${credentialEnvironmentSuffix(reference)}`;
}
export function validateFlowcordiaCredentialReferences(references) {
    const issues = [];
    if (references.length > FLOWCORDIA_MAX_CREDENTIAL_REFERENCES) {
        issues.push({
            code: "too_many_references",
            message: `A node may bind at most ${FLOWCORDIA_MAX_CREDENTIAL_REFERENCES} credential references.`,
        });
    }
    const seen = new Set();
    references.forEach((reference, index) => {
        if (!isFlowcordiaCredentialReference(reference)) {
            issues.push({
                code: "invalid_reference",
                index,
                message: "Credential references must be 1-64 lowercase characters, start with a letter, and use only letters, numbers, or single hyphens.",
            });
        }
        if (seen.has(reference)) {
            issues.push({
                code: "duplicate_reference",
                index,
                message: `Credential reference "${reference}" is duplicated.`,
            });
        }
        seen.add(reference);
    });
    return issues;
}
//# sourceMappingURL=credentials.js.map