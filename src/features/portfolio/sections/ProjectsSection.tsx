import Image from "next/image";
import { SectionHeading } from "@/src/features/portfolio/components/SectionHeading";
import { TechBadge } from "@/src/features/portfolio/components/TechBadge";
import { projects } from "@/src/features/portfolio/data/portfolio";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell">
      <SectionHeading icon="[ ]" command="$ ls -la ~/projects" />
      <div className="projects-layout">
        <p className="project-label">Pinned Projects</p>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" id={project.name.toLowerCase()} key={project.name}>
              {project.image ? (
                <Image
                  className="project-image"
                  src={project.image}
                  alt={`${project.name} UI mockup`}
                  width={1536}
                  height={1024}
                />
              ) : null}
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
    </section>
  );
}
