"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { PROJECTS } from "@/data/projects";
import { FolderExplorer } from "./FolderExplorer";
import { ProjectMarkdownViewer } from "./ProjectMarkdownViewer";
import { ProjectLightbox } from "./ProjectLightbox";

export const ProjectFolderShowcase = () => {
    const { t, language } = useLanguage();
    const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<{ url: string; projectId: string } | null>(null);

    const activeProject = PROJECTS.find((p) => p.id === activeProjectId) ?? null;
    const projectIndex = activeProject ? PROJECTS.findIndex(p => p.id === activeProjectId) : -1;
    const projectInfo = projectIndex >= 0 ? t.projects.items[projectIndex] : null;

    const readmePath = activeProject
        ? (language === "tr" ? activeProject.readmePathTr : activeProject.readmePathEn)
        : "";

    const handleSelectProject = (id: string) => {
        setActiveProjectId(prev => prev === id ? null : id);
    };

    return (
        <div className="flex flex-col gap-12">
            <div className="group relative rounded-[2.5rem] bg-black/40 border border-white/10 backdrop-blur-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row min-h-[650px] transition-all hover:bg-black/50 hover:border-white/20">

                {/* Left Panel: Folder Explorer */}
                <div className="w-full lg:w-[60%] border-b lg:border-b-0 lg:border-r border-white/10 bg-black/20 relative z-10 flex flex-col">
                    <FolderExplorer
                        activeProjectId={activeProjectId}
                        onSelectProject={handleSelectProject}
                        onSelectFile={(url, pid) => setSelectedFile({ url, projectId: pid })}
                    />
                </div>

                {/* Right Panel: Project Summary Profile */}
                <div className="w-full lg:w-[40%] p-8 md:p-12 relative z-10 flex flex-col justify-center bg-gradient-to-br from-white/[0.02] to-transparent">
                    <AnimatePresence mode="wait">
                        {activeProject && projectInfo ? (
                            <motion.div
                                key={activeProjectId}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-8"
                            >
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs font-mono text-white/40">
                                            {String(projectIndex + 1).padStart(2, '0')}
                                        </span>
                                        <div className="h-px w-8 bg-white/10" />
                                        <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-purple-400/80">
                                            <Terminal size={12} />
                                            System.Info
                                        </span>
                                    </div>

                                    <h3 className="text-3xl md:text-5xl lg:text-5xl font-black uppercase leading-[0.9] tracking-tighter break-words text-white">
                                        {projectInfo.title}
                                    </h3>

                                    <p className="text-base text-white/60 leading-relaxed font-medium">
                                        {projectInfo.description}
                                    </p>

                                    <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/5">
                                        <div className="space-y-2">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 block">
                                                {t.projects.tech}
                                            </span>
                                            <p className="text-xs font-bold uppercase opacity-80 text-white/90">
                                                {projectInfo.technologies}
                                            </p>
                                        </div>
                                        <div className="space-y-2">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 block">
                                                {t.projects.problem}
                                            </span>
                                            <p className="text-xs font-bold uppercase opacity-80 text-white/90">
                                                {projectInfo.problem_solved}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-8 flex flex-col sm:flex-row gap-4">
                                        <button
                                            onClick={() => setSelectedFile({ url: "README.md", projectId: activeProjectId! })}
                                            className="inline-flex justify-center items-center gap-4 px-8 py-4 bg-purple-600/20 text-purple-300 border border-purple-500/30 text-xs font-bold uppercase tracking-widest hover:bg-purple-600/40 hover:text-white transition-all rounded-full group/btn"
                                        >
                                            Read Docs
                                        </button>
                                        <a
                                            href={projectInfo.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex justify-center items-center gap-4 px-8 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-purple-50 transition-all rounded-full group/btn"
                                        >
                                            {t.projects.github}
                                            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center h-full gap-4 text-white/20"
                            >
                                <Terminal size={32} />
                                <p className="text-xs font-mono tracking-widest uppercase">Select a project</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Background Glow Effect */}
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-500/10 blur-[100px] pointer-events-none -z-10" />
                <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-blue-500/10 blur-[100px] pointer-events-none -z-10" />
            </div>

            {/* Markdown Modal */}
            <AnimatePresence>
                {selectedFile?.url === "README.md" && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/80 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            className="w-full max-w-6xl h-full max-h-[90vh] bg-[#0a0a0a] border border-white/20 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden flex flex-col relative"
                        >
                            <ProjectMarkdownViewer
                                readmePath={readmePath}
                                title={projectInfo.title}
                                onClose={() => setSelectedFile(null)}
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Image Lightbox */}
            {selectedFile && selectedFile.url !== "README.md" && (
                <ProjectLightbox
                    isOpen={true}
                    onClose={() => setSelectedFile(null)}
                    imageUrl={selectedFile.url}
                    title={`${projectInfo.title} - Preview`}
                />
            )}
        </div>
    );
};
