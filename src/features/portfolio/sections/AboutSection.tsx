import { SectionHeading } from "@/src/features/portfolio/components/SectionHeading";
import { TerminalWindow } from "@/src/features/portfolio/components/TerminalWindow";
import { profile, stats } from "@/src/features/portfolio/data/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading icon=">_" command="# About.system" />
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1fr]">
        <div className="profile-card">
          <div className="identity-console">
            <span className="identity-kicker">operator.loaded</span>
            <strong>{profile.fullName}</strong>
            <small>{profile.role}</small>
          </div>
          <dl className="profile-table">
            <div>
              <dt>Operator</dt>
              <dd className="text-terminal-orange">{profile.fullName}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd className="text-blue-400">{profile.role.replaceAll(" ", "_").toUpperCase()}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>{profile.linkedin}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>
                <span className="open-pill">{profile.statusLabel}</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-8">
          <TerminalWindow title="user_profile.log">
            <div className="terminal-text">
              <p>
                <span className="prompt">-&gt;</span> <span className="text-purple-400">whoami</span>
              </p>
              <blockquote>{profile.summary}</blockquote>
              <p>
                <span className="prompt">-&gt;</span> <span className="text-purple-400">cat mission.txt</span>
              </p>
              <blockquote>{profile.mission}</blockquote>
            </div>
          </TerminalWindow>

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
                <small>{stat.suffix}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
