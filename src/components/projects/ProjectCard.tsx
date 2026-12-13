import type { ProjectItem } from '@/types/portfolio';
import { UI } from '@/data';
import Badge from '@/components/ui/Badge';

export function ProjectTags({ p }: { p: ProjectItem }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <Badge variant="accent">{p.category}</Badge>
      <Badge variant="muted">{p.type}</Badge>
      {p.status === 'In Progress' && <Badge variant="status">{p.status}</Badge>}
      {p.buildNote && <Badge variant="warn">{UI.projects.aiAssisted}</Badge>}
    </div>
  );
}

export function TechTags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t}><Badge>{t}</Badge></li>
      ))}
    </ul>
  );
}

export default function ProjectCard({ project: p, onOpen }: { project: ProjectItem; onOpen: (p: ProjectItem, el: HTMLElement) => void }) {
  return (
    <article className="card-lift h-full rounded-xl border border-line bg-surface">
      <button
        type="button"
        id={`card-${p.id}`}
        onClick={(e) => onOpen(p, e.currentTarget)}
        aria-haspopup="dialog"
        className="flex h-full w-full flex-col gap-3 rounded-xl p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <ProjectTags p={p} />
        <p className="font-mono text-xs text-muted">{p.period}</p>
        <h3 className="text-lg font-semibold leading-snug text-fg">{p.title}</h3>
        <p className="text-sm text-muted">{p.role}</p>
        <p className="line-clamp-2 text-sm leading-relaxed text-fg/90">{p.summary}</p>
        <div className="mt-auto pt-2">
          <TechTags items={p.techStack.slice(0, 4)} />
        </div>
        <span className="text-sm font-medium text-accent">{UI.projects.viewCaseStudy}</span>
      </button>
    </article>
  );
}
