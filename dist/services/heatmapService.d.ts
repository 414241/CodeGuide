import { HeatmapData } from '../types';
export declare class HeatmapService {
    private workspaceRoot;
    private gitUtils;
    private complexityAnalyzer;
    private heatmapData;
    private decorationType;
    private fileDecorationProvider;
    private _enabled;
    constructor(workspaceRoot: string);
    get enabled(): boolean;
    toggle(): Promise<boolean>;
    private registerFileDecorator;
    private unregisterFileDecorator;
    generateHeatmap(): Promise<Map<string, HeatmapData>>;
    private getGitActivity;
    private getComplexity;
    private getCoverage;
    private parseCoverageReport;
    private getRuntime;
    private parseRuntimeData;
    private calculateCombinedScore;
    private getAllCodeFiles;
    private walkDirectory;
    private isCodeFile;
    private clearDecorations;
    getHeatmapForFile(filePath: string): HeatmapData | undefined;
    getHeatColor(score: number): string;
}
//# sourceMappingURL=heatmapService.d.ts.map