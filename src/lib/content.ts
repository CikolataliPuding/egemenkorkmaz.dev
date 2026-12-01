import { getCollection, type CollectionEntry } from 'astro:content';
import readingTime from 'reading-time';
import { localizePath, type Lang } from '../i18n/ui';

export type Kind = 'blog' | 'writeups';
export type PostEntry = CollectionEntry<'blog'> | CollectionEntry<'writeups'>;

export interface PostItem {
  entry: PostEntry;
  kind: Kind;
  /** Yazının asıl dili */
  lang: Lang;
  slug: string;
  url: string;
  /** Bu dilde çevirisi olmadığı için diğer dilden gösteriliyor mu? */
  fallback: boolean;
  minutes: number;
}

export const entryLang = (id: string): Lang => (id.split('/')[0] === 'en' ? 'en' : 'tr');
export const entrySlug = (id: string) => id.split('/').slice(1).join('/');

const isPublished = (e: PostEntry) => import.meta.env.DEV || !e.data.draft;

function toItem(entry: PostEntry, kind: Kind, viewLang: Lang): PostItem {
  const lang = entryLang(entry.id);
  const slug = entrySlug(entry.id);
  return {
    entry,
    kind,
    lang,
    slug,
    url: localizePath(lang, `/${kind}/${slug}/`),
    fallback: lang !== viewLang,
    minutes: Math.max(1, Math.round(readingTime(entry.body ?? '').minutes)),
  };
}

/**
 * Verilen dildeki yazılar. İngilizce görünümde, çevirisi olmayan Türkçe yazılar da
 * "TR" etiketiyle listelenir.
 */
export async function getPosts(kind: Kind, lang: Lang): Promise<PostItem[]> {
  const all = (await getCollection(kind)).filter(isPublished) as PostEntry[];
  const own = all.filter((e) => entryLang(e.id) === lang);
  const ownSlugs = new Set(own.map((e) => entrySlug(e.id)));
  const fallback = lang === 'en' ? all.filter((e) => entryLang(e.id) === 'tr' && !ownSlugs.has(entrySlug(e.id))) : [];
  return [...own, ...fallback]
    .map((e) => toItem(e, kind, lang))
    .sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());
}

export async function getAllPosts(lang: Lang) {
  const [b, w] = await Promise.all([getPosts('blog', lang), getPosts('writeups', lang)]);
  return [...b, ...w].sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());
}

/** [...slug].astro sayfaları için getStaticPaths yardımcısı */
export async function getPostPaths(kind: Kind, lang: Lang) {
  const all = (await getCollection(kind)).filter(isPublished) as PostEntry[];
  const slugsByLang = new Set(all.map((e) => e.id));
  return all
    .filter((e) => entryLang(e.id) === lang)
    .map((entry) => {
      const slug = entrySlug(entry.id);
      const other = lang === 'tr' ? 'en' : 'tr';
      const translation = slugsByLang.has(`${other}/${slug}`) ? localizePath(other, `/${kind}/${slug}/`) : undefined;
      return { params: { slug }, props: { item: toItem(entry, kind, lang), translation } };
    });
}

export function uniqueTags(items: PostItem[]) {
  return [...new Set(items.flatMap((i) => i.entry.data.tags))].sort();
}
