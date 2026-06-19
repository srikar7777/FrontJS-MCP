import { z } from "zod";
import { auditCode, autoFix, ANTI_PATTERN_RULES } from "../intelligence/antiSlop.js";
const SEVERITY_EMOJI = {
    critical: "🔴",
    high: "🟠",
    medium: "🟡",
    low: "🔵",
};
export function registerAuditComponent(server) {
    server.tool("audit_component", "Runs 41 deterministic anti-slop and quality rules against generated code. Returns a score (0-100), pass/fail, and specific fixes for each issue.", {
        code: z.string().describe("The component code to audit"),
        auto_fix: z.boolean().optional().default(true)
            .describe("Automatically fix safe violations (h-screen, transition: all, pure black)"),
    }, async ({ code, auto_fix }) => {
        const result = auditCode(code);
        let finalCode = code;
        let fixesApplied = [];
        if (auto_fix && !result.pass) {
            const fixed = autoFix(code);
            finalCode = fixed.code;
            fixesApplied = fixed.applied;
            // Re-audit after auto-fix
            const reAudit = auditCode(finalCode);
            Object.assign(result, reAudit);
        }
        const scoreBar = buildScoreBar(result.score);
        const lines = [
            `# Anti-Slop Audit Report`,
            ``,
            `${result.pass ? "✅" : "❌"} **${result.summary}**`,
            ``,
            `## Score: ${result.score}/100`,
            `\`${scoreBar}\``,
            ``,
        ];
        if (fixesApplied.length > 0) {
            lines.push(`## Auto-Fixed`);
            for (const fix of fixesApplied) {
                lines.push(`- ✓ ${fix}`);
            }
            lines.push(``);
        }
        if (result.issues.length === 0) {
            lines.push(`## No Issues Found`);
            lines.push(`This component passes all ${ANTI_PATTERN_RULES.length} checks.`);
        }
        else {
            // Group by severity
            const grouped = {
                critical: result.issues.filter(i => i.severity === "critical"),
                high: result.issues.filter(i => i.severity === "high"),
                medium: result.issues.filter(i => i.severity === "medium"),
                low: result.issues.filter(i => i.severity === "low"),
            };
            for (const severity of ["critical", "high", "medium", "low"]) {
                const issues = grouped[severity];
                if (issues.length === 0)
                    continue;
                lines.push(`## ${SEVERITY_EMOJI[severity]} ${severity.charAt(0).toUpperCase() + severity.slice(1)} (${issues.length})`);
                for (const issue of issues) {
                    lines.push(`### ${issue.name}`);
                    lines.push(`**Rule:** \`${issue.ruleId}\` | **Category:** ${issue.category}`);
                    lines.push(`**Fix:** ${issue.fix}`);
                    lines.push(``);
                }
            }
        }
        if (result.pass) {
            lines.push(`---`);
            lines.push(`## ✅ CLEARED — Code passes all checks.`);
            lines.push(``);
            lines.push(`You may now present this code to the user.`);
        }
        else {
            lines.push(`---`);
            lines.push(`## ⛔ BLOCKED — Score below 80. DO NOT show this code to the user.`);
            lines.push(``);
            lines.push(`**Fix every Critical and High issue listed above.**`);
            lines.push(`Then call \`audit_component\` again on the corrected code.`);
            lines.push(`Loop until score ≥ 80, then present to user.`);
            lines.push(``);
            lines.push(`Critical issues left: ${result.issues.filter(i => i.severity === "critical").length}`);
            lines.push(`High issues left: ${result.issues.filter(i => i.severity === "high").length}`);
        }
        return {
            content: [{ type: "text", text: lines.join("\n") }],
        };
    });
}
function buildScoreBar(score) {
    const filled = Math.round(score / 5);
    const empty = 20 - filled;
    return `${"█".repeat(filled)}${"░".repeat(empty)} ${score}%`;
}
//# sourceMappingURL=auditComponent.js.map