import type { DesignContext, UserAnswers } from "../types.js";
interface StoredSession {
    context: DesignContext;
    answers: UserAnswers;
    createdAt: number;
}
export declare function storeSession(fingerprint: string, context: DesignContext, answers: UserAnswers): void;
export declare function getSession(fingerprint?: string): StoredSession | undefined;
export declare function hasActiveSession(): boolean;
export declare function getLatestFingerprint(): string | undefined;
export {};
//# sourceMappingURL=sessionStore.d.ts.map