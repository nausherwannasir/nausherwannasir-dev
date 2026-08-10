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
    <>
      <section className="band-cream pb-16 pt-32 sm:pt-36">
        <div className="shell">
          <Reveal className="max-w-3xl">
            <p className="label">Portfolio</p>
            <h1 className="section-title mt-4 text-display">things i built</h1>
            <p className="zine-body mt-6 max-w-xl text-ink">
              A mix of shipped products, side projects, and experiments. Some are
              polished, some are honest works in progress. All of them taught me
              something.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="rule-dotted mt-10" />
          </Reveal>
        </div>
      </section>

      <section className="band-paper pb-24 pt-12 sm:pb-32">
        <div className="shell">
          <FilterableWork projects={projects} tags={tags} />
        </div>
      </section>
    </>
  );
}
