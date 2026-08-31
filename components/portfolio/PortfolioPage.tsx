import { AboutSection } from "@/src/features/portfolio/sections/AboutSection";
import { ContactSection } from "@/src/features/portfolio/sections/ContactSection";
import { ExperienceSection } from "@/src/features/portfolio/sections/ExperienceSection";
import { HeroSection } from "@/src/features/portfolio/sections/HeroSection";
import { ProjectsSection } from "@/src/features/portfolio/sections/ProjectsSection";
import { ShortcutRail } from "@/src/features/portfolio/components/ShortcutRail";
import { SkillsSection } from "@/src/features/portfolio/sections/SkillsSection";

export function PortfolioPage() {
  return (
    <main className="site-shell">
      <div className="scanline" />
      <ShortcutRail />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
