"use client";

// ────────────────────────────────────────────────────────────────────────────
// ReactBits Folder component — verbatim port to TypeScript / Next.js
// Source: https://reactbits.dev/components/folder
// DO NOT MODIFY this file. Wrapper logic lives in FolderExplorer.tsx.
// ────────────────────────────────────────────────────────────────────────────

import { useState, ReactNode } from "react";

/* ─── inline CSS (replaces Folder.css import for Next.js compatibility) ───── */
const FOLDER_CSS = `
:root {
  --folder-color: #70a1ff;
  --folder-back-color: #4785ff;
  --paper-1: #e6e6e6;
  --paper-2: #f2f2f2;
  --paper-3: #ffffff;
}
.folder { transition: all 0.2s ease-in; cursor: pointer; }
.folder:not(.folder--click):hover { transform: translateY(-8px); }
.folder:not(.folder--click):hover .paper { transform: translate(-50%, 0%); }
.folder:not(.folder--click):hover .folder__front { transform: skew(15deg) scaleY(0.6); }
.folder:not(.folder--click):hover .right { transform: skew(-15deg) scaleY(0.6); }
.folder.open { transform: translateY(-8px); }
.folder.open .paper:nth-child(1) { transform: translate(-120%, -70%) rotateZ(-15deg); }
.folder.open .paper:nth-child(1):hover { transform: translate(-120%, -70%) rotateZ(-15deg) scale(1.1); }
.folder.open .paper:nth-child(2) { transform: translate(10%, -70%) rotateZ(15deg); height: 80%; }
.folder.open .paper:nth-child(2):hover { transform: translate(10%, -70%) rotateZ(15deg) scale(1.1); }
.folder.open .paper:nth-child(3) { transform: translate(-50%, -100%) rotateZ(5deg); height: 80%; }
.folder.open .paper:nth-child(3):hover { transform: translate(-50%, -100%) rotateZ(5deg) scale(1.1); }
.folder.open .folder__front { transform: skew(15deg) scaleY(0.6); }
.folder.open .right { transform: skew(-15deg) scaleY(0.6); }
.folder__back {
  position: relative; width: 100px; height: 80px;
  background: var(--folder-back-color);
  border-radius: 0px 10px 10px 10px;
}
.folder__back::after {
  position: absolute; z-index: 0; bottom: 98%; left: 0; content: '';
  width: 30px; height: 10px;
  background: var(--folder-back-color);
  border-radius: 5px 5px 0 0;
}
.paper {
  position: absolute; z-index: 2; bottom: 10%; left: 50%;
  transform: translate(-50%, 10%);
  width: 70%; height: 80%;
  background: var(--paper-1);
  border-radius: 10px;
  transition: all 0.3s ease-in-out;
}
.paper:nth-child(2) { background: var(--paper-2); width: 80%; height: 70%; }
.paper:nth-child(3) { background: var(--paper-3); width: 90%; height: 60%; }
.folder__front {
  position: absolute; z-index: 3; width: 100%; height: 100%;
  background: var(--folder-color);
  border-radius: 5px 10px 10px 10px;
  transform-origin: bottom;
  transition: all 0.3s ease-in-out;
}
`;

/* ─── helpers ────────────────────────────────────────────────────────────── */
const darkenColor = (hex: string, percent: number): string => {
    let color = hex.startsWith("#") ? hex.slice(1) : hex;
    if (color.length === 3) color = color.split("").map((c) => c + c).join("");
    const num = parseInt(color, 16);
    let r = (num >> 16) & 0xff;
    let g = (num >> 8) & 0xff;
    let b = num & 0xff;
    r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))));
    g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))));
    b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

/* ─── types ─────────────────────────────────────────────────────────────── */
interface FolderProps {
    color?: string;
    size?: number;
    items?: ReactNode[];
    className?: string;
    isOpen?: boolean;
}

/* ─── component ─────────────────────────────────────────────────────────── */
const Folder = ({ color = "#5227FF", size = 1, items = [], className = "", isOpen }: FolderProps) => {
    const maxItems = 3;
    const papers: (ReactNode | null)[] = items.slice(0, maxItems);
    while (papers.length < maxItems) papers.push(null);

    const [internalOpen, setInternalOpen] = useState(false);
    const open = isOpen !== undefined ? isOpen : internalOpen;
    
    const [paperOffsets, setPaperOffsets] = useState<{ x: number; y: number }[]>(
        Array.from({ length: maxItems }, () => ({ x: 0, y: 0 }))
    );

    const folderBackColor = darkenColor(color, 0.08);
    const paper1 = darkenColor("#ffffff", 0.1);
    const paper2 = darkenColor("#ffffff", 0.05);
    const paper3 = "#ffffff";

    const handleClick = () => {
        if (isOpen === undefined) {
            setInternalOpen((prev) => !prev);
        }
        if (!open) setPaperOffsets(Array.from({ length: maxItems }, () => ({ x: 0, y: 0 })));
    };

    const handlePaperMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
        if (!open) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const offsetX = (e.clientX - centerX) * 0.15;
        const offsetY = (e.clientY - centerY) * 0.15;
        setPaperOffsets((prev) => {
            const next = [...prev];
            next[index] = { x: offsetX, y: offsetY };
            return next;
        });
    };

    const handlePaperMouseLeave = (_e: React.MouseEvent<HTMLDivElement>, index: number) => {
        setPaperOffsets((prev) => {
            const next = [...prev];
            next[index] = { x: 0, y: 0 };
            return next;
        });
    };

    const folderStyle = {
        "--folder-color": color,
        "--folder-back-color": folderBackColor,
        "--paper-1": paper1,
        "--paper-2": paper2,
        "--paper-3": paper3,
    } as React.CSSProperties;

    const folderClassName = `folder ${open ? "open" : ""}`.trim();
    const scaleStyle: React.CSSProperties = { transform: `scale(${size})` };

    return (
        <>
            <style>{FOLDER_CSS}</style>
            <div style={scaleStyle} className={className}>
                <div className={folderClassName} style={folderStyle} onClick={handleClick}>
                    <div className="folder__back">
                        {papers.map((item, i) => (
                            <div
                                key={i}
                                className={`paper paper-${i + 1}`}
                                onMouseMove={(e) => handlePaperMouseMove(e, i)}
                                onMouseLeave={(e) => handlePaperMouseLeave(e, i)}
                                style={
                                    open
                                        ? ({
                                            "--magnet-x": `${paperOffsets[i]?.x || 0}px`,
                                            "--magnet-y": `${paperOffsets[i]?.y || 0}px`,
                                        } as React.CSSProperties)
                                        : {}
                                }
                            >
                                {item}
                            </div>
                        ))}
                        <div className="folder__front" />
                        <div className="folder__front right" />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Folder;
