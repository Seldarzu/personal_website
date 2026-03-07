"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import dynamic from "next/dynamic";

// Dynamically import ClickSpark to avoid SSR issues
const ClickSpark = dynamic(() => import("./ClickSpark"), { ssr: false });

// Stable non-color props — defined outside component to prevent re-renders
const SPARK_PROPS = {
    sparkSize: 5,
    sparkRadius: 12,
    sparkCount: 6,
    duration: 350,
} as const;

interface ClickSparkLayerProps {
    children: React.ReactNode;
}

export function ClickSparkLayer({ children }: ClickSparkLayerProps) {
    const [enabled, setEnabled] = useState(false);
    // Track whether all performance guards passed (ref = no re-render)
    const passedGuards = useRef(false);

    // Resolve CSS variable once at mount — stable, no re-renders
    const sparkColor = useMemo(() => {
        if (typeof window === "undefined") return "#8a5cff";
        const val = getComputedStyle(document.documentElement)
            .getPropertyValue("--spark-color")
            .trim();
        return val || "#8a5cff";
    }, []);

    // Guard check — runs once at mount
    useEffect(() => {
        // Guard 1: prefers-reduced-motion
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // Guard 2: Mobile (≤768px)
        if (window.innerWidth <= 768) return;

        // Guard 3: Low-end device
        const nav = navigator as Navigator & {
            deviceMemory?: number;
            hardwareConcurrency?: number;
        };
        if ((nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) <= 2) return;

        // All guards passed
        passedGuards.current = true;
        setEnabled(document.visibilityState === "visible");
    }, []);

    // Visibility listener — registered once, independent of enabled state
    // This way: tab hidden → disable RAF, tab visible again → re-enable
    useEffect(() => {
        const handleVisibility = () => {
            if (!passedGuards.current) return;
            setEnabled(document.visibilityState === "visible");
        };

        document.addEventListener("visibilitychange", handleVisibility);
        return () => document.removeEventListener("visibilitychange", handleVisibility);
    }, []); // ← empty: registered once, never torn down


    if (!enabled) {
        return <>{children}</>;
    }

    return (
        <ClickSpark
            sparkColor={sparkColor}
            sparkSize={SPARK_PROPS.sparkSize}
            sparkRadius={SPARK_PROPS.sparkRadius}
            sparkCount={SPARK_PROPS.sparkCount}
            duration={SPARK_PROPS.duration}
        >
            {children}
        </ClickSpark>
    );
}
