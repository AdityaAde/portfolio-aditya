"use client";

import { useEffect, useState } from "react";
import type { MouseEvent } from "react";

const shortcuts = [
  { href: "#home", label: "Home", icon: "</>" },
  { href: "#about", label: "About", icon: ">_" },
  { href: "#skills", label: "Skills", icon: "[::]" },
  { href: "#experience", label: "Career", icon: "git" },
  { href: "#projects", label: "Projects", icon: "dir" },
  { href: "#contact", label: "Contact", icon: "mail" },
];

const shortcutScrollOffsets: Record<string, number> = {
  skills: 72,
};

const getShortcutId = (href: string) => href.replace("#", "");

const getActiveSectionId = (sections: HTMLElement[]) => {
  if (!sections.length) {
    return undefined;
  }

  const scrollAnchor = window.scrollY + window.innerHeight * 0.46;
  let activeSectionId = sections[0].id;

  for (const section of sections) {
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;

    if (sectionTop <= scrollAnchor) {
      activeSectionId = section.id;
    }
  }

  return activeSectionId;
};

export function ShortcutRail() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const getSections = () =>
      shortcuts
        .map((shortcut) => document.getElementById(getShortcutId(shortcut.href)))
        .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const updateActiveSection = () => {
      const sectionId = getActiveSectionId(getSections());

      if (sectionId) {
        setActiveId((currentId) => (currentId === sectionId ? currentId : sectionId));
      }
    };

    let animationFrame = 0;
    const queueActiveUpdate = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(updateActiveSection);
    };

    const syncFromHash = () => {
      const hashId = window.location.hash.replace("#", "");
      const hasMatchingShortcut = shortcuts.some((shortcut) => shortcut.href === `#${hashId}`);

      if (hasMatchingShortcut) {
        setActiveId((currentId) => (currentId === hashId ? currentId : hashId));
        queueActiveUpdate();
        return;
      }

      queueActiveUpdate();
    };

    queueActiveUpdate();
    window.addEventListener("scroll", queueActiveUpdate, { passive: true });
    window.addEventListener("resize", queueActiveUpdate);
    document.addEventListener("scroll", queueActiveUpdate, { passive: true });
    window.addEventListener("hashchange", syncFromHash);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", queueActiveUpdate);
      window.removeEventListener("resize", queueActiveUpdate);
      document.removeEventListener("scroll", queueActiveUpdate);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  const handleShortcutClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const sectionId = getShortcutId(href);
    const section = document.getElementById(sectionId);

    if (!section) {
      return;
    }

    event.preventDefault();
    setActiveId(sectionId);
    window.scrollTo({
      top: section.offsetTop + (shortcutScrollOffsets[sectionId] ?? 0),
      behavior: "smooth",
    });
    window.history.pushState(null, "", href);
  };

  return (
    <nav className="shortcut-rail" aria-label="Portfolio shortcuts">
      <div className="shortcut-line" />
      {shortcuts.map((shortcut) => {
        const isActive = shortcut.href === `#${activeId}`;

        return (
          <a
            aria-label={shortcut.label}
            aria-current={isActive ? "location" : undefined}
            className={isActive ? "shortcut-node is-active" : "shortcut-node"}
            href={shortcut.href}
            key={shortcut.href}
            onClick={(event) => handleShortcutClick(event, shortcut.href)}
          >
            <span className="shortcut-label">{shortcut.label}</span>
            <span className="shortcut-icon">{shortcut.icon}</span>
          </a>
        );
      })}
    </nav>
  );
}
