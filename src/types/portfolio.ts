export type ProjectCategory = 'Software Dev' | 'Data & Analytics' | 'System & Product';
export type ProjectType =
  | 'Course Project' | 'Competition' | 'Client Project'
  | 'Grant Proposal' | 'Team Project' | 'Personal Project';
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
  aiAssisted?: boolean;
}

export interface SkillGroup { title: string; items: string[]; muted?: boolean; }

export interface TimelineEntry { title: string; org?: string; period: string; points?: string[]; }

export type TrackKey = 'all' | 'software' | 'data' | 'system';
