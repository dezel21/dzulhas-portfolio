import type { SkillGroup } from '@/types/portfolio';

export const SKILLS: SkillGroup[] = [
  { title: 'Languages & Querying', items: ['JavaScript / TypeScript', 'Python', 'SQL (PostgreSQL, MySQL)', 'HTML/CSS'] },
  { title: 'Web & Backend', items: ['Next.js', 'React', 'Flask', 'Tailwind CSS', 'REST APIs', 'Firebase'] },
  { title: 'Data & Analytics', items: ['PostgreSQL Data Warehouse', 'Star Schema', 'RBAC & PII Masking', 'Pentaho (PDI)', 'Apache NiFi', 'Hadoop HDFS (local)', 'Dremio', 'Power BI', 'Pandas & Scikit-learn'] },
  { title: 'System Analysis & Tools', items: ['PRD & User Stories', 'UML & ERD', 'BPMN 2.0', 'Figma', 'n8n', 'Git / GitHub', 'Docker', 'Bruno'] },
  { title: 'Familiar with', muted: true, items: ['PHP', 'C++', 'Java', 'Prisma ORM', 'Supabase', 'Looker Studio', 'Kubernetes & Argo CD (course project)', 'Black Box Testing'] }
];
