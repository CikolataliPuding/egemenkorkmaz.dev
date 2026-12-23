// Kartopu ve kardan adam: birikintiyi tutup sürükleyince top oluşur, yerde yuvarlandıkça büyür (altındaki karı toplar),
// bırakılınca düşer. Üst üste üç top kardan adam olur. Çift tıklama topu dağıtır. Yalnızca süs; hiçbir işlev buna bağlı değil.

export interface Ground {
  /** Birikintinin sabitlendiği öğe (.snowpile); toplar bunun içine, tabanına göre yerleşir */
  host(): HTMLElement | null;
  width(): number;
  height(x: number): number;
  /** x çevresinden kar al; gerçekten alınan miktarı döndürür */
  scoop(x: number, r: number): number;
  /** Dağılan toptan kar geri bırak */
  drop(x: number, r: number): void;
  active(): boolean;
  /** Üç top tamamlandığında */
  onSnowman?(x: number, top: number): void;
}

interface Ball {
  x: number;
  y: number; // topun altının zeminden yüksekliği
  r: number;
  vy: number;
  spin: number;
  el: HTMLElement;
}
type Stack = Ball[]; // alttan üste

const KEY = 'snowmen';
const MAX_STACKS = 8;
const OVERLAP = 0.86;
const small = () => innerWidth < 640;
const maxR = () => (small() ? 30 : 44);

const HEAD = `<svg viewBox="-50 -50 100 100" class="deco"><circle cx="-16" cy="-8" r="5.5" fill="#1b1824"/><circle cx="16" cy="-8" r="5.5" fill="#1b1824"/><path d="M-2 2 L38 11 L-1 15 Z" fill="#e8833a"/><g fill="#1b1824"><circle cx="-18" cy="20" r="2.6"/><circle cx="-8" cy="26" r="2.6"/><circle cx="4" cy="27" r="2.6"/><circle cx="15" cy="22" r="2.6"/></g><g fill="#54477a"><rect x="-37" y="-52" width="74" height="9" rx="3"/><rect x="-24" y="-92" width="48" height="42" rx="3"/></g><rect x="-24" y="-61" width="48" height="8" fill="#cfae6b"/></svg>`;
// Bir elinde sitenin logosundaki büyüteç var
const BODY = `<svg viewBox="-50 -50 100 100" class="deco"><g fill="none" stroke="#8b6b4a" stroke-width="5" stroke-linecap="round"><path d="M-44 -10 L-86 -38 M-70 -27 L-74 -48"/><path d="M44 -10 L82 -32"/></g><g fill="none" stroke="#cfae6b" stroke-linecap="round"><path d="M80 -28 L92 -46" stroke-width="7"/><circle cx="102" cy="-62" r="18" stroke-width="5" fill="rgb(207 174 107 / .15)"/></g><g fill="#1b1824"><circle cx="0" cy="-14" r="4.5"/><circle cx="0" cy="6" r="4.5"/><circle cx="0" cy="26" r="4.5"/></g><path d="M-34 -42 Q0 -26 34 -42 L31 -30 Q0 -15 -31 -30 Z" fill="#b0823a"/><path d="M-22 -30 L-26 6 L-13 6 L-11 -26 Z" fill="#b0823a"/></svg>`;

export function createSnowballs(g: Ground, onHint: (x: number) => void) {
  let stacks: Stack[] = [];
  let drag: { stack: Stack; dx: number; dy: number; lastX: number; id: number } | null = null;
  let loaded = false;

  /** Kar ince olsa da rahat tutulsun */
  const reach = (x: number) => Math.max(g.height(x), 14) + 4;
  const rest = (b: Ball) => Math.max(0, g.height(b.x) - 4 - b.r * 0.1);

  function makeBall(x: number, r: number): Ball {
    const el = document.createElement('div');
    el.className = 'snowball';
    el.innerHTML = '<div class="snowball-in"></div>';
    g.host()?.append(el);
    return { x, y: 0, r, vy: 0, spin: 0, el };
  }

  function draw(b: Ball) {
    b.el.style.width = b.el.style.height = `${2 * b.r}px`;
    b.el.style.transform = `translate(${b.x - b.r}px, ${-b.y}px)`;
    (b.el.firstElementChild as HTMLElement).style.transform = `rotate(${b.spin}rad)`;
  }

  /** Üstteki topları alttakine göre dizer */
  function layout(s: Stack) {
    for (let i = 1; i < s.length; i++) {
      s[i].x = s[0].x;
      s[i].y = s[i - 1].y + 2 * s[i - 1].r * OVERLAP;
    }
    s.forEach(draw);
  }

  function dress(s: Stack, pop = false) {
    s.forEach((b, i) => {
      const want = s.length === 3 ? ['', BODY, HEAD][i] : '';
      const has = b.el.querySelector('.deco');
      if (!want) has?.remove();
      else if (!has) b.el.insertAdjacentHTML('beforeend', want);
      b.el.style.zIndex = String(i);
      if (pop && s.length === 3) b.el.firstElementChild!.animate([{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], { duration: 320, delay: i * 60 });
    });
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(stacks.map((s) => ({ x: +(s[0].x / g.width()).toFixed(3), r: s.map((b) => Math.round(b.r)) }))));
    } catch {}
  }

  function load() {
    loaded = true;
    try {
      const data = JSON.parse(localStorage.getItem(KEY) ?? '[]');
      if (!Array.isArray(data)) return;
      for (const d of data.slice(0, MAX_STACKS)) {
        const x = Number(d?.x);
        const radii = Array.isArray(d?.r) ? d.r.map(Number).filter((r: number) => r >= 6 && r <= 60) : [];
        if (!(x >= 0 && x <= 1) || !radii.length) continue;
        const s: Stack = radii.slice(0, 3).map((r: number) => makeBall(x * g.width(), Math.min(r, maxR())));
        s[0].y = rest(s[0]);
        layout(s);
        dress(s);
        stacks.push(s);
      }
    } catch {}
  }

  function burst(s: Stack, from = 0) {
    for (const b of s.splice(from)) {
      g.drop(b.x, b.r);
      b.el.animate([{ opacity: 1 }, { opacity: 0, scale: 1.4 }], { duration: 220 }).onfinish = () => b.el.remove();
    }
    dress(s);
    stacks = stacks.filter((x) => x.length);
    save();
  }

  const local = (e: PointerEvent) => {
    const base = g.host()?.getBoundingClientRect().bottom ?? innerHeight;
    return { x: e.clientX, up: base - e.clientY };
  };

  function down(e: PointerEvent) {
    if (!g.active() || drag || e.button !== 0) return;
    const t = e.target as HTMLElement;
    const { x, up } = local(e);
    const el = t.closest?.<HTMLElement>('.snowball');
    let s: Stack | undefined;
    if (el) {
      const from = stacks.find((q) => q.some((b) => b.el === el))!;
      const i = from.findIndex((b) => b.el === el);
      s = from.splice(i);
      stacks = stacks.filter((q) => q.length);
      if (from.length) dress(from);
    } else {
      // Karın kendisine basıldı mı? Altında bağlantı ya da düğme varsa ona karışma
      if (up < 0 || up > reach(x)) return;
      if (t.closest?.('a, button, input, textarea, select, dialog, [role="dialog"], [aria-modal="true"]')) return;
      while (stacks.length >= MAX_STACKS) burst(stacks[0]);
      s = [makeBall(x, small() ? 7 : 9)];
      s[0].y = rest(s[0]);
      g.scoop(x, 8);
    }
    stacks.push(s);
    drag = { stack: s, dx: el ? s[0].x - x : 0, dy: el ? s[0].y - up : -s[0].r, lastX: s[0].x, id: e.pointerId };
    s.forEach((b) => (b.vy = 0));
    layout(s);
    dress(s);
    document.documentElement.classList.add('snow-drag');
    e.preventDefault();
  }

  function move(e: PointerEvent) {
    if (!drag) {
      if (e.pointerType !== 'mouse' || !g.active()) return;
      const { x, up } = local(e);
      const over = up >= 0 && up <= reach(x) && !(e.target as HTMLElement).closest?.('a, button, input, dialog, [role="dialog"]');
      document.documentElement.classList.toggle('snow-hover', over);
      if (over) onHint(x);
      return;
    }
    if (e.pointerId !== drag.id) return;
    const { x, up } = local(e);
    const b = drag.stack[0];
    b.x = Math.min(g.width() - b.r * 0.6, Math.max(b.r * 0.6, x + drag.dx));
    const floor = rest(b);
    const want = up + drag.dy;
    b.y = Math.max(floor, want);
    const d = b.x - drag.lastX;
    drag.lastX = b.x;
    // Yerdeyse yuvarlanır ve altındaki karı toplayarak büyür
    if (want <= floor + 6 && drag.stack.length === 1) {
      b.spin += d / b.r;
      if (b.r < maxR()) {
        const got = g.scoop(b.x, b.r) * Math.min(1, Math.abs(d) / 12);
        b.r = Math.min(maxR(), Math.sqrt(b.r * b.r + Math.abs(d) * 0.9 + got * 6));
      }
      b.y = rest(b);
    }
    layout(drag.stack);
  }

  function up(e: PointerEvent) {
    if (!drag || e.pointerId !== drag.id) return;
    const s = drag.stack;
    drag = null;
    document.documentElement.classList.remove('snow-drag');
    const b = s[0];
    // Başka bir topun üstüne mi bırakıldı?
    const under = stacks
      .filter((q) => q !== s && q.length + s.length <= 3)
      .find((q) => {
        const top = q[q.length - 1];
        return Math.abs(top.x - b.x) < top.r * 1.1 && b.y > top.y + top.r * 0.5;
      });
    if (under) {
      const top = under[under.length - 1];
      // Önce tam üstüne hizala, sonra kısa bir düşüşle otur
      const gap = Math.max(0, b.y - (top.y + 2 * top.r * OVERLAP));
      stacks = stacks.filter((q) => q !== s);
      under.push(...s);
      layout(under);
      dress(under, true);
      if (under.length === 3) g.onSnowman?.(under[0].x, under[2].y + under[2].r * 3.4);
      if (gap > 2) s.forEach((q) => q.el.animate([{ translate: `0 ${-gap}px` }, { translate: '0 0' }], { duration: Math.min(320, 90 + gap * 1.2), easing: 'cubic-bezier(.5,0,.9,.6)' }));
    } else {
      // Yerde başka bir topun içine girmesin
      for (const q of stacks) {
        if (q === s) continue;
        const min = (q[0].r + b.r) * 0.92;
        const dist = b.x - q[0].x;
        if (Math.abs(dist) < min) b.x = Math.min(g.width() - b.r, Math.max(b.r, q[0].x + (dist < 0 ? -min : min)));
      }
      layout(s);
    }
    save();
  }

  function dbl(e: MouseEvent) {
    const el = (e.target as HTMLElement).closest?.('.snowball');
    const s = el && stacks.find((q) => q.some((b) => b.el === el));
    if (s) burst(s, s.findIndex((b) => b.el === el));
  }

  document.addEventListener('pointerdown', down);
  document.addEventListener('pointermove', move);
  document.addEventListener('pointerup', up);
  document.addEventListener('pointercancel', up);
  document.addEventListener('dblclick', dbl);
  // Sürüklerken metin seçilmesin
  document.addEventListener('selectstart', (e) => drag && e.preventDefault());

  return {
    /** Her karede: düşen toplar ve yükselen kar */
    step(dt: number) {
      if (!loaded) load();
      for (const s of stacks) {
        if (drag?.stack === s) continue;
        const b = s[0];
        const floor = rest(b);
        if (b.y > floor + 0.5) {
          b.vy += 1900 * dt;
          b.y = Math.max(floor, b.y - b.vy * dt);
          layout(s);
        } else if (b.vy || Math.abs(b.y - floor) > 0.4) {
          b.vy = 0;
          b.y = floor;
          layout(s);
        }
      }
    },
    resize(ratio: number) {
      for (const s of stacks) {
        s[0].x = Math.min(g.width() - s[0].r, Math.max(s[0].r, s[0].x * ratio));
        s.forEach((b) => (b.r = Math.min(b.r, maxR())));
        layout(s);
      }
    },
  };
}
