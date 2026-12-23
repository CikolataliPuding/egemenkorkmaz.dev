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
  // İsteğe bağlı kaynakça; yazının sonunda "Kaynakça" başlığıyla listelenir
  sources: z
    .array(
      z.object({
        title: z.string(),
        author: z.string().optional(),
        url: z.string().optional(),
        note: z.string().optional(),
      }),
    )
    .default([]),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: post,
});

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.object({
    title: z.string(),
    description: z.object({ tr: z.string(), en: z.string() }),
    tags: z.array(z.string()).default([]),
    repo: z.url().optional(),
    url: z.url().optional(),
    // Canlı demonun ekran görüntüsü (public/ altına göre yol, örn. /images/projects/hukuksim.webp)
    image: z.string().optional(),
    // Projeye tıklanınca açılan karttaki maddeler ve rol. Boşsa özet GitHub'daki README'den çıkarılır.
    points: z.object({ tr: z.array(z.string()).default([]), en: z.array(z.string()).default([]) }).optional(),
    role: z.object({ tr: z.string().optional(), en: z.string().optional() }).optional(),
    year: z.number(),
    featured: z.boolean().default(false),
  }),
});

// Proje detay sayfaları: src/content/work/{tr,en}/<projects.json id>.md → /projects/<id>/
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    summary: z.string(),
    role: z.string().optional(),
    team: z.string().optional(),
    period: z.string().optional(),
    status: z.string().optional(),
  }),
});

export const collections = { blog, projects, work };
