import { SectionHeading } from "@/src/features/portfolio/components/SectionHeading";
import { TechBadge } from "@/src/features/portfolio/components/TechBadge";
import { experiences } from "@/src/features/portfolio/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <SectionHeading icon="git" command="$ git log --stat --oneline" />
      <div className="timeline">
        {experiences.map((item) => (
          <article className="experience-card" key={`${item.company}-${item.period}`}>
            <div className="timeline-marker" aria-hidden="true" />
            <div className="timeline-date">cal {item.period}</div>
            <div className="commit-bar">
              <span className="commit-hash">{item.commit}</span>
              <span className="branch-pill">HEAD -&gt; {item.branch}</span>
              <span className="commit-company">{item.company}</span>
            </div>
            <h3>
              {item.role} <span>@ {item.company}</span>
            </h3>
            <div className="experience-meta">
              <span>{item.employment}</span>
              <span>{item.location}</span>
            </div>
            <ul className="experience-highlights">
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            {item.project ? <p className="experience-project">Project: {item.project}</p> : null}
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
