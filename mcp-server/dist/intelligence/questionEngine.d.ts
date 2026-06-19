import type { QuestionCategory, UserAnswers } from "../types.js";
export declare const QUESTION_CATEGORIES: QuestionCategory[];
export declare function buildDefaultAnswers(): UserAnswers;
export declare function parseAnswers(raw: Record<string, string | string[] | boolean | number>): UserAnswers;
export declare function formatQuestionsForAgent(useCase: string): string;
//# sourceMappingURL=questionEngine.d.ts.map