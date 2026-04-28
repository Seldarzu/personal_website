"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useLanguage } from "@/components/LanguageProvider";
import { PROJECTS, type Project } from "@/data/projects";

// Dynamic import — Folder uses browser APIs (useState is fine, but keep it CSR-safe)
const Folder = dynamic(() => import("@/components/animations/Folder"), { ssr: false });

/* ─── Thumbnail shown inside each open folder ─────────────────────────────── */
const FileThumbnail = ({
    file,
    onSelect,
}: {
    file: { name: string; url: string };
    onSelect: (url: string) => void;
}) => (
    <button
        onClick={(e) => { e.stopPropagation(); onSelect(file.url); }}
        className="group relative w-full aspect-video rounded-lg overflow-hidden bg-black/40 border border-white/10 hover:border-purple-400/60 transition-all duration-200 hover:scale-[1.03]"
        title={file.name}
    >
        <Image
            src={file.url}
            alt={file.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="120px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="absolute bottom-1 left-1 right-1 text-[8px] font-mono text-white/70 truncate leading-tight opacity-0 group-hover:opacity-100 transition-opacity">
            {file.name}
        </span>
    </button>
);

/* ─── Single project folder cell ─────────────────────────────────────────── */
const ProjectFolderCell = ({
    project,
    isActive,
    onSelectProject,
    onSelectFile,
    lang,
}: {
    project: Project;
    isActive: boolean;
    onSelectProject: (id: string) => void;
    onSelectFile: (url: string, projectId: string) => void;
    lang: "en" | "tr";
}) => {
    const title = lang === "tr" ? project.titleTr : project.titleEn;

    // Build paper items — first 3 images shown as thumbnails inside folder papers
    const paperItems = project.files.slice(0, 3).map((f, i) => (
        <div key={i} className="w-full h-full overflow-hidden rounded-md">
            <Image src={f.url} alt={f.name} fill className="object-cover" sizes="60px" />
        </div>
    ));

    return (
        <div className="flex flex-col items-center gap-3">
            {/* Folder widget */}
            <div
                className={`transition-all duration-200 ${isActive ? "drop-shadow-[0_0_12px_rgba(139,92,246,0.6)]" : ""}`}
                onClick={() => {
                    onSelectProject(project.id);
                }}
            >
                <Folder
                    color={isActive ? "#8b5cf6" : "#4f4f7a"}
                    size={1.15}
                    items={paperItems}
                    isOpen={isActive}
                />
            </div>

            {/* Title */}
            <p
                className={`text-[10px] font-mono tracking-wider text-center max-w-[110px] leading-tight cursor-pointer transition-colors duration-200 ${isActive ? "text-purple-300" : "text-white/50 hover:text-white/80"
                    }`}
                onClick={() => { onSelectProject(project.id); }}
            >
                {title}
            </p>

            {/* Expanded file thumbnails */}
            {isActive && (
                <div
                    className="grid grid-cols-2 gap-2 w-full mt-1 px-1 animate-fade-in"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Virtual README file */}
                    <button
                        onClick={() => onSelectFile("README.md", project.id)}
                        className="group relative w-full aspect-video rounded-lg overflow-hidden bg-purple-500/10 border border-purple-500/20 hover:border-purple-400/60 transition-all duration-200 hover:scale-[1.03] flex flex-col items-center justify-center gap-1"
                        title="README.md"
                    >
                        <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <span className="text-[10px] font-bold text-purple-300">MD</span>
                        </div>
                        <span className="text-[8px] font-mono text-purple-300/70 uppercase tracking-tighter">
                            README.md
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>

                    {project.files.map((f) => (
                        <FileThumbnail
                            key={f.url}
                            file={f}
                            onSelect={(url) => onSelectFile(url, project.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

/* ─── Main FolderExplorer ─────────────────────────────────────────────────── */
interface FolderExplorerProps {
    /** Currently active project id, or null when nothing is selected */
    activeProjectId: string | null;
    /** Called when user selects a project folder */
    onSelectProject: (id: string) => void;
    /**
     * Called when user clicks a specific image.
     * Consumers can choose to flip back to Preview.
     */
    onSelectFile: (url: string, projectId: string) => void;
}

export const FolderExplorer = ({
    activeProjectId,
    onSelectProject,
    onSelectFile,
}: FolderExplorerProps) => {
    const { language } = useLanguage();

    const chunks = [];
    for (let i = 0; i < PROJECTS.length; i += 9) {
        chunks.push(PROJECTS.slice(i, i + 9));
    }

    return (
        <div className="w-full h-full flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 shrink-0">
                <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                </div>
                <span className="text-[10px] font-mono text-white/30 tracking-widest uppercase ml-2">
                    ~/projects/
                </span>
            </div>

            {/* Folder pages — horizontally scrollable grid chunks */}
            <div className="flex-1 overflow-x-auto overflow-y-auto pt-10 px-4 pb-10 custom-scrollbar snap-x snap-mandatory flex flex-row">
                {chunks.map((chunk, index) => (
                    <div 
                        key={index} 
                        className="min-w-full shrink-0 snap-center snap-always grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 content-start h-max px-6"
                    >
                        {chunk.map((project) => (
                            <div key={project.id} className="w-full flex justify-center">
                                <ProjectFolderCell
                                    project={project}
                                    isActive={project.id === activeProjectId}
                                    onSelectProject={onSelectProject}
                                    onSelectFile={onSelectFile}
                                    lang={language}
                                />
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* Footer hint */}
            <div className="text-[9px] font-mono text-white/20 text-center py-2 border-t border-white/5 shrink-0">
                Click a folder to browse · Click an image to preview
            </div>
        </div>
    );
};

export default FolderExplorer;
