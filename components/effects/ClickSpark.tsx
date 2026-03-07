"use client";

import React, { useEffect, useRef, useCallback } from "react";

interface Spark {
    x: number;
    y: number;
    angle: number;
    startTime: number;
}

interface ClickSparkProps {
    sparkColor?: string;
    sparkSize?: number;
    sparkRadius?: number;
    sparkCount?: number;
    duration?: number;
    extraScale?: number;
    children?: React.ReactNode;
}

export default function ClickSpark({
    sparkColor = "#fff",
    sparkSize = 10,
    sparkRadius = 15,
    sparkCount = 8,
    duration = 400,
    extraScale = 1.0,
    children,
}: ClickSparkProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const sparksRef = useRef<Spark[]>([]);
    const rafRef = useRef<number | null>(null);

    const easeOut = (t: number): number => {
        return 1 - Math.pow(1 - t, 3);
    };

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const now = performance.now();
        sparksRef.current = sparksRef.current.filter((spark) => {
            const elapsed = now - spark.startTime;
            if (elapsed >= duration) return false;

            const progress = elapsed / duration;
            const eased = easeOut(progress);
            const distance = eased * sparkRadius * extraScale;
            const alpha = 1 - eased;
            const size = sparkSize * extraScale * (1 - eased * 0.5);

            const x = spark.x + Math.cos(spark.angle) * distance;
            const y = spark.y + Math.sin(spark.angle) * distance;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = sparkColor;
            ctx.lineWidth = size;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(
                x + Math.cos(spark.angle) * size * 2,
                y + Math.sin(spark.angle) * size * 2
            );
            ctx.stroke();
            ctx.restore();

            return true;
        });

        rafRef.current = requestAnimationFrame(draw);
    }, [sparkColor, sparkSize, sparkRadius, sparkCount, duration, extraScale]);

    useEffect(() => {
        rafRef.current = requestAnimationFrame(draw);
        return () => {
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        };
    }, [draw]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleClick = useCallback(
        (e: React.MouseEvent<HTMLDivElement>) => {
            const now = performance.now();
            const newSparks: Spark[] = Array.from({ length: sparkCount }, (_, i) => ({
                x: e.clientX,
                y: e.clientY,
                angle: (2 * Math.PI * i) / sparkCount,
                startTime: now,
            }));
            sparksRef.current = [...sparksRef.current, ...newSparks];
        },
        [sparkCount]
    );

    return (
        <div style={{ position: "relative" }} onClick={handleClick}>
            <canvas
                ref={canvasRef}
                style={{
                    position: "fixed",
                    inset: 0,
                    pointerEvents: "none",
                    zIndex: 9999,
                }}
            />
            {children}
        </div>
    );
}
