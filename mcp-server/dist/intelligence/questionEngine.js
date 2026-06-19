// ─────────────────────────────────────────────────────────────────────────────
// QUESTION ENGINE — The core differentiator
//
// Two people building the same thing give different answers → different output.
// Questions are smart and pointed — not name-sake checkbox garbage.
// Every question has a "why" visible to the user.
// Every question has a default so nobody gets stuck.
//
// The answers to these 12 questions are what makes every output unique.
// Same prompt + different answers = completely different design direction.
// ─────────────────────────────────────────────────────────────────────────────
// ── QUESTION DEFINITIONS ─────────────────────────────────────────────────────
export const QUESTION_CATEGORIES = [
    // ── CATEGORY 1: INDUSTRY & CONTEXT ────────────────────────────────────────
    {
        id: "industry",
        emoji: "🧪",
        title: "Industry & Context",
        description: "The most critical questions. Your industry determines the entire design contract — what builds trust, what breaks it, and what signals quality to your specific audience.",
        questions: [
            {
                id: "industry.vertical",
                category: "industry",
                categoryEmoji: "🧪",
                type: "text",
                question: "What industry and specific niche is this for?",
                rationale: "Industry determines palette mood, typography choice, motion intensity, and what layout patterns feel trustworthy vs suspicious. 'SaaS' and 'agricultural e-commerce' are completely different design contracts.",
                hint: "Be specific — not just 'e-commerce' but 'organic farm produce marketplace'. The more specific, the better the output.",
                defaultValue: "SaaS productivity tool",
            },
            {
                id: "industry.audience",
                category: "industry",
                categoryEmoji: "🧪",
                type: "choice",
                question: "Who is the primary user and what's their relationship with the product?",
                rationale: "B2B technical buyers want precision and efficiency. Consumers want delight. Designers want aesthetics. This shapes every single layout and interaction decision.",
                options: [
                    { value: "b2b-technical", label: "B2B Technical (developers, engineers, analysts)", hint: "Values precision, keyboard shortcuts, data density" },
                    { value: "b2b-executive", label: "B2B Executive (CTO, VP, decision makers)", hint: "Values clarity, trust signals, ROI visibility" },
                    { value: "consumer", label: "Consumer / General Public", hint: "Values simplicity, delight, obvious next steps" },
                    { value: "designer", label: "Designers / Creative professionals", hint: "Values aesthetics, craft, visual polish" },
                    { value: "developer", label: "Developers (the product IS the dev tool)", hint: "Values code-native feel, monospace, dark mode" },
                    { value: "general", label: "Mixed / General audience", hint: "Prioritize accessibility and clarity" },
                ],
                defaultValue: "consumer",
            },
            {
                id: "industry.goal",
                category: "industry",
                categoryEmoji: "🧪",
                type: "text",
                question: "What should a user be able to do in the first 10 seconds of landing on this?",
                rationale: "This is the hierarchy anchor. Everything else — hero layout, CTA placement, information density — derives from this answer. If you can't answer in one sentence, the UX has a clarity problem.",
                hint: "One sentence: 'Understand what the product does and click to try it' or 'Browse and filter products by category'",
                defaultValue: "Understand what the product does and click to sign up",
            },
            {
                id: "industry.competitors",
                category: "industry",
                categoryEmoji: "🧪",
                type: "text",
                question: "Name 1–3 products/brands that you admire the design of (can be competitors, can be different industry).",
                rationale: "This is the fastest way to understand your design direction. 'Linear + Vercel' tells me more than any style dropdown. Don't worry if they're outside your industry — aesthetic references work.",
                hint: "e.g. 'Linear, Notion, Arc browser' or 'Patagonia site, Aesop brand, Apple.com'",
                defaultValue: "skip",
            },
        ],
    },
    // ── CATEGORY 2: PERSONALITY & VIBE ───────────────────────────────────────
    {
        id: "vibe",
        emoji: "🎨",
        title: "Personality & Vibe",
        description: "The emotional contract with your user. What should they feel? What should the brand communicate before they've read a word?",
        questions: [
            {
                id: "vibe.emotion",
                category: "vibe",
                categoryEmoji: "🎨",
                type: "choice",
                question: "What is the primary emotional response the design should trigger?",
                rationale: "Emotion drives every design decision: color temperature, typography weight, animation speed, whitespace amount. 'Calm' and 'Energetic' require opposite executions.",
                options: [
                    { value: "calm", label: "Calm & Trustworthy", hint: "Healthcare, banking, mental health, legal" },
                    { value: "energetic", label: "Energetic & Exciting", hint: "Fitness, gaming, events, launch" },
                    { value: "minimal", label: "Minimal & Focused", hint: "Productivity, developer tools, documentation" },
                    { value: "luxurious", label: "Premium & Luxurious", hint: "High-end e-commerce, fashion, luxury services" },
                    { value: "playful", label: "Playful & Approachable", hint: "Consumer apps, children, lifestyle" },
                    { value: "futuristic", label: "Technical & Futuristic", hint: "AI products, space tech, cutting-edge" },
                    { value: "editorial", label: "Editorial & Considered", hint: "Agencies, portfolios, publications" },
                ],
                defaultValue: "minimal",
            },
            {
                id: "vibe.brandExists",
                category: "vibe",
                categoryEmoji: "🎨",
                type: "choice",
                question: "Does a brand identity already exist, or are we creating from scratch?",
                rationale: "Existing brand assets (logo, colors, fonts) are constraints that must be respected. Starting fresh means we have full creative control.",
                options: [
                    { value: "from-scratch", label: "From scratch — full creative freedom" },
                    { value: "has-brand", label: "Existing brand — I'll describe it" },
                    { value: "has-partial", label: "Partial brand (logo exists but no full system)" },
                ],
                defaultValue: "from-scratch",
            },
            {
                id: "vibe.brandDescription",
                category: "vibe",
                categoryEmoji: "🎨",
                type: "text",
                question: "Describe any existing brand elements (colors, fonts, personality words, things to avoid).",
                rationale: "This prevents us from generating a beautiful design that conflicts with your actual brand. Even a few words helps enormously.",
                hint: "e.g. 'Deep green (#1a5e1a) primary, we use Circular font, tone is 'serious but approachable', avoid red' — or 'skip' if none",
                defaultValue: "skip",
            },
        ],
    },
    // ── CATEGORY 3: COMPONENT & LAYOUT NEEDS ─────────────────────────────────
    {
        id: "components",
        emoji: "🧩",
        title: "Components & Layout",
        description: "What are we actually building? The layout strategy comes from knowing the content shape.",
        questions: [
            {
                id: "components.pageType",
                category: "components",
                categoryEmoji: "🧩",
                type: "choice",
                question: "What type of page or surface is this?",
                rationale: "A landing page, a dashboard, and a checkout form have completely different layout rules, density requirements, and motion strategies.",
                options: [
                    { value: "landing", label: "Marketing landing page", hint: "Hero + features + social proof + CTA" },
                    { value: "dashboard", label: "App dashboard / data view", hint: "Sidebar nav + data density + real-time" },
                    { value: "portfolio", label: "Portfolio or case study", hint: "Work-first, editorial, storytelling" },
                    { value: "ecommerce", label: "E-commerce (browse / product / cart)", hint: "Product imagery dominant, conversion-focused" },
                    { value: "editorial", label: "Editorial / content / blog", hint: "Typography-first, readable, long-form" },
                    { value: "form-flow", label: "Multi-step form or onboarding", hint: "Progress-driven, one task per screen" },
                    { value: "app-ui", label: "Product UI (feature screen)", hint: "Functional, minimal chrome, content-first" },
                ],
                defaultValue: "landing",
            },
            {
                id: "components.coreComponents",
                category: "components",
                categoryEmoji: "🧩",
                type: "multi",
                question: "Which core components does this definitely need?",
                rationale: "Knowing the component inventory upfront prevents generic filler sections. We build exactly what's needed — nothing more.",
                options: [
                    { value: "hero", label: "Hero section" },
                    { value: "nav", label: "Navigation" },
                    { value: "card-grid", label: "Card grid (features, products, team)" },
                    { value: "data-table", label: "Data table" },
                    { value: "form", label: "Form (contact, signup, checkout)" },
                    { value: "modal", label: "Modal / overlay" },
                    { value: "pricing", label: "Pricing table" },
                    { value: "testimonials", label: "Testimonials / reviews" },
                    { value: "stats", label: "Stats / metrics strip" },
                    { value: "timeline", label: "Timeline / process" },
                    { value: "chart", label: "Charts / data visualization" },
                    { value: "sidebar", label: "Sidebar navigation" },
                    { value: "footer", label: "Footer" },
                ],
                defaultValue: ["hero", "nav", "card-grid", "footer"],
            },
            {
                id: "components.navPattern",
                category: "components",
                categoryEmoji: "🧩",
                type: "choice",
                question: "What navigation pattern fits this product?",
                rationale: "Navigation architecture signals the product's complexity and usage pattern. A floating pill nav says 'premium minimal'. A sidebar says 'this is a tool, not a page'.",
                options: [
                    { value: "topbar-standard", label: "Standard top navigation bar" },
                    { value: "floating-pill", label: "Floating pill nav (detached from top)", hint: "Premium, modern SaaS feel" },
                    { value: "sidebar", label: "Left sidebar navigation", hint: "Dashboards, apps, tools" },
                    { value: "no-nav", label: "No persistent nav (landing/single page)" },
                    { value: "bottom-nav", label: "Bottom navigation (mobile app)", hint: "Mobile-first products" },
                ],
                defaultValue: "topbar-standard",
            },
        ],
    },
    // ── CATEGORY 4: MOTION & ANIMATION ───────────────────────────────────────
    {
        id: "motion",
        emoji: "⚡",
        title: "Motion & Animation",
        description: "Animation either elevates or destroys a design. The right amount at the right frequency for the right purpose.",
        questions: [
            {
                id: "motion.level",
                category: "motion",
                categoryEmoji: "⚡",
                type: "choice",
                question: "What level of motion is right for this product?",
                rationale: "Animation frequency and intensity must match usage pattern. A tool used 100x/day needs near-zero animation. A portfolio seen once needs cinema.",
                options: [
                    { value: "none", label: "No animations", hint: "Pure utility tool, high-frequency usage" },
                    { value: "micro-only", label: "Micro-interactions only", hint: "Hover states, button feedback, 150ms max" },
                    { value: "scroll-triggered", label: "Scroll-triggered reveals", hint: "Elements animate as user scrolls — good for landing pages" },
                    { value: "page-transitions", label: "Page transition focused", hint: "Smooth route changes, shared elements" },
                    { value: "full-dramatic", label: "Full cinematic animations", hint: "Portfolio, agency, creative work — seen rarely" },
                ],
                defaultValue: "micro-only",
            },
            {
                id: "motion.library",
                category: "motion",
                categoryEmoji: "⚡",
                type: "choice",
                question: "Which animation library are you using or prefer?",
                rationale: "Library choice affects code patterns significantly. GSAP is better for complex scroll sequences. Framer Motion is better for React component state transitions.",
                options: [
                    { value: "auto", label: "Auto — let the MCP decide based on complexity" },
                    { value: "gsap", label: "GSAP", hint: "Best for scroll animations, complex timelines, SVG" },
                    { value: "framer-motion", label: "Framer Motion / Motion", hint: "Best for React state transitions, layout animations" },
                    { value: "css", label: "CSS only", hint: "No library dependency, simple transitions" },
                ],
                defaultValue: "auto",
            },
        ],
    },
    // ── CATEGORY 5: TECH STACK ────────────────────────────────────────────────
    {
        id: "stack",
        emoji: "🛠",
        title: "Tech Stack",
        description: "Generated code must match your actual stack. Wrong assumptions here mean unusable output.",
        questions: [
            {
                id: "stack.framework",
                category: "stack",
                categoryEmoji: "🛠",
                type: "choice",
                question: "Which framework?",
                rationale: "Server components, client directives, SSR patterns, and routing all differ significantly between frameworks.",
                options: [
                    { value: "nextjs", label: "Next.js (App Router)", hint: "React Server Components, 'use client' required for interactivity" },
                    { value: "nextjs-pages", label: "Next.js (Pages Router)" },
                    { value: "react", label: "React (Vite / CRA)", hint: "Pure client-side React" },
                    { value: "vue", label: "Vue 3 / Nuxt 3" },
                    { value: "svelte", label: "Svelte / SvelteKit" },
                    { value: "astro", label: "Astro", hint: "Islands architecture — mostly static" },
                    { value: "vanilla", label: "Vanilla HTML/CSS/JS", hint: "No framework" },
                ],
                defaultValue: "nextjs",
            },
            {
                id: "stack.styling",
                category: "stack",
                categoryEmoji: "🛠",
                type: "choice",
                question: "Which styling approach?",
                rationale: "Tailwind v3 and v4 have breaking differences. CSS Modules and styled-components require different code patterns entirely.",
                options: [
                    { value: "tailwind-v4", label: "Tailwind CSS v4", hint: "Use @tailwindcss/postcss or Vite plugin — NOT the old postcss config" },
                    { value: "tailwind-v3", label: "Tailwind CSS v3" },
                    { value: "css-modules", label: "CSS Modules" },
                    { value: "plain-css", label: "Plain CSS" },
                    { value: "styled-components", label: "styled-components / Emotion" },
                ],
                defaultValue: "tailwind-v4",
            },
            {
                id: "stack.typescript",
                category: "stack",
                categoryEmoji: "🛠",
                type: "choice",
                question: "TypeScript or JavaScript?",
                rationale: "Affects prop types, component interfaces, and whether we include type annotations.",
                options: [
                    { value: "typescript", label: "TypeScript" },
                    { value: "javascript", label: "JavaScript" },
                ],
                defaultValue: "typescript",
            },
        ],
    },
    // ── CATEGORY 6: COMPLEXITY & DATA ─────────────────────────────────────────
    {
        id: "complexity",
        emoji: "🧠",
        title: "Data & Complexity",
        description: "Determines whether we include API patterns, real-time hooks, or just clean static structure.",
        questions: [
            {
                id: "complexity.dataApproach",
                category: "complexity",
                categoryEmoji: "🧠",
                type: "choice",
                question: "How is data handled in this component?",
                rationale: "Static vs API-connected components have completely different code patterns. Knowing this upfront avoids generating code you'd have to completely rewrite.",
                options: [
                    { value: "static", label: "Static / hardcoded content", hint: "No data fetching needed" },
                    { value: "mocked", label: "Mocked/faked data", hint: "Realistic fake data — useful for demos" },
                    { value: "api", label: "API-connected (REST or GraphQL)", hint: "Will include fetch/query patterns" },
                    { value: "realtime", label: "Real-time (WebSocket, polling, SSE)", hint: "Live data updates" },
                ],
                defaultValue: "mocked",
            },
            {
                id: "complexity.states",
                category: "complexity",
                categoryEmoji: "🧠",
                type: "multi",
                question: "Which edge-case states definitely need to be implemented?",
                rationale: "Most AI-generated code only builds the happy path. These states are what separates a demo from a real product.",
                options: [
                    { value: "loading", label: "Loading state (skeleton loaders)" },
                    { value: "empty", label: "Empty state (no data yet)" },
                    { value: "error", label: "Error state (API failed, network issue)" },
                    { value: "optimistic", label: "Optimistic UI (instant feedback before confirmation)" },
                    { value: "pagination", label: "Pagination / infinite scroll" },
                ],
                defaultValue: ["loading", "empty", "error"],
            },
        ],
    },
    // ── CATEGORY 7: ANTI-AI CONTRACT ──────────────────────────────────────────
    {
        id: "antiAi",
        emoji: "🚀",
        title: "Anti-AI Contract",
        description: "These questions exist because AI models have strong default biases. We need your explicit position on the patterns most likely to make your output look generic.",
        questions: [
            {
                id: "antiAi.heroCentered",
                category: "antiAi",
                categoryEmoji: "🚀",
                type: "choice",
                question: "For your hero section — centered layout or asymmetric?",
                rationale: "Centered hero over dark mesh is the #1 AI layout default. It's only appropriate for editorial/manifesto pages. For everything else, asymmetric layouts stand out.",
                options: [
                    { value: "asymmetric", label: "Asymmetric — split screen, left-aligned, or editorial", hint: "Recommended for most sites" },
                    { value: "centered", label: "Centered — appropriate for my use case", hint: "Editorial, manifesto, single-statement" },
                    { value: "image-canvas", label: "Full-bleed image with text overlaid", hint: "Photography-heavy, luxury, restaurant" },
                    { value: "auto", label: "Let the MCP decide based on context" },
                ],
                defaultValue: "auto",
            },
            {
                id: "antiAi.glassmorphism",
                category: "antiAi",
                categoryEmoji: "🚀",
                type: "choice",
                question: "Glassmorphism (frosted glass blur effects) — allowed or banned?",
                rationale: "Glassmorphism is heavily overused and almost always added decoratively rather than functionally. It has a real use (overlays, modals on dark backgrounds) but is usually applied everywhere reflexively.",
                options: [
                    { value: "banned", label: "Banned unless there's a real functional reason" },
                    { value: "nav-only", label: "Allowed only on sticky nav/header" },
                    { value: "justified", label: "I'm intentionally building a glassmorphism UI" },
                ],
                defaultValue: "banned",
            },
            {
                id: "antiAi.colorPersonality",
                category: "antiAi",
                categoryEmoji: "🚀",
                type: "choice",
                question: "Color direction — what palette personality fits this product?",
                rationale: "This prevents the AI from defaulting to its industry-color cliché. 'Agricultural e-commerce' defaults to generic green/brown. Tell us which non-default direction to take.",
                options: [
                    { value: "auto", label: "Auto — MCP picks based on industry rules" },
                    { value: "dark-precise", label: "Dark / Precise — OLED blacks, controlled accent" },
                    { value: "light-bold", label: "Light / Bold — off-white + high contrast dark" },
                    { value: "warm-editorial", label: "Warm / Editorial — cream, tan, warm typography" },
                    { value: "unexpected", label: "Unexpected — NOT the cliché palette for this industry" },
                    { value: "monochrome", label: "Monochrome + one accent color pop" },
                ],
                defaultValue: "auto",
            },
            {
                id: "antiAi.trustVsMagic",
                category: "antiAi",
                categoryEmoji: "🚀",
                type: "choice",
                question: "Reliability vs delight — where does this product land?",
                rationale: "A banking app and a gaming app both need to be good — but 'good' means completely different things. Ultra-reliable means no surprises. Magical means memorable moments.",
                options: [
                    { value: "ultra-reliable", label: "Ultra-reliable — predictable, institutional trust", hint: "Banking, healthcare, legal, government" },
                    { value: "balanced", label: "Balanced — professional but with moments of polish", hint: "Most SaaS, productivity tools" },
                    { value: "magical", label: "Magical — memorable, delightful, worth talking about", hint: "Consumer apps, portfolios, agencies" },
                ],
                defaultValue: "balanced",
            },
        ],
    },
];
// ── DEFAULT ANSWER BUILDER ────────────────────────────────────────────────────
// When user skips everything, build a reasonable default UserAnswers object
export function buildDefaultAnswers() {
    return {
        vibe: {
            appType: "saas",
            targetEmotion: "minimal",
            brandExists: false,
        },
        components: {
            navPattern: "topbar-standard",
            coreComponents: ["hero", "nav", "card-grid", "footer"],
            responsiveApproach: "mobile-first",
            pageType: "landing",
        },
        motion: {
            motionLevel: "micro-only",
            animationLibrary: "auto",
            hoverFeel: "fast",
            animationPurpose: "functional",
        },
        complexity: {
            dataApproach: "mocked",
            realtimeNeeds: false,
            optimisticUI: false,
            authRequired: false,
        },
        industry: {
            industry: "SaaS productivity tool",
            primaryUserGoal: "Understand what the product does and sign up",
            trustVsMagic: "balanced",
            audience: "consumer",
        },
        stack: {
            framework: "nextjs",
            styling: "tailwind-v4",
            bundler: "nextjs",
            typescript: true,
        },
        antiAi: {
            allowGlassmorphism: false,
            heroCenteredOk: false,
            placeholderPlan: "structured-placeholder",
            stockIllustrations: false,
            colorPersonality: "auto",
            trustVsMagic: "balanced",
        },
    };
}
// ── ANSWER PARSER ─────────────────────────────────────────────────────────────
// Parses raw answer map (questionId → value) into strongly-typed UserAnswers
export function parseAnswers(raw) {
    const get = (key, fallback) => {
        const val = raw[key];
        return (val !== undefined && val !== null) ? val : fallback;
    };
    return {
        vibe: {
            appType: get("vibe.appType", "saas"),
            targetEmotion: get("vibe.emotion", "minimal"),
            brandExists: get("vibe.brandExists", "from-scratch") !== "from-scratch",
            brandDescription: get("vibe.brandDescription", undefined),
            designSystem: get("vibe.designSystem", undefined),
        },
        components: {
            navPattern: get("components.navPattern", "topbar-standard"),
            coreComponents: get("components.coreComponents", ["hero", "nav", "card-grid", "footer"]),
            responsiveApproach: "mobile-first",
            pageType: get("components.pageType", "landing"),
        },
        motion: {
            motionLevel: get("motion.level", "micro-only"),
            animationLibrary: get("motion.library", "auto"),
            hoverFeel: "fast",
            animationPurpose: "functional",
        },
        complexity: {
            dataApproach: get("complexity.dataApproach", "mocked"),
            realtimeNeeds: get("complexity.states", []).includes("realtime"),
            optimisticUI: get("complexity.states", []).includes("optimistic"),
            authRequired: false,
        },
        industry: {
            industry: get("industry.vertical", "SaaS productivity tool"),
            subIndustry: undefined,
            primaryUserGoal: get("industry.goal", "Understand what the product does and sign up"),
            trustVsMagic: get("antiAi.trustVsMagic", "balanced"),
            audience: get("industry.audience", "consumer"),
            competitors: get("industry.competitors", undefined),
        },
        stack: {
            framework: get("stack.framework", "nextjs"),
            styling: get("stack.styling", "tailwind-v4"),
            tailwindVersion: get("stack.styling", "").toString().includes("v4") ? "v4" : "v3",
            bundler: get("stack.framework", "nextjs").toString() === "nextjs" ? "nextjs" : "vite",
            typescript: get("stack.typescript", "typescript") === "typescript",
        },
        antiAi: {
            allowGlassmorphism: get("antiAi.glassmorphism", "banned") === "justified",
            glassmorphismJustification: undefined,
            heroCenteredOk: get("antiAi.heroCentered", "auto") === "centered",
            placeholderPlan: "structured-placeholder",
            stockIllustrations: false,
            colorPersonality: get("antiAi.colorPersonality", "auto"),
            trustVsMagic: get("antiAi.trustVsMagic", "balanced"),
        },
    };
}
// ── QUESTION FORMATTER ────────────────────────────────────────────────────────
// Returns the questions as a structured prompt for the AI agent
export function formatQuestionsForAgent(useCase) {
    const lines = [
        `# Frontend Craftsmanship — Design Brief`,
        ``,
        `**Building:** ${useCase}`,
        ``,
        `Answer the questions below. Every answer shapes your output. If unsure, use the default — but the more specific you are, the more tailored and unique your output will be.`,
        ``,
        `---`,
        ``,
    ];
    for (const category of QUESTION_CATEGORIES) {
        lines.push(`## ${category.emoji} ${category.title}`);
        lines.push(`*${category.description}*`);
        lines.push(``);
        for (const q of category.questions) {
            lines.push(`**${q.question}**`);
            lines.push(`> *Why this matters: ${q.rationale}*`);
            if (q.hint) {
                lines.push(`> 💡 ${q.hint}`);
            }
            if (q.options) {
                for (const opt of q.options) {
                    const hint = opt.hint ? ` — ${opt.hint}` : "";
                    lines.push(`- \`${opt.value}\` ${opt.label}${hint}`);
                }
            }
            lines.push(`> Default: **${Array.isArray(q.defaultValue) ? q.defaultValue.join(", ") : q.defaultValue}**`);
            lines.push(``);
        }
        lines.push(`---`);
        lines.push(``);
    }
    lines.push(`*Answer format: provide questionId → your answer. Example: \`industry.vertical → "organic farm marketplace"\`. Type "skip" or leave blank to use the default.*`);
    return lines.join("\n");
}
//# sourceMappingURL=questionEngine.js.map