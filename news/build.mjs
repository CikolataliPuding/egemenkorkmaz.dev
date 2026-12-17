// haber.egemenkorkmaz.dev: RSS akışlarından teknoloji haberlerini derleyip statik bir sayfa üretir.
// GitHub Actions saatte bir çalıştırır (.github/workflows/news.yml), çıktı news/dist/ altına yazılır.
//
// - Başlık ve kısa özet gösterilir, haberin tamamı için kaynağa bağlantı verilir (tam metin kopyalanmaz).
// - CLOUDFLARE_API_TOKEN ve CLOUDFLARE_ACCOUNT_ID varsa başlık ve özet Cloudflare Workers AI ile
//   Türkçeye çevrilir. Çeviri çalışmazsa haberler İngilizce gösterilir.
// - Önceki çalıştırmanın items.json dosyası yayındaki siteden okunur: çevrilmiş haberler tekrar çevrilmez,
//   bir akış geçici olarak çökerse son haberler kaybolmaz.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { XMLParser } from 'fast-xml-parser';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, 'dist');
const SITE = 'https://haber.egemenkorkmaz.dev';
const PREV_URL = process.env.NEWS_PREV_URL ?? `${SITE}/items.json`;
const MAX_ITEMS = 220;
const KEEP_DAYS = 3;
const MAX_TRANSLATIONS_PER_RUN = 90;
const SUMMARY_CHARS = 260;
const UA = 'Mozilla/5.0 (compatible; egemenkorkmaz-haber/1.0; +https://haber.egemenkorkmaz.dev)';

const CATEGORIES = {
  security: 'Siber güvenlik',
  ai: 'Yapay zekâ',
  tech: 'Teknoloji',
  papers: 'Makaleler',
};

const feeds = JSON.parse(await readFile(path.join(here, 'feeds.json'), 'utf8'));

// ---------------------------------------------------------------- yardımcılar

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };

function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

/** XML düğümünden düz metin (CDATA, #text, iç içe nesneler) */
function text(node) {
  if (node == null) return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return text(node[0]);
  if (typeof node === 'object') return text(node['#text'] ?? node.__cdata ?? '');
  return '';
}

/** HTML'i ayıklayıp kısaltılmış düz metin özet */
function plain(html, max = SUMMARY_CHARS) {
  // Bazı akışlar HTML'i kaçışlı gönderiyor (&lt;p&gt;): önce çöz, sonra etiketleri at, sonra kalanları çöz
  const stripTags = (x) => x.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ');
  let s = decodeEntities(stripTags(decodeEntities(stripTags(String(html)))))
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .trim();
  // arXiv: "arXiv:2512.01234v1 Announce Type: new Abstract: ..." ön ekini at
  s = s.replace(/^arXiv:\S+\s+Announce Type:\s*\S+\s+Abstract:\s*/i, '');
  // WordPress kuyruğu: "The post X appeared first on Y."
  s = s.replace(/\s*The post .{0,300}? appeared first on .{0,80}$/i, '');
  // Hacker News akışı: bağlantı, puan ve yorum satırları özet değil
  s = s.replace(/(Article URL|Comments URL):\s*\S+/gi, '').replace(/Points:\s*\d+\s*#\s*Comments:\s*\d+/i, '').trim();
  if (/^https?:\/\/\S+$/.test(s)) s = '';
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ') > max * 0.6 ? cut.lastIndexOf(' ') : max).replace(/[,.;:\s]+$/, '') + '…';
}

function safeUrl(u) {
  try {
    const url = new URL(String(u).trim());
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

function atomLink(link) {
  const links = Array.isArray(link) ? link : [link];
  const alt = links.find((l) => l && typeof l === 'object' && (!l['@_rel'] || l['@_rel'] === 'alternate'));
  if (alt) return alt['@_href'];
  return typeof links[0] === 'string' ? links[0] : links[0]?.['@_href'];
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const idOf = (link) => createHash('sha1').update(link).digest('hex').slice(0, 16);
const normTitle = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

// ---------------------------------------------------------------- akışlar

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  cdataPropName: '__cdata',
  textNodeName: '#text',
  processEntities: false,
  htmlEntities: false,
});

async function fetchFeed(feed) {
  const res = await fetch(feed.url, {
    headers: { 'User-Agent': UA, Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml' },
    signal: AbortSignal.timeout(25_000),
    redirect: 'follow',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = parser.parse(await res.text());
  const raw = xml.rss?.channel?.item ?? xml.feed?.entry ?? xml['rdf:RDF']?.item ?? [];
  const entries = Array.isArray(raw) ? raw : [raw];
  const maxAge = (feed.maxAgeDays ?? 7) * 864e5;
  const items = [];
  for (const e of entries) {
    const title = plain(text(e.title), 300);
    const link = safeUrl(xml.feed ? atomLink(e.link) : text(e.link) || e.guid?.['#text'] || text(e.guid));
    if (!title || !link) continue;
    const dateStr = text(e.pubDate) || text(e.published) || text(e.updated) || text(e['dc:date']);
    const date = dateStr ? new Date(dateStr) : new Date();
    if (Number.isNaN(date.valueOf()) || Date.now() - date.valueOf() > maxAge) continue;
    const summary = plain(text(e.description) || text(e.summary) || text(e['content:encoded']) || text(e.content));
    items.push({
      id: idOf(link),
      title,
      summary,
      link,
      source: feed.name,
      category: feed.category,
      date: date.toISOString(),
    });
    if (items.length >= (feed.limit ?? 8)) break;
  }
  return items;
}

const results = await Promise.allSettled(feeds.map(fetchFeed));
const fresh = [];
results.forEach((r, i) => {
  if (r.status === 'fulfilled') {
    console.log(`✓ ${feeds[i].name}: ${r.value.length}`);
    fresh.push(...r.value);
  } else {
    console.warn(`✗ ${feeds[i].name}: ${r.reason?.message ?? r.reason}`);
  }
});

// ---------------------------------------------------------------- önceki çalıştırma

let previous = [];
try {
  const res = await fetch(PREV_URL, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15_000) });
  if (res.ok) previous = (await res.json()).items ?? [];
  console.log(`önceki çalıştırmadan ${previous.length} haber`);
} catch (err) {
  console.warn('önceki items.json okunamadı:', err.message);
}
const prevById = new Map(previous.map((p) => [p.id, p]));

// Yeni + önceki (son KEEP_DAYS gün), bağlantı ve başlığa göre tekilleştirilmiş, yeniden eskiye
const byId = new Map();
const seenTitles = new Set();
for (const item of [...fresh, ...previous]) {
  if (byId.has(item.id)) continue;
  if (Date.now() - Date.parse(item.date) > KEEP_DAYS * 864e5) continue;
  const nt = normTitle(item.title);
  if (seenTitles.has(nt)) continue;
  seenTitles.add(nt);
  const old = prevById.get(item.id);
  byId.set(item.id, old?.titleTr ? { ...item, titleTr: old.titleTr, summaryTr: old.summaryTr } : item);
}
const items = [...byId.values()].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, MAX_ITEMS);

// ---------------------------------------------------------------- çeviri (Cloudflare Workers AI, isteğe bağlı)

const { CLOUDFLARE_API_TOKEN: CF_TOKEN, CLOUDFLARE_ACCOUNT_ID: CF_ACCOUNT } = process.env;
const MODEL = process.env.NEWS_TRANSLATE_MODEL ?? '@cf/meta/m2m100-1.2b';
// Çeviri varsayılan olarak kapalı; açmak için NEWS_TRANSLATE=on (token'da Workers AI izni gerekir)
let translateOn = Boolean(CF_TOKEN && CF_ACCOUNT) && process.env.NEWS_TRANSLATE === 'on';
let translated = 0;

async function translate(s) {
  if (!s) return '';
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT}/ai/run/${MODEL}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${CF_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: s, source_lang: 'english', target_lang: 'turkish' }),
    signal: AbortSignal.timeout(30_000),
  });
  if (res.status === 401 || res.status === 403 || res.status === 404) {
    throw Object.assign(new Error(`Workers AI erişimi yok (HTTP ${res.status})`), { fatal: true });
  }
  if (!res.ok) throw new Error(`Workers AI HTTP ${res.status}`);
  const out = (await res.json())?.result?.translated_text;
  if (typeof out !== 'string' || !out.trim()) throw new Error('boş çeviri');
  return out.trim();
}

if (translateOn) {
  const todo = items.filter((i) => !i.titleTr).slice(0, MAX_TRANSLATIONS_PER_RUN);
  console.log(`çevrilecek: ${todo.length}`);
  for (let i = 0; i < todo.length && translateOn; i += 4) {
    await Promise.all(
      todo.slice(i, i + 4).map(async (item) => {
        try {
          const [t, s] = await Promise.all([translate(item.title), translate(item.summary)]);
          item.titleTr = t;
          item.summaryTr = s;
          translated++;
        } catch (err) {
          if (err.fatal && translateOn) {
            translateOn = false;
            console.warn(`${err.message}: haberler İngilizce gösterilecek`);
          }
        }
      }),
    );
  }
} else {
  console.log('çeviri kapalı: haberler İngilizce');
}
console.log(`bu çalıştırmada çevrilen: ${translated}`);

// ---------------------------------------------------------------- sayfa

const updated = new Date();
const fmtDate = new Intl.DateTimeFormat('tr-TR', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Istanbul',
});
const counts = Object.fromEntries(Object.keys(CATEGORIES).map((c) => [c, items.filter((i) => i.category === c).length]));

// Hiç çeviri yoksa her habere EN etiketi koymak gürültü olur
const anyTr = items.some((i) => i.titleTr);
const itemHtml = (i) => {
  const tr = Boolean(i.titleTr);
  return `<article class="item" data-cat="${esc(i.category)}">
  <p class="meta mono"><span class="cat cat-${esc(i.category)}">${esc(CATEGORIES[i.category] ?? i.category)}</span> · ${esc(i.source)} · <time datetime="${esc(i.date)}">${esc(fmtDate.format(new Date(i.date)))}</time>${tr || !anyTr ? '' : ' · <span class="en" title="Türkçe çevirisi yok">EN</span>'}</p>
  <h2${tr ? '' : ' lang="en"'}><a href="${esc(i.link)}" target="_blank" rel="noopener nofollow">${esc(tr ? i.titleTr : i.title)}</a></h2>
  ${tr ? `<p class="orig" lang="en">${esc(i.title)}</p>` : ''}
  ${(tr ? i.summaryTr : i.summary) ? `<p class="sum"${tr ? '' : ' lang="en"'}>${esc(tr ? i.summaryTr : i.summary)}</p>` : ''}
</article>`;
};

const script = `
(() => {
  const bar = document.querySelector('.filters');
  const items = [...document.querySelectorAll('.item')];
  const select = (cat) => {
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === cat)));
    items.forEach((el) => { el.hidden = cat !== 'all' && el.dataset.cat !== cat; });
  };
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-cat]');
    if (!b) return;
    select(b.dataset.cat);
    const url = new URL(location.href);
    b.dataset.cat === 'all' ? url.searchParams.delete('k') : url.searchParams.set('k', b.dataset.cat);
    history.replaceState(null, '', url);
  });
  const k = new URLSearchParams(location.search).get('k');
  if (k && bar.querySelector('[data-cat="' + CSS.escape(k) + '"]')) select(k);
  const rtf = new Intl.RelativeTimeFormat('tr', { numeric: 'auto' });
  document.querySelectorAll('time[datetime]').forEach((t) => {
    const m = Math.round((Date.parse(t.dateTime) - Date.now()) / 60000);
    if (Math.abs(m) < 60) t.textContent = rtf.format(m, 'minute');
    else if (Math.abs(m) < 1440) t.textContent = rtf.format(Math.round(m / 60), 'hour');
  });
})();
`.trim();
const scriptHash = createHash('sha256').update(script, 'utf8').digest('base64');

const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Haberler · egemenkorkmaz.dev</title>
<meta name="description" content="Siber güvenlik, yapay zekâ ve teknoloji haberleri: güvenilir kaynaklardan saatte bir derlenen başlıklar ve kısa özetler.">
<link rel="canonical" href="${SITE}/">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta property="og:title" content="Haberler · egemenkorkmaz.dev">
<meta property="og:description" content="Siber güvenlik, yapay zekâ ve teknoloji haberleri, saatte bir güncellenir.">
<meta property="og:url" content="${SITE}/">
<meta property="og:image" content="https://egemenkorkmaz.dev/og/default-tr.png">
<meta name="theme-color" content="#f7f5f0" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d0b14" media="(prefers-color-scheme: dark)">
<style>
:root{--bg:#f7f5f0;--surface:#fffdf8;--text:#1b1824;--muted:#5f5a6b;--border:#e6e0d4;--accent:#8a6420;--accent-2:#b0823a;--soft:#f3ead8;
--sans:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--mono:ui-monospace,'Cascadia Code','JetBrains Mono',Consolas,monospace;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#0d0b14;--surface:#15121d;--text:#ece6d6;--muted:#9a93a6;--border:#262131;--accent:#d6b36e;--accent-2:#ecd7a6;--soft:#221c14;color-scheme:dark}}
*,*::before,*::after{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font:16px/1.65 var(--sans);-webkit-font-smoothing:antialiased}
a{color:inherit}
.mono{font-family:var(--mono)}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:4px}
.wrap{max-width:760px;margin:0 auto;padding:0 16px}
header.top{border-bottom:1px solid var(--border);background:color-mix(in srgb,var(--bg) 85%,transparent);backdrop-filter:blur(8px);position:sticky;top:0;z-index:5}
header.top .wrap{display:flex;align-items:center;justify-content:space-between;height:56px;gap:12px}
.brand{display:flex;align-items:center;gap:8px;font-family:var(--mono);font-weight:600;font-size:15px}
.brand a{text-decoration:none}.brand a:hover{color:var(--accent)}
.brand .slash{color:var(--muted);font-weight:400}
.brand .h{background:linear-gradient(135deg,var(--accent),var(--accent-2));-webkit-background-clip:text;background-clip:text;color:transparent}
.back{font-family:var(--mono);font-size:13px;color:var(--muted);text-decoration:none}
.back:hover{color:var(--accent)}
.intro{margin:40px 0 18px}
h1{font-size:clamp(28px,6vw,38px);line-height:1.15;letter-spacing:-.02em;margin:0 0 8px}
.intro p{margin:0;color:var(--muted)}
.updated{font-size:12px;color:var(--muted);margin-top:10px}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 8px}
.filters button{font:500 13px var(--mono);color:var(--muted);background:var(--surface);border:1px solid var(--border);border-radius:999px;padding:4px 12px;cursor:pointer}
.filters button[aria-pressed=true]{color:var(--accent);border-color:color-mix(in srgb,var(--accent) 55%,var(--border));background:var(--soft)}
.filters .n{opacity:.6;margin-left:4px}
.item{padding:18px 0;border-bottom:1px solid var(--border)}
.item[hidden]{display:none}
.meta{margin:0 0 4px;font-size:12px;color:var(--muted)}
.cat{font-weight:600}
.cat-security{color:#c2334d}.cat-ai{color:#7457b3}.cat-tech{color:var(--accent)}.cat-papers{color:#0f766e}
@media (prefers-color-scheme:dark){.cat-security{color:#f08a9b}.cat-ai{color:#b9a2e8}.cat-papers{color:#5fc9b8}}
.en{border:1px solid var(--border);border-radius:4px;padding:0 4px;font-size:11px}
.item h2{font-size:18px;line-height:1.35;margin:0;letter-spacing:-.01em}
.item h2 a{text-decoration:none}
.item h2 a:hover{color:var(--accent);text-decoration:underline;text-underline-offset:3px}
.orig{margin:4px 0 0;font-size:13px;color:var(--muted);font-style:italic}
.sum{margin:6px 0 0;font-size:15px;color:var(--muted)}
.empty{color:var(--muted);padding:40px 0}
footer{border-top:1px solid var(--border);margin-top:40px;padding:24px 0 48px;font-size:13px;color:var(--muted)}
footer p{margin:0 0 6px}
footer a{color:var(--accent);text-decoration:none}
</style>
</head>
<body>
<header class="top"><div class="wrap">
  <span class="brand"><a href="https://egemenkorkmaz.dev/" title="egemenkorkmaz.dev ana sayfa">egemen</a><span class="slash">/</span><a class="h" href="/">haber</a></span>
  <a class="back" href="https://egemenkorkmaz.dev/">egemenkorkmaz.dev ↗</a>
</div></header>
<main class="wrap">
  <section class="intro">
    <h1>Haberler</h1>
    <p>Siber güvenlik, yapay zekâ ve teknoloji dünyasından güncel başlıklar. Kaynak sitelerin RSS akışlarından saatte bir derlenir.</p>
    <p class="updated mono">son güncelleme: ${esc(fmtDate.format(updated))} · ${items.length} haber</p>
  </section>
  <div class="filters" role="toolbar" aria-label="Kategori">
    <button type="button" data-cat="all" aria-pressed="true">Tümü<span class="n">${items.length}</span></button>
    ${Object.entries(CATEGORIES)
      .map(([k, v]) => `<button type="button" data-cat="${k}" aria-pressed="false">${esc(v)}<span class="n">${counts[k]}</span></button>`)
      .join('\n    ')}
  </div>
  ${items.length ? items.map(itemHtml).join('\n') : '<p class="empty">Şu an gösterilecek haber yok.</p>'}
</main>
<footer><div class="wrap">
  <p>Haberler kaynak sitelerin herkese açık RSS akışlarından otomatik derlenir; başlık ve özetler yayıncılara aittir. Haberin tamamı için başlığa tıklayıp kaynağa gidin.</p>
  ${anyTr ? '<p>Türkçe başlık ve özetler makine çevirisidir, hata içerebilir. Çevirisi olmayan haberler <span class="en">EN</span> etiketiyle İngilizce gösterilir.</p>' : '<p>Başlık ve özetler kaynakların kendi dilinde, İngilizce gösterilir.</p>'}
  <p><a href="https://egemenkorkmaz.dev/">egemenkorkmaz.dev</a> · <a href="https://github.com/CikolataliPuding/egemenkorkmaz.dev/tree/main/news">kaynak kod</a></p>
</div></footer>
<script>${script}</script>
</body>
</html>
`;

const csp = [
  "default-src 'none'",
  `script-src 'sha256-${scriptHash}'`,
  "style-src 'unsafe-inline'",
  "img-src 'self' https://egemenkorkmaz.dev",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');

const headers = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin

/
  Cache-Control: public, max-age=300

/items.json
  Cache-Control: public, max-age=300
  Access-Control-Allow-Origin: https://egemenkorkmaz.dev
`;

await mkdir(OUT, { recursive: true });
await writeFile(path.join(OUT, 'index.html'), html);
await writeFile(
  path.join(OUT, 'items.json'),
  JSON.stringify({ updated: updated.toISOString(), items }, null, 0),
);
await writeFile(path.join(OUT, '_headers'), headers);
await writeFile(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n`);
await copyFile(path.join(here, '..', 'public', 'favicon.svg'), path.join(OUT, 'favicon.svg'));
console.log(`news/dist yazıldı: ${items.length} haber (${items.filter((i) => i.titleTr).length} Türkçe)`);
