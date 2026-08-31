import { SkillsGlobe } from "@/src/features/portfolio/components/SkillsGlobe";
import { SectionHeading } from "@/src/features/portfolio/components/SectionHeading";
import { skills } from "@/src/features/portfolio/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell">
      <SectionHeading icon="[::]" command="# Skills.json" />
      <div className="skills-universe" aria-label="Skill universe">
        <SkillsGlobe skills={skills} />
        <div className="drag-pill">Drag to explore skills universe</div>
      </div>
    </section>
  );
}
