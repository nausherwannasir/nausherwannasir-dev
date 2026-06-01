# nausherwannasir.dev

Personal portfolio and blog. Built with Next.js 14 (App Router), TypeScript, Tailwind
CSS, MDX, and Framer Motion. Dark by default, light mode toggle included. Content lives
in plain MDX files, so there is no CMS and no database to run.

## Stack

- Next.js 14 (App Router) with static generation
- TypeScript
- Tailwind CSS with a custom token layer in `app/globals.css`
- MDX via `next-mdx-remote/rsc` and `gray-matter` for frontmatter
- Syntax highlighting via `rehype-pretty-code` and `shiki`
- Framer Motion for page transitions, scroll reveals, and hover effects
- Self-hosted fonts via `@fontsource-variable` (Bricolage Grotesque, Hanken Grotesk,
  JetBrains Mono). No calls to Google Fonts at runtime.

## Local setup

You need Node 18.18 or newer (Node 20+ recommended).

```bash
npm install
npm run dev
```

Then open http://localhost:3000

Other scripts:

```bash
npm run build   # production build
npm start       # serve the production build locally
npm run lint    # eslint
```

## Project structure

```
app/                    pages and routes (App Router)
  page.tsx              home
  work/                 portfolio index and project detail
  blog/                 blog index and post detail
  about/                about page
  api/og/               dynamic Open Graph image route
  globals.css           design tokens and base styles
content/
  posts/                blog posts as .mdx
  projects/             projects as .mdx
components/             ui, layout, and blog components
lib/
  site.ts               site-wide config (name, links, email, resume path)
  mdx.ts                content loading and parsing helpers
  utils.ts              small helpers
public/images/          thumbnails, og image, and your photo
```

## First things to edit

Open `lib/site.ts` and fill in the values marked with `TODO`:

- `email` — your real contact email
- `socials.github`, `socials.linkedin`, `socials.twitter` — confirm or remove handles
- `resumeUrl` — set to the path of your resume PDF, or `null` to hide the button

Then add these files to `public/`:

- `public/nausherwan-nasir-resume.pdf` — your resume (matches `resumeUrl`)
- `public/images/portrait.jpg` — your photo for the About page (see the marked spot in
  `app/about/page.tsx`)
- Real project thumbnails in `public/images/projects/` to replace the placeholder SVGs

The About page (`app/about/page.tsx`) has a timeline and intro written as a starting
point. Read through it and edit the dates and wording so it matches your story.

## How to add a new blog post

1. Create a new file in `content/posts/`, for example `my-new-post.mdx`.
2. Add frontmatter at the top:

```mdx
---
title: "My new post"
slug: "my-new-post"
date: "2026-06-01"
excerpt: "One or two sentences that preview the post."
category: "Tech"
tags: ["React", "Lessons Learned"]
readingTime: 5
draft: false
---

Your post body goes here. Standard Markdown works, plus fenced code blocks
get syntax highlighting automatically.
```

Notes:

- `slug` controls the URL: `/blog/my-new-post`. Keep it unique.
- `category` is one of: `Tech`, `Life`, `Milestones`, `Rants`. These power the filter
  tabs on the blog index. To add a new category, just use it here and it will appear.
- Set `draft: true` to keep a post out of the live site while you work on it.
- You can use the custom components in posts: `<Callout>`, `<Figure>`, and links and
  images are styled automatically.

## How to add a new project

1. Create a new file in `content/projects/`, for example `my-project.mdx`.
2. Add frontmatter:

```mdx
---
title: "My Project"
slug: "my-project"
date: "2026-06-01"
description: "One sentence about the project."
role: "What you did on it."
tags: ["Next.js", "Design", "Open Source"]
thumbnail: "/images/projects/my-project.jpg"
liveUrl: "https://example.com"
githubUrl: "https://github.com/you/my-project"
featured: true
---

Full write-up goes here: the problem, what you built, the tech, and what you learned.
```

Notes:

- `slug` controls the URL: `/work/my-project`.
- `featured: true` surfaces the project on the home page. Leave `liveUrl` empty if there
  is no live link and the button will be hidden.
- Drop the matching thumbnail image in `public/images/projects/`.

## Deployment: Vercel + name.com

The site is a standard Next.js app, so Vercel is the simplest host. You already own the
domain `nausherwannasir.dev` on name.com. These steps connect the two.

### 1. Push the code to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nausherwannasir-dev.git
git push -u origin main
```

### 2. Import the project into Vercel

1. Go to https://vercel.com and sign in with GitHub.
2. Click "Add New" then "Project" and select the repository you just pushed.
3. Vercel detects Next.js automatically. Leave the build settings at their defaults
   (build command `next build`, output handled automatically).
4. Click "Deploy". After a minute you get a live `*.vercel.app` URL. Confirm the site
   looks right there before touching DNS.

### 3. Add your domain in Vercel

1. In the project, go to Settings then Domains.
2. Enter `nausherwannasir.dev` and add it. Also add `www.nausherwannasir.dev` if you
   want the www version to work.
3. Vercel will show you the exact DNS records it wants. They are usually:
   - For the root domain `nausherwannasir.dev`: an `A` record pointing to `76.76.21.21`
   - For `www`: a `CNAME` record pointing to `cname.vercel-dns.com`

   Always use the exact values Vercel shows you on that screen, since they can change.

### 4. Set the DNS records on name.com

1. Sign in at https://www.name.com and open "My Domains", then click
   `nausherwannasir.dev`.
2. Open the DNS records section (look for "Manage DNS Records" or "DNS Records").
3. Add the records Vercel asked for:

   Root domain (A record):
   - Type: `A`
   - Host: leave blank or use `@`
   - Answer: `76.76.21.21` (or whatever Vercel shows)
   - TTL: default is fine

   www subdomain (CNAME):
   - Type: `CNAME`
   - Host: `www`
   - Answer: `cname.vercel-dns.com` (or whatever Vercel shows)
   - TTL: default is fine

4. If name.com already has default parking or forwarding records on the root or www
   host, remove them so they do not conflict with the new records.
5. Save.

### 5. Wait for DNS and verify

DNS changes can take anywhere from a few minutes to a couple of hours to propagate. Back
on the Vercel Domains screen, the domain will flip to "Valid" once it can see the
records. Vercel issues the HTTPS certificate automatically. Once it is valid, visit
https://nausherwannasir.dev to confirm.

Tip: if you want `www` to redirect to the bare domain (or the reverse), set that
preference in Vercel's Domains settings after both are added.

## Notes

- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt`. They
  read the domain from `lib/site.ts`, so they stay correct as long as `site.url` is set.
- Open Graph images are generated on the fly by `app/api/og/route.tsx`. Each page passes
  its title to that route, so social previews work without you making images by hand.
- Fonts are bundled with the app, so there is nothing to configure and no external font
  request at runtime.
