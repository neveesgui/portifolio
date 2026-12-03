import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { PROFILE, SEED_FACULTY, SEED_MILESTONES, SEED_PROJECTS, SEED_SNIPPETS } from './data/seed';
import { fetchGithubRepos, mergeProjectsWithGithub } from './services/github';
import { loadCuratedData } from './services/supabase';
import { Navbar } from './components/Navbar';
import { HeroImmersive } from './components/HeroImmersive';
import { ProjectShowcase } from './components/ProjectShowcase';
import { MiniCodeVault } from './components/MiniCodeVault';
import { FacultyArchive } from './components/FacultyArchive';
import { CareerTimeline } from './components/CareerTimeline';
import { DetailModal } from './components/DetailModal';
import { CuratorDrawer } from './components/CuratorDrawer';
import type {
  CareerMilestone,
  DataSourceStatus,
  DetailModalItem,
  FacultyProject,
  MiniCodeSnippet,
  PortfolioItem,
} from './types/portfolio';
import * as layout from './styles/layout.css';
import * as s from './components/Sections.css';

export function App() {
  const [projects, setProjects] = useState<PortfolioItem[]>(SEED_PROJECTS);
  const [snippets, setSnippets] = useState<MiniCodeSnippet[]>(SEED_SNIPPETS);
  const [faculty, setFaculty] = useState<FacultyProject[]>(SEED_FACULTY);
  const [milestones, setMilestones] = useState<CareerMilestone[]>(SEED_MILESTONES);
  const [syncStatus, setSyncStatus] = useState<DataSourceStatus>({
    github: 'fallback',
    supabase: 'fallback',
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [detailItem, setDetailItem] = useState<DetailModalItem | null>(null);
  const [curatorOpen, setCuratorOpen] = useState(false);

  // Smooth scrolling via Lenis (disabled automatically if user prefers reduced motion)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Load curated Supabase data (with automatic fallback) and merge live/cached GitHub repos
  useEffect(() => {
    let active = true;

    async function hydrate() {
      const [curated, gh] = await Promise.all([loadCuratedData(), fetchGithubRepos()]);
      if (!active) return;

      setProjects(mergeProjectsWithGithub(curated.projects, gh.repos));
      setSnippets(curated.snippets);
      setFaculty(curated.faculty);
      setMilestones(curated.milestones);
      setSyncStatus({
        github: gh.status,
        supabase: curated.connected ? 'connected' : 'fallback',
        lastSyncedAt: gh.syncedAt,
      });
    }

    hydrate();
    return () => {
      active = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCurator={() => setCuratorOpen(true)}
      />

      <main>
        <HeroImmersive
          projectCount={projects.length}
          snippetCount={snippets.length}
          syncStatus={syncStatus}
        />

        <ProjectShowcase
          projects={projects}
          searchQuery={searchQuery}
          onSelectProject={(data) => setDetailItem({ kind: 'project', data })}
        />

        <MiniCodeVault
          snippets={snippets}
          searchQuery={searchQuery}
          onSelectSnippet={(data) => setDetailItem({ kind: 'snippet', data })}
        />

        <FacultyArchive
          items={faculty}
          searchQuery={searchQuery}
          onSelectFaculty={(data) => setDetailItem({ kind: 'faculty', data })}
        />

        <CareerTimeline milestones={milestones} />
      </main>

      <footer className={layout.container}>
        <div className={s.footer}>
          <span>
            {PROFILE.fullName} ({PROFILE.nickname}) · Arquivo Técnico Vivo
          </span>
          <span>
            TypeScript · Vanilla Extract · Motion · Lenis · Shiki · Supabase Free Tier
          </span>
        </div>
      </footer>

      <DetailModal item={detailItem} onClose={() => setDetailItem(null)} />

      <CuratorDrawer
        open={curatorOpen}
        onClose={() => setCuratorOpen(false)}
        onAddMilestoneLocal={(item) => setMilestones((prev) => [item, ...prev])}
        onAddSnippetLocal={(item) => setSnippets((prev) => [item, ...prev])}
      />
    </MotionConfig>
  );
}
