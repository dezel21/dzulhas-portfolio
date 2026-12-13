import { SKILLS, UI } from '@/data';
import Reveal from '@/components/ui/Reveal';

export default function SkillsSection() {
  const main = SKILLS.filter((g) => !g.muted);
  const muted = SKILLS.filter((g) => g.muted);
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-t border-line">
      <div className="page-container py-16 md:py-20">
        <h2 id="skills-heading" className="text-3xl font-bold tracking-tight text-fg">{UI.skills.heading}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {main.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="font-semibold text-fg">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-subtle px-3 py-1 text-sm text-fg">{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        {muted.map((g) => (
          <Reveal key={g.title} className="mt-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{g.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-full border border-dashed border-line px-3 py-1 text-sm text-muted">{s}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
