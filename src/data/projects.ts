import type { Project } from "@/types";

/**
 * Featured projects.
 *
 * Only verified information is included. `liveUrl` and `repoUrl` are left
 * null where no verified link exists — the UI shows a "Coming soon" state
 * instead of a broken link. Replace placeholders with real screenshots and
 * URLs when available.
 */
export const projects: Project[] = [
  {
    slug: "thespian-track",
    name: "Thespian Track",
    tagline: "Theatre production management",
    description:
      "A theatre production management platform designed to help organize production activities, rehearsals and attendance in one workspace. I built it as a full-stack project, connecting a React interface to a Node and Express API backed by MongoDB.",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    image: "/images/Thespian Track Theatre Landing Page.png",
    liveUrl: "https://thespian-track-frontend.onrender.com",
    repoUrl: "https://github.com/Naomi12-chi/thespian-track.git",
  },
  {
    slug: "atelier-anya",
    name: "Atelier Anya",
    tagline: "Beauty retail e-commerce concept",
    description:
      "An e-commerce website I designed and developed for a beauty retail concept, covering the storefront experience and the product catalogue. I designed and built this site; I do not own or operate a store.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/images/ecommerce.png",
    liveUrl: "https://atelier-anya.onrender.com/",
    repoUrl: "https://github.com/Naomi12-chi/Atelier-Anya.git",
  },
  {
    slug: "new-nigeria-movement",
    name: "New Nigeria Movement",
    tagline: "NGO movement website",
    description:
      "A frontend website I developed for the New Nigeria Movement, an NGO. The project focuses on the interface and the browsing experience, presenting the movement and its message to visitors.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/images/newNigeria.png",
    liveUrl: "https://naomi12-chi.github.io/New-Nigeria/",
    repoUrl: "https://github.com/Naomi12-chi/New-Nigeria.git",
  },
];