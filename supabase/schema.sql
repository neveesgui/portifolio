-- ============================================================================
-- Schema SQL — Portfólio & Diário Técnico (Guilherme Neves / neveesgui)
-- Cole este arquivo inteiro no SQL Editor do Supabase (Free Tier).
-- Inclui tabelas, índices e Row Level Security (RLS) configurado:
--   • Leitura pública (anon) para exibir o portfólio para visitantes
--   • Escrita restrita exclusivamente ao usuário autenticado (curador)
--   • Inserção pública apenas em `recruiter_messages` para contato
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Projetos curados / overrides de repositórios do GitHub
create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  tagline text not null,
  description text not null,
  status text not null check (status in ('Concluído', 'Em andamento', 'Faculdade', 'Mini-Código')),
  category text not null,
  stack text[] not null default '{}',
  repo_url text,
  live_url text,
  github_repo_name text,
  highlights text[] not null default '{}',
  learnings text,
  featured boolean not null default false,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 2. Galeria de Mini-Códigos / Snippets
create table if not exists public.mini_code_snippets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  language text not null,
  filename text not null,
  category text not null,
  why text not null,
  code text not null,
  tags text[] not null default '{}',
  repo_url text,
  created_at timestamptz not null default now()
);

-- 3. Arquivo da Faculdade (UNIMAM / BCET-UFRB / PROEX)
create table if not exists public.faculty_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  institution text not null check (institution in ('UNIMAM', 'UFRB', 'PROEX')),
  course text not null,
  semester text not null,
  summary text not null,
  theory_link text not null,
  practice_outcome text not null,
  stack text[] not null default '{}',
  repo_url text,
  status text not null check (status in ('Concluído', 'Em andamento')),
  created_at timestamptz not null default now()
);

-- 4. Linha do Tempo / Diário de Evolução Profissional
create table if not exists public.career_milestones (
  id uuid primary key default gen_random_uuid(),
  date_label text not null,
  sort_date date not null default current_date,
  title text not null,
  organization text not null,
  kind text not null check (kind in ('Carreira', 'Acadêmico', 'Projeto', 'Aprendizado')),
  summary text not null,
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- 5. Mensagens de Recrutadores / Visitantes
create table if not exists public.recruiter_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  company text,
  message text not null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.portfolio_items enable row level security;
alter table public.mini_code_snippets enable row level security;
alter table public.faculty_projects enable row level security;
alter table public.career_milestones enable row level security;
alter table public.recruiter_messages enable row level security;

-- Leitura pública para tabelas do portfólio
create policy "Public read portfolio_items"
  on public.portfolio_items for select using (true);

create policy "Public read mini_code_snippets"
  on public.mini_code_snippets for select using (true);

create policy "Public read faculty_projects"
  on public.faculty_projects for select using (true);

create policy "Public read career_milestones"
  on public.career_milestones for select using (true);

-- Escrita apenas para usuário autenticado (curador)
create policy "Authenticated write portfolio_items"
  on public.portfolio_items for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Authenticated write mini_code_snippets"
  on public.mini_code_snippets for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Authenticated write faculty_projects"
  on public.faculty_projects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Authenticated write career_milestones"
  on public.career_milestones for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Mensagens: qualquer visitante pode enviar, apenas autenticado pode ler/gerenciar
create policy "Public insert recruiter_messages"
  on public.recruiter_messages for insert
  with check (true);

create policy "Authenticated read recruiter_messages"
  on public.recruiter_messages for select
  using (auth.role() = 'authenticated');
