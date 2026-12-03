import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LogOut, Plus, ShieldCheck, X } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import {
  createMilestoneInSupabase,
  createSnippetInSupabase,
  getCuratorUser,
  isSupabaseConfigured,
  signInCurator,
  signOutCurator,
} from '../services/supabase';
import type { CareerMilestone, MiniCodeSnippet } from '../types/portfolio';
import * as layout from '../styles/layout.css';
import * as s from './Overlays.css';

interface CuratorDrawerProps {
  open: boolean;
  onClose: () => void;
  onAddMilestoneLocal: (item: CareerMilestone) => void;
  onAddSnippetLocal: (item: MiniCodeSnippet) => void;
}

export function CuratorDrawer({
  open,
  onClose,
  onAddMilestoneLocal,
  onAddSnippetLocal,
}: CuratorDrawerProps) {
  const prefersReduced = useReducedMotion();
  const [user, setUser] = useState<User | null>(null);
  const [tab, setTab] = useState<'milestone' | 'snippet'>('milestone');

  // Auth form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  // Milestone form
  const [msTitle, setMsTitle] = useState('');
  const [msOrg, setMsOrg] = useState('');
  const [msDateLabel, setMsDateLabel] = useState('2026 · Novo');
  const [msKind, setMsKind] = useState<CareerMilestone['kind']>('Aprendizado');
  const [msSummary, setMsSummary] = useState('');

  // Snippet form
  const [snTitle, setSnTitle] = useState('');
  const [snLang, setSnLang] = useState<MiniCodeSnippet['language']>('typescript');
  const [snFile, setSnFile] = useState('');
  const [snWhy, setSnWhy] = useState('');
  const [snCode, setSnCode] = useState('');

  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    getCuratorUser().then(setUser);
  }, [open]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthMessage(null);
    const res = await signInCurator(email, password);
    if (res.error) {
      setAuthMessage(res.error);
    } else if (res.user) {
      setUser(res.user);
      setEmail('');
      setPassword('');
    }
  }

  async function handleLogout() {
    await signOutCurator();
    setUser(null);
  }

  async function handleSaveMilestone(e: FormEvent) {
    e.preventDefault();
    if (!msTitle.trim() || !msSummary.trim()) return;
    const payload: Omit<CareerMilestone, 'id'> = {
      dateLabel: msDateLabel.trim() || '2026',
      sortDate: new Date().toISOString().slice(0, 10),
      title: msTitle.trim(),
      organization: msOrg.trim() || 'Evolução Pessoal',
      kind: msKind,
      summary: msSummary.trim(),
      tags: [msKind],
    };

    if (isSupabaseConfigured && user) {
      const res = await createMilestoneInSupabase(payload);
      if (res.error) {
        setStatusMsg(`Erro ao salvar no Supabase: ${res.error}`);
        return;
      }
      setStatusMsg('Marco salvo no Supabase e adicionado à linha do tempo.');
    } else {
      setStatusMsg('Marco adicionado nesta sessão (configure o Supabase para persistir).');
    }

    onAddMilestoneLocal({ ...payload, id: `local-ms-${Date.now()}` });
    setMsTitle('');
    setMsOrg('');
    setMsSummary('');
  }

  async function handleSaveSnippet(e: FormEvent) {
    e.preventDefault();
    if (!snTitle.trim() || !snCode.trim()) return;
    const payload: Omit<MiniCodeSnippet, 'id' | 'languageLabel'> = {
      title: snTitle.trim(),
      language: snLang,
      filename: snFile.trim() || `snippet.${snLang}`,
      category: 'Curadoria Pessoal',
      why: snWhy.trim() || 'Snippet registrado via painel do curador.',
      code: snCode,
      tags: [snLang.toUpperCase()],
    };

    if (isSupabaseConfigured && user) {
      const res = await createSnippetInSupabase(payload);
      if (res.error) {
        setStatusMsg(`Erro ao salvar no Supabase: ${res.error}`);
        return;
      }
      setStatusMsg('Mini-código salvo no Supabase e publicado no cofre.');
    } else {
      setStatusMsg('Mini-código adicionado nesta sessão (configure o Supabase para persistir).');
    }

    onAddSnippetLocal({
      ...payload,
      id: `local-sn-${Date.now()}`,
      languageLabel: snLang.toUpperCase(),
    });
    setSnTitle('');
    setSnFile('');
    setSnWhy('');
    setSnCode('');
  }

  const canEdit = !isSupabaseConfigured || Boolean(user);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={s.drawerBackdrop}
          onClick={onClose}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Painel do Curador"
        >
          <motion.aside
            className={s.drawer}
            onClick={(e) => e.stopPropagation()}
            initial={prefersReduced ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? undefined : { x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
          >
            <div className={s.headerRow} style={{ marginBottom: 0 }}>
              <div>
                <div className={layout.eyebrow} style={{ marginBottom: 6 }}>
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>Painel do Curador</span>
                </div>
                <h3 className={s.title} style={{ fontSize: 20 }}>
                  Curadoria do Arquivo
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className={s.closeBtn}
                aria-label="Fechar painel do curador"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {!isSupabaseConfigured && (
              <div className={s.notice}>
                <strong>Modo demonstração local:</strong> variáveis do Supabase não detectadas.
                Você já pode testar o cadastro em memória; ao configurar{' '}
                <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_ANON_KEY</code>, o painel
                exigirá login via Supabase Auth e salvará no Postgres.
              </div>
            )}

            {isSupabaseConfigured && !user && (
              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className={s.notice}>
                  Autentique-se com sua conta do Supabase Auth para publicar novos marcos e
                  mini-códigos diretamente no banco.
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E-mail do curador"
                  className={layout.inputField}
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Senha"
                  className={layout.inputField}
                />
                <button type="submit" className={layout.primaryButton}>
                  Entrar no painel
                </button>
                {authMessage && <p className={s.subtitle}>{authMessage}</p>}
              </form>
            )}

            {canEdit && (
              <>
                {user && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span className={layout.tag}>{user.email}</span>
                    <button type="button" onClick={handleLogout} className={layout.secondaryButton} style={{ padding: '6px 12px', fontSize: 12 }}>
                      <LogOut size={13} aria-hidden="true" />
                      <span>Sair</span>
                    </button>
                  </div>
                )}

                <div className={s.tabRow}>
                  <button
                    type="button"
                    onClick={() => setTab('milestone')}
                    className={tab === 'milestone' ? layout.primaryButton : layout.secondaryButton}
                  >
                    Novo Marco
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('snippet')}
                    className={tab === 'snippet' ? layout.primaryButton : layout.secondaryButton}
                  >
                    Novo Mini-Código
                  </button>
                </div>

                {tab === 'milestone' ? (
                  <form onSubmit={handleSaveMilestone} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <input
                      type="text"
                      required
                      value={msTitle}
                      onChange={(e) => setMsTitle(e.target.value)}
                      placeholder="Título do marco ou entrega"
                      className={layout.inputField}
                    />
                    <input
                      type="text"
                      value={msOrg}
                      onChange={(e) => setMsOrg(e.target.value)}
                      placeholder="Organização (ex.: Zontek, UNIMAM, UFRB)"
                      className={layout.inputField}
                    />
                    <div className={s.tabRow}>
                      <input
                        type="text"
                        value={msDateLabel}
                        onChange={(e) => setMsDateLabel(e.target.value)}
                        placeholder="Período (ex.: 2026 · Dez)"
                        className={layout.inputField}
                      />
                      <select
                        value={msKind}
                        onChange={(e) => setMsKind(e.target.value as CareerMilestone['kind'])}
                        className={layout.inputField}
                      >
                        <option value="Carreira">Carreira</option>
                        <option value="Acadêmico">Acadêmico</option>
                        <option value="Projeto">Projeto</option>
                        <option value="Aprendizado">Aprendizado</option>
                      </select>
                    </div>
                    <textarea
                      required
                      rows={4}
                      value={msSummary}
                      onChange={(e) => setMsSummary(e.target.value)}
                      placeholder="Resumo objetivo da conquista ou aprendizado..."
                      className={layout.inputField}
                    />
                    <button type="submit" className={layout.primaryButton}>
                      <Plus size={15} aria-hidden="true" />
                      <span>Salvar marco</span>
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleSaveSnippet} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <input
                      type="text"
                      required
                      value={snTitle}
                      onChange={(e) => setSnTitle(e.target.value)}
                      placeholder="Título do mini-código"
                      className={layout.inputField}
                    />
                    <div className={s.tabRow}>
                      <select
                        value={snLang}
                        onChange={(e) => setSnLang(e.target.value as MiniCodeSnippet['language'])}
                        className={layout.inputField}
                      >
                        <option value="cpp">C++20</option>
                        <option value="python">Python</option>
                        <option value="csharp">C#</option>
                        <option value="sql">SQL</option>
                        <option value="typescript">TypeScript</option>
                        <option value="bash">Bash</option>
                      </select>
                      <input
                        type="text"
                        value={snFile}
                        onChange={(e) => setSnFile(e.target.value)}
                        placeholder="arquivo.ext"
                        className={layout.inputField}
                      />
                    </div>
                    <input
                      type="text"
                      value={snWhy}
                      onChange={(e) => setSnWhy(e.target.value)}
                      placeholder="Por que esse código existe?"
                      className={layout.inputField}
                    />
                    <textarea
                      required
                      rows={6}
                      value={snCode}
                      onChange={(e) => setSnCode(e.target.value)}
                      placeholder="Cole o trecho de código aqui..."
                      className={layout.inputField}
                      style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 12.5 }}
                    />
                    <button type="submit" className={layout.primaryButton}>
                      <Plus size={15} aria-hidden="true" />
                      <span>Publicar mini-código</span>
                    </button>
                  </form>
                )}

                {statusMsg && <div className={s.notice}>{statusMsg}</div>}
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
