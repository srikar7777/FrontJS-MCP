// ─────────────────────────────────────────────────────────────────────────────
// ANTI-SLOP ENGINE — 41 deterministic rules distilled from Impeccable
// Every generated output runs through this before being returned.
// These are not suggestions. They are enforced.
// ─────────────────────────────────────────────────────────────────────────────
// ── RULE DEFINITIONS ─────────────────────────────────────────────────────────
export const ANTI_PATTERN_RULES = [
    // ── TYPOGRAPHY SLOP ────────────────────────────────────────────────────────
    {
        id: "banned-font-inter",
        category: "slop",
        severity: "high",
        name: "Inter Font (AI Default)",
        description: "Inter is the most overused AI-default font. Signals 'AI generated this'.",
        detect: (code) => /font[:\s-]*['"]?Inter['"]?|fontFamily[:\s]*['"]Inter['"]/.test(code),
        fix: "Replace with Geist, Satoshi, Cabinet Grotesk, or Outfit",
    },
    {
        id: "no-tracking-on-headlines",
        category: "quality",
        severity: "medium",
        name: "No Letter-Spacing on Display Text",
        description: "Display headlines need tracking-tighter (-0.02em to -0.05em). Without it they look amateurish.",
        detect: (code) => {
            const hasLargeText = /text-[456789]xl|text-\[([5-9][0-9]|[1-9][0-9]{2})px\]/.test(code);
            const hasTracking = /tracking-tight|tracking-tighter|letter-spacing/.test(code);
            return hasLargeText && !hasTracking;
        },
        fix: "Add tracking-tighter to all display text (4xl+)",
    },
    {
        id: "flat-type-hierarchy",
        category: "quality",
        severity: "high",
        name: "Flat Type Hierarchy",
        description: "All text elements appear the same weight/size. No visual hierarchy.",
        detect: (code) => {
            const hasH1 = /text-[456789]xl/.test(code);
            const hasBody = /text-base|text-sm/.test(code);
            const hasMid = /text-[123]xl/.test(code);
            return hasH1 && hasBody && !hasMid;
        },
        fix: "Add intermediate text sizes (text-xl, text-2xl) to create proper hierarchy",
    },
    // ── COLOR SLOP ─────────────────────────────────────────────────────────────
    {
        id: "ai-purple-gradient",
        category: "slop",
        severity: "critical",
        name: "AI Purple/Blue Gradient",
        description: "The #1 AI design fingerprint. Immediately signals 'AI generated this without thought'.",
        detect: (code) => /(from|via|to)-(purple|violet|indigo|blue)-[3-9]00.*(?:from|via|to)-(?:purple|violet|indigo|blue)|gradient.*purple.*blue|purple.*gradient/i.test(code),
        fix: "Replace with neutral base + single intentional accent. See CURATED_PALETTES for options.",
    },
    {
        id: "pure-black",
        category: "quality",
        severity: "medium",
        name: "Pure Black (#000000)",
        description: "Pure black is harsh and lacks depth. Always use tinted off-black.",
        detect: (code) => /#000000|#000(?!\w)|rgb\(0,\s*0,\s*0\)/.test(code),
        fix: "Replace with #0a0a0a, #09090b, or zinc-950 (Tailwind: bg-zinc-950)",
    },
    {
        id: "pure-white",
        category: "quality",
        severity: "low",
        name: "Pure White (#ffffff) as Background",
        description: "Pure white backgrounds lack warmth. Use near-white for better visual comfort.",
        detect: (code) => /bg-white(?:\s|$)|background[:\s]*['"]?#ffffff['"]?|background-color[:\s]*white/.test(code),
        fix: "Replace with #fafafa, #f9f9f9, or a warm off-white like #fbfbfa",
    },
    {
        id: "oversaturated-accent",
        category: "quality",
        severity: "medium",
        name: "Oversaturated Accent Color",
        description: "Accent colors above 80% saturation clash with neutrals and look cheap.",
        detect: (code) => /text-(?:red|green|blue|yellow|pink|orange|purple)-[5-9]00|bg-(?:red|green|blue|yellow|pink|orange|purple)-[5-9]00/.test(code),
        fix: "Desaturate your accent to max 80% saturation. Use -400 or -500 variants.",
    },
    {
        id: "multiple-accent-colors",
        category: "quality",
        severity: "high",
        name: "Multiple Accent Colors",
        description: "More than one accent color creates visual noise and breaks brand consistency.",
        detect: (code) => {
            const accentColors = ["blue", "green", "red", "yellow", "purple", "pink", "orange", "teal", "cyan"];
            let count = 0;
            for (const color of accentColors) {
                if (new RegExp(`(?:bg|text|border|ring)-${color}-[3-9]00`).test(code))
                    count++;
            }
            return count > 1;
        },
        fix: "Pick ONE accent color and use it consistently throughout",
    },
    // ── LAYOUT SLOP ───────────────────────────────────────────────────────────
    {
        id: "three-equal-cards",
        category: "slop",
        severity: "high",
        name: "Three Equal Feature Cards",
        description: "Three identical grid cards in a row is the most overused AI layout pattern.",
        detect: (code) => /grid[-\s]cols[-\s]3|md:grid-cols-3/.test(code) && /card|feature/i.test(code),
        fix: "Replace with asymmetric bento grid, 2-column zig-zag, or horizontal scroll",
    },
    {
        id: "centered-hero-generic",
        category: "slop",
        severity: "high",
        name: "Centered Generic Hero",
        description: "Centered hero with text in the middle is the default AI layout. Banned when variance > 4.",
        detect: (code) => /text-center.*(?:h1|hero|headline)|(?:h1|hero|headline).*text-center/.test(code) &&
            /flex.*flex-col.*items-center|items-center.*flex-col/.test(code),
        fix: "Use split-screen (50/50), left-aligned with right asset, or asymmetric whitespace",
    },
    {
        id: "h-screen-usage",
        category: "quality",
        severity: "critical",
        name: "Using h-screen Instead of min-h-[100dvh]",
        description: "h-screen breaks on iOS Safari (address bar collapse causes layout jump). Always use min-h-[100dvh].",
        detect: (code) => /\bh-screen\b/.test(code),
        fix: "Replace h-screen with min-h-[100dvh] everywhere",
    },
    {
        id: "transition-all",
        category: "performance",
        severity: "high",
        name: "transition: all",
        description: "transition: all animates every CSS property including expensive layout props. Always specify exact properties.",
        detect: (code) => /transition[:\s]+all|transition-all/.test(code),
        fix: "Specify exact properties: transition-[transform,opacity] or transition: transform 200ms, opacity 200ms",
    },
    {
        id: "arbitrary-z-index",
        category: "quality",
        severity: "medium",
        name: "Arbitrary z-index Values",
        description: "z-index: 9999 or z-50 without semantic meaning causes stacking context chaos.",
        detect: (code) => /z-index:\s*9+|z-\[9{2,}\]|z-9999/.test(code),
        fix: "Establish a semantic z-index scale: 10=sticky, 20=overlay, 30=modal, 40=toast, 50=tooltip",
    },
    {
        id: "flexbox-percentage-math",
        category: "quality",
        severity: "medium",
        name: "Complex Flexbox Percentage Math",
        description: "w-[calc(33%-1rem)] and similar math is fragile and breaks at breakpoints. Use CSS Grid.",
        detect: (code) => /w-\[calc\(.*%.*\)\]|calc\(\s*\d+%\s*[-+]\s*\d+(?:px|rem)/.test(code),
        fix: "Replace with CSS Grid: grid grid-cols-3 gap-4",
    },
    {
        id: "missing-mobile-collapse",
        category: "quality",
        severity: "high",
        name: "Multi-Column Layout Without Mobile Collapse",
        description: "Multi-column layouts without responsive fallback break on mobile.",
        detect: (code) => {
            const hasMultiCol = /md:grid-cols-[23456]|lg:grid-cols-[23456]|md:flex/.test(code);
            const hasMobileOverride = /grid-cols-1|flex-col|sm:flex-col/.test(code);
            return hasMultiCol && !hasMobileOverride;
        },
        fix: "Add grid-cols-1 as the default, override with md:grid-cols-X",
    },
    // ── ANIMATION SLOP ────────────────────────────────────────────────────────
    {
        id: "bounce-easing",
        category: "slop",
        severity: "high",
        name: "Bounce/Elastic Easing on UI Elements",
        description: "Bounce and elastic easings feel dated and cheap on functional UI elements.",
        detect: (code) => /bounce|elastic|back\.out\([2-9]\)|spring.*bounce:\s*0\.[5-9]/.test(code),
        fix: "Use cubic-bezier(0.23, 1, 0.32, 1) for enter, cubic-bezier(0.77, 0, 0.175, 1) for move",
    },
    {
        id: "linear-ease-on-ui",
        category: "quality",
        severity: "medium",
        name: "Linear or ease-in-out on UI Interactions",
        description: "Built-in CSS easings are too weak. ease-in starts slow — makes UI feel unresponsive.",
        detect: (code) => /ease-in-out|ease-in(?!-out)|ease-linear|cubic-bezier\(0\.4,\s*0,\s*0\.2,\s*1\)/.test(code),
        fix: "Use cubic-bezier(0.23, 1, 0.32, 1) for all UI interactions",
    },
    {
        id: "animation-from-zero",
        category: "quality",
        severity: "medium",
        name: "Animation from scale(0) or opacity(0) Only",
        description: "Elements appearing from scale(0) look like they come from nowhere. Start from scale(0.95).",
        detect: (code) => /scale[:\s]*0(?!\.\d)|scaleX\(0\)|scaleY\(0\)/.test(code),
        fix: "Start from scale(0.95) with opacity: 0 for natural entrance feel",
    },
    {
        id: "no-reduced-motion",
        category: "accessibility",
        severity: "high",
        name: "No prefers-reduced-motion Handling",
        description: "Animations without reduced-motion support cause motion sickness for affected users.",
        detect: (code) => {
            const hasAnimation = /animation|transition|gsap|framer-motion|motion\./.test(code);
            const hasReducedMotion = /prefers-reduced-motion|useReducedMotion|matchMedia/.test(code);
            return hasAnimation && !hasReducedMotion;
        },
        fix: "Add @media (prefers-reduced-motion: reduce) or use gsap.matchMedia() / Framer Motion useReducedMotion()",
    },
    {
        id: "scrolltrigger-on-child-tween",
        category: "quality",
        severity: "critical",
        name: "ScrollTrigger on Child Tween Inside Timeline",
        description: "ScrollTrigger must be on the top-level timeline or tween, never on a child tween inside a timeline.",
        detect: (code) => /timeline\(\).*\.to\(.*scrollTrigger|\.from\(.*scrollTrigger/.test(code),
        fix: "Move scrollTrigger to the gsap.timeline() constructor: gsap.timeline({ scrollTrigger: {...} })",
    },
    // ── COMPONENT SLOP ────────────────────────────────────────────────────────
    {
        id: "icon-tile-stack",
        category: "slop",
        severity: "high",
        name: "Rounded Icon Tile Above Every Heading",
        description: "Icon in rounded-xl container above every section heading = AI scaffolding tell #1.",
        detect: (code) => /rounded-xl.*(?:p-3|p-4).*(?:h[23]|heading)|(?:h[23]|heading).*rounded-xl.*(?:p-3|p-4)/i.test(code) ||
            /bg-(?:\w+)-(?:100|50|200).*rounded.*(?:w-10|w-12|h-10|h-12)/.test(code),
        fix: "Remove icon tile containers. Let headings stand alone or use inline icons at text size.",
    },
    {
        id: "eyebrow-every-section",
        category: "slop",
        severity: "high",
        name: "Eyebrow Label Above Every Section",
        description: "Every section having 'SECTION LABEL' in small caps/mono above the headline = AI tell.",
        detect: (code) => {
            const eyebrowMatches = code.match(/text-xs.*uppercase.*tracking|font-mono.*uppercase.*text-xs/g) ?? [];
            return eyebrowMatches.length > 3;
        },
        fix: "Maximum 1 eyebrow per 3 sections. Most sections need no eyebrow — headline alone is enough.",
    },
    {
        id: "duplicate-cta-intent",
        category: "quality",
        severity: "medium",
        name: "Duplicate CTA Intent",
        description: "Having 'Get Started', 'Sign Up', and 'Start Free Trial' on the same page — all same intent.",
        detect: (code) => {
            const ctaWords = ["get started", "sign up", "start free", "try free", "get in touch", "contact us", "let's talk"];
            let intentGroups = [];
            for (const cta of ctaWords) {
                if (code.toLowerCase().includes(cta))
                    intentGroups.push(cta);
            }
            // Multiple CTAs in the same intent bucket
            const signupGroup = intentGroups.filter(c => ["get started", "sign up", "start free", "try free"].includes(c));
            const contactGroup = intentGroups.filter(c => ["get in touch", "contact us", "let's talk"].includes(c));
            return signupGroup.length > 1 || contactGroup.length > 1;
        },
        fix: "One label per intent. Pick 'Get Started' OR 'Sign Up' — never both on the same page.",
    },
    {
        id: "lorem-ipsum",
        category: "slop",
        severity: "critical",
        name: "Lorem Ipsum Placeholder Text",
        description: "Lorem ipsum in generated code signals incomplete work and kills brand voice.",
        detect: (code) => /lorem\s+ipsum|dolor\s+sit\s+amet/i.test(code),
        fix: "Replace with real draft copy. If truly unknown, use a labeled TODO comment.",
    },
    {
        id: "generic-placeholder-names",
        category: "slop",
        severity: "medium",
        name: "Generic Placeholder Names",
        description: "'John Doe', 'Jane Smith', 'Acme Corp' signal no design thought was applied.",
        detect: (code) => /John Doe|Jane Smith|Jane Doe|Acme Corp|SmartFlow|NovaCore|Quantumly|Nexus(?:\s+(?:Inc|Corp|LLC))/i.test(code),
        fix: "Use realistic, contextual names that fit the industry",
    },
    {
        id: "fake-round-numbers",
        category: "slop",
        severity: "low",
        name: "Fake Round Numbers in Stats",
        description: "'99.99%', '50%', '10,000+' all look fabricated. Use organic-feeling data.",
        detect: (code) => /99\.99%|^50%|10,000\+|1,000,000\+|100%\s+(?:satisfaction|uptime|accuracy)/i.test(code),
        fix: "Use organic numbers: 94.7%, 8,312 users, 47.2% improvement",
    },
    {
        id: "ai-copy-cliches",
        category: "slop",
        severity: "medium",
        name: "AI Copywriting Clichés",
        description: "Words like 'Elevate', 'Seamless', 'Unleash', 'Next-Gen' signal AI-written copy.",
        detect: (code) => /\b(?:Elevate|Seamless|Unleash|Next-Gen|Next Generation|Game-changer|Supercharge|Revolutionary|Disruptive|Empower|Leverage|Delve|Tapestry)\b/i.test(code),
        fix: "Replace with specific, concrete language that describes what the product actually does",
    },
    // ── ACCESSIBILITY ISSUES ──────────────────────────────────────────────────
    {
        id: "missing-alt-text",
        category: "accessibility",
        severity: "high",
        name: "Missing Alt Text on Images",
        description: "Images without alt text are inaccessible to screen readers.",
        detect: (code) => /<img(?![^>]*alt=)[^>]*>|Image(?![^}]*alt)/.test(code),
        fix: "Add descriptive alt text to all meaningful images. Use alt=\"\" for decorative images.",
    },
    {
        id: "invisible-focus-ring",
        category: "accessibility",
        severity: "high",
        name: "Removed Focus Ring",
        description: "outline-none or focus:outline-none without a replacement focus style fails WCAG.",
        detect: (code) => /outline-none|focus:outline-none/.test(code) &&
            !/focus:ring|focus-visible:ring|focus:border/.test(code),
        fix: "Replace outline-none with focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[accent]",
    },
    {
        id: "button-contrast",
        category: "accessibility",
        severity: "critical",
        name: "Button Text Contrast Issue",
        description: "White text on white button, or dark text on dark button — text invisible.",
        detect: (code) => /bg-white.*text-white|text-white.*bg-white|bg-black.*text-black|text-black.*bg-black/.test(code),
        fix: "Ensure all button text passes WCAG AA: 4.5:1 for body, 3:1 for large text (18px+)",
    },
    {
        id: "touch-target-too-small",
        category: "accessibility",
        severity: "medium",
        name: "Touch Target Below 44px",
        description: "Interactive elements below 44×44px are inaccessible on touch devices.",
        detect: (code) => /(?:w|h)-(?:[0-9]|10|11)(?:\s|$)/.test(code) &&
            /(?:button|onClick|cursor-pointer)/.test(code),
        fix: "Minimum 44px (h-11 / w-11 in Tailwind) for all interactive elements",
    },
    // ── PERFORMANCE ISSUES ────────────────────────────────────────────────────
    {
        id: "animate-layout-props",
        category: "performance",
        severity: "critical",
        name: "Animating Layout-Triggering Properties",
        description: "Animating width, height, top, left triggers full layout recalculation and causes jank.",
        detect: (code) => /animate.*(?:width|height|top|left|margin|padding)|transition.*(?:width|height|top|left)/.test(code),
        fix: "Use transform (x, y, scale, rotate) and opacity only — these run on the GPU compositor",
    },
    {
        id: "window-scroll-listener",
        category: "performance",
        severity: "high",
        name: "window.addEventListener('scroll') for Animations",
        description: "scroll events fire on every frame and force main-thread work. Causes severe mobile jank.",
        detect: (code) => /addEventListener\(['"]scroll['"]/.test(code),
        fix: "Use IntersectionObserver, GSAP ScrollTrigger, or Framer Motion useInView instead",
    },
    {
        id: "backdrop-blur-on-scroll",
        category: "performance",
        severity: "high",
        name: "backdrop-filter on Scrolling Containers",
        description: "backdrop-blur on scroll causes continuous GPU repaints. Only use on fixed/sticky elements.",
        detect: (code) => {
            const hasBlur = /backdrop-blur/.test(code);
            const isFixed = /fixed|sticky/.test(code);
            return hasBlur && !isFixed;
        },
        fix: "Apply backdrop-blur only to fixed or sticky elements (nav, overlays, modals)",
    },
    // ── STRUCTURAL ISSUES ─────────────────────────────────────────────────────
    {
        id: "div-soup",
        category: "quality",
        severity: "medium",
        name: "Non-Semantic Div Soup",
        description: "Using div for everything instead of semantic HTML elements.",
        detect: (code) => {
            const divCount = (code.match(/<div/g) ?? []).length;
            const semanticCount = (code.match(/<(?:nav|main|section|article|aside|header|footer|h[1-6]|button|a\s|ul|ol|li)/g) ?? []).length;
            return divCount > 10 && semanticCount < 3;
        },
        fix: "Use <nav>, <main>, <section>, <article>, <aside> appropriately",
    },
    {
        id: "missing-states",
        category: "quality",
        severity: "high",
        name: "Missing Loading/Empty/Error States",
        description: "Only the happy path is implemented. Real UIs need all three states.",
        detect: (code) => {
            const hasDataFetch = /useState|useEffect|fetch|axios|useSWR|useQuery/.test(code);
            const hasLoading = /loading|skeleton|spinner/.test(code);
            const hasError = /error|catch|Error/.test(code);
            const hasEmpty = /empty|no data|no results/.test(code);
            return hasDataFetch && (!hasLoading || !hasError || !hasEmpty);
        },
        fix: "Add skeleton loading, empty state with next-action guidance, and inline error handling",
    },
    {
        id: "emoji-icons",
        category: "slop",
        severity: "medium",
        name: "Emojis Used as Icons",
        description: "🚀 ✨ 💡 as decorative icons signal AI-generated content and break on some systems.",
        detect: (code) => /['"](?:🚀|✨|💡|🎯|🔥|⭐|💪|🎉|🌟|❤️|✅|🔑)['"]|>\s*(?:🚀|✨|💡|🎯|🔥|⭐|💪|🎉|🌟|❤️|✅|🔑)\s*</.test(code),
        fix: "Replace emojis with icon library components: @phosphor-icons/react or @radix-ui/react-icons",
    },
    {
        id: "missing-meta-tags",
        category: "quality",
        severity: "low",
        name: "Missing SEO Meta Tags",
        description: "No title, description, og:image = invisible to search and social sharing.",
        detect: (code) => {
            const isPageLevel = /<html|<!DOCTYPE|layout|Head>/.test(code);
            const hasMeta = /og:image|description.*content|<title/.test(code);
            return isPageLevel && !hasMeta;
        },
        fix: "Add <title>, meta description, og:title, og:description, og:image",
    },
];
// ── AUDIT RUNNER ─────────────────────────────────────────────────────────────
export function auditCode(code) {
    const issues = [];
    for (const rule of ANTI_PATTERN_RULES) {
        try {
            if (rule.detect(code)) {
                issues.push({
                    ruleId: rule.id,
                    category: rule.category,
                    severity: rule.severity,
                    name: rule.name,
                    fix: rule.fix,
                });
            }
        }
        catch {
            // Rule detection error — skip silently
        }
    }
    // Calculate score (100 - weighted penalty)
    const penaltyMap = {
        critical: 25,
        high: 15,
        medium: 8,
        low: 3,
    };
    const totalPenalty = issues.reduce((sum, issue) => sum + penaltyMap[issue.severity], 0);
    const score = Math.max(0, 100 - totalPenalty);
    const pass = score >= 80 && !issues.some(i => i.severity === "critical");
    const criticalCount = issues.filter(i => i.severity === "critical").length;
    const highCount = issues.filter(i => i.severity === "high").length;
    const summary = pass
        ? `✅ Audit passed (${score}/100) — ${issues.length} minor issue${issues.length !== 1 ? "s" : ""} found`
        : `❌ Audit failed (${score}/100) — ${criticalCount} critical, ${highCount} high severity issues must be fixed`;
    return { score, pass, issues, summary };
}
// ── AUTO-FIX ENGINE ───────────────────────────────────────────────────────────
// Applies safe automatic fixes to common violations before returning output
export function autoFix(code) {
    const applied = [];
    let fixed = code;
    // Fix h-screen → min-h-[100dvh]
    if (/\bh-screen\b/.test(fixed)) {
        fixed = fixed.replace(/\bh-screen\b/g, "min-h-[100dvh]");
        applied.push("h-screen → min-h-[100dvh]");
    }
    // Fix transition-all → transition-[transform,opacity]
    if (/\btransition-all\b/.test(fixed)) {
        fixed = fixed.replace(/\btransition-all\b/g, "transition-[transform,opacity]");
        applied.push("transition-all → transition-[transform,opacity]");
    }
    // Fix pure black
    if (/#000000/.test(fixed)) {
        fixed = fixed.replace(/#000000/g, "#09090b");
        applied.push("#000000 → #09090b");
    }
    // Fix outline-none without focus ring
    if (/outline-none/.test(fixed) && !/(focus:ring|focus-visible:ring)/.test(fixed)) {
        fixed = fixed.replace(/\boutline-none\b/g, "outline-none focus-visible:ring-2 focus-visible:ring-offset-2");
        applied.push("Added focus-visible ring to outline-none elements");
    }
    return { code: fixed, applied };
}
// ── REMIX NOTES GENERATOR ────────────────────────────────────────────────────
// Produces the mandatory comment block for every generated output
export function generateRemixNotes(params) {
    return `// ═══════════════════════════════════════════════════════════════
// REMIX NOTES — Frontend Craftsmanship MCP Server
// ═══════════════════════════════════════════════════════════════
// Industry:        ${params.industry}
// Palette:         ${params.palette}
// Typography:      ${params.typography}
// Motion:          ${params.motionSignature}
// Layout:          ${params.layoutArchetype}
// Hero:            ${params.heroArchetype}
// Dials:           VARIANCE=${params.dials.variance} / MOTION=${params.dials.motion} / DENSITY=${params.dials.density}
//
// Rules applied:
${params.appliedRules.map(r => `//   ✓ ${r}`).join("\n")}
//
// Context-specific tweaks:
${params.tweaks.map(t => `//   → ${t}`).join("\n")}
// ═══════════════════════════════════════════════════════════════`;
}
//# sourceMappingURL=antiSlop.js.map