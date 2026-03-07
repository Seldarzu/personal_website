"use strict";
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/constants/translations";

type Language = "en" | "tr";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
    const [language, setLanguage] = useState<Language>("tr");

    const toggleLanguage = (lang: Language) => {
        setLanguage(lang);
        if (typeof window !== "undefined") {
            localStorage.setItem("portfolio_lang", lang);
        }
    };

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const urlLang = params.get("lang") as Language;

        if (urlLang === "en" || urlLang === "tr") {
            setLanguage(urlLang);
        } else {
            const savedLang = localStorage.getItem("portfolio_lang") as Language;
            if (savedLang) {
                setLanguage(savedLang);
            }
        }
    }, []);

    const t = translations[language];

    return (
        <LanguageContext.Provider value={{ language, setLanguage: toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within LanguageProvider");
    return context;
};
