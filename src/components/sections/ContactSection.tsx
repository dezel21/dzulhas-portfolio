import { Mail } from 'lucide-react';
import { PROFILE, UI } from '@/data';
import { ButtonLink } from '@/components/ui/Button';
import CopyEmailButton from '@/components/ui/CopyEmailButton';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/SocialIcons';
import Reveal from '@/components/ui/Reveal';

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line">
      <div className="page-container py-16 md:py-24">
        <h2 id="contact-heading" className="text-3xl font-bold tracking-tight text-fg">{UI.contact.heading}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">{PROFILE.availabilityDetail}</p>
        <Reveal className="mt-8 flex flex-wrap gap-3">
          <CopyEmailButton variant="primary" />
          <ButtonLink variant="secondary" href={`mailto:${PROFILE.email}`}>
            <Mail aria-hidden size={16} />{UI.contact.emailMe}
          </ButtonLink>
          <ButtonLink variant="secondary" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon size={16} />{UI.contact.linkedin}
          </ButtonLink>
          <ButtonLink variant="secondary" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon size={16} />{UI.contact.github}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
