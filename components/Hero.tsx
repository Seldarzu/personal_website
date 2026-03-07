"use client";

import { useLanguage } from "./LanguageProvider";
import { motion } from "framer-motion";
import Image from "next/image";

import { usePdfMode } from "./PdfModeProvider";

export const Hero = () => {
    const { t } = useLanguage();
    const isPdf = usePdfMode();

    return (
        <section id="home" className="relative overflow-hidden bg-transparent flex flex-col items-center justify-center pt-20">
            <div className="container mx-auto px-4 z-10 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-muted uppercase tracking-[0.3em] text-xs mb-8"
                >
                    {t.hero.subtitle}
                </motion.p>

                <div className="relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="hero-title leading-none pointer-events-none"
                    >
                        {t.hero.title.split(" ").map((word: string, i: number) => (
                            <span key={i} className="block">{word}</span>
                        ))}
                    </motion.h1>
                </div>

                {!isPdf && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                        className="hero-avatar-container absolute right-0 bottom-0 w-full md:w-[60%] h-[60vh] md:h-[85vh] pointer-events-none z-0 overflow-visible"
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative w-full h-full"
                        >
                            <Image
                                src="/hero_avatar.png"
                                alt="Avatar"
                                fill
                                className="drop-shadow-[0_0_50px_rgba(255,255,255,0.15)] object-contain object-bottom md:object-right-bottom"
                                priority
                            />
                        </motion.div>
                    </motion.div>
                )}

                <motion.div
                    initial={isPdf ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="mt-20 z-10"
                >
                    <a
                        href="#projects"
                        className="glass px-10 py-5 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-black transition-all inline-block"
                        data-pdf-no-backdrop="true"
                    >
                        {t.hero.cta}
                    </a>
                </motion.div>
            </div>

            <div
                className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]"
                data-pdf-no-backdrop="true"
            />
        </section>
    );
};
