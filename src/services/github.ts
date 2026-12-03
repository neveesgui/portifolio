import type { GithubRepo, ItemStatus, PortfolioItem } from '../types/portfolio';
import { SEED_PROJECTS } from '../data/seed';

const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || 'neveesgui';
const CACHE_KEY = `gh_repos_cache_v1_${GITHUB_USERNAME}`;
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes to respect 60 req/h unauthenticated rate limit

interface CachedPayload {
  timestamp: number;
  repos: GithubRepo[];
}

let memoryCache: CachedPayload | null = null;

function inferStatus(repo: GithubRepo): ItemStatus {
  const topics = repo.topics.map((t) => t.toLowerCase());
  const text = `${repo.name} ${repo.description ?? ''}`.toLowerCase();

  if (topics.includes('faculdade') || topics.includes('unimam') || topics.includes('ufrb') || text.includes('proex') || text.includes('faculdade')) {
    return 'Faculdade';
  }
  if (topics.includes('snippet') || topics.includes('mini-codigo') || text.includes('snippet') || text.includes('study')) {
    return 'Mini-Código';
  }
  const daysSincePush = (Date.now() - new Date(repo.pushed_at).getTime()) / (1000 * 60 * 60 * 24);
  return daysSincePush <= 45 ? 'Em andamento' : 'Concluído';
}

function normalizeRepo(repo: GithubRepo): PortfolioItem {
  const stack = [
    ...(repo.language ? [repo.language] : []),
    ...repo.topics.slice(0, 4).map((t) => t.replace(/-/g, ' ')),
  ];

  return {
    id: `gh-${repo.id}`,
    slug: repo.name,
    title: repo.name.replace(/[-_]+/g, ' '),
    tagline: repo.description || 'Repositório público sincronizado diretamente do GitHub.',
    description:
      repo.description ||
      'Projeto público mantido no GitHub. Abra o repositório para explorar commits, estrutura de pastas e código-fonte completo.',
    status: inferStatus(repo),
    category: repo.language || 'Repositório',
    stack: stack.length > 0 ? stack : ['GitHub'],
    repoUrl: repo.html_url,
    liveUrl: repo.homepage || undefined,
    githubRepoName: repo.name,
    highlights: [
      `Atualizado em ${new Date(repo.pushed_at).toLocaleDateString('pt-BR')}`,
      repo.language ? `Linguagem principal: ${repo.language}` : 'Repositório multipropósito',
      repo.stargazers_count > 0 ? `${repo.stargazers_count} estrela(s) no GitHub` : 'Código aberto público',
    ],
    featured: repo.stargazers_count > 0,
    updatedAt: repo.pushed_at.slice(0, 10),
    stars: repo.stargazers_count,
    source: 'github',
  };
}

function readStorageCache(): CachedPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
      return parsed;
    }
  } catch {
    // Ignore storage errors (private mode / quota)
  }
  return null;
}

function writeStorageCache(payload: CachedPayload): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }
}

export async function fetchGithubRepos(): Promise<{
  repos: GithubRepo[];
  status: 'live' | 'cached' | 'fallback';
  syncedAt?: string;
}> {
  if (memoryCache && Date.now() - memoryCache.timestamp < CACHE_TTL_MS) {
    return {
      repos: memoryCache.repos,
      status: 'cached',
      syncedAt: new Date(memoryCache.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };
  }

  const stored = readStorageCache();
  if (stored) {
    memoryCache = stored;
    return {
      repos: stored.repos,
      status: 'cached',
      syncedAt: new Date(stored.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=24`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    );

    if (response.status === 403 || response.status === 429 || !response.ok) {
      return { repos: [], status: 'fallback' };
    }

    const data = (await response.json()) as GithubRepo[];
    const filtered = data.filter((r) => !r.fork && !r.archived);
    const payload: CachedPayload = { timestamp: Date.now(), repos: filtered };
    memoryCache = payload;
    writeStorageCache(payload);

    return {
      repos: filtered,
      status: 'live',
      syncedAt: new Date(payload.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };
  } catch {
    return { repos: [], status: 'fallback' };
  }
}

export function mergeProjectsWithGithub(
  curated: PortfolioItem[],
  repos: GithubRepo[]
): PortfolioItem[] {
  const byRepoName = new Map<string, GithubRepo>();
  for (const repo of repos) {
    byRepoName.set(repo.name.toLowerCase(), repo);
  }

  const enrichedCurated = curated.map((item) => {
    const match = item.githubRepoName ? byRepoName.get(item.githubRepoName.toLowerCase()) : undefined;
    if (!match) return item;
    byRepoName.delete(match.name.toLowerCase());
    return {
      ...item,
      repoUrl: match.html_url,
      liveUrl: item.liveUrl || match.homepage || undefined,
      updatedAt: match.pushed_at.slice(0, 10),
      stars: match.stargazers_count,
    };
  });

  const remainingGithub = Array.from(byRepoName.values()).map(normalizeRepo);

  const combined = [...enrichedCurated, ...remainingGithub];
  return combined.length > 0 ? combined : SEED_PROJECTS;
}
