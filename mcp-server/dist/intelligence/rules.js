// ─────────────────────────────────────────────────────────────────────────────
// DESIGN RULES — All intelligence distilled from SKILLS knowledge base
// These are NOT suggestions. They are the design contract this server enforces.
// ─────────────────────────────────────────────────────────────────────────────
// ── TYPOGRAPHY ────────────────────────────────────────────────────────────────
/** Fonts so overused they signal "AI generated this" */
export const BANNED_FONTS = [
    "Inter",
    "Roboto",
    "Arial",
    "Open Sans",
    "Helvetica",
];
/** Serifs banned as default — only allowed when brand explicitly requires it */
export const BANNED_DEFAULT_SERIFS = [
    "Fraunces",
    "Instrument_Serif",
];
/** Recommended premium alternatives — rotate, never use same one twice in a row */
export const PREMIUM_SANS = [
    "Geist",
    "Satoshi",
    "Cabinet Grotesk",
    "Outfit",
    "Plus Jakarta Sans",
    "Clash Display",
    "Neue Haas Grotesk",
    "DM Sans",
];
/** Curated typography pairings — (display, body, mono) */
export const TYPOGRAPHY_PAIRINGS = [
    {
        display: "Geist",
        body: "Geist",
        mono: "Geist Mono",
        displayStack: "'Geist', system-ui, -apple-system, sans-serif",
        bodyStack: "'Geist', system-ui, -apple-system, sans-serif",
        monoStack: "'Geist Mono', 'Fira Code', monospace",
    },
    {
        display: "Cabinet Grotesk",
        body: "Satoshi",
        mono: "JetBrains Mono",
        displayStack: "'Cabinet Grotesk', system-ui, sans-serif",
        bodyStack: "'Satoshi', system-ui, sans-serif",
        monoStack: "'JetBrains Mono', monospace",
    },
    {
        display: "Clash Display",
        body: "Cabinet Grotesk",
        mono: "Geist Mono",
        displayStack: "'Clash Display', system-ui, sans-serif",
        bodyStack: "'Cabinet Grotesk', system-ui, sans-serif",
        monoStack: "'Geist Mono', monospace",
    },
    {
        display: "Outfit",
        body: "Plus Jakarta Sans",
        mono: "Fira Code",
        displayStack: "'Outfit', system-ui, sans-serif",
        bodyStack: "'Plus Jakarta Sans', system-ui, sans-serif",
        monoStack: "'Fira Code', monospace",
    },
    {
        display: "DM Sans",
        body: "DM Sans",
        mono: "DM Mono",
        displayStack: "'DM Sans', system-ui, sans-serif",
        bodyStack: "'DM Sans', system-ui, sans-serif",
        monoStack: "'DM Mono', monospace",
    },
    {
        display: "IBM Plex Sans",
        body: "IBM Plex Sans",
        mono: "IBM Plex Mono",
        displayStack: "'IBM Plex Sans', system-ui, sans-serif",
        bodyStack: "'IBM Plex Sans', system-ui, sans-serif",
        monoStack: "'IBM Plex Mono', monospace",
    },
];
// ── COLOR RULES ───────────────────────────────────────────────────────────────
/** Never use pure black — always tinted */
export const BANNED_PURE_BLACK = "#000000";
export const BANNED_PURE_WHITE = "#ffffff"; // use off-white instead
/** The LILA Rule — AI purple/blue gradient is the #1 AI tell */
export const AI_PURPLE_GRADIENT_BANNED = true;
export const MAX_ACCENT_COLORS = 1;
export const MAX_SATURATION_DECIMAL = 0.80;
/**
 * Banned for premium consumer defaults (e.g. cookware, luxury goods, wellness)
 * Using these signals "AI made this" immediately
 */
export const BANNED_PREMIUM_CONSUMER_BACKGROUNDS = [
    "#f5f1ea", "#f7f5f1", "#fbf8f1", "#efeae0",
    "#ece6db", "#faf7f1", "#e8dfcb",
];
export const BANNED_PREMIUM_CONSUMER_ACCENTS = [
    "#b08947", "#b6553a", "#9a2436",
    "#9c6e2a", "#bc7c3a", "#7d5621",
];
export const CURATED_PALETTES = [
    {
        name: "Zinc Studio",
        description: "Dark zinc with electric blue accent — focused, precise",
        moods: ["saas", "developer", "productivity", "fintech"],
        palette: {
            bg: "#09090b",
            surface: "#18181b",
            text: "#fafafa",
            textMuted: "#a1a1aa",
            accent: "#2563eb",
            accentHover: "#1d4ed8",
            border: "rgba(255,255,255,0.06)",
            destructive: "#ef4444",
        },
    },
    {
        name: "Chalk & Slate",
        description: "Off-white with deep slate — editorial, clean",
        moods: ["portfolio", "agency", "brand", "editorial"],
        palette: {
            bg: "#fafafa",
            surface: "#ffffff",
            text: "#0f0f0f",
            textMuted: "#737373",
            accent: "#0f0f0f",
            accentHover: "#262626",
            border: "#e5e5e5",
            destructive: "#dc2626",
        },
    },
    {
        name: "Amber Terminal",
        description: "OLED black with amber accent — AI-native without the purple cliché",
        moods: ["ai-platform", "developer-tool", "tech"],
        palette: {
            bg: "#09090b",
            surface: "#111113",
            text: "#fafafa",
            textMuted: "#71717a",
            accent: "#f59e0b",
            accentHover: "#d97706",
            border: "rgba(255,255,255,0.05)",
            destructive: "#ef4444",
        },
    },
    {
        name: "Forest Bone",
        description: "Deep forest green with bone — agricultural, sustainable, premium",
        moods: ["agricultural-ecommerce", "sustainability", "organic", "nature"],
        palette: {
            bg: "#f2f4f0",
            surface: "#ffffff",
            text: "#1c2b1a",
            textMuted: "#4a6741",
            accent: "#2d5a27",
            accentHover: "#1f3f1c",
            border: "#d4ddd2",
            destructive: "#c0392b",
        },
    },
    {
        name: "Coral Studio",
        description: "Warm off-white with burnt coral — food, lifestyle, consumer warmth without the beige cliché",
        moods: ["food-delivery", "restaurant", "lifestyle", "consumer"],
        palette: {
            bg: "#fffbf5",
            surface: "#ffffff",
            text: "#1a1a1a",
            textMuted: "#737373",
            accent: "#e55a2b",
            accentHover: "#cc4e22",
            border: "#f0e8dc",
            destructive: "#dc2626",
        },
    },
    {
        name: "Neon Night",
        description: "Deep black with electric lime — fitness, energy, performance",
        moods: ["fitness-health", "gaming", "sports", "energy"],
        palette: {
            bg: "#09090b",
            surface: "#18181b",
            text: "#fafafa",
            textMuted: "#a1a1aa",
            accent: "#84cc16",
            accentHover: "#65a30d",
            border: "rgba(132,204,22,0.15)",
            destructive: "#ef4444",
        },
    },
    {
        name: "Teal Fog",
        description: "Soft off-white with teal — healthcare, calm, professional",
        moods: ["healthcare", "mental-health", "wellness"],
        palette: {
            bg: "#f0fdfa",
            surface: "#ffffff",
            text: "#134e4a",
            textMuted: "#5eead4",
            accent: "#0d9488",
            accentHover: "#0f766e",
            border: "#ccfbf1",
            destructive: "#e11d48",
        },
    },
    {
        name: "Monochrome Pop",
        description: "Near-black + near-white with pure black as accent — portfolio, editorial, maximum confidence",
        moods: ["portfolio", "editorial", "fashion", "architecture"],
        palette: {
            bg: "#f5f5f5",
            surface: "#ffffff",
            text: "#0a0a0a",
            textMuted: "#525252",
            accent: "#0a0a0a",
            accentHover: "#171717",
            border: "#d4d4d4",
            destructive: "#dc2626",
        },
    },
];
// ── LAYOUT RULES ─────────────────────────────────────────────────────────────
/** Centered hero is banned when variance is above this value */
export const CENTERED_HERO_BANNED_ABOVE_VARIANCE = 4;
/** Max eyebrow labels per N sections — prevents "AI scaffolding" look */
export const EYEBROW_RULE = { maxEyebrows: 1, perSections: 3 };
/** After this many consecutive zigzag sections, break the pattern */
export const MAX_ZIGZAG_CONSECUTIVE = 2;
/** Hero section hard limits */
export const HERO_LIMITS = {
    maxTextElements: 4,
    maxHeadlineLines: 2,
    maxSubtextWords: 20,
    maxTopPadding: "pt-24",
};
/**
 * Available hero architectures — agent picks one, never defaults to left-text/right-image
 */
export const HERO_ARCHITECTURES = [
    { id: "cinematic-centered", label: "Cinematic Centered", description: "Text perfectly centered, massive width, full-bleed bg" },
    { id: "asymmetric-split", label: "Asymmetric Split", description: "Text offset left/right, media fills the other half" },
    { id: "image-canvas", label: "Image as Canvas", description: "Full viewport image, text overlaid in a safe zone" },
    { id: "editorial-offset", label: "Editorial Offset", description: "Off-grid composition, deliberate asymmetry" },
    { id: "bottom-left", label: "Bottom Left", description: "Content anchored bottom-left, open breathing space above" },
    { id: "stacked-minimal", label: "Stacked Minimal", description: "Label + headline + sub + CTA stacked, ultra-clean" },
    { id: "inline-typography", label: "Inline Typography", description: "Images embedded inline between headline words" },
    { id: "inverted-classic", label: "Inverted Classic", description: "Right-text / left-image — flipped convention" },
];
/**
 * Available layout archetypes for sections
 */
export const LAYOUT_ARCHETYPES = [
    { id: "asymmetric-bento", label: "Asymmetric Bento", description: "Masonry-like CSS Grid, varying cell sizes" },
    { id: "editorial-alternating", label: "Editorial Alternating", description: "Alternating full-width editorial blocks" },
    { id: "poster-stacked", label: "Poster Stacked", description: "Each section is its own visual statement" },
    { id: "gallery-led", label: "Gallery Led", description: "Work/imagery drives the scroll rhythm" },
    { id: "swiss-grid", label: "Swiss Grid", description: "Mathematical grid discipline, precise alignment" },
    { id: "z-axis-cascade", label: "Z-Axis Cascade", description: "Elements overlap with physical depth" },
    { id: "split-screen", label: "Split Screen", description: "Two halves with different content types" },
    { id: "data-table-led", label: "Data-Table Led", description: "Dense data with breathing negative space" },
];
// ── CODE QUALITY RULES ────────────────────────────────────────────────────────
export const BANNED_CSS_PATTERNS = [
    "h-screen",
    "transition: all",
    "z-index: 9999",
    "z-index: 50", // arbitrary, use semantic scale
    "#000000", // use zinc-950 or off-black
    "#ffffff", // use off-white
];
export const REQUIRED_VIEWPORT_CLASS = "min-h-[100dvh]";
export const REQUIRED_STATES = ["loading", "empty", "error"];
export const NO_LOREM_IPSUM = true;
export const NO_TRUNCATION = true;
export const NO_EMOJIS_IN_CODE = true;
// ── SECTION TYPES & COMPONENT INVENTORY ──────────────────────────────────────
export const SECTION_LAYOUT_FAMILIES = [
    "hero",
    "three-column-image-cards",
    "full-width-quote",
    "split-text-image",
    "bento-grid",
    "marquee",
    "data-table",
    "pricing-cards",
    "testimonial-wall",
    "stats-strip",
];
// ── ICON POLICY ───────────────────────────────────────────────────────────────
export const BANNED_ICON_LIBS = ["lucide-react", "heroicons"];
export const PREFERRED_ICON_LIBS = [
    "@phosphor-icons/react",
    "hugeicons-react",
    "@radix-ui/react-icons",
    "@tabler/icons-react",
];
// ── CONTENT RULES ─────────────────────────────────────────────────────────────
/** Banned copywriting clichés — replace with concrete language */
export const BANNED_COPY_WORDS = [
    "Elevate", "Seamless", "Unleash", "Next-Gen",
    "Game-changer", "Delve", "Tapestry", "Supercharge",
    "Revolutionary", "Cutting-edge", "Disruptive",
    "Transformative", "Empower", "Leverage",
];
/** Banned fake placeholder names */
export const BANNED_PLACEHOLDER_NAMES = [
    "John Doe", "Jane Smith", "Jane Doe", "Acme Corp",
    "Nexus", "SmartFlow", "Flowbit", "NovaCore", "Quantumly",
];
/** Banned fake round numbers */
export const BANNED_ROUND_NUMBERS = [
    "99.99%", "50%", "$100.00", "1000+", "10,000+",
];
//# sourceMappingURL=rules.js.map