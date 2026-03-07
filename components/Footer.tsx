"use client";

import { useLanguage } from "./LanguageProvider";

export const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-white text-black py-20">
            <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-10">
                <div className="text-4xl font-black tracking-tighter">ASA.</div>

                <div className="flex gap-10 text-[10px] font-bold uppercase tracking-widest text-black/40">
                    <a href="#about" className="hover:text-black transition-colors">{t.nav.about}</a>
                    <a href="#projects" className="hover:text-black transition-colors">{t.nav.projects}</a>
                    <a href="#contact" className="hover:text-black transition-colors">{t.nav.contact}</a>
                </div>

                <div className="text-[10px] font-bold uppercase tracking-widest text-black/40">
                    © {new Date().getFullYear()} — ARZU SELDA AVCI. BUILT WITH NEXT.JS.
                </div>
            </div>
        </footer>
    );
};
