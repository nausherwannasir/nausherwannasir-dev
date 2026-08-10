import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

const socials = [
  { key: "github", label: "GitHub", href: site.socials.github },
  { key: "linkedin", label: "LinkedIn", href: site.socials.linkedin },
  { key: "twitter", label: "X", href: site.socials.twitter },
];

// Pink closes the page the way it opened it. Small text takes the deep brown,
// since cream on pink is far too low-contrast to read at this size.
export function Contact() {
  return (
    <section
      id="contact"
      className="band-pink scroll-mt-24 py-24 text-ink sm:py-32"
    >
      <div className="shell text-center">
        <Reveal>
          <h2 className="wordmark text-display !text-cream">say hello.</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href={`mailto:${site.email}`}
            className="mt-10 inline-block text-lg font-medium text-ink underline decoration-2 underline-offset-[6px] transition-opacity hover:opacity-70 sm:text-2xl"
          >
            {site.email}
          </a>
          <p className="zine-body mt-4 text-ink/70">{site.location}</p>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {socials.map(({ key, label, href }) =>
              href ? (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill pill-ink"
                >
                  {label}
                </a>
              ) : null
            )}
            {site.resumeUrl && (
              <a href={site.resumeUrl} className="pill pill-ink">
                Résumé
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
