---
title: Bu site nasıl yapıldı?
description: Astro, MDX ve Cloudflare ile hızlı, sade ve iki dilli bir kişisel site.
date: 2026-12-01
tags: [web, astro, notes]
sources:
  - title: Astro belgeleri
    author: Astro
    url: https://docs.astro.build
  - title: Pages CMS
    url: https://pagescms.org
    note: tarayıcıdan yazı düzenleme paneli
  - title: Cloudflare Workers ile statik site yayınlama
    author: Cloudflare
    url: https://developers.cloudflare.com/workers/static-assets/
---

Kişisel bir site kurmaya karar verdiğimde üç şey istiyordum: hızlı açılsın, yazı eklemek zahmetli olmasın ve hem Türkçe hem İngilizce çalışsın. Bu yazıda siteyi nasıl kurduğumu kısaca anlatıyorum.

## Teknolojiler

Site **Astro** ile yazıldı. Sayfalar derleme sırasında HTML'e dönüşüyor, tarayıcıya neredeyse hiç JavaScript gitmiyor. Etkileşimli tek parça, `Ctrl + K` ile açılan komut paleti; o da React ile yazıldı.

### İçerik

Yazılar `src/content` altında Markdown dosyaları olarak duruyor:

```text
src/content/
├── blog/
│   ├── tr/bu-site-nasil-yapildi.md
│   └── en/...
└── projects.json
```

Aynı dosya adı iki dilde de varsa, bunlar birbirinin çevirisi sayılıyor. İngilizcesi olmayan yazılar İngilizce sayfada "TR" etiketiyle görünüyor.

### Projeler

Projeler sayfasındaki öne çıkan kartları elle yazıyorum. Altındaki liste ise GitHub'daki herkese açık repolarımdan, sayfa açıldığında canlı olarak çekiliyor; yeni bir repo açtığımda ayrıca bir şey yapmama gerek kalmıyor.

## Kod blokları

Kod blokları iki temalı: aydınlık ve karanlık modda ayrı renkler kullanılıyor. Sağ üstteki butonla kopyalanabiliyor.

```ts
export function localizePath(lang: 'tr' | 'en', path: string) {
  return lang === 'tr' ? path : `/en${path}`;
}
```

```bash
npm run dev     # geliştirme sunucusu
npm run build   # dist/ klasörüne derler
```

## Yayına alma

GitHub'a her `push` sonrası Cloudflare siteyi kendiliğinden derleyip yayınlıyor. Paylaşım görselleri de bu sırada her yazı için otomatik üretiliyor.
