import { OTHER_WORK, UI } from '@/data';
import Badge from '@/components/ui/Badge';
import Reveal from '@/components/ui/Reveal';

export default function OtherWork() {
  return (
    <section id="other-work" aria-labelledby="other-work-heading" className="page-container pb-16 md:pb-20">
      <h2 id="other-work-heading" className="text-xl font-semibold text-fg">{UI.otherWork.heading}</h2>
      <Reveal>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {OTHER_WORK.map((w) => (
            <li key={w.id} className="grid gap-2 py-5 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-4">
                <h3 className="font-medium text-fg">{w.title}</h3>
                <p className="mt-1 font-mono text-xs text-muted">{w.type} · {w.period}</p>
                {w.aiAssisted && (
                  <div className="mt-2"><Badge variant="warn">{UI.projects.aiAssisted}</Badge></div>
                )}
              </div>
              <div className="md:col-span-8">
                <p className="text-sm leading-relaxed text-fg">{w.summary}</p>
                {w.note && <p className="mt-2 text-sm leading-relaxed text-muted">{w.note}</p>}
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {w.tags.map((t) => <li key={t}><Badge>{t}</Badge></li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
