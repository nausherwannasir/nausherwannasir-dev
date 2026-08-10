import type { Metadata } from "next";
import Image from "next/image";
import { Download, Github, Linkedin, Twitter } from "lucide-react";
import { site } from "@/lib/site";
import {
  certifications,
  education,
  experience,
  languagesSpoken,
  skills,
} from "@/lib/experience";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} — ${site.role}.`,
};

const socialIcons = { github: Github, linkedin: Linkedin, twitter: Twitter };

export default function AboutPage() {
  return (
    <>
      {/* ---------- INTRO ---------- */}
      <section className="band-cream pb-20 pt-32 sm:pt-36">
        <div className="shell grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <p className="label">About</p>
            <h1 className="section-title mt-4 text-display">
              i&apos;m {site.shortName.toLowerCase()}.
            </h1>

            <div className="zine-body mt-8 max-w-xl space-y-5 text-ink">
              <p>
                I&apos;m a software engineer. I care more about whether something
                works for real people than about whether it looks impressive on
                paper.
              </p>
              <p>
                This site exists for two reasons. One, to show the work
                I&apos;ve actually done, plainly and without buzzwords. Two, to
                write — I think out loud here about building, learning, and the
                messy parts in between.
              </p>
              <p>
                Outside of that: music production and audio engineering,
                restoring a car slowly, snowboarding mostly upright, and
                learning French.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              {site.resumeUrl && (
                <a
                  href={site.resumeUrl}
                  className="pill inline-flex items-center gap-2"
                >
                  <Download className="h-3.5 w-3.5" /> Résumé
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
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-red text-red transition-colors hover:bg-red hover:text-cream"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="warm-photo relative aspect-[4/5] overflow-hidden rounded-[var(--radius)] border-2 border-border bg-paper-2">
              <Image
                src="/images/my-portrait.png"
                alt={site.name}
                fill
                sizes="(max-width: 1024px) 100vw, 24rem"
                className="object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- TOOLKIT ---------- */}
      <section className="band-paper py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <p className="label">Toolkit</p>
            <h2 className="section-title mt-3 text-display-sm">
              what i work with
            </h2>
            <div className="rule-dotted my-10" />
          </Reveal>

          <div className="space-y-8">
            {skills.map((group, i) => (
              <Reveal key={group.label} delay={i * 0.04}>
                <div className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-8">
                  <p className="label pt-2">{group.label}</p>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.split(", ").map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PATH ---------- */}
      <section className="band-paper-2 py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <p className="label">The path so far</p>
            <h2 className="section-title mt-3 text-display-sm">milestones</h2>
            <div className="rule-dotted my-10" />
          </Reveal>

          {/* Driven off lib/experience.ts so it can never drift from the resume. */}
          <div className="border-l-2 border-red/30 pl-8">
            {experience.map((role, i) => (
              <Reveal
                key={role.company}
                delay={i * 0.04}
                className="relative pb-12 last:pb-0"
              >
                <span className="absolute -left-[calc(2rem+5px)] top-2 h-2.5 w-2.5 rounded-full bg-red" />
                <p className="label">{role.period}</p>
                <h3 className="section-title mt-1 text-2xl">{role.company}</h3>
                <p className="zine-body mt-1 font-semibold">{role.role}</p>
                <p className="zine-body mt-2 max-w-xl text-ink-soft">
                  {role.bullets[0]}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CREDENTIALS ---------- */}
      <section className="band-cream py-20 sm:py-24">
        <div className="shell grid gap-12 sm:grid-cols-3">
          <Reveal>
            <p className="label mb-4">Studied</p>
            {education.map((item) => (
              <div key={item.title} className="mb-5">
                <p className="zine-body font-semibold">{item.title}</p>
                <p className="zine-body text-ink-soft">{item.detail}</p>
                <p className="zine-body text-ink-faint">{item.meta}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.06}>
            <p className="label mb-4">Certified</p>
            <p className="zine-body text-ink-soft">
              {certifications.join(" · ")}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="label mb-4">Speaks</p>
            <p className="zine-body text-ink-soft">{languagesSpoken}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
