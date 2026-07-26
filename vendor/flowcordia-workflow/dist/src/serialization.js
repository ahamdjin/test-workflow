function canonicalize(value) {
    if (Array.isArray(value)) {
        return value.map(canonicalize);
    }
    if (value !== null && typeof value === "object") {
        return Object.fromEntries(Object.entries(value)
            .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
            .map(([key, child]) => [key, canonicalize(child)]));
    }
    return value;
}
export function serializeWorkflow(workflow) {
    return `${JSON.stringify(canonicalize(workflow), null, 2)}\n`;
}
export function cloneWorkflow(workflow) {
    return JSON.parse(serializeWorkflow(workflow));
}
//# sourceMappingURL=serialization.js.map