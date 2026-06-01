import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

// ---------- Types ----------
export type PostMeta = {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  category: string;
  tags: string[];
  readingTime: number;
  draft?: boolean;
};

export type ProjectMeta = {
  title: string;
  slug: string;
  date: string;
  year: string;
  description: string;
  role?: string;
  tags: string[];
  thumbnail?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};

export type Doc<T> = { meta: T; content: string };
export type TocItem = { id: string; text: string; level: number };

// ---------- Helpers ----------
const isMdx = (f: string) => f.endsWith(".mdx") || f.endsWith(".md");

function readDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(isMdx);
}

// Matches github-slugger output closely enough for in-page anchors.
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function getTableOfContents(content: string): TocItem[] {
  const lines = content.split("\n");
  const toc: TocItem[] = [];
  let inFence = false;
  for (const line of lines) {
    if (/^```/.test(line.trim())) inFence = !inFence;
    if (inFence) continue;
    const match = /^(#{2,3})\s+(.*)$/.exec(line);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/[#*`]/g, "").trim();
      toc.push({ id: slugify(text), text, level });
    }
  }
  return toc;
}

// ---------- Posts ----------
export function getAllPosts(includeDrafts = false): PostMeta[] {
  const posts = readDir(POSTS_DIR).map((file) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const stats = readingTime(content);
    return {
      title: data.title,
      slug: data.slug ?? file.replace(/\.mdx?$/, ""),
      date: data.date,
      excerpt: data.excerpt ?? "",
      category: data.category ?? "Tech",
      tags: data.tags ?? [],
      readingTime: data.readingTime ?? Math.max(1, Math.ceil(stats.minutes)),
      draft: data.draft ?? false,
    } as PostMeta;
  });

  return posts
    .filter((p) => includeDrafts || !p.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getPostBySlug(slug: string): Doc<PostMeta> | null {
  const files = readDir(POSTS_DIR);
  for (const file of files) {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const fileSlug = data.slug ?? file.replace(/\.mdx?$/, "");
    if (fileSlug === slug) {
      const stats = readingTime(content);
      return {
        content,
        meta: {
          title: data.title,
          slug: fileSlug,
          date: data.date,
          excerpt: data.excerpt ?? "",
          category: data.category ?? "Tech",
          tags: data.tags ?? [],
          readingTime: data.readingTime ?? Math.max(1, Math.ceil(stats.minutes)),
          draft: data.draft ?? false,
        },
      };
    }
  }
  return null;
}

export function getPostCategories(): string[] {
  const set = new Set<string>();
  getAllPosts().forEach((p) => set.add(p.category));
  return Array.from(set);
}

// ---------- Projects ----------
export function getAllProjects(): ProjectMeta[] {
  return readDir(PROJECTS_DIR)
    .map((file) => {
      const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
      const { data } = matter(raw);
      const slug = data.slug ?? file.replace(/\.mdx?$/, "");
      return {
        title: data.title,
        slug,
        date: data.date,
        year: data.date ? new Date(data.date).getUTCFullYear().toString() : "",
        description: data.description ?? "",
        role: data.role ?? "",
        tags: data.tags ?? [],
        thumbnail: data.thumbnail ?? "",
        liveUrl: data.liveUrl ?? "",
        githubUrl: data.githubUrl ?? "",
        featured: data.featured ?? false,
      } as ProjectMeta;
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getProjectBySlug(slug: string): Doc<ProjectMeta> | null {
  const files = readDir(PROJECTS_DIR);
  for (const file of files) {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const fileSlug = data.slug ?? file.replace(/\.mdx?$/, "");
    if (fileSlug === slug) {
      return {
        content,
        meta: {
          title: data.title,
          slug: fileSlug,
          date: data.date,
          year: data.date ? new Date(data.date).getUTCFullYear().toString() : "",
          description: data.description ?? "",
          role: data.role ?? "",
          tags: data.tags ?? [],
          thumbnail: data.thumbnail ?? "",
          liveUrl: data.liveUrl ?? "",
          githubUrl: data.githubUrl ?? "",
          featured: data.featured ?? false,
        },
      };
    }
  }
  return null;
}

export function getFeaturedProjects(): ProjectMeta[] {
  const all = getAllProjects();
  const featured = all.filter((p) => p.featured);
  return featured.length ? featured : all.slice(0, 4);
}

export function getProjectTags(): string[] {
  const set = new Set<string>();
  getAllProjects().forEach((p) => p.tags.forEach((t) => set.add(t)));
  return Array.from(set);
}
