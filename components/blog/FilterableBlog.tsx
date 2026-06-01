"use client";

import { useState } from "react";
import { type PostMeta } from "@/lib/mdx";
import { PostCard } from "@/components/blog/PostCard";
import { Tag } from "@/components/ui/Tag";

export function FilterableBlog({
  posts,
  categories,
}: {
  posts: PostMeta[];
  categories: string[];
}) {
  const [active, setActive] = useState<string>("All");
  const filtered =
    active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        <Tag as="button" active={active === "All"} onClick={() => setActive("All")}>
          All
        </Tag>
        {categories.map((cat) => (
          <Tag
            key={cat}
            as="button"
            active={active === cat}
            onClick={() => setActive(cat)}
          >
            {cat}
          </Tag>
        ))}
      </div>

      <div className="flex flex-col border-b border-border">
        {filtered.map((post) => (
          <PostCard key={post.slug} post={post} variant="row" />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-20 text-center font-mono text-muted">
          No posts under {active} yet.
        </p>
      )}
    </div>
  );
}
