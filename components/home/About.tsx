import { certifications, education, languagesSpoken } from "@/lib/experience";
import { Reveal } from "@/components/ui/Reveal";
import { NowPlaying } from "@/components/home/NowPlaying";

export function About() {
  return (
    <section id="about" className="band-paper-2 scroll-mt-24 py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <h2 className="section-title text-display-sm">About me</h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* ---------- SCRIPT ASIDES ---------- */}
          <Reveal>
            <div className="flex flex-col items-start gap-5">
              <div className="bubble w-60">
                <span className="script text-xl">restoring a car, slowly</span>
              </div>
              <div className="bubble ml-10 w-64">
                <span className="script text-xl">
                  and snowboarding, mostly upright
                </span>
              </div>

              <div className="mt-4 w-full max-w-sm">
                <NowPlaying />
              </div>
            </div>
          </Reveal>

          {/* ---------- COLUMNS ---------- */}
          <div className="grid gap-10 sm:grid-cols-3">
            <Reveal>
              <p className="zine-body">
                A comp sci grad with a stubborn streak. If you want someone who
                will rewrite the whole thing at 1 AM because the loading state
                felt wrong — you found him.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="label mb-3">Studied</p>
              {education.map((item) => (
                <div key={item.title} className="mb-5">
                  <p className="zine-body font-semibold">{item.title}</p>
                  <p className="zine-body text-ink-soft">{item.detail}</p>
                  <p className="zine-body text-ink-faint">{item.meta}</p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.16}>
              <p className="label mb-3">Certified</p>
              <p className="zine-body text-ink-soft">
                {certifications.join(" · ")}
              </p>

              <p className="label mb-3 mt-6">Speaks</p>
              <p className="zine-body text-ink-soft">{languagesSpoken}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
