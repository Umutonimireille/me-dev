// ============================================================
// PORTFOLIO CONTENT — Edit this file to update all site copy
// ============================================================

export const personal = {
  name: "Mireille Umutoni",
  title: "Full-Stack Software Engineer",
  tagline: "Backend-first. Full-stack depth. Production-grade.",
  intro:
    "I build robust, scalable applications end-to-end from resilient backend systems and secure APIs to polished user interfaces. Based in Rwanda, I've shipped products across civic tech, healthcare, and enterprise platforms.",
  email: "mireilleumutoni05@gmail.com",
  phone: "(+250) 788 775 163",
  github: "https://github.com/Umutonimireille",
  linkedin: "https://www.linkedin.com/in/umutoni-mireille-9225b722b",
  // Place your resume PDF in /public/resume.pdf
  resumeUrl: "/resume.pdf",
};

export const about = {
  summary:
    "I'm a full-stack software engineer with a strong backend foundation, specializing in building systems that are not just functional  but maintainable, secure, and ready to scale. I've worked across the entire stack: architecting Spring Boot microservices, designing REST APIs in NestJS, building React and Next.js frontends, and deploying with Docker and Kubernetes.",
  focus: [
    "Designing modular backend architectures with Java and Node.js",
    "Building secure, token-based authentication systems",
    "Delivering full-stack features from database schema to polished UI",
    "Collaborating with cross-functional teams on high-impact products",
  ],
  approach:
    "I believe great software is built on clarity clean boundaries between modules, meaningful names, and code that reads like intention. I write for the next engineer as much as for the machine.",
};

export const skills = {
  frontend: ["React.js", "Next.js", "React Native", "Expo", "TypeScript", "Tailwind CSS"],
  backend: ["Java (Spring Boot)", "Node.js (NestJS)", "Laravel", "TypeScript", "REST APIs"],
  databases: ["PostgreSQL", "MongoDB", "MySQL", "OracleDB"],
  orms: ["TypeORM", "Prisma", "Hibernate", "Mongoose", "Sequelize"],
  devops: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "GitLab CI/CD"],
  auth: ["JWT", "OAuth2", "Spring Security"],
  tools: ["Git", "GitHub", "GitLab", "Trello", "Slack"],
};

export const experience = [

  {
    id: "WiredIn ltd",
    company: "WiredIn ltd",
    role: "Software Engineer ",
    period: "May 2025 — present",
    location: "Rwanda",
    highlights: [
      "Contributed to payment system integrations between financial service providers, ensuring secure and scalable transactions.",
      "Worked with open-source infrastructure like Mojaloop to support interoperability in digital payments",
      "Supported solutions aligned with Rwanda’s national switch, eKash, enabling seamless financial transactions"
    ],
    tech: ["Node js", "React", "Mysql", "Docker","Kafka", "Redis","Payment Integration","Moojaloop"],
  },
  {
    id: "talent-match",
    company: "Talent Match",
    role: "Backend Developer (Contract)",
    period: "April 2025 — July 2025",
    location: "Remote",
    highlights: [
      "Acted as a core backend engineer in the redesign of the platform to improve scalability, maintainability, and performance.",
      "Helped refactor legacy code and implement a modular architecture for easier future expansion.",
      "Ensured consistency and performance across services with proper documentation and versioning.",
      "Participated in sprint planning, daily standups, and code reviews to maintain high code quality.",
      "Implemented caching strategies for frequently accessed data to reduce server load and response time.",
    ],
    tech: ["NestJS", "PostgreSQL", "Docker", "Redis"],
  },
  {
    id: "pivot-access",
    company: "Pivot Access",
    role: "Full-Stack Developer",
    period: "October 2024 — april 2025",
    location: "Rwanda",
    highlights: [
      "Developed a citizen-facing incident reporting system enabling quick, structured crime reports to local police  improving emergency response times.",
      "Built a case management platform for law enforcement, streamlining investigation tracking and officer task assignment.",
    ],
    tech: ["NestJS", "React", "PostgreSQL", "Docker"],
  },
  {
    id: "moh",
    company: "Rwanda Ministry of Health",
    role: "Software Engineer",
    period: "December 2023 — July 2024",
    location: "Rwanda",
    highlights: [
      "Architected and maintained robust Spring Boot backend systems integrated with frontend services.",
      "Applied Spring Security with OAuth2 and JWT to enforce enterprise-grade authentication and authorization.",
      "Improved backend throughput through configuration tuning and caching strategies, accelerating data processing.",
      "Collaborated with DevOps teams to containerize services with Docker and Kubernetes for scalable deployment.",
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "OAuth2", "JWT", "Docker", "Kubernetes"],
  },
  {
    id: "dtreat",
    company: "D-Treat",
    role: "Senior Backend Engineer",
    period: "July 2023 — September 2024",
    location: "Rwanda",
    highlights: [
      "Engineered core features of a digital health platform  including video calls, real-time messaging, and appointment scheduling.",
      "Collaborated with cross-functional backend teams to ensure seamless component integration.",
      "Led code reviews and shaped backend coding standards and best practices.",
    ],
    tech: ["Java", "Spring Boot", "WebRTC", "WebSocket", "PostgreSQL"],
  },
  {
    id: "netmart",
    company: "Netmart",
    role: "Software Engineer",
    period: "September 2022 — May 2023",
    location: "Rwanda",
    highlights: [
      "Partnered with UX/UI designers to implement responsive design patterns, significantly improving the user experience.",
      "Actively contributed to agile ceremonies  stand-ups, sprint planning fostering a high-output team culture.",
    ],
    tech: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "lvt",
    company: "Last Version Technology (LVT)",
    role: "Senior Software Engineer",
    period: "January 2022 — July 2022",
    location: "Rwanda",
    highlights: [
      "Led development of a customer portal that streamlined user interactions and reduced average response time by 20%.",
      "Designed and implemented a real-time collaboration feature that enhanced productivity across distributed teams.",
    ],
    tech: ["React", "Node.js", "WebSocket", "PostgreSQL"],
  },
];

export const projects = [
  {
    id: "civic-incident",
    title: "Civic Incident Reporting System",
    description:
      "A full-stack platform enabling citizens to file structured crime reports directly with local police. Built for speed and accessibility the system cut emergency response initiation time and gave law enforcement a unified dashboard.",
    tech: ["NestJS", "React", "PostgreSQL", "Docker", "JWT"],
    outcome: "Deployed in production; actively used by local law enforcement",
    category: "Civic Tech",
    links: {} as { github?: string; live?: string },
  },
  {
    id: "dtreat-platform",
    title: "D-Treat Digital Health Platform",
    description:
      "A telemedicine platform with live video consultations, real-time text messaging, and patient appointment management. Backend engineered with Java/Spring Boot; designed to handle concurrent sessions reliably.",
    tech: ["Java", "Spring Boot", "WebRTC", "WebSocket", "PostgreSQL"],
    outcome: "Served active patients; real-time consultation at scale",
    category: "Healthcare",
    links: {} as { github?: string; live?: string },
  },
  {
    id: "moh-backend",
    title: "Ministry of Health Insurance System",
    description:
      "Architected secure, high-performance backend services for the Rwanda Ministry of Health Insurance system. Implemented OAuth2/JWT authentication, caching layers for improved throughput, and containerized the stack for scalable deployment.",
    tech: ["Java", "Spring Boot", "Spring Security", "OAuth2", "Docker", "Kubernetes"],
    outcome: "Enterprise-grade health data infrastructure at national scale",
    category: "Government / Healthcare",
    links: {} as { github?: string; live?: string },
  },
  {
    id: "case-management",
    title: "Police Case Management Platform",
    description:
      "A law enforcement case management tool for tracking investigations, assigning tasks to officers, and maintaining audit trails. Built alongside the incident reporting system as a paired civic tech initiative.",
    tech: ["NestJS", "React", "TypeORM", "PostgreSQL"],
    outcome: "Operational in production; actively used by police departments",
    category: "Civic Tech",
    links: {} as { github?: string; live?: string },
  },
  {
    id: "customer-portal",
    title: "Enterprise Customer Portal",
    description:
      "Spearheaded the design and development of a customer-facing portal at LVT, centralizing user interactions and self-service features. Resulted in a measurable 20% reduction in support response times.",
    tech: ["React", "Node.js", "PostgreSQL", "WebSocket"],
    outcome: "20% reduction in average support response time",
    category: "Enterprise",
    links: {} as { github?: string; live?: string },
  },
];

export const education = [
  {
    id: "rca",
    institution: "Rwanda Coding Academy",
    degree: "Software Engineering",
    period: "2021 — 2024",
    description:
      "Intensive software engineering program focused on computer science fundamentals, systems design, and full-stack development.",
  },
];

export const certifications = [
 
  {
    id: "backend-dev",
    name: "Backend Development and Apis",
    issuer: "freeCodeCamp",
    url: "https://www.freecodecamp.org/",
    imageUrl: "/certificates/Freecodecamp Certificate.png",
    downloadUrl: "/certificates/Freecodecamp Certificate.png",
  },
  {
    id: "hackerrank-se",
    name: "Software Engineer",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/",
    imageUrl: "/certificates/hackerrank-se.png",
    downloadUrl: "/certificates/hackerrank-se.png",
  },
  {
    id: "giz-ideation",
    name: "Ideation and Prototype Workshop",
    issuer: "GIZ, TechRwanda & Rwanda Coding Academy",
    role: "Coach",
    url:"https://www.giz.de/en,https://techwanda.com/,https://rca.rw/",
    imageUrl: "/certificates/ideationcertificate.png",
    downloadUrl: "/certificates/ideationcertificate.png",
  },
  {
    id: "herintech",
    name: "HerInTech Certificate",
    issuer: "HerInTech",
    url:"https://herintech.org/",
    imageUrl: "/certificates/techer.png",
    downloadUrl: "/certificates/techer.png",
  },
  {
    id: "IBM",
    name: "AI Literacy",
    issuer: "IBM",
    url:"https://skillsbuild.org/",
    imageUrl: "/certificates/ibm.png",
    downloadUrl: "/certificates/ibm.png",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
