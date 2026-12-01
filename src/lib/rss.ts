import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllPosts } from './content';
import { ui, type Lang } from '../i18n/ui';

export async function feed(context: APIContext, lang: Lang) {
  // Akışta yalnızca o dilde yazılmış yazılar yer alır
  const posts = (await getAllPosts(lang)).filter((p) => !p.fallback);
  return rss({
    title: ui[lang]['site.title'],
    description: ui[lang]['site.description'],
    site: context.site!,
    customData: `<language>${lang === 'tr' ? 'tr-TR' : 'en-US'}</language>`,
    items: posts.map((p) => ({
      title: p.entry.data.title,
      description: p.entry.data.description,
      pubDate: p.entry.data.date,
      link: p.url,
      categories: [p.kind === 'writeups' ? 'writeup' : 'blog', ...p.entry.data.tags],
    })),
  });
}
