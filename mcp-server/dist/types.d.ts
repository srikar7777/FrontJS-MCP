export type DialValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export interface DesignDials {
    /** 1 = perfect symmetry → 10 = artsy chaos */
    variance: DialValue;
    /** 1 = static → 10 = cinematic physics */
    motion: DialValue;
    /** 1 = art gallery airy → 10 = cockpit packed */
    density: DialValue;
}
/** brand = design IS the product (distinctiveness bar) */
/** product = design SERVES the product (familiarity bar) */
export type Register = "brand" | "product";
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
export interface VibeAnswers {
    appType: string;
    targetEmotion: string;
    brandExists: boolean;
    brandDescription?: string | undefined;
    designSystem?: string | undefined;
}
export interface ComponentAnswers {
    navPattern: string;
    coreComponents: string[];
    responsiveApproach: string;
    pageType: string;
}
export interface MotionAnswers {
    motionLevel: string;
    animationLibrary: string;
    hoverFeel: string;
    animationPurpose: string;
}
export interface ComplexityAnswers {
    dataApproach: string;
    realtimeNeeds: boolean;
    optimisticUI: boolean;
    authRequired: boolean;
}
export interface IndustryAnswers {
    industry: string;
    subIndustry?: string | undefined;
    primaryUserGoal: string;
    trustVsMagic: string;
    audience: string;
    competitors?: string | undefined;
}
export interface StackAnswers {
    framework: string;
    styling: string;
    tailwindVersion?: string;
    bundler: string;
    typescript: boolean;
}
export interface AntiAiAnswers {
    allowGlassmorphism: boolean;
    glassmorphismJustification?: string | undefined;
    heroCenteredOk: boolean;
    placeholderPlan: string;
    stockIllustrations: boolean;
    colorPersonality?: string | undefined;
    trustVsMagic?: string | undefined;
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
    displayStack: string;
    bodyStack: string;
    monoStack: string;
}
export interface DesignContext {
    designRead: string;
    dials: DesignDials;
    register: Register;
    industry: string;
    industryRules: IndustryRule;
    palette: DesignPalette;
    typography: TypographyPairing;
    layoutArchetype: string;
    heroArchetype: string;
    motionSignature: string;
    remixFingerprint: string;
    remixNotes: string;
    antiPatternOverrides: string[];
}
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
export type AnimationType = "scroll-reveal" | "stagger-entrance" | "spring-hover" | "text-split" | "draw-svg" | "morph" | "drag" | "page-transition" | "magnetic-button" | "parallax" | "clip-path-reveal";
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
    score: number;
    pass: boolean;
    issues: AuditIssue[];
    summary: string;
}
export type ComponentType = "hero" | "card-grid" | "nav" | "form" | "feature-section" | "pricing" | "testimonials" | "dashboard-header" | "data-table" | "modal" | "sidebar" | "footer" | "cta-section" | "stats-section" | "timeline";
export interface GeneratedComponent {
    component: string;
    remixNotes: string;
    animationsIncluded: string[];
    statesIncluded: string[];
    auditScore: number;
    fingerprint: string;
}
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
    formatted: string;
}
//# sourceMappingURL=types.d.ts.map