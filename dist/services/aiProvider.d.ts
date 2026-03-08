import { AIProvider, Tour, CodeContext, DecisionNode, DocumentationResult } from '../types';
export declare class CopilotProvider implements AIProvider {
    name: string;
    private getCopilotToken;
    private callCopilotAPI;
    generateTour(context: CodeContext, query: string): Promise<Tour>;
    explainCode(context: CodeContext): Promise<string>;
    generateDecisionTree(context: CodeContext, query: string): Promise<DecisionNode>;
    generateDocumentation(context: CodeContext): Promise<DocumentationResult>;
    chat(message: string, context: CodeContext): Promise<string>;
    private extractJSON;
}
export declare class OpenAIProvider implements AIProvider {
    name: string;
    private apiKey;
    private model;
    constructor();
    private callOpenAI;
    generateTour(context: CodeContext, query: string): Promise<Tour>;
    explainCode(context: CodeContext): Promise<string>;
    generateDecisionTree(context: CodeContext, query: string): Promise<DecisionNode>;
    generateDocumentation(context: CodeContext): Promise<DocumentationResult>;
    chat(message: string, context: CodeContext): Promise<string>;
    private extractJSON;
}
export declare class AnthropicProvider implements AIProvider {
    name: string;
    private apiKey;
    private model;
    constructor();
    private callAnthropic;
    generateTour(context: CodeContext, query: string): Promise<Tour>;
    explainCode(context: CodeContext): Promise<string>;
    generateDecisionTree(context: CodeContext, query: string): Promise<DecisionNode>;
    generateDocumentation(context: CodeContext): Promise<DocumentationResult>;
    chat(message: string, context: CodeContext): Promise<string>;
    private extractJSON;
}
export declare class AIProviderFactory {
    static getProvider(): AIProvider;
}
//# sourceMappingURL=aiProvider.d.ts.map