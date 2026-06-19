// ─────────────────────────────────────────────────────────────────────────────
// CONTEXT ANALYZER — Where answers become design decisions
//
// This is the brain's main reasoning loop. Takes UserAnswers, runs them through
// every intelligence layer, and produces a DesignContext that is:
// - Unique to this specific set of answers
// - Opinionated and contextually appropriate
// - Documented with a remix fingerprint
//
// Same prompt + different answers = completely different DesignContext.
// ─────────────────────────────────────────────────────────────────────────────

import type {
  UserAnswers,
  DesignContext,
  DesignDials,
  DesignPalette,
  TypographyPairing,
  DialValue,
  Register,
} from "../types.js";
import { getIndustryRule, matchIndustry } from "./industryData.js";
import {
  CURATED_PALETTES,
  HERO_ARCHITECTURES,
  LAYOUT_ARCHETYPES,
  TYPOGRAPHY_PAIRINGS,
  CENTERED_HERO_BANNED_ABOVE_VARIANCE,
} from "./rules.js";
import {
  selectMotionSignature,
  MOTION_SIGNATURE_DESCRIPTIONS,
  type MotionSignature,
} from "./animationEngine.js";
import { generateRemixNotes } from "./antiSlop.js";

// ── DIAL INFERENCE ────────────────────────────────────────────────────────────
// Maps user answers to the three design dials.
// This is what ensures two different answers produce two different dial configs.

function inferDials(answers: UserAnswers): DesignDials {
  let variance: number = 7;
  let motion: number   = 5;
  let density: number  = 4;

  // Emotion → dials
  const emotionMap: Record<string, Partial<DesignDials>> = {
    "calm":         { variance: 4, motion: 2, density: 3 },
    "minimal":      { variance: 5, motion: 3, density: 3 },
    "energetic":    { variance: 8, motion: 8, density: 5 },
    "playful":      { variance: 9, motion: 7, density: 4 },
    "luxurious":    { variance: 7, motion: 5, density: 2 },
    "editorial":    { variance: 8, motion: 6, density: 3 },
    "futuristic":   { variance: 8, motion: 7, density: 6 },
  };

  const emotionDials = emotionMap[answers.vibe.targetEmotion];
  if (emotionDials) {
    if (emotionDials.variance) variance = emotionDials.variance;
    if (emotionDials.motion)   motion   = emotionDials.motion;
    if (emotionDials.density)  density  = emotionDials.density;
  }

  // Page type overrides
  const pageTypeOverrides: Record<string, Partial<DesignDials>> = {
    "dashboard":    { density: 7, motion: 3 },
    "landing":      { variance: 7 as DialValue },
    "portfolio":    { variance: 9, motion: 7 },
    "form-flow":    { density: 4, motion: 2 },
    "editorial":    { variance: 6, motion: 4, density: 3 },
    "ecommerce":    { density: 5 },
  };

  const pageOverride = pageTypeOverrides[answers.components.pageType];
  if (pageOverride) {
    if (pageOverride.variance !== undefined) variance = pageOverride.variance;
    if (pageOverride.motion   !== undefined) motion   = pageOverride.motion;
    if (pageOverride.density  !== undefined) density  = pageOverride.density;
  }

  // Motion level override
  const motionLevelMap: Record<string, number> = {
    "none":            0,
    "micro-only":      3,
    "scroll-triggered": 6,
    "page-transitions": 7,
    "full-dramatic":   9,
  };
  const motionOverride = motionLevelMap[answers.motion.motionLevel];
  if (motionOverride !== undefined) motion = motionOverride;

  // Industry defaults from industry rules
  const industryRule = getIndustryRule(answers.industry.industry);
  if (density < industryRule.densityBias) density = industryRule.densityBias;

  // Trust vs magic adjustment
  const trustVsMagic = answers.antiAi.trustVsMagic ?? answers.industry.trustVsMagic;
  if (trustVsMagic === "ultra-reliable") {
    variance = Math.min(variance, 4);
    motion   = Math.min(motion, 3);
  }
  if (trustVsMagic === "magical") {
    variance = Math.max(variance, 7);
    motion   = Math.max(motion, 6);
  }

  return {
    variance: clamp(variance, 1, 10) as DialValue,
    motion:   clamp(motion, 1, 10)   as DialValue,
    density:  clamp(density, 1, 10)  as DialValue,
  };
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(val)));
}

// ── PALETTE SELECTOR ──────────────────────────────────────────────────────────
// Picks the most appropriate palette that is NOT the industry cliché.
// This prevents "agricultural e-commerce" always getting generic green/brown.

function selectPalette(answers: UserAnswers, industryKey: string): { name: string; palette: DesignPalette } {
  const industryRule = getIndustryRule(industryKey);
  const colorPersonality = answers.antiAi.colorPersonality ?? "auto";

  // If user has existing brand colors, use them
  if (answers.vibe.brandExists && answers.vibe.brandDescription) {
    // Parse hex codes from brand description
    const hexMatches = answers.vibe.brandDescription.match(/#[0-9a-fA-F]{6}/g);
    if (hexMatches && hexMatches.length >= 1) {
      const primaryHex = hexMatches[0]!;
      return {
        name: "Brand Custom",
        palette: {
          bg: "#fafafa",
          surface: "#ffffff",
          text: "#0f0f0f",
          textMuted: "#737373",
          accent: primaryHex,
          accentHover: darkenHex(primaryHex, 15),
          border: "#e5e5e5",
          destructive: "#dc2626",
        },
      };
    }
  }

  // User wants "unexpected" — pick something deliberately non-cliché for industry
  if (colorPersonality === "unexpected") {
    const unexpectedMap: Record<string, string> = {
      "agricultural-ecommerce": "Zinc Studio",      // dark, precise — unexpected for farming
      "ecommerce":              "Monochrome Pop",    // bold monochrome — unexpected for retail
      "luxury-ecommerce":       "Zinc Studio",       // dark + precise — not beige+brass
      "healthcare":             "Chalk & Slate",     // unexpected crisp light
      "fintech":                "Amber Terminal",    // amber not blue
      "saas":                   "Coral Studio",      // warm not cold
      "restaurant":             "Monochrome Pop",    // monochrome not food-template brown
    };
    const unexpectedName = unexpectedMap[industryKey];
    const unexpected = CURATED_PALETTES.find(p => p.name === unexpectedName);
    if (unexpected) return unexpected;
  }

  // Personality map
  const personalityMap: Record<string, string> = {
    "dark-precise":    "Zinc Studio",
    "light-bold":      "Chalk & Slate",
    "warm-editorial":  "Coral Studio",
    "monochrome":      "Monochrome Pop",
  };

  if (colorPersonality !== "auto" && personalityMap[colorPersonality]) {
    const named = CURATED_PALETTES.find(p => p.name === personalityMap[colorPersonality]);
    if (named) return named;
  }

  // Auto mode: use industry palette from rules
  const industryColors = industryRule.recommendedPalette;
  return {
    name: `${industryKey} Standard`,
    palette: {
      bg:          industryColors.bg,
      surface:     industryColors.surface,
      text:        industryColors.text,
      textMuted:   textMutedFromBg(industryColors.bg),
      accent:      industryColors.accent,
      accentHover: darkenHex(industryColors.accent, 10),
      border:      industryColors.border,
      destructive: "#dc2626",
    },
  };
}

function darkenHex(hex: string, amount: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, (num >> 16) - amount);
  const g = Math.max(0, ((num >> 8) & 0xff) - amount);
  const b = Math.max(0, (num & 0xff) - amount);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function textMutedFromBg(bg: string): string {
  // Simple heuristic: dark bg → light muted, light bg → dark muted
  const r = parseInt(bg.replace("#", "").substring(0, 2), 16);
  return r < 128 ? "#71717a" : "#737373";
}

// ── TYPOGRAPHY SELECTOR ───────────────────────────────────────────────────────

function selectTypography(_answers: UserAnswers, industryKey: string): TypographyPairing {
  const industryRule = getIndustryRule(industryKey);

  // Map industry recommended fonts to our pairings
  const primaryFont = industryRule.recommendedFonts[0] ?? "Geist";

  // Find a pairing that uses this font as display
  const match = TYPOGRAPHY_PAIRINGS.find(p =>
    p.display === primaryFont || p.body === primaryFont
  );

  // For developer tools: always mono-paired
  if (["developer-tool", "cybersecurity", "fintech"].includes(industryKey)) {
    return TYPOGRAPHY_PAIRINGS.find(p => p.mono.includes("Mono") && p.display.includes(primaryFont))
      ?? TYPOGRAPHY_PAIRINGS[0]!;
  }

  // For healthcare/mental health: warm humanist
  if (["healthcare", "mental-health", "beauty-spa"].includes(industryKey)) {
    return TYPOGRAPHY_PAIRINGS.find(p => p.display === "Outfit" || p.display === "DM Sans")
      ?? TYPOGRAPHY_PAIRINGS[3]!;
  }

  return match ?? TYPOGRAPHY_PAIRINGS[0]!;
}

// ── HERO ARCHITECTURE SELECTOR ────────────────────────────────────────────────

function selectHeroArchitecture(answers: UserAnswers, dials: DesignDials): string {
  // Dashboard/app-ui pages: no hero architecture concept — use "stacked-minimal" as page header
  if (["dashboard", "app-ui", "form-flow"].includes(answers.components.pageType)) {
    return "stacked-minimal";
  }

  // User explicitly chose centered
  if (answers.antiAi.heroCenteredOk) {
    return "cinematic-centered";
  }

  // Centered is banned above variance threshold
  if (dials.variance > CENTERED_HERO_BANNED_ABOVE_VARIANCE) {
    // Page type → hero mapping
    const pageTypeMap: Record<string, string> = {
      "landing":   "asymmetric-split",
      "ecommerce": "image-canvas",
      "portfolio": "editorial-offset",
      "editorial": "editorial-offset",
    };

    const suggested = pageTypeMap[answers.components.pageType];
    if (suggested) return suggested;

    // Emotion guidance for uncategorized pages
    if (answers.vibe.targetEmotion === "luxurious") return "image-canvas";
    if (answers.vibe.targetEmotion === "editorial") return "editorial-offset";
    if (answers.vibe.targetEmotion === "minimal")   return "stacked-minimal";
    if (answers.vibe.targetEmotion === "energetic") return "asymmetric-split";

    return "asymmetric-split";
  }

  // Low variance: stacked minimal
  return "stacked-minimal";
}

// ── LAYOUT ARCHETYPE SELECTOR ─────────────────────────────────────────────────

function selectLayoutArchetype(answers: UserAnswers, dials: DesignDials): string {
  if (dials.density >= 7) return "data-table-led";

  const pageTypeMap: Record<string, string> = {
    "landing":    "asymmetric-bento",
    "dashboard":  "data-table-led",
    "portfolio":  "gallery-led",
    "editorial":  "editorial-alternating",
    "ecommerce":  "poster-stacked",
    "form-flow":  "swiss-grid",
    "app-ui":     "swiss-grid",
  };

  const byPage = pageTypeMap[answers.components.pageType];
  if (byPage) return byPage;

  if (dials.variance >= 8) return "z-axis-cascade";
  if (dials.variance >= 6) return "asymmetric-bento";
  return "editorial-alternating";
}

// ── REGISTER DETERMINATION ─────────────────────────────────────────────────────

function determineRegister(answers: UserAnswers, industryKey: string): Register {
  const industryRule = getIndustryRule(industryKey);

  // Industry has a strong register signal
  if (industryRule.register) return industryRule.register;

  // Page type overrides
  if (["landing", "portfolio", "editorial"].includes(answers.components.pageType)) return "brand";
  if (["dashboard", "app-ui", "form-flow"].includes(answers.components.pageType))  return "product";

  return "brand";
}

// ── DESIGN READ GENERATOR ─────────────────────────────────────────────────────

function generateDesignRead(
  answers: UserAnswers,
  industryKey: string,
  dials: DesignDials,
  register: Register,
  paletteInfo: { name: string },
  typographyInfo: TypographyPairing,
  heroArchetype: string,
): string {
  const styling   = answers.stack.styling.startsWith("tailwind") ? `Tailwind ${answers.stack.styling.includes("v4") ? "v4" : "v3"}` : answers.stack.styling;
  const motionLib = answers.motion.animationLibrary === "auto"
    ? (answers.motion.motionLevel === "scroll-triggered" ? "GSAP" : "Framer Motion")
    : answers.motion.animationLibrary;

  const heroLabel = HERO_ARCHITECTURES.find(h => h.id === heroArchetype)?.label ?? heroArchetype;

  return `Reading this as: ${register === "brand" ? "brand surface" : "product UI"} for ${answers.industry.audience} audience in ${industryKey}, with a ${answers.vibe.targetEmotion} design language — dials ${dials.variance}/${dials.motion}/${dials.density} — ${heroLabel} hero — ${paletteInfo.name} palette — ${typographyInfo.display}/${typographyInfo.body} typography — ${styling} + ${motionLib}`;
}

// ── ANTI-PATTERN OVERRIDES ────────────────────────────────────────────────────

function buildAntiPatternOverrides(answers: UserAnswers, industryKey: string, dials: DesignDials): string[] {
  const overrides: string[] = [];
  const industryRule = getIndustryRule(industryKey);

  // Always-on rules
  overrides.push("No Inter font (replaced with premium alternative)");
  overrides.push("No AI purple/blue gradient");
  overrides.push("No pure #000000 (using off-black)");
  overrides.push("h-screen → min-h-[100dvh] (iOS Safari fix)");
  overrides.push("transition: all → specific properties only");
  overrides.push("prefers-reduced-motion respected");

  // Conditional rules from dials
  if (dials.variance > CENTERED_HERO_BANNED_ABOVE_VARIANCE) {
    overrides.push(`Centered hero banned (VARIANCE=${dials.variance} > ${CENTERED_HERO_BANNED_ABOVE_VARIANCE})`);
  }

  if (dials.density >= 7) {
    overrides.push("Card containers banned (DENSITY≥7) — use border-t, divide-y, or negative space");
  }

  // Glassmorphism
  if (!answers.antiAi.allowGlassmorphism) {
    overrides.push("Glassmorphism banned unless functionally justified");
  }

  // Industry-specific anti-patterns
  if (industryRule.antiPatterns.length > 0) {
    overrides.push(...industryRule.antiPatterns.map(ap => `[${industryKey}] ${ap}`));
  }

  // Trust breakers
  if (answers.antiAi.trustVsMagic === "ultra-reliable") {
    overrides.push("All bounce/elastic easing banned (ultra-reliable mode)");
    overrides.push("Animations on high-frequency UI elements banned");
  }

  return overrides;
}

// ── REMIX FINGERPRINT ─────────────────────────────────────────────────────────
// Creates a unique identifier for this combination of choices.
// Same answers = same fingerprint. Different answers = different fingerprint.

function createFingerprint(
  industryKey: string,
  paletteName: string,
  typographyDisplay: string,
  heroArchetype: string,
  layoutArchetype: string,
  motionSignature: MotionSignature,
  dials: DesignDials,
): string {
  const parts = [
    industryKey.slice(0, 4).toUpperCase(),
    paletteName.slice(0, 3).toUpperCase().replace(/\s/g, ""),
    typographyDisplay.slice(0, 3).toUpperCase().replace(/\s/g, ""),
    heroArchetype.slice(0, 4).toUpperCase(),
    layoutArchetype.slice(0, 4).toUpperCase(),
    motionSignature.slice(0, 4).toUpperCase(),
    `${dials.variance}${dials.motion}${dials.density}`,
  ];
  return parts.join("-");
}

// ── MAIN ANALYZER ────────────────────────────────────────────────────────────

export function analyzeContext(answers: UserAnswers, _userRequest: string): DesignContext {
  // 1. Match industry
  const industryKey = matchIndustry(answers.industry.industry);
  const industryRule = getIndustryRule(industryKey);

  // 2. Infer dials from all answers
  const dials = inferDials(answers);

  // 3. Determine register
  const register = determineRegister(answers, industryKey);

  // 4. Select palette
  const paletteResult = selectPalette(answers, industryKey);

  // 5. Select typography
  const typography = selectTypography(answers, industryKey);

  // 6. Select hero architecture
  const heroArchetype = selectHeroArchitecture(answers, dials);

  // 7. Select layout archetype
  const layoutArchetype = selectLayoutArchetype(answers, dials);

  // 8. Select motion signature
  const motionSignature = selectMotionSignature(
    answers.motion.motionLevel,
    industryKey,
    dials.motion,
  );

  // 9. Build anti-pattern overrides
  const antiPatternOverrides = buildAntiPatternOverrides(answers, industryKey, dials);

  // 10. Create fingerprint
  const fingerprint = createFingerprint(
    industryKey,
    paletteResult.name,
    typography.display,
    heroArchetype,
    layoutArchetype,
    motionSignature,
    dials,
  );

  // 11. Generate design read
  const designRead = generateDesignRead(
    answers,
    industryKey,
    dials,
    register,
    paletteResult,
    typography,
    heroArchetype,
  );

  // 12. Build remix notes
  const heroLabel    = HERO_ARCHITECTURES.find(h => h.id === heroArchetype)?.label ?? heroArchetype;
  const layoutLabel  = LAYOUT_ARCHETYPES.find(l => l.id === layoutArchetype)?.label ?? layoutArchetype;

  const remixNotes = generateRemixNotes({
    industry:        `${answers.industry.industry} → matched to "${industryKey}" rules`,
    palette:         paletteResult.name,
    typography:      `${typography.display} (display) + ${typography.body} (body) + ${typography.mono} (mono)`,
    motionSignature: `${motionSignature} — ${MOTION_SIGNATURE_DESCRIPTIONS[motionSignature]}`,
    layoutArchetype: layoutLabel,
    heroArchetype:   heroLabel,
    dials:           { variance: dials.variance, motion: dials.motion, density: dials.density },
    appliedRules:    antiPatternOverrides.slice(0, 6),
    tweaks: [
      `Register: ${register} (${register === "brand" ? "distinctiveness" : "familiarity"} is the bar)`,
      `Audience: ${answers.industry.audience}`,
      `Trust/Magic: ${answers.antiAi.trustVsMagic}`,
      `Animation library: ${answers.motion.animationLibrary === "auto"
        ? (answers.motion.motionLevel === "scroll-triggered" ? "GSAP (complex scroll)" : "Framer Motion (React transitions)")
        : answers.motion.animationLibrary}`,
      `User goal: ${answers.industry.primaryUserGoal}`,
      ...(answers.industry.competitors && answers.industry.competitors !== "skip"
        ? [`References: ${answers.industry.competitors}`]
        : []),
    ],
  });

  return {
    designRead,
    dials,
    register,
    industry:         industryKey,
    industryRules:    industryRule,
    palette:          paletteResult.palette,
    typography,
    layoutArchetype,
    heroArchetype,
    motionSignature,
    remixFingerprint: fingerprint,
    remixNotes,
    antiPatternOverrides,
  };
}

// ── COMPONENT PROMPT BUILDER ──────────────────────────────────────────────────
// Produces the rich prompt that the agent uses to generate actual code.
// This is what gets passed back to the AI agent as the generation instruction.

export function buildComponentPrompt(
  context: DesignContext,
  componentType: string,
  answers: UserAnswers,
  userRequest: string,
): string {
  const { dials, palette, typography, heroArchetype, layoutArchetype, motionSignature, register } = context;

  const animLib = answers.motion.animationLibrary === "auto"
    ? (answers.motion.motionLevel === "scroll-triggered" ? "GSAP" : "motion/react")
    : answers.motion.animationLibrary;

  const isTailwindV4 = answers.stack.styling === "tailwind-v4";
  const framework    = answers.stack.framework;
  const ts           = answers.stack.typescript;

  const heroDesc    = HERO_ARCHITECTURES.find(h => h.id === heroArchetype);
  const layoutDesc  = LAYOUT_ARCHETYPES.find(l => l.id === layoutArchetype);

  return `
You are generating production-grade ${componentType} code. Follow every instruction below precisely.

${context.remixNotes}

## Design Contract

**Design Read:** ${context.designRead}

**Palette (use these exact values):**
- Background: ${palette.bg}
- Surface: ${palette.surface}
- Text: ${palette.text}
- Text Muted: ${palette.textMuted}
- Accent: ${palette.accent} (hover: ${palette.accentHover})
- Border: ${palette.border}
- Destructive: ${palette.destructive}

**Typography:**
- Display/Headlines: ${typography.displayStack}
- Body/UI: ${typography.bodyStack}
- Mono: ${typography.monoStack}
- Display headlines: tracking-tighter (-0.02em to -0.05em), leading-none on 4xl+
- Body: leading-relaxed, max-w-[65ch]

**Layout:**
- Archetype: ${layoutDesc?.label} — ${layoutDesc?.description}
- Hero: ${heroDesc?.label} — ${heroDesc?.description}
- Dials: VARIANCE=${dials.variance} / MOTION=${dials.motion} / DENSITY=${dials.density}
- Register: ${register}

**Motion:**
- Signature: ${motionSignature}
- Library: ${animLib}
- All easing: cubic-bezier(0.23, 1, 0.32, 1) for enter/exit — NEVER linear or ease-in-out
- All animations: transform and opacity ONLY — never width/height/top/left

## Stack
- Framework: ${framework}${framework === "nextjs" ? " — use 'use client' for interactive components" : ""}
- Styling: ${answers.stack.styling}${isTailwindV4 ? " — do NOT use tailwindcss plugin in postcss, use @tailwindcss/postcss or Vite plugin" : ""}
- Language: ${ts ? "TypeScript" : "JavaScript"}
- Icons: @phosphor-icons/react (NOT lucide-react)
${animLib !== "css" ? `- Animation: ${animLib === "auto" ? "framer-motion or gsap based on complexity" : animLib}` : ""}

## Hard Rules — Non-Negotiable

1. NO h-screen → use min-h-[100dvh]
2. NO transition: all → specify exact properties
3. NO Inter font → use ${typography.display}
4. NO pure #000000 → use ${palette.bg}
5. NO lorem ipsum → use realistic content
6. NO placeholder names (John Doe, Acme Corp)
7. NO 3-equal-card layout → use asymmetric grid
8. NO centered hero (VARIANCE=${dials.variance} > 4) → use ${heroDesc?.label}
9. NO emoji as icons → use @phosphor-icons/react
10. NO bounce/elastic easing → use cubic-bezier(0.23, 1, 0.32, 1)
11. INCLUDE loading state (skeleton, not spinner)
12. INCLUDE empty state with next-action guidance
13. INCLUDE error state with human-readable message
14. INCLUDE prefers-reduced-motion handling on all animations
15. FULL OUTPUT — zero truncation, zero placeholder comments

## Industry-Specific Requirements (${context.industry})
- Trust breakers to avoid: ${context.industryRules.trustBreakers.join(", ")}
- Quality signals to include: ${context.industryRules.qualitySignals.join(", ")}
- Anti-patterns for this vertical: ${context.industryRules.antiPatterns.join(", ")}

## User Goal
${answers.industry.primaryUserGoal}

## Request
${userRequest}

Generate the complete, production-ready component. Begin the code immediately after this line.
`.trim();
}
