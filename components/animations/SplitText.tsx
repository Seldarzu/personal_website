"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

interface SplitTextProps {
    text: string;
    className?: string;
    delay?: number;
    duration?: number;
    ease?: string;
    splitType?: "chars" | "words" | "lines" | "words, chars" | "lines, words, chars";
    from?: gsap.TweenVars;
    to?: gsap.TweenVars;
    threshold?: number;
    rootMargin?: string;
    textAlign?: React.CSSProperties["textAlign"];
    onLetterAnimationComplete?: () => void;
}

export default function SplitText({
    text,
    className = "",
    delay = 100,
    duration = 0.6,
    ease = "power3.out",
    splitType = "chars",
    from = { opacity: 0, y: 40 },
    to = { opacity: 1, y: 0 },
    threshold = 0.1,
    rootMargin = "-100px",
    textAlign = "center",
    onLetterAnimationComplete,
}: SplitTextProps) {
    const ref = useRef<HTMLParagraphElement>(null);
    const animationCompletedRef = useRef(false);

    useGSAP(
        () => {
            if (!ref.current || animationCompletedRef.current) return;

            const split = new GSAPSplitText(ref.current, { type: splitType });

            const elements =
                splitType === "chars"
                    ? split.chars
                    : splitType === "words"
                        ? split.words
                        : split.lines;

            const totalElements = elements.length;

            gsap.fromTo(elements, from, {
                ...to,
                duration,
                ease,
                stagger: delay / 1000,
                scrollTrigger: {
                    trigger: ref.current,
                    start: `top bottom-=${Math.round((1 - threshold) * 100)}%`,
                    toggleActions: "play none none none",
                    once: true,
                },
                onComplete: () => {
                    animationCompletedRef.current = true;
                    split.revert();
                    if (onLetterAnimationComplete) onLetterAnimationComplete();
                },
            });
        },
        { scope: ref, dependencies: [JSON.stringify(from), JSON.stringify(to), delay, duration, ease, splitType, text] }
    );

    return (
        <p
            ref={ref}
            className={className}
            style={{ textAlign, willChange: "transform, opacity" }}
        >
            {text}
        </p>
    );
}
