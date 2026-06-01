import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import {
  getAllProjects,
  getProjectBySlug,
} from "@/lib/mdx";
import { mdxOptions } from "@/lib/mdx-options";
import { mdxComponents } from "@/components/blog/MDXComponents";
import { ProjectNav } from "@/components/blog/ProjectNav";
import { formatYear } from "@/lib/utils";
import { site } from "@/lib/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  const ogImage = `/api/og?title=${encodeURIComponent(project.meta.title)}&tag=${encodeURIComponent("Project / " + project.meta.year)}`;
  return {
    title: project.meta.title,
    description: project.meta.description,
    openGraph: {
      title: project.meta.title,
      description: project.meta.description,
      type: "article",
      url: `${site.url}/work/${project.meta.slug}`,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.meta.title,
      description: project.meta.description,
      images: [ogImage],
    },
  };
}

export default function ProjectPage({ params }: Params) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const all = getAllProjects();
  const index = all.findIndex((p) => p.slug === params.slug);
  const prev = index < all.length - 1 ? all[index + 1] : null;
  const next = index > 0 ? all[index - 1] : null;
  const { meta, content } = project;

  return (
    <article className="shell py-12 sm:py-16">
      <Link
        href="/work"
        className="group mb-12 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted hover:text-text"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
        All work
      </Link>

      {/* Hero */}
      <header className="border-b border-border pb-12">
        <span className="label">{formatYear(meta.date)}</span>
        <h1 className="mt-4 max-w-4xl font-display text-display-sm font-semibold leading-[0.95] tracking-tight">
          {meta.title}
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">
          {meta.description}
        </p>

        <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
          <Meta label="Year" value={meta.year} />
          {meta.role && <Meta label="Role" value={meta.role} />}
          <div className="col-span-2">
            <span className="label mb-2 block">Stack</span>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {meta.tags.map((t) => (
                <span key={t} className="font-mono text-sm text-text">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {(meta.liveUrl || meta.githubUrl) && (
          <div className="mt-8 flex flex-wrap gap-4">
            {meta.liveUrl && (
              <a
                href={meta.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-black transition-opacity hover:opacity-90"
              >
                Live site <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {meta.githubUrl && (
              <a
                href={meta.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-text transition-colors hover:border-faint"
              >
                <Github className="h-3.5 w-3.5" /> Source
              </a>
            )}
          </div>
        )}
      </header>

      <div className="prose mx-auto mt-14">
        <MDXRemote source={content} components={mdxComponents} options={mdxOptions} />
      </div>

      <div className="mx-auto max-w-[68ch]">
        <ProjectNav prev={prev} next={next} />
      </div>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="label mb-2 block">{label}</span>
      <span className="text-text">{value}</span>
    </div>
  );
}
