import type { Metadata } from "next";
import { AboutSection } from "@/components/site/AboutSection";
import { ContactSection } from "@/components/site/ContactSection";
import { CorpzeeSection } from "@/components/site/CorpzeeSection";
import { ExperienceSection } from "@/components/site/ExperienceSection";
import { FaqSection } from "@/components/site/FaqSection";
import { HeroSection } from "@/components/site/HeroSection";
import { MotionRoot } from "@/components/site/MotionRoot";
import { ProcessSection } from "@/components/site/ProcessSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SkillsSection } from "@/components/site/SkillsSection";
import { WorkSection } from "@/components/site/WorkSection";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <MotionRoot>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <CorpzeeSection />
        <SkillsSection />
        <ProcessSection />
        <ExperienceSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </MotionRoot>
  );
}
