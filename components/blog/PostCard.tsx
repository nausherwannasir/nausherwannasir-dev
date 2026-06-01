import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type PostMeta } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";

export function PostCard({
  post,
  variant = "row",
}: {
  post: PostMeta;
  variant?: "row" | "compact";
}) {
  if (variant === "compact") {
    return (
      <Link
        href={`/blog/${post.slug}`}
        className="group flex flex-col gap-3 rounded-[var(--radius)] border border-border bg-surface p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-faint"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            {post.category}
          </span>
          <span className="label">{formatDate(post.date)}</span>
        </div>
        <h3 className="font-display text-2xl leading-tight tracking-tight transition-colors group-hover:text-accent">
          {post.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted">{post.excerpt}</p>
        <span className="label mt-2">{post.readingTime} min read</span>
      </Link>
    );
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid grid-cols-1 gap-3 border-t border-border py-8 transition-colors duration-300 hover:border-faint md:grid-cols-[140px_1fr_auto] md:items-baseline md:gap-8"
    >
      <span className="label pt-1">{formatDate(post.date)}</span>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-2xl leading-tight tracking-tight transition-colors duration-300 group-hover:text-accent sm:text-3xl">
          {post.title}
        </h3>
        <p className="max-w-2xl leading-relaxed text-muted">{post.excerpt}</p>
        <div className="mt-1 flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            {post.category}
          </span>
          <span className="text-faint">/</span>
          <span className="label">{post.readingTime} min read</span>
        </div>
      </div>
      <ArrowUpRight className="hidden h-5 w-5 self-center text-faint transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent md:block" />
    </Link>
  );
}
