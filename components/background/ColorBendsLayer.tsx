"use client";

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';

const ColorBends = dynamic(() => import('./ColorBends'), {
    ssr: false,
});

export const ColorBendsLayer = () => {
    return (
        <div
            className="fixed inset-0 z-0 pointer-events-none bg-layer-pdf"
            data-pdf-no-fixed="true"
        >
            <div className="w-full h-full">
                <Suspense fallback={<div className="w-full h-full" style={{ background: "#0a0a1a" }} />}>
                    <ColorBends
                        colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
                        rotation={-42}
                        speed={0.11}
                        scale={1.2}
                        frequency={1}
                        warpStrength={1}
                        mouseInfluence={0.35}
                        parallax={0.85}
                        noise={0.03}
                        transparent={false}
                        autoRotate={0}
                    />
                </Suspense>
            </div>
        </div>
    );
};
