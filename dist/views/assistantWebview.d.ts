import * as vscode from 'vscode';
export declare class AssistantWebviewProvider implements vscode.WebviewViewProvider {
    private readonly context;
    private _view?;
    private messages;
    constructor(context: vscode.ExtensionContext);
    resolveWebviewView(webviewView: vscode.WebviewView, context: vscode.WebviewViewResolveContext, _token: vscode.CancellationToken): void;
    private handleUserMessage;
    private getCodeContext;
    private sendContextToWebview;
    private updateChatDisplay;
    private getHtmlContent;
}
//# sourceMappingURL=assistantWebview.d.ts.map