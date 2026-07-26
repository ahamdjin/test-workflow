import { type WorkflowValidationResult } from "./types.js";
export declare function validateWorkflow(input: unknown): WorkflowValidationResult;
export declare function parseWorkflowDocument(text: string): WorkflowValidationResult;
export declare function formatWorkflowIssuePath(path: ReadonlyArray<string | number>): string;
