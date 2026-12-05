export const skillGroups = [
  { name: "Frontend Development", skills: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI", "State Management", "Zustand"] },
  { name: "Mobile App Development", skills: ["React Native", "Flutter", "Android development", "Local storage", "Background Location", "Maps"] },
  { name: "Backend Development", skills: [".NET", "ASP.NET Core", "Web API", "Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets", "Firebase Authentication", "ASP.NET", "JWT Authentication", "Role-Based Access Control"] },
  { name: "Programming Languages", skills: ["Java", "SQL", "TypeScript", "JavaScript", "Dart", "C#", "PHP", "Python"] },
  { name: "Databases", skills: ["MySQL", "SQL Server", "Firebase", "MongoDB", "PostgreSQL", "Firebase Realtime Database", "FAISS"] },
  { name: "Tools and Technologies", skills: ["Firebase Cloud Messaging", "Three.js", "React Three Fiber", "Drei", "GSAP", "ScrollTrigger", "Framer Motion", "Lenis", "Lucide React", "Git", "GitHub", "Postman", "Visual Studio", "VS Code", "Agile Development", "API Testing", "Version Control", "OPA", "MCP", "LangChain", "LangGraph", "RAG", "AI APIs", "AI Automation"] },
  { name: "Software Engineering", skills: ["Data Structures & Algorithms", "Microservices", "System Design", "Object-Oriented Programming", "Software Development Life Cycle (SDLC)", "Design Patterns", "MVC", "Debugging", "Problem Solving", "Software Architecture", "API Design"] },
  { name: "Cloud & DevOps", skills: ["AWS (EC2, S3, IAM, VPC – Fundamentals)", "Docker", "Kubernetes", "kubectl", "CI/CD Concepts"] },
  { name: "Operating Systems & Monitoring", skills: ["Linux", "Windows", "Amazon CloudWatch (Fundamentals)", "Grafana (Fundamentals)"] },
] as const

export const skillLogos: Record<string, string> = {
  React: "react", "React Native": "react", "Next.js": "nextjs", HTML5: "html5",
  CSS3: "css3", "Tailwind CSS": "tailwindcss", Flutter: "flutter", TypeScript: "typescript",
  JavaScript: "javascript", Dart: "dart", "C#": "csharp", PHP: "php", Python: "python",
  ".NET": "dotnetcore", "ASP.NET Core": "dotnetcore", "Node.js": "nodejs", "Express.js": "express",
  FastAPI: "fastapi", MySQL: "mysql", MongoDB: "mongodb", PostgreSQL: "postgresql",
  Firebase: "firebase", "Firebase Authentication": "firebase", "Firebase Realtime Database": "firebase",
  "Firebase Cloud Messaging": "firebase", "Three.js": "threejs", "React Three Fiber": "react",
  Git: "git", GitHub: "github", Docker: "docker", "AWS (EC2, S3, IAM, VPC – Fundamentals)": "amazonwebservices", Zustand: "zustand",
}
