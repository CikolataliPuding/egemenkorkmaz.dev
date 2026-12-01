---
title: Bu site nasıl yapıldı?
description: Astro, MDX ve Cloudflare ile hızlı, sade ve iki dilli bir kişisel site.
date: 2026-12-01
tags: [web, astro, notlar]
---

Bu yazı yalnızca Türkçe. İngilizce sayfada "TR" etiketiyle görünür. Örnek bir yazı olarak, içindekiler tablosunu ve kod bloklarını göstermek için burada duruyor.

## Teknolojiler

Site **Astro** ile yazıldı. Sayfalar derleme sırasında HTML'e dönüşüyor, tarayıcıya neredeyse hiç JavaScript gitmiyor. Etkileşimli tek parça, `Ctrl + K` ile açılan komut paleti; o da React ile yazıldı.

### İçerik

Yazılar `src/content` altında Markdown dosyaları olarak duruyor:

```text
src/content/
├── blog/
│   ├── tr/merhaba-dunya.mdx
│   └── en/merhaba-dunya.mdx
├── writeups/
│   └── tr/ornek-writeup.md
└── projects.json
```

Aynı dosya adı iki dilde de varsa, bunlar birbirinin çevirisi sayılıyor.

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

GitHub'a her `push` sonrası Cloudflare siteyi kendiliğinden derleyip yayınlıyor.
