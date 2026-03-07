"use client";

import { useLanguage } from "./LanguageProvider";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProjectFolderShowcase } from "@/components/projects/ProjectFolderShowcase";
import { PdfProjectsList } from "@/components/projects/PdfProjectsList";
import { usePdfMode } from "@/components/PdfModeProvider";

export const ProjectsGrid = () => {
    const { t } = useLanguage();
    const isPdf = usePdfMode();

    return (
        <section id="projects" className="bg-transparent text-white pt-44 pb-44 overflow-x-hidden">
            <div className="container mx-auto px-8 flex flex-col space-y-16">
                <div className="flex justify-between items-end border-b border-white/10 pb-12">
                    <div>
                        <div className="section-num text-white/40 font-mono tracking-tighter mb-4">/ 04 — SELECTED WORK</div>
                        <h2 className="text-7xl md:text-9xl font-bold uppercase leading-[0.8] tracking-tighter m-0">
                            {t.projects.title}
                        </h2>
                    </div>
                </div>

                {/* ── Consolidated Project Showcase ── */}
                <div className="mt-16">
                    {isPdf ? <PdfProjectsList /> : <ProjectFolderShowcase />}
                </div>
            </div>
        </section>
    );
};
