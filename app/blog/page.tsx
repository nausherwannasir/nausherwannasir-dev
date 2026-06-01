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
    <div className="shell py-20 sm:py-28">
      <Reveal className="mb-12 max-w-3xl">
        <span className="label">Writing</span>
        <h1 className="mt-4 font-display text-display-sm font-semibold tracking-tight">
          The blog
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          A place to think out loud. Technical notes, lessons learned, milestones, and the
          occasional honest rant. No content calendar, no SEO theater.
        </p>
      </Reveal>

      <FilterableBlog posts={posts} categories={categories} />
    </div>
  );
}
