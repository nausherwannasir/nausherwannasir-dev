# Adding content

Everything on this site is plain MDX files — no CMS, no database. To publish, you add a
file and push. This guide is the one place that covers how.

---

## Add a blog post

1. Create `content/posts/my-post.mdx`.
2. Paste this frontmatter at the top and fill it in:

```mdx
---
title: "My new post"
slug: "my-new-post"
date: "2026-06-01"
excerpt: "One or two sentences that preview the post. This becomes the meta description and the share text, so write it for a human, not a robot."
category: "Tech"
tags: ["React", "Lessons Learned"]
readingTime: 5
draft: false
---

Your post body. Markdown works, and code blocks get syntax highlighting automatically.
```

- `slug` → the URL: `/blog/my-new-post`. Keep it unique and lowercase-with-hyphens.
- `category` → one of `Tech`, `Life`, `Milestones`, `Rants`. These drive the filter tabs.
  Use a new word here and a new tab appears on its own.
- `draft: true` keeps a post off the live site while you write.
- Custom components available in the body: `<Callout type="tip">…</Callout>` and
  `<Figure src="/images/…" alt="…" />`. Links and images are styled for you.

---

## Add a project

1. Create `content/projects/my-project.mdx`.
2. Frontmatter:

```mdx
---
title: "My Project"
slug: "my-project"
date: "2026-06-01"
description: "One real sentence about what it does. This is the meta description and the card subtitle — see the warning below."
role: "What you did on it."
tags: ["Next.js", "Design", "Open Source"]
thumbnail: "/images/projects/my-project.jpg"
liveUrl: "https://example.com"
githubUrl: "https://github.com/you/my-project"
featured: true
---

The write-up: the problem, what you built, the tech, what you learned.
```

- `slug` → the URL: `/work/my-project`.
- `featured: true` surfaces it on the home page (top 3). With nothing featured, the home
  page falls back to your 4 most recent.
- Leave `liveUrl` or `githubUrl` empty (`""`) and that button just won't render.
- Drop the matching thumbnail in `public/images/projects/`.

---

## Two rules that protect your SEO

1. **Never ship `CONFIRM:` or `TODO` placeholder text in `description` / `excerpt`.**
   Those fields become the page's meta description *and* show up on cards and in Google
   results. Three of your project files currently have `CONFIRM:` descriptions — until you
   replace them, that's the text Google indexes. Write one honest, plain sentence instead.

2. **Make the `title` and first sentence do real work.** The title becomes the `<title>`
   tag and the auto-generated social image. The first line of the body is what a reader
   skims first. No buzzwords needed — plain and specific beats clever.

---

## Publishing

The site is on Vercel connected to your GitHub repo, so the flow is just:

```bash
git add .
git commit -m "Add post: my-new-post"
git push
```

Vercel rebuilds on push. The sitemap (`app/sitemap.ts`) and robots file
(`app/robots.ts`) pick up new pages automatically — you never edit those by hand.
