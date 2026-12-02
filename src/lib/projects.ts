// Projeler sayfasındaki tüm kartlar: elle yazılmış projeler (projects.json) + GitHub'daki diğer public repolar.
// Hepsi aynı kart yapısında, en son push edilen önce sıralanır.
import { existsSync } from 'node:fs';
import { getCollection } from 'astro:content';
import { getRepos } from './github';
import { SITE } from '../config/site';
import type { Lang } from '../i18n/ui';

export interface ProjectItem {
  /** Repo adresi (küçük harf) ya da repo yoksa proje kimliği */
  key: string;
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  url?: string;
  image?: string;
  year?: number;
  /** GitHub'a son push tarihi */
  pushedAt?: Date;
  stars: number;
  featured: boolean;
  /** projects.json'da elle yazılmış mı? */
  curated: boolean;
}

export const normRepo = (url: string) => url.toLowerCase().replace(/\/+$/, '');

const repoName = (url: string) => normRepo(url).split('/').pop() ?? '';

/**
 * Ekran görüntüsü: public/images/projects/<ad>.webp dosyası varsa kendiliğinden kullanılır.
 * <ad> = projects.json'daki id ya da küçük harfli repo adı (örn. esu, chatterbox-tr-tts).
 */
function screenshot(...names: (string | undefined)[]): string | undefined {
  for (const name of names) {
    if (name && existsSync(`public/images/projects/${name}.webp`)) return `/images/projects/${name}.webp`;
  }
  return undefined;
}

/** Sıralama zamanı: son push, yoksa projenin yılı */
export const sortTime = (p: Pick<ProjectItem, 'pushedAt' | 'year'>) =>
  p.pushedAt?.valueOf() ?? (p.year ? Date.UTC(p.year, 0, 1) : 0);

export async function getProjectItems(lang: Lang): Promise<ProjectItem[]> {
  const [entries, repos] = await Promise.all([getCollection('projects'), getRepos()]);
  const byUrl = new Map(repos.map((r) => [normRepo(r.url), r]));

  const curated: ProjectItem[] = entries.map(({ id, data }) => {
    const repo = data.repo ? byUrl.get(normRepo(data.repo)) : undefined;
    return {
      key: data.repo ? normRepo(data.repo) : id,
      title: data.title,
      description: data.description[lang],
      tags: data.tags,
      repo: data.repo,
      url: data.url,
      image: data.image ?? screenshot(id, data.repo && repoName(data.repo)),
      year: data.year,
      pushedAt: repo?.pushedAt,
      stars: repo?.stars ?? 0,
      featured: data.featured,
      curated: true,
    };
  });

  const used = new Set(curated.map((c) => c.key));
  const others: ProjectItem[] = repos
    .filter((r) => !used.has(normRepo(r.url)))
    .map((r) => ({
      key: normRepo(r.url),
      title: r.name,
      description: r.description ?? '',
      tags: r.language ? [r.language] : [],
      repo: r.url,
      // Repo ayarındaki "Website" alanı canlı demo olarak gösterilir (bu sitenin kendisi hariç)
      url: r.homepage && normRepo(r.homepage) !== normRepo(SITE.url) ? r.homepage : undefined,
      image: screenshot(repoName(r.url)),
      pushedAt: r.pushedAt,
      stars: r.stars,
      featured: false,
      curated: false,
    }));

  return [...curated, ...others].sort((a, b) => sortTime(b) - sortTime(a));
}

/** Kartta gösterilen tarih: "Ara 2026" gibi */
export const cardDate = (d: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', { month: 'short', year: 'numeric' }).format(d);
