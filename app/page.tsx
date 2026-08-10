import Link from "next/link";
import { getAllProjects, getAllPosts } from "@/lib/mdx";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Experience } from "@/components/home/Experience";
import { PinkBand } from "@/components/home/PinkBand";
import { Skills } from "@/components/home/Skills";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  const projects = getAllProjects();
  const posts = getAllPosts().slice(0, 5);

  return (
    <>
      <Hero />

      {/* Intro sits below the hero band so the portrait can meet its edge. */}
      <section className="band-paper py-14 sm:py-16">
        <div className="shell flex flex-col items-center">
          <p className="zine-body max-w-lg text-center text-ink">
            A comp sci grad who ships things — full-stack web apps, APIs, and
            machine-learning tools. Previously a landing page for 15,000+ people
            a month, and a wardrobe app that sees.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/#experience" className="pill">
              The work
            </Link>
            <a href={`mailto:${site.email}`} className="pill">
              Say hello
            </a>
            <Link href="/blog" className="pill">
              Read
            </Link>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "music production",
          "audio engineering",
          "restoring a car",
          "snowboarding",
          "learning french",
          "urdu · punjabi · english",
          "linux + bash",
        ]}
      />

      <About />
      <Experience />
      <PinkBand />

      {/* ---------- PROJECTS ---------- */}
      <section id="projects" className="band-cream scroll-mt-24 py-20 sm:py-28">
        <div className="shell">
          <Reveal>
            <h2 className="section-title text-display-sm">Things I built</h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="rule-dotted my-10" />
          </Reveal>

          <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.06}>
                <Link href={`/work/${project.slug}`} className="group block">
                  <h3 className="section-title text-2xl transition-opacity group-hover:opacity-60 sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="zine-body mt-4 text-ink">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Skills />

      {/* ---------- WRITING ---------- */}
      <section id="writing" className="band-paper-2 scroll-mt-24 py-20 sm:py-28">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="section-title text-display-sm">Read my work</h2>
              <Link href="/blog" className="script text-2xl underline decoration-2 underline-offset-4 hover:opacity-70">
                all posts
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="rule-dotted my-10" />
          </Reveal>

          <div>
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5"
                >
                  <span className="section-title text-xl text-ink transition-colors group-hover:text-accent sm:text-2xl">
                    {post.title}
                  </span>
                  <span className="zine-body text-ink-faint">
                    {post.category}
                  </span>
                </Link>
                <div className="rule-dotted opacity-40" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
