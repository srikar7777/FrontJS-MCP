import type { DialValue } from "../types.js";
export declare const EASING: {
    /** Strong ease-out — for entering/exiting elements. Starts fast, feels responsive. */
    readonly OUT_STRONG: "cubic-bezier(0.23, 1, 0.32, 1)";
    /** Strong ease-in-out — for elements moving on screen */
    readonly IN_OUT_STRONG: "cubic-bezier(0.77, 0, 0.175, 1)";
    /** iOS-like drawer — for sheets and drawers */
    readonly DRAWER: "cubic-bezier(0.32, 0.72, 0, 1)";
    /** Clean ease — for hover/color changes */
    readonly CLEAN: "ease";
    /** Linear — for constant motion like marquees, progress bars */
    readonly LINEAR: "linear";
};
export declare const DURATION: {
    readonly buttonPress: {
        readonly min: 100;
        readonly max: 160;
        readonly recommended: 120;
    };
    readonly tooltip: {
        readonly min: 125;
        readonly max: 200;
        readonly recommended: 150;
    };
    readonly dropdown: {
        readonly min: 150;
        readonly max: 250;
        readonly recommended: 200;
    };
    readonly modal: {
        readonly min: 200;
        readonly max: 500;
        readonly recommended: 300;
    };
    readonly drawer: {
        readonly min: 300;
        readonly max: 500;
        readonly recommended: 400;
    };
    readonly toast: {
        readonly min: 300;
        readonly max: 500;
        readonly recommended: 400;
    };
    readonly pageTransition: {
        readonly min: 300;
        readonly max: 600;
        readonly recommended: 400;
    };
    readonly marketing: {
        readonly min: 400;
        readonly max: 800;
        readonly recommended: 600;
    };
};
/** Hard cap for anything that repeats in normal UI */
export declare const UI_HARD_CAP_MS = 300;
export declare const STAGGER: {
    /** Minimum stagger between list items — shorter feels laggy, longer feels slow */
    readonly MIN_MS: 30;
    readonly MAX_MS: 80;
    readonly RECOMMENDED_MS: 50;
};
export declare const SPRING: {
    /** Default — premium, weighty feel */
    readonly default: {
        readonly type: "spring";
        readonly duration: 0.5;
        readonly bounce: 0.2;
    };
    /** Snappy — for quick UI feedback */
    readonly snappy: {
        readonly type: "spring";
        readonly duration: 0.3;
        readonly bounce: 0.1;
    };
    /** Playful — for intentionally fun interactions (drag, dismiss) */
    readonly playful: {
        readonly type: "spring";
        readonly duration: 0.6;
        readonly bounce: 0.4;
    };
    /** Subtle — for microinteractions, barely noticeable */
    readonly subtle: {
        readonly type: "spring";
        readonly duration: 0.4;
        readonly bounce: 0.05;
    };
};
export type AnimationFrequency = "constant" | "high" | "moderate" | "occasional" | "rare";
export type AnimationPurpose = "spatial-consistency" | "state-indication" | "explanation" | "feedback" | "prevent-jarring" | "delight" | "decoration";
export interface AnimationDecision {
    shouldAnimate: boolean;
    reason: string;
    easing: string;
    duration: number;
    warning?: string | undefined;
}
export declare function makeAnimationDecision(frequency: AnimationFrequency, purpose: AnimationPurpose, elementType: keyof typeof DURATION): AnimationDecision;
export declare function generateGSAPScrollReveal(selector: string, staggerMs?: number, framework?: "vanilla" | "react" | "vue" | "svelte"): string;
export declare function generateGSAPStaggerEntrance(selector: string, direction?: "up" | "down" | "left" | "right", staggerMs?: number): string;
export declare function generateGSAPTextSplit(selector: string, splitType?: "chars" | "words" | "lines", framework?: "vanilla" | "react"): string;
export declare function generateGSAPScrollTriggerScrub(timelineSelector: string, triggerSelector: string, scrubValue?: number): string;
export declare function generateGSAPHorizontalScroll(wrapperSelector: string, panelsSelector: string): string;
export declare function generateFramerMotionSpring(elementDescription: string, springType?: keyof typeof SPRING): string;
export declare function generateAccessibleAnimation(selector: string, animationCode: string): string;
export type MotionSignature = "micro-precision" | "editorial-scroll" | "spring-physics" | "cinematic-entrance" | "data-transition" | "calm-fade";
export declare function selectMotionSignature(motionLevel: string, industry: string, motionDial: DialValue): MotionSignature;
export declare const MOTION_SIGNATURE_DESCRIPTIONS: Record<MotionSignature, string>;
//# sourceMappingURL=animationEngine.d.ts.map