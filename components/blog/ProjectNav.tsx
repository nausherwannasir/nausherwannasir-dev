import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ProjectMeta } from "@/lib/mdx";

export function ProjectNav({
  prev,
  next,
}: {
  prev: ProjectMeta | null;
  next: ProjectMeta | null;
}) {
  return (
    <div className="mt-24 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius)] border border-border bg-border sm:grid-cols-2">
      {prev ? (
        <Link
          href={`/work/${prev.slug}`}
          className="group flex flex-col gap-2 bg-surface p-7 transition-colors hover:bg-surface-2"
        >
          <span className="label flex items-center gap-2">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Previous
          </span>
          <span className="font-display text-2xl tracking-tight group-hover:text-accent">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div className="bg-surface p-7" />
      )}
      {next ? (
        <Link
          href={`/work/${next.slug}`}
          className="group flex flex-col items-end gap-2 bg-surface p-7 text-right transition-colors hover:bg-surface-2"
        >
          <span className="label flex items-center gap-2">
            Next
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="font-display text-2xl tracking-tight group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      ) : (
        <div className="bg-surface p-7" />
      )}
    </div>
  );
}
