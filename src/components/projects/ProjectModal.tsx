'use client';
import { useEffect, useRef } from 'react';
import { m } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import { UI } from '@/data';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { ButtonLink } from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SafeImage from '@/components/ui/SafeImage';
import { GitHubIcon } from '@/components/ui/SocialIcons';
import { TechTags } from './ProjectCard';

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{title}</h3>
      <div className="mt-2 leading-relaxed text-fg">{children}</div>
    </section>
  );
}

export default function ProjectModal({ project: p, onClose }: { project: ProjectItem; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnTo = typeof document !== 'undefined' ? document.getElementById(`card-${p.id}`) : null;
  useFocusTrap(dialogRef, true, returnTo);
  useLockBodyScroll(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const titleId = `modal-title-${p.id}`;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <m.div
        aria-hidden
        className="absolute inset-0 bg-slate-950/60"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
      />
      <m.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-line bg-surface p-6 shadow-2xl focus:outline-none sm:rounded-2xl sm:p-8"
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={UI.a11y.closeModal}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <X aria-hidden size={18} />
        </button>

        <header className="pr-12">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="accent">{p.category}</Badge>
            <Badge variant="muted">{p.type}</Badge>
            <Badge variant={p.status === 'In Progress' ? 'status' : 'muted'}>{p.status}</Badge>
            {p.buildNote && <Badge variant="warn">{UI.projects.aiAssisted}</Badge>}
          </div>
          <h2 id={titleId} className="mt-4 text-2xl font-bold leading-tight text-fg sm:text-3xl">{p.title}</h2>
          <p className="mt-2 font-mono text-xs text-muted">
            {[p.period, p.role, p.teamSize].filter(Boolean).join(' · ')}
          </p>
        </header>

        <div className="mt-6 overflow-hidden rounded-xl border border-line">
          <SafeImage
            src={p.imagePath}
            alt={p.title}
            fallbackLabel={p.title}
            width={1600}
            height={900}
            sizes="(min-width: 768px) 720px, 100vw"
            className="h-auto w-full"
          />
        </div>

        <Block title={UI.modal.problem}><p>{p.problem}</p></Block>
        <Block title={UI.modal.contribution}><p>{p.contribution}</p></Block>
        <Block title={UI.modal.highlights}>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            {p.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </Block>
        <Block title={UI.modal.outcome}><p>{p.outcome}</p></Block>
        {p.limitations && <Block title={UI.modal.limitations}><p>{p.limitations}</p></Block>}
        {p.buildNote && (
          <aside className="mt-6 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4">
            <p className="font-mono text-xs uppercase tracking-wider text-amber-800 dark:text-amber-300">{UI.modal.buildNote}</p>
            <p className="mt-1 text-sm leading-relaxed text-fg">{p.buildNote}</p>
          </aside>
        )}
        <Block title={UI.modal.techStack}><TechTags items={p.techStack} /></Block>

        {(p.liveUrl || p.repoUrl || (p.proofLinks && p.proofLinks.length > 0)) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {p.liveUrl && (
              <ButtonLink href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink aria-hidden size={16} />{UI.modal.liveDemo}
              </ButtonLink>
            )}
            {p.repoUrl && (
              <ButtonLink variant="secondary" href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                <GitHubIcon size={16} />{UI.modal.source}
              </ButtonLink>
            )}
            {p.proofLinks?.map((l) => (
              <ButtonLink key={l.url} variant="secondary" href={l.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink aria-hidden size={16} />{l.label}
              </ButtonLink>
            ))}
          </div>
        )}
      </m.div>
    </div>
  );
}
