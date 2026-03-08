import { TemporalContext, CodeEvolution } from '../types';
export declare class TemporalService {
    private gitUtils;
    constructor(workspaceRoot: string);
    explainSelection(filePath: string, selection: string, startLine: number, endLine: number): Promise<TemporalContext>;
    private filterRelevantEvolution;
    private diffAffectsLines;
    getFunctionEvolution(filePath: string, functionName: string): Promise<CodeEvolution[]>;
    generateTimelineHTML(context: TemporalContext, filePath: string, selection: string): Promise<string>;
    private generateCommitsHtml;
    private generateEvolutionHtml;
    private generatePRHtml;
    private formatDiff;
    private escapeHtml;
    private formatDate;
}
//# sourceMappingURL=temporalService.d.ts.map