# Product Requirements Document (Final Master Spec)
**Project Name:** Personal Portfolio Website — Dzulhas Syahara Muthahari
**Version:** 2.1 (Semester 6 Internship Edition — synced with final CVs)
**Target Deployment:** Vercel (`https://dzulhas.vercel.app` or equivalent `.vercel.app` subdomain)

> **Changelog v2.1 (Dec 2026):**
> * **Layout:** shared `.page-container` (max-width 1200px; padding 1.25rem, 2rem from 640px) used by the Navbar, every section, and the Footer. The Hero is shorter so the Projects heading shows at the bottom of the first screen (1536×740).
> * **Hero:** a subtle CSS-only grid sits behind the Hero (1px `--border` lines, 48px spacing, ~0.5 opacity, radial mask, decorative). The sr-only `h2` before the `h1` was removed, and the bio was shortened.
> * **Navbar:** a `DS` monogram before the brand matches `icon.svg`. The `Download CV` trigger now uses the outline (secondary) style, so `Explore Projects` is the only primary CTA on the first screen.
> * **Footer:** `© {year} {name} · Jakarta` · links · `Last updated {Month YYYY}` (set at build time). Replaces "Built with Next.js, deployed on Vercel."
> * **AI disclosure:** one global line under the Projects heading. The `AI-assisted` badge stays only on projects with a `buildNote`. `OtherWorkItem.aiAssisted` shows the same badge in Other work. `aiNote` was rewritten.
> * **Focus rings:** new `--focus` token (light `#2563EB`, dark `#60A5FA`), used as `focus-visible:ring-focus`.
> * **Theme transition:** the global color transition rule was removed. `setTheme()` adds `html.theme-transition` for 300 ms only when the user toggles (inside `prefers-reduced-motion: no-preference`), so there are no transitions on first load.
> * **Cards:** card summaries were shortened to fit the 2-line clamp, and an odd last card in the 2-column grid spans both columns.

> **What changed from v1.0:** 10 curated projects (was 8) synced with the three final CVs; new `About` and `Contact` sections; "Other work" list; honest labeling (project type, status, outcome, limitations, AI-assisted note); deep links per track and per project; split data files; folder restructure; anti-"AI slop" content and visual rules; limited animation via `motion`; schema extended.

---

## 1. Product Overview & Objective

* **Objective:** A fast, clean, responsive, honest portfolio that supports three internship CV tracks — *Software/Application Development*, *Data & Analytics*, and *System/Business Analysis* — and gives a recruiter evidence behind every CV line within a few clicks.
* **Audience:** HR screeners and hiring managers at companies in Jakarta, who spend ~10–30 seconds on a first pass, then (if interested) 2–5 minutes on a project or two.
* **Positioning (one line):** An Information Systems student who builds web apps, works on data pipelines, and writes system specifications — across all three, with realistic scope and honest labels.
* **Tone & Persona:** Authentic, specific, and realistic for a 5th-semester undergraduate. No exaggerated claims, no hype, no heavy 3D, no bloated libraries.
* **Primary Language:** English (consistent with the CVs and LinkedIn).
* **Availability (single source of truth):** Open for internship from **January 2027**, **5–6 months** (minimum 4), **Jakarta**. Must finish by June/July 2027.
* **Success criteria:**
  1. A recruiter understands who this is and what he is looking for within 10 seconds (Hero).
  2. Every CV bullet has a matching project page with the same facts (no contradictions).
  3. Opening a CV's track link (`/?track=data`) lands directly on the relevant projects.
  4. Lighthouse ≥ 90 Performance and ≥ 95 Accessibility / Best Practices / SEO on mobile.

---

## 2. Content Principles (Anti-"AI Slop" Rules)

These rules apply to every string in `src/data/`. The coding agent must not invent copy; use the data below verbatim and ask for missing information instead of filling gaps.

1. **Specific over generic.** Name the project, tools, and numbers. Every number must come from the data files (which come from the CVs / project files).
2. **Banned words/phrases:** passionate, expert, ninja, rockstar, guru, cutting-edge, seamless, innovative, leverage, "crafting digital experiences", "turning ideas into reality", "Hi there 👋". No emojis in headings or body copy.
3. **First person, plain voice.** Short sentences. Describe what *I* did; say "we" only for team context.
4. **Honest labels.** Every project shows its `type` (Course / Competition / Client / Grant Proposal / Team Project), `status` (Completed / In Progress), and, where relevant, `outcome` and `limitations`.
5. **AI-assisted disclosure.** Projects with heavy AI-generated implementation carry a `buildNote` and an "AI-assisted" tag. The About section includes a short, plain statement on how AI tools are used (see §6.1).
6. **No fake proof.** No stock mockups, no placeholder screenshots, no fabricated testimonials, no invented metrics, no dummy social links.
7. **Test:** If the name were hidden, the page should not read like anyone else's portfolio.

---

## 3. Visual Identity & Design System ("Cobalt Grid")

* **Visual Style:** Clean editorial with restrained bento touches (bento only for About/Skills; projects use a clear hierarchy, not identical cards). Inspired by Linear / Vercel documentation.
* **Theme Support:** Default follows the visitor's **system preference** on first visit; the choice is persisted in `localStorage` (`theme` key) via `data-theme="light|dark"` on `<html>`. Toggle always available.
* **No-flash theme:** An inline script in `<head>` (in `layout.tsx`) sets `data-theme` before first paint. Tailwind's dark variant must be bound to `[data-theme="dark"]`.
* **Typography (via `next/font/google`, `display: swap`):**
  * UI & Body & Headings: **Plus Jakarta Sans**
  * Monospace (dates, tags, tech badges, captions): **JetBrains Mono**
  * Strong type scale, left-aligned text, generous whitespace.

### Color Palette Tokens (CSS variables on `:root` / `[data-theme="dark"]`)
| UI Token | Light | Dark | Usage |
| :--- | :--- | :--- | :--- |
| **Background** | `#F4F7FB` | `#0B1120` | Page canvas |
| **Surface / Card** | `#FFFFFF` | `#111827` | Cards, modal, dropdown |
| **Surface Subtle** | `#EBF1F8` | `#1E293B` | Hover, inactive pills |
| **Border** | `#DCE5F2` | `#1E293B` | 1px borders/dividers |
| **Text Primary** | `#0F172A` | `#F8FAFC` | Headings, body |
| **Text Secondary** | `#475569` | `#94A3B8` | Descriptions, dates |
| **Primary Accent** | `#2563EB` | `#3B82F6` | Buttons, active tab, links |
| **Accent Hover** | `#1D4ED8` | `#60A5FA` | Hover |
| **Status Indicator** | `#10B981` | `#34D399` | Availability dot (static, not pulsing) |

### Visual "Don'ts"
No purple/blue gradient backgrounds, no glassmorphism or backdrop blur panels, no floating blobs/orbs, no emoji headings, no identical icon-topped feature cards, no centered-everything layouts, no cursor effects, no particles, no parallax, no scroll-jacking.

### Motion Spec
* **Library:** `motion` (successor to Framer Motion) with `LazyMotion` + `domAnimation` and the `m` component. Used for **exactly three things**:
  1. Layout transitions in the project grid when the track filter changes (`layout`, `AnimatePresence mode="popLayout"`).
  2. Modal enter **and exit** animation (fade + slight scale/translate, ≤ 200 ms).
  3. Scroll reveal via a small `Reveal` wrapper (`whileInView`, `once: true`, fade + 8–12 px translate, ≤ 250 ms).
* **Everything else is CSS only:** hover lift on cards (`transform`/`box-shadow`, ≤ 150 ms), nav link underline, theme color transition (`background-color`, `color`, `border-color`, 200 ms), Hero load stagger (CSS keyframes + `animation-delay`), dropdown open.
* Animate only `transform` and `opacity` (plus color transitions). Respect `prefers-reduced-motion: reduce` (disable reveal/layout/hero animations; keep instant state changes).

---

## 4. Project Folder & Asset Architecture

The AI coding agent **MUST** follow this structure:

```text
dzulhas-portfolio/
├── public/
│   ├── cv/
│   │   ├── CV_Dzulhas_Software_Dev.pdf        # public-safe (no phone number)
│   │   ├── CV_Dzulhas_Data_Analytics.pdf      # public-safe (no phone number)
│   │   └── CV_Dzulhas_System_Analyst.pdf      # public-safe (no phone number)
│   ├── profile/
│   │   └── dzulhas.webp                       # portrait 4:5, ~800x1000
│   └── projects/                              # one folder per project id
│       ├── dealership-platform/cover.webp     # 16:9, 1600x900
│       ├── haiphysio/cover.webp
│       ├── santivibe/cover.webp
│       ├── ecommerce-data-warehouse/cover.webp
│       ├── asian-air-quality/cover.webp
│       ├── mbg-bi-pipeline/cover.webp
│       ├── akar-transparency/cover.webp
│       ├── pkp-connect-lms/cover.webp
│       ├── bpmn-n8n-automation/cover.webp
│       └── cloud-native-fnb/cover.webp
├── src/
│   ├── app/
│   │   ├── globals.css                        # Tailwind + Cobalt Grid CSS variables
│   │   ├── layout.tsx                         # fonts, theme script, metadata
│   │   ├── page.tsx                           # single-page composition
│   │   ├── opengraph-image.tsx                # generated OG card (text only)
│   │   ├── icon.svg                           # monogram favicon
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/    Navbar.tsx, Footer.tsx, ThemeToggle.tsx
│   │   ├── sections/  Hero.tsx, ProjectSection.tsx, OtherWork.tsx, AboutSection.tsx,
│   │   │              SkillsSection.tsx, ExperienceSection.tsx, ContactSection.tsx
│   │   ├── projects/  ProjectCard.tsx, FeaturedProjectCard.tsx, ProjectModal.tsx, FilterTabs.tsx
│   │   └── ui/        Badge.tsx, Button.tsx, Reveal.tsx, CopyEmailButton.tsx, CvDropdown.tsx, SocialIcons.tsx
│   ├── data/
│   │   ├── profile.ts      # name, bio, availability, links, about, currently, AI note
│   │   ├── projects.ts     # PROJECTS (10) + OTHER_WORK
│   │   ├── skills.ts
│   │   ├── experience.ts   # leadership, education, competitions & grants
│   │   ├── site.ts         # nav labels, section titles, UI strings, CV list
│   │   └── index.ts        # re-exports (single source of truth)
│   ├── hooks/     useClickOutside.ts, useLockBodyScroll.ts, useFocusTrap.ts
│   ├── lib/       theme.ts, track.ts (URL track/hash helpers)
│   └── types/     portfolio.ts
├── PRD.md
├── package.json
└── tsconfig.json
```

Images are **WebP**. Cover: 1600×900. Portrait: ~800×1000. Keep each file < 250 KB where possible.

---

## 5. Page Structure & Functional Requirements

**Section order (single page):** Navbar → Hero → Projects (featured + filter + grid) → Other work → About → Skills → Experience & Education → Contact → Footer. Semantic landmarks: `<header>`, `<main>`, `<section id=…>`, `<footer>`. Every section has a visually-hidden or visible heading.

### FR-01: Navbar (`layout/Navbar.tsx`)
* Sticky, **solid** background with 1px bottom border (no blur/glass).
* Left: brand `Dzulhas SM` (smooth scroll to top).
* Right: anchors `Projects`, `About`, `Skills`, `Experience`, `Contact`; `ThemeToggle`; `CvDropdown`.
* Active link highlight via `IntersectionObserver` (scroll spy).
* Mobile: compact menu (hamburger → simple panel), closes on link click / `Escape` / outside click.

### FR-02: Hero (`sections/Hero.tsx`)
* Two-column on desktop (text ~7/12–8/12, photo ~5/12–4/12, max ~260 px); on mobile the photo sits below the headline (max width ~220 px). Compact vertical padding (not full-viewport); the Projects heading should peek at the bottom of a 1536×740 screen.
* **Background:** subtle CSS-only grid (1px `var(--border)` lines, 48 px, opacity ~0.5, radial mask), full-bleed, `aria-hidden`, `pointer-events: none`. No images, JS, or animation.
* **Headings:** the `h1` is the first heading (no sr-only `h2` before it).
* **Availability line:** static dot + `Open for internship · Jan 2027 · 5–6 months · Jakarta` (text from `profile.availability`; dot is **not** pulsing).
* **Headline:** `Dzulhas Syahara Muthahari`; subtitle from data (`Information Systems Undergraduate at UPNVJ · Software Development, Data Analytics & System Analysis`).
* **Bio:** 2–3 sentences from `profile.bio` (see §6.1).
* **Actions:** primary `Explore Projects` (scroll to `#projects`); `Copy Email` (copies `dzulhassyah@gmail.com`, label/tooltip becomes `Copied!` for 2 s, `aria-live="polite"`); icon links GitHub and LinkedIn (inline SVG icons, `aria-label`s).
* **Photo:** `public/profile/dzulhas.webp` via `next/image` (`priority`), rounded-xl, 1px border, descriptive `alt`, small monospace caption from data (`Jakarta · UPNVJ '24`).

### FR-03: CV Dropdown (`ui/CvDropdown.tsx`)
* Button `Download CV ▾` opens an accessible menu (`aria-haspopup="menu"`, `role="menu"`/`menuitem`), keyboard support (Arrow keys, Home/End, `Escape`, Tab closes), closes on outside click, returns focus to the trigger.
* Items (from `site.cvFiles`): `Software & Application Dev`, `Data & Business Analytics`, `System & Business Analyst` → `/cv/*.pdf` with `download`.

### FR-04: Projects, Featured Hierarchy & Filtering (`sections/ProjectSection.tsx`)
* **Filter tabs:** `All` (default), `Software Dev`, `Data & Analytics`, `System & Product` (`role="tablist"` or toggle buttons with `aria-pressed`).
* **Hierarchy:**
  * Projects with `featured: true` (3: AKAR, E-Commerce Data Warehouse, Dealership Platform) render as **wide horizontal cards** (cover image + text) at the top of the list.
  * All other projects render as compact 2-column cards (1-column on mobile) below.
  * Filtering applies to the whole list; featured items of the active track stay first.
* **Card content:** category badge, `type` tag, `status` tag when `In Progress`, `AI-assisted` tag when `buildNote` exists, period, title, role, 2-line summary, top 3–4 tech tags, `View Case Study →`.
* **Deep links:**
  * `/?track=software|data|system` preselects the filter on load. Changing the filter updates the URL (`history.replaceState`, no scroll jump). Mapping: `software → Software Dev`, `data → Data & Analytics`, `system → System & Product`.
  * `#<project-id>` opens that project's modal on load; opening a modal sets the hash, closing removes it.
  * Implement with `window.location` inside `useEffect` (avoid forcing `Suspense` for `useSearchParams`).
* Layout animation per §3.

### FR-05: Case Study Modal (`projects/ProjectModal.tsx`)
* Opens from card click or deep link. Closes via `Escape`, close button, or backdrop click.
* **A11y:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trap, body scroll lock, focus returns to the originating card, visible focus rings.
* **Contents (in order):**
  1. Header: title, category, `type`, `status`, period, role, team size (if present).
  2. Cover via `next/image` with **graceful fallback** (`onError` → styled Cobalt Grid placeholder showing the project title; never a broken image icon).
  3. **Context & Problem** (`problem`)
  4. **My Role & Contribution** (`contribution`)
  5. **What I Built** (`highlights` list)
  6. **Outcome** (`outcome`)
  7. **Limitations & Notes** (`limitations`, only if present)
  8. **Build note** callout (`buildNote`, only if present, labeled "AI-assisted")
  9. Tech stack badges
  10. Action buttons, each rendered only if the field exists: `View Live Demo` (`liveUrl`), `Source Code` (`repoUrl`), plus `proofLinks` (label + URL).

### FR-06: Other Work (`sections/OtherWork.tsx`)
* A compact list (no modals) of smaller or in-progress items from `OTHER_WORK`: title, type, period, one-line summary, tags, and an optional note. Heading: `Other work`.

### FR-07: About (`sections/AboutSection.tsx`)
* Left: 2 short paragraphs (`profile.about`) and the **How I use AI** statement (`profile.aiNote`). The site-wide AI disclosure works in three layers: this statement, one muted line under the Projects heading (`UI.projects.aiLine`), and the `AI-assisted` badge on projects with a `buildNote` and on Other work items with `aiAssisted: true`.
* Right: **Currently** panel (`profile.currently`, 3 short items).
* No photo here (it is in the Hero).

### FR-08: Skills (`sections/SkillsSection.tsx`)
* Four pill-badge groups from `skills.ts` plus a visually lighter **Familiar with** group. **No percentage bars, no stars.**

### FR-09: Experience, Education & Highlights (`sections/ExperienceSection.tsx`)
* Leadership timeline (HIMA S1 Sistem Informasi UPNVJ), education, and `Competitions & Academic Grants`, all from `experience.ts`. Wording must match the CVs.

### FR-10: Contact (`sections/ContactSection.tsx`)
* Short heading + one sentence with the availability from `profile.availability`.
* Buttons: `Copy Email`, `Email me` (`mailto:`), LinkedIn, GitHub. **No phone number anywhere on the site.**

### FR-11: Footer (`layout/Footer.tsx`)
* Minimal, three parts: `© {year} Dzulhas Syahara Muthahari · Jakarta`; links (GitHub, LinkedIn, email); `Last updated {Month YYYY}` generated at build time (en-US, long month + numeric year). Strings in `UI.footer`.

### FR-12: SEO, Metadata & Sharing
* `layout.tsx` metadata: title `Dzulhas Syahara Muthahari — Information Systems Student`, description (1 sentence), `metadataBase`, Open Graph + Twitter card, canonical.
* `opengraph-image.tsx`: text-only card (name + subtitle), Cobalt Grid colors.
* `icon.svg` monogram; `robots.ts`; `sitemap.ts`.
* Optional minimal `Person` JSON-LD (name, url, `sameAs` GitHub/LinkedIn).

---

## 6. Ground-Truth Data (`src/data/`)

The agent **MUST** implement these exact types and populate the data below. Optional fields that have no real value yet (e.g., `repoUrl`, `liveUrl`, `proofLinks`) are **omitted**, never filled with dummy values; the UI renders those buttons conditionally.

### 6.1 `types/portfolio.ts`
```typescript
export type ProjectCategory = 'Software Dev' | 'Data & Analytics' | 'System & Product';
export type ProjectType =
  | 'Course Project' | 'Competition' | 'Client Project'
  | 'Grant Proposal' | 'Team Project';
export type ProjectStatus = 'Completed' | 'In Progress';

export interface ProofLink { label: string; url: string; }

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  type: ProjectType;
  status: ProjectStatus;
  featured?: boolean;
  role: string;
  teamSize?: string;          // e.g. 'Solo', 'Team of 4'
  period: string;
  summary: string;            // card summary (≈2 lines)
  problem: string;
  contribution: string;
  highlights: string[];
  outcome: string;
  limitations?: string;
  buildNote?: string;         // shown with an "AI-assisted" tag
  techStack: string[];
  imagePath: string;
  liveUrl?: string;
  repoUrl?: string;
  proofLinks?: ProofLink[];
}

export interface OtherWorkItem {
  id: string;
  title: string;
  type: ProjectType;
  period: string;
  summary: string;
  tags: string[];
  note?: string;
}

export interface SkillGroup { title: string; items: string[]; muted?: boolean; }

export interface TimelineEntry { title: string; org?: string; period: string; points?: string[]; }
```

### 6.2 `data/profile.ts` (content)
```typescript
export const PROFILE = {
  name: 'Dzulhas Syahara Muthahari',
  shortName: 'Dzulhas SM',
  subtitle: 'Information Systems Undergraduate at UPNVJ · Software Development, Data Analytics & System Analysis',
  availability: 'Open for internship · Jan 2027 · 5–6 months · Jakarta',
  availabilityDetail: 'Available from January 2027 for a 5–6 month internship (minimum 4 months), based in Jakarta, finishing by June/July 2027.',
  email: 'dzulhassyah@gmail.com',
  github: 'https://github.com/dezel21',
  linkedin: 'https://linkedin.com/in/DzulhasSM',
  photo: { src: '/profile/dzulhas.webp', alt: 'Portrait of Dzulhas Syahara Muthahari', caption: "Jakarta · UPNVJ '24" },
  bio: "Information Systems undergraduate at UPNVJ (GPA 3.82/4.00). I've built web apps with Next.js and Flask, worked on SQL data governance and ETL pipelines in team projects, and written PRDs and process models for competition and grant proposals. I'm looking for a 5–6 month internship starting January 2027 in Jakarta.",
  about: [
    "I study Information Systems, which sits between business needs and technical delivery. That is where I'm most comfortable: turning a messy requirement into a clear spec, a working screen, or a clean dataset.",
    "Outside coursework I serve in my faculty's student association (HIMA S1 Sistem Informasi UPNVJ), where I currently head the Cadreization Division and have been elected president for the 2027–2028 term."
  ],
  aiNote: "I use AI coding assistants. For some course projects the implementation was largely AI-generated, and I label those. What I own in every project is the requirements, the architecture decisions, testing, and being able to explain how it works.",
  currently: [
    'Building a vehicle inventory and referral platform for a used car dealership in Solo.',
    'Working through the remaining milestones (M9–M10) of a cloud-native course project.',
    'Preparing the 2027–2028 program roadmap as president-elect of HIMA S1 SI UPNVJ.'
  ]
};
```

### 6.3 `data/projects.ts` — `PROJECTS` (10)
Order in the array = display order within each group (featured items first).

```typescript
import type { ProjectItem, OtherWorkItem } from '@/types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'akar-transparency',
    title: 'AKAR — Village Budget Transparency & Bidding Platform',
    category: 'System & Product',
    type: 'Competition',
    status: 'Completed',
    featured: true,
    role: 'Product Strategist & System Analyst',
    teamSize: 'Team Project',
    period: 'Oct 2026 – Nov 2026',
    summary: 'Village fund transparency and swakelola vendor bidding platform, specified for the MIA 2026 competition.',
    problem: 'Village budget allocations are hard for the public to track, and vendor selection in local swakelola projects lacks transparency.',
    contribution: 'Initiated the product concept, authored the PRD and the competition proposal, and defined the functional specifications with 2 developers.',
    highlights: [
      'Authored the Product Requirements Document and system user flows.',
      'Defined functional rules and validation rules for public budget mutation tracking.',
      'Specified the evaluation criteria for AI-assisted vendor proposal assessment.',
      'Aligned the specifications with the live prototype built by the developers and with the pitch deck.'
    ],
    outcome: 'Delivered the PRD, proposal, and a live prototype for MIA 2026.',
    limitations: 'I was the product and system analyst; the prototype was implemented by the 2 developers on the team.',
    techStack: ['PRD', 'System Analysis', 'User Flows', 'Product Strategy'],
    imagePath: '/projects/akar-transparency/cover.webp',
    liveUrl: 'https://minions-hyuntang-papoy-mia-26.vercel.app'
  },
  {
    id: 'ecommerce-data-warehouse',
    title: 'E-Commerce Data Warehouse & Data Governance',
    category: 'Data & Analytics',
    type: 'Team Project',
    status: 'Completed',
    featured: true,
    role: 'Data Governance & Security Contributor',
    teamSize: 'Team Project',
    period: 'Oct 2026 – Nov 2026',
    summary: 'Dimensional star-schema data warehouse in PostgreSQL with role-based access control and PII masking.',
    problem: 'Analytical queries on raw e-commerce tables risked exposing customers\' personally identifiable information to unauthorized roles.',
    contribution: 'Responsible for the data governance workstream within a student data engineering team: RBAC and PII masking in PostgreSQL.',
    highlights: [
      'Configured RBAC privileges separating admin and analyst access at table and schema level.',
      'Implemented PII masking rules for customer emails, phone numbers, and addresses.',
      'Collaborated on the star-schema dimensional model used for sales reporting.'
    ],
    outcome: 'Analysts can query the warehouse for sales reporting without direct access to raw PII.',
    techStack: ['PostgreSQL', 'SQL', 'Star Schema', 'RBAC & PII Masking'],
    imagePath: '/projects/ecommerce-data-warehouse/cover.webp'
  },
  {
    id: 'dealership-platform',
    title: 'Used Car Dealership Inventory & Referral Platform',
    category: 'Software Dev',
    type: 'Client Project',
    status: 'In Progress',
    featured: true,
    role: 'Web Developer',
    teamSize: 'Solo',
    period: 'Oct 2026 – Present',
    summary: 'Web platform for cataloging vehicle stock and tracking sales referral leads for a used car dealership in Solo.',
    problem: 'Vehicle stock and sales referral leads were not tracked in a structured, shared system.',
    contribution: 'Designing and building the application end to end: vehicle cataloging, stock status, and referral attribution.',
    highlights: [
      'Built CRUD modules for vehicle listings, pricing, and unit availability status.',
      'Implemented referral lead tracking and attribution.',
      'Designed a mobile-friendly interface so sales staff can update units quickly.'
    ],
    outcome: 'In development; there is no production usage to report yet.',
    limitations: 'Source code and client data are private, so screenshots show sample data only.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    imagePath: '/projects/dealership-platform/cover.webp'
  },
  {
    id: 'cloud-native-fnb',
    title: 'Cloud-Native Multi-Tenant App for F&B SMEs',
    category: 'Software Dev',
    type: 'Course Project',
    status: 'In Progress',
    role: 'Cloud & Backend Developer',
    teamSize: 'Team of 3 (implemented by me)',
    period: 'Nov 2026 – Present',
    summary: 'Multi-tenant F&B application taken from a REST API to a Kubernetes deployment with GitOps, authentication, monitoring, and resilience tests.',
    problem: 'The course asked for a cloud-native system, built in milestones M0–M10, that can be deployed repeatably, secured per tenant, observed, and recover from failures.',
    contribution: 'Implemented milestones M0–M8 end to end: backend, cluster, GitOps pipeline, authentication, observability, and load/chaos testing.',
    highlights: [
      'M0–M1: Quarkus (Java) REST API on PostgreSQL via Hibernate Panache, documented with OpenAPI.',
      'M2–M3: k3d Kubernetes cluster with Gitea and ArgoCD GitOps so manifest or image changes sync automatically.',
      'M4–M6: Keycloak for realms, roles, and tenant authentication; a security audit and resource/cost (FinOps) review.',
      'M7–M8: Prometheus and Grafana monitoring; load testing through the Traefik ingress; chaos tests (forced pod kills, simulated database outage) to verify self-healing.'
    ],
    outcome: 'M0–M8 completed, including load and chaos tests; M9–M10 are still in progress.',
    limitations: 'Runs on a local k3d cluster, not a production environment.',
    buildNote: 'Most of the implementation was AI-assisted. I made the architecture and tooling decisions, ran and verified each milestone, and am working through the details to be able to explain each component.',
    techStack: ['Quarkus', 'Kubernetes (k3d)', 'ArgoCD', 'Keycloak', 'Prometheus & Grafana', 'PostgreSQL'],
    imagePath: '/projects/cloud-native-fnb/cover.webp'
  },
  {
    id: 'santivibe',
    title: 'SantiVibe — AI-Powered Web Application',
    category: 'Software Dev',
    type: 'Competition',
    status: 'Completed',
    role: 'Fullstack Developer',
    teamSize: 'Solo',
    period: 'May 2026',
    summary: 'Real-time AI query web app for the #JuaraVibeCoding competition, built with Flask and the Gemini API.',
    problem: 'Users needed a lightweight web interface that answers real-time questions grounded in up-to-date web context.',
    contribution: 'Built the web interface and the Python Flask backend integrating the Google Gemini 2.5 Flash API with Search Grounding and Firebase.',
    highlights: [
      'Integrated Gemini 2.5 Flash with Search Grounding through Flask endpoints.',
      'Structured prompt handling and response formatting.',
      'Used Firebase for application state and hosting workflow.'
    ],
    outcome: 'Submitted to #JuaraVibeCoding; the result has not been announced yet.',
    techStack: ['Python', 'Flask', 'Gemini API', 'Firebase'],
    imagePath: '/projects/santivibe/cover.webp'
  },
  {
    id: 'haiphysio',
    title: 'HaiPhysio — Clinic Booking & Admin Web App',
    category: 'Software Dev',
    type: 'Team Project',
    status: 'Completed',
    role: 'Frontend Developer',
    teamSize: 'Student team',
    period: 'Jul 2026 – Aug 2026',
    summary: 'Physiotherapy appointment booking platform with an admin dashboard, built with a student team.',
    problem: 'Clinic staff needed one web interface to monitor incoming bookings and manage daily appointment schedules.',
    contribution: 'Frontend development with Next.js: admin views and reservation tracking flows, integrated against the team\'s API contracts.',
    highlights: [
      'Developed responsive admin dashboard views for monitoring booking statuses.',
      'Implemented appointment scheduling interfaces aligned with the team API contracts.',
      'Collaborated on feature integration and version control with Git and GitHub.'
    ],
    outcome: 'Delivered the booking and admin frontend as part of the team build.',
    limitations: 'I worked on the frontend only; the backend was built by teammates.',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Git/GitHub'],
    imagePath: '/projects/haiphysio/cover.webp'
  },
  {
    id: 'asian-air-quality',
    title: 'Asian Air Quality Big Data ETL & Analysis (2023–2026 Data)',
    category: 'Data & Analytics',
    type: 'Course Project',
    status: 'Completed',
    role: 'Data Engineering & Analytics',
    teamSize: 'Team of 4',
    period: 'Sep 2026 – Nov 2026',
    summary: 'Local ETL, cleaning, EDA, and K-Means clustering of daily air quality and weather data for 18 Asian cities.',
    problem: 'Multi-year environmental data needed standardized ingestion and cleaning before it could be analyzed or modeled.',
    contribution: 'Built the ETL stage with Pentaho (PDI) and Hadoop HDFS, then did the Python preprocessing, EDA, and K-Means clustering in Google Colab (Big Data practicum).',
    highlights: [
      'Built local ETL workflows with Pentaho (PDI) and Hadoop HDFS to ingest and standardize the data.',
      'Cleaned and validated 23,472 daily observations across 18 cities: date standardization, deduplication, and median imputation of 56 out-of-range AQI values.',
      'EDA: PM2.5 is the strongest correlate of US AQI (r = 0.81), followed by PM10 (r = 0.67); wind speed (r = −0.25) and rainfall (r = −0.20) correlate negatively.',
      'K-Means (StandardScaler, 8 features, Elbow and Silhouette evaluation) grouped the 18 cities into 3 profiles.'
    ],
    outcome: 'Highest average US AQI: New Delhi (188.6), Beijing (178.6), Jakarta (173.7); lowest: Singapore (71.9) and Manila (84.4). Clusters: 3 highest-AQI cities; 9 warm cities mostly in South and Southeast Asia; 6 cooler East Asian cities.',
    limitations: 'k = 3 was chosen for interpretability; the Silhouette score is 0.27 (k = 4 scores highest at 0.29), so cluster separation is moderate to weak. Only 18 cities are clustered, and Hong Kong and Shenzhen share identical air quality values, likely from the same source grid cell.',
    techStack: ['Pentaho (PDI)', 'Hadoop HDFS', 'Python', 'Scikit-learn'],
    imagePath: '/projects/asian-air-quality/cover.webp'
  },
  {
    id: 'mbg-bi-pipeline',
    title: 'MBG Beneficiary Data Pipeline & BI Dashboard',
    category: 'Data & Analytics',
    type: 'Course Project',
    status: 'Completed',
    role: 'Data Pipeline & BI Developer',
    teamSize: 'Team of 5',
    period: 'May 2026 – Jun 2026',
    summary: 'NiFi → HDFS → Dremio → Power BI pipeline and dashboard on regional Free Nutritious Meal (MBG) program data.',
    problem: 'Regional MBG beneficiary files had to be consolidated, cleaned, and made queryable so the distribution could be analyzed.',
    contribution: 'Built the pipeline: Docker setup, NiFi ingestion into HDFS, and Dremio transformation queries feeding the Power BI dashboard (Business Intelligence course).',
    highlights: [
      'Dockerized pipeline: Apache NiFi merges regional CSV files into Hadoop HDFS; Dremio is the SQL layer for cleansing and transformation.',
      'Processed a 140-row subset (Sumatera Barat, NTT, Bengkulu, Papua Selatan) of a 3,597-row national dataset.',
      'Power BI dashboard on Dremio virtual datasets: beneficiaries by province and education level, public vs. private schools, and students with special dietary conditions.'
    ],
    outcome: 'In the 4 provinces: 32,268 beneficiaries, 53.2% in Sumatera Barat; elementary school (SD) is the largest group (9,062). 98 of 140 rows (70%) recorded zero beneficiaries, and 1,973 students (6.1%) have special dietary conditions (mostly allergies and intolerances).',
    limitations: 'The analysis covers only the 4 assigned provinces, so findings are not national.',
    techStack: ['Apache NiFi', 'Hadoop HDFS', 'Dremio', 'Power BI', 'Docker'],
    imagePath: '/projects/mbg-bi-pipeline/cover.webp'
  },
  {
    id: 'pkp-connect-lms',
    title: 'PKP-Connect Learning — Web-Based Teacher LMS (PKM-PI Proposal)',
    category: 'System & Product',
    type: 'Grant Proposal',
    status: 'Completed',
    role: 'Team Lead & System Analyst',
    teamSize: 'Team of 5',
    period: 'Dec 2025 – Jun 2026',
    summary: 'Applied-technology grant proposal for a web LMS that digitizes teacher learning management at SMA PKP Jakarta Islamic School.',
    problem: 'Teachers faced fragmented administrative workflows for managing learning materials and tracking student progress.',
    contribution: 'Led the student team, gathered requirements from teachers, and designed the UML diagrams, ERD, and a clickable Figma prototype.',
    highlights: [
      'Surveyed 34 teachers by questionnaire, supported by observation of the school\'s technology infrastructure and discussions with the partner school.',
      'Translated findings into core LMS feature specifications.',
      'Produced UML diagrams, an entity-relationship diagram, and a clickable Figma prototype.'
    ],
    outcome: 'Passed the university-level selection for the PKM-PI program; the proposal did not proceed to funding.',
    limitations: 'This is a proposal with a design prototype; the system was not built.',
    techStack: ['Requirements Engineering', 'UML', 'Figma', 'Project Leadership'],
    imagePath: '/projects/pkp-connect-lms/cover.webp'
  },
  {
    id: 'bpmn-n8n-automation',
    title: 'Business Process Re-engineering & Workflow Automation',
    category: 'System & Product',
    type: 'Course Project',
    status: 'Completed',
    role: 'Business Process Analyst',
    teamSize: 'Team Project',
    period: 'Sep 2026 – Nov 2026',
    summary: 'As-Is/To-Be BPMN redesign of the faculty\'s student activity report (LPJ Ormawa) procedure, plus a separate n8n sales-order automation prototype.',
    problem: 'The LPJ Ormawa procedure (POB K-003) at the Faculty of Computer Science relied on physical documents passed across 5 units, manual verification, and no status tracking.',
    contribution: 'Modeled the As-Is and To-Be processes in BPMN 2.0 (bpmn.io), defined the RACI matrix, and built the n8n proof of concept (Business Process Management course).',
    highlights: [
      'Modeled As-Is and To-Be BPMN 2.0 diagrams identifying repeated physical handoffs across 5 roles: student organization, Finance & General Sub-Division Head, Vice Dean III, Assistant Expenditure Treasurer, Vice Dean II.',
      'Proposed a To-Be process with a digital e-LPJ portal, automated document validation, parallel verification, e-signature approval, and a single physical handover; defined a RACI matrix for the 5 roles.',
      'Separate case: a 23-node n8n workflow for sales orders and inventory — webhook trigger, order validation, stock check in Google Sheets, then either an out-of-stock rejection email or stock update, sales log, dashboard update, and invoice email; tested with Bruno.'
    ],
    outcome: 'A documented To-Be process and a working automation prototype.',
    limitations: 'The To-Be process is a proposed design, not implemented by the faculty. The n8n workflow is a simulation on a separate sales/inventory case.',
    techStack: ['BPMN 2.0', 'RACI Matrix', 'n8n', 'Google Sheets'],
    imagePath: '/projects/bpmn-n8n-automation/cover.webp'
  }
];

export const OTHER_WORK: OtherWorkItem[] = [
  {
    id: 'urbancycle-design',
    title: 'UrbanCycle — Waste Management App (UI/UX Design)',
    type: 'Competition',
    period: '2026',
    summary: 'Figma design for a waste management app, ~75% complete; main flows only.',
    tags: ['Figma', 'UI/UX'],
    note: 'Designed for a UI/UX competition (did not place), then reused for the Mobile Application Programming course. The Android implementation was heavily AI-assisted and is not presented here.'
  },
  {
    id: 'carbonpulse',
    title: 'CarbonPulse — Carbon Credit Trading Simulator',
    type: 'Course Project',
    period: 'Semester 4, 2026',
    summary: 'Java Swing desktop simulator with MVC structure; project manager and core engine lead for the OOP final project.',
    tags: ['Java 17', 'Java Swing', 'MySQL', 'MVC'],
    note: 'Sell offers are kept in a PriorityQueue ordered via Comparable so the cheapest offer is always at the head (peek O(1), insert/poll O(log n)). Implementation was AI-assisted; the concept and engine design were team-led.'
  }
];
```

### 6.4 `data/skills.ts`
```typescript
export const SKILLS = [
  { title: 'Languages & Querying', items: ['JavaScript / TypeScript', 'Python', 'SQL (PostgreSQL, MySQL)', 'HTML/CSS'] },
  { title: 'Web & Backend', items: ['Next.js', 'React', 'Flask', 'Tailwind CSS', 'REST APIs', 'Firebase'] },
  { title: 'Data & Analytics', items: ['PostgreSQL Data Warehouse', 'Star Schema', 'RBAC & PII Masking', 'Pentaho (PDI)', 'Apache NiFi', 'Hadoop HDFS (local)', 'Dremio', 'Power BI', 'Pandas & Scikit-learn'] },
  { title: 'System Analysis & Tools', items: ['PRD & User Stories', 'UML & ERD', 'BPMN 2.0', 'Figma', 'n8n', 'Git / GitHub', 'Docker', 'Bruno'] },
  { title: 'Familiar with', muted: true, items: ['PHP', 'C++', 'Java', 'Prisma ORM', 'Supabase', 'Looker Studio', 'Kubernetes, ArgoCD & Keycloak (course project)', 'Black Box Testing'] }
];
```

### 6.5 `data/experience.ts`
```typescript
export const LEADERSHIP = {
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
  { title: 'PKM-PI 2026 Grant Proposal', detail: 'Team Lead for the PKP-Connect Learning LMS proposal; passed university-level selection.' },
  { title: '#JuaraVibeCoding', detail: 'Participant with SantiVibe (result not yet announced).' }
];
```

### 6.6 `data/site.ts`
```typescript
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
  ],
  cvFiles: [
    { label: 'Software & Application Dev', href: '/cv/CV_Dzulhas_Software_Dev.pdf' },
    { label: 'Data & Business Analytics', href: '/cv/CV_Dzulhas_Data_Analytics.pdf' },
    { label: 'System & Business Analyst', href: '/cv/CV_Dzulhas_System_Analyst.pdf' }
  ]
};
```
UI strings (button labels, section headings, empty states, aria-labels) also live in `site.ts`. Nothing hardcoded in JSX.

---

## 7. AI Coding Agent Guardrails (Strict Rules)

1. **Dependencies:** Only `next`, `react`, `react-dom`, `tailwindcss`, `motion`, `lucide-react` (generic UI icons only), plus TypeScript/ESLint dev tooling. **Do NOT** install GSAP, Three.js, Lottie, particles libraries, or UI component libraries. `motion` is allowed **only** for the three uses in §3. GitHub/LinkedIn icons are **inline SVG** (brand icons in `lucide-react` are deprecated/removed in newer versions).
2. **Separation of concerns:** No hardcoded copy in JSX. All text, projects, skills, experience, nav labels, and UI strings come from `src/data/`.
3. **Graceful assets:** Missing images in `public/projects/` or `public/profile/` must fall back to a styled Cobalt Grid placeholder (`onError` state). PDFs in `public/cv/` are added manually; links must not break the build.
4. **Accessibility & keyboard UX:** Semantic HTML; visible focus rings (`focus-visible:ring-2 focus-visible:ring-focus`, where `--focus` is `#2563EB` light / `#60A5FA` dark); `Escape` closes modals, dropdowns, and the mobile menu; focus trap and focus return in the modal; `aria-live` for "Copied!"; sufficient contrast in both themes; honor `prefers-reduced-motion`.
5. **Zero placeholder text:** No `Lorem ipsum`, `TBD`, or dummy social links. Optional URL fields without a real value are omitted, and the UI hides the related buttons.
6. **Content integrity:** Do not edit, embellish, or invent facts, numbers, or claims. If something is missing, leave the field out and list it in the PR/notes. Follow the Content Principles in §2.
7. **No phone number** appears anywhere on the site or in `public/cv/` files.
8. **Performance:** `next/font`, `next/image` (explicit sizes; `priority` only for the Hero photo), no layout shift, no client JS where a server component is enough (data sections are server components; only interactive pieces are client components).

---

## 8. Asset Checklist (to be prepared manually by the developer)

| File | Content (must be real) | Notes |
| :--- | :--- | :--- |
| `profile/dzulhas.webp` | Natural, professional portrait | Plain background, good light, ~800×1000 |
| `projects/akar-transparency/cover.webp` | AKAR UI or a PRD page (public version) | Prefer a PRD page or the user-flow diagram |
| `projects/ecommerce-data-warehouse/cover.webp` | Star-schema diagram or RBAC/masking result | No real customer PII |
| `projects/dealership-platform/cover.webp` | App screenshot with sample data | No client data |
| `projects/cloud-native-fnb/cover.webp` | ArgoCD / Grafana dashboard screenshot | |
| `projects/santivibe/cover.webp` | App screenshot | No API keys visible |
| `projects/haiphysio/cover.webp` | Admin dashboard screenshot | |
| `projects/asian-air-quality/cover.webp` | `KMeans_Scatter_Cluster.png` (or the correlation heatmap), converted to WebP | |
| `projects/mbg-bi-pipeline/cover.webp` | Power BI dashboard page | |
| `projects/pkp-connect-lms/cover.webp` | Figma prototype screens | |
| `projects/bpmn-n8n-automation/cover.webp` | To-Be BPMN diagram or the n8n workflow canvas | |
| `cv/*.pdf` | The 3 public-safe PDFs (no phone number) | Add the portfolio track links to the CV headers after deployment |

**After deployment**, add the portfolio link to each CV header: Software `…/?track=software`, Data `…/?track=data`, System `…/?track=system`.

---

## 9. Verification & Deployment Checklist

**Build & code**
* [ ] `npm run build` completes with zero TypeScript or ESLint errors.
* [ ] No dependency outside the allowed list in §7.
* [ ] No hardcoded copy in JSX (spot-check components against `src/data/`).

**Behavior**
* [ ] Theme: first visit follows system preference; toggle persists; **no flash** on reload in either theme.
* [ ] Filter tabs show the right projects: All (10), Software Dev (4), Data & Analytics (3), System & Product (3).
* [ ] `/?track=data` preselects Data & Analytics; `#akar-transparency` opens that modal; closing removes the hash.
* [ ] Modal: opens from card and deep link; closes by `Escape`, close button, backdrop; focus trapped and returned; body scroll locked.
* [ ] Missing images show the styled placeholder (test by temporarily renaming a file).
* [ ] `Copy Email` copies `dzulhassyah@gmail.com` and shows `Copied!` for 2 s.
* [ ] CV dropdown works by mouse and keyboard; all 3 PDFs download.
* [ ] `prefers-reduced-motion: reduce` disables reveal/layout/hero animations.

**Quality**
* [ ] Lighthouse (mobile): Performance ≥ 90; Accessibility, Best Practices, SEO ≥ 95.
* [ ] Keyboard-only walkthrough of the whole page succeeds; focus rings visible.
* [ ] Open Graph preview (LinkedIn/WhatsApp) shows title, description, and OG image.
* [ ] Content audit: every project field matches its CV entry; no banned words; no placeholder text.

**Launch**
* [ ] Real screenshots in `public/projects/`, photo in `public/profile/`, 3 public-safe PDFs in `public/cv/`.
* [ ] Public repos published and `repoUrl` added (Air Quality notebook, HaiPhysio, SantiVibe) — check no API keys or `.env` in history.
* [ ] Pushed to `github.com/dezel21` and deployed live on Vercel.
* [ ] Portfolio track links added to the CV headers; CV PDFs re-exported.

> **Filter membership:** Software Dev = Dealership, Cloud-Native, SantiVibe, HaiPhysio. Data & Analytics = E-Commerce DW, Asian Air Quality, MBG. System & Product = AKAR, PKP-Connect, BPMN & n8n.

---

## 10. Open Items for the Developer (do not block the build)

1. Confirm `type` for **E-Commerce Data Warehouse** (currently `Team Project`; change to `Course Project` if it was a course assignment) and **HaiPhysio**.
2. Add `repoUrl` values once repos are published; add `proofLinks` (Figma prototype, BPMN, PRD excerpt) where public-safe.
3. Update **SantiVibe** and **#JuaraVibeCoding** when results are announced.
4. Cloud-Native: update `status`, `period`, and `outcome` when M9–M10 are done. Add it to CV-1 only once the details can be explained confidently.
5. Replace the dealership `outcome` once it is deployed and used.
6. Provide the portrait and the 10 cover images (see §8).
