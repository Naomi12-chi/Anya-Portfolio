export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl?: string | null;
  repoUrl?: string | null;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  kind: "education" | "development";
  title: string;
  organization: string;
  period?: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
}