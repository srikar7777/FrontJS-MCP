// ─────────────────────────────────────────────────────────────────────────────
// CORE TYPES — Frontend Craftsmanship MCP Server
// ─────────────────────────────────────────────────────────────────────────────

// ── Design Dials ─────────────────────────────────────────────────────────────

export type DialValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface DesignDials {
  /** 1 = perfect symmetry → 10 = artsy chaos */
  variance: DialValue;
  /** 1 = static → 10 = cinematic physics */
  motion: DialValue;
  /** 1 = art gallery airy → 10 = cockpit packed */
  density: DialValue;
}

// ── Register ─────────────────────────────────────────────────────────────────

/** brand = design IS the product (distinctiveness bar) */
/** product = design SERVES the product (familiarity bar) */
export type Register = "brand" | "product";

// ── Question Engine ──────────────────────────────────────────────────────────

export type QuestionType = "single" | "multi" | "scale" | "text" | "choice";

export interface QuestionOption {
  value: string;
  label: string;
  hint?: string;
}

export interface Question {
  id: string;
  category: string;
  categoryEmoji: string;
  question: string;
  type: QuestionType;
  options?: QuestionOption[];
  defaultValue: string | string[] | number;
  hint?: string;
  /** Why this question matters — shown to user so they understand it's not dumb */
  rationale: string;
}

export interface QuestionCategory {
  id: string;
  emoji: string;
  title: string;
  description: string;
  questions: Question[];
}

// ── User Answers ─────────────────────────────────────────────────────────────

export interface VibeAnswers {
  appType: string;           // "consumer-app" | "enterprise-dashboard" | "portfolio" | "utility-tool" | "ecommerce" | "saas" | "agency-site" | "other"
  targetEmotion: string;     // "calm" | "energetic" | "trustworthy" | "futuristic" | "playful" | "minimal" | "luxurious"
  brandExists: boolean;
  brandDescription?: string | undefined; // free text — existing brand guidelines, colors, fonts
  designSystem?: string | undefined;     // "material" | "antd" | "tailwindui" | "shadcn" | "custom" | "none"
}

export interface ComponentAnswers {
  navPattern: string;        // "sidebar" | "topbar" | "floating-pill" | "none"
  coreComponents: string[];  // ["data-table", "modal", "card-grid", "timeline", "charts", "form"]
  responsiveApproach: string; // "mobile-first" | "desktop-first"
  pageType: string;          // "landing" | "dashboard" | "portfolio" | "editorial" | "ecommerce-pdp" | "app-ui"
}

export interface MotionAnswers {
  motionLevel: string;       // "micro-only" | "page-transition-heavy" | "scroll-triggered" | "full-dramatic" | "none"
  animationLibrary: string;  // "gsap" | "framer-motion" | "css" | "auto"
  hoverFeel: string;         // "fast" | "playful" | "none"
  animationPurpose: string;  // "delight" | "functional" | "storytelling" | "minimal"
}

export interface ComplexityAnswers {
  dataApproach: string;      // "static" | "mocked" | "api-connected" | "realtime"
  realtimeNeeds: boolean;
  optimisticUI: boolean;
  authRequired: boolean;
}

export interface IndustryAnswers {
  industry: string;                  // Primary industry vertical
  subIndustry?: string | undefined;  // More specific niche
  primaryUserGoal: string;           // What the user should accomplish in 10 seconds
  trustVsMagic: string;              // "ultra-reliable" | "magical" | "balanced"
  audience: string;                  // "b2b-technical" | "b2b-executive" | "consumer" | "designer" | "developer" | "general"
  competitors?: string | undefined;  // Brands they admire or compete with (free text)
}

export interface StackAnswers {
  framework: string;         // "react" | "nextjs" | "vue" | "nuxt" | "svelte" | "sveltekit" | "astro" | "vanilla"
  styling: string;           // "tailwind" | "css-modules" | "styled-components" | "plain-css"
  tailwindVersion?: string;  // "v3" | "v4"
  bundler: string;           // "vite" | "nextjs" | "webpack" | "parcel" | "none"
  typescript: boolean;
}

export interface AntiAiAnswers {
  allowGlassmorphism: boolean;
  glassmorphismJustification?: string | undefined;
  heroCenteredOk: boolean;
  placeholderPlan: string;           // "real-copy" | "structured-placeholder" | "lorem-justified"
  stockIllustrations: boolean;       // false = use icons/custom shapes
  colorPersonality?: string | undefined; // "auto" | "dark-precise" | "light-bold" | "warm-editorial" | "unexpected" | "monochrome"
  trustVsMagic?: string | undefined; // "ultra-reliable" | "magical" | "balanced"
}

export interface UserAnswers {
  vibe: VibeAnswers;
  components: ComponentAnswers;
  motion: MotionAnswers;
  complexity: ComplexityAnswers;
  industry: IndustryAnswers;
  stack: StackAnswers;
  antiAi: AntiAiAnswers;
}

// ── Context Analysis Output ───────────────────────────────────────────────────

export interface DesignPalette {
  bg: string;
  surface: string;
  text: string;
  textMuted: string;
  accent: string;
  accentHover: string;
  border: string;
  destructive: string;
}

export interface TypographyPairing {
  display: string;
  body: string;
  mono: string;
  displayStack: string;    // full CSS font-family string
  bodyStack: string;
  monoStack: string;
}

export interface DesignContext {
  designRead: string;                  // one-line commitment e.g. "B2B SaaS landing for..."
  dials: DesignDials;
  register: Register;
  industry: string;
  industryRules: IndustryRule;
  palette: DesignPalette;
  typography: TypographyPairing;
  layoutArchetype: string;             // which layout pattern was selected
  heroArchetype: string;               // which hero pattern was selected
  motionSignature: string;             // which motion approach was selected
  remixFingerprint: string;            // unique hash of this combination
  remixNotes: string;                  // the // REMIX NOTES comment to prepend
  antiPatternOverrides: string[];      // specific bans applied for this context
}

// ── Industry Rules ────────────────────────────────────────────────────────────

export interface IndustryRule {
  stylePriority: string[];
  colorMood: string;
  typographyMood: string;
  keyEffects: string;
  antiPatterns: string[];
  recommendedFonts: string[];
  recommendedPalette: {
    bg: string;
    surface: string;
    text: string;
    accent: string;
    border: string;
  };
  layoutBias: string;
  motionBias: string;
  densityBias: DialValue;
  register: Register;
  /** Specific things that break trust in this industry */
  trustBreakers: string[];
  /** Elements that signal quality in this industry */
  qualitySignals: string[];
}

// ── Animation ────────────────────────────────────────────────────────────────

export type AnimationType =
  | "scroll-reveal"
  | "stagger-entrance"
  | "spring-hover"
  | "text-split"
  | "draw-svg"
  | "morph"
  | "drag"
  | "page-transition"
  | "magnetic-button"
  | "parallax"
  | "clip-path-reveal";

export interface AnimationOptions {
  target: string;
  staggerMs?: number;
  duration?: number;
  easing?: string;
  trigger?: string;
  framework?: "gsap" | "motion" | "css";
  scrub?: boolean;
  pin?: boolean;
}

// ── Anti-Pattern Audit ───────────────────────────────────────────────────────

export type SloppCategory = "slop" | "quality" | "accessibility" | "performance";
export type Severity = "critical" | "high" | "medium" | "low";

export interface AntiPatternRule {
  id: string;
  category: SloppCategory;
  name: string;
  description: string;
  severity: Severity;
  detect: (code: string) => boolean;
  fix: string;
}

export interface AuditIssue {
  ruleId: string;
  category: SloppCategory;
  severity: Severity;
  name: string;
  snippet?: string;
  fix: string;
}

export interface AuditResult {
  score: number;         // 0–100
  pass: boolean;         // score >= 80
  issues: AuditIssue[];
  summary: string;
}

// ── Component Generation ──────────────────────────────────────────────────────

export type ComponentType =
  | "hero"
  | "card-grid"
  | "nav"
  | "form"
  | "feature-section"
  | "pricing"
  | "testimonials"
  | "dashboard-header"
  | "data-table"
  | "modal"
  | "sidebar"
  | "footer"
  | "cta-section"
  | "stats-section"
  | "timeline";

export interface GeneratedComponent {
  component: string;       // the actual code
  remixNotes: string;      // // REMIX NOTES block
  animationsIncluded: string[];
  statesIncluded: string[];
  auditScore: number;
  fingerprint: string;
}

// ── Design System Output ─────────────────────────────────────────────────────

export type DesignSystemFormat = "json" | "css-variables" | "tailwind-config" | "markdown";

export interface DesignSystemOutput {
  projectName: string;
  pattern: {
    name: string;
    sections: string;
    ctaPlacement: string;
    conversionFocus: string;
  };
  style: {
    name: string;
    keywords: string;
    bestFor: string;
    effects: string;
  };
  palette: DesignPalette;
  typography: TypographyPairing;
  spacing: Record<string, string>;
  keyEffects: string;
  antiPatterns: string[];
  preDeliveryChecklist: string[];
  formatted: string;  // the formatted output in requested format
}
