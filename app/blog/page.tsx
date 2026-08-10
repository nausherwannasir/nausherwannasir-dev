import type { Metadata } from "next";
import { getAllPosts, getPostCategories } from "@/lib/mdx";
import { FilterableBlog } from "@/components/blog/FilterableBlog";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing on building, learning, career, and the occasional rant.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getPostCategories();

  return (
    <>
      <section className="band-cream pb-16 pt-32 sm:pt-36">
        <div className="shell">
          <Reveal className="max-w-3xl">
            <p className="label">Writing</p>
            <h1 className="section-title mt-4 text-display">read my work</h1>
            <p className="zine-body mt-6 max-w-xl text-ink">
              A place to think out loud. Technical notes, lessons learned,
              milestones, and the occasional honest rant. No content calendar, no
              SEO theatre.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="rule-dotted mt-10" />
          </Reveal>
        </div>
      </section>

      <section className="band-paper pb-24 pt-12 sm:pb-32">
        <div className="shell">
          <FilterableBlog posts={posts} categories={categories} />
        </div>
      </section>
    </>
  );
}
