"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

const PdfModeContext = createContext<boolean>(false);

export function PdfModeProvider({ children }: { children: ReactNode }) {
    const [isPdf, setIsPdf] = useState(false);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const searchParams = new URLSearchParams(window.location.search);
            const hasPdf = searchParams.get("pdf") === "1";

            if (hasPdf) {
                setIsPdf(true);
                document.body.classList.add("pdf-mode");
            }
        }
    }, []);

    return (
        <PdfModeContext.Provider value={isPdf}>
            {children}
        </PdfModeContext.Provider>
    );
}

export function usePdfMode() {
    return useContext(PdfModeContext);
}
