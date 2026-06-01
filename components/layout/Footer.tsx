import Link from "next/link";
import { nav, site } from "@/lib/site";

const socialLabels: Record<string, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  twitter: "Twitter / X",
};

export function Footer() {
  return (
    <footer className="relative z-10 mt-32 border-t border-border">
      <div className="shell py-16 sm:py-24">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="font-display text-5xl font-semibold tracking-tight sm:text-6xl"
            >
              Let&apos;s talk
              <span className="text-accent">.</span>
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="hover-line mt-6 inline-block text-muted hover:text-text"
            >
              {site.email}
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="label mb-2">Sitemap</span>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover-line w-fit text-muted hover:text-text"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="label mb-2">Elsewhere</span>
            {Object.entries(site.socials).map(([key, url]) =>
              url ? (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-line w-fit text-muted hover:text-text"
                >
                  {socialLabels[key] ?? key}
                </a>
              ) : null
            )}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-border pt-8 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono">
            &copy; {new Date().getFullYear()} {site.name}
          </span>
          <span className="font-mono">{site.location}</span>
          <span className="font-mono">Built with Next.js &amp; too much coffee</span>
        </div>
      </div>
    </footer>
  );
}
