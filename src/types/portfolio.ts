export type ItemStatus = 'Concluído' | 'Em andamento' | 'Faculdade' | 'Mini-Código';

export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  status: ItemStatus;
  category: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  githubRepoName?: string;
  highlights: string[];
  learnings?: string;
  featured: boolean;
  updatedAt: string;
  stars?: number;
  source: 'curated' | 'github' | 'supabase';
}

export interface MiniCodeSnippet {
  id: string;
  title: string;
  language: 'cpp' | 'python' | 'csharp' | 'sql' | 'typescript' | 'bash';
  languageLabel: string;
  filename: string;
  category: string;
  why: string;
  code: string;
  tags: string[];
  repoUrl?: string;
}

export interface FacultyProject {
  id: string;
  title: string;
  institution: 'UNIMAM' | 'UFRB' | 'PROEX';
  course: string;
  semester: string;
  summary: string;
  theoryLink: string;
  practiceOutcome: string;
  stack: string[];
  repoUrl?: string;
  status: 'Concluído' | 'Em andamento';
}

export interface CareerMilestone {
  id: string;
  dateLabel: string;
  sortDate: string;
  title: string;
  organization: string;
  kind: 'Carreira' | 'Acadêmico' | 'Projeto' | 'Aprendizado';
  summary: string;
  tags: string[];
}

export interface RecruiterMessageInput {
  senderName: string;
  senderEmail: string;
  company?: string;
  message: string;
}

export type DetailModalItem =
  | { kind: 'project'; data: PortfolioItem }
  | { kind: 'snippet'; data: MiniCodeSnippet }
  | { kind: 'faculty'; data: FacultyProject };

export interface DataSourceStatus {
  github: 'live' | 'cached' | 'fallback';
  supabase: 'connected' | 'fallback';
  lastSyncedAt?: string;
}
