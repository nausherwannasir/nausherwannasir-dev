import { skills } from "@/lib/experience";
import { Reveal } from "@/components/ui/Reveal";
import { ScratchSkills } from "@/components/home/ScratchSkills";

export function Skills() {
  return (
    <section id="skills" className="band-paper scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <h2 className="section-title text-display-sm">what i work with</h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="rule-dotted my-10" />
        </Reveal>

        <Reveal delay={0.1}>
          <ScratchSkills>
            <div className="space-y-8">
              {skills.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-8"
                >
                  <p className="label pt-2">{group.label}</p>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.split(", ").map((item) => (
                      <span key={item} className="pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScratchSkills>
        </Reveal>
      </div>
    </section>
  );
}
