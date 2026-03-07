import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { PdfModeProvider } from "@/components/PdfModeProvider";
import { Navbar } from "@/components/Navbar";
import { ColorBendsLayer } from "@/components/background/ColorBendsLayer";
import { ClickSparkLayer } from "@/components/effects/ClickSparkLayer";

export const metadata: Metadata = {
  title: "Arzu Selda Avcı | Portfolio",
  description: "Computer Engineer | Data Scientist & AI Enthusiast Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-white selection:text-black">
        <PdfModeProvider>
          <LanguageProvider>
            {/* Layer 1 — ColorBends canvas: z-0, sits on top of body background */}
            <ColorBendsLayer />

            {/* Layer 2 — Premium vignette overlay */}
            <div
              aria-hidden="true"
              className="fixed inset-0 z-[1] pointer-events-none bg-layer-pdf"
              data-pdf-no-fixed="true"
              data-pdf-no-backdrop="true"
              style={{
                background: [
                  "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.55) 100%)",
                  "linear-gradient(180deg, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0.22) 40%, rgba(0,0,0,0.55) 100%)",
                ].join(", "),
              }}
            />

            {/* Layer 3 — Page content + ClickSpark effect */}
            <div className="relative z-[2]">
              <ClickSparkLayer>
                <Navbar />
                {children}
              </ClickSparkLayer>
            </div>
          </LanguageProvider>
        </PdfModeProvider>
      </body>
    </html>
  );
}
