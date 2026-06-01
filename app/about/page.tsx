import type { Metadata } from "next";
import { Download, Github, Linkedin, Twitter } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} — ${site.role}.`,
};

// TODO: verify and edit all of this content to match your story.
const skills = {
  Frontend: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  Backend: ["Node.js", "Python", "PostgreSQL", "REST APIs"],
  Tooling: ["Docker", "AWS", "Grafana", "Git"],
  Other: ["Google PM Cert", "Google Cybersecurity", "IBM Cybersecurity Analyst"],
};

const timeline = [
  {
    year: "2026",
    title: "Relocating to Toronto",
    body: "Moving as my fiancee begins her medical residency. Job searching across software engineering, frontend, and solutions roles.",
  },
  {
    year: "2025",
    title: "Frontend Developer, AirFler",
    body: "Built and shipped frontend features in React and TypeScript. Focused on performance and real, measurable improvements.",
  },
  {
    year: "2025",
    title: "B.Sc. Computer Science, University of New Brunswick",
    body: "Graduated with a minor in Administration. Spent a lot of it learning by building.",
  },
  {
    year: "2024",
    title: "IT Support Specialist, The UPS Store",
    body: "Cut ticket resolution time by writing clear SOPs and fixing the same problems at the source.",
  },
  {
    year: "2023",
    title: "Residence Assistant, UNB",
    body: "Supported 150+ residents over 17 months. Learned that most problems are people problems first.",
  },
];

const socialIcons = { github: Github, linkedin: Linkedin, twitter: Twitter };

export default function AboutPage() {
  return (
    <div className="shell py-20 sm:py-28">
      {/* Intro */}
      <section className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <span className="label">About</span>
          <h1 className="mt-4 font-display text-display-sm font-semibold leading-[0.98] tracking-tight">
            I&apos;m {site.shortName}. I like making
            <span className="text-accent"> useful things</span> and being honest about
            them.
          </h1>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m a software engineer and frontend developer. I care more about
              whether something works for real people than about whether it looks
              impressive on paper.
            </p>
            <p>
              This site exists for two reasons. One, to show the work I&apos;ve actually
              done, plainly and without buzzwords. Two, to write. I think out loud here
              about building, learning, and the messy parts in between.
            </p>
            <p>
              Right now I&apos;m learning French full time, job searching, and getting
              ready to move to Toronto. Outside of that you&apos;ll find me playing
              Rocket League, listening to music, or going down an AI rabbit hole and
              losing track of time.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            {site.resumeUrl && (
              <a
                href={site.resumeUrl}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-black transition-opacity hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" /> Resume
              </a>
            )}
            {Object.entries(site.socials).map(([key, url]) => {
              const Icon = socialIcons[key as keyof typeof socialIcons];
              if (!url || !Icon) return null;
              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={key}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-faint hover:text-text"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </Reveal>

        {/* Photo slot */}
        <Reveal delay={0.15}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] border border-border bg-surface">
            <Image
              src="/images/my-portrait.png"
              alt="Nausherwan Nasir"
              fill
              className="object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent" />
          </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section className="mt-28">
        <Reveal>
          <span className="label">Toolkit</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            What I work with
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skills).map(([group, items], i) => (
            <Reveal key={group} delay={i * 0.06} className="bg-surface p-6">
              <span className="label mb-4 block">{group}</span>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mt-28">
        <Reveal>
          <span className="label">The path so far</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Milestones
          </h2>
        </Reveal>
        <div className="mt-12 border-l border-border pl-8">
          {timeline.map((item, i) => (
            <Reveal key={i} delay={i * 0.05} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg" />
              <span className="label">{item.year}</span>
              <h3 className="mt-1 font-display text-2xl tracking-tight">{item.title}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
