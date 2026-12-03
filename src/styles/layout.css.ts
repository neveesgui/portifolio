import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from './tokens.css';

export const container = style({
  width: '100%',
  maxWidth: vars.maxWidth.content,
  margin: '0 auto',
  paddingLeft: '24px',
  paddingRight: '24px',
  '@media': {
    'screen and (max-width: 640px)': {
      paddingLeft: '16px',
      paddingRight: '16px',
    },
  },
});

export const section = style({
  paddingTop: vars.space.section,
  paddingBottom: '48px',
  scrollMarginTop: '88px',
  '@media': {
    'screen and (max-width: 768px)': {
      paddingTop: '72px',
      paddingBottom: '32px',
    },
  },
});

export const sectionHeader = style({
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: '24px',
  marginBottom: '36px',
  flexWrap: 'wrap',
});

export const eyebrow = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: vars.color.textMuted,
  marginBottom: '12px',
});

export const sectionTitle = style({
  fontSize: 'clamp(28px, 4vw, 42px)',
  fontWeight: 500,
  letterSpacing: '-0.03em',
  lineHeight: 1.12,
  color: vars.color.textPrimary,
});

export const sectionSubtitle = style({
  marginTop: '12px',
  maxWidth: '620px',
  fontSize: '15px',
  lineHeight: 1.65,
  color: vars.color.textSecondary,
});

export const card = style({
  position: 'relative',
  backgroundColor: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.lg,
  padding: '24px',
  boxShadow: vars.shadow.card,
  transition: 'border-color 220ms ease, background-color 220ms ease, transform 220ms ease',
  ':hover': {
    borderColor: vars.color.borderHover,
    backgroundColor: vars.color.surfaceHover,
  },
});

export const interactiveCard = style([
  card,
  {
    cursor: 'pointer',
    textAlign: 'left',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    ':hover': {
      transform: 'translateY(-2px)',
    },
  },
]);

export const grid3 = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '18px',
  '@media': {
    'screen and (max-width: 1024px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
    'screen and (max-width: 680px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const grid2 = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '18px',
  '@media': {
    'screen and (max-width: 820px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const pillRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  alignItems: 'center',
});

export const tag = style({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '4px 10px',
  borderRadius: vars.radius.pill,
  fontSize: '12px',
  fontWeight: 400,
  color: vars.color.textSecondary,
  backgroundColor: 'rgba(255, 255, 255, 0.04)',
  border: `1px solid ${vars.color.border}`,
});

export const statusBadge = styleVariants({
  'Concluído': {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 10px',
    borderRadius: vars.radius.pill,
    fontSize: '11px',
    fontWeight: 500,
    color: vars.color.statusDone,
    backgroundColor: vars.color.statusDoneBg,
    border: '1px solid rgba(167, 243, 208, 0.18)',
  },
  'Em andamento': {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 10px',
    borderRadius: vars.radius.pill,
    fontSize: '11px',
    fontWeight: 500,
    color: vars.color.statusProgress,
    backgroundColor: vars.color.statusProgressBg,
    border: '1px solid rgba(253, 230, 138, 0.18)',
  },
  'Faculdade': {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 10px',
    borderRadius: vars.radius.pill,
    fontSize: '11px',
    fontWeight: 500,
    color: vars.color.statusAcademic,
    backgroundColor: vars.color.statusAcademicBg,
    border: '1px solid rgba(191, 219, 254, 0.18)',
  },
  'Mini-Código': {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 10px',
    borderRadius: vars.radius.pill,
    fontSize: '11px',
    fontWeight: 500,
    color: vars.color.statusSnippet,
    backgroundColor: vars.color.statusSnippetBg,
    border: '1px solid rgba(221, 214, 254, 0.18)',
  },
});

export const filterBar = style({
  display: 'inline-flex',
  flexWrap: 'wrap',
  gap: '6px',
  padding: '5px',
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
});

export const filterButton = style({
  position: 'relative',
  padding: '7px 14px',
  borderRadius: vars.radius.pill,
  fontSize: '13px',
  fontWeight: 500,
  color: vars.color.textSecondary,
  transition: 'color 180ms ease',
  ':hover': {
    color: vars.color.textPrimary,
  },
});

export const filterButtonActive = style({
  color: vars.color.textPrimary,
});

export const filterPillBg = style({
  position: 'absolute',
  inset: 0,
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.surfaceActive,
  border: `1px solid ${vars.color.borderHover}`,
  zIndex: 0,
});

export const filterLabel = style({
  position: 'relative',
  zIndex: 1,
});

export const primaryButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '11px 20px',
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.textPrimary,
  color: '#050507',
  fontSize: '14px',
  fontWeight: 500,
  transition: 'opacity 180ms ease, transform 180ms ease',
  ':hover': {
    opacity: 0.9,
    transform: 'translateY(-1px)',
  },
});

export const secondaryButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '11px 20px',
  borderRadius: vars.radius.pill,
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  color: vars.color.textPrimary,
  border: `1px solid ${vars.color.border}`,
  fontSize: '14px',
  fontWeight: 500,
  transition: 'background-color 180ms ease, border-color 180ms ease',
  ':hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.09)',
    borderColor: vars.color.borderHover,
  },
});

export const inputField = style({
  width: '100%',
  padding: '10px 14px',
  borderRadius: vars.radius.sm,
  backgroundColor: '#0A0B0E',
  border: `1px solid ${vars.color.border}`,
  color: vars.color.textPrimary,
  fontSize: '14px',
  transition: 'border-color 180ms ease',
  ':focus': {
    borderColor: vars.color.borderStrong,
    outline: 'none',
  },
  '::placeholder': {
    color: vars.color.textMuted,
  },
});
