// ============================================================
// EXPERIENCE, SKILLS & EDUCATION
// Single source of truth for the resume content rendered on the
// home page. Dates are display strings — nothing here is parsed.
// ============================================================

export type Role = {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    company: "Symmetry Polymers",
    role: "Trade Coordinator (Contract)",
    location: "Remote",
    period: "Aug 2025 – Present",
    bullets: [
      "Brokered 6 international container shipments of PVC polymers between suppliers and buyers across the US, Thailand, Singapore, and the UK, totalling approximately $300K in transaction value.",
      "Sourced and connected buyers and sellers in international markets, managing order communication from first contact through deposit on orders of $50–60K per container.",
      "Handled deposit collection and payment coordination between counterparties, resolving shipment and communication issues across multiple time zones.",
    ],
  },
  {
    company: "Centre de services scolaire Marie-Victorin",
    role: "IT Support Volunteer",
    location: "Longueuil, QC",
    period: "Feb 2026 – Jun 2026",
    bullets: [
      "Provided desktop support, performing Windows OS updates and routine system maintenance on classroom desktops and laptops across the school.",
      "Diagnosed and resolved connectivity failures between teacher laptops and SMART interactive whiteboards, restoring classroom AV setups for staff in a French-language school board.",
    ],
  },
  {
    company: "AirFler",
    role: "Frontend Developer",
    location: "Remote, Canada",
    period: "Jan 2025 – May 2025",
    bullets: [
      "Rebuilt the company landing page in React and TypeScript, raising user engagement 40% across 15,000+ monthly visitors from 12 countries.",
      "Pushed the Google Lighthouse performance score past 95 with code-splitting, image optimization, and lazy loading.",
      "Added live chat, lead-capture forms, and a PostgreSQL inventory system on a Node.js/Express backend, with AWS and Grafana monitoring wired through GitHub Actions for real-time alerts.",
    ],
  },
  {
    company: "University of New Brunswick",
    role: "Residence Assistant",
    location: "Fredericton, NB",
    period: "Aug 2023 – Dec 2024",
    bullets: [
      "Served as 24/7 first responder for 150+ residents, de-escalating conflicts and tracking 12+ maintenance issues per month to closure under standard operating procedures.",
      "Planned and ran 16+ community events end to end, from budgeting and logistics to day-of execution, raising participation 44%.",
    ],
  },
  {
    company: "The UPS Store",
    role: "IT Support Specialist",
    location: "Saint John, NB",
    period: "Nov 2022 – Jun 2023",
    bullets: [
      "Wrote the store's troubleshooting guides and standard operating procedures, a process-improvement effort that cut average ticket resolution time 35%.",
      "Delivered help desk, service desk, and desktop support to walk-in customers and B2B clients, diagnosing hardware, network, and POS terminal failures across Windows and Linux.",
      "Ran B2B packaging and printing jobs from client brief to finished output, coordinating timelines and requirements with business customers.",
    ],
  },
];

export type SkillGroup = { label: string; items: string };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: "Python, TypeScript, JavaScript, C/C++, Bash, SQL, Java",
  },
  {
    label: "Frontend",
    items: "React, React Native, Next.js, Tailwind, Bootstrap, HTML/CSS",
  },
  {
    label: "Backend",
    items: "Node.js, Express, FastAPI, Flask, REST APIs, PostgreSQL, MySQL, Redis",
  },
  {
    label: "Cloud & DevOps",
    items: "AWS, Docker, GitHub Actions, Grafana, Linux, Git, Pandas",
  },
  {
    label: "AI & Machine Learning",
    items: "Computer vision (U2-Net), CLIP embeddings, Pinecone, Gemini, MediaPipe",
  },
  {
    label: "IT & Systems",
    items:
      "Windows 10/11, Active Directory, TCP/IP, DNS, DHCP, Microsoft 365, help desk ticketing",
  },
];

export type Credential = { title: string; detail: string; meta: string };

export const education: Credential[] = [
  {
    title: "University of New Brunswick",
    detail: "Bachelor of Computer Science, Minor in Administration",
    meta: "May 2025 · Fredericton, NB",
  },
  {
    title: "Francisation Québec",
    detail: "French Language Program — Niveau 3 completed",
    meta: "2025–2026 · Québec",
  },
];

export const certifications: string[] = [
  "Google Project Management",
  "Google Cybersecurity Professional",
  "IBM Cybersecurity Analyst",
];

export const languagesSpoken =
  "English (fluent), Urdu (fluent), Punjabi (fluent), French (conversational)";
