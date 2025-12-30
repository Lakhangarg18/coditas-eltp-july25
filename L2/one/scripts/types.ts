export type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
export type Difficulty = "easy" | "medium" | "hard";
export type Endpoint = "/questions" | "/scores";

export interface Question {
    id: number;
    question: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    correctAnswer: string;
    difficulty: Difficulty;
}

export interface Score {
    totalQuestions: number;
    score: number;
}


export type Options = {
    method: Method,
    body: any,
    headers: any
}