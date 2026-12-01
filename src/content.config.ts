import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Yazılar dil klasörlerinde durur: src/content/blog/tr/yazi.mdx, src/content/blog/en/yazi.mdx
// Aynı dosya adı = aynı yazının çevirisi.
const post = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: post,
});

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writeups' }),
  schema: post.extend({
    platform: z.string(),
    difficulty: z.enum(['easy', 'medium', 'hard', 'insane']).optional(),
  }),
});

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.object({
    title: z.string(),
    description: z.object({ tr: z.string(), en: z.string() }),
    tags: z.array(z.string()).default([]),
    repo: z.url().optional(),
    url: z.url().optional(),
    year: z.number(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog, writeups, projects };
