export declare const FLOWCORDIA_SUBFLOW_MODES: readonly ["single", "batch"];
export declare const FLOWCORDIA_SUBFLOW_MAX_BATCH_ITEMS = 100;
export declare const FLOWCORDIA_SUBFLOW_MAX_WORKFLOW_ID_LENGTH = 128;
export declare const FLOWCORDIA_SUBFLOW_MAX_ITEMS_PATH_LENGTH = 512;
export declare const FLOWCORDIA_SUBFLOW_MAX_ITEMS_PATH_SEGMENTS = 16;
export type FlowcordiaSubflowMode = (typeof FLOWCORDIA_SUBFLOW_MODES)[number];
export type FlowcordiaSubflowConfiguration = {
    workflowId: string;
    mode: "single";
} | {
    workflowId: string;
    mode: "batch";
    itemsPath: string;
    maxItems: number;
};
export type FlowcordiaSubflowConfigurationResult = {
    success: true;
    configuration: FlowcordiaSubflowConfiguration;
} | {
    success: false;
    issues: readonly {
        path: readonly string[];
        message: string;
    }[];
};
export declare function flowcordiaSubflowTaskId(workflowId: string): string;
export declare function parseFlowcordiaSubflowConfiguration(value: unknown): FlowcordiaSubflowConfigurationResult;
