import { PROFILE, UI } from '@/data';
import Reveal from '@/components/ui/Reveal';

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line">
      <div className="page-container py-16 md:py-20">
        <h2 id="about-heading" className="text-3xl font-bold tracking-tight text-fg">{UI.about.heading}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <Reveal className="rounded-xl border border-line bg-surface p-6 md:col-span-8">
            <div className="space-y-4 leading-relaxed text-fg">
              {PROFILE.about.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{UI.about.aiHeading}</h3>
              <p className="mt-2 leading-relaxed text-fg">{PROFILE.aiNote}</p>
            </div>
          </Reveal>
          <Reveal className="rounded-xl border border-line bg-subtle p-6 md:col-span-4" delay={0.05}>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{UI.about.currentlyHeading}</h3>
            <ul className="mt-4 space-y-4">
              {PROFILE.currently.map((c) => (
                <li key={c} className="border-l-2 border-accent pl-3 text-sm leading-relaxed text-fg">{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
