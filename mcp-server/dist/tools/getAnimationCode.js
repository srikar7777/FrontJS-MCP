import { z } from "zod";
import { generateGSAPScrollReveal, generateGSAPStaggerEntrance, generateGSAPTextSplit, generateGSAPScrollTriggerScrub, generateGSAPHorizontalScroll, generateFramerMotionSpring, generateAccessibleAnimation, EASING, DURATION, STAGGER, UI_HARD_CAP_MS, } from "../intelligence/animationEngine.js";
export function registerGetAnimationCode(server) {
    server.tool("get_animation_code", "Generates animation code with Emil Kowalski discipline + GSAP best practices baked in. Correct easing, correct duration, correct cleanup, prefers-reduced-motion handled.", {
        animation_type: z.enum([
            "scroll-reveal",
            "stagger-entrance",
            "spring-hover",
            "text-split",
            "scrub-timeline",
            "horizontal-scroll",
            "draw-svg",
            "page-transition",
            "magnetic-button",
        ]).describe("Type of animation to generate"),
        selector: z.string()
            .describe("CSS selector or element description (e.g. '.hero-cards', '.section-heading')"),
        framework: z.enum(["vanilla", "react", "vue", "svelte"])
            .optional()
            .default("react")
            .describe("Target framework for cleanup patterns"),
        library: z.enum(["gsap", "motion", "css"])
            .optional()
            .default("gsap")
            .describe("Animation library to use"),
        stagger_ms: z.number().min(10).max(200).optional()
            .describe("Stagger delay between items in ms (30-80 recommended)"),
        split_type: z.enum(["chars", "words", "lines"]).optional()
            .describe("For text-split: how to split the text"),
        scrub: z.boolean().optional()
            .describe("For scroll-reveal: tie animation progress directly to scroll"),
    }, async ({ animation_type, selector, framework, library, stagger_ms, split_type, scrub }) => {
        const stagger = stagger_ms ?? STAGGER.RECOMMENDED_MS;
        const fw = (framework ?? "react");
        let code = "";
        let notes = "";
        switch (animation_type) {
            case "scroll-reveal": {
                code = generateGSAPScrollReveal(selector, stagger, fw);
                code = generateAccessibleAnimation(selector, code);
                notes = [
                    `Easing: ${EASING.OUT_STRONG} (strong ease-out — starts fast, feels responsive)`,
                    `Duration: 600ms (marketing reveal — above 300ms UI cap is intentional)`,
                    `Stagger: ${stagger}ms between items`,
                    `once: true — animates once on enter, no repeat`,
                    `Cleanup: ${fw === "react" ? "useGSAP hook handles cleanup automatically" : "gsap.context() cleanup included"}`,
                ].join("\n");
                break;
            }
            case "stagger-entrance": {
                code = generateGSAPStaggerEntrance(selector, "up", stagger);
                code = generateAccessibleAnimation(selector, code);
                notes = [
                    `Direction: up (y: 40 → 0) with opacity 0 → 1`,
                    `Easing: ${EASING.OUT_STRONG}`,
                    `Stagger: ${stagger}ms`,
                    `Note: Never start from scale(0) or y: 100 — too dramatic for UI`,
                ].join("\n");
                break;
            }
            case "spring-hover": {
                code = generateFramerMotionSpring(selector, "default");
                notes = [
                    `Spring: { type: "spring", duration: 0.5, bounce: 0.2 } — Apple approach`,
                    `whileTap scale(0.97) — tactile press feedback`,
                    `IMPORTANT: For hardware acceleration under load, use transform string not x/y shorthand`,
                ].join("\n");
                break;
            }
            case "text-split": {
                const sType = (split_type ?? "words");
                code = generateGSAPTextSplit(selector, sType, fw === "react" ? "react" : "vanilla");
                notes = [
                    `SplitText is free since Webflow's GSAP acquisition — no license needed`,
                    `autoSplit: true — re-splits on resize (prevents broken line-breaks)`,
                    `onSplit callback — animations target freshly split elements`,
                    `Split type: ${sType} (chars → highest impact, lines → most readable)`,
                ].join("\n");
                break;
            }
            case "scrub-timeline": {
                code = generateGSAPScrollTriggerScrub(selector, selector, scrub ? 1 : 0);
                notes = [
                    `scrub: 1 — 1 second lag behind scroll position (smooth feel)`,
                    `pin: true — element is pinned while animation plays`,
                    `Timeline approach — multiple tweens sequence through scroll`,
                ].join("\n");
                break;
            }
            case "horizontal-scroll": {
                code = generateGSAPHorizontalScroll(`${selector}-wrapper`, selector);
                notes = [
                    `CRITICAL: ease must be "none" — any other ease breaks scroll-to-position mapping`,
                    `Pinning the parent, not the wrapper — prevents animating the pinned element`,
                    `Use containerAnimation on nested ScrollTriggers to track horizontal position`,
                ].join("\n");
                break;
            }
            case "magnetic-button": {
                code = `import { useRef, useCallback } from "react";
import { useMotionValue, useTransform, motion } from "motion/react";

// Magnetic button — pulls toward cursor
// Uses useMotionValue (NOT useState — setState causes rerender on every mousemove)
function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    // Pull strength: 0.3 = subtle, 0.5 = strong
    x.set((e.clientX - centerX) * 0.3);
    y.set((e.clientY - centerY) * 0.3);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  // Spring interpolation — feels natural, has momentum
  const springX = useTransform(x, v => v, { damping: 15, stiffness: 150, mass: 0.1 });
  const springY = useTransform(y, v => v, { damping: 15, stiffness: 150, mass: 0.1 });

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", duration: 0.3, bounce: 0.1 }}
    >
      {children}
    </motion.button>
  );
}`;
                notes = [
                    `Uses useMotionValue not useState — no React re-renders on mousemove`,
                    `Spring interpolation creates natural momentum`,
                    `Pull strength 0.3 — subtle. Increase to 0.5 for stronger effect.`,
                    `Only use for elements seen rarely (CTA buttons) — not for nav items`,
                ].join("\n");
                break;
            }
            default:
                code = `// Animation type "${animation_type}" — custom implementation needed`;
                notes = "Custom animation pattern — refer to GSAP docs or Emil Kowalski's animationEngine.ts";
        }
        const output = [
            `# Animation: ${animation_type}`,
            `**Selector:** \`${selector}\``,
            `**Library:** ${library ?? "gsap"}`,
            `**Framework:** ${framework ?? "react"}`,
            ``,
            `## Notes`,
            notes,
            ``,
            `## Easing Reference`,
            `- Enter/Exit: \`${EASING.OUT_STRONG}\``,
            `- On-screen move: \`${EASING.IN_OUT_STRONG}\``,
            `- Drawer/Sheet: \`${EASING.DRAWER}\``,
            `- Hover color: \`ease\``,
            `- Constant loop: \`linear\``,
            ``,
            `## Duration Reference`,
            `- Button press: ${DURATION.buttonPress.recommended}ms`,
            `- Tooltip: ${DURATION.tooltip.recommended}ms`,
            `- Dropdown: ${DURATION.dropdown.recommended}ms`,
            `- Modal: ${DURATION.modal.recommended}ms`,
            `- UI hard cap: ${UI_HARD_CAP_MS}ms`,
            ``,
            `## Code`,
            `\`\`\`${library === "motion" ? "tsx" : "javascript"}`,
            code,
            `\`\`\``,
        ].join("\n");
        return {
            content: [{ type: "text", text: output }],
        };
    });
}
//# sourceMappingURL=getAnimationCode.js.map