"use client";

import { useLanguage } from "./LanguageProvider";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Linkedin, Github } from "lucide-react";

export const ContactForm = () => {
    const { t, language } = useLanguage();
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("loading");

        const formData = new FormData(e.currentTarget);
        try {
            const response = await fetch("https://formspree.io/f/mvzblvry", {
                method: "POST",
                body: formData,
                headers: { "Accept": "application/json" }
            });
            if (response.ok) setStatus("success");
            else setStatus("error");
        } catch {
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="bg-transparent py-40">
            <div className="container mx-auto px-8">
                <div className="grid md:grid-cols-2 gap-20">
                    <div>
                        <div className="section-num">/ 05 — CONNECT</div>
                        <h2 className="section-title">{t.contact.title}</h2>
                        <p className="text-muted max-w-xs mb-12">
                            Have a project in mind or just want to say hi? Feel free to reach out.
                        </p>

                        <div className="space-y-6">
                            <div className="text-xs font-bold tracking-widest text-muted uppercase">{t.contact.social}</div>
                            <div className="flex gap-6">
                                <a href="https://linkedin.com/in/arzu-avcı/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all scale-110"><Linkedin /></a>
                                <a href="https://github.com/Seldarzu" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all scale-110"><Github /></a>
                            </div>

                            <div className="pt-6 flex flex-wrap gap-4">
                                <a
                                    href={language === "en" ? "/arzu_eng_cv.pdf" : "/Arzu_final_cv.pdf"}
                                    download
                                    className="inline-flex items-center gap-4 px-8 py-4 border border-white/20 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-white/10 transition-all"
                                >
                                    {t.hero.cv}
                                </a>
                                <a
                                    href={language === "en" ? "/arzu_eng_cv.pdf" : "/Arzu_final_cv.pdf"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-4 px-8 py-4 bg-white/10 border border-white/20 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-white/20 transition-all"
                                >
                                    {t.hero.view_cv || (language === "en" ? "View CV" : "CV Görüntüle")}
                                </a>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-muted">{t.contact.name}</label>
                                <input name="name" required className="w-full bg-transparent border-b border-white/20 py-4 focus:border-white outline-none transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-muted">{t.contact.email}</label>
                                <input type="email" name="email" required className="w-full bg-transparent border-b border-white/20 py-4 focus:border-white outline-none transition-colors" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-muted">{t.contact.message}</label>
                            <textarea name="message" rows={4} required className="w-full bg-transparent border-b border-white/20 py-4 focus:border-white outline-none transition-colors resize-none" />
                        </div>

                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className="glass w-full py-6 rounded-full uppercase tracking-[0.2em] text-xs font-bold hover:bg-white hover:text-black transition-all flex justify-center items-center gap-3 disabled:opacity-50"
                        >
                            {status === "loading" ? t.contact.loading : t.contact.send} <Send size={16} />
                        </button>

                        {status === "success" && <p className="text-green-400 text-xs font-bold tracking-widest uppercase">{t.contact.success}</p>}
                        {status === "error" && <p className="text-red-400 text-xs font-bold tracking-widest uppercase">{t.contact.error}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};
