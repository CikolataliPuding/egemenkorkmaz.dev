# egemenkorkmaz.dev

Kişisel sitem: blog, CTF writeup'ları ve projeler. [Astro](https://astro.build) ile yapıldı, Cloudflare'da yayında.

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
├── content.config.ts     # içerik şemaları (blog, writeups, projects)
├── content/
│   ├── blog/{tr,en}/     # blog yazıları (.md / .mdx)
│   ├── writeups/{tr,en}/ # CTF / lab çözümleri
│   └── projects.json     # proje kartları
├── views/                # sayfaların asıl içeriği (dilden bağımsız)
├── pages/                # TR yolları; pages/en/ altında EN karşılıkları
├── components/           # Header, Footer, CommandPalette (React), ...
└── styles/global.css     # Twilight teması ve ortak stiller
```

## Yeni yazı eklemek

`src/content/blog/tr/yazi-adi.md` oluştur:

```md
---
title: Başlık
description: Bir cümlelik özet
date: 2026-12-02
tags: [ai, notlar]
draft: false
---
```

- **Çeviri:** Aynı dosya adıyla `src/content/blog/en/yazi-adi.md` oluştur. İki sayfa otomatik olarak birbirine bağlanır.
- **Çevirisi olmayan yazılar** İngilizce listede "TR" etiketiyle görünür.
- `draft: true` olan yazılar sadece `npm run dev` sırasında görünür.

Writeup'lar için ek alanlar: `platform: HackTheBox`, `difficulty: easy | medium | hard | insane`.
Aktif makinelerin ve devam eden yarışmaların çözümleri yayınlanmamalı.

## Özellikler

- TR (varsayılan) / EN, `hreflang` ve sitemap ile
- `Ctrl + K` / `⌘K` / `/` komut paleti
- Aydınlık / karanlık tema, sayfa geçiş animasyonları
- Okuma süresi, ilerleme çubuğu, içindekiler, kod kopyalama
- RSS: `/rss.xml` ve `/en/rss.xml`
- Her yazı için derleme sırasında otomatik üretilen paylaşım görselleri (`/og/...png`, `src/lib/og.tsx`)
