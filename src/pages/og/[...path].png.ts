import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import readingTime from 'reading-time';
import { entryLang, entrySlug, type Kind, type PostEntry } from '../../lib/content';
import { renderPostCard, renderSiteCard } from '../../lib/og';
import { formatDate, ui, type Lang } from '../../i18n/ui';

type Props =
  | { type: 'site'; lang: Lang }
  | { type: 'post'; kind: Kind; entry: PostEntry };

// /og/default-tr.png, /og/default-en.png, /og/blog/tr/<slug>.png, /og/writeups/en/<slug>.png
export const getStaticPaths = (async () => {
  const paths: { params: { path: string }; props: Props }[] = (['tr', 'en'] as const).map((lang) => ({
    params: { path: `default-${lang}` },
    props: { type: 'site', lang },
  }));
  for (const kind of ['blog', 'writeups'] as const) {
    for (const entry of (await getCollection(kind)) as PostEntry[]) {
      paths.push({
        params: { path: `${kind}/${entryLang(entry.id)}/${entrySlug(entry.id)}` },
        props: { type: 'post', kind, entry },
      });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = async ({ props }) => {
  let png: Buffer;
  if (props.type === 'site') {
    const t = ui[props.lang];
    png = await renderSiteCard({
      name: 'Egemen Korkmaz',
      tagline: props.lang === 'tr' ? 'Siber güvenlik, yapay zekâ ve merak.' : 'Cybersecurity, AI and curiosity.',
      links: `${t['nav.blog']}  ·  ${t['nav.writeups']}  ·  ${t['nav.projects']}`,
    });
  } else {
    const { entry, kind } = props;
    const lang = entryLang(entry.id);
    const d = entry.data;
    const minutes = Math.max(1, Math.round(readingTime(entry.body ?? '').minutes));
    const platform = 'platform' in d ? d.platform : undefined;
    png = await renderPostCard({
      kind: kind === 'writeups' ? `writeup${platform ? ` · ${platform}` : ''}` : 'blog',
      title: d.title,
      description: d.description,
      meta: [formatDate(d.date, lang), `${minutes} ${ui[lang]['post.minRead']}`],
      tags: d.tags,
    });
  }
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
