import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getFeaturedProjects, getAllPosts } from "@/lib/mdx";
import { site } from "@/lib/site";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { PostCard } from "@/components/blog/PostCard";

const skills = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Docker",
  "AWS",
];

export default function HomePage() {
  const featured = getFeaturedProjects().slice(0, 3);
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[calc(92vh-5rem)] items-center overflow-hidden">
        <div className="pointer-events-none absolute -left-1/4 top-1/4 h-[60vh] w-[60vh] rounded-full bg-accent/10 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-0 h-[40vh] w-[40vh] rounded-full bg-accent/[0.06] blur-[100px]" />

        <div className="shell relative w-full py-20">
          <Reveal>
            <span className="label">{site.role}</span>
          </Reveal>

          <AnimatedText
            text="I build things. I write about them."
            accentWords={["build", "write"]}
            className="mt-6 max-w-[18ch] font-display text-display font-semibold"
          />

          <Reveal delay={0.6} className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              {site.name}. Software engineer building useful, honest products and
              writing about the work in between. Currently in {site.location}.
            </p>
            <Link
              href="/work"
              className="group inline-flex w-fit items-center gap-2 font-mono text-sm uppercase tracking-[0.12em] text-text"
            >
              <span className="hover-line">View the work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-faint">
          <ArrowDown className="h-5 w-5" />
        </div>
      </section>

      <Marquee items={skills} />

      {/* FEATURED WORK */}
      <section className="shell py-24 sm:py-32">
        <Reveal className="mb-12 flex items-end justify-between">
          <div>
            <span className="label">Selected work</span>
            <h2 className="mt-3 font-display text-display-sm font-semibold tracking-tight">
              Things I&apos;ve built
            </h2>
          </div>
          <Link
            href="/work"
            className="hover-line hidden font-mono text-sm uppercase tracking-[0.12em] text-muted hover:text-text sm:block"
          >
            All projects
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {featured[0] && (
            <Reveal className="md:col-span-7">
              <ProjectCard project={featured[0]} size="large" />
            </Reveal>
          )}
          {featured[1] && (
            <Reveal delay={0.1} className="md:col-span-5">
              <ProjectCard project={featured[1]} />
            </Reveal>
          )}
          {featured[2] && (
            <Reveal delay={0.1} className="md:col-span-5">
              <ProjectCard project={featured[2]} />
            </Reveal>
          )}
          <Reveal delay={0.2} className="md:col-span-7">
            <Link
              href="/work"
              className="group flex h-full min-h-[200px] flex-col justify-between rounded-[var(--radius)] border border-dashed border-border p-8 transition-colors hover:border-accent-dim"
            >
              <span className="label">More</span>
              <span className="font-display text-3xl tracking-tight transition-colors group-hover:text-accent sm:text-4xl">
                See everything I&apos;ve
                <br />
                been working on
                <ArrowUpRight className="ml-2 inline h-7 w-7" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* LATEST POSTS */}
      <section className="shell py-12 sm:py-20">
        <Reveal className="mb-12 flex items-end justify-between">
          <div>
            <span className="label">From the blog</span>
            <h2 className="mt-3 font-display text-display-sm font-semibold tracking-tight">
              Latest writing
            </h2>
          </div>
          <Link
            href="/blog"
            className="hover-line hidden font-mono text-sm uppercase tracking-[0.12em] text-muted hover:text-text sm:block"
          >
            All posts
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <PostCard post={post} variant="compact" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
