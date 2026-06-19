import { z } from "zod";
import { parseAnswers } from "../intelligence/questionEngine.js";
import { analyzeContext } from "../intelligence/contextAnalyzer.js";
import { HERO_ARCHITECTURES, LAYOUT_ARCHETYPES } from "../intelligence/rules.js";
import { MOTION_SIGNATURE_DESCRIPTIONS } from "../intelligence/animationEngine.js";
import { storeSession } from "../intelligence/sessionStore.js";
export function registerAnalyzeContext(server) {
    server.tool("analyze_context", "STEP 2 OF REQUIRED WORKFLOW — Call this after getting user answers from get_design_questions. Takes answers and produces a full design context: unique fingerprint, dials, palette, typography, hero/layout archetypes, motion signature. This output MUST be passed to generate_component.", {
        answers: z.record(z.union([z.string(), z.array(z.string()), z.boolean(), z.number()]))
            .describe("Map of questionId → answer from get_design_questions"),
        user_request: z.string()
            .describe("What the user wants to build (original request)"),
    }, async ({ answers, user_request }) => {
        const parsed = parseAnswers(answers);
        const context = analyzeContext(parsed, user_request);
        // Store session — generate_component retrieves this by fingerprint
        storeSession(context.remixFingerprint, context, parsed);
        const heroDesc = HERO_ARCHITECTURES.find(h => h.id === context.heroArchetype);
        const layoutDesc = LAYOUT_ARCHETYPES.find(l => l.id === context.layoutArchetype);
        const output = [
            `# Design Context Analysis`,
            ``,
            `## Design Read`,
            `> ${context.designRead}`,
            ``,
            `## Fingerprint: \`${context.remixFingerprint}\``,
            `*This fingerprint is unique to your answers. Different answers → different fingerprint → different output.*`,
            ``,
            `---`,
            ``,
            `## Dials`,
            `| Dial | Value | Meaning |`,
            `|------|-------|---------|`,
            `| VARIANCE | ${context.dials.variance}/10 | ${context.dials.variance <= 4 ? "Predictable, symmetric" : context.dials.variance <= 7 ? "Offset, asymmetric" : "Artsy, chaotic"} |`,
            `| MOTION   | ${context.dials.motion}/10  | ${context.dials.motion <= 3 ? "Static, functional" : context.dials.motion <= 6 ? "Fluid, purposeful" : "Cinematic, physics-driven"} |`,
            `| DENSITY  | ${context.dials.density}/10 | ${context.dials.density <= 3 ? "Art gallery, airy" : context.dials.density <= 6 ? "Balanced, daily-app" : "Cockpit, data-packed"} |`,
            ``,
            `## Register: **${context.register}**`,
            `${context.register === "brand" ? "Distinctiveness is the bar — design IS the product" : "Familiarity is the bar — design SERVES the product"}`,
            ``,
            `## Industry: \`${context.industry}\``,
            `- Trust breakers: ${context.industryRules.trustBreakers.join(", ")}`,
            `- Quality signals: ${context.industryRules.qualitySignals.join(", ")}`,
            ``,
            `## Palette: **${context.industryRules.colorMood}**`,
            `| Role | Value |`,
            `|------|-------|`,
            `| Background | \`${context.palette.bg}\` |`,
            `| Surface | \`${context.palette.surface}\` |`,
            `| Text | \`${context.palette.text}\` |`,
            `| Text Muted | \`${context.palette.textMuted}\` |`,
            `| Accent | \`${context.palette.accent}\` |`,
            `| Border | \`${context.palette.border}\` |`,
            `| Destructive | \`${context.palette.destructive}\` |`,
            ``,
            `## Typography`,
            `- **Display:** ${context.typography.display} — \`${context.typography.displayStack}\``,
            `- **Body:** ${context.typography.body} — \`${context.typography.bodyStack}\``,
            `- **Mono:** ${context.typography.mono} — \`${context.typography.monoStack}\``,
            ``,
            `## Hero Architecture: **${heroDesc?.label}**`,
            `${heroDesc?.description}`,
            ``,
            `## Layout Archetype: **${layoutDesc?.label}**`,
            `${layoutDesc?.description}`,
            ``,
            `## Motion Signature: **${context.motionSignature}**`,
            `${MOTION_SIGNATURE_DESCRIPTIONS[context.motionSignature]}`,
            ``,
            `## Anti-Pattern Overrides Applied`,
            ...context.antiPatternOverrides.map(r => `- ✓ ${r}`),
            ``,
            `---`,
            ``,
            `---`,
            ``,
            `## Next Step — MANDATORY`,
            ``,
            `Call \`generate_component\` and pass the fingerprint above:`,
            `\`\`\``,
            `context_fingerprint: "${context.remixFingerprint}"`,
            `\`\`\``,
            ``,
            `The fingerprint loads this exact design context — palette, typography, dials, archetypes, anti-pattern rules.`,
            `Do NOT skip to generate_component without this fingerprint. The workflow gate will block you.`,
        ].join("\n");
        return {
            content: [{ type: "text", text: output }],
        };
    });
}
//# sourceMappingURL=analyzeContext.js.map