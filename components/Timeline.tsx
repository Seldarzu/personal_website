"use client";

import { useLanguage } from "./LanguageProvider";
import { motion } from "framer-motion";
import Image from "next/image";

import { usePdfMode } from "./PdfModeProvider";

export const Timeline = () => {
    const { t } = useLanguage();
    const isPdf = usePdfMode();

    return (
        <section id="experience" className="relative bg-transparent py-40 overflow-hidden">
            {/* PCB Background Layer - Subtle tech aesthetic for Education area */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.2] overflow-hidden">
                <Image
                    src="/assets/PCB_background.jpg"
                    alt="PCB Background"
                    fill
                    className="object-cover filter blur-[3px] brightness-[0.6] contrast-[1.2]"
                    unoptimized={isPdf}
                />
            </div>

            <div className="container relative z-10 mx-auto px-4 md:px-8">
                <div className="grid md:grid-cols-2 gap-20">
                    {/* Education */}
                    <div>
                        <div className="section-num mb-12">/ 02 — {t.education.title}</div>
                        <div className="space-y-16">
                            {t.education.items.map((item: any, i: number) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group"
                                >
                                    <div className="text-muted text-xs mb-2 tracking-widest">{item.date}</div>
                                    <h3 className="text-2xl font-bold mb-1 group-hover:text-white/80 transition-colors uppercase">{item.school}</h3>
                                    <p className="text-muted text-sm italic">{item.degree}</p>
                                    {item.gpa && <p className="text-muted text-xs mt-4 font-mono">{item.gpa}</p>}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Experience */}
                    <div>
                        <div className="section-num mb-12">/ 03 — {t.experience.title}</div>
                        <div className="space-y-16">
                            {t.experience.items.map((item: any, i: number) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group border-b border-white/10 pb-12 last:border-0"
                                >
                                    <div className="text-muted text-xs mb-2 tracking-widest">{item.date}</div>
                                    <h3 className="text-2xl font-bold mb-1 uppercase">{item.company}</h3>
                                    <div className="text-sm font-semibold mb-4 text-white/70">{item.role}</div>
                                    <p className="text-muted text-sm leading-relaxed max-w-md">{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
