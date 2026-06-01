import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type ProjectMeta } from "@/lib/mdx";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  size = "default",
}: {
  project: ProjectMeta;
  size?: "large" | "default" | "small";
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[var(--radius)] border border-border bg-surface",
        "transition-[transform,border-color,box-shadow] duration-500 ease-out-expo",
        "hover:-translate-y-1 hover:border-accent-dim hover:shadow-[0_0_0_1px_var(--accent-dim),0_24px_60px_-30px_rgba(200,250,75,0.25)]"
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-bg",
          size === "large" ? "aspect-[16/10]" : "aspect-[16/11]"
        )}
      >
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-faint font-mono text-sm">
            {project.title}
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg/80 backdrop-blur-sm transition-all duration-500 group-hover:border-accent group-hover:bg-accent">
          <ArrowUpRight className="h-4 w-4 text-text transition-colors duration-500 group-hover:text-black" />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3
            className={cn(
              "font-display leading-none tracking-tight",
              size === "large" ? "text-3xl sm:text-4xl" : "text-2xl"
            )}
          >
            {project.title}
          </h3>
          <span className="label shrink-0">{project.year}</span>
        </div>
        <p className="text-muted leading-relaxed">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
