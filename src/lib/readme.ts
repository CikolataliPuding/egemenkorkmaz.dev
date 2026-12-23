// README'den kısa özet çıkarır: ilk anlamlı paragraf + ilk gerçek madde listesi. Yapay zekâ ya da anahtar gerekmez.
// Tarayıcıda çalışır; dönen değerler düz metindir ve sayfaya yalnızca textContent ile yazılmalıdır.
export interface ReadmeSummary {
  intro: string;
  points: string[];
}

const clean = (s: string) =>
  s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // görseller, rozetler
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // bağlantı → metin
    .replace(/<[^>]+>/g, '')
    .replace(/[*_`~]{1,3}(?=\S)|(?<=\S)[*_`~]{1,3}/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const shorten = (s: string, max: number) => {
  if (s.length <= max) return s;
  // Mümkünse cümle sonunda, değilse kelime sınırında kes
  const cut = s.slice(0, max);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return end > max * 0.5 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

export function summarizeReadme(md: string): ReadmeSummary {
  const text = md
    .replace(/\r/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, '')
    .replace(/<(table|details|style)[\s\S]*?<\/\1>/gi, '');

  let intro = '';
  let quote = '';
  let points: string[] = [];
  let section = '';
  let headings = 0;
  let fallback: string[] = [];

  for (const raw of text.split(/\n{2,}|\n(?=#{1,6} )|(?<=^#{1,6} .*)\n/m)) {
    const lines = raw.split('\n').filter((l) => l.trim());
    if (!lines.length) continue;
    if (/^#{1,6} /.test(lines[0])) {
      section = clean(lines.shift()!.replace(/^#+/, '')).toLowerCase();
      headings++;
      if (!lines.length) continue;
    }
    if (/^\s*([-*+]|\d+\.) /.test(lines[0])) {
      if (points.length) continue;
      // İçindekiler, kurulum ve gereksinim listeleri projeyi anlatmaz
      if (/içindekiler|contents|kurulum|install|gereksinim|requirement|prerequisite|setup|kullanım|usage|technolog|teknoloji|tools|komut|command/.test(section)) continue;
      const items: string[] = [];
      for (const l of lines) {
        const m = /^( {0,3})([-*+]|\d+\.) +(.*)$/.exec(l);
        if (m) items.push(m[3]);
        else if (items.length && !/^\s*([-*+]|\d+\.) /.test(l)) items[items.length - 1] += ` ${l.trim()}`;
      }
      if (items.filter((i) => /^\[[^\]]*\]\(#/.test(i)).length > items.length / 2) continue;
      const good = items.map(clean).filter((i) => i.length > 12);
      if (good.length < 2) continue;
      const list = good.slice(0, 4).map((i) => shorten(i, 160));
      // Özellik listesi her yerde kabul; başka bir liste ancak README'nin başlarındaysa
      if (/özellik|feature|highlight|what|ne yap|concept|kavram/.test(section)) points = list;
      else if (headings <= 4 && !fallback.length) fallback = list;
      continue;
    }
    if (lines[0].startsWith('|') || /^[-=_*]{3,}$/.test(lines[0].trim())) continue;
    const isQuote = lines[0].startsWith('>');
    const p = clean(lines.map((l) => l.replace(/^>\s?/, '')).join(' '));
    if (p.length < 40) continue;
    if (isQuote) quote ||= p;
    else intro ||= p;
    if (intro && points.length) break;
  }
  return { intro: shorten(intro || quote, 320), points: points.length ? points : fallback };
}
