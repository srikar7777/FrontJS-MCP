# Frontend Craftsmanship MCP Server

## What This Project Is
An MCP server that acts as a design enforcement layer for AI coding agents.
It forces agents to stop producing generic frontend output by running answers through baked-in design intelligence and producing a unique design fingerprint for every session.

**Project path:** `/Users/srikarmaddena/Desktop/FrontJS/`
**Server entry:** `mcp-server/dist/index.js`
**Stack:** TypeScript + `@modelcontextprotocol/sdk` + zod + Node.js stdio

## Mandatory Workflow — Never Skip Steps

When a user asks to build any frontend component or UI, you MUST follow this exact sequence:

### Step 1 — Get Design Questions
```
Tool: get_design_questions
Input: { use_case: "<what the user wants to build>" }
```
Present ALL questions to the user across all 7 categories. Wait for their answers.

### Step 2 — Analyze Context
```
Tool: analyze_context
Input: { answers: { ...their answers }, user_request: "<original request>" }
```
This returns a `context_fingerprint`. Save it — you need it in Step 3.

### Step 3 — Generate Component
```
Tool: generate_component
Input: {
  context_fingerprint: "<fingerprint from step 2>",
  component_type: "<type>",
  user_request: "<request>"
}
```
Follow the design contract exactly. Write FULL code — no truncation, no placeholders.

### Step 4 — Audit (MANDATORY before showing user)
```
Tool: audit_component
Input: { code: "<generated code>", auto_fix: true }
```
- Score ≥ 80 → present code to user
- Score < 80 → fix all Critical and High issues → re-audit → loop until passing

**DO NOT show code to the user until audit_component returns score ≥ 80.**

## Hard Rules — Always Enforced
- No `h-screen` → use `min-h-[100dvh]`
- No `transition: all` → specify exact properties
- No Inter font by default → use what `analyze_context` specifies
- No pure `#000000`
- No centered hero when VARIANCE > 4
- No lorem ipsum, no placeholder names
- No emoji as icons → use `@phosphor-icons/react`
- Every component must have: loading state, empty state, error state
- All animations: `transform` and `opacity` only (GPU-safe)
- `prefers-reduced-motion` handled on every animation
- `// REMIX NOTES` block at top of every generated component

## Build Commands
```bash
cd mcp-server
npm run build    # compile TypeScript → dist/
node dist/index.js  # run server (stdio)
```

## Other Tools (no strict order)
- `get_animation_code` — standalone animation code (Emil Kowalski + GSAP)
- `generate_design_system` — full design system for any industry
- `list_skills` — knowledge inventory: all rules, archetypes, industry contexts
