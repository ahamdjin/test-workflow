import { type JsonValue, type WorkflowDefinition } from "@flowcordia/workflow";
import type { FlowcordiaExecuteOptions, FlowcordiaExecutionResult, FlowcordiaPreviewRuntimeOptions, FlowcordiaRuntimeAdapters, FlowcordiaTriggerRuntimeOptions } from "./types.js";
export declare function executeFlowcordiaWorkflow(workflow: WorkflowDefinition, payload: JsonValue, adapters: FlowcordiaRuntimeAdapters, options?: FlowcordiaExecuteOptions): Promise<FlowcordiaExecutionResult>;
export declare function createPreviewRuntimeAdapters(options?: FlowcordiaPreviewRuntimeOptions): FlowcordiaRuntimeAdapters;
export declare function createTriggerRuntimeAdapters(options: FlowcordiaTriggerRuntimeOptions): FlowcordiaRuntimeAdapters;
