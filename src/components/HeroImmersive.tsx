import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Github } from 'lucide-react';
import { PROFILE } from '../data/seed';
import type { DataSourceStatus } from '../types/portfolio';
import * as layout from '../styles/layout.css';
import * as s from './HeroImmersive.css';

interface HeroImmersiveProps {
  projectCount: number;
  snippetCount: number;
  syncStatus: DataSourceStatus;
}

export function HeroImmersive({
  projectCount,
  snippetCount,
  syncStatus,
}: HeroImmersiveProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 48]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], prefersReduced ? [1, 1] : [1, 0.35]);

  const githubBadge =
    syncStatus.github === 'live'
      ? `GitHub ao vivo${syncStatus.lastSyncedAt ? ` · ${syncStatus.lastSyncedAt}` : ''}`
      : syncStatus.github === 'cached'
        ? `GitHub em cache${syncStatus.lastSyncedAt ? ` · ${syncStatus.lastSyncedAt}` : ''}`
        : 'Curadoria local ativa';

  const syncSummary =
    syncStatus.github === 'fallback'
      ? syncStatus.supabase === 'connected'
        ? 'Supabase · Fallback GitHub'
        : 'Curadoria local · Fallback'
      : syncStatus.supabase === 'connected'
        ? `${githubBadge} · Supabase`
        : githubBadge;

  return (
    <section id="topo" ref={ref} className={s.heroSection}>
      <div className={s.ambientGlow} aria-hidden="true" />
      <div className={layout.container}>
        <motion.div className={s.heroContent} style={{ y, opacity }}>
          <motion.div
            className={s.statusPill}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className={s.statusDot} aria-hidden="true" />
            <span>
              {PROFILE.status} · {PROFILE.company}
            </span>
          </motion.div>

          <motion.h1
            className={s.headline}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
          >
            Guilherme Neves
            <br />
            <span className={s.headlineMuted}>Arquivo Técnico Vivo.</span>
          </motion.h1>

          <motion.p
            className={s.bio}
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            {PROFILE.bio}
          </motion.p>

          <motion.div
            className={s.actions}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            <a href="#projetos" className={layout.primaryButton}>
              <span>Explorar arquivo</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={layout.secondaryButton}
            >
              <Github size={16} aria-hidden="true" />
              <span>github.com/{PROFILE.handle}</span>
            </a>
          </motion.div>

          <div className={s.metaGrid}>
            <div>
              <div className={s.metaLabel}>Formação Atual</div>
              <div className={s.metaValue}>Sistemas para Internet</div>
              <div className={s.metaSub}>UNIMAM · Extensão PROEX</div>
            </div>
            <div>
              <div className={s.metaLabel}>Base Acadêmica</div>
              <div className={s.metaValue}>BCET — Exatas</div>
              <div className={s.metaSub}>UFRB</div>
            </div>
            <div>
              <div className={s.metaLabel}>Atuação Atual</div>
              <div className={s.metaValue}>Desenvolvimento Mobile</div>
              <div className={s.metaSub}>Estágio · {PROFILE.company}</div>
            </div>
            <div>
              <div className={s.metaLabel}>Sincronização</div>
              <div className={s.metaValue}>
                {projectCount} projetos · {snippetCount} snippets
              </div>
              <div className={s.metaSub}>{syncSummary}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
