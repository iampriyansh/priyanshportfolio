import type { ProjectId } from "./projects"

export const projectFilters = ["All", "Mobile", "Web", "Full Stack", "AI Automation"] as const

type ProjectFilter = Exclude<(typeof projectFilters)[number], "All">

const cases: Record<ProjectId, { filters: ProjectFilter[]; features: string[]; contributions?: string[] }> = {
  flowconnect: {
    filters: ["Web", "Full Stack", "AI Automation"],
    features: ["Connect applications into reusable workflows", "Integrate AI agents through MCP", "Serve workflows through a FastAPI backend"],
    contributions: [
      "Built an open-source workflow automation platform for connecting applications and creating reusable automated workflows.",
      "Developed a modular React.js frontend using reusable components and workflow-oriented application architecture.",
      "Developed FastAPI backend services in Python for API communication, workflow execution, and application integration.",
      "Integrated MCP-based architecture to enable AI agents and tools to interact with automation workflows.",
      "Designed modular workflow and application integration features with emphasis on extensibility and maintainability.",
    ],
  },
  rakshak: {
    filters: ["Mobile", "Full Stack"],
    features: ["One-tap SOS alerts", "Live location sharing and background location tracking", "WebSocket-based communication"],
  },
  kawach: {
    filters: ["Mobile", "Full Stack"],
    features: ["Guided cyber crime incident reporting", "Evidence collection", "Complaint tracking"],
  },
  "maharishi-connect": {
    filters: ["Mobile", "Full Stack"],
    features: ["Modules for students and faculty", "Attendance, notices, and events", "University administrative workflows"],
    contributions: [
      "Developed a mobile platform for university administration, student services, faculty workflows, and campus communication.",
      "Implemented modules for students, faculty, attendance, notices, events, and administrative workflows.",
      "Integrated REST APIs for communication between the mobile application and backend services.",
      "Implemented authentication, role-based access, notifications, and application state management.",
      "Developed reusable React Native components and responsive interfaces for multiple user roles.",
    ],
  },
  technomeet: {
    filters: ["Web", "Full Stack"],
    features: ["Authentication and user management", "Meeting scheduling", "Interactive web interfaces"],
    contributions: [
      "Built a full-stack meeting platform with responsive interfaces and interactive application experiences.",
      "Developed frontend functionality using Next.js and integrated backend services through REST APIs.",
      "Implemented authentication, meeting scheduling, user management, and application data flows.",
      "Integrated Three.js components to create interactive visual experiences within the application.",
    ],
  },
  startupinvo: {
    filters: ["Mobile", "Full Stack"],
    features: ["Community channels for founders and angel investors", "Private messaging", "Profiles and authentication"],
    contributions: [
      "Developed a mobile-first platform connecting startup founders and angel investors.",
      "Built authentication, user profiles, community channels, private messaging, and application workflows.",
      "Developed RESTful backend APIs using Node.js and Express.js.",
      "Integrated MongoDB for persistent application data and backend services.",
    ],
  },
  "apna-healthcare": {
    filters: ["Mobile", "Full Stack"],
    features: ["Connect patients with healthcare services", "A unified cross-platform mobile experience", "Backend-driven workflows"],
  },
  rendvo: {
    filters: ["Mobile"],
    features: ["Authentication and profile management", "API-driven mobile experiences", "Responsive React Native interfaces"],
    contributions: [
      "Worked on a React Native-based dating application, focusing on debugging, bug fixing, and improving overall application stability.",
      "Identified and resolved frontend, API integration, navigation, and UI-related issues across the application.",
      "Tested application features across different devices and handled issues to improve performance and user experience.",
      "Worked on preparing and publishing the application for both the Apple App Store and Google Play Store.",
    ],
  },
  petiole: {
    filters: ["Web", "Full Stack"],
    features: ["Responsive business website", "Database-driven PHP and MySQL modules"],
    contributions: [
      "Developed a responsive website for an NGO to present its mission, initiatives, and organizational information.",
      "Designed and implemented user-friendly web pages using HTML, CSS, JavaScript, and PHP.",
      "Added interactive components and dynamic website functionality to improve user engagement.",
      "Optimized layouts for mobile and desktop devices with a focus on accessibility and usability.",
    ],
  },
  "lino-bud": {
    filters: ["Web", "Full Stack"],
    features: ["Responsive company website", "Dynamic PHP and MySQL modules", "Reusable frontend components and administrative functionality"],
    contributions: [
      "Developed a responsive introduction website for Linobud with a clean and interactive user interface.",
      "Implemented dynamic frontend interactions and responsive layouts using JavaScript, HTML, and CSS.",
      "Integrated PHP-based functionality for handling website content and backend operations.",
      "Optimized the website for cross-device compatibility, performance, and user experience.",
    ],
  },
  "printing-club-of-india": {
    filters: ["Web", "Full Stack"],
    features: ["Website content management", "RESTful Web APIs", "Responsive web interfaces"],
    contributions: [
      "Developed a web platform using ASP.NET and .NET with responsive interfaces for managing website content.",
      "Built and integrated RESTful Web APIs for communication between frontend and backend services.",
      "Implemented backend functionality using ASP.NET and structured application data through API endpoints.",
      "Designed responsive frontend components using HTML and CSS for improved usability across devices.",
    ],
  },
}

export function projectCase(project: { id: ProjectId }) {
  return cases[project.id]
}
