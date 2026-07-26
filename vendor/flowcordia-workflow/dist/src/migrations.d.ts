import { type WorkflowDefinition, type WorkflowIssue } from "./types.js";
type UnknownRecord = Record<string, unknown>;
export interface WorkflowMigration {
    fromVersion: string;
    toVersion: string;
    migrate: (document: UnknownRecord) => unknown;
}
export type WorkflowMigrationResult = {
    success: true;
    workflow: WorkflowDefinition;
    appliedMigrations: ReadonlyArray<{
        fromVersion: string;
        toVersion: string;
    }>;
    issues: [];
} | {
    success: false;
    appliedMigrations: ReadonlyArray<{
        fromVersion: string;
        toVersion: string;
    }>;
    issues: WorkflowIssue[];
};
export declare function migrateWorkflowDocument(input: unknown, migrations?: readonly WorkflowMigration[]): WorkflowMigrationResult;
export {};
