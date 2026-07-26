import type { JsonObject, JsonValue } from "./types.js";
export declare const FLOWCORDIA_MAPPING_MODES: readonly ["replace", "merge"];
export declare const FLOWCORDIA_MAPPING_MAX_ENTRIES = 64;
export declare const FLOWCORDIA_MAPPING_MAX_PATH_LENGTH = 512;
export declare const FLOWCORDIA_MAPPING_MAX_PATH_SEGMENTS = 16;
export type FlowcordiaMappingMode = (typeof FLOWCORDIA_MAPPING_MODES)[number];
export type FlowcordiaMappingEntry = {
    target: string;
    source: string;
    required: boolean;
} | {
    target: string;
    value: JsonValue;
};
export interface FlowcordiaMappingConfiguration extends JsonObject {
    mode: FlowcordiaMappingMode;
    entries: FlowcordiaMappingEntry[];
}
export type FlowcordiaMappingIssueCode = "invalid_type" | "unknown_field" | "invalid_mode" | "invalid_entries" | "invalid_entry" | "invalid_path" | "unsafe_path" | "conflicting_target";
export interface FlowcordiaMappingIssue {
    code: FlowcordiaMappingIssueCode;
    message: string;
    entryIndex?: number;
    field?: string;
}
export type FlowcordiaMappingConfigurationResult = {
    success: true;
    configuration: FlowcordiaMappingConfiguration;
    issues: [];
} | {
    success: false;
    issues: FlowcordiaMappingIssue[];
};
export type FlowcordiaMappingExecutionResult = {
    success: true;
    value: JsonValue;
} | {
    success: false;
    message: string;
};
export declare function parseFlowcordiaMappingConfiguration(input: unknown): FlowcordiaMappingConfigurationResult;
export declare function applyFlowcordiaMapping(configuration: FlowcordiaMappingConfiguration, input: JsonValue): FlowcordiaMappingExecutionResult;
