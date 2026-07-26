import { type WorkflowStudioTemplateId } from "./catalog.js";
import { type WorkflowFunctionDefinition } from "./functions.js";
import type { JsonObject, WorkflowDefinition, WorkflowIssue, WorkflowNode, WorkflowPosition } from "./types.js";
type WorkflowEditPosition = WorkflowPosition & JsonObject;
export type WorkflowEditCommand = ({
    type: "set_workflow_details";
    name?: string;
    description?: string | null;
    labels?: string[];
} | {
    type: "add_node";
    templateId: WorkflowStudioTemplateId;
    position: WorkflowEditPosition;
    name?: string;
} | {
    type: "move_node";
    nodeId: string;
    position: WorkflowEditPosition;
} | {
    type: "rename_node";
    nodeId: string;
    name: string | null;
} | {
    type: "set_node_configuration";
    nodeId: string;
    configuration: JsonObject;
} | {
    type: "set_node_credential_references";
    nodeId: string;
    credentialReferences: string[];
} | {
    type: "set_node_runtime";
    nodeId: string;
    runtime: JsonObject | null;
} | {
    type: "remove_node";
    nodeId: string;
} | {
    type: "connect_nodes";
    source: string;
    target: string;
    condition?: "true" | "false";
} | {
    type: "replace_edge";
    edgeId: string;
    target: string;
    condition?: "true" | "false";
} | {
    type: "remove_edge";
    edgeId: string;
}) & JsonObject;
export type WorkflowEditErrorCode = "unsupported_template" | "node_not_found" | "edge_not_found" | "developer_owned" | "unsupported_runtime_scope" | "unsupported_credential_scope" | "unsupported_connection" | "cycle" | "self_connection" | "duplicate_connection" | "invalid_result";
export type WorkflowNodeOwnership = "visual" | "developer";
export declare function workflowNodeOwnership(node: WorkflowNode): WorkflowNodeOwnership;
export type WorkflowEditResult = {
    success: true;
    workflow: WorkflowDefinition;
} | {
    success: false;
    code: WorkflowEditErrorCode;
    message: string;
    issues: readonly WorkflowIssue[];
};
export declare function addWorkflowFunctionNode(source: WorkflowDefinition, definition: WorkflowFunctionDefinition, position: WorkflowPosition, name?: string): WorkflowEditResult;
export declare function applyWorkflowEdit(source: WorkflowDefinition, command: WorkflowEditCommand): WorkflowEditResult;
export {};
