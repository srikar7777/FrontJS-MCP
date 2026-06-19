import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { INDUSTRY_RULES } from "../intelligence/industryData.js";
import { ANTI_PATTERN_RULES } from "../intelligence/antiSlop.js";
import { CURATED_PALETTES, TYPOGRAPHY_PAIRINGS, HERO_ARCHITECTURES, LAYOUT_ARCHETYPES } from "../intelligence/rules.js";
import { MOTION_SIGNATURE_DESCRIPTIONS } from "../intelligence/animationEngine.js";

export function registerListSkills(server: McpServer): void {
  server.tool(
    "list_skills",
    "Returns the complete knowledge inventory — what design domains are covered, what rules are active, industry contexts, anti-pattern rules, and available archetypes.",
    {},
    async (_args) => {
      const output = [
        `# Frontend Craftsmanship — Knowledge Inventory`,
        ``,
        `## Tools Available`,
        `| Tool | Purpose |`,
        `|------|---------|`,
        `| \`get_design_questions\` | Mandatory pre-build questionnaire (12 smart questions, 7 categories) |`,
        `| \`analyze_context\` | Converts answers → design context with unique fingerprint |`,
        `| \`generate_component\` | Generates production-ready components with full design contract |`,
        `| \`audit_component\` | Runs 41 anti-pattern rules, returns score + specific fixes |`,
        `| \`get_animation_code\` | Animation code with Emil Kowalski discipline + GSAP best practices |`,
        `| \`generate_design_system\` | Full design system for any industry (palette, type, anti-patterns) |`,
        `| \`list_skills\` | This overview |`,
        ``,
        `---`,
        ``,
        `## Industry Contexts (${Object.keys(INDUSTRY_RULES).length} verticals)`,
        ...Object.entries(INDUSTRY_RULES).map(([key, rule]) =>
          `- **${key}** — ${rule.colorMood.split(",")[0]!.trim()} | Fonts: ${rule.recommendedFonts.join(", ")}`
        ),
        ``,
        `---`,
        ``,
        `## Anti-Pattern Rules (${ANTI_PATTERN_RULES.length} rules)`,
        `| ID | Category | Severity |`,
        `|----|----------|----------|`,
        ...ANTI_PATTERN_RULES.map(r =>
          `| \`${r.id}\` | ${r.category} | ${r.severity} |`
        ),
        ``,
        `---`,
        ``,
        `## Typography Pairings (${TYPOGRAPHY_PAIRINGS.length} curated)`,
        ...TYPOGRAPHY_PAIRINGS.map(p =>
          `- **${p.display}** (display) + **${p.body}** (body) + **${p.mono}** (mono)`
        ),
        ``,
        `**Banned fonts:** ${["Inter", "Roboto", "Arial", "Open Sans"].join(", ")}`,
        ``,
        `---`,
        ``,
        `## Curated Palettes (${CURATED_PALETTES.length})`,
        ...CURATED_PALETTES.map(p =>
          `- **${p.name}** — ${p.description} | Moods: ${p.moods.join(", ")}`
        ),
        ``,
        `---`,
        ``,
        `## Hero Architectures (${HERO_ARCHITECTURES.length})`,
        ...HERO_ARCHITECTURES.map(h =>
          `- **${h.label}** (\`${h.id}\`) — ${h.description}`
        ),
        ``,
        `---`,
        ``,
        `## Layout Archetypes (${LAYOUT_ARCHETYPES.length})`,
        ...LAYOUT_ARCHETYPES.map(l =>
          `- **${l.label}** (\`${l.id}\`) — ${l.description}`
        ),
        ``,
        `---`,
        ``,
        `## Motion Signatures (6)`,
        ...Object.entries(MOTION_SIGNATURE_DESCRIPTIONS).map(([sig, desc]) =>
          `- **${sig}** — ${desc}`
        ),
        ``,
        `---`,
        ``,
        `## Design Rules Enforced`,
        `- All animations: \`transform\` and \`opacity\` only`,
        `- No \`h-screen\` (use \`min-h-[100dvh]\`)`,
        `- No \`transition: all\``,
        `- No pure \`#000000\``,
        `- No Inter font by default`,
        `- No AI purple/blue gradient`,
        `- No centered hero when VARIANCE > 4`,
        `- No 3-equal-card layout`,
        `- prefers-reduced-motion always respected`,
        `- Loading + empty + error states always included`,
        `- Max 1 eyebrow label per 3 sections`,
        `- \`// REMIX NOTES\` in every output`,
        ``,
        `---`,
        ``,
        `## Workflow`,
        `\`\`\``,
        `1. get_design_questions(use_case)`,
        `2. analyze_context(answers, request)   ← unique design fingerprint`,
        `3. generate_component(type, request, answers)`,
        `4. audit_component(generated_code)     ← verify compliance`,
        `\`\`\``,
      ].join("\n");

      return {
        content: [{ type: "text" as const, text: output }],
      };
    }
  );
}
