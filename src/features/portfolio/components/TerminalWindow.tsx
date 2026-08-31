import type { ReactNode } from "react";

type TerminalWindowProps = {
  title: string;
  children: ReactNode;
  className?: string;
  variant?: "window" | "code";
};

export function TerminalWindow({
  title,
  children,
  className = "",
  variant = "window",
}: TerminalWindowProps) {
  return (
    <div className={`terminal-window ${variant === "code" ? "terminal-window-code" : ""} ${className}`}>
      <div className="terminal-bar">
        <div className="flex items-center gap-2">
          <span className="window-dot bg-red-500" />
          <span className="window-dot bg-yellow-500" />
          <span className="window-dot bg-emerald-500" />
        </div>
        <span className="terminal-title">{title}</span>
      </div>
      <div className="terminal-body">{children}</div>
    </div>
  );
}
