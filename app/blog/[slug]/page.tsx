import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft } from "lucide-react";
import {
  getAllPosts,
  getPostBySlug,
  getTableOfContents,
} from "@/lib/mdx";
import { mdxOptions } from "@/lib/mdx-options";
import { mdxComponents } from "@/components/blog/MDXComponents";
import { Toc } from "@/components/blog/Toc";
import { PostCard } from "@/components/blog/PostCard";
import { formatDate } from "@/lib/utils";
import { site } from "@/lib/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return getAllPosts(true).map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const ogImage = `/api/og?title=${encodeURIComponent(post.meta.title)}&tag=${encodeURIComponent(post.meta.category)}`;
  return {
    title: post.meta.title,
    description: post.meta.excerpt,
    openGraph: {
      title: post.meta.title,
      description: post.meta.excerpt,
      type: "article",
      publishedTime: post.meta.date,
      url: `${site.url}/blog/${post.meta.slug}`,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.meta.title,
      description: post.meta.excerpt,
      images: [ogImage],
    },
  };
}

export default function BlogPostPage({ params }: Params) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const { meta, content } = post;
  const toc = getTableOfContents(content);
  const related = getAllPosts()
    .filter((p) => p.slug !== meta.slug && p.category === meta.category)
    .slice(0, 2);

  return (
    <article className="shell py-12 sm:py-16">
      <Link
        href="/blog"
        className="group mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-text"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
        Back to blog
      </Link>

      {/* Hero */}
      <header className="mx-auto max-w-[68ch] border-b border-border pb-10">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
          <span className="text-accent">{meta.category}</span>
          <span className="text-faint">/</span>
          <span className="text-muted">{formatDate(meta.date)}</span>
          <span className="text-faint">/</span>
          <span className="text-muted">{meta.readingTime} min read</span>
        </div>
        <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl">
          {meta.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">{meta.excerpt}</p>
      </header>

      {/* Body + TOC */}
      <div className="mt-12 lg:grid lg:grid-cols-[1fr_220px] lg:gap-16">
        <div className="prose mx-auto lg:mx-0">
          <MDXRemote source={content} components={mdxComponents} options={mdxOptions} />
        </div>
        <aside className="order-first lg:order-last">
          <Toc items={toc} />
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mx-auto mt-24 max-w-[68ch]">
          <span className="label">Keep reading</span>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} variant="compact" />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
