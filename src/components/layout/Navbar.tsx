'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE, SITE, UI } from '@/data';
import { useClickOutside } from '@/hooks/useClickOutside';
import ThemeToggle from './ThemeToggle';
import CvDropdown from '@/components/ui/CvDropdown';

export default function Navbar() {
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Scroll spy
  useEffect(() => {
    const ids = SITE.nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let best = '';
        let max = 0;
        visible.forEach((r, id) => { if (r > max) { max = r; best = id; } });
        setActive(best);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.01, 0.25, 0.5, 1] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const refs = useMemo(() => [panelRef, toggleRef], []);
  const onOutside = useCallback(() => setOpen(false), []);
  useClickOutside(refs, onOutside, open);

  const toTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const linkCls = (id: string) =>
    `nav-link text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm ${active === id ? 'text-accent' : 'text-muted hover:text-fg'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <nav aria-label={UI.a11y.mainNav} className="page-container flex h-16 items-center justify-between">
        <a href="#" onClick={toTop} aria-label={UI.a11y.backToTop} className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm">
          <span aria-hidden className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent font-mono text-[11px] font-bold text-white dark:text-bg">
            {UI.brand.monogram}
          </span>
          {PROFILE.shortName}
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {SITE.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className={linkCls(n.href.slice(1))} aria-current={active === n.href.slice(1) ? 'true' : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <CvDropdown />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? UI.a11y.closeMenu : UI.a11y.openMenu}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {open ? <X aria-hidden size={18} /> : <Menu aria-hidden size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div ref={panelRef} id="mobile-menu" className="dropdown-in border-t border-line bg-surface px-5 pb-5 pt-3 md:hidden">
          <ul className="flex flex-col">
            {SITE.nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-2 py-2.5 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${active === n.href.slice(1) ? 'text-accent' : 'text-fg'}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <CvDropdown />
          </div>
        </div>
      )}
    </header>
  );
}
