// ============================================================
// SITE CONFIG — edit this file to update site-wide info.
// ============================================================
export const site = {
  name: "Nausherwan Nasir",
  shortName: "Nash",
  // Used for SEO. Update if your production domain changes.
  url: "https://nausherwannasir.dev",
  role: "Software Engineer",
  // One-line statement used in the hero and meta description.
  tagline: "I build software that ships and holds up.",
  description:
    "Nausherwan Nasir — software engineer in Mississauga, ON. Full-stack web apps, APIs, and machine-learning tools, plus writing on the work in between.",
  location: "Mississauga, ON",
  email: "nausherwan436@gmail.com",
  socials: {
    github: "https://github.com/nausherwannasir", 
    linkedin: "https://www.linkedin.com/in/nausherwannasir", 
    twitter: "https://x.com/Nausherwan436", 
  },
  // Path to a resume PDF placed in /public. Set to null to hide the button.
  resumeUrl: "/nausherwan-nasir-resume.pdf",
};

// Header nav. Section links are absolute (`/#id`) so they still work from
// /blog and /work — the browser lands on the home page, then scrolls.
export const nav = [
  { label: "About me", href: "/#about" },
  { label: "Work", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
  { label: "Read", href: "/blog" },
];

// Full pages, listed in the footer sitemap.
export const pages = [
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export type Social = keyof typeof site.socials;
