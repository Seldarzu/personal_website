"use client";

import { useEffect, useState } from "react";
import LogoLoop from "@/components/animations/LogoLoop";

// ─── Tech stack extracted from CV / project translations ──────────────────
// Ordered by prominence: Data Science core → Web → Backend → Tools
const TECH_LOGOS = [
    { slug: "python", label: "Python" },
    { slug: "pytorch", label: "PyTorch" },
    { slug: "scikitlearn", label: "Scikit-Learn" },
    { slug: "pandas", label: "Pandas" },
    { slug: "opencv", label: "OpenCV" },
    { slug: "numpy", label: "NumPy" },
    { slug: "react", label: "React" },
    { slug: "typescript", label: "TypeScript" },
    { slug: "nextdotjs", label: "Next.js" },
    { slug: "java", label: "Java" },
    { slug: "springboot", label: "Spring Boot" },
    { slug: "csharp", label: "C#" },
    { slug: "kotlin", label: "Kotlin" },
    { slug: "vuedotjs", label: "Vue.js" },
    { slug: "postgresql", label: "PostgreSQL" },
    { slug: "firebase", label: "Firebase" },
    { slug: "tailwindcss", label: "Tailwind CSS" },
    { slug: "javascript", label: "JavaScript" },
    { slug: "android", label: "Android" },
    { slug: "github", label: "GitHub" },
    { slug: "php", label: "PHP" },
    { slug: "git", label: "Git" },
    { slug: "docker", label: "Docker" },
] as const;

const LOGO_ITEMS = TECH_LOGOS.map((t) => ({
    image: `/logos/${t.slug}.svg`,
    alt: t.label,
}));

// ─── Component ────────────────────────────────────────────────────────────
export const TechLogoMarquee = () => {
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    const [isTabVisible, setIsTabVisible] = useState(true);
    const [isMobile, setIsMobile] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);

        // prefers-reduced-motion
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        setPrefersReducedMotion(mq.matches);
        const mqH = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
        mq.addEventListener("change", mqH);

        // Mobile breakpoint
        const mqM = window.matchMedia("(max-width: 768px)");
        setIsMobile(mqM.matches);
        const mqMH = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mqM.addEventListener("change", mqMH);

        // Tab visibility
        const onVis = () => setIsTabVisible(document.visibilityState === "visible");
        document.addEventListener("visibilitychange", onVis);

        return () => {
            mq.removeEventListener("change", mqH);
            mqM.removeEventListener("change", mqMH);
            document.removeEventListener("visibilitychange", onVis);
        };
    }, []);

    if (!isMounted) return null;

    // Duration: freeze when tab hidden, slow on mobile
    const duration = !isTabVisible ? 99999 : isMobile ? 90 : 60;

    // ── Reduced-motion: static horizontal scrollable grid ────────────────────
    if (prefersReducedMotion) {
        return (
            <section
                aria-label="Technologies I use"
                style={{
                    minHeight: "unset",
                    padding: "1rem 2rem",
                    display: "flex",
                    overflowX: "auto",
                }}
            >
                <div className="flex items-center gap-8 w-max mx-auto">
                    {TECH_LOGOS.map((tech) => (
                        <div key={tech.slug} className="flex flex-col items-center gap-1.5 flex-shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={`/logos/${tech.slug}.svg`}
                                alt={tech.label}
                                width={32}
                                height={32}
                                className="tech-logo-static h-8 w-auto"
                                onError={(e) => { e.currentTarget.style.display = "none"; }}
                            />
                            <span className="text-[9px] text-white/30 uppercase tracking-wider">
                                {tech.label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>
        );
    }

    // ── Animated marquee band ─────────────────────────────────────────────────
    return (
        <section
            aria-label="Technologies I use"
            className="relative w-full overflow-hidden"
            style={{
                minHeight: "unset",
                padding: 0,
                display: "flex",
                alignItems: "center",
                height: "clamp(78px, 8vw, 110px)",
                background: "rgba(255,255,255,0.025)",
                backdropFilter: "blur(6px)",
                borderTop: "1px solid rgba(255,255,255,0.055)",
                borderBottom: "1px solid rgba(255,255,255,0.055)",
            }}
        >
            {/* Left gradient fade */}
            <div
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 bottom-0 z-10"
                style={{
                    width: "clamp(60px, 8vw, 140px)",
                    background: "linear-gradient(to right, #000 0%, transparent 100%)",
                }}
            />

            {/* Right gradient fade */}
            <div
                aria-hidden
                className="pointer-events-none absolute right-0 top-0 bottom-0 z-10"
                style={{
                    width: "clamp(60px, 8vw, 140px)",
                    background: "linear-gradient(to left, #000 0%, transparent 100%)",
                }}
            />

            {/* Logo marquee */}
            <LogoLoop
                items={LOGO_ITEMS}
                direction="left"
                pausable={true}
                duration={duration}
                className="w-full"
                logoHeight={isMobile ? "h-7" : "h-10"}
                logoStyle={{
                    filter: "invert(1) grayscale(1) brightness(1.15) contrast(1.2)",
                    opacity: 0.72,
                    transition: "opacity 0.25s ease, transform 0.25s ease",
                }}
            />
        </section>
    );
};
