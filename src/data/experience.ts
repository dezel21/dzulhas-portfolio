import type { TimelineEntry } from '@/types/portfolio';

export const LEADERSHIP: { org: string; entries: TimelineEntry[] } = {
  org: 'HIMA S1 Sistem Informasi UPNVJ',
  entries: [
    { title: 'President (Elected, term 2027–2028)', period: 'Elected Nov 2026', points: ['Elected through PEMIRA FIK 2026; preparing the cabinet structure and a program roadmap for 5 academic, career, and community programs ahead of the formal inauguration.'] },
    { title: 'Head of Cadreization Division (PSDM)', period: 'Jan 2026 – Present', points: ['Lead division staff in executing student onboarding programs (Welcoming S1 SI Day, INFOSEA 2026, ORASI 2026); coordinate with student representatives (KEMA) and the internal audit unit (SPI).'] },
    { title: 'Staff of Creative Economy Department', period: 'Jan 2025 – Jan 2026', points: ['Coordinated fundraising programs through student merchandise, food, and digital service sales, and managed promotional media.'] },
    { title: 'PEMIRA FIK UPNVJ 2024 — Staff of Legal Division', period: 'Oct 2024 – Nov 2024', points: ['Drafted, socialized, and enforced faculty election regulations across candidate registration, debate, campaign, and voting stages.'] }
  ]
};
export const EDUCATION = {
  school: 'Universitas Pembangunan Nasional "Veteran" Jakarta',
  degree: 'B.Sc. in Information Systems',
  period: '2024 – Present (Expected 2028)',
  gpa: 'Current GPA: 3.82/4.00'
};
export const HIGHLIGHTS = [
  { title: 'MIA 2026 Competition', detail: 'Product Strategist & System Analyst for the AKAR village transparency platform.' },
  { title: 'PKM-PI 2026 Grant Proposal', detail: 'Team Lead for the SPARK (PKP-Connect Learning) LMS proposal; passed university-level selection.' },
  { title: '#JuaraVibeCoding 2026', detail: 'Solo completed submission with SantiVibe (anti-doomscrolling Flask + Gemini web app).' }
];
