// ─────────────────────────────────────────────────────────────────────────────
// ANIMATION ENGINE — Emil Kowalski + GSAP knowledge distilled
// Every animation decision runs through this engine.
// Nothing animates without a reason. Nothing animates wrong.
// ─────────────────────────────────────────────────────────────────────────────

import type { DialValue } from "../types.js";

// ── EASING CURVES ─────────────────────────────────────────────────────────────
// Sourced from Emil Kowalski's design engineering philosophy.
// These are the correct curves. Built-in CSS easings are too weak.

export const EASING = {
  /** Strong ease-out — for entering/exiting elements. Starts fast, feels responsive. */
  OUT_STRONG:  "cubic-bezier(0.23, 1, 0.32, 1)",
  /** Strong ease-in-out — for elements moving on screen */
  IN_OUT_STRONG: "cubic-bezier(0.77, 0, 0.175, 1)",
  /** iOS-like drawer — for sheets and drawers */
  DRAWER:      "cubic-bezier(0.32, 0.72, 0, 1)",
  /** Clean ease — for hover/color changes */
  CLEAN:       "ease",
  /** Linear — for constant motion like marquees, progress bars */
  LINEAR:      "linear",
} as const;

// ── DURATION TABLE ────────────────────────────────────────────────────────────
// Sourced from Emil Kowalski's frequency + purpose framework.
// UI animations MUST stay under 300ms.

export const DURATION = {
  buttonPress:  { min: 100, max: 160, recommended: 120 },
  tooltip:      { min: 125, max: 200, recommended: 150 },
  dropdown:     { min: 150, max: 250, recommended: 200 },
  modal:        { min: 200, max: 500, recommended: 300 },
  drawer:       { min: 300, max: 500, recommended: 400 },
  toast:        { min: 300, max: 500, recommended: 400 },
  pageTransition: { min: 300, max: 600, recommended: 400 },
  marketing:    { min: 400, max: 800, recommended: 600 },
} as const;

/** Hard cap for anything that repeats in normal UI */
export const UI_HARD_CAP_MS = 300;

// ── STAGGER RULES ─────────────────────────────────────────────────────────────

export const STAGGER = {
  /** Minimum stagger between list items — shorter feels laggy, longer feels slow */
  MIN_MS: 30,
  MAX_MS: 80,
  RECOMMENDED_MS: 50,
} as const;

// ── SPRING CONFIGURATION ──────────────────────────────────────────────────────
// Apple's approach: easier to reason about, natural feel

export const SPRING = {
  /** Default — premium, weighty feel */
  default:   { type: "spring" as const, duration: 0.5, bounce: 0.2 },
  /** Snappy — for quick UI feedback */
  snappy:    { type: "spring" as const, duration: 0.3, bounce: 0.1 },
  /** Playful — for intentionally fun interactions (drag, dismiss) */
  playful:   { type: "spring" as const, duration: 0.6, bounce: 0.4 },
  /** Subtle — for microinteractions, barely noticeable */
  subtle:    { type: "spring" as const, duration: 0.4, bounce: 0.05 },
} as const;

// ── ANIMATION DECISION GATE ───────────────────────────────────────────────────
// Before generating any animation, run through this decision framework.
// Based on Emil Kowalski's frequency → purpose → easing → duration order.

export type AnimationFrequency =
  | "constant"          // always visible/active
  | "high"              // 100+ times/day (keyboard shortcuts, command palette)
  | "moderate"          // tens of times/day (hover, list nav)
  | "occasional"        // modals, drawers, toasts
  | "rare";             // onboarding, celebrations, first-time flows

export type AnimationPurpose =
  | "spatial-consistency"   // toast enters/exits same direction
  | "state-indication"      // morphing button shows state change
  | "explanation"           // marketing animation explains a feature
  | "feedback"              // button scales on press
  | "prevent-jarring"       // appearance without transition feels broken
  | "delight"               // rare moments of joy
  | "decoration";           // just looks cool (BANNED on frequent elements)

export interface AnimationDecision {
  shouldAnimate: boolean;
  reason: string;
  easing: string;
  duration: number;
  warning?: string | undefined;
}

export function makeAnimationDecision(
  frequency: AnimationFrequency,
  purpose: AnimationPurpose,
  elementType: keyof typeof DURATION,
): AnimationDecision {

  // Keyboard-triggered actions NEVER animate
  if (frequency === "high") {
    return {
      shouldAnimate: false,
      reason: "High-frequency actions should never animate — makes UI feel slow and disconnected",
      easing: EASING.OUT_STRONG,
      duration: 0,
    };
  }

  // Decoration on frequent elements is banned
  if (purpose === "decoration" && (frequency === "moderate")) {
    return {
      shouldAnimate: false,
      reason: "Decorative animations on frequent-use elements degrade perceived performance",
      easing: EASING.OUT_STRONG,
      duration: 0,
    };
  }

  // Constant motion (marquee, progress) is always linear
  if (frequency === "constant") {
    return {
      shouldAnimate: true,
      reason: "Constant motion uses linear easing — no acceleration/deceleration for infinite loops",
      easing: EASING.LINEAR,
      duration: DURATION[elementType].recommended,
    };
  }

  // Get duration from table
  const durationSpec = DURATION[elementType];
  const duration = durationSpec.recommended;

  // Warn if duration would exceed UI cap for non-marketing use
  const warning: string | undefined = (duration > UI_HARD_CAP_MS && elementType !== "pageTransition" && elementType !== "marketing")
    ? `Duration ${duration}ms exceeds UI cap of ${UI_HARD_CAP_MS}ms — consider reducing`
    : undefined;

  return {
    shouldAnimate: true,
    reason: `${purpose} animation at ${frequency} frequency`,
    easing: getEasingForAction(frequency),
    duration,
    ...(warning !== undefined ? { warning } : {}),
  };
}

function getEasingForAction(frequency: AnimationFrequency): string {
  switch (frequency) {
    case "occasional":
    case "rare":       return EASING.OUT_STRONG;
    case "moderate":   return EASING.OUT_STRONG;
    default:           return EASING.OUT_STRONG;
  }
}

// ── GSAP CODE TEMPLATES ───────────────────────────────────────────────────────
// Every template follows best practices from gsap-skills:
// - registerPlugin called before use
// - cleanup awareness (React pattern included)
// - no ScrollTrigger on child tweens
// - ease: "none" enforced on horizontal scroll
// - useGSAP / gsap.context cleanup for React

export function generateGSAPScrollReveal(
  selector: string,
  staggerMs: number = STAGGER.RECOMMENDED_MS,
  framework: "vanilla" | "react" | "vue" | "svelte" = "vanilla",
): string {
  const staggerSec = staggerMs / 1000;

  const core = `gsap.registerPlugin(ScrollTrigger);

gsap.from("${selector}", {
  y: 40,
  autoAlpha: 0,
  duration: 0.6,
  ease: "${EASING.OUT_STRONG}",
  stagger: ${staggerSec},
  scrollTrigger: {
    trigger: "${selector}",
    start: "top 80%",
    once: true,
  },
});`;

  if (framework === "react") {
    return `import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

// Register once at app level, not inside component
gsap.registerPlugin(useGSAP, ScrollTrigger);

const containerRef = useRef<HTMLDivElement>(null);

useGSAP(() => {
  ${core.replace(/^/gm, "  ").trimStart()}
}, { scope: containerRef }); // scope prevents targeting wrong elements`;
  }

  if (framework === "vue") {
    return `import { onMounted, onUnmounted, ref } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const container = ref<HTMLElement | null>(null);
let ctx: gsap.Context;

onMounted(() => {
  ctx = gsap.context(() => {
    ${core.replace(/^/gm, "    ").trimStart()}
  }, container.value);
});

onUnmounted(() => ctx?.revert());`;
  }

  if (framework === "svelte") {
    return `import { onMount } from "svelte";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let container: HTMLElement;

onMount(() => {
  const ctx = gsap.context(() => {
    ${core.replace(/^/gm, "    ").trimStart()}
  }, container);
  return () => ctx.revert(); // Svelte cleanup
});`;
  }

  return core;
}

export function generateGSAPStaggerEntrance(
  selector: string,
  direction: "up" | "down" | "left" | "right" = "up",
  staggerMs: number = STAGGER.RECOMMENDED_MS,
): string {
  const axisMap = {
    up:    { axis: "y", from: 30, to: 0 },
    down:  { axis: "y", from: -30, to: 0 },
    left:  { axis: "x", from: 30, to: 0 },
    right: { axis: "x", from: -30, to: 0 },
  };
  const { axis, from } = axisMap[direction];

  return `gsap.from("${selector}", {
  ${axis}: ${from},
  autoAlpha: 0,
  duration: 0.5,
  ease: "${EASING.OUT_STRONG}",
  stagger: ${staggerMs / 1000},
  // prefers-reduced-motion — wrap in gsap.matchMedia() in production
});`;
}

export function generateGSAPTextSplit(
  selector: string,
  splitType: "chars" | "words" | "lines" = "words",
  framework: "vanilla" | "react" = "vanilla",
): string {
  const core = `// SplitText is free since Webflow's GSAP acquisition
gsap.registerPlugin(SplitText);

const split = SplitText.create("${selector}", {
  type: "${splitType}",
  autoSplit: true, // re-splits on resize/font-load
  onSplit(self) {
    return gsap.from(self.${splitType}, {
      opacity: 0,
      y: splitType === "lines" ? 20 : 8,
      duration: ${splitType === "lines" ? "0.6" : "0.4"},
      ease: "${EASING.OUT_STRONG}",
      stagger: ${splitType === "chars" ? "0.03" : "0.06"},
    });
  },
});`;

  if (framework === "react") {
    return `// In React: use inside useGSAP hook with scope
useGSAP(() => {
  ${core.replace(/^/gm, "  ").trimStart()}
}, { scope: containerRef });`;
  }

  return core;
}

export function generateGSAPScrollTriggerScrub(
  timelineSelector: string,
  triggerSelector: string,
  scrubValue: number = 1,
): string {
  return `gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "${triggerSelector}",
    start: "top top",
    end: "+=100%",
    scrub: ${scrubValue}, // seconds to catch up — 1 = smooth lag
    pin: true,
  },
});

// Add your tweens to the timeline — they'll scrub with scroll
tl
  .from("${timelineSelector} .headline", { y: 60, autoAlpha: 0, duration: 0.3 })
  .from("${timelineSelector} .subtext", { y: 40, autoAlpha: 0, duration: 0.3 }, "-=0.1")
  .from("${timelineSelector} .cta", { y: 20, autoAlpha: 0, duration: 0.2 }, "-=0.1");`;
}

export function generateGSAPHorizontalScroll(
  wrapperSelector: string,
  panelsSelector: string,
): string {
  return `gsap.registerPlugin(ScrollTrigger);

// IMPORTANT: ease must be "none" for 1:1 scroll-to-position mapping
const panels = gsap.utils.toArray("${panelsSelector}");
const totalWidth = panels.length * window.innerWidth;

const scrollTween = gsap.to("${wrapperSelector}", {
  x: () => -(totalWidth - window.innerWidth),
  ease: "none", // REQUIRED — any other ease breaks scroll mapping
  scrollTrigger: {
    trigger: "${wrapperSelector}",
    pin: true,
    scrub: 1,
    end: () => \`+=\${totalWidth}\`,
    invalidateOnResize: true,
  },
});

// Trigger nested animations based on horizontal position:
// Use containerAnimation: scrollTween on nested ScrollTriggers`;
}

export function generateFramerMotionSpring(
  elementDescription: string,
  springType: keyof typeof SPRING = "default",
): string {
  const config = SPRING[springType];
  return `import { motion } from "motion/react";

// Spring physics for ${elementDescription}
// Duration-based spring (Apple approach) — easier to reason about
<motion.div
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.97 }}
  transition={{
    type: "${config.type}",
    duration: ${config.duration},
    bounce: ${config.bounce},
  }}
>
  {/* content */}
</motion.div>

// For hardware-accelerated animation under CPU load, use full transform string:
// animate={{ transform: "translateX(100px)" }}  ← hardware accelerated
// animate={{ x: 100 }}  ← NOT hardware accelerated (uses rAF on main thread)`;
}

export function generateAccessibleAnimation(
  selector: string,
  animationCode: string,
): string {
  return `// Respecting prefers-reduced-motion (WCAG 2.1 AA)
const mm = gsap.matchMedia();

mm.add(
  {
    reducedMotion: "(prefers-reduced-motion: reduce)",
    fullMotion: "(prefers-reduced-motion: no-preference)",
  },
  (context) => {
    const { reducedMotion } = context.conditions;

    if (!reducedMotion) {
      // Full animation for users who prefer motion
      ${animationCode.replace(/^/gm, "      ").trimStart()}
    } else {
      // Reduced: opacity only, no position/transform changes
      gsap.from("${selector}", { autoAlpha: 0, duration: 0.2 });
    }
  }
);`;
}

// ── MOTION SIGNATURE SELECTOR ─────────────────────────────────────────────────
// Given user's motion preferences + industry context, returns the right motion signature.
// This is what creates differentiation — not random, but contextually appropriate.

export type MotionSignature =
  | "micro-precision"     // fast, functional, no drama — productivity, data tools
  | "editorial-scroll"    // scroll-driven reveals, pinned storytelling — brand/portfolio
  | "spring-physics"      // spring-based interactions, feels alive — consumer, lifestyle
  | "cinematic-entrance"  // dramatic page-level animations — agency, creative
  | "data-transition"     // smooth data updates, no layout shift — fintech, dashboards
  | "calm-fade"           // gentle opacity transitions only — healthcare, mental health

export function selectMotionSignature(
  motionLevel: string,
  industry: string,
  motionDial: DialValue,
): MotionSignature {

  // Healthcare and mental health: always calm
  if (["healthcare", "mental-health", "banking"].includes(industry)) {
    return "calm-fade";
  }

  // Data-heavy tools: data-transition
  if (["fintech", "cybersecurity", "developer-tool"].includes(industry)) {
    return "data-transition";
  }

  // User explicitly wants minimal
  if (motionLevel === "micro-only" || motionDial <= 3) {
    return "micro-precision";
  }

  // User wants full drama + high dial
  if (motionLevel === "full-dramatic" || motionDial >= 8) {
    return "cinematic-entrance";
  }

  // Creative/agency/portfolio
  if (["portfolio", "creative-agency", "agency"].includes(industry)) {
    return "editorial-scroll";
  }

  // Consumer lifestyle
  if (["ecommerce", "beauty-spa", "restaurant", "food-delivery", "fitness-health"].includes(industry)) {
    return "spring-physics";
  }

  // Scroll-triggered for marketing/brand
  if (motionLevel === "scroll-triggered" || motionDial >= 5) {
    return "editorial-scroll";
  }

  return "micro-precision";
}

export const MOTION_SIGNATURE_DESCRIPTIONS: Record<MotionSignature, string> = {
  "micro-precision":    "Fast, functional micro-interactions only — 150ms max, no layout animations",
  "editorial-scroll":   "Scroll-driven reveals, stagger entrances, pinned storytelling sections",
  "spring-physics":     "Spring-based hover/tap feedback, feels physical and alive",
  "cinematic-entrance": "Dramatic page-level animations, hero choreography, full timeline sequences",
  "data-transition":    "Smooth data updates, number counters, skeleton → content transitions",
  "calm-fade":          "Gentle opacity transitions only — no position/scale changes",
};
