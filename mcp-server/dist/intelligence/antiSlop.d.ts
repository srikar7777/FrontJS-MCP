import type { AntiPatternRule, AuditResult } from "../types.js";
export declare const ANTI_PATTERN_RULES: AntiPatternRule[];
export declare function auditCode(code: string): AuditResult;
export declare function autoFix(code: string): {
    code: string;
    applied: string[];
};
export declare function generateRemixNotes(params: {
    industry: string;
    palette: string;
    typography: string;
    motionSignature: string;
    layoutArchetype: string;
    heroArchetype: string;
    dials: {
        variance: number;
        motion: number;
        density: number;
    };
    appliedRules: string[];
    tweaks: string[];
}): string;
//# sourceMappingURL=antiSlop.d.ts.map