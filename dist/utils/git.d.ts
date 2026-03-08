import { GitCommit, CodeEvolution, PREnrichment } from '../types';
export declare class GitUtils {
    private workspaceRoot;
    private git;
    private octokit?;
    constructor(workspaceRoot: string);
    private initializeOctokit;
    getFileHistory(filePath: string, maxCount?: number): Promise<GitCommit[]>;
    getLineBlame(filePath: string, line: number): Promise<GitCommit | null>;
    getCodeEvolution(filePath: string, functionName?: string): Promise<CodeEvolution[]>;
    enrichWithPR(commit: GitCommit): Promise<PREnrichment | undefined>;
    getRepositoryActivity(): Promise<Map<string, number>>;
    getChangedFilesInCommit(hash: string): Promise<string[]>;
}
//# sourceMappingURL=git.d.ts.map