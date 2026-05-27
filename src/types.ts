export interface Skill {
  name: string;
  category: "Languages" | "Core Tech" | "Cybersecurity" | "Tools & Systems";
  level: number; // 1-5 scale for visual indicators
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  bullets: string[];
  type: "internship" | "leadership";
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  location: string;
  details?: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string; // "Native" or "Fluent"
  rating: number; // 1-5 scale
}

export interface AchievementItem {
  title: string;
  description: string;
  tag: string;
}

export interface Project {
  title: string;
  category: "cybersecurity" | "creative" | "development";
  description: string;
  tech: string[];
  features: string[];
  link?: string;
  github?: string;
}
