import { PROFILE, UI } from '@/data';
import { ButtonLink } from '@/components/ui/Button';
import CopyEmailButton from '@/components/ui/CopyEmailButton';
import SocialIcons from '@/components/ui/SocialIcons';
import SafeImage from '@/components/ui/SafeImage';

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <section id="top" aria-labelledby="hero-heading" className="page-container relative pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7 lg:col-span-8">
            <p className="hero-item font-mono text-xs text-muted sm:text-sm" style={{ animationDelay: '0ms' }}>
              {PROFILE.availability}
            </p>
            <h1 id="hero-heading" className="hero-item mt-5 text-4xl font-bold tracking-tight text-fg sm:text-5xl lg:text-6xl" style={{ animationDelay: '60ms' }}>
              {PROFILE.name}
            </h1>
            <p className="hero-item mt-4 text-lg text-muted sm:text-xl" style={{ animationDelay: '120ms' }}>
              {PROFILE.subtitle}
            </p>
            <p className="hero-item mt-5 max-w-2xl leading-relaxed text-fg/90" style={{ animationDelay: '180ms' }}>
              {PROFILE.bio}
            </p>
            <div className="hero-item mt-7 flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
              <ButtonLink href="#projects">{UI.hero.explore}</ButtonLink>
              <CopyEmailButton />
              <SocialIcons />
            </div>
          </div>
          <figure className="hero-item mx-auto w-full max-w-[220px] md:col-span-5 md:max-w-[260px] lg:col-span-4" style={{ animationDelay: '200ms' }}>
            <SafeImage
              src={PROFILE.photo.src}
              alt={PROFILE.photo.alt}
              fallbackLabel={PROFILE.name}
              width={800}
              height={1000}
              priority
              sizes="260px"
              className="h-auto w-full rounded-xl border border-line bg-surface object-cover"
            />
            <figcaption className="mt-2 font-mono text-xs text-muted">{PROFILE.photo.caption}</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
