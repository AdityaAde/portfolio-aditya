type TechBadgeProps = {
  children: string;
  muted?: boolean;
};

export function TechBadge({ children, muted = false }: TechBadgeProps) {
  return <span className={muted ? "tech-badge tech-badge-muted" : "tech-badge"}>{children}</span>;
}
