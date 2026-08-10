import { experience } from "@/lib/experience";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      {experience.map((role, i) => (
        <div
          key={role.company}
          className={i % 2 === 1 ? "band-paper-2" : "band-paper"}
        >
          <div className="shell py-20 sm:py-24">
            <Reveal>
              <p className="label text-center">Work ex {i + 1}</p>
              <h3 className="section-title mt-3 text-center text-display">
                {role.company}
              </h3>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rule-dotted my-10" />
            </Reveal>

            <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
              <Reveal delay={0.1}>
                <p className="zine-body font-bold">{role.role}</p>
                <p className="zine-body mt-2 text-ink-soft">{role.period}</p>
                <p className="zine-body text-ink-soft">{role.location}</p>
              </Reveal>

              <Reveal delay={0.16}>
                <ul className="space-y-5">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="zine-body relative pl-6">
                      <span className="absolute left-0 top-[0.5em] h-[6px] w-[6px] rounded-full bg-accent" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
