export interface TourStep {
    file: string;
    line: number;
    description: string;
    title?: string;
    codeSnippet?: string;
}
export interface Tour {
    id: string;
    title: string;
    description: string;
    steps: TourStep[];
    createdAt: number;
    tags: string[];
}
export interface GitCommit {
    hash: string;
    message: string;
    author: string;
    date: Date;
    files: string[];
}
export interface PREnrichment {
    number: number;
    title: string;
    body: string;
    author: string;
    mergedAt?: Date;
    discussion: string[];
}
export interface TemporalContext {
    commits: GitCommit[];
    pr?: PREnrichment;
    evolution: CodeEvolution[];
}
export interface CodeEvolution {
    commit: GitCommit;
    diff: string;
    timestamp: Date;
}
export interface HeatmapData {
    filePath: string;
    gitActivity: number;
    complexity: number;
    coverage?: number;
    runtime?: number;
    combined: number;
}
export interface AIProvider {
    name: string;
    generateTour(context: CodeContext, query: string): Promise<Tour>;
    explainCode(context: CodeContext): Promise<string>;
    generateDecisionTree(context: CodeContext, query: string): Promise<DecisionNode>;
    generateDocumentation(context: CodeContext): Promise<DocumentationResult>;
    chat(message: string, context: CodeContext): Promise<string>;
}
export interface CodeContext {
    currentFile?: string;
    selection?: string;
    cursorLine?: number;
    workspaceRoot: string;
    openFiles: string[];
    recentCommits?: GitCommit[];
}
export interface DecisionNode {
    id: string;
    question: string;
    description?: string;
    options?: DecisionOption[];
    isLeaf?: boolean;
    result?: string;
    filePath?: string;
    lineNumber?: number;
}
export interface DecisionOption {
    label: string;
    nextNode?: string;
    action?: string;
    filePath?: string;
    lineNumber?: number;
}
export interface DocumentationResult {
    markdown: string;
    mermaidDiagram: string;
    filePath: string;
}
export interface ComplexityMetrics {
    cyclomatic: number;
    cognitive: number;
    lines: number;
    functions: number;
    dependencies: string[];
}
//# sourceMappingURL=index.d.ts.map