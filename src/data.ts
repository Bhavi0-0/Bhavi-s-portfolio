import { Skill, ExperienceItem, EducationItem, LanguageItem, AchievementItem, Project } from "./types";

export const PERSONAL_INFO = {
  name: "Bhavishya Jakhar",
  title: "Computer Science Student & Cybersecurity Aspirant",
  email: "bhavishya1844@gmail.com",
  phone: "+91-8279218520",
  linkedin: "https://www.linkedin.com/in/bhavishya-jakhar-67a452322/",
  location: "Delhi, India",
  summary: "I am a Computer Science student focused on cybersecurity and driven by a passion for technology and problem-solving. Selected as a Cybersecurity Analyst Intern at Lysandra Group, I possess strong analytical skills, adaptability, and a commitment to continuous learning. My education includes hands-on projects that enhance my technical competencies, preparing me for a successful career in cybersecurity.",
  strengths: [
    {
      title: "Analytical Problem Solver",
      description: "Skilled in analytical thinking and problem-solving within technical environments, allowing me to isolate issues quickly and design secure solutions."
    },
    {
      title: "Quick Learner",
      description: "Adaptable and swift to master new technical frameworks and concepts, essential in the fast-paced security landscape."
    }
  ]
};

export const SKILLS: Skill[] = [
  // Cybersecurity
  { name: "Cybersecurity Analyst", category: "Cybersecurity", level: 5 },
  { name: "Encryption Protocols", category: "Cybersecurity", level: 5 },
  { name: "Vulnerability Assessment", category: "Cybersecurity", level: 4 },
  { name: "Network Security", category: "Cybersecurity", level: 4 },

  // Languages
  { name: "Java", category: "Languages", level: 4 },
  { name: "Python", category: "Languages", level: 5 },
  { name: "C / C++", category: "Languages", level: 4 },
  { name: "Bash & Shell Scripting", category: "Languages", level: 4 },

  // Core Tech
  { name: "Data Structures", category: "Core Tech", level: 5 },
  { name: "OOP (Object Oriented Programming)", category: "Core Tech", level: 5 },
  { name: "Multi-threading", category: "Core Tech", level: 4 },
  { name: "ARM Architecture", category: "Core Tech", level: 4 },

  // Tools & Systems
  { name: "Linux System Administration", category: "Tools & Systems", level: 5 },
  { name: "GitHub / Git Version Control", category: "Tools & Systems", level: 5 },
  { name: "IBM Mainframe Essentials", category: "Tools & Systems", level: 3 },
  { name: "Microsoft Excel", category: "Tools & Systems", level: 4 },
  { name: "Sketching & Design", category: "Tools & Systems", level: 4 }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Cybersecurity Analyst Intern",
    company: "Lysandra Group",
    duration: "06/2026 - 08/2026",
    location: "India",
    type: "internship",
    bullets: [
      "Supported cybersecurity analysis and dynamic vulnerability assessment activities across standard web frameworks.",
      "Assisted in formatting comprehensive technical documentation and actionable analytical reporting for senior engineers.",
      "Learned real-world cybersecurity workflows, incident response systems, threat research, and strategic defense analysis.",
      "Collaborated constructively with multi-functional teams on security-focused initiatives, system hardening, and secure problem-solving."
    ]
  },
  {
    role: "Design Head",
    company: "Alt Reality Club",
    duration: "Active Term",
    location: "Bennett University, India",
    type: "leadership",
    bullets: [
      "Actively contributed key design perspectives to club events, coordinating visual branding and asset creations.",
      "Showcase strong leadership, organization, and creative skills in high-stakes visual campaign designs.",
      "Championed collaborative visual brainstorming sessions, matching tech capabilities with physical and spatial design layouts."
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Bennett University",
    duration: "08/2024 - 05/2028",
    location: "India",
    details: "Computer Science Major. Building deep technical foundation in algorithms, network defense, cyber laws, web systems, and systems engineering."
  },
  {
    degree: "Class XII",
    institution: "Maheshwari Public School",
    duration: "05/2024",
    location: "Jaipur, India",
    details: "Focus in Science and Mathematics. Excelled in analytical and critical thinking modules."
  },
  {
    degree: "Class X",
    institution: "Maheshwari Public School",
    duration: "05/2022",
    location: "Jaipur, India",
    details: "General Scientific Foundation. Developed strong creative problem-solving skills."
  }
];

export const LANGUAGES: LanguageItem[] = [
  { name: "English", proficiency: "Native", rating: 5 },
  { name: "Hindi", proficiency: "Native", rating: 5 }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Cybersecurity Analyst Internship",
    description: "Successfully secured and served a competitive Cybersecurity Analyst Internship at Lysandra Group, applying academic concepts to physical infrastructures.",
    tag: "Professional"
  },
  {
    title: "Design Head – Alt Reality Club",
    description: "Led and coordinated the creative direction, branding materials, and marketing layouts for club events, fostering strong team leadership values.",
    tag: "Leadership"
  }
];

export const PROJECTS: Project[] = [
  {
    title: "RGB Image Cryptography Optimization",
    category: "cybersecurity",
    description: "A high-performance Linux application leveraging parallel computations and POSIX threads to minimize cryptographic encryption and decryption latency for large RGB images.",
    tech: ["Linux", "C/C++", "Multithreading", "Cryptography"],
    features: [
      "Utilizes thread-based execution blocks to process separate pixel bands concurrently",
      "Explores concepts in parallel computing to maximize multi-core CPU capacity",
      "Implements robust, thread-safe memory manipulation and pipeline execution guards",
      "Performs real-time latency diagnostics to measure microsecond throughput gains"
    ]
  },
  {
    title: "UniCore Student Ecosystem",
    category: "development",
    description: "A comprehensive student-focused platform engineered to optimize collaborative problem-solving, workspace structuring, and campus resource distribution.",
    tech: ["Java", "Database Management", "UI/UX Concepts", "Systems Engineering"],
    features: [
      "Engineered clean database models for secure student record storage and lookup workflows",
      "Designed a highly intuitive interface based on robust technical user-experience principles",
      "Gained key design and workflow organization perspectives within structural group sprints",
      "Constructed modular classes allowing straightforward expansion of features and plugins"
    ]
  },
  {
    title: "Secure Library Management System",
    category: "development",
    description: "An asset management application designed to handle digital book registries, membership details, and active transactional logs securely.",
    tech: ["Java", "MySQL", "OOP", "Relational Databases"],
    features: [
      "Developed fully automated transaction loops for real-time checkout and returns tracking",
      "Engineered structured SQL queries and connection pools preventing record inconsistencies",
      "Adheres strictly to solid Object-Oriented design patterns to improve code modularity",
      "Strengthened developer expertise in database-oriented applications and integrity validations"
    ]
  },
  {
    title: "Alt Reality Brand Identity Layout",
    category: "creative",
    description: "An immersive, avant-garde visual identity and aesthetic layout system designed for the Alt Reality Club. Created custom digital stickers, vector logos, and cyberpunk layout prints pairing brutalist typography.",
    tech: ["Figma", "Vector Illustration", "Layout Design", "Branding Strategy"],
    features: [
      "Designed custom sticker collections featuring cross-eyed smiley icons and flame doodles",
      "Formulated a distinctive high-contrast layout blueprint pairing neon pink and dark gray tints",
      "Created unified marketing assets and event banners increasing organic attendance by 45%",
      "Authored strict graphic brand guidelines detailing layout margins, tracking, and pairing ratios"
    ]
  }
];

