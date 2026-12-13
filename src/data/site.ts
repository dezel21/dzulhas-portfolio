import type { ProjectCategory, TrackKey } from '@/types/portfolio';

export const SITE = {
  nav: [
    { label: 'Projects', href: '#projects' }, { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' }, { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' }
  ],
  tracks: [
    { key: 'all', label: 'All', category: null },
    { key: 'software', label: 'Software Dev', category: 'Software Dev' },
    { key: 'data', label: 'Data & Analytics', category: 'Data & Analytics' },
    { key: 'system', label: 'System & Product', category: 'System & Product' }
  ] as { key: TrackKey; label: string; category: ProjectCategory | null }[],
  cvFiles: [
    { label: 'Software & Application Dev', href: '/cv/CV_Dzulhas_Syahara_Muthahari_Software_Dev.pdf' },
    { label: 'Data & Business Analytics', href: '/cv/CV_Dzulhas_Syahara_Muthahari_Data_Analytics.pdf' },
    { label: 'System & Business Analyst', href: '/cv/CV_Dzulhas_Syahara_Muthahari_System_Analyst.pdf' }
  ]
};

// UI strings (PRD §5 / §6.6). Labels below are taken from the PRD wording.
export const UI = {
  meta: {
    siteUrl: 'https://dzulhas-portfolio.vercel.app',
    title: 'Dzulhas Syahara Muthahari — Information Systems Student',
    description: 'Information Systems student at UPNVJ building web apps, data pipelines, and system specifications. Open for a 5–6 month internship from January 2027 in Jakarta.'
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    github: 'GitHub profile',
    linkedin: 'LinkedIn profile',
    email: 'Send email',
    closeModal: 'Close case study',
    filterLabel: 'Filter projects by track',
    backToTop: 'Back to top'
  },
  hero: { explore: 'Explore Projects' },
  copyEmail: { label: 'Copy Email', copied: 'Copied!' },
  cv: { trigger: 'Download CV' },
  projects: {
    heading: 'Projects',
    viewCaseStudy: 'View Case Study →',
    aiAssisted: 'AI-assisted',
    aiLine: 'Most of these projects were built with AI assistance. Where it did most of the implementation, the case study says so.',
    empty: 'No projects in this track.'
  },
  modal: {
    problem: 'Context & Problem',
    contribution: 'My Role & Contribution',
    highlights: 'What I Built',
    outcome: 'Outcome',
    limitations: 'Limitations & Notes',
    buildNote: 'AI-assisted',
    techStack: 'Tech stack',
    liveDemo: 'View Live Demo',
    source: 'Source Code',
    imageFallback: 'Image not available'
  },
  otherWork: { heading: 'Other work' },
  about: { heading: 'About', aiHeading: 'How I use AI', currentlyHeading: 'Currently' },
  skills: { heading: 'Skills' },
  experience: {
    heading: 'Experience & Education',
    leadership: 'Leadership',
    education: 'Education',
    highlights: 'Competitions & Academic Grants'
  },
  contact: { heading: 'Contact', emailMe: 'Email me', linkedin: 'LinkedIn', github: 'GitHub' },
  footer: { location: 'Jakarta', lastUpdated: 'Last updated' },
  brand: { monogram: 'DS' }
};
