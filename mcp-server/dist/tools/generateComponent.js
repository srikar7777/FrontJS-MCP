import { z } from "zod";
import { parseAnswers } from "../intelligence/questionEngine.js";
import { analyzeContext, buildComponentPrompt } from "../intelligence/contextAnalyzer.js";
import { getSession, hasActiveSession } from "../intelligence/sessionStore.js";
// ─────────────────────────────────────────────────────────────────────────────
// WORKFLOW GATE — returned when agent skips the questionnaire
// ─────────────────────────────────────────────────────────────────────────────
const WORKFLOW_GATE_MESSAGE = `
# ⛔ Workflow Gate — Design Context Required

You cannot generate a component without first running the design questionnaire and analysis.

## Required workflow — follow this EXACTLY:

### Step 1 — Call \`get_design_questions\`
\`\`\`
Tool: get_design_questions
Input: { use_case: "<what the user wants to build>" }
\`\`\`
Present ALL questions to the user. Wait for their answers.

### Step 2 — Call \`analyze_context\`
\`\`\`
Tool: analyze_context
Input: { answers: { ...their answers }, user_request: "<original request>" }
\`\`\`
This returns a \`context_fingerprint\`. Copy it exactly.

### Step 3 — Call \`generate_component\` with the fingerprint
\`\`\`
Tool: generate_component
Input: {
  context_fingerprint: "<fingerprint from step 2>",
  component_type: "<type>",
  user_request: "<request>"
}
\`\`\`

**Why this is not optional:** The questionnaire answers create a unique design fingerprint.
Without it, every output looks the same. That is the entire problem this MCP server exists to solve.
`.trim();
// ─────────────────────────────────────────────────────────────────────────────
// AUDIT GATE — injected at top and bottom of every generation output
// ─────────────────────────────────────────────────────────────────────────────
const AUDIT_GATE_TOP = `
⛔ MANDATORY — READ BEFORE GENERATING CODE

After you generate the component below, you MUST:
1. Call \`audit_component\` on the generated code
2. If score < 80: fix every critical and high issue, call \`audit_component\` again
3. Repeat until score ≥ 80
4. Only THEN present the code to the user

DO NOT show unaudited code to the user under any circumstances.
`.trim();
const AUDIT_GATE_BOTTOM = `
---

⛔ STOP — DO NOT present this code to the user yet.

Call \`audit_component\` now:
\`\`\`
Tool: audit_component
Input: { code: "<the code you just generated>", auto_fix: true }
\`\`\`

If score < 80 → fix the flagged issues → call \`audit_component\` again → loop until score ≥ 80.
Only present the final, passing code to the user.
`.trim();
export function registerGenerateComponent(server) {
    server.tool("generate_component", "STEP 3 OF REQUIRED WORKFLOW — Call this ONLY after get_design_questions and analyze_context. Pass the context_fingerprint returned by analyze_context. Without it, returns a workflow gate error. After generating code, you MUST call audit_component — do not show code to the user until score ≥ 80.", {
        component_type: z.enum([
            "hero", "card-grid", "nav", "form", "feature-section",
            "pricing", "testimonials", "dashboard-header", "data-table",
            "modal", "sidebar", "footer", "cta-section", "stats-section", "timeline",
        ]).describe("Type of component to generate"),
        user_request: z.string()
            .describe("Describe what this specific component should do"),
        context_fingerprint: z.string()
            .optional()
            .describe("The fingerprint returned by analyze_context in Step 2. Required — without this the workflow gate blocks generation."),
        animation_library: z.enum(["gsap", "motion", "css", "auto"])
            .optional()
            .default("auto")
            .describe("Override the animation library chosen by analyze_context"),
        framework_override: z.string()
            .optional()
            .describe("Override the framework (e.g. 'nextjs', 'react', 'vue')"),
        skip_questionnaire: z.boolean()
            .optional()
            .default(false)
            .describe("ONLY set true if the user has explicitly said they want default settings and understand output will be generic. Never set true automatically."),
    }, async ({ component_type, user_request, context_fingerprint, animation_library, framework_override, skip_questionnaire }) => {
        // ── WORKFLOW GATE ──────────────────────────────────────────────────────
        // Block if no fingerprint (session) and user didn't explicitly skip.
        if (!context_fingerprint && !hasActiveSession() && !skip_questionnaire) {
            return {
                content: [{ type: "text", text: WORKFLOW_GATE_MESSAGE }],
                isError: true,
            };
        }
        // ── SESSION LOOKUP ─────────────────────────────────────────────────────
        // Try fingerprint first, fall back to latest session if available.
        const session = getSession(context_fingerprint);
        let context;
        let parsed;
        if (session) {
            // Happy path — use the pre-computed context from analyze_context
            context = session.context;
            parsed = session.answers;
        }
        else {
            // Fallback — skip_questionnaire was set, run with defaults
            parsed = parseAnswers({});
            context = analyzeContext(parsed, user_request);
        }
        // Apply overrides
        if (animation_library && animation_library !== "auto") {
            parsed = { ...parsed, motion: { ...parsed.motion, animationLibrary: animation_library } };
        }
        if (framework_override) {
            parsed = { ...parsed, stack: { ...parsed.stack, framework: framework_override } };
        }
        const prompt = buildComponentPrompt(context, component_type, parsed, user_request);
        const output = [
            AUDIT_GATE_TOP,
            ``,
            `---`,
            ``,
            `# Component Generation Brief`,
            ``,
            `**Component:** ${component_type}`,
            `**Request:** ${user_request}`,
            `**Fingerprint:** \`${context.remixFingerprint}\``,
            ``,
            `---`,
            ``,
            prompt,
            ``,
            `---`,
            ``,
            `## Pre-Generation Checklist — verify your output contains ALL of these`,
            `- [ ] \`// REMIX NOTES\` block at the top of the code`,
            `- [ ] Loading state (skeleton shape matching actual layout — not a spinner)`,
            `- [ ] Empty state (explains what the user should do next)`,
            `- [ ] Error state (human-readable message, no window.alert, no raw error strings)`,
            `- [ ] No \`h-screen\` → \`min-h-[100dvh]\``,
            `- [ ] No \`transition: all\` → exact properties only`,
            `- [ ] No Inter font → use \`${context.typography.display}\``,
            `- [ ] No pure \`#000000\``,
            `- [ ] No centered hero (VARIANCE=${context.dials.variance})`,
            `- [ ] No lorem ipsum, no "John Doe", no "Acme Corp"`,
            `- [ ] No emoji as icons → use \`@phosphor-icons/react\``,
            `- [ ] \`prefers-reduced-motion\` handled on every animation`,
            `- [ ] Animations: \`transform\` and \`opacity\` only`,
            `- [ ] Mobile collapse declared on every multi-column layout`,
            `- [ ] FULL CODE — zero truncation, zero \`// ... rest of component\``,
            ``,
            AUDIT_GATE_BOTTOM,
        ].join("\n");
        return {
            content: [{ type: "text", text: output }],
        };
    });
}
//# sourceMappingURL=generateComponent.js.map