# Frontend Craftsmanship MCP Server

A design intelligence system that forces AI agents to stop producing generic AI-sludge and deliver production-grade, animated, creative frontend code.

**Works with:** Kiro, Claude Code, Cursor, Antigravity, Codex, Windsurf, Continue — any MCP-compatible agent.

---

## What it does

Every AI agent defaults to the same cluster of failures: Inter everywhere, centered hero over dark mesh, purple/blue gradient, three equal feature cards, no animations, no loading states. This MCP server is a forcing function that intercepts the generation request and makes the agent produce something that would pass review at a serious design studio.

**The key differentiator:** Two people building the same thing (e.g. "agricultural e-commerce platform") answer 12 smart questions differently, get a completely different design fingerprint, and receive completely different output. The questions are what creates uniqueness — not random rotation.

---

## Setup

### 1. Build

```bash
cd mcp-server
npm install
npm run build
```

### 2. Connect to Kiro

Copy `mcp.json` from the project root into your Kiro MCP configuration, or add this to your existing `mcp.json`:

```json
{
  "mcpServers": {
    "frontend-craftsmanship": {
      "command": "node",
      "args": ["/path/to/mcp-server/dist/index.js"],
      "autoApprove": [
        "get_design_questions",
        "analyze_context",
        "generate_component",
        "audit_component",
        "get_animation_code",
        "generate_design_system",
        "list_skills"
      ]
    }
  }
}
```

### 3. Connect to Claude Code

```bash
claude mcp add frontend-craftsmanship -- node /path/to/mcp-server/dist/index.js
```

### 4. Connect to Cursor

Settings → MCP → Add Server → command: `node /path/to/mcp-server/dist/index.js`

### 5. Connect to any other MCP agent

Point it at `node dist/index.js` via stdio transport — works universally.

---

## Workflow

```
1. get_design_questions("build me an agricultural e-commerce platform")
   → Returns 12 smart questions across 7 categories

2. analyze_context(answers, request)
   → Returns unique design fingerprint + full design context
   → Fingerprint: AGRI-FORE-SAT-ASYM-BENT-EDIT-754

3. generate_component("hero", request, answers)
   → Returns rich generation brief with design contract
   → Agent uses brief to generate production-ready code

4. audit_component(generated_code)
   → Runs 41 anti-pattern rules
   → Returns score/100 + specific fixes
```

---

## Tools

| Tool | Purpose |
|------|---------|
| `get_design_questions` | 12 smart pre-build questions across 7 categories. Every answer shapes the output. |
| `analyze_context` | Converts answers into a unique design fingerprint + full design context |
| `generate_component` | Returns the rich generation brief the agent uses to produce code |
| `audit_component` | Runs 41 deterministic rules, returns score + fixes |
| `get_animation_code` | Animation code with Emil Kowalski discipline + GSAP best practices |
| `generate_design_system` | Full industry-specific design system (palette, typography, anti-patterns) |
| `list_skills` | Full knowledge inventory |

---

## The Brain

Intelligence baked in — no external files, no runtime dependencies beyond `@modelcontextprotocol/sdk` and `zod`:

- **20+ industry verticals** — each with its own design contract, palette, typography, trust-breakers, quality signals
- **41 anti-pattern rules** — icon-tile-stack, purple gradient, bounce easing, h-screen, transition:all, lorem ipsum, and more
- **8 hero architectures** — cinematic-centered, asymmetric-split, image-canvas, editorial-offset, bottom-left, stacked-minimal, inline-typography, inverted-classic
- **8 layout archetypes** — asymmetric-bento, editorial-alternating, poster-stacked, gallery-led, swiss-grid, z-axis-cascade, split-screen, data-table-led
- **6 motion signatures** — micro-precision, editorial-scroll, spring-physics, cinematic-entrance, data-transition, calm-fade
- **8 curated palettes** — none of them are the industry cliché
- **Emil Kowalski animation rules** — exact easing curves, duration table, spring config, frequency gate
- **GSAP patterns** — scroll-reveal, stagger, text-split, horizontal-scroll (with `ease: "none"` enforcement), React cleanup

---

## Hard Rules (always enforced)

Every output automatically enforces:

- `// REMIX NOTES` block mandatory
- `min-h-[100dvh]` not `h-screen`
- `transition-[transform,opacity]` not `transition: all`
- No Inter font (premium alternatives used)
- No AI purple/blue gradient
- No centered hero when VARIANCE > 4
- No 3-equal-card layout
- No pure `#000000`
- Animations: `transform` + `opacity` only
- `prefers-reduced-motion` always respected
- Loading + empty + error states always included
- Max 1 eyebrow label per 3 sections

---

## Project Structure

```
mcp-server/
├── src/
│   ├── index.ts                    # Entry point (stdio transport)
│   ├── server.ts                   # McpServer — registers all 7 tools
│   ├── types.ts                    # Shared TypeScript types
│   ├── intelligence/
│   │   ├── rules.ts                # All design constants (fonts, colors, layout rules)
│   │   ├── industryData.ts         # 20+ industry rules + keyword matcher
│   │   ├── animationEngine.ts      # Emil Kowalski + GSAP patterns
│   │   ├── antiSlop.ts             # 41 anti-pattern rules + auto-fix + remix notes
│   │   ├── questionEngine.ts       # 12-question pre-build brief
│   │   └── contextAnalyzer.ts      # Brain: answers → unique design context
│   └── tools/
│       ├── getDesignQuestions.ts
│       ├── analyzeContext.ts
│       ├── generateComponent.ts
│       ├── auditComponent.ts
│       ├── getAnimationCode.ts
│       ├── generateDesignSystem.ts
│       └── listSkills.ts
└── dist/                           # Built output (run npm run build)
```

---

## Development

```bash
npm run build      # compile TypeScript → dist/
npm run dev        # watch mode
npm run typecheck  # type-check without emitting
```
