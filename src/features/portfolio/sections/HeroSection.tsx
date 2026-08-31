import { TerminalWindow } from "@/src/features/portfolio/components/TerminalWindow";
import { TechBadge } from "@/src/features/portfolio/components/TechBadge";
import { profile } from "@/src/features/portfolio/data/portfolio";

export function HeroSection() {
  return (
    <section id="home" className="hero-section min-h-screen">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1fr_0.95fr] lg:px-10">
        <div className="space-y-8">
          <div className="system-pill">
            <span className="status-led" />
            SYSTEM.KERNEL :: v2.5.0 ONLINE
          </div>

          <div>
            <p className="mb-3 font-mono text-sm uppercase tracking-[0.35em] text-slate-500">
              portfolio.boot
            </p>
            <h1 className="hero-title">
              Hello, I&apos;m <span>{profile.name}</span>
            </h1>
            <p className="hero-copy">
              <span className="text-terminal-orange">&lt;Architect /&gt;</span> {profile.tagline}
              <br />
              {profile.heroSummary}
            </p>
          </div>

          <div className="boot-card">
            <div className="boot-icon">&gt;_</div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-4">
                <strong>Initialize Portfolio</strong>
                <span className="text-xs text-slate-500">Loading ...</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[78%] bg-gradient-to-r from-terminal-orange to-blue-500" />
              </div>
              <p className="mt-2 font-mono text-xs text-slate-500">&gt; sudo boot_profile</p>
            </div>
            <a className="github-link" href="#projects" aria-label="View projects">
              GitHub
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm uppercase text-slate-600">Loaded_modules:</span>
            {profile.modules.map((module) => (
              <TechBadge key={module}>{module}</TechBadge>
            ))}
          </div>
        </div>

        <TerminalWindow title="portfolio.tsx" variant="code" className="hero-terminal">
          <pre className="code-block">
            <span className="text-slate-500">{"// Welcome to my workspace"}</span>
            {"\n"}
            <span className="text-purple-400">import</span> {"{ "}
            <span className="text-terminal-orange">Developer</span>
            {" } "}
            <span className="text-purple-400">from</span> <span className="text-emerald-400">&apos;./universe&apos;</span>;
            {"\n\n"}
            <span className="text-purple-400">const</span> <span className="text-yellow-300">Portfolio</span> = () =&gt; {"{"}
            {"\n  "}
            <span className="text-purple-400">return</span> (
            {"\n    "}
            &lt;Developer
            {"\n      "}
            name=<span className="text-emerald-400">&quot;{profile.fullName}&quot;</span>
            {"\n      "}
            role=<span className="text-emerald-400">&quot;{profile.role}&quot;</span>
            {"\n      "}
            passion=<span className="text-emerald-400">&quot;{profile.tagline}&quot;</span>
            {"\n    "}
            /&gt;
            {"\n  "});
            {"\n"} {"}"};
          </pre>
          <div className="mt-10 flex flex-wrap gap-4">
            <a className="primary-action" href="#about">
              Run Profile
            </a>
            <a className="secondary-action" href="#projects">
              View Projects
            </a>
          </div>
        </TerminalWindow>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
        v
      </a>
    </section>
  );
}
