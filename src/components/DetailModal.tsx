import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { DetailModalItem } from '../types/portfolio';
import * as layout from '../styles/layout.css';
import * as s from './Overlays.css';

interface DetailModalProps {
  item: DetailModalItem | null;
  onClose: () => void;
}

export function DetailModal({ item, onClose }: DetailModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className={s.backdrop}
          onClick={onClose}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className={s.modal}
            onClick={(e) => e.stopPropagation()}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22 }}
          >
            <div className={s.headerRow}>
              <div>
                {item.kind === 'project' && (
                  <>
                    <span className={layout.statusBadge[item.data.status]}>
                      {item.data.status}
                    </span>
                    <h3 className={s.title} style={{ marginTop: 10 }}>
                      {item.data.title}
                    </h3>
                    <p className={s.subtitle}>{item.data.description}</p>
                  </>
                )}

                {item.kind === 'snippet' && (
                  <>
                    <span className={layout.statusBadge['Mini-Código']}>
                      {item.data.languageLabel} · {item.data.filename}
                    </span>
                    <h3 className={s.title} style={{ marginTop: 10 }}>
                      {item.data.title}
                    </h3>
                    <p className={s.subtitle}>{item.data.why}</p>
                  </>
                )}

                {item.kind === 'faculty' && (
                  <>
                    <span className={layout.statusBadge['Faculdade']}>
                      {item.data.institution} · {item.data.semester}
                    </span>
                    <h3 className={s.title} style={{ marginTop: 10 }}>
                      {item.data.title}
                    </h3>
                    <p className={s.subtitle}>{item.data.summary}</p>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className={s.closeBtn}
                aria-label="Fechar detalhes"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {item.kind === 'project' && (
              <>
                <div className={s.block}>
                  <div className={s.blockLabel}>Destaques</div>
                  <ul className={s.list}>
                    {item.data.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>

                {item.data.learnings && (
                  <div className={s.block}>
                    <div className={s.blockLabel}>Aprendizado principal</div>
                    <p className={s.subtitle}>{item.data.learnings}</p>
                  </div>
                )}

                <div className={s.block}>
                  <div className={s.blockLabel}>Stack</div>
                  <div className={layout.pillRow}>
                    {item.data.stack.map((tech) => (
                      <span key={tech} className={layout.tag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={s.actionRow}>
                  {item.data.repoUrl && (
                    <a
                      href={item.data.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={layout.primaryButton}
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>Ver no GitHub</span>
                    </a>
                  )}
                  {item.data.liveUrl && (
                    <a
                      href={item.data.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={layout.secondaryButton}
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Abrir demonstração</span>
                    </a>
                  )}
                </div>
              </>
            )}

            {item.kind === 'snippet' && (
              <>
                <div className={s.block}>
                  <div className={s.blockLabel}>Código-fonte</div>
                  <pre className="shiki">
                    <code>{item.data.code}</code>
                  </pre>
                </div>
                <div className={s.block}>
                  <div className={s.blockLabel}>Tags</div>
                  <div className={layout.pillRow}>
                    {item.data.tags.map((t) => (
                      <span key={t} className={layout.tag}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {item.kind === 'faculty' && (
              <>
                <div className={s.block}>
                  <div className={s.blockLabel}>Conexão com a teoria</div>
                  <p className={s.subtitle}>{item.data.theoryLink}</p>
                </div>
                <div className={s.block}>
                  <div className={s.blockLabel}>Resultado prático</div>
                  <p className={s.subtitle}>{item.data.practiceOutcome}</p>
                </div>
                <div className={s.actionRow}>
                  {item.data.repoUrl && (
                    <a
                      href={item.data.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={layout.primaryButton}
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>Abrir repositório</span>
                    </a>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
