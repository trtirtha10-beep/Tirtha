
export interface QuizQuestion {
    question: string;
    options: string[];
    correctOptionIndex: number;
    explanation: string;
}

export enum AppState {
    Input = 'input',
    Loading = 'loading',
    Quiz = 'quiz',
    Results = 'results',
    Error = 'error',
}
