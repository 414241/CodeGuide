import * as vscode from 'vscode';
import { TourService } from '../services/tourService';
export declare class TourTreeProvider implements vscode.TreeDataProvider<vscode.TreeItem> {
    private tourService;
    private _onDidChangeTreeData;
    readonly onDidChangeTreeData: vscode.Event<void | vscode.TreeItem | undefined>;
    constructor(tourService: TourService);
    refresh(): void;
    getTreeItem(element: vscode.TreeItem): vscode.TreeItem;
    getChildren(element?: vscode.TreeItem): Thenable<vscode.TreeItem[]>;
}
//# sourceMappingURL=tourTreeProvider.d.ts.map