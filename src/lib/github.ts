// GitHub'daki herkese açık repoları derleme sırasında çeker.
// Yeni bir repo açtığında, site bir sonraki derlemede onu kendiliğinden listeler.
import { SITE } from '../config/site';

export interface Repo {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  pushedAt: Date;
}

interface ApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  private: boolean;
  archived: boolean;
  topics?: string[];
}

export const githubUser = SITE.github.replace(/\/$/, '').split('/').pop()!;

let cache: Promise<Repo[]> | undefined;

/** Fork, arşivlenmiş ve gizlenmiş repolar hariç, en son güncellenen önce. Hata olursa boş liste döner. */
export function getRepos(): Promise<Repo[]> {
  cache ??= (async () => {
    try {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'astro-site-build',
      };
      // İsteğe bağlı: hız limitine takılmamak için derleme ortamında GITHUB_TOKEN tanımlanabilir
      const token = process.env.GITHUB_TOKEN;
      if (token) headers.Authorization = `Bearer ${token}`;

      const res = await fetch(
        `https://api.github.com/users/${githubUser}/repos?type=owner&sort=pushed&per_page=100`,
        { headers },
      );
      if (!res.ok) {
        console.warn(`[github] repolar alınamadı: ${res.status}`);
        return [];
      }
      const hidden = new Set(SITE.hiddenRepos.map((r) => r.toLowerCase()));
      const data = (await res.json()) as ApiRepo[];
      return data
        .filter(
          (r) =>
            !r.fork &&
            !r.private &&
            !r.archived &&
            r.name.toLowerCase() !== githubUser.toLowerCase() &&
            !hidden.has(r.name.toLowerCase()) &&
            !r.topics?.includes('hide-from-site'),
        )
        .map((r) => ({
          name: r.name,
          description: r.description,
          url: r.html_url,
          homepage: r.homepage || null,
          language: r.language,
          stars: r.stargazers_count,
          pushedAt: new Date(r.pushed_at),
        }));
    } catch (err) {
      console.warn('[github] repolar alınamadı:', err);
      return [];
    }
  })();
  return cache;
}
