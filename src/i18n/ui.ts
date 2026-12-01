export const languages = { tr: 'Türkçe', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'tr';
export const otherLang = (lang: Lang): Lang => (lang === 'tr' ? 'en' : 'tr');

const tr = {
  'site.title': 'Egemen Korkmaz',
  'site.description': 'Siber güvenlik, yapay zekâ ve yazılım üzerine yazılar, CTF çözümleri ve projeler.',
  'nav.blog': 'blog',
  'nav.writeups': 'writeups',
  'nav.projects': 'projeler',
  'nav.about': 'hakkımda',
  'nav.home': 'ana sayfa',
  'home.hi': 'Merhaba, ben',
  'home.intro':
    'Fırat Üniversitesi’nde yazılım mühendisliği okuyorum. Bir şeylerin nasıl çalıştığını, daha çok da nerede bozulduğunu merak ediyorum; çoğunlukla siber güvenlik ve yapay zekâ tarafında. Burada projelerimi, CTF çözümlerimi ve notlarımı paylaşıyorum.',
  'home.latest': 'son yazılar',
  'home.featured': 'öne çıkan projeler',
  'home.allPosts': 'tüm yazılar →',
  'home.allProjects': 'tüm projeler →',
  'blog.title': 'Blog',
  'blog.description': 'Siber güvenlik, yapay zekâ ve aklıma takılan diğer konular üzerine yazılar.',
  'writeups.title': 'Writeups',
  'writeups.description': 'CTF ve lab çözümleri. Aktif makine ve devam eden yarışma çözümleri yayınlanmaz.',
  'projects.title': 'Projeler',
  'projects.description': 'Geliştirdiğim ve üzerinde çalıştığım projeler.',
  'about.title': 'Hakkımda',
  'tags.all': 'tümü',
  'post.minRead': 'dk okuma',
  'post.toc': 'içindekiler',
  'post.copy': 'kopyala',
  'post.copied': 'kopyalandı',
  'post.back': '← geri',
  'post.onlyIn': 'Bu yazı yalnızca İngilizce.',
  'post.badge': 'EN',
  'post.empty': 'Henüz yazı yok.',
  'post.updated': 'güncellendi',
  'project.repo': 'kaynak kod',
  'project.demo': 'canlı',
  'palette.open': 'Komut paletini aç',
  'palette.placeholder': 'Bir sayfa, yazı ya da komut ara…',
  'palette.pages': 'Sayfalar',
  'palette.content': 'Yazılar',
  'palette.actions': 'Komutlar',
  'palette.theme': 'Temayı değiştir',
  'palette.lang': 'Switch to English',
  'palette.empty': 'Sonuç yok.',
  'theme.toggle': 'Temayı değiştir',
  'footer.rss': 'rss',
  'footer.built': 'Astro ile yapıldı',
  '404.title': 'Sayfa bulunamadı',
  '404.text': 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.',
};

const en: Record<keyof typeof tr, string> = {
  'site.title': 'Egemen Korkmaz',
  'site.description': 'Writing on cybersecurity, AI and software, plus CTF writeups and projects.',
  'nav.blog': 'blog',
  'nav.writeups': 'writeups',
  'nav.projects': 'projects',
  'nav.about': 'about',
  'nav.home': 'home',
  'home.hi': "Hi, I'm",
  'home.intro':
    "I study software engineering at Fırat University. I'm curious about how things work, and even more about where they break, mostly around cybersecurity and AI. This is where I share my projects, CTF writeups and notes.",
  'home.latest': 'latest writing',
  'home.featured': 'featured projects',
  'home.allPosts': 'all posts →',
  'home.allProjects': 'all projects →',
  'blog.title': 'Blog',
  'blog.description': 'Writing on cybersecurity, AI and whatever else is on my mind.',
  'writeups.title': 'Writeups',
  'writeups.description': 'CTF and lab walkthroughs. Active machines and ongoing competitions are never published.',
  'projects.title': 'Projects',
  'projects.description': "Things I've built and am building.",
  'about.title': 'About',
  'tags.all': 'all',
  'post.minRead': 'min read',
  'post.toc': 'contents',
  'post.copy': 'copy',
  'post.copied': 'copied',
  'post.back': '← back',
  'post.onlyIn': 'This post is only available in Turkish.',
  'post.badge': 'TR',
  'post.empty': 'Nothing here yet.',
  'post.updated': 'updated',
  'project.repo': 'source',
  'project.demo': 'live',
  'palette.open': 'Open command palette',
  'palette.placeholder': 'Search pages, posts or commands…',
  'palette.pages': 'Pages',
  'palette.content': 'Posts',
  'palette.actions': 'Commands',
  'palette.theme': 'Toggle theme',
  'palette.lang': "Türkçe'ye geç",
  'palette.empty': 'No results.',
  'theme.toggle': 'Toggle theme',
  'footer.rss': 'rss',
  'footer.built': 'Built with Astro',
  '404.title': 'Page not found',
  '404.text': 'The page you are looking for has moved or never existed.',
};

export const ui = { tr, en } as const;
export type UiKey = keyof typeof tr;

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first === 'en' ? 'en' : 'tr';
}

/** "/blog/" gibi dil bağımsız bir yolu verilen dile çevirir. */
export function localizePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? '/en/' : `/en${clean}`;
}

/** "/en/blog/x/" → "/blog/x/" */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}

export function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
