export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  category: 'Cloud Infrastructure' | 'Containerization' | 'IaC' | 'Automation & IoT' | 'All';
  metrics?: { label: string; value: string }[];
  architectureDiagram?: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Internship' | 'Contract';
  bullets: string[];
  technologies: string[];
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location?: string;
  score: string;
  coursework?: string[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0-100
    category: string;
    badge: string;
    isPrimary?: boolean;
  }[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  description: string;
  badgeType: 'AWS' | 'DevOps' | 'Code' | 'IoT';
  credentialLink?: string;
}

export interface RecruiterSummary {
  headline: string;
  targetRoles: string[];
  experienceLevel: string;
  locationPreferences: string;
  noticePeriod: string;
  keyDifferentiators: string[];
  topSkills: string[];
}

export interface PersonalInfo {
  name: string;
  role: string;
  titles: string[];
  tagline: string;
  bio: string[];
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  availability: string;
  recruiterSummary: RecruiterSummary;
  metrics: {
    label: string;
    value: string;
    description: string;
  }[];
}
