---
title: How this site was built
description: A fast, simple, bilingual personal site with Astro, MDX and Cloudflare.
date: 2026-12-01
tags: [web, astro, notes]
sources:
  - title: Astro documentation
    author: Astro
    url: https://docs.astro.build
  - title: Pages CMS
    url: https://pagescms.org
    note: in-browser editor for posts
  - title: Deploying static sites with Cloudflare Workers
    author: Cloudflare
    url: https://developers.cloudflare.com/workers/static-assets/
---

When I decided to build a personal site, I wanted three things: it should load fast, adding posts shouldn't be a hassle, and it should work in both Turkish and English. In this post I briefly explain how I put it together.

## Technologies

The site is built with **Astro**. Pages are turned into HTML at build time, so almost no JavaScript reaches the browser. The only interactive piece is the command palette you open with `Ctrl + K`, and it's written in React.

### Content

Posts live as Markdown files under `src/content`:

```text
src/content/
├── blog/
│   ├── tr/bu-site-nasil-yapildi.md
│   └── en/...
└── projects.json
```

If the same file name exists in both languages, the two are treated as translations of each other. Posts without an English version show up on the English pages with a "TR" badge.

### Projects

I write the featured cards on the projects page by hand. The list below them is fetched live from my public GitHub repositories when the page opens, so I don't need to do anything extra when I create a new repo.

## Code blocks

Code blocks have two themes, with separate colours for light and dark mode. You can copy them with the button in the top-right corner.

```ts
export function localizePath(lang: 'tr' | 'en', path: string) {
  return lang === 'tr' ? path : `/en${path}`;
}
```

```bash
npm run dev     # development server
npm run build   # builds into the dist/ folder
```

## Deployment

After every `push` to GitHub, Cloudflare builds and publishes the site automatically. The social preview images for each post are generated during this step as well.
