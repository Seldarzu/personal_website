"use client";

import { Hero } from "@/components/Hero";
import { BriefAbout } from "@/components/BriefAbout";
import { TechLogoMarquee } from "@/components/sections/TechLogoMarquee";
import { Timeline } from "@/components/Timeline";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-transparent">
      <Hero />
      <TechLogoMarquee />
      <BriefAbout />
      <Timeline />
      <ProjectsGrid />
      <ContactForm />
      <Footer />
    </main>
  );
}
