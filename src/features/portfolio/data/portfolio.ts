export type Stat = {
  label: string;
  value: string;
  suffix: string;
};

export type Skill = {
  name: string;
  category: "frontend" | "backend" | "mobile" | "database" | "tools";
  level: number;
  accent: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  stack: string[];
  diff: {
    files: string;
    insertions: string;
    deletions: string;
  };
};

export type Project = {
  name: string;
  description: string;
  stack: string[];
  language: string;
  stats: string;
};

export const profile = {
  name: "Aditya",
  fullName: "Aditya Ade",
  role: "Tech Lead Mobile",
  location: "Indonesia",
  status: "open_to_freelance",
  statusLabel: "FREELANCE_AVAILABLE",
  email: "adidtyaad@gmail.com",
  linkedin: "Aditya Ade",
  tagline: "Building Reliable Mobile Experiences.",
  heroSummary:
    "Flutter Developer with 5 years of experience building iOS and Android applications.",
  summary:
    "I'm a Flutter Developer with 5 years of experience developing iOS and Android applications using Flutter. I have a strong passion for mobile development and always keep learning new skills to improve the quality, maintainability, and delivery of mobile apps.",
  mission:
    "Leading mobile engineering with clean architecture, scalable app structure, consistent delivery, and practical collaboration between product, design, and engineering.",
  modules: ["Flutter", "Dart", "iOS", "Android", "Clean Architecture"],
};

export const stats: Stat[] = [
  { label: "Experience", value: "5+", suffix: "yrs" },
  { label: "Caffeine", value: "∞", suffix: "ml" },
];

export const skills: Skill[] = [
  { name: "Flutter", category: "mobile", level: 94, accent: "#54c5f8" },
  { name: "Dart", category: "mobile", level: 92, accent: "#2cb7f6" },
  { name: "Android", category: "mobile", level: 88, accent: "#a4c639" },
  { name: "iOS", category: "mobile", level: 84, accent: "#f2f2f2" },
  { name: "Next.js", category: "frontend", level: 78, accent: "#e5e7eb" },
  { name: "React", category: "frontend", level: 80, accent: "#61dafb" },
  { name: "Golang", category: "backend", level: 74, accent: "#00add8" },
  { name: "PostgreSQL", category: "database", level: 78, accent: "#5b8def" },
  { name: "Redis", category: "database", level: 76, accent: "#ef4444" },
  { name: "Firebase", category: "backend", level: 82, accent: "#ffca28" },
  { name: "Supabase", category: "backend", level: 76, accent: "#3ecf8e" },
  { name: "MySQL", category: "database", level: 75, accent: "#00758f" },
  { name: "Tailwind", category: "frontend", level: 82, accent: "#38bdf8" },
  { name: "MongoDB", category: "database", level: 72, accent: "#47a248" },
  { name: "Git", category: "tools", level: 86, accent: "#f97316" },
  { name: "TypeScript", category: "frontend", level: 79, accent: "#4f8cff" },
  { name: "Docker", category: "tools", level: 74, accent: "#2496ed" },
];

export const experiences: Experience[] = [
  {
    role: "Tech Lead Mobile",
    company: "Mobile Engineering",
    period: "2025-11 - Present",
    summary:
      "Leading mobile app development for iOS and Android with Flutter, focusing on maintainable architecture, reusable modules, code quality, and smooth collaboration across product and engineering.",
    stack: ["Flutter", "Dart", "Clean Architecture", "iOS", "Android", "Git"],
    diff: { files: "12 modules refined", insertions: "+5 years experience", deletions: "-legacy friction" },
  },
  {
    role: "Flutter Developer",
    company: "Selected Mobile Projects",
    period: "2021 - 2025",
    summary:
      "Developed production mobile applications with responsive UI, API integration, state management, and release workflows for Android and iOS.",
    stack: ["Flutter", "Dart", "REST API", "Firebase", "Play Store", "App Store"],
    diff: { files: "5 apps shipped", insertions: "+mobile features", deletions: "-unstable flows" },
  },
];

export const projects: Project[] = [
  {
    name: "Mobile Project 01",
    description:
      "Project detail akan ditambahkan nanti: tujuan aplikasi, fitur utama, role, stack, dan hasil yang dicapai.",
    stack: ["Flutter", "Dart", "iOS", "Android"],
    language: "Flutter",
    stats: "Coming soon",
  },
  {
    name: "Mobile Project 02",
    description:
      "Project detail akan ditambahkan nanti: tujuan aplikasi, fitur utama, role, stack, dan hasil yang dicapai.",
    stack: ["Flutter", "Dart", "Clean Architecture"],
    language: "Flutter",
    stats: "Coming soon",
  },
  {
    name: "Mobile Project 03",
    description:
      "Project detail akan ditambahkan nanti: tujuan aplikasi, fitur utama, role, stack, dan hasil yang dicapai.",
    stack: ["Flutter", "REST API", "Firebase"],
    language: "Flutter",
    stats: "Coming soon",
  },
  {
    name: "Mobile Project 04",
    description:
      "Project detail akan ditambahkan nanti: tujuan aplikasi, fitur utama, role, stack, dan hasil yang dicapai.",
    stack: ["Flutter", "State Management", "API"],
    language: "Flutter",
    stats: "Coming soon",
  },
  {
    name: "Mobile Project 05",
    description:
      "Project detail akan ditambahkan nanti: tujuan aplikasi, fitur utama, role, stack, dan hasil yang dicapai.",
    stack: ["Flutter", "Dart", "Release"],
    language: "Flutter",
    stats: "Coming soon",
  },
];
