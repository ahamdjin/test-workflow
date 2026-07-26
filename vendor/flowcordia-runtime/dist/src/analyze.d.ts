import { type WorkflowDefinition } from "@flowcordia/workflow";
import type { FlowcordiaCompileIssue } from "./types.js";
export declare function analyzeWorkflow(workflow: WorkflowDefinition): {
    issues: FlowcordiaCompileIssue[];
    orderedNodeIds: string[];
};
