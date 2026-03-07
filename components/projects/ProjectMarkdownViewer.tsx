"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, X, Download } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface ProjectMarkdownViewerProps {
    readmePath: string;
    title: string;
    onClose: () => void;
}

export const ProjectMarkdownViewer = ({ readmePath, title, onClose }: ProjectMarkdownViewerProps) => {
    const { t } = useLanguage();
    const [content, setContent] = useState<string>("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchReadme = async () => {
            setLoading(true);
            try {
                const res = await fetch(readmePath);
                if (!res.ok) throw new Error("Failed to fetch README");
                const text = await res.text();
                setContent(text);
                setError(false);
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        if (readmePath) fetchReadme();
    }, [readmePath]);

    return (
        <div className="flex flex-col h-full w-full overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0 bg-white/5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                    <h4 className="text-sm font-bold uppercase tracking-widest text-white/90">
                        {title} — README.md
                    </h4>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors group"
                >
                    <X size={18} className="text-white/40 group-hover:text-white transition-colors" />
                </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-10 custom-scrollbar bg-black/20">
                <AnimatePresence mode="wait">
                    {loading ? (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center h-full gap-4 py-20"
                        >
                            <Loader2 className="w-10 h-10 text-purple-500 animate-spin" />
                            <p className="text-xs font-mono text-white/40 uppercase tracking-widest">
                                {t.projects.readme.loading}
                            </p>
                        </motion.div>
                    ) : error ? (
                        <motion.div
                            key="error"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center h-full gap-4 text-center py-20"
                        >
                            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                                <X className="text-red-500" size={32} />
                            </div>
                            <h3 className="text-xl font-bold">{t.projects.readme.error_title}</h3>
                            <p className="text-white/40 max-w-xs text-sm">
                                {t.projects.readme.error_desc}
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="content"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="prose prose-invert prose-purple max-w-none md:prose-lg
                                prose-headings:font-bold prose-headings:tracking-tighter prose-headings:uppercase
                                prose-h1:text-4xl prose-h1:mb-8 prose-h1:border-b prose-h1:border-white/10 prose-h1:pb-4
                                prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6
                                prose-p:text-white/70 prose-p:leading-relaxed
                                prose-strong:text-purple-400
                                prose-code:text-purple-300 prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                                prose-pre:bg-black/60 prose-pre:border prose-pre:border-white/10 prose-pre:rounded-2xl prose-pre:p-6
                                prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline
                                prose-img:rounded-2xl prose-img:border prose-img:border-white/10 prose-img:shadow-2xl
                                prose-ul:list-disc prose-ol:list-decimal
                                prose-li:text-white/60
                            "
                        >
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                rehypePlugins={[rehypeHighlight]}
                            >
                                {content}
                            </ReactMarkdown>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};
