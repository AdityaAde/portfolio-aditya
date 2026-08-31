import { SectionHeading } from "@/src/features/portfolio/components/SectionHeading";
import { TechBadge } from "@/src/features/portfolio/components/TechBadge";
import { experiences } from "@/src/features/portfolio/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <SectionHeading icon="git" command="$ git log --career" />
      <div className="timeline">
        {experiences.map((item, index) => (
          <article className="experience-card" key={`${item.company}-${item.period}`}>
            <div className="timeline-date">{item.period}</div>
            <div className="commit-hash">{index === 0 ? "a1b2ca1" : "f8e90d2"} HEAD -&gt; engineer</div>
            <h3>
              {item.role} <span>@ {item.company}</span>
            </h3>
            <p>{item.summary}</p>
            <div className="flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <TechBadge key={tech}>{tech}</TechBadge>
              ))}
            </div>
            <footer>
              <span>{item.diff.files}</span>
              <span className="text-emerald-400">{item.diff.insertions}</span>
              <span className="text-red-400">{item.diff.deletions}</span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
