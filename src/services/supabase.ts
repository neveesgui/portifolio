import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import {
  SEED_FACULTY,
  SEED_MILESTONES,
  SEED_PROJECTS,
  SEED_SNIPPETS,
} from '../data/seed';
import type {
  CareerMilestone,
  FacultyProject,
  MiniCodeSnippet,
  PortfolioItem,
  RecruiterMessageInput,
} from '../types/portfolio';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!)
  : null;

export interface CuratedBundle {
  projects: PortfolioItem[];
  snippets: MiniCodeSnippet[];
  faculty: FacultyProject[];
  milestones: CareerMilestone[];
  connected: boolean;
}

export async function loadCuratedData(): Promise<CuratedBundle> {
  if (!supabase) {
    return {
      projects: SEED_PROJECTS,
      snippets: SEED_SNIPPETS,
      faculty: SEED_FACULTY,
      milestones: SEED_MILESTONES,
      connected: false,
    };
  }

  try {
    const [projRes, snipRes, facRes, mileRes] = await Promise.all([
      supabase.from('portfolio_items').select('*').order('updated_at', { ascending: false }),
      supabase.from('mini_code_snippets').select('*').order('created_at', { ascending: false }),
      supabase.from('faculty_projects').select('*').order('created_at', { ascending: false }),
      supabase.from('career_milestones').select('*').order('sort_date', { ascending: false }),
    ]);

    if (projRes.error && snipRes.error && facRes.error && mileRes.error) {
      throw new Error('Supabase paused or unreachable');
    }

    const projects: PortfolioItem[] =
      projRes.data && projRes.data.length > 0
        ? projRes.data.map((row) => ({
            id: String(row.id),
            slug: String(row.slug),
            title: String(row.title),
            tagline: String(row.tagline),
            description: String(row.description),
            status: row.status,
            category: String(row.category),
            stack: Array.isArray(row.stack) ? row.stack : [],
            repoUrl: row.repo_url ?? undefined,
            liveUrl: row.live_url ?? undefined,
            githubRepoName: row.github_repo_name ?? undefined,
            highlights: Array.isArray(row.highlights) ? row.highlights : [],
            learnings: row.learnings ?? undefined,
            featured: Boolean(row.featured),
            updatedAt: String(row.updated_at ?? '').slice(0, 10),
            source: 'supabase',
          }))
        : SEED_PROJECTS;

    const snippets: MiniCodeSnippet[] =
      snipRes.data && snipRes.data.length > 0
        ? snipRes.data.map((row) => ({
            id: String(row.id),
            title: String(row.title),
            language: row.language,
            languageLabel: String(row.language).toUpperCase(),
            filename: String(row.filename),
            category: String(row.category),
            why: String(row.why),
            code: String(row.code),
            tags: Array.isArray(row.tags) ? row.tags : [],
            repoUrl: row.repo_url ?? undefined,
          }))
        : SEED_SNIPPETS;

    const faculty: FacultyProject[] =
      facRes.data && facRes.data.length > 0
        ? facRes.data.map((row) => ({
            id: String(row.id),
            title: String(row.title),
            institution: row.institution,
            course: String(row.course),
            semester: String(row.semester),
            summary: String(row.summary),
            theoryLink: String(row.theory_link),
            practiceOutcome: String(row.practice_outcome),
            stack: Array.isArray(row.stack) ? row.stack : [],
            repoUrl: row.repo_url ?? undefined,
            status: row.status,
          }))
        : SEED_FACULTY;

    const milestones: CareerMilestone[] =
      mileRes.data && mileRes.data.length > 0
        ? mileRes.data.map((row) => ({
            id: String(row.id),
            dateLabel: String(row.date_label),
            sortDate: String(row.sort_date),
            title: String(row.title),
            organization: String(row.organization),
            kind: row.kind,
            summary: String(row.summary),
            tags: Array.isArray(row.tags) ? row.tags : [],
          }))
        : SEED_MILESTONES;

    return { projects, snippets, faculty, milestones, connected: true };
  } catch {
    return {
      projects: SEED_PROJECTS,
      snippets: SEED_SNIPPETS,
      faculty: SEED_FACULTY,
      milestones: SEED_MILESTONES,
      connected: false,
    };
  }
}

export async function getCuratorUser(): Promise<User | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getUser();
    return data.user ?? null;
  } catch {
    return null;
  }
}

export async function signInCurator(email: string, password: string): Promise<{ error?: string; user?: User }> {
  if (!supabase) {
    return { error: 'Supabase não configurado neste ambiente. Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.' };
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  return { user: data.user ?? undefined };
}

export async function signOutCurator(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function createMilestoneInSupabase(
  milestone: Omit<CareerMilestone, 'id'>
): Promise<{ error?: string }> {
  if (!supabase) return { error: 'Modo local ativo (sem Supabase).' };
  const { error } = await supabase.from('career_milestones').insert({
    date_label: milestone.dateLabel,
    sort_date: milestone.sortDate,
    title: milestone.title,
    organization: milestone.organization,
    kind: milestone.kind,
    summary: milestone.summary,
    tags: milestone.tags,
  });
  return error ? { error: error.message } : {};
}

export async function createSnippetInSupabase(
  snippet: Omit<MiniCodeSnippet, 'id' | 'languageLabel'>
): Promise<{ error?: string }> {
  if (!supabase) return { error: 'Modo local ativo (sem Supabase).' };
  const { error } = await supabase.from('mini_code_snippets').insert({
    title: snippet.title,
    language: snippet.language,
    filename: snippet.filename,
    category: snippet.category,
    why: snippet.why,
    code: snippet.code,
    tags: snippet.tags,
    repo_url: snippet.repoUrl ?? null,
  });
  return error ? { error: error.message } : {};
}

export async function submitRecruiterMessage(
  input: RecruiterMessageInput
): Promise<{ ok: boolean; mode: 'supabase' | 'local'; error?: string }> {
  if (!supabase) {
    return { ok: true, mode: 'local' };
  }
  const { error } = await supabase.from('recruiter_messages').insert({
    sender_name: input.senderName,
    sender_email: input.senderEmail,
    company: input.company || null,
    message: input.message,
  });
  if (error) return { ok: false, mode: 'supabase', error: error.message };
  return { ok: true, mode: 'supabase' };
}
