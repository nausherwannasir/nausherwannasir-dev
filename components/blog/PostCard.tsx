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
        className="group flex flex-col gap-3 rounded-[var(--radius)] border-2 border-border bg-cream p-6 transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-red"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="label">{post.category}</span>
          <span className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
            {formatDate(post.date)}
          </span>
        </div>
        <h3 className="section-title text-2xl transition-opacity group-hover:opacity-70">
          {post.title}
        </h3>
        <p className="zine-body text-ink">{post.excerpt}</p>
        <span className="mt-2 text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          {post.readingTime} min read
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid grid-cols-1 gap-3 py-8 md:grid-cols-[140px_1fr_auto] md:items-baseline md:gap-8"
    >
      <span className="label pt-1">{formatDate(post.date)}</span>
      <div className="flex flex-col gap-2">
        <h3 className="section-title text-2xl transition-opacity group-hover:opacity-70 sm:text-3xl">
          {post.title}
        </h3>
        <p className="zine-body max-w-2xl text-ink">{post.excerpt}</p>
        <div className="mt-1 flex items-center gap-3">
          <span className="label">{post.category}</span>
          <span className="text-ink-faint">·</span>
          <span className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
            {post.readingTime} min read
          </span>
        </div>
      </div>
      <ArrowUpRight className="hidden h-5 w-5 self-center text-ink-faint transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red md:block" />
    </Link>
  );
}
