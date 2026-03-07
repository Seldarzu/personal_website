"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

interface LogoItem {
    image: string;
    alt: string;
}

interface LogoLoopProps {
    items?: LogoItem[];
    direction?: "left" | "right";
    pausable?: boolean;
    className?: string;
    duration?: number;
    /** CSS class applied to each logo <img> element */
    logoClassName?: string;
    /** Tailwind height class for logo images, defaults to "h-12" */
    logoHeight?: string;
    /** Inline style applied to each logo <img> element */
    logoStyle?: React.CSSProperties;
}

const LogoLoop: React.FC<LogoLoopProps> = ({
    items = [],
    direction = "left",
    pausable = true,
    className = "",
    duration = 40,
    logoClassName = "",
    logoHeight = "h-12",
    logoStyle,
}) => {
    const [isPaused, setIsPaused] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [scrollWidth, setScrollWidth] = useState(0);

    const updateScrollWidth = useCallback(() => {
        if (scrollRef.current) {
            setScrollWidth(scrollRef.current.scrollWidth / 2);
        }
    }, []);

    useEffect(() => {
        updateScrollWidth();
        window.addEventListener("resize", updateScrollWidth);
        return () => window.removeEventListener("resize", updateScrollWidth);
    }, [updateScrollWidth, items]);

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer || isPaused) return;

        let animationId: number;
        let startTime: number | null = null;

        const animate = (time: number) => {
            if (!startTime) startTime = time;
            const progress = (time - startTime) / 1000;

            const distance = (progress * (scrollWidth / duration)) % scrollWidth;

            if (direction === "left") {
                scrollContainer.style.transform = `translateX(-${distance}px)`;
            } else {
                scrollContainer.style.transform = `translateX(-${scrollWidth - distance}px)`;
            }

            animationId = requestAnimationFrame(animate);
        };

        animationId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationId);
    }, [isPaused, scrollWidth, duration, direction]);

    const handleMouseEnter = () => {
        if (pausable) setIsPaused(true);
    };

    const handleMouseLeave = () => {
        if (pausable) setIsPaused(false);
    };

    return (
        <div
            className={`overflow-hidden w-full ${className}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div
                ref={scrollRef}
                className="flex whitespace-nowrap w-max"
                style={{ willChange: "transform" }}
            >
                {/* Render items twice for seamless looping */}
                {items.map((item, index) => (
                    <div
                        key={`loop-1-${index}`}
                        className="flex-shrink-0 flex items-center justify-center px-8"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={item.image}
                            alt={item.alt}
                            className={`${logoHeight} w-auto object-contain pointer-events-none ${logoClassName}`}
                            style={logoStyle}
                            onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                        />
                    </div>
                ))}
                {items.map((item, index) => (
                    <div
                        key={`loop-2-${index}`}
                        className="flex-shrink-0 flex items-center justify-center px-8"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={item.image}
                            alt={item.alt}
                            className={`${logoHeight} w-auto object-contain pointer-events-none ${logoClassName}`}
                            style={logoStyle}
                            onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LogoLoop;
