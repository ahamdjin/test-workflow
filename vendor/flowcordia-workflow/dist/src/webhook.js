import { isFlowcordiaCredentialReference, validateFlowcordiaCredentialReferences, } from "./credentials.js";
export const FLOWCORDIA_WEBHOOK_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"];
export const FLOWCORDIA_WEBHOOK_SIGNATURE_HEADER = "x-flowcordia-signature";
export const FLOWCORDIA_WEBHOOK_TIMESTAMP_HEADER = "x-flowcordia-timestamp";
export const FLOWCORDIA_WEBHOOK_DELIVERY_HEADER = "x-flowcordia-delivery";
export const FLOWCORDIA_WEBHOOK_DEFAULT_MAX_BODY_BYTES = 1_048_576;
export const FLOWCORDIA_WEBHOOK_MAX_BODY_BYTES = 5_242_880;
export const FLOWCORDIA_WEBHOOK_DEFAULT_TIMESTAMP_TOLERANCE_SECONDS = 300;
export const FLOWCORDIA_WEBHOOK_MIN_TIMESTAMP_TOLERANCE_SECONDS = 30;
export const FLOWCORDIA_WEBHOOK_MAX_TIMESTAMP_TOLERANCE_SECONDS = 900;
const CONFIGURATION_KEYS = new Set(["method", "path", "maxBodyBytes", "timestampToleranceSeconds"]);
const PATH_SEGMENT = /^[A-Za-z0-9._~-]+$/;
function isRecord(value) {
    if (value === null || typeof value !== "object" || Array.isArray(value))
        return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
}
function isWebhookMethod(value) {
    return FLOWCORDIA_WEBHOOK_METHODS.includes(value);
}
function validWebhookPath(value) {
    if (value.length < 1 || value.length > 256 || !value.startsWith("/"))
        return false;
    if (value.includes("?") || value.includes("#") || value.includes("\\") || value.includes("//")) {
        return false;
    }
    if (value === "/")
        return true;
    return value
        .slice(1)
        .split("/")
        .every((segment) => segment !== "." && segment !== ".." && PATH_SEGMENT.test(segment));
}
function boundedInteger(value, fallback, minimum, maximum) {
    const candidate = value === undefined ? fallback : value;
    return Number.isSafeInteger(candidate) &&
        candidate >= minimum &&
        candidate <= maximum
        ? candidate
        : null;
}
export function parseFlowcordiaWebhookConfiguration(value) {
    const issues = [];
    if (!isRecord(value)) {
        return {
            success: false,
            issues: [
                {
                    code: "invalid_type",
                    message: "Webhook configuration must be a JSON object.",
                    path: [],
                },
            ],
        };
    }
    for (const key of Object.keys(value)) {
        if (!CONFIGURATION_KEYS.has(key)) {
            issues.push({
                code: "unknown_property",
                message: `Unknown webhook configuration property "${key}".`,
                path: [key],
            });
        }
    }
    const method = typeof value.method === "string" ? value.method.toUpperCase() : "";
    if (!isWebhookMethod(method)) {
        issues.push({
            code: "invalid_method",
            message: `Webhook method must be one of ${FLOWCORDIA_WEBHOOK_METHODS.join(", ")}.`,
            path: ["method"],
        });
    }
    const path = typeof value.path === "string" ? value.path.trim() : "";
    if (!validWebhookPath(path)) {
        issues.push({
            code: "invalid_path",
            message: "Webhook path must be an absolute 1-256 character path using safe URL segments without queries, fragments, traversal, or duplicate slashes.",
            path: ["path"],
        });
    }
    const maxBodyBytes = boundedInteger(value.maxBodyBytes, FLOWCORDIA_WEBHOOK_DEFAULT_MAX_BODY_BYTES, 1, FLOWCORDIA_WEBHOOK_MAX_BODY_BYTES);
    if (maxBodyBytes === null) {
        issues.push({
            code: "invalid_limit",
            message: `Webhook body limit must be an integer between 1 and ${FLOWCORDIA_WEBHOOK_MAX_BODY_BYTES} bytes.`,
            path: ["maxBodyBytes"],
        });
    }
    const timestampToleranceSeconds = boundedInteger(value.timestampToleranceSeconds, FLOWCORDIA_WEBHOOK_DEFAULT_TIMESTAMP_TOLERANCE_SECONDS, FLOWCORDIA_WEBHOOK_MIN_TIMESTAMP_TOLERANCE_SECONDS, FLOWCORDIA_WEBHOOK_MAX_TIMESTAMP_TOLERANCE_SECONDS);
    if (timestampToleranceSeconds === null) {
        issues.push({
            code: "invalid_limit",
            message: `Webhook timestamp tolerance must be an integer between ${FLOWCORDIA_WEBHOOK_MIN_TIMESTAMP_TOLERANCE_SECONDS} and ${FLOWCORDIA_WEBHOOK_MAX_TIMESTAMP_TOLERANCE_SECONDS} seconds.`,
            path: ["timestampToleranceSeconds"],
        });
    }
    if (issues.length > 0 ||
        !isWebhookMethod(method) ||
        !validWebhookPath(path) ||
        maxBodyBytes === null ||
        timestampToleranceSeconds === null) {
        return { success: false, issues };
    }
    return {
        success: true,
        configuration: {
            method,
            path,
            maxBodyBytes,
            timestampToleranceSeconds,
        },
        issues: [],
    };
}
export function parseFlowcordiaWebhookBinding(input) {
    const configuration = parseFlowcordiaWebhookConfiguration(input.configuration);
    const issues = configuration.success ? [] : [...configuration.issues];
    if (!Array.isArray(input.credentialReferences)) {
        issues.push({
            code: "invalid_credential_reference",
            message: "Signed webhook ingress requires exactly one credential reference.",
            path: ["credentialReferences"],
        });
    }
    else {
        const references = input.credentialReferences.filter((candidate) => typeof candidate === "string");
        const referenceIssues = validateFlowcordiaCredentialReferences(references);
        if (references.length !== input.credentialReferences.length ||
            references.length !== 1 ||
            referenceIssues.length > 0 ||
            !isFlowcordiaCredentialReference(references[0] ?? "")) {
            issues.push({
                code: "invalid_credential_reference",
                message: "Signed webhook ingress requires exactly one valid names-only credential reference.",
                path: ["credentialReferences"],
            });
        }
    }
    if (!configuration.success || issues.length > 0 || !Array.isArray(input.credentialReferences)) {
        return { success: false, issues };
    }
    const credentialReference = input.credentialReferences[0];
    if (typeof credentialReference !== "string" ||
        !isFlowcordiaCredentialReference(credentialReference)) {
        return { success: false, issues };
    }
    return {
        success: true,
        binding: {
            configuration: configuration.configuration,
            credentialReference,
            signature: {
                algorithm: "hmac-sha256",
                signatureHeader: FLOWCORDIA_WEBHOOK_SIGNATURE_HEADER,
                timestampHeader: FLOWCORDIA_WEBHOOK_TIMESTAMP_HEADER,
                deliveryHeader: FLOWCORDIA_WEBHOOK_DELIVERY_HEADER,
            },
        },
        issues: [],
    };
}
export function serializeFlowcordiaWebhookConfiguration(configuration) {
    return {
        method: configuration.method,
        path: configuration.path,
        maxBodyBytes: configuration.maxBodyBytes,
        timestampToleranceSeconds: configuration.timestampToleranceSeconds,
    };
}
//# sourceMappingURL=webhook.js.map