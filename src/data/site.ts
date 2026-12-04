import type { NavItem, SocialLink } from "@/types";

/**
 * Central site configuration.
 *
 * Values marked with TODO are placeholders. Replace them with your real
 * details before deploying. No contact details or social URLs are invented.
 */
export const site = {
  brand: "ANYA.",
  fullName: "Omoba Naomi Chinemerem",
  title: "Full-Stack Software Engineer",
  location: "Nigeria",
  // TODO: replace with your real email address.
  email: "omobachinemerem@gmail.com",
  resumePath: "/documents/Omoba Naomi Chinemerem - Full Stack Developer Resume.docx",
  portrait: "/images/portrait.jpeg",
  socials: [
    // TODO: replace with your real GitHub profile URL.
    { label: "GitHub", href: "https://github.com/Naomi12-chi" },
    // TODO: replace with your real LinkedIn profile URL.
    { label: "LinkedIn", href: "https://linkedin.com/in/naomi-chinemerem" },
  ] as SocialLink[],
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];