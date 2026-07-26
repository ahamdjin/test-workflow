import type { JsonObject, WorkflowDefinition } from "./types.js";
export declare const FLOWCORDIA_CALLABLE_CONTRACT_METADATA_VERSION: 1;
export interface FlowcordiaCallableWorkflowContract {
    version: typeof FLOWCORDIA_CALLABLE_CONTRACT_METADATA_VERSION;
    inputSchema: JsonObject;
    outputSchema: JsonObject;
}
export interface FlowcordiaCallableContractIssue {
    code: "missing_trigger_contract" | "missing_output_contract" | "invalid_input_contract" | "invalid_output_contract" | "invalid_workflow" | "duplicate_workflow" | "mixed_revision" | "missing_child" | "invalid_child" | "child_contract_blocked" | "contract_mismatch" | "dependency_cycle" | "invalid_subflow";
    message: string;
    path: ReadonlyArray<string | number>;
}
export type FlowcordiaCallableContractResult = {
    success: true;
    contract: FlowcordiaCallableWorkflowContract;
} | {
    success: false;
    issue: FlowcordiaCallableContractIssue;
};
export type FlowcordiaCallableContractResolution = {
    state: "READY";
    contract: FlowcordiaCallableWorkflowContract;
} | {
    state: "BLOCKED";
    issue: FlowcordiaCallableContractIssue;
};
export declare function flowcordiaCallableSchemasEqual(left: JsonObject | null | undefined, right: JsonObject | null | undefined): boolean;
export declare function deriveFlowcordiaCallableWorkflowContract(workflow: WorkflowDefinition): FlowcordiaCallableContractResult;
export interface FlowcordiaCallableWorkflowGraphEntry {
    workflowId: string;
    status: "VALID" | "INVALID";
    sourceCommitSha: string;
    workflow: WorkflowDefinition | null;
}
export declare function resolveFlowcordiaCallableContractGraph(input: {
    sourceCommitSha: string;
    entries: readonly FlowcordiaCallableWorkflowGraphEntry[];
}): Map<string, FlowcordiaCallableContractResolution>;
export interface FlowcordiaStoredCallableContractEntry {
    workflowId: string;
    status: "VALID" | "INVALID";
    sourceCommitSha: string;
    callableContractMetadataVersion: number;
    callableContractState: "UNKNOWN" | "READY" | "BLOCKED";
    callableInputSchema: JsonObject | null;
    callableOutputSchema: JsonObject | null;
    callableFailureMessage: string | null;
}
export declare function validateFlowcordiaSubflowContractBindings(input: {
    workflow: WorkflowDefinition;
    sourceCommitSha: string;
    entries: readonly FlowcordiaStoredCallableContractEntry[];
}): FlowcordiaCallableContractIssue[];
export declare function bindFlowcordiaSubflowNodeContract(input: {
    workflow: WorkflowDefinition;
    nodeId: string;
    configuration: JsonObject;
    contract: FlowcordiaCallableWorkflowContract;
}): {
    success: true;
    workflow: WorkflowDefinition;
} | {
    success: false;
    message: string;
};
