# Frontend Craftsmanship MCP Server

A design intelligence layer for AI coding agents. Connects via the Model Context Protocol and forces agents to stop producing generic frontend output — no more Inter everywhere, centered heroes, AI purple gradients, or code that only handles the happy path.

Works with every MCP-compatible agent: Claude Code, Cursor, Kiro, Windsurf, Codex CLI, Antigravity, and anything else that speaks stdio MCP.

---

## The Problem

Every AI agent given a frontend task defaults to the same cluster of failures:

| Failure | What you see |
|---------|-------------|
| Generic layout | Centered hero, three equal feature cards, lorem ipsum |
| Dead typography | Inter everywhere, no hierarchy, no tracking |
| AI color tells | Purple/blue gradient, oversaturated accents, pure `#000000` |
| No motion | Zero animations, no hover states, instant transitions |
| Missing states | Only the happy path — no loading, empty, or error states |
| Code debt | `h-screen`, `transition: all`, `z-index: 9999` |

This server intercepts the agent's generation workflow, runs the request through baked-in design intelligence, and produces a unique design fingerprint before a single line of code is written.

**Every output is a remix, not a replay.**

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    MCP Client (Agent)                   │
│         Claude Code / Cursor / Kiro / Windsurf          │
└────────────────────────┬────────────────────────────────┘
                         │ stdio (MCP protocol)
┌────────────────────────▼────────────────────────────────┐
│              Frontend Craftsmanship MCP Server          │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │                    7 Tools                       │   │
│  │  get_design_questions  →  analyze_context        │   │
│  │  generate_component    →  audit_component        │   │
│  │  get_animation_code       generate_design_system │   │
│  │  list_skills                                     │   │
│  └──────────────────────┬──────────────────────────┘   │
│                         │                               │
│  ┌──────────────────────▼──────────────────────────┐   │
│  │              Intelligence Layers                 │   │
│  │                                                  │   │
│  │  rules.ts          ← typography, color, layout   │   │
│  │  industryData.ts   ← 9 vertical design rules     │   │
│  │  animationEngine.ts← Emil Kowalski + GSAP        │   │
│  │  antiSlop.ts       ← 41 deterministic rules      │   │
│  │  contextAnalyzer.ts← answers → design decisions  │   │
│  │  questionEngine.ts ← 7-category questionnaire    │   │
│  │  sessionStore.ts   ← fingerprint enforcement     │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Key Design Decisions

**Rules baked into TypeScript, not files.** No file I/O at runtime. No external dependencies beyond the MCP SDK and zod. All intelligence is hardcoded constants and decision logic — fully deterministic, portable, and zero-latency.

**stdio transport.** The universal MCP transport. Works with every agent without platform-specific adapters. One binary, all clients.

**Official `@modelcontextprotocol/sdk`.** Not a third-party wrapper. Maintained by the MCP team, typed, stable.

**Session store enforcement.** `analyze_context` stores its computed design context in memory keyed by a fingerprint. `generate_component` retrieves it — proving the analysis step actually ran. Without it, generation hard-blocks.

---

## The Mandatory Workflow

```
get_design_questions
        ↓
  (present to user, collect answers)
        ↓
analyze_context  ─────────────────→  stores DesignContext
        ↓                            returns context_fingerprint
generate_component(fingerprint)  ──→  returns design contract
        ↓
  (agent writes full code following the contract)
        ↓
audit_component(code)
        ↓
  score ≥ 80? ──YES──→  present to user
       │
       NO
        ↓
  fix issues → audit again → loop until passing
```

**Why this order is enforced:**
- `get_design_questions` produces differentiated input — two users building the same thing with different answers get completely different designs
- `analyze_context` converts those answers into a unique fingerprint — the session store holds the result
- `generate_component` requires the fingerprint — no fingerprint means a hard workflow gate error, not a silent fallback
- `audit_component` runs 41 deterministic checks and blocks the agent from showing unaudited code to the user

---

## Connecting to Your Agent

### Claude Code

```bash
claude mcp add frontend-craftsmanship -- node /path/to/FrontJS-MCP/mcp-server/dist/index.js
```

Or add to your project's `.mcp.json`:

```json
{
  "mcpServers": {
    "frontend-craftsmanship": {
      "command": "node",
      "args": ["/path/to/FrontJS-MCP/mcp-server/dist/index.js"]
    }
  }
}
```

The `CLAUDE.md` file at the repo root is auto-loaded by Claude Code — it instructs the agent on the mandatory workflow without you having to explain it each session.

### Claude CLI

Same as Claude Code — the CLI uses the same MCP configuration:

```bash
claude mcp add frontend-craftsmanship -- node /path/to/FrontJS-MCP/mcp-server/dist/index.js
```

Verify it's connected:
```bash
claude mcp list
```

### Cursor

1. Open Cursor Settings (`Cmd+Shift+J`)
2. Go to **Cursor Settings → MCP**
3. Add a new server with this config:

```json
{
  "mcpServers": {
    "frontend-craftsmanship": {
      "command": "node",
      "args": ["/path/to/FrontJS-MCP/mcp-server/dist/index.js"]
    }
  }
}
```

Or edit `~/.cursor/mcp.json` directly.

### Kiro

The repo includes a pre-configured `mcp.json` at the root. Copy or symlink it to your Kiro workspace:

```json
{
  "mcpServers": {
    "frontend-craftsmanship": {
      "command": "node",
      "args": ["/path/to/FrontJS-MCP/mcp-server/dist/index.js"],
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

The `.kiro/steering/behavior.md` file is also included — Kiro reads this as a system-level behavior override that enforces the mandatory workflow at the agent level.

### Windsurf

Edit `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "frontend-craftsmanship": {
      "command": "node",
      "args": ["/path/to/FrontJS-MCP/mcp-server/dist/index.js"]
    }
  }
}
```

Restart Cascade after saving.

### Codex CLI

Add to your Codex config (`~/.codex/config.yaml` or the project-level equivalent):

```yaml
mcp_servers:
  frontend-craftsmanship:
    command: node
    args:
      - /path/to/FrontJS-MCP/mcp-server/dist/index.js
```

Or via the CLI if your version supports it:

```bash
codex mcp add frontend-craftsmanship -- node /path/to/FrontJS-MCP/mcp-server/dist/index.js
```

### Antigravity (Google)

Add to your Antigravity MCP configuration:

```json
{
  "mcpServers": {
    "frontend-craftsmanship": {
      "command": "node",
      "args": ["/path/to/FrontJS-MCP/mcp-server/dist/index.js"],
      "transport": "stdio"
    }
  }
}
```

### Continue

Edit `.continue/config.json` in your project or `~/.continue/config.json` globally:

```json
{
  "mcpServers": [
    {
      "name": "frontend-craftsmanship",
      "command": "node",
      "args": ["/path/to/FrontJS-MCP/mcp-server/dist/index.js"]
    }
  ]
}
```

### Any Other MCP-Compatible Agent

The server uses standard stdio MCP transport. Point any agent that accepts `command` + `args` at:

```
node /path/to/FrontJS-MCP/mcp-server/dist/index.js
```

No agent-specific adapters. No HTTP server to run. No environment variables required.

---

## Running the Server

```bash
# Clone the repo
git clone https://github.com/srikar7777/FrontJS-MCP.git
cd FrontJS-MCP

# Install dependencies
cd mcp-server && npm install

# Run (dist is pre-built — no build step needed)
node dist/index.js

# Or rebuild from source after changes
npm run build
```

The server logs `Frontend Craftsmanship MCP Server running on stdio` to stderr on startup. Stdout is reserved for MCP protocol messages.

---

## Tools Reference

### `get_design_questions` — Step 1

Returns the mandatory pre-build questionnaire. Call this first before any generation.

**Input:**
```typescript
{
  use_case: string  // Brief description of what is being built
}
```

**Output:** A structured questionnaire across 7 categories:

| # | Category | Key Questions |
|---|----------|--------------|
| 1 | Vibe | App type, target emotion, existing brand |
| 2 | Components | Nav pattern, core components, responsive approach, page type |
| 3 | Motion | Motion level, animation library, hover feel, purpose |
| 4 | Complexity | Data approach, real-time needs, optimistic UI, auth |
| 5 | Industry | Vertical, user's 10-second goal, trust vs magic, audience |
| 6 | Stack | Framework, styling, Tailwind version, bundler, TypeScript |
| 7 | Anti-AI Filters | Glassmorphism intent, hero type, placeholder plan, color personality |

Every question includes a rationale explaining why it matters — so the user understands the questionnaire is shaping their design, not collecting arbitrary data.

---

### `analyze_context` — Step 2

Takes the user's answers and produces a complete design context with a unique fingerprint.

**Input:**
```typescript
{
  answers: Record<string, string | string[] | boolean | number>,
  user_request: string
}
```

**Output includes:**
- **Design Read** — one-line commitment: `"Reading this as: brand surface for b2b-technical audience in fintech, dials 7/6/5..."`
- **Fingerprint** — e.g. `FINT-ZIN-GEI-ASYM-ASYM-SCRO-765` — unique to this exact set of answers
- **Three Dials** — VARIANCE / MOTION / DENSITY values inferred from answers
- **Register** — `brand` (distinctiveness is the bar) or `product` (familiarity is the bar)
- **Palette** — 7 color values chosen for this industry + personality combination
- **Typography** — display / body / mono pairing with full CSS font stacks
- **Hero Architecture** — which of 6 hero patterns applies
- **Layout Archetype** — which of 7 layout patterns applies
- **Motion Signature** — the animation approach for this context
- **Anti-Pattern Overrides** — the specific bans applied for this combination

The fingerprint is stored in the session store. Pass it to `generate_component`.

---

### `generate_component` — Step 3

Requires the `context_fingerprint` from `analyze_context`. Returns a rich design contract for the agent to follow when writing code.

**Input:**
```typescript
{
  component_type: "hero" | "card-grid" | "nav" | "form" | "feature-section" |
                  "pricing" | "testimonials" | "dashboard-header" | "data-table" |
                  "modal" | "sidebar" | "footer" | "cta-section" | "stats-section" | "timeline",
  user_request: string,
  context_fingerprint: string,          // from analyze_context — required
  animation_library?: "gsap" | "motion" | "css" | "auto",
  framework_override?: string,          // override the framework from answers
  skip_questionnaire?: boolean          // only if user explicitly refuses the questionnaire
}
```

**Without a valid fingerprint:** returns a hard workflow gate error with the full remediation steps.

**With a valid fingerprint:** returns a design contract containing:
- Exact palette values (7 hex codes)
- Typography stacks (full CSS font-family strings)
- Hero and layout archetype with description
- Motion signature and animation library
- 15 non-negotiable hard rules embedded in the prompt
- Industry-specific trust breakers to avoid and quality signals to include
- Pre-generation checklist

**Audit gate is injected at both the top and bottom** — the agent cannot start generating without seeing the audit requirement, and cannot finish without being reminded to run it.

---

### `audit_component` — Step 4

Runs 41 deterministic anti-pattern rules against the generated code. Auto-fixes safe violations before scoring.

**Input:**
```typescript
{
  code: string,
  auto_fix?: boolean  // default: true — mechanically corrects safe violations
}
```

**Auto-fix handles:**
- `h-screen` → `min-h-[100dvh]`
- `transition: all` → `transition-property: transform, opacity`
- Pure `#000000` → `#0a0a0a`

**Output:**
- Score 0–100
- `✅ CLEARED` (score ≥ 80) — agent may present code to user
- `⛔ BLOCKED` (score < 80) — agent must fix issues, re-audit, loop until passing
- Issues grouped by severity: Critical → High → Medium → Low
- Each issue includes: rule ID, category, fix description

**Rule categories:**
- `slop` — AI-tell patterns (3-equal-cards, centered hero, Inter font, lorem ipsum)
- `quality` — engineering quality (transition:all, h-screen, z-index abuse)
- `accessibility` — WCAG issues (missing prefers-reduced-motion, poor contrast signals)
- `performance` — GPU budget violations (animating non-composited properties)

---

### `get_animation_code`

Generates standalone animation code with Emil Kowalski discipline and GSAP best practices baked in. Use this when you need animation code outside of the main component generation flow.

**Input:**
```typescript
{
  animation_type: "scroll-reveal" | "stagger-entrance" | "spring-hover" |
                  "text-split" | "scrub-timeline" | "horizontal-scroll" |
                  "draw-svg" | "page-transition" | "magnetic-button",
  selector: string,                        // CSS selector or element description
  framework?: "vanilla" | "react" | "vue" | "svelte",
  library?: "gsap" | "motion" | "css",
  stagger_ms?: number,                     // 30–80ms recommended
  split_type?: "chars" | "words" | "lines",
  scrub?: boolean
}
```

Every output includes:
- Correct easing for the animation type
- Correct duration (respects the UI hard cap of 300ms)
- Cleanup patterns (useGSAP for React, gsap.context() for vanilla)
- `prefers-reduced-motion` handling
- Explanatory notes on why the values were chosen

**Easing reference baked in:**
| Purpose | Curve |
|---------|-------|
| Enter / Exit | `cubic-bezier(0.23, 1, 0.32, 1)` |
| On-screen move | `cubic-bezier(0.77, 0, 0.175, 1)` |
| Drawer / Sheet | `cubic-bezier(0.32, 0.72, 0, 1)` |
| Hover color | `ease` |
| Constant loop | `linear` |

---

### `generate_design_system`

Returns a complete, industry-specific design system without requiring the questionnaire flow.

**Input:**
```typescript
{
  query: string,         // e.g. "fintech banking app dark mode"
  project_name: string,
  format?: "markdown" | "css-variables" | "json"
}
```

**Output includes:**
- Full palette as CSS custom properties or JSON
- Typography pairing with complete font stacks
- Spacing scale
- Shadow tokens
- Easing tokens
- Style direction (priority styles, color mood, key effects)
- Anti-patterns specific to the detected industry
- Trust breakers
- Quality signals
- Pre-delivery checklist

---

### `list_skills`

Returns the complete knowledge inventory — what design domains are covered, what rules are active, which industry contexts are supported, and what archetypes are available.

**Input:** none

Use this to orient yourself before a session or to show users what the server knows.

---

## The Three Dials

Every design context is expressed through three dials inferred from the user's answers. The user never sets them manually.

| Dial | Range | Low end | High end |
|------|-------|---------|----------|
| **VARIANCE** | 1–10 | Perfect symmetry, grid-aligned | Artsy chaos, broken grid |
| **MOTION** | 1–10 | Static, functional, no animations | Cinematic, physics-driven |
| **DENSITY** | 1–10 | Art gallery airy, lots of space | Cockpit packed, data everywhere |

**How dials drive decisions:**
- `VARIANCE > 4` → centered hero banned, asymmetric layouts enforced
- `VARIANCE ≥ 8` → z-axis cascade or asymmetric bento layout
- `MOTION ≤ 3` → micro-interactions only, no scroll animations
- `MOTION ≥ 7` → GSAP ScrollTrigger, physics springs, text splits
- `DENSITY ≥ 7` → card containers banned, border-t and divide-y preferred

---

## Industry Verticals

| Vertical | Style Priority | Default Accent | Register |
|----------|---------------|----------------|----------|
| `saas` | Minimalism, Bento Grid, Flat | `#2563EB` | product |
| `fintech` | Dark Mode, Glassmorphism controlled | `#3b82f6` | product |
| `banking` | Conservative, Trust-first | `#1d4ed8` | product |
| `healthcare` | Clean, Warm, Accessible | `#0ea5e9` | product |
| `ecommerce` | Editorial, Image-led | `#111827` | brand |
| `restaurant` | Immersive, Appetite-first | `#b45309` | brand |
| `portfolio` | Distinctive, Gallery-led | custom | brand |
| `gaming` | Dark, Immersive, High contrast | `#a855f7` | brand |
| `productivity` | Focused, Distraction-free | `#6366f1` | product |

Each vertical defines: anti-patterns specific to that industry, trust breakers (what destroys user trust in that context), quality signals (what signals craft and care), typography mood, and motion bias.

---

## Hard Anti-Pattern Rules

These 14 rules are enforced in every generated component. They cannot be bypassed:

| Rule | Enforcement |
|------|-------------|
| `// REMIX NOTES` mandatory | Output fails audit without it |
| No Inter by default | Replaced with curated alternative |
| No centered hero when VARIANCE > 4 | Layout engine overrides to asymmetric |
| No `transition: all` | Auto-fixed to specific properties |
| No `h-screen` | Auto-fixed to `min-h-[100dvh]` |
| No lorem ipsum | Flagged, replacement required |
| No pure `#000000` | Auto-fixed to off-black |
| No emoji as icons | Use `@phosphor-icons/react` |
| Animations: transform + opacity only | Non-GPU properties flagged |
| `prefers-reduced-motion` respected | matchMedia wrapper required |
| Loading state required | Auto-scaffolded if missing |
| Empty state required | Auto-scaffolded if missing |
| Error state required | Auto-scaffolded if missing |
| No AI purple/blue gradient | Color validator rejects it |
| No 3-equal-card layout | Asymmetric grid enforced |
| Custom cubic-bezier required | `linear` and `ease-in-out` banned on UI |

---

## Hero Architectures

| ID | Label | When Used |
|----|-------|-----------|
| `asymmetric-split` | Asymmetric Split | Landing pages, VARIANCE > 4 |
| `editorial-offset` | Editorial Offset | Portfolio, editorial pages |
| `image-canvas` | Full-Bleed Canvas | Ecommerce, luxury, restaurant |
| `stacked-minimal` | Stacked Minimal | Low variance, dashboards |
| `cinematic-centered` | Cinematic Centered | Only when user explicitly requests centered |
| `floating-cards` | Floating Cards | SaaS features, product showcases |

---

## Layout Archetypes

| ID | Label | When Used |
|----|-------|-----------|
| `asymmetric-bento` | Asymmetric Bento | VARIANCE ≥ 6, landing pages |
| `editorial-alternating` | Editorial Alternating | Content sites, feature sections |
| `gallery-led` | Gallery Led | Portfolio, image-heavy sites |
| `data-table-led` | Data Table Led | Dashboards, DENSITY ≥ 7 |
| `swiss-grid` | Swiss Grid | App UI, forms, strict structure |
| `poster-stacked` | Poster Stacked | Marketing, ecommerce |
| `z-axis-cascade` | Z-Axis Cascade | VARIANCE ≥ 8, agency sites |

---

## Remix Fingerprint

Every `analyze_context` call produces a fingerprint like:

```
FINT-ZIN-GEI-ASYM-ASYM-SCRO-765
```

Decoded: `industry(4)-palette(3)-font(3)-hero(4)-layout(4)-motion(4)-dials(3)`

Same answers → same fingerprint → same design system.
Different answers → different fingerprint → different design.

The fingerprint is the proof that the questionnaire ran. `generate_component` requires it.

---

## Source Structure

```
mcp-server/
├── src/
│   ├── index.ts                      # Entry point — stdio transport
│   ├── server.ts                     # McpServer — registers all 7 tools
│   ├── types.ts                      # All shared TypeScript types
│   ├── tools/
│   │   ├── getDesignQuestions.ts     # Step 1 — questionnaire
│   │   ├── analyzeContext.ts         # Step 2 — answers → fingerprint
│   │   ├── generateComponent.ts      # Step 3 — fingerprint → design contract
│   │   ├── auditComponent.ts         # Step 4 — compliance gate
│   │   ├── getAnimationCode.ts       # Standalone animation patterns
│   │   ├── generateDesignSystem.ts   # Full design system output
│   │   └── listSkills.ts             # Knowledge inventory
│   └── intelligence/
│       ├── rules.ts                  # Typography, color, layout constants
│       ├── industryData.ts           # Vertical-specific design rules
│       ├── animationEngine.ts        # Easing curves, duration table, GSAP templates
│       ├── antiSlop.ts               # 41 rules + auto-fix
│       ├── contextAnalyzer.ts        # Main reasoning loop
│       ├── questionEngine.ts         # Question categories + answer parser
│       └── sessionStore.ts           # In-memory fingerprint bridge
├── dist/                             # Pre-built — ready to run
├── package.json
└── tsconfig.json
```

---

## Development

```bash
# Install dependencies
cd mcp-server && npm install

# Build
npm run build

# Watch mode (rebuilds on save)
npm run dev

# Type-check without building
npm run typecheck

# Run the server directly
npm start
```

---

## What This Server Is Not

| Not this | This instead |
|----------|-------------|
| Not a component library | A rules engine that generates unique code |
| Not a file reader | Intelligence baked in as TypeScript constants |
| Not a code generator | A design contract generator — the LLM does the generation |
| Not a template copier | A remix engine with anti-copy guardrails |
| Not platform-specific | Works on any MCP-compatible agent |
| Not FastMCP | Official `@modelcontextprotocol/sdk` — maintained, typed, universal |

---

## Stack

- **Language:** TypeScript
- **MCP SDK:** `@modelcontextprotocol/sdk` (official)
- **Transport:** stdio
- **Validation:** zod
- **Runtime:** Node.js ≥ 18
- **Dependencies:** 2 runtime (`@modelcontextprotocol/sdk`, `zod`)
