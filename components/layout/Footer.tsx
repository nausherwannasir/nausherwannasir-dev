import Link from "next/link";
import { pages, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative z-10 bg-ink text-paper">
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-6">
        <span className="zine-body text-paper/70">
          &copy; {new Date().getFullYear()} {site.name} — {site.location}
        </span>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
          {pages.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="zine-body text-paper/70 transition-colors hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="zine-body text-paper/70 transition-colors hover:text-paper"
          >
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
