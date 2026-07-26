import type { WorkflowDefinition } from "./types.js";
export declare const FLOWCORDIA_DEPENDENCY_METADATA_VERSION = 1;
export declare const FLOWCORDIA_MAX_INDEXED_WORKFLOWS = 500;
export declare const FLOWCORDIA_MAX_SUBFLOW_DEPENDENCIES = 100;
export declare const FLOWCORDIA_MAX_DEPENDENCY_ISSUES = 20;
export interface FlowcordiaWorkflowDependencyEntry {
    workflowId: string;
    status: "VALID" | "INVALID";
    sourceCommitSha: string;
    dependencyMetadataVersion: number;
    subflowWorkflowIds: readonly string[];
}
export type FlowcordiaWorkflowDependencyIssueCode = "duplicate_workflow" | "missing_root" | "invalid_root" | "stale_metadata" | "mixed_revision" | "missing_target" | "invalid_target" | "dependency_cycle" | "dependency_limit";
export interface FlowcordiaWorkflowDependencyIssue {
    code: FlowcordiaWorkflowDependencyIssueCode;
    workflowId: string;
    targetWorkflowId: string | null;
    path: readonly string[];
    message: string;
}
export type FlowcordiaWorkflowDependencyAnalysis = {
    success: true;
    reachableWorkflowIds: readonly string[];
} | {
    success: false;
    issues: readonly FlowcordiaWorkflowDependencyIssue[];
};
export interface FlowcordiaSubflowCandidateEvaluation {
    eligible: boolean;
    message: string | null;
}
export declare function collectFlowcordiaSubflowWorkflowIds(workflow: WorkflowDefinition): readonly string[];
export declare function analyzeFlowcordiaWorkflowDependencyGraph(input: {
    rootWorkflowId: string;
    sourceCommitSha: string;
    rootSubflowWorkflowIds: readonly string[];
    entries: readonly FlowcordiaWorkflowDependencyEntry[];
}): FlowcordiaWorkflowDependencyAnalysis;
export declare function evaluateFlowcordiaSubflowCandidate(input: {
    rootWorkflowId: string;
    candidateWorkflowId: string;
    sourceCommitSha: string;
    entries: readonly FlowcordiaWorkflowDependencyEntry[];
}): FlowcordiaSubflowCandidateEvaluation;
