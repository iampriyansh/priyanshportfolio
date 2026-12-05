export type ExperienceEntry = {
  role: string
  org: string
  period: string
  description: string
  highlights: string[]
  stack: string[]
}

export const experience: ExperienceEntry[] = [
  {
    role: "Software Developer Intern",
    org: "TechnoParticles",
    period: "Apr 2026 — Aug 2026",
    description:
      "Worked on web and mobile applications using modern frontend technologies, backend APIs, and database-driven systems.",
    highlights: [
      "Developed and maintained web and mobile applications using TypeScript, Flutter, Next.js, React Native, PHP, .NET, MongoDB and MySQL.",
      "Built reusable UI components, forms, dashboards, application modules, and database-driven workflows across multiple client-facing software products.",
      "Integrated REST APIs and implemented frontend-backend data flows for authentication, dynamic content, and application functionality.",
      "Developed database-driven features using MySQL and integrated application services with backend APIs.",
      "Debugged and resolved frontend, backend, API, and database-related issues to improve application reliability.",
      "Improved application responsiveness, SEO, cross-browser compatibility, and overall user experience.",
      "Collaborated with developers and stakeholders to implement features, troubleshoot issues, and deliver software within development cycles.",
    ],
    stack: ["PHP", "TypeScript", "Flutter", "Next.js", "React Native", ".NET", "MongoDB", "MySQL", "REST APIs"],
  },
  {
    role: "Frontend Developer Intern",
    org: "Bodega Delivery",
    period: "Jul 2025 — Nov 2025",
    description:
      "Worked on frontend development for a delivery platform, building responsive interfaces, integrating APIs, and improving the overall user experience.",
    highlights: [
      "Developed responsive mobile and desktop interfaces using Flutter and Dart for delivery-focused application workflows.",
      "Integrated REST APIs and implemented dynamic application flows for operational and user-facing features.",
      "Built reusable Flutter widgets and modular UI components to maintain consistency across application screens.",
      "Implemented application navigation, forms, dynamic content, and API-driven interfaces.",
      "Debugged UI, navigation, API integration, and state-management issues during application development.",
      "Collaborated with the development team to implement features and improve application usability and responsiveness.",
    ],
    stack: ["Flutter", "Dart", "REST APIs"],
  },
]
