# Frontend Craftsmanship MCP Server — Business Requirements Document

**Version:** 3.0  
**Date:** June 2026  
**Status:** Final — Ready for Spec Phase

---

## 1. Executive Summary

This document defines the complete business and technical requirements for the **Frontend Craftsmanship MCP Server** — a design intelligence system that connects to any MCP-compatible AI coding agent and forces it to stop producing generic AI-sludge.

The server is a **lean, self-contained TypeScript package** built on the official MCP SDK. It works with every agent that supports the Model Context Protocol — Kiro, Claude Code, Cursor, Antigravity, Codex, Windsurf, and any future MCP-compatible tool.

Its intelligence was derived by studying a curated SKILLS knowledge base — but the SKILLS folder is **not shipped, not referenced, and not required at runtime**. Every rule, easing curve, anti-pattern guard, and industry logic table is **baked directly into the TypeScript files** as hardcoded constants and decision logic.

**Core promise:** Every output is a remix, not a replay. Design memory baked in, not looked up.

---

## 2. The Problem Being Solved

### 2.1 What AI Agents Currently Produce

When given a frontend task, every major AI agent defaults to a recognizable cluster of failures:

| Failure | Manifestation |
|---|---|
| Generic layout | Centered hero, three equal feature cards, lorem ipsum |
| Dead typography | Inter everywhere, no hierarchy, no tracking |
| AI color tells | Purple/blue gradient, oversaturated accents, pure black |
| No motion | Zero animations, no hover states, instant transitions |
| Missing states | Only the happy path — no loading, empty, or error states |
| Visual poverty | No images, fake placeholder names, SVG icon spam |
| Code debt | `h-screen`, `transition: all`, `z-index: 9999` |

### 2.2 What This Server Does

The MCP server acts as a **design forcing function** — it intercepts the generation request, runs it through baked-in design intelligence, and forces the agent to produce something that would pass review at a serious design studio.

---

## 3. Intelligence Source — The SKILLS Knowledge Base

The SKILLS folder was used as **study material during development only** — not as a runtime dependency. Everything learned was distilled and hardcoded into the server's TypeScript files.

### What was distilled from each source:

**Design Rules (from `for best frontend` — 13 skill files)**
- Three-dial system: DESIGN_VARIANCE, MOTION_INTENSITY, VISUAL_DENSITY
- Brief inference protocol — reads page kind, vibe, audience before touching code
- All typography bans and approved alternatives
- All color guardrails (LILA rule, premium consumer palette ban, one-accent rule)
- All layout discipline rules (anti-center, eyebrow restraint, hero stack limits)
- All component anti-patterns (3-equal-cards, wrapped CTA, duplicate CTA intent)
- Industry-specific defaults across 15+ verticals
- 80+ redesign audit checks

**Animation Rules (from `for proper motion and reason` — Emil Kowalski)**
- Animation decision framework: frequency → purpose → easing → duration
- Exact easing cubic-bezier values per interaction type
- Duration table: button 100–160ms, dropdown 150–250ms, modal 200–500ms, UI hard cap 300ms
- Spring configuration philosophy
- Stagger discipline: 30–80ms between items
- GPU-safe animation rules: transform + opacity only
- Accessibility: prefers-reduced-motion handling

**GSAP Code Patterns (from `gsap-skills-main` — 8 skill files)**
- Full tween API patterns (to/from/fromTo, transform aliases, autoAlpha)
- Timeline sequencing patterns
- ScrollTrigger patterns (scrub, pin, batch, horizontal scroll)
- SplitText, Flip, Draggable, MorphSVG patterns
- React cleanup patterns (useGSAP, gsap.context)
- All documented pitfalls as negative rules

**Anti-Pattern Detection (from `for design vocabulary` — Impeccable)**
- 41 deterministic slop/quality rules
- Brand vs Product register distinction
- Design vocabulary command set

**Industry Intelligence (from `ui-ux-pro-max-skill-main`)**
- 161 industry-specific reasoning rules
- 67 UI styles taxonomy
- Industry → palette mapping
- Industry → typography pairing mapping
- Pre-delivery checklist

**The SKILLS folder is not needed after this point.**

---

## 4. Technical Stack

### 4.1 Core Technology

| Decision | Choice | Reason |
|---|---|---|
| Language | TypeScript | Type safety, native to Kiro ecosystem, universal Node.js runtime |
| MCP SDK | `@modelcontextprotocol/sdk` (official) | Maintained by MCP team, not a third-party wrapper |
| Transport | stdio (primary) | Universal — works with every MCP-compatible agent |
| Validation | `zod` | Standard for MCP tool input schemas |
| Runtime | Node.js | Already installed on every developer machine |

### 4.2 Universal Compatibility

Built on the official MCP stdio transport, the server works with every agent that supports MCP:

| Agent | Compatible |
|---|---|
| Kiro | ✅ |
| Claude Code | ✅ |
| Cursor | ✅ |
| Antigravity (Google) | ✅ |
| Codex CLI | ✅ |
| Windsurf | ✅ |
| Continue | ✅ |
| Any future MCP-compatible agent | ✅ |

No agent-specific code. No platform-specific adapters. One server, all clients.

### 4.3 Project Structure

```
mcp-server/
├── src/
│   ├── index.ts              # Entry point — connects server to stdio transport
│   ├── server.ts             # McpServer instance — registers all tools
│   ├── tools/
│   │   ├── getDesignQuestions.ts
│   │   ├── analyzeContext.ts
│   │   ├── generateComponent.ts
│   │   ├── auditComponent.ts
│   │   ├── getAnimationCode.ts
│   │   ├── generateDesignSystem.ts
│   │   └── listSkills.ts
│   ├── intelligence/
│   │   ├── rules.ts          # All design constants — typography, color, layout bans
│   │   ├── industryData.ts   # 161 industry rules distilled as TS objects
│   │   ├── animationEngine.ts # Emil + GSAP patterns baked in
│   │   └── antiSlop.ts       # 41 anti-pattern rules + enforcement logic
│   └── types.ts              # Shared TypeScript types
├── package.json
├── tsconfig.json
└── README.md
```

No SKILLS folder. No CSV files. No external data dependencies.

### 4.4 `package.json` Dependencies

```json
{
  "dependencies": {
    "@modelcontextprotocol/sdk": "latest",
    "zod": "^3.22.0"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "@types/node": "^20.0.0"
  }
}
```

That's it. Two runtime dependencies.

---

## 5. Intelligence Baked Into TypeScript

### `src/intelligence/rules.ts`

```typescript
// ── TYPOGRAPHY ─────────────────────────────────────────────
export const BANNED_FONTS = ["Inter", "Roboto", "Arial", "Open Sans", "Helvetica"];
export const BANNED_DEFAULT_SERIFS = ["Fraunces", "Instrument_Serif"];
export const PREMIUM_SANS = ["Geist", "Outfit", "Cabinet Grotesk", "Satoshi", "Plus Jakarta Sans"];

// ── COLOR ──────────────────────────────────────────────────
export const BANNED_PURE_BLACK = "#000000";
export const AI_PURPLE_GRADIENT_BANNED = true;
export const MAX_ACCENT_COLORS = 1;
export const MAX_SATURATION = 0.80;
export const BANNED_PREMIUM_CONSUMER_BACKGROUNDS = [
  "#f5f1ea", "#f7f5f1", "#fbf8f1", "#efeae0", "#ece6db"
];

// ── LAYOUT ─────────────────────────────────────────────────
export const CENTERED_HERO_BANNED_ABOVE_VARIANCE = 4;
export const MAX_EYEBROWS_PER_N_SECTIONS = { eyebrows: 1, sections: 3 };
export const MAX_ZIGZAG_CONSECUTIVE = 2;
export const MAX_HERO_HEADLINE_LINES = 2;
export const MAX_HERO_SUBTEXT_WORDS = 20;
export const MAX_HERO_TEXT_ELEMENTS = 4;

// ── CODE QUALITY ───────────────────────────────────────────
export const BANNED_CSS_PATTERNS = ["h-screen", "transition: all", "z-index: 9999"];
export const REQUIRED_VIEWPORT_CLASS = "min-h-[100dvh]";
export const REQUIRED_STATES = ["loading", "empty", "error"] as const;
export const NO_LOREM_IPSUM = true;
export const NO_TRUNCATION = true;
```

### `src/intelligence/animationEngine.ts`

```typescript
// ── EASING CURVES (Emil Kowalski) ──────────────────────────
export const EASE_OUT_STRONG     = "cubic-bezier(0.23, 1, 0.32, 1)";
export const EASE_IN_OUT_STRONG  = "cubic-bezier(0.77, 0, 0.175, 1)";
export const EASE_DRAWER         = "cubic-bezier(0.32, 0.72, 0, 1)";

export const DURATION_TABLE = {
  buttonPress:  [100, 160],
  tooltip:      [125, 200],
  dropdown:     [150, 250],
  modal:        [200, 500],
  uiHardCap:    300,
} as const;

export const STAGGER_RANGE_MS = [30, 80] as const;
export const ANIMATE_ONLY_PROPERTIES = ["transform", "opacity"];
export const SPRING_DEFAULT = { type: "spring", duration: 0.5, bounce: 0.2 };

// ── GSAP PATTERN TEMPLATES ─────────────────────────────────
export const GSAP_PATTERNS = {
  scrollReveal: (selector: string, stagger: number) => `
gsap.registerPlugin(ScrollTrigger);
gsap.from("${selector}", {
  y: 40,
  autoAlpha: 0,
  duration: 0.6,
  ease: "${EASE_OUT_STRONG}",
  stagger: ${stagger / 1000},
  scrollTrigger: {
    trigger: "${selector}",
    start: "top 80%",
    once: true
  }
});`,
  staggerEntrance: (...) => `...`,
  textSplit: (...) => `...`,
  springHover: (...) => `...`,
} as const;
```

### `src/intelligence/industryData.ts`

```typescript
export const INDUSTRY_RULES: Record<string, IndustryRule> = {
  saas: {
    stylePriority:    ["Minimalism", "Flat Design", "Bento Grid"],
    colorMood:        "Professional, trust-driven, restrained",
    typographyMood:   "Clean geometric sans",
    keyEffects:       "Subtle hover transitions 200ms, smooth data reveals",
    antiPatterns:     ["neon glows", "bouncy animations", "glassmorphism overuse"],
    recommendedFonts: ["Geist", "Satoshi"],
    recommendedPalette: { bg: "#f9fafb", text: "#111827", accent: "#2563EB" }
  },
  fintech: {
    stylePriority:    ["Dark Mode", "Glassmorphism controlled", "Minimalism"],
    colorMood:        "Trust, precision, dark",
    typographyMood:   "Sharp, precise, tabular numbers",
    keyEffects:       "Micro-interactions, data animations, 150ms transitions",
    antiPatterns:     ["AI purple gradients", "playful bounce", "excess motion"],
    recommendedFonts: ["Geist", "IBM Plex Sans"],
    recommendedPalette: { bg: "#0a0a0a", text: "#f4f4f5", accent: "#3b82f6" }
  },
  ecommerce: { ... },
  healthcare: { ... },
  gaming: { ... },
  portfolio: { ... },
  agency: { ... },
  // ... all 161 contexts condensed
};
```

---

## 6. MCP Tools — Full Specification

### Tool 1: `get_design_questions`

Returns the mandatory pre-build questionnaire. Nothing generates until this is answered.

**Input schema:** `{ use_case: z.string() }`

**7 Question Categories:**

| # | Category | Key Questions |
|---|---|---|
| 1 | 🎨 Vibe | App type, target emotion, existing brand |
| 2 | 🧩 Components | Nav pattern, 3–5 core components, responsive approach |
| 3 | ⚡ Motion | Motion level, library preference, hover speed |
| 4 | 🧠 Complexity | Static/API, real-time needs, optimistic UI |
| 5 | 🧪 Industry | Vertical, 10-second goal, reliable vs magical |
| 6 | 🛠 Stack | Framework, styling approach, bundler |
| 7 | 🚀 Anti-AI Filters | Glassmorphism intent, hero type, placeholder plan |

---

### Tool 2: `analyze_context`

Processes answers and produces a design plan before any code is written.

**Input schema:** `{ answers: z.object({...}), user_request: z.string() }`

**Output includes:**
- One-line Design Read commitment
- Dial values (VARIANCE / MOTION / DENSITY)
- Register (brand vs product)
- Industry rule set applied
- Style direction
- Palette + typography recommendation
- `// REMIX NOTES` template

---

### Tool 3: `generate_component`

The main code generation tool. Only callable after `analyze_context`.

**Input schema:** `{ component_type: z.string(), requirements: z.object({...}), animation_library: z.enum(["gsap", "motion", "css", "auto"]) }`

**Guaranteed in every output:**
- `// REMIX NOTES` header — which rules applied, what was tweaked
- Full production code — zero truncation, zero placeholders
- Minimum 3 animations unless explicitly disabled
- Loading, empty, and error states
- `prefers-reduced-motion` respected
- WCAG AA contrast on all interactive elements
- `min-h-[100dvh]` not `h-screen`
- No `transition: all`
- No Inter unless requested
- No centered hero when VARIANCE > 4
- Explicit mobile collapse on every multi-column layout

---

### Tool 4: `audit_component`

Runs 41 anti-pattern rules against provided code.

**Input schema:** `{ code: z.string(), context: z.object({...}).optional() }`

**Output:** Flagged issues with rule ID, category (slop/quality), severity, snippet, fix suggestion, and overall score.

---

### Tool 5: `get_animation_code`

Generates standalone animation code with all Emil Kowalski + GSAP best practices applied.

**Input schema:** `{ animation_type: z.enum(["scroll-reveal", "stagger-entrance", "spring-hover", "text-split", "draw-svg", "morph", "drag", "page-transition"]), target: z.string(), options: z.object({...}) }`

---

### Tool 6: `generate_design_system`

Returns a complete design system based on industry rules in `industryData.ts`.

**Input schema:** `{ query: z.string(), project_name: z.string(), format: z.enum(["json", "css-variables", "tailwind-config", "markdown"]) }`

**Output:** Full palette (CSS variables), typography pairing, landing pattern, key effects, anti-patterns, pre-delivery checklist.

---

### Tool 7: `list_skills`

Returns the knowledge inventory — what design domains are covered, what rules are active, what industry contexts are supported.

---

## 7. The "No Xerox" Guardrails

Hardcoded in `antiSlop.ts`. Cannot be bypassed:

| Rule | Enforcement |
|---|---|
| `// REMIX NOTES` mandatory | Output fails validation without it |
| No Inter by default | Replaced with PREMIUM_SANS alternatives |
| No centered hero (VARIANCE > 4) | Layout engine overrides to asymmetric |
| No `transition: all` | Replaced with specific property transitions |
| No `h-screen` | Replaced with `min-h-[100dvh]` |
| No lorem ipsum | Flagged, replacement required |
| No pure `#000000` | Replaced with off-black |
| Animations: transform + opacity only | Non-GPU properties flagged and removed |
| prefers-reduced-motion respected | matchMedia wrapper auto-applied |
| Loading + empty + error states required | Auto-scaffolded if missing |
| Max 1 eyebrow per 3 sections | Section counter enforced |
| No AI purple/blue gradient | Color validator rejects it |
| No 3-equal-card layout | Generator uses asymmetric grid |
| Custom cubic-bezier required | No `linear` or `ease-in-out` on UI elements |

---

## 8. Agent Configuration

### Kiro (`mcp.json`)

```json
{
  "mcpServers": {
    "frontend-craftsmanship": {
      "command": "node",
      "args": ["./mcp-server/dist/index.js"],
      "autoApprove": [
        "get_design_questions",
        "analyze_context",
        "generate_component",
        "audit_component",
        "get_animation_code",
        "generate_design_system",
        "list_skills"
      ],
      "disabled": false
    }
  }
}
```

### Claude Code

```bash
claude mcp add frontend-craftsmanship -- node /path/to/mcp-server/dist/index.js
```

### Cursor

Settings → MCP → Add Server → `node /path/to/mcp-server/dist/index.js`

### Any Other Agent

Any agent that accepts stdio MCP servers works. Point it at `node dist/index.js`.

---

## 9. Kiro Steering File

`.kiro/steering/behavior.md`

```markdown
# Frontend Craftsmanship MCP — Behavior Rules

## Mandatory Protocol
Before generating ANY frontend code:
1. Call `get_design_questions` first
2. Present all 7 categories to the user  
3. Wait for complete answers
4. Call `analyze_context` with the answers
5. Only then call `generate_component`

## Output Rules
- ALWAYS include // REMIX NOTES in generated code
- NEVER output truncated or placeholder code
- ALWAYS include loading, empty, and error states
- ALWAYS respect prefers-reduced-motion
- NEVER use Inter font without explicit user request
- NEVER output centered hero layouts without explicit request
```

---

## 10. Phased Delivery

### Phase 1 — MVP (2–3 weeks)

- Full TypeScript project setup with official MCP SDK
- All 7 tools registered and functional
- `rules.ts` — all design constants baked in
- `industryData.ts` — key industry rules (top 20 verticals)
- `animationEngine.ts` — Emil + GSAP patterns
- `antiSlop.ts` — all 14 hard rules enforced
- `generateComponent` for 5 component types: hero, card grid, nav, form, feature section
- Kiro + Claude Code configuration verified

**Success criteria:**
- Questions asked before every generation
- REMIX NOTES in 100% of outputs
- Zero banned patterns in any output
- Min 3 animations per component
- Works in Kiro AND Claude Code

### Phase 2 — Full Intelligence (3–4 weeks)

- All 15+ component types
- All 161 industry contexts
- All 41 anti-pattern rules in `auditComponent`
- Full `getAnimationCode` — GSAP + Motion
- Full `generateDesignSystem` — CSS variables + Tailwind config output
- Verified across Cursor, Antigravity, Codex

### Phase 3 — Production Polish (4–6 weeks)

- Build/publish pipeline (`npm publish`)
- Automated test suite for rule enforcement
- HTTP transport option (SSE) for web-based agents
- Full README with per-agent setup instructions

---

## 11. Success Metrics

| Metric | Target |
|---|---|
| Question completion rate | 95% of generations |
| REMIX NOTES present | 100% of outputs |
| No banned patterns | 100% clean |
| Animations present | ≥3 per component |
| Audit pass rate (first-pass) | ≥80% |
| Agent compatibility | Kiro, Claude Code, Cursor, Antigravity, Codex |

---

## 12. What This Server Is NOT

| Not this | This instead |
|---|---|
| Not a file reader | Intelligence baked in as TypeScript constants |
| Not a component library | A rules engine that generates unique code |
| Not dependent on SKILLS folder | SKILLS was study material only |
| Not platform-specific | Works on any MCP-compatible agent |
| Not a template copier | A remix engine with anti-copy guardrails |
| Not FastMCP | Official `@modelcontextprotocol/sdk` — maintained, typed, universal |

---

## 13. Note on SKILLS Folder

The `SKILLS` folder was used **exclusively as reference material during the design phase** of this BRD. It is not shipped, not referenced at runtime, and not required in the final codebase.

Every rule, constant, pattern, and decision function in the server was **derived from studying SKILLS** and then **hardcoded into TypeScript**. The SKILLS folder can remain in the workspace as reference but plays no role in the MCP server.
