// ============================================================
// SITE CONFIG — edit this file to update site-wide info.
// ============================================================
export const site = {
  name: "Nausherwan Nasir",
  shortName: "Nash",
  // Used for SEO. Update if your production domain changes.
  url: "https://nausherwannasir.dev",
  role: "Software Engineer & Frontend Developer",
  // One-line statement used in the hero and meta description.
  tagline: "I build things. I write about them.",
  description:
    "Nausherwan Nasir (Nash) — software engineer and frontend developer. Projects, case studies, and writing on building, learning, and the work in between.",
  location: "Brossard, QC \u2192 Toronto, ON",
  email: "hello@nausherwannasir.dev", // TODO: replace with your real contact email
  socials: {
    github: "https://github.com/nausherwannasir", 
    linkedin: "https://www.linkedin.com/in/nausherwannasir", 
    twitter: "https://x.com/Nausherwan436", 
  },
  // Path to a resume PDF placed in /public. Set to null to hide the button.
  resumeUrl: "/nausherwan-nasir-resume.pdf",
};

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export type Social = keyof typeof site.socials;
