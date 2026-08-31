type SectionHeadingProps = {
  icon: string;
  command: string;
};

export function SectionHeading({ icon, command }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <span className="text-terminal-orange">{icon}</span>
      <h2>{command}</h2>
    </div>
  );
}
