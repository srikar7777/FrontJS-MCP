# Frontend Craftsmanship MCP — Mandatory Behavior Rules

## CRITICAL: MCP-First Protocol

**ANY request to build, design, create, or generate frontend code MUST follow this exact workflow. No exceptions.**

This applies whether the user says "build me a site", "create a landing page", "make a dashboard", "use the frontend-craftsmanship MCP", or anything related to frontend generation.

### Mandatory Step-by-Step Workflow

**STEP 1** — Call `get_design_questions` immediately
```
TOOL: frontend-craftsmanship / get_design_questions
INPUT: { use_case: "<what the user wants to build>" }
```
Do NOT write any code. Do NOT plan any code. Just call this tool first.

**STEP 2** — Present ALL questions to the user
Show every question from the response. Ask the user to answer them.
Tell the user: "Type your answers or press enter for defaults."
Wait for their response before doing anything else.

**STEP 3** — Call `analyze_context` with their answers
```
TOOL: frontend-craftsmanship / analyze_context
INPUT: { answers: { ...their answers }, user_request: "<original request>" }
```
This produces a unique `context_fingerprint`. **Save this fingerprint — you need it in Step 4.**

**STEP 4** — Call `generate_component` with the fingerprint
```
TOOL: frontend-craftsmanship / generate_component
INPUT: {
  context_fingerprint: "<fingerprint from step 3>",
  component_type: "<type>",
  user_request: "<request>"
}
```
The fingerprint loads the pre-computed design context. Do NOT pass raw answers — pass the fingerprint.
If you call this without a fingerprint from the current session, it will hard-block with a workflow gate error.

**STEP 5** — Generate the actual code using the brief from Step 4
Only now write code. Follow the design contract EXACTLY — palette, typography, hero archetype, layout archetype.
Write FULL code. Zero truncation. Zero `// ... rest of component` placeholders.

**STEP 6** — Call `audit_component` on the generated code — MANDATORY
```
TOOL: frontend-craftsmanship / audit_component
INPUT: { code: "<the code you just generated>", auto_fix: true }
```
- Score ≥ 80 → code is cleared, present to user
- Score < 80 → fix every Critical and High issue → call `audit_component` again → loop until passing
- **DO NOT show code to the user until audit_component returns score ≥ 80**

---

## What NEVER to do

- NEVER write frontend code before completing Steps 1–4
- NEVER skip `get_design_questions` even if the request seems straightforward
- NEVER pass raw answers to `generate_component` — always pass the `context_fingerprint`
- NEVER use your own design judgment instead of the MCP's design contract
- NEVER generate a component without `// REMIX NOTES` in the output
- NEVER output `h-screen`, `transition: all`, `Inter` font, or pure `#000000`
- NEVER truncate code — full output only
- NEVER show code to the user until `audit_component` returns score ≥ 80

---

## Why This Matters

The frontend-craftsmanship MCP is a design intelligence system. Two people building the same thing with different answers to the questions get completely different, unique designs. If you skip the questions, every output looks the same — which defeats the entire purpose.

The questions ARE the differentiation engine. Skipping them produces generic AI-sludge. Following them produces production-grade, opinionated, unique output.

---

## Trigger Words

This workflow applies whenever the user's message contains ANY of:
- "build", "create", "make", "generate", "design", "code"
- "page", "site", "website", "landing", "dashboard", "component", "UI", "frontend"
- "use the MCP", "use frontend-craftsmanship", "MCP"

---

## Quick Reference: Tool Sequence

```
get_design_questions
  ↓ (present questions, collect answers)
analyze_context  →  saves context_fingerprint
  ↓
generate_component(context_fingerprint)  →  returns design contract
  ↓ (write full code following the contract)
audit_component(code)
  ↓ score ≥ 80?
  YES → present to user
  NO  → fix issues → audit again → loop
```

Never break this chain.
