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
        "group relative flex flex-col overflow-hidden rounded-[var(--radius)] border-2 border-border bg-cream",
        "transition-[transform,border-color] duration-500 ease-out-expo",
        "hover:-translate-y-1 hover:border-red"
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-paper-2",
          size === "large" ? "aspect-[16/10]" : "aspect-[16/11]"
        )}
      >
        {project.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnail}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          <div className="zine-body flex h-full w-full items-center justify-center text-ink-faint">
            {project.title}
          </div>
        )}
        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-cream bg-cream/85 transition-colors duration-500 group-hover:border-red group-hover:bg-red">
          <ArrowUpRight className="h-4 w-4 text-ink transition-colors duration-500 group-hover:text-cream" />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3
            className={cn(
              "section-title transition-opacity group-hover:opacity-70",
              size === "large" ? "text-3xl sm:text-4xl" : "text-2xl"
            )}
          >
            {project.title}
          </h3>
          <span className="label shrink-0">{project.year}</span>
        </div>
        <p className="zine-body text-ink">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-[10px] uppercase tracking-[0.14em] text-ink-faint"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
