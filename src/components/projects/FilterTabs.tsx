'use client';
import { useRef } from 'react';
import { SITE, UI } from '@/data';
import type { TrackKey } from '@/types/portfolio';

export default function FilterTabs({ value, onChange }: { value: TrackKey; onChange: (t: TrackKey) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = SITE.tracks.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (i + 1) % n;
    else if (e.key === 'ArrowLeft') next = (i - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    refs.current[next]?.focus();
    onChange(SITE.tracks[next].key);
  };

  return (
    <div role="tablist" aria-label={UI.a11y.filterLabel} className="flex flex-wrap gap-2">
      {SITE.tracks.map((t, i) => {
        const selected = t.key === value;
        return (
          <button
            key={t.key}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls="project-list"
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(t.key)}
            onKeyDown={(e) => onKey(e, i)}
            className={`rounded-full border px-4 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
              selected ? 'border-accent bg-accent text-white dark:text-bg' : 'border-line bg-subtle text-muted hover:text-fg'
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
