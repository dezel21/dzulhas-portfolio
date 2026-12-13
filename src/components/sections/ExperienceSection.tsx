import { EDUCATION, HIGHLIGHTS, LEADERSHIP, UI } from '@/data';
import Reveal from '@/components/ui/Reveal';

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-t border-line">
      <div className="page-container py-16 md:py-20">
        <h2 id="experience-heading" className="text-3xl font-bold tracking-tight text-fg">{UI.experience.heading}</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{UI.experience.leadership}</h3>
            <p className="mt-2 font-semibold text-fg">{LEADERSHIP.org}</p>
            <ol className="mt-5 space-y-6 border-l border-line pl-6">
              {LEADERSHIP.entries.map((e) => (
                <li key={e.title} className="relative">
                  <span aria-hidden className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg" />
                  <p className="font-mono text-xs text-muted">{e.period}</p>
                  <h4 className="mt-1 font-medium text-fg">{e.title}</h4>
                  {e.points?.map((pt) => (
                    <p key={pt} className="mt-1.5 text-sm leading-relaxed text-muted">{pt}</p>
                  ))}
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="space-y-10 md:col-span-5">
            <Reveal>
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{UI.experience.education}</h3>
              <div className="mt-3 rounded-xl border border-line bg-surface p-5">
                <p className="font-semibold text-fg">{EDUCATION.school}</p>
                <p className="mt-1 text-sm text-fg">{EDUCATION.degree}</p>
                <p className="mt-2 font-mono text-xs text-muted">{EDUCATION.period}</p>
                <p className="mt-1 font-mono text-xs text-muted">{EDUCATION.gpa}</p>
              </div>
            </Reveal>
            <Reveal>
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{UI.experience.highlights}</h3>
              <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-surface">
                {HIGHLIGHTS.map((h) => (
                  <li key={h.title} className="p-4">
                    <p className="font-medium text-fg">{h.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{h.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
