import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import readingTime from 'reading-time';
import { entryLang, entrySlug, type Kind, type PostEntry } from '../../lib/content';
import { getWorkPages, type WorkPage } from '../../lib/projects';
import { renderPostCard, renderSiteCard } from '../../lib/og';
import { formatDate, tagLabel, ui, type Lang } from '../../i18n/ui';

type Props =
  | { type: 'site'; lang: Lang }
  | { type: 'work'; lang: Lang; page: WorkPage }
  | { type: 'post'; kind: Kind; entry: PostEntry };

// /og/default-tr.png, /og/default-en.png, /og/blog/tr/<slug>.png
export const getStaticPaths = (async () => {
  const paths: { params: { path: string }; props: Props }[] = (['tr', 'en'] as const).map((lang) => ({
    params: { path: `default-${lang}` },
    props: { type: 'site', lang },
  }));
  for (const kind of ['blog'] as const) {
    for (const entry of (await getCollection(kind)) as PostEntry[]) {
      paths.push({
        params: { path: `${kind}/${entryLang(entry.id)}/${entrySlug(entry.id)}` },
        props: { type: 'post', kind, entry },
      });
    }
  }
  for (const lang of ['tr', 'en'] as const) {
    for (const page of await getWorkPages(lang)) {
      paths.push({ params: { path: `projects/${lang}/${page.item.slug}` }, props: { type: 'work', lang, page } });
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
      links: `${t['nav.blog']}  ·  ${t['nav.projects']}  ·  ${t['nav.about']}`,
    });
  } else if (props.type === 'work') {
    const { item, entry } = props.page;
    png = await renderPostCard({
      kind: props.lang === 'tr' ? 'proje' : 'project',
      title: item.title,
      description: entry.data.summary,
      meta: [entry.data.role ?? ''],
      tags: item.tags.slice(0, 2).map((tag) => tagLabel(tag, props.lang)),
    });
  } else {
    const { entry, kind } = props;
    const lang = entryLang(entry.id);
    const d = entry.data;
    const minutes = Math.max(1, Math.round(readingTime(entry.body ?? '').minutes));
    png = await renderPostCard({
      kind,
      title: d.title,
      description: d.description,
      meta: [formatDate(d.date, lang), `${minutes} ${ui[lang]['post.minRead']}`],
      tags: d.tags.map((tag) => tagLabel(tag, lang)),
    });
  }
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
