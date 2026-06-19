import type { DialValue, TypographyPairing, DesignPalette } from "../types.js";
/** Fonts so overused they signal "AI generated this" */
export declare const BANNED_FONTS: readonly ["Inter", "Roboto", "Arial", "Open Sans", "Helvetica"];
/** Serifs banned as default — only allowed when brand explicitly requires it */
export declare const BANNED_DEFAULT_SERIFS: readonly ["Fraunces", "Instrument_Serif"];
/** Recommended premium alternatives — rotate, never use same one twice in a row */
export declare const PREMIUM_SANS: string[];
/** Curated typography pairings — (display, body, mono) */
export declare const TYPOGRAPHY_PAIRINGS: TypographyPairing[];
/** Never use pure black — always tinted */
export declare const BANNED_PURE_BLACK = "#000000";
export declare const BANNED_PURE_WHITE = "#ffffff";
/** The LILA Rule — AI purple/blue gradient is the #1 AI tell */
export declare const AI_PURPLE_GRADIENT_BANNED = true;
export declare const MAX_ACCENT_COLORS = 1;
export declare const MAX_SATURATION_DECIMAL = 0.8;
/**
 * Banned for premium consumer defaults (e.g. cookware, luxury goods, wellness)
 * Using these signals "AI made this" immediately
 */
export declare const BANNED_PREMIUM_CONSUMER_BACKGROUNDS: readonly ["#f5f1ea", "#f7f5f1", "#fbf8f1", "#efeae0", "#ece6db", "#faf7f1", "#e8dfcb"];
export declare const BANNED_PREMIUM_CONSUMER_ACCENTS: readonly ["#b08947", "#b6553a", "#9a2436", "#9c6e2a", "#bc7c3a", "#7d5621"];
/**
 * Curated palette options — non-generic, rotatable
 * Each palette has a name so REMIX NOTES can reference it
 */
export interface CuratedPalette {
    name: string;
    description: string;
    palette: DesignPalette;
    moods: string[];
}
export declare const CURATED_PALETTES: CuratedPalette[];
/** Centered hero is banned when variance is above this value */
export declare const CENTERED_HERO_BANNED_ABOVE_VARIANCE: DialValue;
/** Max eyebrow labels per N sections — prevents "AI scaffolding" look */
export declare const EYEBROW_RULE: {
    readonly maxEyebrows: 1;
    readonly perSections: 3;
};
/** After this many consecutive zigzag sections, break the pattern */
export declare const MAX_ZIGZAG_CONSECUTIVE = 2;
/** Hero section hard limits */
export declare const HERO_LIMITS: {
    readonly maxTextElements: 4;
    readonly maxHeadlineLines: 2;
    readonly maxSubtextWords: 20;
    readonly maxTopPadding: "pt-24";
};
/**
 * Available hero architectures — agent picks one, never defaults to left-text/right-image
 */
export declare const HERO_ARCHITECTURES: readonly [{
    readonly id: "cinematic-centered";
    readonly label: "Cinematic Centered";
    readonly description: "Text perfectly centered, massive width, full-bleed bg";
}, {
    readonly id: "asymmetric-split";
    readonly label: "Asymmetric Split";
    readonly description: "Text offset left/right, media fills the other half";
}, {
    readonly id: "image-canvas";
    readonly label: "Image as Canvas";
    readonly description: "Full viewport image, text overlaid in a safe zone";
}, {
    readonly id: "editorial-offset";
    readonly label: "Editorial Offset";
    readonly description: "Off-grid composition, deliberate asymmetry";
}, {
    readonly id: "bottom-left";
    readonly label: "Bottom Left";
    readonly description: "Content anchored bottom-left, open breathing space above";
}, {
    readonly id: "stacked-minimal";
    readonly label: "Stacked Minimal";
    readonly description: "Label + headline + sub + CTA stacked, ultra-clean";
}, {
    readonly id: "inline-typography";
    readonly label: "Inline Typography";
    readonly description: "Images embedded inline between headline words";
}, {
    readonly id: "inverted-classic";
    readonly label: "Inverted Classic";
    readonly description: "Right-text / left-image — flipped convention";
}];
/**
 * Available layout archetypes for sections
 */
export declare const LAYOUT_ARCHETYPES: readonly [{
    readonly id: "asymmetric-bento";
    readonly label: "Asymmetric Bento";
    readonly description: "Masonry-like CSS Grid, varying cell sizes";
}, {
    readonly id: "editorial-alternating";
    readonly label: "Editorial Alternating";
    readonly description: "Alternating full-width editorial blocks";
}, {
    readonly id: "poster-stacked";
    readonly label: "Poster Stacked";
    readonly description: "Each section is its own visual statement";
}, {
    readonly id: "gallery-led";
    readonly label: "Gallery Led";
    readonly description: "Work/imagery drives the scroll rhythm";
}, {
    readonly id: "swiss-grid";
    readonly label: "Swiss Grid";
    readonly description: "Mathematical grid discipline, precise alignment";
}, {
    readonly id: "z-axis-cascade";
    readonly label: "Z-Axis Cascade";
    readonly description: "Elements overlap with physical depth";
}, {
    readonly id: "split-screen";
    readonly label: "Split Screen";
    readonly description: "Two halves with different content types";
}, {
    readonly id: "data-table-led";
    readonly label: "Data-Table Led";
    readonly description: "Dense data with breathing negative space";
}];
export declare const BANNED_CSS_PATTERNS: readonly ["h-screen", "transition: all", "z-index: 9999", "z-index: 50", "#000000", "#ffffff"];
export declare const REQUIRED_VIEWPORT_CLASS = "min-h-[100dvh]";
export declare const REQUIRED_STATES: readonly ["loading", "empty", "error"];
export declare const NO_LOREM_IPSUM = true;
export declare const NO_TRUNCATION = true;
export declare const NO_EMOJIS_IN_CODE = true;
export declare const SECTION_LAYOUT_FAMILIES: readonly ["hero", "three-column-image-cards", "full-width-quote", "split-text-image", "bento-grid", "marquee", "data-table", "pricing-cards", "testimonial-wall", "stats-strip"];
export declare const BANNED_ICON_LIBS: readonly ["lucide-react", "heroicons"];
export declare const PREFERRED_ICON_LIBS: readonly ["@phosphor-icons/react", "hugeicons-react", "@radix-ui/react-icons", "@tabler/icons-react"];
/** Banned copywriting clichés — replace with concrete language */
export declare const BANNED_COPY_WORDS: readonly ["Elevate", "Seamless", "Unleash", "Next-Gen", "Game-changer", "Delve", "Tapestry", "Supercharge", "Revolutionary", "Cutting-edge", "Disruptive", "Transformative", "Empower", "Leverage"];
/** Banned fake placeholder names */
export declare const BANNED_PLACEHOLDER_NAMES: readonly ["John Doe", "Jane Smith", "Jane Doe", "Acme Corp", "Nexus", "SmartFlow", "Flowbit", "NovaCore", "Quantumly"];
/** Banned fake round numbers */
export declare const BANNED_ROUND_NUMBERS: readonly ["99.99%", "50%", "$100.00", "1000+", "10,000+"];
//# sourceMappingURL=rules.d.ts.map