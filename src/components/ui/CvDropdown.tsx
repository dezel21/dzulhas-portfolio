'use client';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown, FileDown } from 'lucide-react';
import { SITE, UI } from '@/data';
import { useClickOutside } from '@/hooks/useClickOutside';
import { buttonClass } from './Button';

export default function CvDropdown({
  className = '',
  variant = 'secondary'
}: {
  className?: string;
  variant?: 'primary' | 'secondary';
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const menuId = useId();

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  const refs = useMemo(() => [triggerRef, menuRef], []);
  const onOutside = useCallback(() => setOpen(false), []);
  useClickOutside(refs, onOutside, open);

  useEffect(() => {
    if (open) itemRefs.current[0]?.focus();
  }, [open]);

  const focusItem = (i: number) => {
    const n = SITE.cvFiles.length;
    itemRefs.current[(i + n) % n]?.focus();
  };

  const onMenuKey = (e: React.KeyboardEvent) => {
    const idx = itemRefs.current.findIndex((el) => el === document.activeElement);
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); focusItem(idx + 1); break;
      case 'ArrowUp': e.preventDefault(); focusItem(idx - 1); break;
      case 'Home': e.preventDefault(); focusItem(0); break;
      case 'End': e.preventDefault(); focusItem(SITE.cvFiles.length - 1); break;
      case 'Escape': e.preventDefault(); close(); break;
      case 'Tab': close(false); break;
    }
  };

  const onTriggerKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onTriggerKey}
        className={buttonClass(variant, 'px-3')}
      >
        <FileDown aria-hidden size={16} />
        {UI.cv.trigger}
        <ChevronDown aria-hidden size={14} />
      </button>
      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={UI.cv.trigger}
          onKeyDown={onMenuKey}
          className="dropdown-in absolute right-0 z-50 mt-2 w-64 rounded-lg border border-line bg-surface p-1 shadow-lg"
        >
          {SITE.cvFiles.map((f, i) => (
            <a
              key={f.href}
              ref={(el) => { itemRefs.current[i] = el; }}
              role="menuitem"
              tabIndex={-1}
              href={f.href}
              download
              onClick={() => close(false)}
              className="block rounded-md px-3 py-2 text-sm text-fg hover:bg-subtle focus-visible:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              {f.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
