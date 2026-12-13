import { PROFILE, UI } from '@/data';

// Evaluated at build time (static prerender).
const buildDate = new Date();
const lastUpdated = buildDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

export default function Footer() {
  const year = buildDate.getFullYear();
  const link = 'hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm';
  return (
    <footer className="border-t border-line">
      <div className="page-container flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {PROFILE.name} · {UI.footer.location}
        </p>
        <ul className="flex flex-wrap gap-4">
          <li><a className={link} href={PROFILE.github} target="_blank" rel="noopener noreferrer">{UI.contact.github}</a></li>
          <li><a className={link} href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">{UI.contact.linkedin}</a></li>
          <li><a className={link} href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
        </ul>
        <p className="font-mono text-xs">{UI.footer.lastUpdated} {lastUpdated}</p>
      </div>
    </footer>
  );
}
