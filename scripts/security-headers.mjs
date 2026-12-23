// Derlemeden sonra çalışır: dist/ içindeki tüm satır içi <script> bloklarının SHA-256
// özetini hesaplar ve sıkı bir Content-Security-Policy ile birlikte dist/_headers dosyasını yazar.
// Cloudflare (Workers static assets) bu dosyadaki başlıkları her yanıta ekler.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve('dist');

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith('.html')) yield full;
  }
}

const hashes = new Set();
const inlineScript = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  for (const [, body] of html.matchAll(inlineScript)) {
    if (!body.trim()) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
}

const csp = [
  "default-src 'self'",
  // Cloudflare Web Analytics betiği Cloudflare tarafından sayfaya ekleniyor
  `script-src 'self' https://static.cloudflareinsights.com ${[...hashes].sort().join(' ')}`,
  // Kod renklendirme ve bileşenler satır içi stil kullanıyor
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  // Küçük font parçaları derlemede data: olarak gömülüyor
  "font-src 'self' data:",
  // Projeler sayfası GitHub repolarını tarayıcıdan çekiyor
  "connect-src 'self' https://api.github.com https://cloudflareinsights.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const ctf = JSON.parse(await readFile(path.resolve('src/data/ctf.json'), 'utf8'));

const headers = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin

/ctf/*
  X-Flag: ${ctf.m.header}

/en/ctf/*
  X-Flag: ${ctf.m.header}

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
`;

await writeFile(path.join(DIST, '_headers'), headers);
console.log(`[security-headers] dist/_headers yazıldı (${hashes.size} satır içi script özeti)`);
