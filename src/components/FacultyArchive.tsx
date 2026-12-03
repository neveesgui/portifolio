import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import type { FacultyProject } from '../types/portfolio';
import * as layout from '../styles/layout.css';
import * as s from './Sections.css';

interface FacultyArchiveProps {
  items: FacultyProject[];
  searchQuery: string;
  onSelectFaculty: (item: FacultyProject) => void;
}

export function FacultyArchive({
  items,
  searchQuery,
  onSelectFaculty,
}: FacultyArchiveProps) {
  const prefersReduced = useReducedMotion();

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.institution.toLowerCase().includes(q) ||
        item.course.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.stack.some((tech) => tech.toLowerCase().includes(q))
    );
  }, [items, searchQuery]);

  return (
    <section id="faculdade" className={layout.section}>
      <div className={layout.container}>
        <div className={layout.sectionHeader}>
          <div>
            <div className={layout.eyebrow}>
              <GraduationCap size={14} aria-hidden="true" />
              <span>03 · Arquivo Acadêmico</span>
            </div>
            <h2 className={layout.sectionTitle}>UNIMAM, BCET-UFRB & Extensão PROEX</h2>
            <p className={layout.sectionSubtitle}>
              Onde teoria universitária encontra código em produção: sistemas acadêmicos, extensão
              comunitária e laboratórios de ciências exatas.
            </p>
          </div>
        </div>

        <div className={layout.grid3}>
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectFaculty(item)}
              className={layout.interactiveCard}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.36, delay: idx * 0.05 }}
            >
              <div className={s.cardTopRow}>
                <span className={layout.statusBadge['Faculdade']}>{item.institution}</span>
                <span className={s.cardMeta}>{item.semester}</span>
              </div>

              <div>
                <h3 className={s.cardTitle}>
                  <span>{item.title}</span>
                  <ArrowUpRight size={16} className={s.cardArrow} aria-hidden="true" />
                </h3>
                <div className={s.facultyCourse}>{item.course}</div>
                <p className={s.cardDesc}>{item.summary}</p>
              </div>

              <div className={s.theoryPair}>
                <div>
                  <span className={s.theoryLabel}>Teoria</span>
                  <p className={s.theoryText}>{item.theoryLink}</p>
                </div>
                <div>
                  <span className={s.theoryLabel}>Prática</span>
                  <p className={s.theoryText}>{item.practiceOutcome}</p>
                </div>
              </div>

              <div className={s.cardFooter}>
                <div className={layout.pillRow}>
                  {item.stack.map((tech) => (
                    <span key={tech} className={layout.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
