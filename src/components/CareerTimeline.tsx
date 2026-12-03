import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Compass, Send } from 'lucide-react';
import { submitRecruiterMessage } from '../services/supabase';
import type { CareerMilestone } from '../types/portfolio';
import * as layout from '../styles/layout.css';
import * as s from './Sections.css';

interface CareerTimelineProps {
  milestones: CareerMilestone[];
}

export function CareerTimeline({ milestones }: CareerTimelineProps) {
  const prefersReduced = useReducedMotion();
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSending(true);
    setFeedback(null);
    const res = await submitRecruiterMessage({
      senderName: senderName.trim(),
      senderEmail: senderEmail.trim(),
      company: company.trim() || undefined,
      message: message.trim(),
    });
    setSending(false);
    if (res.ok) {
      setFeedback(
        res.mode === 'supabase'
          ? 'Mensagem registrada no Supabase com sucesso. Obrigado pelo contato!'
          : 'Mensagem validada localmente (configure o Supabase para persistência em nuvem).'
      );
      setSenderName('');
      setSenderEmail('');
      setCompany('');
      setMessage('');
    } else {
      setFeedback(`Não foi possível enviar: ${res.error ?? 'tente novamente.'}`);
    }
  }

  return (
    <section id="jornada" className={layout.section}>
      <div className={layout.container}>
        <div className={layout.sectionHeader}>
          <div>
            <div className={layout.eyebrow}>
              <Compass size={14} aria-hidden="true" />
              <span>04 · Diário & Linha do Tempo</span>
            </div>
            <h2 className={layout.sectionTitle}>Marcos profissionais e evolução contínua</h2>
            <p className={layout.sectionSubtitle}>
              Registro cronológico de experiências, entregas e aprendizados — atualizado pelo painel
              do curador conforme novos marcos acontecem.
            </p>
          </div>
        </div>

        <div className={s.timelineLayout}>
          <ol className={s.timelineList}>
            {milestones.map((item, idx) => (
              <motion.li
                key={item.id}
                className={s.timelineItem}
                initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <span className={s.timelineDot} aria-hidden="true" />
                <div className={s.timelineMeta}>
                  <span>{item.dateLabel}</span>
                  <span>·</span>
                  <span>{item.kind}</span>
                </div>
                <h3 className={s.timelineTitle}>{item.title}</h3>
                <div className={s.timelineOrg}>{item.organization}</div>
                <p className={s.timelineSummary}>{item.summary}</p>
                <div className={layout.pillRow}>
                  {item.tags.map((t) => (
                    <span key={t} className={layout.tag}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.li>
            ))}
          </ol>

          <aside className={s.contactCard} aria-label="Contato para recrutadores">
            <div className={layout.eyebrow}>Contato direto</div>
            <h3 className={s.contactTitle}>Vamos conversar?</h3>
            <p className={s.contactSub}>
              Recrutadores, times de engenharia ou colegas de faculdade podem deixar uma mensagem
              direta aqui.
            </p>

            <form onSubmit={handleSubmit} className={s.formStack}>
              <input
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Seu nome"
                className={layout.inputField}
              />
              <input
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="seu@email.com"
                className={layout.inputField}
              />
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Empresa ou instituição (opcional)"
                className={layout.inputField}
              />
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Conte sobre a oportunidade, projeto ou feedback..."
                className={layout.inputField}
              />
              <button type="submit" disabled={sending} className={layout.primaryButton}>
                <Send size={15} aria-hidden="true" />
                <span>{sending ? 'Enviando...' : 'Enviar mensagem'}</span>
              </button>
              {feedback && <p className={s.formFeedback}>{feedback}</p>}
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
}
