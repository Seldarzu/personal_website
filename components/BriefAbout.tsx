"use client";

import { useLanguage } from "./LanguageProvider";
import { motion } from "framer-motion";
import Image from "next/image";
import { usePdfMode } from "./PdfModeProvider";

export const BriefAbout = () => {
    const { t } = useLanguage();
    const isPdf = usePdfMode();

    return (
        <section id="about" className="relative bg-transparent text-white py-20 overflow-hidden">
            <div className="container relative z-10 mx-auto px-4 md:px-8">
                <div className="section-num text-white/40 mb-10">/ 01 — {t.about.title}</div>

                <div className="mt-12 w-full">
                    <motion.p
                        initial={isPdf ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="text-left text-white antialiased"
                        style={{
                            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                            fontWeight: 800,
                            fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                            lineHeight: 1.1,
                            letterSpacing: '-0.03em',
                            textTransform: 'none',
                        }}
                    >
                        {t.about.content}
                    </motion.p>
                </div>
            </div>
        </section>
    );
};
