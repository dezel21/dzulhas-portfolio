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
    teamSize: 'Team of 3',
    period: 'Oct 2026 – Nov 2026',
    summary: 'Village fund transparency and swakelola vendor bidding platform for the MIA 2026 competition.',
    problem: 'Village budget allocations are hard for the public to track, and vendor selection in local swakelola projects lacks transparency.',
    contribution: 'Initiated the product concept, authored the PRD and the competition proposal, and defined the functional specifications with 2 developers.',
    highlights: [
      'Authored the Product Requirements Document and system user flows.',
      'Defined functional and validation rules for the append-only public cash ledger (budgeted, committed, disbursed states and supervisor verification).',
      'Specified rule-based vendor scoring criteria (cost, local labor, schedule, completeness) alongside guardrailed AI proposal summaries so AI does not rank winners.',
      'Aligned the specifications with the live prototype built by the developers and with the pitch deck.'
    ],
    outcome: 'Delivered the PRD, proposal, and a live prototype for MIA 2026.',
    limitations: 'I was the product and system analyst; the prototype was implemented by the 2 developers on the team.',
    techStack: ['PRD', 'System Analysis', 'User Flows', 'Product Strategy'],
    imagePath: '/projects/akar-transparency/cover.webp',
    liveUrl: 'https://minions-hyuntang-papoy-mia-26.vercel.app',
    proofLinks: [
      { label: 'PRD Excerpt (PDF)', url: '/projects/akar-transparency/AKAR_PRD_Excerpt.pdf' },
      { label: 'Pitch Deck', url: 'https://canva.link/7fpg4tmb30enlub' }
    ]
  },
  {
    id: 'ecommerce-data-warehouse',
    title: 'E-Commerce Data Warehouse & Data Governance',
    category: 'Data & Analytics',
    type: 'Course Project',
    status: 'Completed',
    featured: true,
    role: 'Data Engineering Contributor (Pipeline & Governance)',
    teamSize: 'Team of 4',
    period: 'Oct 2026 – Nov 2026',
    summary: 'PostgreSQL star-schema data warehouse with Prefect orchestration, RBAC, PII masking, and 25 automated data quality checks.',
    problem: 'Analytical queries on operational e-commerce tables risked exposing customer PII to unauthorized roles, while manual data loads lacked automated validation and failure recovery.',
    contribution: 'In a 4-person Data Engineering course team, I focused on Prefect pipeline orchestration (flow_pipeline.py), streaming PostgreSQL COPY extraction with auto-retry and fail-fast handling (ingest.py), and fault-tolerance/stress-testing scripts (simulate_faults.py), while collaborating on the OLTP/star schema, SQL cleansing, RBAC/PII masking, and Tableau dashboard.',
    highlights: [
      'Orchestrated an end-to-end PostgreSQL 16 pipeline with Prefect and streaming COPY extraction across 500,000 synthetic baseline rows (stress-tested up to 800,000 rows with injected corrupt-data faults).',
      'Built a star schema (1 fact table: dw.fact_order_items at 200k rows; 5 dimensions: customer, product, date, status, payment) plus 3 data mart views and 5 KPI views.',
      'Implemented dynamic PII masking via SQL VIEW + Regex (dw.v_dim_customer_masked) for customer names and emails, alongside 3 least-privilege RBAC roles (de_admin, bi_analyst, bi_viewer).',
      'Verified governance and data integrity through 25 automated Data Quality Gate checks in dw.sp_run_dq() (including 5 masking checks and 4 RBAC checks).'
    ],
    outcome: 'Delivered a reproducible local data warehouse where bi_viewer accounts can query masked customer and KPI views while direct access to raw, clean, and unmasked tables is denied.',
    limitations: 'Runs locally on single-node PostgreSQL 16 using a Python-generated synthetic dataset with full-refresh (TRUNCATE–LOAD) fact loads rather than incremental CDC, and uses SQL view masking instead of column-level cryptographic encryption.',
    techStack: ['PostgreSQL', 'Python & Prefect', 'Star Schema', 'RBAC & PII Masking', 'SQL'],
    imagePath: '/projects/ecommerce-data-warehouse/cover.webp',
    repoUrl: 'https://github.com/dezel21/uas-ecommerce-dw-governance-pipeline',
    proofLinks: [
      { label: 'Presentation Deck', url: 'https://canva.link/e5wjct51ws2a9ba' }
    ]
  },
  {
    id: 'dealership-platform',
    title: 'RH Autocars Solo — Digital Showroom & Sales Attribution Platform',
    category: 'Software Dev',
    type: 'Personal Project',
    status: 'In Progress',
    featured: true,
    role: 'Fullstack Developer',
    teamSize: 'Solo',
    period: 'Oct 2026 – Present',
    summary: 'Full-stack Next.js showroom catalog, referral attribution, and staff operations portal built for a Solo dealership pitch.',
    problem: 'Used car showroom promotions relied on scattered chat updates with no shared ready-stock catalog, no structured way to attribute WhatsApp leads back to individual sales staff, and manual image preparation for social ads.',
    contribution: 'Solo end-to-end build designed as a live pre-pitch MVP for a relative\'s used car showroom in Solo: authored PRD.md and ARCHITECTURE.md, designed the Prisma/PostgreSQL schema, implemented the buyer catalog, last-touch referral middleware, role-based staff portal, client-side canvas image tools, and Vitest unit tests, then deployed to Vercel.',
    highlights: [
      'Built a public Ready Stock catalog (Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, Supabase PostgreSQL + Prisma) with keyword search, multi-facet filters, manual price ranges, multi-photo vehicle pages, and an interactive Conventional/Syariah credit simulator feeding WhatsApp messages.',
      'Implemented last-touch referral attribution (?ref=) via Next.js middleware storing a 7-day HTTP cookie (rh_ref_code) and logging every buyer WhatsApp click to PostgreSQL.',
      'Built a role-based staff portal (ADMIN vs SALES via HTTP-only JWT cookie using jose + bcryptjs): KPI and referral leaderboard, Admin CRUD with 1-click status updates (AVAILABLE/BOOKED/SOLD), Lead Pipeline Board, and a browser HTML5 <canvas> 16:10 cropper plus 4-corner Auto-Watermark Studio uploading to Supabase Storage.',
      'Added Zod input validation, dark/light theme support, and Vitest unit tests covering credit simulation formulas and referral code normalization.'
    ],
    outcome: 'Deployed a live, full-stack pre-pitch MVP on Vercel running on simulated showroom data, ready to pitch to the dealership owner in Solo.',
    limitations: 'Pre-pitch prototype running on simulated data (fictional license plates, placeholder WhatsApp number, demo staff accounts) and not yet adopted for live showroom operations. Only featured sample units have full multi-photo Supabase galleries, and lead handoff uses wa.me redirects rather than two-way WhatsApp Cloud API webhooks.',
    buildNote: 'AI coding tools were used to accelerate UI scaffolding, component boilerplate, and styling iterations. I owned the dealership requirements analysis, Prisma database schema, referral attribution and RBAC architecture, technical specs (PRD.md, ARCHITECTURE.md), Vitest verification, and Vercel deployment.',
    techStack: ['Next.js', 'TypeScript', 'Prisma & PostgreSQL', 'Supabase', 'Tailwind CSS', 'Vitest'],
    imagePath: '/projects/dealership-platform/cover.webp',
    liveUrl: 'https://rh-autocars-platform.vercel.app',
    repoUrl: 'https://github.com/dezel21/rh-autocars-platform'
  },
  {
    id: 'cloud-native-fnb',
    title: 'Cloud-Native Multi-Tenant F&B Supply Chain App',
    category: 'Software Dev',
    type: 'Course Project',
    status: 'Completed',
    role: 'Cloud & Backend Lead',
    teamSize: 'Team of 3',
    period: 'Oct 2026 – Dec 2026',
    summary: 'Multi-tenant Quarkus & PostgreSQL F&B supply chain API deployed on k3d Kubernetes with Argo CD GitOps, Grafana, and chaos tests.',
    problem: 'Franchise F&B central kitchens need repeatable cloud-native deployment, strict per-outlet data isolation, automated FEFO stock allocation, observability, and verified failure recovery.',
    contribution: 'Led the end-to-end technical implementation across milestones M0–M8—from Quarkus multi-tenant backend, PostgreSQL FEFO schema, and k3d/Argo CD GitOps setup to Prometheus/Grafana observability, load/chaos testing, and FinOps profiling—while collaborating with two teammates on business modeling, documentation, and the live final defense.',
    highlights: [
      'Built a Java 21 / Quarkus 3.15.1 REST API (Hibernate Panache, PostgreSQL 17, OpenAPI) managing central-kitchen supply orders with automated FEFO stock allocation across 5 tables and shared-schema tenant_id isolation (3 roles).',
      'Deployed on a k3d Kubernetes cluster with Traefik Ingress, hardened non-root containers (UID 1001, dropped capabilities), decoupled Gitea Actions CI (immutable sha-<commit> tags), and Argo CD GitOps self-healing configuration drift in < 1s.',
      'Instrumented Prometheus and Grafana (5s scrape, JVM 95–135 MiB); ran 200-request load tests (34–36.3 req/s, 150/150 HTTP 200, 50/50 cross-tenant requests blocked HTTP 403, P95 38.4–43.9 ms, 0 5xx errors).',
      'Verified resilience and FinOps: pod-kill recovery in < 25s (SLA < 60s), DB-outage graceful degradation (/q/health/ready 503) with Agroal auto-reconnect in 3–11.9s (0 pod restarts), 4-layer security audit script, and ~$36/month projected cost (~$3.60/outlet for 10 outlets).'
    ],
    outcome: 'Completed all M0–M8 engineering milestones (v1.0.2) and passed the live final defense with verified load, chaos, security, and FinOps benchmarks.',
    limitations: 'Runs on a single-node local k3d cluster with self-hosted Gitea and simulated outlet data (TENANT-KMG, TENANT-SBD), not a public cloud deployment with TLS. Tenant/RBAC checks use HTTP headers (X-User-Role, X-Tenant-ID); full Keycloak OIDC/JWT (ADR-04), CI Trivy image scanning, and K8s NetworkPolicy are documented as roadmap items. Load tests were sequential from one local client.',
    buildNote: 'Quarkus code scaffolding, Kubernetes/Argo CD YAML manifests, and PowerShell verification scripts (load, chaos, security/FinOps audits) were developed with AI assistance. I owned the architecture decisions (ADR-01–03), k3d/Docker networking troubleshooting, benchmark execution, and live defense validation.',
    techStack: ['Quarkus (Java)', 'Kubernetes (k3d)', 'Argo CD', 'Prometheus & Grafana', 'PostgreSQL', 'Docker'],
    imagePath: '/projects/cloud-native-fnb/cover.webp',
    repoUrl: 'https://github.com/dezel21/uas-cloud-capstone',
    proofLinks: [
      { label: 'Architecture & Benchmark Excerpt (PDF)', url: '/projects/cloud-native-fnb/CLOUD_Excerpt.pdf' }
    ]
  },
  {
    id: 'santivibe',
    title: 'SantiVibe — Anti-Doomscrolling AI News Distiller',
    category: 'Software Dev',
    type: 'Competition',
    status: 'Completed',
    role: 'Fullstack Developer',
    teamSize: 'Solo',
    period: 'May 2026',
    summary: 'Anti-doomscrolling Flask web app that turns sensational news into calm, Search-Grounded summaries using Gemini 2.5 Flash.',
    problem: 'Doomscrolling through sensational and clickbait news causes information overload, making it hard for readers to separate verified facts from emotional framing quickly.',
    contribution: 'Solo submission for #JuaraVibeCoding (May 2026): designed the anti-doomscrolling concept, structured a Flask Service Layer backend integrating Gemini 2.5 Flash with Google Search Grounding, and connected Firebase Auth and Cloud Firestore.',
    highlights: [
      'Built a Flask Service Layer backend integrating Google Gemini 2.5 Flash with Google Search Grounding to extract neutral, fact-checked summaries from provocative text and video news.',
      'Created a calm reading interface (HTML5, Tailwind CSS, Vanilla JS via Flask templates) with 3 localStorage-backed themes: Sage Calm, Ocean Serenity, and Midnight Peace.',
      'Added Firebase Authentication and Cloud Firestore for per-user accounts and saved analysis history.'
    ],
    outcome: 'Completed solo submission with a working local prototype and recorded demo for #JuaraVibeCoding 2026; not selected for the Top 100 rewards because the app was submitted via GitHub rather than deployed on Google Cloud Run.',
    limitations: 'Stopped at a local prototype (localhost) and did not meet the Cloud Run/AI Studio deployment requirement after event Cloud Credit voucher quotas ran out before the May 31 deadline. Built in a short competition sprint without production rate limiting, async queues, or automated tests, and depends on external Gemini API quotas.',
    buildNote: 'Built for #JuaraVibeCoding using AI-assisted vibe coding (Antigravity IDE + Gemini/AI Studio) for Flask boilerplate, Tailwind layout, and the 3-theme switcher. I owned the product concept, Service Layer architecture, neutral-summary prompt design, Gemini Search Grounding and Firebase Auth/Firestore integration, debugging, and demo.',
    techStack: ['Python', 'Flask', 'Gemini API', 'Firebase', 'Tailwind CSS'],
    imagePath: '/projects/santivibe/cover.webp',
    repoUrl: 'https://github.com/dezel21/SantiVibe',
    proofLinks: [
      { label: 'Demo Video (LinkedIn)', url: 'https://www.linkedin.com/posts/dzulhassyaharamuthahari_juaravibecoding-juaravibecoding-googledevelopers-ugcPost-7466889833202827265-uqkv/' }
    ]
  },
  {
    id: 'haiphysio',
    title: 'HaiPhysio — Clinic Booking & Admin Web App',
    category: 'Software Dev',
    type: 'Team Project',
    status: 'Completed',
    role: 'Frontend Developer',
    teamSize: 'Team of 5–6',
    period: 'Jul 2026 – Aug 2026',
    summary: 'Next.js physiotherapy booking and admin dashboard web app built with a cross-functional student team.',
    problem: 'Physiotherapy clinic staff needed one web interface to manage incoming reservations, reschedule sessions, and maintain therapist schedules while patients needed a clear online booking flow.',
    contribution: 'One of two Frontend Developers in a cross-functional student team (PM, UI/UX, 2 FE, BE) tracked in Linear: built the App Router setup, public clinic pages, patient profile, booking flow, and admin dashboard, then migrated them from mock data to the team\'s Express REST APIs.',
    highlights: [
      'Set up the Next.js App Router foundation with TypeScript, Tailwind CSS v4 design tokens, responsive Navbar/Footer, and 4 public clinic pages (Home, About, Services, Contact).',
      'Built the patient booking flow (/booking) and profile history view: UUID-validated physiotherapy service selection, therapist cards with avatar fallbacks, and an interactive date/time calendar with conflict handling.',
      'Built the admin dashboard (/admin): filterable booking management table with status updates, reschedule calendar workflow, and therapist management (live card preview, practice schedules, session history).',
      'Integrated frontend flows with the team\'s Node.js/Express REST APIs (auth-service and booking-service) via Fetch API using Git feature branches and Linear ticket tracking.'
    ],
    outcome: 'Delivered the public pages, patient booking and profile views, and admin dashboard integrated locally with the team\'s Express REST APIs; consolidated frontend ownership under dezel21/web-HaiPhysio.',
    limitations: 'Frontend scope only: the Express backend, UI/UX Figma design, and auth pages (/login, /register, /reset-password, /admin/login) were built by teammates. Tested locally (localhost) on simulated clinic data with no public production deploy, payment gateway, or automated WhatsApp/email reminders.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Git/GitHub'],
    imagePath: '/projects/haiphysio/cover.webp',
    repoUrl: 'https://github.com/dezel21/web-HaiPhysio'
  },
  {
    id: 'asian-air-quality',
    title: 'Asian Air Quality Data Analysis & K-Means Clustering (2023–2026)',
    category: 'Data & Analytics',
    type: 'Course Project',
    status: 'Completed',
    role: 'Data Preprocessing, EDA & Modeling',
    teamSize: 'Team of 4',
    period: 'Sep 2026 – Nov 2026',
    summary: 'Python cleaning, EDA, and K-Means clustering of 23,472 daily air quality records across 18 Asian cities.',
    problem: 'Multi-year daily weather and air quality records across 18 Asian cities needed merging, anomaly handling, and exploratory analysis before cities could be grouped by risk profile.',
    contribution: 'Owned the end-to-end Python notebook in Google Colab (Kaggle + Google Drive): dataset merging, preprocessing, EDA, K-Means clustering, and exporting the clean and clustered CSV datasets used by a teammate to build the AtmosphereIQ Streamlit dashboard.',
    highlights: [
      'Merged two Kaggle datasets (Open-Meteo & CAMS, Jan 2023–Jul 2026) and engineered 22 features across 23,472 daily observations covering 18 cities in 12 Asian countries/territories.',
      'Standardized ISO 8601 dates, removed duplicates, and imputed 56 out-of-range AQI anomalies (> 500, peaking at 915 in New Delhi) using per-city local medians to reach zero missing values.',
      'EDA: PM2.5 correlates most strongly with US AQI (r = 0.81), followed by PM10 (r = 0.67); wind speed (r = −0.25) and rainfall (r = −0.20) correlate negatively, while temperature correlates with O3 (r = 0.41).',
      'Applied K-Means (StandardScaler, 8 features, Elbow and Silhouette evaluation) to group the 18 cities into 3 risk profiles and exported 300 DPI charts plus clean/clustered CSVs as the team handoff.'
    ],
    outcome: 'Regional mean US AQI is 123.9. Highest averages: New Delhi (188.6), Beijing (178.6), Jakarta (173.7); lowest: Singapore (71.9) and Manila (84.4). Clusters separate 3 highest-AQI cities, 9 warmer South/Southeast Asian cities, and 6 cooler East Asian cities, published through the team\'s AtmosphereIQ Streamlit dashboard.',
    limitations: 'Ran in Google Colab/Drive on a 23,472-row (~3.7 MB) grid-assimilated dataset (CAMS/Open-Meteo, not ground sensors) rather than a distributed Hadoop/Spark cluster. K-Means on 18 cities yields Silhouette 0.27 at k = 3 (0.29 at k = 4) with overlapping boundaries and no forecasting; Hong Kong and Shenzhen share identical values (likely same grid cell). The Streamlit dashboard was built by a teammate using my exported CSVs.',
    buildNote: 'Most of the Python notebook code and 300 DPI chart styling were AI-assisted; I owned the end-to-end execution, data validation (56 AQI anomaly imputations), analytical decisions (k = 3 justification), and verification of every reported figure.',
    techStack: ['Python', 'Pandas & NumPy', 'Scikit-learn', 'Google Colab'],
    imagePath: '/projects/asian-air-quality/cover.webp',
    liveUrl: 'https://asia-air-quality-observatory.streamlit.app/',
    repoUrl: 'https://github.com/dezel21/uas-asian-air-quality-clustering',
    proofLinks: [
      { label: 'Google Colab', url: 'https://colab.research.google.com/drive/1FmmJRkznOEQzO4fPaCi4jIGa2I-UZj5A?usp=sharing' },
      { label: 'Presentation Deck', url: 'https://canva.link/7n0f8fyb37cdefr' }
    ]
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
    summary: 'Dockerized NiFi, HDFS, Dremio, and Power BI lakehouse pipeline and dashboard on regional MBG program data.',
    problem: 'Regional Free Nutritious Meal (MBG) program data was split across static national CSV files and per-regency ministry APIs, requiring automated ingestion, flattening, and SQL modeling before distribution could be analyzed.',
    contribution: 'In a 5-person Business Intelligence course team, I executed the end-to-end local pipeline: Docker Compose multi-container setup, Hadoop HDFS cluster, Apache NiFi API ingestion flow, Dremio Virtual Datasets, and direct Power BI Desktop integration.',
    highlights: [
      'Built a local Docker Compose stack running Apache NiFi 2.8.0, Hadoop HDFS (NameNode + 3 DataNodes), and Dremio.',
      'Configured a NiFi flow (GetFile → SplitText → ExtractText → InvokeHTTP → JoltTransformJSON → UpdateAttribute → PutHDFS) to pull 41 Kemendikdasmen regency API endpoints, flatten nested JSON with Jolt wildcards, and write unique timestamp + UUID files to HDFS.',
      'Modeled 2 Dremio Virtual Datasets (v_master_mbg_nasional and v_rekap_kecamatan_api) unifying the HDFS JSON outputs and filtering a 140-row subset (Sumatera Barat, NTT, Bengkulu, Papua Selatan) from the 3,597-row national master CSV.',
      'Connected Power BI Desktop directly to Dremio via Arrow Flight/ODBC (port 31010) to visualize beneficiaries by province, education level, school type, and special dietary conditions.'
    ],
    outcome: 'Across 41 regencies in the 4 provinces: 32,268 beneficiaries (53.2% in Sumatera Barat; 8,658 Papua Selatan; 5,904 NTT; 526 Bengkulu); elementary school (SD) is the largest group (9,062). 98 of 140 rows (70%) recorded zero beneficiaries, and 1,973 students (6.1%) have special dietary conditions (1,274 allergies, 636 intolerances, 63 phobias).',
    limitations: 'Covers only the 4 assigned provinces (not national) and runs on a single Windows host via multi-container Docker with limited RAM and storage. Uses periodic snapshots rather than 24/7 streaming to avoid ministry API rate limits; the 70% zero-beneficiary rows reflect phased program rollout at the snapshot date rather than ingestion errors.',
    buildNote: 'AI was used as a technical copilot for troubleshooting docker-compose.yaml, Hadoop–NiFi .nar drivers, Jolt wildcard flattening, and NiFi ${uuid} expressions; I owned the local end-to-end execution, pipeline testing, and data validation.',
    techStack: ['Apache NiFi', 'Hadoop HDFS', 'Dremio', 'Power BI', 'Docker'],
    imagePath: '/projects/mbg-bi-pipeline/cover.webp',
    repoUrl: 'https://github.com/dezel21/uas-mbg-bi-data-lakehouse'
  },
  {
    id: 'pkp-connect-lms',
    title: 'SPARK (PKP-Connect Learning) — Web-Based Teacher LMS',
    category: 'System & Product',
    type: 'Grant Proposal',
    status: 'Completed',
    role: 'Team Lead & System Analyst',
    teamSize: 'Team of 5',
    period: 'Nov 2025 – May 2026',
    summary: 'PKM-PI grant proposal and 24-screen Figma prototype for a web LMS at SMA PKP Jakarta Islamic School.',
    problem: 'At SMA PKP Jakarta Islamic School (24 classes, 809 students), 53% of 34 surveyed teachers rated the existing e-learning platform suboptimal and 32% reported students struggling to access materials, pushing daily workflows onto fragmented WhatsApp, Google Forms, and personal Drives.',
    contribution: 'Led the 5-person PKM-PI student team (originally planned as PKP-Connect Learning in our IS Project Management course and finalized as SPARK): owned project planning, system logic and database architecture design, and proposal finalization, collaborating with teammates on the 24-screen Figma prototype, user flows, and partner coordination.',
    highlights: [
      'Synthesized field research with SMA PKP JIS (34-teacher questionnaire, infrastructure observation, and school discussions): 100% digital-device readiness, 53% dissatisfied with existing e-learning, and 32% citing student material-access issues.',
      'Scoped core Teacher & Student LMS modules across 24 high-fidelity Figma screens: role dashboards, class/material management, auto-graded quizzes, assignments, online attendance, calendar/table schedules, grade recaps, and learning progress timelines.',
      'Produced project and system planning artifacts: User Flow, WBS, Fishbone risk analysis, Risk Heatmap, AON Network Diagram, Gantt Chart, 4-month execution workflow, and a Rp 9,000,000 PKM-PI grant budget.'
    ],
    outcome: 'Passed UPNVJ university-level selection for PKM-PI 2026 (Rector\'s Decree No. 2079/UN61/HK.03.01/2026); the proposal did not proceed to national Belmawa funding.',
    limitations: 'Stopped at requirements analysis, system planning, grant proposal, and a 24-screen high-fidelity Figma prototype; the web application (planned in Laravel/React) was not built or tested in live classrooms after not advancing to national funding. UI/UX screens were designed collaboratively with a teammate.',
    techStack: ['Requirements Engineering', 'User Flows', 'Figma', 'Project Management'],
    imagePath: '/projects/pkp-connect-lms/cover.webp',
    proofLinks: [
      { label: 'Proposal Excerpt (PDF)', url: '/projects/pkp-connect-lms/SPARK_Proposal_Excerpt.pdf' }
    ]
  },
  {
    id: 'bpmn-n8n-automation',
    title: 'RH Autocars Autonomous Ops — AI & n8n Process Automation',
    category: 'System & Product',
    type: 'Course Project',
    status: 'Completed',
    role: 'Team Lead & Process Automation Analyst',
    teamSize: 'Team of 4',
    period: 'Oct 2026 – Dec 2026',
    summary: 'As-Is/To-Be BPMN redesign and 21-node n8n + Gemini AI workflow automating stock sync and credit leads for a Solo showroom.',
    problem: 'An audit of 32 real inventory records at RH Autocars (Solo) revealed fragmented Excel tracking with no primary key: 25.0% (4/16) of sold units remained listed online, 33.3% (5/15) of ready units lacked ad status, 34.4% (11/32) missed cash/credit pricing, and 62.5% (10/16) of sold units lacked final transaction prices.',
    contribution: 'Led the 4-person Business Process Management UAS team: interviewed the showroom owner in Solo, audited the 32-unit Master Stock Excel file, modeled the As-Is (5-swimlane BPMN 2.0) and To-Be architectures, designed the Google Sheets database schema, and built the end-to-end 21-node n8n + Gemini AI workflow, HTML email templates, and 4 test scenarios.',
    highlights: [
      'Modeled 5-swimlane As-Is and To-Be BPMN 2.0 architectures covering field/salon staff, owner, marketing, buyers, and bank/leasing partners, backed by a 2-table Google Sheets database (master_stok keyed by nopol, plus log_crm_prospek).',
      'Built Track A (Autonomous Inventory & Salon Sync) in n8n: free-text staff form → Gemini AI JSON parser (temp 0.1) → Data Guard validation → automated master_stok updates and HTML upload/take-down alerts to marketing.',
      'Built Track B (Autonomous Lead Triage & B2B Credit Escalation): buyer inquiry → real-time stock lookup → Gemini AI advisor (temp 0.2) estimating monthly installments, suggesting equivalent alternatives for sold units, scoring leads (HOT/WARM/COLD), emailing an HTML brochure, and sending VIP Deal Briefs to the owner for HOT leads.',
      'Validated 4/4 end-to-end test scenarios (salon completion, sold-unit take-down & invalid-plate Data Guard rejection, HOT lead B2B escalation, and SOLD OUT autonomous alternative recommendation).'
    ],
    outcome: 'Delivered an audited As-Is/To-Be process redesign and a working 21-node multi-trigger n8n + Gemini AI automation prototype passing all 4 end-to-end scenarios.',
    limitations: 'Functional prototype running on local self-hosted n8n (localhost:5678) with Google Sheets, web forms, and HTML email—not yet connected to WhatsApp Business API or auto-posting APIs (Facebook Marketplace, TikTok, OLX). Credit simulations are baseline estimates rather than live multi-leasing rate tables, keeping final B2B bank negotiation human-in-the-loop with the owner.',
    techStack: ['BPMN 2.0', 'n8n', 'Gemini AI', 'Google Sheets', 'Process Audit'],
    imagePath: '/projects/bpmn-n8n-automation/cover.webp',
    repoUrl: 'https://github.com/dezel21/uas-rh-autocars-autonomous-ops',
    proofLinks: [
      { label: 'Case Study Excerpt (PDF)', url: '/projects/bpmn-n8n-automation/RH_Autocars_UAS_Excerpt.pdf' }
    ]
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
    aiAssisted: true,
    note: 'Designed for a UI/UX competition (did not place), then reused for the Mobile Application Programming course. The Android implementation was heavily AI-assisted and is not presented here.'
  },
  {
    id: 'carbonpulse',
    title: 'CarbonPulse — Carbon Credit Trading Simulator',
    type: 'Course Project',
    period: 'Semester 4, 2026',
    summary: 'Java Swing desktop simulator with MVC structure; project manager and core engine lead for the OOP final project.',
    tags: ['Java 17', 'Java Swing', 'MySQL', 'MVC'],
    aiAssisted: true,
    note: 'Sell offers are kept in a PriorityQueue ordered via Comparable so the cheapest offer is always at the head (peek O(1), insert/poll O(log n)). Implementation was AI-assisted; the concept and engine design were team-led.'
  }
];
