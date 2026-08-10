import { Reveal } from "@/components/ui/Reveal";

/** Figures pulled from the resume bullets, stated once, loudly. */
const stats = [
  { value: "15,000+", label: "monthly visitors on the site I rebuilt" },
  { value: "$300K", label: "brokered across four countries" },
  { value: "35%", label: "faster average ticket resolution" },
  { value: "95+", label: "Lighthouse performance score" },
];

export function PinkBand() {
  return (
    <section className="band-red py-20 text-cream sm:py-28">
      <div className="shell">
        <Reveal>
          <h2 className="wordmark text-center text-display text-cream">
            the numbers.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.value} delay={i * 0.07}>
              <div className="text-center">
                <p className="wordmark keep-case text-4xl text-cream sm:text-5xl">
                  {stat.value}
                </p>
                <p className="zine-body mt-3 text-cream/80">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
