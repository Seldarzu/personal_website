"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectLightboxProps {
    isOpen: boolean;
    onClose: () => void;
    imageUrl: string;
    title?: string;
}

export const ProjectLightbox = ({
    isOpen,
    onClose,
    imageUrl,
    title,
}: ProjectLightboxProps) => {
    // Esc key support
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleEsc);
        }
        return () => {
            document.body.style.overflow = "auto";
            window.removeEventListener("keydown", handleEsc);
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-black/90 backdrop-blur-xl"
                    onClick={onClose}
                >
                    {/* Close button */}
                    <button
                        className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-[110]"
                        onClick={onClose}
                    >
                        <X size={24} />
                    </button>

                    {/* Image container */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="relative w-full h-full max-w-7xl max-h-[85vh] flex flex-col items-center justify-center gap-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                            <Image
                                src={imageUrl}
                                alt={title || "Project Preview"}
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                        {title && (
                            <p className="text-white/60 font-mono text-sm tracking-widest uppercase">
                                {title}
                            </p>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
