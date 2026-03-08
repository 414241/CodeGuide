import { ComplexityMetrics } from '../types';
export declare class ComplexityAnalyzer {
    private static readonly PATTERNS;
    analyzeFile(filePath: string): ComplexityMetrics;
    private extractDependencies;
    analyzeWorkspace(workspaceRoot: string): Map<string, ComplexityMetrics>;
    private findCodeFiles;
    private isCodeFile;
    calculateNormalizedComplexity(metrics: ComplexityMetrics): number;
}
//# sourceMappingURL=complexity.d.ts.map