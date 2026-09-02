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
  employment: string;
  location: string;
  period: string;
  branch: string;
  commit: string;
  highlights: string[];
  project?: string;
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
  image?: string;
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
    company: "Mirae Asset Sekuritas Indonesia",
    employment: "Full-time",
    location: "Jakarta, Indonesia · On-site",
    period: "2025-12 - Present",
    branch: "lead-mobile",
    commit: "a1b2ca1",
    highlights: [
      "Leading mobile engineering for M-STOCK across iOS and Android.",
      "Driving Flutter monorepo structure with Melos to improve scalability, modularity, and maintainability.",
      "Supporting frequent business and campaign releases with faster delivery cycles.",
    ],
    project: "M-STOCK App (Android & iOS)",
    stack: ["Flutter", "Dart", "Melos", "Monorepo", "iOS", "Android"],
    diff: { files: "8 modules changed", insertions: "+120 insertions", deletions: "-18 deletions" },
  },
  {
    role: "Senior Mobile Developer",
    company: "Mirae Asset Sekuritas Indonesia",
    employment: "Full-time",
    location: "Jakarta, Indonesia · On-site",
    period: "2024-06 - 2025-12",
    branch: "senior-mobile",
    commit: "a1b2ca2",
    highlights: [
      "Initiated and developed Flutter monorepo architecture for scalable mobile projects.",
      "Built MAIA, a robo-trading style feature for advanced stock trading use cases.",
      "Implemented TradingView integration on mobile for richer charting and technical analysis.",
      "Refactored large modules into reusable core, design system, and feature packages.",
      "Improved performance and UI responsiveness across key flows up to 60 FPS.",
    ],
    project: "M-STOCK App (Android & iOS)",
    stack: ["Flutter", "Dart", "TradingView", "Clean Architecture", "Firebase", "Git"],
    diff: { files: "12 packages changed", insertions: "+180 insertions", deletions: "-42 deletions" },
  },
  {
    role: "Mobile Developer",
    company: "Bagubagu Studio",
    employment: "Full-time",
    location: "Jakarta, Indonesia · Hybrid",
    period: "2023-05 - 2024-06",
    branch: "mobile-dev",
    commit: "a1b2ca3",
    highlights: [
      "Continued Bagubagu mobile application project for SWAP Energi Indonesia.",
      "Migrated old code structure to the latest version and revamped UI flows.",
      "Implemented maps, Firebase Crashlytics, push notifications, and release workflows.",
      "Designed BLoC implementation with Freezed for model, state management, and assets.",
    ],
    project: "Cocoride Apps (iOS & Android)",
    stack: ["Flutter", "Dart", "BLoC", "Freezed", "Firebase", "Google Maps", "Codemagic"],
    diff: { files: "9 flows shipped", insertions: "+140 insertions", deletions: "-24 deletions" },
  },
  {
    role: "Mobile Developer",
    company: "CUiT Indonesia",
    employment: "Full-time",
    location: "Jakarta, Indonesia · Hybrid",
    period: "2022-05 - 2023-04",
    branch: "feature-mobile",
    commit: "a1b2ca4",
    highlights: [
      "Continued Volantis mobile application project for CUiT Indonesia.",
      "Built features, maintained code, fixed bugs, and improved mobile UI experience.",
      "Applied clean architecture practices through agile product development.",
      "Collaborated with engineering team on feature planning and delivery.",
    ],
    project: "CUiT App, Buzzco App, CAMP App (iOS & Android)",
    stack: ["Flutter", "Dart", "Clean Architecture", "Agile", "iOS", "Android"],
    diff: { files: "7 apps maintained", insertions: "+110 insertions", deletions: "-28 deletions" },
  },
  {
    role: "Mobile Developer",
    company: "Volantis Technology",
    employment: "Full-time",
    location: "Jakarta, Indonesia · Remote",
    period: "2022-08 - 2023-02",
    branch: "remote-mobile",
    commit: "a1b2ca5",
    highlights: [
      "Built mobile features, maintained code, and handled bug fixing.",
      "Implemented best practices and clean architecture code.",
      "Developed Flutter applications for Android and iOS.",
      "Worked with agile product development methods.",
    ],
    project: "CUiT Apps (iOS & Android)",
    stack: ["Flutter", "Dart", "Clean Architecture", "Agile", "iOS", "Android"],
    diff: { files: "5 features changed", insertions: "+90 insertions", deletions: "-19 deletions" },
  },
  {
    role: "IT Staff",
    company: "PT Erdikha Elit Sekuritas",
    employment: "Full-time",
    location: "Jakarta, Indonesia · On-site",
    period: "2021-11 - 2022-07",
    branch: "it-support",
    commit: "a1b2ca6",
    highlights: [
      "Discussed UI/UX flows with teams and sliced designs into mobile app screens.",
      "Developed Flutter applications for Android and iOS.",
      "Performed manual QA testing and release support.",
      "Troubleshot and supported PC users across daily operations.",
    ],
    project: "Elit MTrading App (iOS & Android)",
    stack: ["Flutter", "Dart", "UI Slicing", "QA Manual", "IT Support"],
    diff: { files: "6 screens changed", insertions: "+75 insertions", deletions: "-12 deletions" },
  },
];

export const projects: Project[] = [
  {
    name: "M-STOCK",
    description:
      "Investment and stock trading mobile app with portfolio tracking, market commentary, running trade, order flow, forum, and chart-focused trading experiences.",
    image: "/mockups/mstock-clean-card-v2.png",
    stack: ["Flutter", "Dart", "Melos", "TradingView", "Firebase", "Clean Architecture"],
    language: "Flutter",
    stats: "Investment App",
  },
  {
    name: "Cocoride",
    description:
      "E-motorcycle rental and booking mobile app with rental calendar, ride selection, payment method management, booking summary, and motorcycle detail flows.",
    image: "/mockups/cocoride-clean-card.png",
    stack: ["Flutter", "Dart", "BLoC", "Freezed", "Firebase", "Google Maps", "Codemagic"],
    language: "Flutter",
    stats: "Rental App",
  },
  {
    name: "CUiT",
    description:
      "Creator campaign mobile app with short-video feed, content discovery, creator profile, campaign tasks, campaign dashboard, and wallet withdrawal flows.",
    image: "/mockups/social-campaign-mockup-showcase.png",
    stack: ["Flutter", "Dart", "BLoC", "Firebase", "REST API"],
    language: "Flutter",
    stats: "Campaign App",
  },
  {
    name: "Elit MTrading",
    description:
      "Trading mobile app for PT Erdikha Elit Sekuritas with account onboarding, portfolio monitoring, buy/sell order flows, and market dashboard experiences.",
    image: "/mockups/elit-mtrading-mockup-showcase.png",
    stack: ["Flutter", "Dart", "Dio", "BLoC", "iOS", "Android"],
    language: "Flutter",
    stats: "Trading App",
  },
];
