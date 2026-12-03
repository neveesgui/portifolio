import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, FolderGit2, Star } from 'lucide-react';
import type { ItemStatus, PortfolioItem } from '../types/portfolio';
import * as layout from '../styles/layout.css';
import * as s from './Sections.css';

interface ProjectShowcaseProps {
  projects: PortfolioItem[];
  searchQuery: string;
  onSelectProject: (item: PortfolioItem) => void;
}

const FILTERS: Array<'Todos' | ItemStatus> = [
  'Todos',
  'Em andamento',
  'Concluído',
  'Faculdade',
  'Mini-Código',
];

export function ProjectShowcase({
  projects,
  searchQuery,
  onSelectProject,
}: ProjectShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<'Todos' | ItemStatus>('Todos');
  const prefersReduced = useReducedMotion();

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((item) => {
      const matchesStatus = activeFilter === 'Todos' || item.status === activeFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.stack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [projects, activeFilter, searchQuery]);

  return (
    <section id="projetos" className={layout.section}>
      <div className={layout.container}>
        <div className={layout.sectionHeader}>
          <div>
            <div className={layout.eyebrow}>
              <FolderGit2 size={14} aria-hidden="true" />
              <span>01 · Repositórios & Projetos</span>
            </div>
            <h2 className={layout.sectionTitle}>Projetos em evolução e concluídos</h2>
            <p className={layout.sectionSubtitle}>
              Sincronizado com o GitHub de <strong>neveesgui</strong> com cache local e curadoria
              editorial para destacar arquitetura, contexto e aprendizados reais.
            </p>
          </div>

          <div className={layout.filterBar} role="tablist" aria-label="Filtrar projetos por status">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`${layout.filterButton} ${isActive ? layout.filterButtonActive : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className={layout.filterPillBg}
                      transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className={layout.filterLabel}>{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className={s.emptyState}>
            Nenhum projeto encontrado para este filtro. Tente limpar a busca ou selecionar “Todos”.
          </div>
        ) : (
          <div className={layout.grid3}>
            {filtered.map((project, index) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className={layout.interactiveCard}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: Math.min(index * 0.04, 0.2) }}
              >
                <div className={s.cardTopRow}>
                  <span className={layout.statusBadge[project.status]}>{project.status}</span>
                  <span className={s.cardMeta}>
                    {project.stars && project.stars > 0 ? (
                      <span className={s.starInline}>
                        <Star size={12} aria-hidden="true" />
                        {project.stars}
                      </span>
                    ) : null}
                    <span>{project.updatedAt}</span>
                  </span>
                </div>

                <div>
                  <h3 className={s.cardTitle}>
                    <span>{project.title}</span>
                    <ArrowUpRight size={16} className={s.cardArrow} aria-hidden="true" />
                  </h3>
                  <p className={s.cardDesc}>{project.tagline}</p>
                </div>

                <div className={s.cardFooter}>
                  <div className={layout.pillRow}>
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className={layout.tag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
