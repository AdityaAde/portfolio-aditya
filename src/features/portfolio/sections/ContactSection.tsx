import { SectionHeading } from "@/src/features/portfolio/components/SectionHeading";
import { TerminalWindow } from "@/src/features/portfolio/components/TerminalWindow";
import { profile } from "@/src/features/portfolio/data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell pb-16">
      <SectionHeading icon="mail" command="$ ./contact.exe" />
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1fr]">
        <TerminalWindow title="contact_info.json">
          <pre className="code-block">
            {"{"}
            {"\n  "}
            <span className="text-terminal-orange">&quot;status&quot;</span>:{" "}
            <span className="text-emerald-400">&quot;{profile.status}&quot;</span>,
            {"\n  "}
            <span className="text-terminal-orange">&quot;email&quot;</span>:{" "}
            <span className="text-emerald-400">&quot;{profile.email}&quot;</span>,
            {"\n  "}
            <span className="text-terminal-orange">&quot;socials&quot;</span>: {"{"}
            {"\n    "}
            <span className="text-terminal-orange">&quot;linkedin&quot;</span>:{" "}
            <span className="text-emerald-400">&quot;{profile.linkedin}&quot;</span>
            {"\n  "}
            {"}"}
            {"\n"}
            {"}"}
            {"\n\n"}
            <span className="text-slate-500">{"// Waiting for connection ..."}</span>
          </pre>
        </TerminalWindow>

        <form className="contact-console" action={`mailto:${profile.email}`} method="post" encType="text/plain">
          <div className="contact-header">
            <span>mail.compose</span>
            <small>secure channel</small>
          </div>
          <div className="contact-meta">
            <span>to: {profile.email}</span>
            <span>response: within 24h</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              Name
              <input name="name" placeholder="Your Name" />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="your@email.com" />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" placeholder="Project inquiry / collaboration" />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="Tell me about your project, timeline, and goals..." />
          </label>
          <p>{"// Protected by browser defaults and good manners"}</p>
          <button type="submit">Send Message</button>
        </form>
      </div>
      <footer className="site-footer">
        <strong>&lt;/&gt; {profile.fullName} | Software Engineer</strong>
        <span>Built with Next.js, TypeScript and Tailwind CSS</span>
      </footer>
    </section>
  );
}
