export const languages = { tr: 'Türkçe', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'tr';
export const otherLang = (lang: Lang): Lang => (lang === 'tr' ? 'en' : 'tr');

const tr = {
  'site.title': 'Egemen Korkmaz',
  'site.description': 'Siber güvenlik, yapay zekâ ve yazılım üzerine yazılar ve projeler.',
  'nav.blog': 'blog',
  'nav.projects': 'projeler',
  'nav.about': 'hakkımda',
  'nav.home': 'ana sayfa',
  'nav.news': 'haber',
  'nav.newsHint': 'Güncel siber güvenlik, yapay zekâ ve teknoloji haberleri (ayrı site)',
  'home.hi': 'Merhaba, ben',
  'home.intro':
    "Fırat Üniversitesi'nde Yazılım Mühendisliği okuyorum ve çoğunlukla siber güvenlik ile yapay zekâ üzerine çalışıyorum. Burada projelerimi ve yol boyunca aldığım notları paylaşıyorum.",
  'home.latest': 'son yazılar',
  'home.featured': 'öne çıkan projeler',
  'home.allPosts': 'tüm yazılar →',
  'home.allProjects': 'tüm projeler →',
  'blog.title': 'Blog',
  'blog.description': 'Siber güvenlik, yapay zekâ ve aklıma takılan diğer konular üzerine yazılar.',
  'projects.title': 'Projeler',
  'projects.description': 'Geliştirdiğim ve üzerinde çalıştığım projeler.',
  'projects.more': "GitHub'daki diğer repolar",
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
  'post.sources': 'Kaynakça',
  'project.repo': 'kaynak kod',
  'project.demo': 'canlı demo',
  'project.details': 'detaylar',
  'dialog.close': 'Kapat',
  'dialog.story': 'tüm hikâyeyi oku',
  'dialog.loading': 'README okunuyor…',
  'dialog.auto': "Özet, projenin GitHub'daki README dosyasından otomatik alındı.",
  'dialog.failed': "README şu an alınamadı, ayrıntılar GitHub'da.",
  'work.back': '← projeler',
  'work.role': 'rolüm',
  'work.team': 'ekip',
  'work.period': 'dönem',
  'work.status': 'durum',
  'post.next': 'sıradaki yazı',
  'footer.snow': 'kar',
  'snow.hint': 'karı tut ve sürükle, üç topu üst üste koy ⛄',
  'project.shot': 'ekran görüntüsü',
  'project.pushed': 'son güncelleme',
  'projects.all': "tüm repolar github'da",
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
  'site.description': 'Writing and projects on cybersecurity, AI and software.',
  'nav.blog': 'blog',
  'nav.projects': 'projects',
  'nav.about': 'about',
  'nav.home': 'home',
  'nav.news': 'news',
  'nav.newsHint': 'Latest security, AI and tech news (separate site)',
  'home.hi': "Hi, I'm",
  'home.intro':
    "I study Software Engineering at Fırat University and mostly work on cybersecurity and AI. This is where I share my projects and the notes I take along the way.",
  'home.latest': 'latest writing',
  'home.featured': 'featured projects',
  'home.allPosts': 'all posts →',
  'home.allProjects': 'all projects →',
  'blog.title': 'Blog',
  'blog.description': 'Writing on cybersecurity, AI and whatever else is on my mind.',
  'projects.title': 'Projects',
  'projects.description': "Things I've built and am building.",
  'projects.more': 'more on GitHub',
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
  'post.sources': 'References',
  'project.repo': 'source',
  'project.demo': 'live demo',
  'project.details': 'details',
  'dialog.close': 'Close',
  'dialog.story': 'read the full story',
  'dialog.loading': 'Reading the README…',
  'dialog.auto': "This summary was taken automatically from the project's README on GitHub.",
  'dialog.failed': "Couldn't load the README right now. See GitHub for details.",
  'work.back': '← projects',
  'work.role': 'my role',
  'work.team': 'team',
  'work.period': 'period',
  'work.status': 'status',
  'post.next': 'next post',
  'footer.snow': 'snow',
  'snow.hint': 'grab the snow and drag, then stack three balls ⛄',
  'project.shot': 'screenshot',
  'project.pushed': 'last updated',
  'projects.all': 'all repositories on github',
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

/**
 * Etiketlerin Türkçe sayfalarda görünen adı. Etiketin kendisi (adres, filtre) değişmez, yalnızca etiket metni çevrilir.
 * Özel adlar (Python, Nmap...) ve yerleşik teknik terimler (LLM, honeypot) olduğu gibi kalır.
 */
const TAG_TR: Record<string, string> = {
  security: 'güvenlik',
  cryptography: 'kriptografi',
  'post-quantum': 'post-kuantum',
  notes: 'notlar',
  education: 'eğitim',
  mobile: 'mobil',
  testing: 'test',
  'fine-tuning': 'ince ayar',
  'threat intel': 'tehdit istihbaratı',
  AI: 'yapay zekâ',
  ai: 'yapay zekâ',
  'ai-safety': 'yapay zekâ güvenliği',
  law: 'hukuk',
};

export const tagLabel = (tag: string, lang: Lang) => (lang === 'tr' ? (TAG_TR[tag] ?? tag) : tag);
