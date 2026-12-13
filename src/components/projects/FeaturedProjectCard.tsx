import type { ProjectItem } from '@/types/portfolio';
import { UI } from '@/data';
import SafeImage from '@/components/ui/SafeImage';
import { ProjectTags, TechTags } from './ProjectCard';

export default function FeaturedProjectCard({ project: p, onOpen }: { project: ProjectItem; onOpen: (p: ProjectItem, el: HTMLElement) => void }) {
  return (
    <article className="card-lift overflow-hidden rounded-xl border border-line bg-surface">
      <button
        type="button"
        id={`card-${p.id}`}
        onClick={(e) => onOpen(p, e.currentTarget)}
        aria-haspopup="dialog"
        className="grid w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus md:grid-cols-12"
      >
        <div className="border-b border-line md:col-span-5 md:border-b-0 md:border-r">
          <SafeImage
            src={p.imagePath}
            alt=""
            fallbackLabel={p.title}
            width={1600}
            height={900}
            sizes="(min-width: 768px) 460px, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-3 p-6 md:col-span-7">
          <ProjectTags p={p} />
          <p className="font-mono text-xs text-muted">{p.period}</p>
          <h3 className="text-xl font-semibold leading-snug text-fg sm:text-2xl">{p.title}</h3>
          <p className="text-sm text-muted">{p.role}</p>
          <p className="line-clamp-2 leading-relaxed text-fg/90">{p.summary}</p>
          <TechTags items={p.techStack.slice(0, 4)} />
          <span className="mt-1 text-sm font-medium text-accent">{UI.projects.viewCaseStudy}</span>
        </div>
      </button>
    </article>
  );
}
