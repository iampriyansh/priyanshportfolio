export type ProjectVisual =
  | "neural"
  | "radar"
  | "shield"
  | "graph"
  | "pulse"
  | "network"
  | "orbit"
  | "terminal"
  | "layers"
  | "grid"

export type Project = {
  id: string
  number: string
  title: string
  searchTitle: string
  category: string
  description: string
  stack: readonly string[]
  cta: {
    label: string
    href: string
  }
  liveLinks?: readonly { label: string; href: string }[]
  accent: string
  visual: ProjectVisual
  year: string | null
}

export const projects = [
  {
    id: "flowconnect",
    number: "01",
    title: "FlowConnect",
    searchTitle: "FlowConnect: Open-Source AI Workflow Automation",
    category: "AI Automation · Open Source",
    description:
      "An open-source AI automation platform for connecting applications and creating reusable workflows, with AI-agent integration through MCP and a FastAPI backend.",
    stack: ["React.js", "FastAPI", "Python", "MCP", "REST APIs", "AI Automation"],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#7b6bff",
    visual: "neural",
    year: "2026",
  },

  {
    id: "rakshak",
    number: "02",
    title: "Rakshak",
    searchTitle: "Rakshak: Women’s Safety and SOS App",
    category: "Women Safety · SOS",
    description:
      "A women safety and emergency SOS platform featuring one-tap distress alerts, live location sharing, WebSocket-based communication and background location tracking.",
    stack: [
      "React Native",
      "FastAPI",
      "WebSockets",
      "Maps",
      "Firebase",
      "Background Location",
    ],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#ff5f8f",
    visual: "radar",
    year: "2025",
  },

  {
    id: "kawach",
    number: "03",
    title: "Kawach",
    searchTitle: "Kawach: Cybercrime Reporting Platform",
    category: "Cyber Crime · Reporting Platform",
    description:
      "A cyber crime complaint and support platform designed to guide victims through incident reporting, evidence collection and complaint tracking.",
    stack: ["Flutter", "FastAPI", "REST APIs", "Firebase"],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#5fe8e0",
    visual: "shield",
    year: "2024",
  },

  {
    id: "maharishi-connect",
    number: "04",
    title: "Maharishi Connect",
    searchTitle: "Maharishi Connect: University Services App",
    category: "University · Mobile Platform",
    description:
      "A React Native university administration and student services platform with modules for students, faculty, attendance, notices, events and administrative workflows.",
    stack: ["React Native", "Node.js", "REST APIs", "Firebase"],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#4d7cff",
    visual: "network",
    year: "2025",
  },

  {
    id: "technomeet",
    number: "05",
    title: "TechnoMeet",
    searchTitle: "TechnoMeet: Full-Stack Meeting Platform",
    category: "Full Stack · Meeting Platform",
    description:
      "A full-stack meeting platform inspired by Google Meet and Zoom, featuring authentication, meeting scheduling, user management and interactive web interfaces.",
    stack: ["Next.js", "Node.js", "Three.js", "REST APIs"],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#4d7cff",
    visual: "orbit",
    year: "2025",
  },

  {
    id: "startupinvo",
    number: "06",
    title: "StartupInvo",
    searchTitle: "StartupInvo: Founder and Investor Platform",
    category: "Startup · Community Platform",
    description:
      "A platform connecting startup founders and angel investors through community channels, private messaging, profiles and authentication.",
    stack: ["Flutter", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#a3e635",
    visual: "graph",
    year: "2025",
  },

  {
    id: "apna-healthcare",
    number: "07",
    title: "Apna Healthcare",
    searchTitle: "Apna Healthcare: Cross-Platform Healthcare App",
    category: "HealthTech · Cross-Platform",
    description:
      "A cross-platform healthcare application focused on connecting patients with healthcare services through a unified mobile experience and backend-driven workflows.",
    stack: ["Flutter", "React", "Node.js", "Firebase", "REST APIs"],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#a3e635",
    visual: "pulse",
    year: "2024",
  },

  {
    id: "rendvo",
    number: "08",
    title: "Rendvo",
    searchTitle: "Rendvo: React Native Dating App",
    category: "Dating · React Native",
    description:
      "A production-level UK dating application focused on authentication, profile management and API-driven mobile experiences with responsive and performant interfaces.",
    stack: ["React Native", "Zustand", "REST APIs", "Firebase", "App Store", "Google Play"],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#ff5f8f",
    visual: "radar",
    year: "2025",
  },

  {
    id: "petiole",
    number: "09",
    title: "Petiole Website",
    searchTitle: "Petiole Website: PHP and MySQL Development",
    category: "Web Development · PHP",
    description:
      "A website presenting an NGO’s mission and initiatives, built with PHP, MySQL and JavaScript, featuring database-driven modules and responsive interfaces.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    liveLinks: [
      { label: "petiole.in", href: "https://petiole.in/" },
      { label: "petiole.org", href: "https://petiole.org/" },
    ],
    accent: "#ff9f43",
    visual: "terminal",
    year: "2025",
  },

  {
    id: "lino-bud",
    number: "10",
    title: "Lino Bud Website",
    searchTitle: "Lino Bud Website: PHP and MySQL Development",
    category: "Web Development · PHP",
    description:
      "A responsive introduction website for Linobud with dynamic PHP and MySQL modules, reusable frontend components and administrative functionality.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    cta: {
      label: "VIEW CASE STUDY",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#4d7cff",
    visual: "layers",
    year: "2025",
  },
  {
    id: "printing-club-of-india",
    number: "11",
    title: "Printing Club of India",
    searchTitle: "Printing Club of India: ASP.NET Web Platform",
    category: "Web Platform · Content Management",
    description: "A responsive web platform for managing website content using ASP.NET, .NET, and RESTful Web APIs.",
    stack: [".NET", "HTML", "CSS", "ASP.NET", "Web API"],
    cta: {
      label: "GitHub profile",
      href: "https://github.com/priyanshch1105",
    },
    accent: "#38bdf8",
    visual: "grid",
    year: null,
  },
] as const satisfies readonly Project[]

export type ProjectId = (typeof projects)[number]["id"]
