# egemenkorkmaz.dev

Kişisel sitem: blog ve projeler. [Astro](https://astro.build) ile yapıldı, Cloudflare'da yayında.

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörüne derler
npx astro check  # tip kontrolü
```

## Yapı

```text
src/
├── config/site.ts        # isim, sosyal linkler, e-posta
├── i18n/ui.ts            # TR/EN arayüz metinleri ve yardımcılar
├── content.config.ts     # içerik şemaları (blog, projects)
├── content/
│   ├── blog/{tr,en}/     # blog yazıları (.md / .mdx)
│   └── projects.json     # elle yazılan proje kartları
├── views/                # sayfaların asıl içeriği (dilden bağımsız)
├── pages/                # TR yolları; pages/en/ altında EN karşılıkları
├── components/           # Header, Footer, CommandPalette (React), ...
└── styles/global.css     # Gece teması (logodan) ve ortak stiller
```

## Yazı yayınlamak

İki yol var: tarayıcıdan panelle (önerilen) ya da doğrudan Markdown dosyasıyla. İkisi de aynı yere yazar;
panelden kaydedilen her değişiklik bu repoya commit olarak gelir ve site kendiliğinden yeniden derlenir.

### 1. Panelden (Pages CMS)

Kod görmeden, tarayıcıdan yazı yazmak için [Pages CMS](https://pagescms.org) kullanılıyor. Sunucu ya da kurulum
gerektirmez; ayarları repodaki [`.pages.yml`](.pages.yml) dosyasında.

1. [app.pagescms.org](https://app.pagescms.org) adresine **GitHub ile giriş** yap.
2. İlk girişte Pages CMS GitHub uygulamasına bu repoya erişim izni ver ve repoyu seç.
3. Sol menüden **Blog (Türkçe)** ya da **Blog (English)** bölümünü aç, **Add an entry** ile yeni yazı oluştur.
4. Başlık, kısa açıklama, tarih ve etiketleri doldur; yazıyı editörde yaz. Resimleri editörden yükleyebilirsin
   (`public/images/` klasörüne kaydedilir).
5. Yeni yazılar **taslak** olarak başlar. Yayınlamak için **Taslak** kutusunun işaretini kaldırıp **Save** de.
   Birkaç dakika içinde yazı sitede görünür.

Panelde ayrıca **Projeler** bölümünden proje kartlarını (açıklamalar, etiketler, öne çıkarma) düzenleyebilirsin.

> Panel yalnızca `.md` dosyalarını gösterir. React bileşeni kullanan `.mdx` yazılar koddan düzenlenmelidir.

### 2. Koddan (Markdown)

`src/content/blog/tr/yazi-adi.md` oluştur:

```md
---
title: Başlık
description: Bir cümlelik özet
date: 2026-12-02
tags: [ai, notes]
draft: false
sources:            # isteğe bağlı, yazının sonunda "Kaynakça" olarak listelenir
  - title: Kaynağın başlığı
    author: Yazar ya da kurum   # isteğe bağlı
    url: https://...            # isteğe bağlı
    note: kısa not              # isteğe bağlı
---

Yazının kendisi buraya, Markdown ile.

![Resmin açıklaması](/images/ornek.png)   <!-- resim public/images/ altında -->
```

`npm run dev` ile önizle, sonra commit edip `main`'e push et.

### Kurallar

- **Dosya adı = adres:** `yazi-adi.md` → `egemenkorkmaz.dev/blog/yazi-adi/`
- **Çeviri:** Aynı dosya adıyla `src/content/blog/en/yazi-adi.md` oluştur (panelde: Blog (English) bölümünde aynı
  başlıkla). İki sayfa otomatik olarak birbirine bağlanır.
- **Çevirisi olmayan yazılar** İngilizce listede "TR" etiketiyle görünür.
- **Taslaklar** (`draft: true`) yayına çıkmaz, yalnızca `npm run dev` sırasında görünür.
- **Etiketleri İngilizce yaz** (`security`, `ai`, `notes`); iki dilde de aynı görünürler.

## Proje detay sayfaları

`src/content/work/{tr,en}/<id>.md` dosyası `/projects/<id>/` sayfası olur; `<id>`, `projects.json`'daki kimlikle aynı
olmalı. Başlık, etiketler, bağlantılar ve görsel `projects.json`'dan gelir. Dosya varsa karttaki "detaylar" bağlantısı
kendiliğinden çıkar.

## Açılan proje kartı

Projeye tıklanınca açılan kartın maddeleri `projects.json`'daki `points` alanından gelir. `points` yoksa (yeni açılan
repolar dahil) özet, tıklandığı an GitHub'daki README'den çıkarılır: ilk paragraf + özellik listesi (`src/lib/readme.ts`).
Yani yeni bir projede yalnızca iyi bir README yazmak yeterli: kısa bir giriş paragrafı ve "Özellikler" başlıklı bir liste.

## CTF

`/ctf/` sayfasında siteye saklanmış 20 bayrak var. Repo herkese açık olduğu için burada yalnızca hash'ler ve bulmaca
malzemeleri durur (`src/data/ctf.json`, `public/ctf/`). Zor soruların cevaplarını ve çözümlerini issue ya da PR'a yazma.

## GitHub repoları

Projeler sayfasında elle yazılan projeler (`src/content/projects.json`) ile GitHub'daki diğer public repolar
aynı kart yapısında, **en son push edilen önce** listelenir (fork, arşivlenmiş ve private repolar hariç).
Liste derleme sırasında oluşturulur, sayfa açıldığında da tarayıcıda canlı güncellenir: yeni açılan bir repo
site yeniden derlenmeden kart olarak eklenir, push atılan repo öne çıkar.

- **Ekran görüntüsü:** `public/images/projects/<ad>.webp` (16:10, örn. 1200×750) eklemen yeter; `<ad>`
  projects.json'daki `id` ya da küçük harfli repo adıdır (`esu`, `chatterbox-tr-tts`...).
- **Canlı demo:** projects.json'da `url` alanı ya da GitHub'da reponun **Website** alanı.

Bir repoyu gizlemek için `src/config/site.ts` içindeki `hiddenRepos` listesine ekle ya da GitHub'da repoya
`hide-from-site` konusunu (topic) ver.

## Haberler (haber.egemenkorkmaz.dev)

`news/` klasöründe, ana siteden bağımsız bir haber sayfası var. `news/build.mjs`, `news/feeds.json`'daki RSS
akışlarından (siber güvenlik, yapay zekâ, teknoloji, arXiv) son haberleri toplar ve başlık + kısa özet + kaynak
bağlantısıyla statik bir sayfa üretir; haberin tam metni kopyalanmaz. GitHub Actions (`.github/workflows/news.yml`)
bunu saatte bir çalıştırıp ayrı bir Worker olarak (`news/wrangler.jsonc`) yayınlar.

- **Dil:** Haberler İngilizce yayınlanır. Türkçe çeviri kodu hazır ama kapalı: açmak için `news.yml`'de
  `NEWS_TRANSLATE: 'on'` yap ve `CLOUDFLARE_API_TOKEN` token'ına **Workers AI** izni ekle (Cloudflare Workers AI,
  ücretsiz kota). Çevrilen haberler bir sonraki çalıştırmada yeniden çevrilmez.
- **Kaynak eklemek/çıkarmak:** `news/feeds.json` (kategori: `security`, `ai`, `tech`, `papers`).
- **Yerelde denemek:** `node news/build.mjs` → `news/dist/`.

## Yayın

Site Cloudflare Workers'ta statik olarak yayında (`wrangler.jsonc`). Bu repoya her push'ta Cloudflare siteyi
kendiliğinden derleyip yayınlar. Gerekirse GitHub'da **Actions → Rebuild → Run workflow** ile elle de
yayınlanabilir (`CLOUDFLARE_API_TOKEN` ve `CLOUDFLARE_ACCOUNT_ID` secret'ları kullanılır).

Yeni ya da değişen yazılar **IndexNow** ile Bing ve Yandex'e kendiliğinden bildirilir
(`.github/workflows/indexnow.yml`): yazı yayına çıkınca adresi gönderilir, taslaklar atlanır.
Tüm siteyi yeniden bildirmek için **Actions → IndexNow → Run workflow → all** seçilebilir.
Anahtar dosyası `public/<anahtar>.txt` herkese açık olmalı; silinmemeli.

## Özellikler

- TR (varsayılan) / EN, `hreflang` ve sitemap ile
- `Ctrl + K` / `⌘K` / `/` komut paleti
- Aydınlık / karanlık tema, sayfa geçiş animasyonları
- Okuma süresi, ilerleme çubuğu, içindekiler, kod kopyalama
- RSS: `/rss.xml` ve `/en/rss.xml`
- Her yazı için derleme sırasında otomatik üretilen paylaşım görselleri (`/og/...png`, `src/lib/og.tsx`)
- Pages CMS ile tarayıcıdan yazı ve proje düzenleme (`.pages.yml`)
- GitHub'daki public repoların projeler sayfasında canlı listelenmesi

## Güvenlik

- `npm run build` sonunda `scripts/security-headers.mjs` çalışır: satır içi script'lerin SHA-256 özetleriyle sıkı bir
  CSP ve HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy başlıklarını `dist/_headers` dosyasına yazar.
- Fontlar siteyle birlikte sunulur (Google Fonts yok).
- `/.well-known/security.txt` güvenlik bildirimleri için iletişim bilgisini içerir.
- Dependabot bağımlılık güncellemeleri için haftalık PR açar.
