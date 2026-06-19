// ─────────────────────────────────────────────────────────────────────────────
// INDUSTRY INTELLIGENCE — Distilled from ui-ux-pro-max 161 reasoning rules
// Every vertical has its own design contract: what works, what breaks trust,
// what signals quality, and what to absolutely avoid.
// ─────────────────────────────────────────────────────────────────────────────

import type { IndustryRule, Register, DialValue } from "../types.js";

export const INDUSTRY_RULES: Record<string, IndustryRule> = {

  // ── TECH & SAAS ────────────────────────────────────────────────────────────

  saas: {
    stylePriority:    ["Minimalism", "Bento Grid", "Flat Design"],
    colorMood:        "Professional, trust-driven, restrained — no decoration for decoration's sake",
    typographyMood:   "Clean geometric sans, tight tracking on headlines, generous body leading",
    keyEffects:       "Subtle hover transitions 150–200ms, smooth data reveals, skeleton loaders matching layout",
    antiPatterns:     ["neon outer glows", "bouncy spring animations on UI elements", "glassmorphism without hierarchy purpose", "purple/blue AI gradient", "three equal feature cards"],
    recommendedFonts: ["Geist", "Satoshi", "Cabinet Grotesk"],
    recommendedPalette: { bg: "#f9fafb", surface: "#ffffff", text: "#111827", accent: "#2563EB", border: "rgba(0,0,0,0.06)" },
    layoutBias:       "Bento asymmetric grid, left-aligned hero, data-dense sections with breathing space",
    motionBias:       "micro-only",
    densityBias:      5 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["slow animations on repeat-use UI", "unclear data hierarchy", "generic stock UI screenshots"],
    qualitySignals:   ["loading skeletons that match actual layout", "empty states that explain next action", "keyboard navigation visible"],
  },

  "micro-saas": {
    stylePriority:    ["Minimalism", "Neubrutalism", "Flat Design"],
    colorMood:        "One strong accent, off-white or near-black base, editorial confidence",
    typographyMood:   "Expressive display + precise UI body, strong contrast between the two",
    keyEffects:       "Bold hover states, clip-path reveals, stagger on feature lists",
    antiPatterns:     ["generic SaaS template look", "purple gradient header", "Inter everywhere", "identical card rows"],
    recommendedFonts: ["Cabinet Grotesk", "Geist", "Outfit"],
    recommendedPalette: { bg: "#fafafa", surface: "#ffffff", text: "#0f0f0f", accent: "#ff4000", border: "#e5e5e5" },
    layoutBias:       "Asymmetric, bold typography-first, bento on features",
    motionBias:       "scroll-triggered",
    densityBias:      4 as DialValue,
    register:         "brand" as Register,
    trustBreakers:    ["looks like every other AI tool", "generic hero copy", "no personality"],
    qualitySignals:   ["strong brand voice in UI copy", "distinctive color that isn't purple", "memorable hero layout"],
  },

  "developer-tool": {
    stylePriority:    ["Dark Mode", "Minimalism", "Swiss Modernism"],
    colorMood:        "Dark terminal aesthetics or stark light, monospace accents, code-native feel",
    typographyMood:   "Mono for code/data, clean sans for UI, hierarchy through weight not size",
    keyEffects:       "Syntax highlighting, terminal-style reveal animations, precise micro-interactions",
    antiPatterns:     ["consumer-friendly rounded everything", "pastel palettes", "decorative illustrations", "emojis as icons"],
    recommendedFonts: ["Geist Mono + Geist", "JetBrains Mono + Satoshi", "IBM Plex Mono + IBM Plex Sans"],
    recommendedPalette: { bg: "#0d0d0d", surface: "#1a1a1a", text: "#e4e4e7", accent: "#22d3ee", border: "rgba(255,255,255,0.08)" },
    layoutBias:       "Documentation-style, code-block prominent, left-aligned everything",
    motionBias:       "micro-only",
    densityBias:      6 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["non-monospace code blocks", "animations on keyboard-triggered actions", "cluttered sidebar"],
    qualitySignals:   ["copy button on every code block", "keyboard shortcut hints", "CLI-style feedback messages"],
  },

  "ai-platform": {
    stylePriority:    ["AI-Native UI", "Dark Mode", "Minimalism"],
    colorMood:        "NOT purple/blue AI gradient — use unexpected accent: amber, teal, electric green, or deep red",
    typographyMood:   "Precise, clean, communicates intelligence not hype",
    keyEffects:       "Typewriter text reveals, streaming token animation, subtle pulse on active state",
    antiPatterns:     ["purple/blue gradient everywhere", "generic robot icon", "sparkle emojis", "\"AI-powered\" in every heading", "glassmorphism orbs"],
    recommendedFonts: ["Geist", "Satoshi", "IBM Plex Sans"],
    recommendedPalette: { bg: "#09090b", surface: "#18181b", text: "#fafafa", accent: "#f59e0b", border: "rgba(255,255,255,0.06)" },
    layoutBias:       "Chat-first or canvas-first, minimal chrome, maximum content area",
    motionBias:       "micro-only",
    densityBias:      4 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["AI gradient that looks like every other AI product", "vague copy like 'supercharge your workflow'", "slow streaming simulation"],
    qualitySignals:   ["streaming text done right", "clear model/status indicators", "keyboard-first interaction"],
  },

  "cybersecurity": {
    stylePriority:    ["HUD / Sci-Fi FUI", "Dark Mode", "Industrial Brutalism"],
    colorMood:        "Black/navy base, red alert accents, white phosphor text — clinical precision",
    typographyMood:   "Monospace data, clean sans for UI labels, uppercase status indicators",
    keyEffects:       "Radar-style reveals, data stream animations, alert pulse on critical",
    antiPatterns:     ["consumer-friendly rounded corners", "pastel colors", "friendly illustrations", "bouncy animations"],
    recommendedFonts: ["JetBrains Mono + IBM Plex Sans", "Space Mono + Geist"],
    recommendedPalette: { bg: "#060606", surface: "#111111", text: "#e2e8f0", accent: "#ef4444", border: "rgba(255,255,255,0.1)" },
    layoutBias:       "Dashboard-dense, data-first, threat timeline, alert hierarchy",
    motionBias:       "micro-only",
    densityBias:      8 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["slow dashboard load", "unclear severity hierarchy", "decorative animations on threat data"],
    qualitySignals:   ["instant data updates", "clear severity coloring", "keyboard shortcuts for analysts"],
  },

  // ── FINANCE ────────────────────────────────────────────────────────────────

  fintech: {
    stylePriority:    ["Dark Mode", "Minimalism", "Glassmorphism controlled"],
    colorMood:        "Trust, precision, dark — deep navy or OLED black with one controlled accent (NOT AI purple)",
    typographyMood:   "Sharp, precise, tabular numbers, clean hierarchy — financial data must be scannable",
    keyEffects:       "Number counter animations on load, subtle card hover lift, 150ms precise transitions",
    antiPatterns:     ["AI purple/blue gradient", "playful bounce animations", "excessive motion on financial data", "rounded-full on every element", "generic chart colors"],
    recommendedFonts: ["Geist + Geist Mono", "IBM Plex Sans + IBM Plex Mono"],
    recommendedPalette: { bg: "#0a0a0f", surface: "#12121a", text: "#f8fafc", accent: "#3b82f6", border: "rgba(255,255,255,0.07)" },
    layoutBias:       "Data-dense dashboard, clear metric hierarchy, left sidebar nav",
    motionBias:       "micro-only",
    densityBias:      7 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["animations that delay data visibility", "unclear positive/negative coloring", "generic pie charts"],
    qualitySignals:   ["tabular number alignment", "real-time data indicators", "clear positive/negative states"],
  },

  banking: {
    stylePriority:    ["Accessible & Ethical", "Minimalism", "Soft UI Evolution"],
    colorMood:        "Institutional trust: navy, forest green, or deep grey — conservative but not boring",
    typographyMood:   "Readable, accessible, no creative display fonts — legibility over aesthetics",
    keyEffects:       "Smooth form validation, progress indicators on multi-step, clean table sorting",
    antiPatterns:     ["startup aesthetic", "dark mode by default", "bold animation", "unusual color palette", "gamification elements"],
    recommendedFonts: ["Inter (exception: banking legitimately needs neutral)", "IBM Plex Sans"],
    recommendedPalette: { bg: "#ffffff", surface: "#f8fafc", text: "#1e293b", accent: "#1d4ed8", border: "#e2e8f0" },
    layoutBias:       "Clear information hierarchy, accessibility-first, mobile-first for retail",
    motionBias:       "micro-only",
    densityBias:      5 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["flashy animations", "unconventional layout", "anything that feels 'startup'"],
    qualitySignals:   ["clear error messages on forms", "progress save on multi-step", "WCAG AA minimum everywhere"],
  },

  // ── HEALTHCARE ────────────────────────────────────────────────────────────

  healthcare: {
    stylePriority:    ["Accessible & Ethical", "Soft UI Evolution", "Minimalism"],
    colorMood:        "Calm, clinical trust — NOT hospital green. Try: teal, sage, warm white. Max 80% saturation.",
    typographyMood:   "Ultra-readable, generous leading, no creative display — patients may be anxious",
    keyEffects:       "Gentle fade-ins, no jarring transitions, form progress is clear",
    antiPatterns:     ["dark mode default (patient anxiety)", "red accents (implies danger)", "complex animations", "dense information overload", "playful tone"],
    recommendedFonts: ["Geist", "Inter (accessible exception)", "IBM Plex Sans"],
    recommendedPalette: { bg: "#f0fdfa", surface: "#ffffff", text: "#134e4a", accent: "#0d9488", border: "#ccfbf1" },
    layoutBias:       "Simple, guided, one-task-per-screen where possible",
    motionBias:       "micro-only",
    densityBias:      3 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["red color (implies emergency)", "dense form layouts", "unclear next step", "medical jargon in UI"],
    qualitySignals:   ["clear progress indicators", "plain language error messages", "large touch targets"],
  },

  "mental-health": {
    stylePriority:    ["Organic Biophilic", "Soft UI Evolution", "Neumorphism"],
    colorMood:        "Warm, calm, safe — sage, lavender, warm cream. Nothing harsh.",
    typographyMood:   "Warm humanist sans, generous spacing, conversational tone",
    keyEffects:       "Breathing animations (subtle), gentle reveals, no sudden transitions",
    antiPatterns:     ["dark mode", "high contrast harsh colors", "gamification", "streaks that create pressure", "red/orange alerts"],
    recommendedFonts: ["Outfit", "Plus Jakarta Sans", "Nunito"],
    recommendedPalette: { bg: "#fdf8f0", surface: "#ffffff", text: "#2d3748", accent: "#7c6f9f", border: "#e8e0f0" },
    layoutBias:       "Calm, spacious, never rushed — one decision at a time",
    motionBias:       "micro-only",
    densityBias:      2 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["pressure mechanics", "harsh notifications", "anything that could trigger anxiety"],
    qualitySignals:   ["content warnings", "exit options always visible", "calm copy tone"],
  },

  // ── E-COMMERCE ────────────────────────────────────────────────────────────

  ecommerce: {
    stylePriority:    ["Flat Design", "Minimalism", "Hero-Centric"],
    colorMood:        "Brand-driven — DO NOT default to beige+brass+espresso for premium. Rotate to unexpected palettes.",
    typographyMood:   "Display for product names, clean sans for UI, readable price hierarchy",
    keyEffects:       "Image hover zoom, add-to-cart micro-feedback, skeleton on image load, quick-view reveal",
    antiPatterns:     ["beige+brass+espresso for 'premium'", "3D product mockups everywhere", "infinite scroll hiding checkout", "pop-ups on landing"],
    recommendedFonts: ["Cabinet Grotesk + Satoshi", "Outfit + Geist", "Plus Jakarta Sans"],
    recommendedPalette: { bg: "#ffffff", surface: "#f9f9f9", text: "#111111", accent: "#000000", border: "#ebebeb" },
    layoutBias:       "Product-first grid, editorial hero, quick-scan pricing",
    motionBias:       "scroll-triggered",
    densityBias:      5 as DialValue,
    register:         "brand" as Register,
    trustBreakers:    ["broken image placeholders", "fake review counts", "cluttered product page", "hidden total price"],
    qualitySignals:   ["fast image loading with skeleton", "size guides inline", "clear shipping info before checkout"],
  },

  "luxury-ecommerce": {
    stylePriority:    ["Exaggerated Minimalism", "Editorial Grid", "Parallax Storytelling"],
    colorMood:        "NOT warm beige+brass — try: cold silver+smoke, deep forest+bone, monochrome+single-saturated-pop",
    typographyMood:   "Large editorial display, controlled spacing, silence used as a design element",
    keyEffects:       "Parallax product photography, slow elegant reveals, magnetic hover on CTAs",
    antiPatterns:     ["warm beige/cream default (the AI default for luxury)", "fast animations (feels cheap)", "cluttered product grid", "generic serif+brass combo"],
    recommendedFonts: ["PP Editorial New (if justified) + Satoshi", "Cabinet Grotesk Display", "Migra Sans"],
    recommendedPalette: { bg: "#f5f5f5", surface: "#ffffff", text: "#0a0a0a", accent: "#0a0a0a", border: "#d4d4d4" },
    layoutBias:       "Generous whitespace, full-bleed product imagery, asymmetric editorial",
    motionBias:       "scroll-triggered",
    densityBias:      2 as DialValue,
    register:         "brand" as Register,
    trustBreakers:    ["warm beige that looks like every other luxury brand", "fast cheap animations", "generic serif everywhere"],
    qualitySignals:   ["editorial photography with real model", "material close-ups", "silence and restraint in layout"],
  },

  "agricultural-ecommerce": {
    stylePriority:    ["Organic Biophilic", "Nature Distilled", "Flat Design"],
    colorMood:        "Earthy but NOT warm-paper-brown generic — try: deep forest green + off-white, clay + chalk, slate + moss",
    typographyMood:   "Grounded, honest, readable — no decorative serifs. Clean sans with character.",
    keyEffects:       "Seasonal imagery parallax, product freshness indicators, farm-to-table journey scrolling",
    antiPatterns:     ["generic green + brown 'nature' palette", "stock photo of hands holding wheat", "warm beige+tan as 'earthy'", "roundel logos with leaf"],
    recommendedFonts: ["Satoshi", "Cabinet Grotesk", "Outfit"],
    recommendedPalette: { bg: "#f2f4f0", surface: "#ffffff", text: "#1c2b1a", accent: "#2d6a2d", border: "#d4ddd2" },
    layoutBias:       "Product-forward, seasonal hero, transparent supply chain sections",
    motionBias:       "scroll-triggered",
    densityBias:      4 as DialValue,
    register:         "brand" as Register,
    trustBreakers:    ["generic nature stock imagery", "misleading 'organic' green without substance", "hidden pricing or delivery info"],
    qualitySignals:   ["farm origin story", "harvest date/freshness info", "transparent supply chain"],
  },

  // ── SERVICES ──────────────────────────────────────────────────────────────

  "beauty-spa": {
    stylePriority:    ["Soft UI Evolution", "Neumorphism", "Organic Biophilic"],
    colorMood:        "Calm, luxurious, premium — soft pinks, sage, warm ivory (justified here), gold accents",
    typographyMood:   "Elegant but readable, consider restrained serif only if brand is genuine luxury",
    keyEffects:       "Gentle hover states, smooth transitions 200–300ms, soft fade-in on imagery",
    antiPatterns:     ["harsh animations", "dark mode default", "techie fonts", "AI purple", "aggressive CTAs"],
    recommendedFonts: ["Cormorant Garamond (justified: luxury beauty)", "Montserrat", "Plus Jakarta Sans"],
    recommendedPalette: { bg: "#fff5f5", surface: "#ffffff", text: "#2d3436", accent: "#e8b4b8", border: "#f5e6e8" },
    layoutBias:       "Hero-centric with editorial photography, service cards elegant not crammed",
    motionBias:       "micro-only",
    densityBias:      3 as DialValue,
    register:         "brand" as Register,
    trustBreakers:    ["harsh animations", "stock photo close-ups of just skin", "aggressive 'book now' everywhere"],
    qualitySignals:   ["atmospheric photography", "team credentials visible", "online booking friction-free"],
  },

  restaurant: {
    stylePriority:    ["Editorial Grid", "Hero-Centric", "Dark Mode"],
    colorMood:        "Food-forward — warm but NOT generic brown/orange. Try: deep plum + gold, forest + cream, dark + amber.",
    typographyMood:   "Bold display for menu items, warm readable body for descriptions",
    keyEffects:       "Food photography parallax, menu item hover reveals, reservation form smooth",
    antiPatterns:     ["generic brown/orange food template", "auto-playing video hero", "PDF menu link", "hidden hours/address"],
    recommendedFonts: ["Cabinet Grotesk + Satoshi", "Clash Display + Outfit"],
    recommendedPalette: { bg: "#0f0b08", surface: "#1a1410", text: "#f5f0e8", accent: "#d4a843", border: "rgba(255,255,255,0.1)" },
    layoutBias:       "Full-bleed food photography, menu as hero content, reservation prominent",
    motionBias:       "scroll-triggered",
    densityBias:      4 as DialValue,
    register:         "brand" as Register,
    trustBreakers:    ["PDF menu", "hours buried in footer", "no online reservation"],
    qualitySignals:   ["real food photography (not stock)", "menu with prices inline", "Google Maps embedded"],
  },

  // ── CREATIVE ──────────────────────────────────────────────────────────────

  portfolio: {
    stylePriority:    ["Exaggerated Minimalism", "Editorial Grid", "Motion-Driven"],
    colorMood:        "Personal brand — strong, distinctive, memorable. NOT safe default palette.",
    typographyMood:   "One strong display choice that IS the portfolio, not just what holds it",
    keyEffects:       "Work hover reveals, cursor interactions, smooth page transitions",
    antiPatterns:     ["generic portfolio template feel", "3 equal project cards", "Inter everywhere", "generic dark gradient", "fake loading screens"],
    recommendedFonts: ["Cabinet Grotesk Display", "Clash Display", "PP Editorial New (if justified)"],
    recommendedPalette: { bg: "#fafafa", surface: "#ffffff", text: "#0a0a0a", accent: "#0a0a0a", border: "#e5e5e5" },
    layoutBias:       "Work IS the hero, asymmetric case study layout, motion reveals quality",
    motionBias:       "full-dramatic",
    densityBias:      3 as DialValue,
    register:         "brand" as Register,
    trustBreakers:    ["stock project thumbnails", "PDF resume link only", "no contact info"],
    qualitySignals:   ["case study depth", "process shown not just final", "personality in copy"],
  },

  "creative-agency": {
    stylePriority:    ["Neubrutalism", "Vibrant & Block-based", "Motion-Driven"],
    colorMood:        "Bold, unexpected, confident — agency work sells the agency. No safe choices.",
    typographyMood:   "Statement display, editorial, confident — speaks before the work loads",
    keyEffects:       "Marquee client logos, work hover 3D tilt, page transitions that feel like a statement",
    antiPatterns:     ["safe corporate design", "generic 'we help brands' hero", "3-service-card layout", "dark gradient mesh background"],
    recommendedFonts: ["Clash Display + Cabinet Grotesk", "Monument Extended + Satoshi"],
    recommendedPalette: { bg: "#0d0d0d", surface: "#1a1a1a", text: "#f0f0f0", accent: "#ff3c00", border: "rgba(255,255,255,0.08)" },
    layoutBias:       "Work-first, bold hero, editorial case studies, client logos as social proof",
    motionBias:       "full-dramatic",
    densityBias:      4 as DialValue,
    register:         "brand" as Register,
    trustBreakers:    ["same layout as every other agency", "stock diversity photos", "vague service descriptions"],
    qualitySignals:   ["work quality visible immediately", "case study results specific", "personality unmistakable"],
  },

  // ── LIFESTYLE & CONSUMER ──────────────────────────────────────────────────

  "fitness-health": {
    stylePriority:    ["Vibrant & Block-based", "Dark Mode", "Kinetic Typography"],
    colorMood:        "Energy — NOT generic orange/red. Try: electric blue + white, deep black + neon-lime, charcoal + electric coral.",
    typographyMood:   "Bold, compressed, strong — communicates physical performance",
    keyEffects:       "Progress animations, workout timer micro-interactions, achievement celebrations (but not excessive)",
    antiPatterns:     ["generic orange/red fitness palette", "stock photo of person running on beach", "excessive gamification"],
    recommendedFonts: ["Cabinet Grotesk Display", "Clash Display", "Archivo Black"],
    recommendedPalette: { bg: "#09090b", surface: "#18181b", text: "#fafafa", accent: "#84cc16", border: "rgba(255,255,255,0.06)" },
    layoutBias:       "Progress-forward, workout content central, stats prominent",
    motionBias:       "scroll-triggered",
    densityBias:      5 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["generic orange that looks like every fitness brand", "misleading before/after imagery"],
    qualitySignals:   ["real progress tracking UI", "workout content immediately accessible", "strong achievement moments"],
  },

  "food-delivery": {
    stylePriority:    ["Flat Design", "Vibrant & Block-based", "Micro-interactions"],
    colorMood:        "Appetite-stimulating but NOT red+yellow fast food default. Try: warm coral + off-white, deep orange + cream.",
    typographyMood:   "Clear, fast-reading, price hierarchy crystal clear",
    keyEffects:       "Live order tracking animation, cart micro-interactions, delivery ETA prominent",
    antiPatterns:     ["red+yellow fast food palette", "small food thumbnails", "hidden delivery fee until checkout", "complex navigation"],
    recommendedFonts: ["Satoshi", "Plus Jakarta Sans", "Outfit"],
    recommendedPalette: { bg: "#fffbf5", surface: "#ffffff", text: "#1a1a1a", accent: "#f97316", border: "#f3e8d0" },
    layoutBias:       "Search-first, cuisine browsing clear, cart always visible",
    motionBias:       "micro-only",
    densityBias:      6 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["hidden fees", "slow search", "broken food photos", "confusing delivery ETA"],
    qualitySignals:   ["real-time order tracking", "clear delivery fee upfront", "fast search with filters"],
  },

  // ── GAMING ────────────────────────────────────────────────────────────────

  gaming: {
    stylePriority:    ["Cyberpunk UI", "Dark Mode", "3D & Hyperrealism"],
    colorMood:        "Game's world palette — NOT generic neon purple. Extract from game's actual aesthetic.",
    typographyMood:   "On-brand with game world, high contrast, legible at speed",
    keyEffects:       "Particle effects on hover, dramatic reveals, reward animations",
    antiPatterns:     ["generic neon purple gaming aesthetic", "overloaded UI", "animation that hurts eyes", "accessibility ignored"],
    recommendedFonts: ["Rajdhani", "Oxanium", "Barlow Condensed", "Archivo Black"],
    recommendedPalette: { bg: "#0a0a12", surface: "#12121e", text: "#e8e8f8", accent: "#7c3aed", border: "rgba(124,58,237,0.2)" },
    layoutBias:       "Immersive, HUD-inspired, game world integration",
    motionBias:       "full-dramatic",
    densityBias:      5 as DialValue,
    register:         "brand" as Register,
    trustBreakers:    ["UI that breaks immersion", "generic gaming purple not matching game world"],
    qualitySignals:   ["game world bleeds into UI", "smooth 60fps animations", "accessible despite aesthetic"],
  },

  // ── PRODUCTIVITY ──────────────────────────────────────────────────────────

  productivity: {
    stylePriority:    ["Minimalism", "Bento Grid", "Soft UI Evolution"],
    colorMood:        "Focus-enabling — neutral base, ONE accent for action, everything else recedes",
    typographyMood:   "Clean, neutral, the UI gets out of the way of the content",
    keyEffects:       "Drag handle visible on hover, command palette smooth, task completion satisfying micro-feedback",
    antiPatterns:     ["decorative animations that interrupt focus", "colorful category system that's hard to scan", "onboarding that can't be skipped", "forced gamification"],
    recommendedFonts: ["Geist", "Satoshi", "Inter (genuine exception: productivity needs neutrality)"],
    recommendedPalette: { bg: "#ffffff", surface: "#f7f7f7", text: "#191919", accent: "#2383e2", border: "#e3e3e3" },
    layoutBias:       "Content-first, sidebar for navigation, keyboard shortcuts prominent",
    motionBias:       "micro-only",
    densityBias:      6 as DialValue,
    register:         "product" as Register,
    trustBreakers:    ["animations that slow keyboard users", "cluttered toolbar", "forced onboarding every session"],
    qualitySignals:   ["command palette", "keyboard shortcut hints", "drag-and-drop feels physical"],
  },

};

// ── Industry Keyword Matcher ──────────────────────────────────────────────────
// Given a free-text industry description, returns the closest matching rule key

const INDUSTRY_KEYWORDS: Record<string, string[]> = {
  "saas":                   ["saas", "software as a service", "subscription software", "b2b software", "platform"],
  "micro-saas":             ["micro saas", "indie saas", "solo saas", "small saas", "niche saas"],
  "developer-tool":         ["developer tool", "dev tool", "cli", "sdk", "api", "code editor", "ide", "devtools"],
  "ai-platform":            ["ai", "artificial intelligence", "machine learning", "llm", "chatbot", "copilot", "ai platform", "ai tool"],
  "cybersecurity":          ["cybersecurity", "security", "threat", "soc", "siem", "firewall", "penetration", "infosec"],
  "fintech":                ["fintech", "finance", "financial", "crypto", "trading", "investment", "payments", "neobank"],
  "banking":                ["banking", "bank", "insurance", "mortgage", "loan", "credit"],
  "healthcare":             ["healthcare", "medical", "clinic", "hospital", "doctor", "patient", "health app", "telemedicine"],
  "mental-health":          ["mental health", "therapy", "meditation", "mindfulness", "wellness app", "anxiety", "mood"],
  "ecommerce":              ["ecommerce", "e-commerce", "online store", "shop", "retail"],
  "luxury-ecommerce":       ["luxury ecommerce", "luxury shop", "premium brand", "high-end store", "prestige", "couture", "designer brand"],
  "agricultural-ecommerce": ["agriculture", "agricultural", "farm", "farming", "organic produce", "organic food", "fresh produce", "agri", "harvest", "crop", "organic marketplace", "farm marketplace", "farm shop", "farm store"],
  "beauty-spa":             ["beauty", "spa", "salon", "skincare", "cosmetics", "wellness center", "aesthetics"],
  "restaurant":             ["restaurant", "food", "dining", "cafe", "bistro", "menu", "reservation"],
  "portfolio":              ["portfolio", "personal site", "designer portfolio", "developer portfolio", "case studies"],
  "creative-agency":        ["agency", "creative agency", "design studio", "branding agency", "digital agency"],
  "fitness-health":         ["fitness", "gym", "workout", "training", "sports", "exercise", "athletic"],
  "food-delivery":          ["food delivery", "delivery app", "order food", "takeout", "takeaway", "uber eats style"],
  "gaming":                 ["gaming", "game", "esports", "video game", "game studio", "gaming platform"],
  "productivity":           ["productivity", "task manager", "project management", "todo", "notes app", "work tool"],
};

export function matchIndustry(input: string): string {
  const lower = input.toLowerCase();

  // Exact key match first
  if (INDUSTRY_RULES[lower]) return lower;

  // Keyword scoring — longer keyword = more specific match = higher score
  // Also: more specific (hyphenated) industry keys get a specificity bonus
  let bestMatch = "saas";
  let bestScore = 0;

  for (const [industry, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
    let score = 0;

    // Specificity bonus: industries with sub-categories (hyphenated) beat generic ones
    const specificityBonus = (industry.split("-").length - 1) * 5;

    for (const keyword of keywords) {
      if (lower.includes(keyword)) {
        // Longer keyword = more specific match = higher score
        score += keyword.length + specificityBonus;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = industry;
    }
  }

  return bestMatch;
}

export function getIndustryRule(industry: string): IndustryRule {
  const key = matchIndustry(industry);
  return INDUSTRY_RULES[key] ?? INDUSTRY_RULES["saas"]!;
}
