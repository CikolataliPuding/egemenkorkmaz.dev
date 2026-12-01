// Sosyal medya paylaşım kartlarını (1200x630 PNG) derleme sırasında üretir.
import fs from 'node:fs';
import path from 'node:path';
import satori, { type SatoriOptions } from 'satori';
import sharp from 'sharp';

const W = 1200;
const H = 630;

const C = {
  bg: '#0a0a0f',
  text: '#e7e7ec',
  muted: '#9a9aa6',
  border: '#23232d',
  a: '#818cf8',
  b: '#c084fc',
};

const fontDir = (pkg: string) => path.join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files');
const font = (pkg: string, file: string) => fs.readFileSync(path.join(fontDir(pkg), file));

type Font = SatoriOptions['fonts'][number];
let fontsCache: Font[] | undefined;
function fonts() {
  if (fontsCache) return fontsCache;
  const list: Font[] = [];
  // latin + latin-ext: Türkçe karakterler (ğ, ş, ı, İ...) latin-ext içinde
  for (const subset of ['latin', 'latin-ext']) {
    for (const weight of [400, 600, 700] as const) {
      list.push({ name: subset === 'latin' ? 'Inter' : 'Inter Ext', data: font('inter', `inter-${subset}-${weight}-normal.woff`), weight, style: 'normal' });
    }
    for (const weight of [400, 500] as const) {
      list.push({
        name: subset === 'latin' ? 'JetBrains Mono' : 'JetBrains Mono Ext',
        data: font('jetbrains-mono', `jetbrains-mono-${subset}-${weight}-normal.woff`),
        weight,
        style: 'normal',
      });
    }
  }
  fontsCache = list;
  return list;
}

const logo = (size: number) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="56" y2="56"><stop offset="0" stop-color="${C.a}"/><stop offset="1" stop-color="${C.b}"/></linearGradient></defs><g fill="none" stroke="url(#g)" stroke-linecap="round"><path d="M47 30 A17 17 0 1 0 41.2 42.8" stroke-width="6.5"/><path d="M14 30 H47" stroke-width="6.5"/><path d="M45 46 L53 54" stroke-width="7.5"/></g></svg>`;
  return <img src={`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`} width={size} height={size} />;
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: W,
        height: H,
        display: 'flex',
        flexDirection: 'column',
        background: C.bg,
        backgroundImage: `radial-gradient(circle at 92% 0%, rgba(129,140,248,0.22), transparent 45%), radial-gradient(circle at 0% 100%, rgba(192,132,252,0.16), transparent 40%)`,
        color: C.text,
        fontFamily: 'Inter, Inter Ext',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: W - 144, height: H - 64 - 64, margin: '64px 72px 0' }}>
        {children}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 8,
          backgroundImage: `linear-gradient(90deg, ${C.a}, ${C.b})`,
        }}
      />
    </div>
  );
}

function Brand() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      {logo(48)}
      <div style={{ display: 'flex', fontFamily: 'JetBrains Mono, JetBrains Mono Ext', fontSize: 26, color: C.muted }}>
        egemenkorkmaz.dev
      </div>
    </div>
  );
}

export interface PostCard {
  kind: string;
  title: string;
  description: string;
  meta: string[];
  tags: string[];
}

function PostCardView(p: PostCard) {
  const titleSize = p.title.length > 60 ? 54 : p.title.length > 36 ? 64 : 76;
  return (
    <Frame>
      <Brand />
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
        <div
          style={{
            display: 'flex',
            fontFamily: 'JetBrains Mono, JetBrains Mono Ext',
            fontSize: 24,
            fontWeight: 500,
            color: C.a,
            textTransform: 'uppercase',
            letterSpacing: 3,
            marginBottom: 20,
          }}
        >
          {p.kind}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -2,
            maxWidth: 1000,
          }}
        >
          {p.title}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            color: C.muted,
            marginTop: 24,
            lineHeight: 1.4,
            maxWidth: 960,
          }}
        >
          {p.description.length > 140 ? `${p.description.slice(0, 137)}…` : p.description}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'JetBrains Mono, JetBrains Mono Ext',
          fontSize: 22,
          color: C.muted,
          
        }}
      >
        <div style={{ display: 'flex', gap: 12 }}>{p.meta.join('  ·  ')}</div>
        <div style={{ display: 'flex', gap: 12 }}>
          {p.tags.slice(0, 3).map((t) => (
            <div
              style={{
                display: 'flex',
                color: C.a,
                background: 'rgba(129,140,248,0.12)',
                padding: '6px 14px',
                borderRadius: 8,
              }}
            >
              #{t}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export interface SiteCard {
  name: string;
  tagline: string;
  links: string;
}

function SiteCardView(s: SiteCard) {
  return (
    <Frame>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
        {logo(112)}
        <div style={{ display: 'flex', fontSize: 88, fontWeight: 700, letterSpacing: -3, marginTop: 36 }}>
          {s.name}
          <span style={{ color: C.b }}>.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 32, color: C.muted, marginTop: 18, maxWidth: 920, lineHeight: 1.4 }}>
          {s.tagline}
        </div>
      </div>
      <div style={{ display: 'flex', fontFamily: 'JetBrains Mono, JetBrains Mono Ext', fontSize: 24, color: C.muted }}>
        {s.links}
      </div>
    </Frame>
  );
}

async function toPng(node: React.ReactNode) {
  const svg = await satori(node as React.ReactElement, { width: W, height: H, fonts: fonts() });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

export const renderPostCard = (p: PostCard) => toPng(<PostCardView {...p} />);
export const renderSiteCard = (s: SiteCard) => toPng(<SiteCardView {...s} />);
