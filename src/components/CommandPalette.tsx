import { useEffect, useMemo, useRef, useState } from 'react';
import { navigate } from 'astro:transitions/client';

export interface PaletteItem {
  id: string;
  label: string;
  group: 'pages' | 'content' | 'actions';
  href?: string;
  action?: 'theme';
  hint?: string;
  keywords?: string;
}

interface Props {
  items: PaletteItem[];
  lang: 'tr' | 'en';
  labels: { placeholder: string; empty: string; pages: string; content: string; actions: string };
}

const norm = (s: string, lang: string) =>
  s
    .toLocaleLowerCase(lang === 'tr' ? 'tr-TR' : 'en-US')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i');

export default function CommandPalette({ items, lang, labels }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lastFocus = useRef<Element | null>(null);

  // Ctrl/Cmd+K ve header'daki butondan gelen olay
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === '/' && !open && !(e.target as HTMLElement)?.closest('input, textarea, [contenteditable]')) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('palette:open', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('palette:open', onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement;
      setQuery('');
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      (lastFocus.current as HTMLElement | null)?.focus?.();
    }
  }, [open]);

  const results = useMemo(() => {
    const q = norm(query.trim(), lang);
    if (!q) return items;
    const words = q.split(/\s+/);
    return items.filter((i) => {
      const hay = norm(`${i.label} ${i.keywords ?? ''} ${i.hint ?? ''}`, lang);
      return words.every((w) => hay.includes(w));
    });
  }, [items, query, lang]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const run = (item: PaletteItem) => {
    setOpen(false);
    if (item.action === 'theme') {
      (window as unknown as { __toggleTheme?: () => void }).__toggleTheme?.();
    } else if (item.href) {
      navigate(item.href);
    }
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = results[active];
      if (item) run(item);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  if (!open) return null;

  const groups: PaletteItem['group'][] = ['pages', 'content', 'actions'];
  let index = -1;

  return (
    <div className="cmdk-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="cmdk" role="dialog" aria-modal="true" aria-label={labels.placeholder}>
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onInputKey}
          placeholder={labels.placeholder}
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdk-list"
          aria-activedescendant={results[active] ? `cmdk-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
        />
        <ul id="cmdk-list" role="listbox" ref={listRef}>
          {results.length === 0 && <li className="cmdk-empty">{labels.empty}</li>}
          {groups.map((g) => {
            const inGroup = results.filter((r) => r.group === g);
            if (!inGroup.length) return null;
            return (
              <li key={g} role="presentation">
                <div className="cmdk-group">{labels[g]}</div>
                <ul role="group" style={{ padding: 0, maxHeight: 'none', overflow: 'visible' }}>
                  {inGroup.map((item) => {
                    index += 1;
                    const i = index;
                    return (
                      <li
                        key={item.id}
                        id={`cmdk-${i}`}
                        role="option"
                        aria-selected={i === active}
                        className="cmdk-item"
                        onMouseMove={() => active !== i && setActive(i)}
                        onClick={() => run(item)}
                      >
                        <span>{item.label}</span>
                        {item.hint && <small>{item.hint}</small>}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
        <div className="cmdk-foot">
          <span>↑↓</span>
          <span>↵</span>
          <span>esc</span>
        </div>
      </div>
    </div>
  );
}
