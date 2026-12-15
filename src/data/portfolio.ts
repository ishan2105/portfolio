export const profile = {
  name: "Ishan Gupta",
  title: "Java Full-Stack Developer",
  location: "Indore, Madhya Pradesh, India",
  email: "ishang6664@gmail.com",
  phone: "8982147245",
  linkedin: "https://www.linkedin.com/in/ishan-gupta-3a33a1267/",
  github: "https://github.com/ishan2105",
  photo: "/images/ishan-portrait.jpg",
  resume: "/resume.pdf",
  summary:
    "I am an aspiring Software Engineer with expertise in Java, Spring Boot, React.js, MongoDB and REST APIs. I am passionate about building efficient web applications and solving real-world problems through technology.",
  brand: "ISHAN GUPTA — THE SERIES",
  tagline: "Building Digital Experiences Through Code.",
};

export const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    specialization: "Artificial Intelligence & Machine Learning",
    school: "Oriental Institute of Science & Technology, Bhopal",
    duration: "2022–2026",
  },
  {
    degree: "Class XII",
    school: "DAV ACC Public School, Kymore",
    duration: "2022",
  },
  {
    degree: "Class X",
    school: "DAV ACC Public School, Kymore",
    duration: "2020",
  },
];

export const seasons = [
  {
    number: "01",
    title: "THE FOUNDATION",
    label: "Season 01",
    text: "B.Tech in Computer Science & Engineering with Artificial Intelligence and Machine Learning specialization at Oriental Institute of Science & Technology, Bhopal.",
  },
  {
    number: "02",
    title: "LEARNING THROUGH CODE",
    label: "Season 02",
    text: "Building web applications using Java, Spring Boot, React.js, JavaScript and MongoDB.",
  },
  {
    number: "03",
    title: "INDUSTRY EXPERIENCE",
    label: "Season 03",
    text: "Internship at Datamatrix Technologies, working with financial datasets and focusing on accuracy, consistency and data quality.",
  },
  {
    number: "04",
    title: "LEADERSHIP & EVENTS",
    label: "Season 04",
    text: "Marketing Lead for TEDx Oriental 2024, Event & Marketing Head at AI Club and Organizer of TEDx Oriental 2026.",
  },
  {
    number: "05",
    title: "THE NEXT CHAPTER",
    label: "Season 05",
    text: "Continuously developing my technical abilities and working towards building meaningful software products.",
  },
];

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  year: string;
  genre: string;
  category: string;
  type: string;
  role: string;
  logline: string;
  description: string;
  overview: string;
  problem?: string;
  solution?: string;
  myRole: string;
  contribution: string;
  features: string[];
  stack: string[];
  technologies: string[];
  build: string[];
  workflow?: string[];
  coverImage: string;
  screenshots: ProjectScreenshot[];
  github?: string;
  liveDemo?: string;
  live?: string;
  date: string;
  art: string;
  palette: {
    from: string;
    via: string;
    to: string;
    accent: string;
  };
};

export const projects: Project[] = [
  {
    id: "talent-hire",
    slug: "talent-hire",
    title: "Talent Hire",
    year: "2025",
    genre: "AI-Assisted Recruitment Platform",
    category: "AI-Assisted Recruitment Platform",
    type: "Team Project",
    role: "Frontend Developer",
    logline:
      "A recruitment platform that simplifies applications and supports interview preparation.",
    date: "2025",
    description:
      "Talent Hire is a recruitment platform designed to simplify job applications and support candidates in career preparation.",
    overview:
      "Talent Hire brings job applications, resume preparation and mock interview practice into one recruitment-focused web experience.",
    problem:
      "Candidates often move between disconnected tools for applications, resume feedback and interview practice.",
    solution:
      "The application provides a single dashboard for resume upload, role-based mock interviews and interview feedback.",
    myRole: "Frontend Developer",
    contribution:
      "My primary contribution was the React.js frontend: building the dashboard and responsive user flows, including resume upload, mock interviews and feedback-history interfaces, and connecting them to the team's backend services.",
    features: [
      "User registration and login",
      "Dashboard navigation",
      "Resume upload interface",
      "Resume-based mock interview flow",
      "Interview feedback history",
      "Responsive frontend experience",
    ],
    stack: ["React.js", "HTML", "CSS", "Java", "Spring Boot", "MongoDB", "REST APIs"],
    technologies: ["Java", "Spring Boot", "React.js", "MongoDB", "REST APIs"],
    build: ["React.js interface", "Resume and interview workflows", "Spring Boot API integration", "MongoDB-backed team services"],
    workflow: ["Discover the candidate journey", "Build the React interface", "Integrate REST APIs", "Test the application flows"],
    coverImage: "",
    screenshots: [],
    github: "https://github.com/ishan2105/talent-hire",
    art: "talent",
    palette: { from: "#0d1c35", via: "#123b67", to: "#07090f", accent: "#ef4458" },
  },
  {
    id: "smart-education",
    slug: "smart-education",
    title: "Smart Education Software",
    year: "2025",
    genre: "Educational Web Application",
    category: "Educational Web Application",
    type: "Academic Minor Project",
    role: "Full-Stack Development",
    logline:
      "A learning platform for course discovery, quizzes, notes and study resources.",
    date: "May 2025",
    description:
      "A web-based learning platform designed to improve digital education and provide an interactive learning experience.",
    overview:
      "Smart Education Software is a static-to-dynamic learning experience that organizes courses, quizzes, notes and subject resources in a responsive interface.",
    problem:
      "Learners need course material, self-assessment and study notes to be easy to discover in one place.",
solution:
      "The project connects a course dashboard with subject pages, quiz interactions and downloadable-style learning notes.",
    myRole: "Full-Stack Development",
    contribution:
      "Built and integrated portions of the user interface, course navigation and quiz/notes experiences alongside the project's learning content.",
    features: [
      "Course listing",
      "Course registration form",
      "Subject course pages",
      "Interactive quiz interface",
      "Organized learning notes",
      "Responsive learning dashboard",
    ],
    stack: ["Java", "Spring Boot", "React.js", "REST APIs"],
    technologies: ["Java", "Spring Boot", "React.js", "REST APIs"],
    build: ["Learning dashboard", "Course discovery", "Quiz interactions", "Study notes"],
    workflow: ["Choose a course", "Explore course modules", "Practice through quizzes", "Review notes"],
    coverImage: "",
    screenshots: [],
    github: "https://github.com/ishan2105/smart-education-software",
    art: "education",
    palette: { from: "#10251d", via: "#176b50", to: "#070a08", accent: "#58d68d" },
  },
  {
    id: "personal-blog",
    slug: "personal-blog-platform",
    title: "Personal Blog Platform",
    year: "2026",
    genre: "Blogging Web Application",
    category: "Blogging Web Application",
    type: "Personal Project",
    role: "Full-Stack Development",
    logline:
      "A full-stack blog experience for publishing, browsing and discussing posts.",
    date: "January 2026",
    description:
      "A modern full-stack blogging platform for publishing and managing posts, profiles and comments.",
    overview:
      "The latest blog implementation is a Next.js application with MongoDB-backed post, user and comment management.",
    problem:
      "A personal publishing experience needs simple content creation while still supporting discovery and community discussion.",
solution:
      "The platform combines a responsive editorial feed with post creation, dashboards, user profiles and comment interactions.",
    myRole: "Full-Stack Development",
    contribution:
      "Developed the full-stack project experience across Next.js interfaces and data-backed CRUD workflows for posts, users and comments.",
    features: [
      "Post creation and editing",
      "Post browsing and search",
      "Post deletion",
      "User registration",
      "Comment management",
      "Responsive dashboard and profile views",
    ],
    stack: ["Next.js", "React", "TypeScript", "Prisma", "MongoDB", "Tailwind CSS"],
    technologies: ["Next.js", "React", "TypeScript", "Prisma", "MongoDB", "Tailwind CSS"],
    build: ["Editorial feed", "Post CRUD", "Comment system", "Prisma and MongoDB models"],
    workflow: ["Register or sign in", "Create a post", "Browse the feed", "Engage through comments"],
    coverImage: "",
    screenshots: [],
    github: "https://github.com/ishan2105/new-blog-platform",
    art: "blog",
    palette: { from: "#32210f", via: "#8a5a28", to: "#090806", accent: "#dba85b" },
  },
  {
    id: "my-crud-app",
    slug: "my-crud-app",
    title: "My CRUD App",
    year: "2025",
    genre: "Full-Stack Web Application",
    category: "Full-Stack Web Application",
    type: "Individual Project",
    role: "Full-Stack Developer",
    logline:
      "A modern user-record manager built with Next.js, Prisma and MongoDB.",
    date: "2025",
    description:
      "An individual CRUD application developed to create, view, update and delete user records using modern web technologies.",
    overview:
      "My CRUD App demonstrates an end-to-end full-stack workflow for managing user records through a polished dashboard.",
    problem:
      "Beginners and small applications need a clear example of how a web interface communicates with database-backed APIs.",
solution:
      "The app provides a single responsive interface for adding, editing, listing and deleting records with immediate UI updates.",
    myRole: "Full-Stack Developer",
    contribution:
      "Individually implemented the Next.js interface, API routes, Prisma data models and MongoDB-backed create, read, update and delete operations.",
    features: [
      "Create user records",
      "View user records",
      "Update existing records",
      "Delete records",
      "MongoDB database integration",
      "Responsive Tailwind interface",
    ],
    stack: ["Next.js", "React", "TypeScript", "MongoDB", "Prisma", "Tailwind CSS"],
    technologies: ["Next.js", "React", "TypeScript", "MongoDB", "Prisma", "Tailwind CSS"],
    build: ["Responsive dashboard", "Record form", "API routes", "Prisma and MongoDB integration"],
    workflow: ["Open the dashboard", "Create a record", "Review user data", "Edit or delete as needed"],
    coverImage: "",
    screenshots: [],
    github: "https://github.com/ishan2105/my-crud-app",
    liveDemo: "https://my-crud-app-tau.vercel.app",
    live: "https://my-crud-app-tau.vercel.app",
    art: "crud",
    palette: { from: "#1a1736", via: "#5147a8", to: "#080810", accent: "#9d91ff" },
  },
];

export const skillCategories = [
  { title: "Programming", items: ["Java", "JavaScript", "AI & ML (Learning)"] },
  { title: "Frontend", items: ["React.js", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Backend", items: ["Spring Boot", "REST APIs"] },
  { title: "Database", items: ["MongoDB", "DBMS", "SQL (Basics)"] },
  {
    title: "Developer Tools",
    items: ["Git", "GitHub", "Canva", "Generative AI Tools"],
  },
  {
    title: "Testing Fundamentals",
    items: [
      "Manual Testing",
      "Functional Testing",
      "Regression Testing",
      "Smoke Testing",
      "SDLC",
      "STLC",
    ],
  },
];

export const experience = [
  {
    kind: "EXPERIENCE",
    company: "LanceSoft Inc.",
    role: "Management Trainee",
    duration: "June 2026 – Present",
    points: [
      "Worked with ATS, CRM and database systems to manage and track candidate data efficiently.",
      "Utilized AI-powered tools and automation platforms to streamline recruitment workflows.",
      "Performed data validation, reporting and analysis to ensure data accuracy and process efficiency.",
      "Worked with digital platforms and internal systems to support process optimization and reporting.",
    ],
  },
  {
    kind: "INTERNSHIP",
    company: "Datamatrix Technologies",
    role: "Data Manual Monitor Intern",
    duration: "July 2025 – August 2025",
    points: [
      "Ensured accuracy, consistency and timely updates of financial datasets.",
      "Collaborated with the team to validate and maintain high-quality data for global clients.",
    ],
  },
];

export const leadership = [
  {
    title: "TEDx ORIENTAL 2024",
    role: "Marketing Lead",
    text: "Marketing leadership across promotion, coordination and event communication.",
  },
  {
    title: "TEDx ORIENTAL 2026",
    role: "Organizer",
    text: "End-to-end event planning, team coordination, workflow management and event execution.",
  },
  {
    title: "AI CLUB — OIST",
    role: "Event & Marketing Head",
    duration: "January 2025 – Present",
    text: "Conducted a Gen-AI Tools Workshop in May 2025 and coordinated student-focused initiatives, events and marketing.",
  },
  {
    title: "PIXELA — COLLEGE MEDIA TEAM",
    role: "Member",
    duration: "April 2023 – Present",
    text: "Supported creative media and college community activities.",
  },
];
