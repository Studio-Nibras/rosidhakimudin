export const projects = [
  {
    slug: "noteflow",
    projectUrl: "https://noteflow-fe.vercel.app/",
    number: "01",
    name: "NoteFlow",
    category: "PRODUCTIVITY / EDTECH",
    year: "2026",
    tagline: "A more connected way to learn.",
    description:
      "A learning and productivity platform that brings study workflows, collaborative quizzes, and personal knowledge tools into one place.",
    role: "Full-stack development",
    stack: ["React", "Express.js", "Supabase", "PostgreSQL", "Vercel"],
    challenge:
      "Learning workflows often become fragmented across notes, schedules, and practice tools. The goal was to bring essential study activities into a cohesive experience.",
    approach:
      "Built a React application backed by an Express API, integrated Supabase authentication and data access, and implemented learning features including workspace tools and multiplayer quiz flows.",
    outcome:
      "A deployed full-stack application with authenticated user workflows and a serverless backend architecture.",
    image: "/images/noteflow.webp",
    accent: "paper",
  },
  {
    slug: "hmif-website",
    projectUrl: "https://hmif-website.vercel.app/",
    number: "02",
    name: "HMIF Website",
    category: "ORGANIZATION / CMS",
    year: "2026",
    tagline: "An official digital home for a community.",
    description:
      "An official organization website with a public-facing experience and an administrative CMS for managing content.",
    role: "Full-stack development",
    stack: ["React", "Express.js", "MySQL", "TiDB", "Cloudinary", "Vercel"],
    challenge:
      "The organization needed a maintainable website where public information could be presented clearly and administrators could manage content without editing code.",
    approach:
      "Developed a React frontend, Express API, database-backed content management, administrator authentication, and media handling through Cloudinary.",
    outcome:
      "A deployed website and CMS with public content pages and protected administration workflows.",
    image: "/images/hmif.webp",
    accent: "architecture",
  },
  {
    slug: "dietmate",
    projectUrl: "https://diet-mate-two.vercel.app/",
    number: "03",
    name: "DietMate",
    category: "HEALTH / WEB APPLICATION",
    year: "2026",
    tagline: "Making healthier choices easier to understand.",
    description:
      "A web-based diet and health assessment platform designed to provide users with an accessible digital experience for understanding their dietary and health-related needs.",
    role: "Frontend development",
    stack: ["HTML", "Tailwind CSS", "JavaScript"],
    challenge:
      "Presenting health-related information through an interface that is accessible, easy to navigate, and understandable for users with different levels of familiarity with nutrition.",
    approach:
      "Developed the frontend experience using HTML, CSS, Bootstrap, and JavaScript, focusing on interface structure, responsive layouts, and interactive user experiences.",
    outcome:
      "A web-based health assessment experience that demonstrates the application of frontend development to a health-oriented digital product.",
    image: "/images/dietmate.webp",
    accent: "health",
  },
];

export const experiences = [
  {
    role: "Vice Chairman",
    org: "HMIF",
    period: "2025 — PRESENT",
    detail:
      "Supporting organizational direction, coordination, and execution across teams.",
  },
  {
    role: "Head of Information & Communication Division",
    org: "UKMI KYAI MOJO",
    period: "2025 — PRESENT",
    detail:
      "Overseeing organizational communications, digital media, and information management to support effective outreach and engagement.",
  },
  {
    role: "Project Lead",
    org: "STEMREACH 1.0",
    period: "2025",
    detail:
      "Representing UNIBA Surakarta as the project lead, coordinating the university's team and collaborating with UTP Malaysia to support the successful execution of a cross-border STEM initiative.",
  },
];

export const focus = [
  { name: "JavaScript", group: "LANGUAGE", level: "Building with" },
  { name: "Go", group: "LANGUAGE", level: "Exploring" },
  { name: "React", group: "FRONTEND", level: "Building with" },
  { name: "Next.js", group: "FRONTEND", level: "Learning" },
  { name: "Node.js / Express", group: "BACKEND", level: "Building with" },
  { name: "PostgreSQL / MySQL", group: "DATA", level: "Building with" },
  { name: "Docker / Linux", group: "INFRASTRUCTURE", level: "Exploring" },
  { name: "Vercel", group: "DEPLOYMENT", level: "Building with" },
];
