"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { PROJECTS } from "@/data/projects";

export const PdfProjectsList = () => {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col space-y-32">
            {PROJECTS.map((project, index) => {
                const projectInfo = t.projects.items[index] || t.projects.items[0];

                return (
                    <div key={project.id} className="flex flex-col break-inside-avoid pdf-project-container">
                        <div className="space-y-10 mb-16 pdf-project-header">
                            {/* Top Section: Exact Website Hero Copy */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <span className="text-xs font-mono text-white/40">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <div className="h-px w-8 bg-white/10" />
                                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-purple-400/80">
                                        Project Presentation
                                    </span>
                                </div>

                                <h3 className="text-6xl md:text-7xl font-black uppercase leading-[0.85] tracking-tighter break-words text-white">
                                    {projectInfo.title}
                                </h3>

                                <p className="text-xl text-white/70 leading-relaxed max-w-3xl font-medium tracking-tight">
                                    {projectInfo.description}
                                </p>

                                <div className="grid grid-cols-2 gap-12 pt-10 border-t border-white/10 mt-10">
                                    <div className="space-y-3">
                                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30 block">
                                            {t.projects.tech}
                                        </span>
                                        <p className="text-sm font-black uppercase tracking-tight text-white/90 leading-tight">
                                            {projectInfo.technologies}
                                        </p>
                                    </div>
                                    <div className="space-y-3">
                                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30 block">
                                            {t.projects.problem}
                                        </span>
                                        <p className="text-sm font-black uppercase tracking-tight text-white/90 leading-tight">
                                            {projectInfo.problem_solved}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Section: Enlarged Detailed Screenshots row */}
                        {project.images && project.images.length > 0 ? (
                            <div className="grid grid-cols-2 gap-8 w-full mt-auto">
                                {project.images.slice(0, 4).map((imgUrl, imgIndex) => (
                                    <div
                                        key={imgIndex}
                                        className="relative rounded-[2.5rem] overflow-hidden border border-white/15 bg-white/[0.03] w-full aspect-[4/5] shadow-2xl"
                                        style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}
                                    >
                                        <img
                                            src={imgUrl}
                                            alt={`${projectInfo.title} - ${imgIndex + 1}`}
                                            className="w-full h-full object-cover block"
                                            loading="eager"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="w-full h-[200px] border-2 border-dashed border-white/5 rounded-[2.5rem] flex items-center justify-center bg-white/[0.02] mt-8">
                                <span className="text-white/20 font-mono text-xs uppercase tracking-widest">
                                    [ Interactive Visual Assets Unloaded ]
                                </span>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};
