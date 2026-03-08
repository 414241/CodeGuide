import * as vscode from 'vscode';
import { Tour, TourStep, CodeContext } from '../types';
export declare class TourService {
    private context;
    private tours;
    private currentTour?;
    private currentStepIndex;
    private readonly toursDir;
    private _onTourStarted;
    private _onTourEnded;
    private _onStepChanged;
    readonly onTourStarted: vscode.Event<Tour>;
    readonly onTourEnded: vscode.Event<void>;
    readonly onStepChanged: vscode.Event<{
        tour: Tour;
        stepIndex: number;
        step: TourStep;
    }>;
    constructor(context: vscode.ExtensionContext);
    private loadSavedTours;
    generateTour(query: string, context: CodeContext): Promise<Tour>;
    private saveTour;
    startTour(tourId: string): Promise<void>;
    nextStep(): Promise<boolean>;
    previousStep(): Promise<boolean>;
    private navigateToStep;
    private showStepDecoration;
    endTour(): void;
    getAllTours(): Tour[];
    getCurrentTour(): Tour | undefined;
    getCurrentStepIndex(): number;
    deleteTour(tourId: string): void;
    importTour(jsonContent: string): Promise<Tour>;
}
//# sourceMappingURL=tourService.d.ts.map