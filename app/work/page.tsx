import type { Metadata } from "next";
import { getAllProjects, getProjectTags } from "@/lib/mdx";
import { FilterableWork } from "@/components/ui/FilterableWork";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects, case studies, and things built along the way.",
};

export default function WorkPage() {
  const projects = getAllProjects();
  const tags = getProjectTags();

  return (
    <div className="shell py-20 sm:py-28">
      <Reveal className="mb-16 max-w-3xl">
        <span className="label">Portfolio</span>
        <h1 className="mt-4 font-display text-display-sm font-semibold tracking-tight">
          Selected work
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          A mix of shipped products, side projects, and experiments. Some are polished,
          some are honest works in progress. All of them taught me something.
        </p>
      </Reveal>

      <FilterableWork projects={projects} tags={tags} />
    </div>
  );
}
