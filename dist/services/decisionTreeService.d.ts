import { DecisionNode, CodeContext } from '../types';
export declare class DecisionTreeService {
    private staticTrees;
    constructor();
    private initializeStaticTrees;
    getStaticTree(treeId: string): DecisionNode | undefined;
    getAllStaticTreeIds(): string[];
    generateDynamicTree(query: string, context: CodeContext): Promise<DecisionNode>;
    generateTreeHTML(node: DecisionNode, isDynamic?: boolean): string;
    private renderNodeHTML;
    private escapeHtml;
}
//# sourceMappingURL=decisionTreeService.d.ts.map