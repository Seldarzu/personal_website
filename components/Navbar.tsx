"use client";

import { useLanguage } from "./LanguageProvider";
import { motion } from "framer-motion";

export const Navbar = () => {
    const { language, setLanguage, t } = useLanguage();

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference"
            data-pdf-no-fixed="true"
        >
            <div className="text-2xl font-black tracking-tighter">ASA.</div>

            <ul className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-muted">
                <li><a href="#about" className="hover:text-white transition-colors">{t.nav.about}</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">{t.nav.projects}</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">{t.nav.contact}</a></li>
            </ul>

            <button
                onClick={() => setLanguage(language === "en" ? "tr" : "en")}
                className="glass px-4 py-2 rounded-full text-xs font-bold tracking-widest hover:bg-white hover:text-black transition-all"
                data-pdf-no-backdrop="true"
            >
                {language === "en" ? "TR" : "EN"}
            </button>
        </motion.nav>
    );
};
