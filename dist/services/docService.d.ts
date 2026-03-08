import { DocumentationResult, CodeContext } from '../types';
export declare class DocumentationService {
    private workspaceRoot;
    private complexityAnalyzer;
    constructor(workspaceRoot: string);
    generateDocumentation(context: CodeContext): Promise<DocumentationResult>;
    private enhanceDocumentation;
    private enhanceDiagram;
    private generateBasicDiagram;
    private saveDocumentation;
    private getComplexityAssessment;
    generateModuleDocumentation(modulePath: string): Promise<string>;
    private getModuleFiles;
    private isCodeFile;
    batchDocument(files: string[]): Promise<DocumentationResult[]>;
}
//# sourceMappingURL=docService.d.ts.map