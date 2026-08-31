import { SectionHeading } from "@/src/features/portfolio/components/SectionHeading";
import { TechBadge } from "@/src/features/portfolio/components/TechBadge";
import { projects } from "@/src/features/portfolio/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell">
      <SectionHeading icon="[ ]" command="$ ls -la ~/projects" />
      <div className="projects-layout">
        <aside className="repo-list" aria-label="Repository list">
          <header>
            <strong>Repositories</strong>
            <span>{projects.length}</span>
          </header>
          {projects.map((project) => (
            <a href={`#${project.name.toLowerCase()}`} key={project.name}>
              <strong>{project.name}</strong>
              <small>Updated recently</small>
            </a>
          ))}
        </aside>

        <div className="min-w-0">
          <p className="project-label">Pinned Projects</p>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" id={project.name.toLowerCase()} key={project.name}>
                <div className="flex items-start justify-between gap-4">
                  <h3>{project.name}</h3>
                  <span className="visibility-pill">Public</span>
                </div>
                <p>{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <TechBadge key={tech}>{tech}</TechBadge>
                  ))}
                </div>
                <footer>
                  <span className="language-dot" />
                  <span>{project.language}</span>
                  <span>{project.stats}</span>
                  <a href="#contact" aria-label={`Contact about ${project.name}`}>
                    Demo
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
