import { useEffect, useMemo, useState } from 'react';
import { codeToHtml } from 'shiki';
import { Check, Code2, Copy, Maximize2 } from 'lucide-react';
import type { MiniCodeSnippet } from '../types/portfolio';
import * as layout from '../styles/layout.css';
import * as s from './Sections.css';

interface MiniCodeVaultProps {
  snippets: MiniCodeSnippet[];
  searchQuery: string;
  onSelectSnippet: (snippet: MiniCodeSnippet) => void;
}

export function MiniCodeVault({
  snippets,
  searchQuery,
  onSelectSnippet,
}: MiniCodeVaultProps) {
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return snippets;
    return snippets.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.languageLabel.toLowerCase().includes(q) ||
        item.filename.toLowerCase().includes(q) ||
        item.why.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [snippets, searchQuery]);

  const [selectedId, setSelectedId] = useState<string>(snippets[0]?.id ?? '');
  const [highlightedHtml, setHighlightedHtml] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const activeSnippet =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? null;

  useEffect(() => {
    let cancelled = false;
    if (!activeSnippet) {
      setHighlightedHtml('');
      return;
    }

    codeToHtml(activeSnippet.code, {
      lang: activeSnippet.language,
      theme: 'vitesse-dark',
    })
      .then((html) => {
        if (!cancelled) setHighlightedHtml(html);
      })
      .catch(() => {
        if (!cancelled) setHighlightedHtml('');
      });

    return () => {
      cancelled = true;
    };
  }, [activeSnippet]);

  async function handleCopy() {
    if (!activeSnippet) return;
    try {
      await navigator.clipboard.writeText(activeSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section id="mini-codigos" className={layout.section}>
      <div className={layout.container}>
        <div className={layout.sectionHeader}>
          <div>
            <div className={layout.eyebrow}>
              <Code2 size={14} aria-hidden="true" />
              <span>02 · Cofre de Mini-Códigos</span>
            </div>
            <h2 className={layout.sectionTitle}>Snippets, padrões e estudos práticos</h2>
            <p className={layout.sectionSubtitle}>
              Pequenos blocos de engenharia em C++20, Python, C# e SQL que uso para estudar
              fundamentos, automatizar tarefas e testar ideias sem ruído.
            </p>
          </div>
        </div>

        {!activeSnippet ? (
          <div className={s.emptyState}>Nenhum mini-código corresponde à busca atual.</div>
        ) : (
          <div className={s.vaultGrid}>
            <div className={s.snippetList} role="listbox" aria-label="Lista de mini-códigos">
              {filtered.map((item) => {
                const isSelected = item.id === activeSnippet.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    className={`${s.snippetItem} ${isSelected ? s.snippetItemActive : ''}`}
                  >
                    <div className={s.snippetItemTop}>
                      <span className={s.monoFile}>{item.filename}</span>
                      <span className={layout.tag}>{item.languageLabel}</span>
                    </div>
                    <div className={s.snippetItemTitle}>{item.title}</div>
                    <div className={s.snippetItemCat}>{item.category}</div>
                  </button>
                );
              })}
            </div>

            <div className={s.codeStage}>
              <div className={s.codeStageHeader}>
                <div>
                  <div className={s.monoFile}>{activeSnippet.filename}</div>
                  <h3 className={s.codeStageTitle}>{activeSnippet.title}</h3>
                </div>
                <div className={s.codeStageActions}>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={s.smallActionBtn}
                    aria-label="Copiar código"
                  >
                    {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                    <span>{copied ? 'Copiado' : 'Copiar'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSnippet(activeSnippet)}
                    className={s.smallActionBtn}
                    aria-label="Expandir detalhes do mini-código"
                  >
                    <Maximize2 size={14} aria-hidden="true" />
                    <span>Detalhes</span>
                  </button>
                </div>
              </div>

              <p className={s.whyBox}>
                <strong>Por quê:</strong> {activeSnippet.why}
              </p>

              {highlightedHtml ? (
                <div
                  className={s.shikiWrap}
                  dangerouslySetInnerHTML={{ __html: highlightedHtml }}
                />
              ) : (
                <pre className={s.fallbackPre}>
                  <code>{activeSnippet.code}</code>
                </pre>
              )}

              <div className={layout.pillRow}>
                {activeSnippet.tags.map((t) => (
                  <span key={t} className={layout.tag}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
