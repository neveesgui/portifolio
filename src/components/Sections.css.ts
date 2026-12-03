import { style } from '@vanilla-extract/css';
import { vars } from '../styles/tokens.css';

export const emptyState = style({
  padding: '40px 24px',
  borderRadius: vars.radius.lg,
  backgroundColor: vars.color.surface,
  border: `1px dashed ${vars.color.border}`,
  color: vars.color.textSecondary,
  textAlign: 'center',
  fontSize: '14px',
});

export const cardTopRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  width: '100%',
});

export const cardMeta = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
  fontSize: '12px',
  color: vars.color.textMuted,
  fontFamily: vars.font.mono,
});

export const starInline = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  color: vars.color.textSecondary,
});

export const cardTitle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  fontSize: '18px',
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: vars.color.textPrimary,
});

export const cardArrow = style({
  color: vars.color.textMuted,
  flexShrink: 0,
});

export const cardDesc = style({
  marginTop: '8px',
  fontSize: '14px',
  lineHeight: 1.6,
  color: vars.color.textSecondary,
});

export const cardFooter = style({
  marginTop: 'auto',
  paddingTop: '10px',
  width: '100%',
});

export const vaultGrid = style({
  display: 'grid',
  gridTemplateColumns: '320px minmax(0, 1fr)',
  gap: '20px',
  alignItems: 'start',
  '@media': {
    'screen and (max-width: 920px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const snippetList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
});

export const snippetItem = style({
  width: '100%',
  textAlign: 'left',
  padding: '16px 18px',
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  transition: 'border-color 180ms ease, background-color 180ms ease',
  ':hover': {
    borderColor: vars.color.borderHover,
    backgroundColor: vars.color.surfaceHover,
  },
});

export const snippetItemActive = style({
  backgroundColor: vars.color.surfaceHover,
  borderColor: vars.color.borderStrong,
});

export const snippetItemTop = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  marginBottom: '8px',
});

export const monoFile = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  color: vars.color.textMuted,
});

export const snippetItemTitle = style({
  fontSize: '14.5px',
  fontWeight: 500,
  color: vars.color.textPrimary,
});

export const snippetItemCat = style({
  marginTop: '4px',
  fontSize: '12px',
  color: vars.color.textSecondary,
});

export const codeStage = style({
  backgroundColor: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.lg,
  padding: '22px',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  boxShadow: vars.shadow.card,
  minWidth: 0,
});

export const codeStageHeader = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '16px',
  flexWrap: 'wrap',
});

export const codeStageTitle = style({
  marginTop: '4px',
  fontSize: '19px',
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: vars.color.textPrimary,
});

export const codeStageActions = style({
  display: 'flex',
  gap: '8px',
});

export const smallActionBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '7px 12px',
  borderRadius: vars.radius.pill,
  fontSize: '12.5px',
  fontWeight: 500,
  color: vars.color.textPrimary,
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  border: `1px solid ${vars.color.border}`,
  transition: 'background-color 160ms ease, border-color 160ms ease',
  ':hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: vars.color.borderHover,
  },
});

export const whyBox = style({
  padding: '12px 15px',
  borderRadius: vars.radius.sm,
  backgroundColor: 'rgba(255, 255, 255, 0.025)',
  border: `1px solid ${vars.color.border}`,
  fontSize: '13.5px',
  lineHeight: 1.6,
  color: vars.color.textSecondary,
});

export const shikiWrap = style({
  width: '100%',
  overflowX: 'auto',
});

export const fallbackPre = style({
  padding: '18px 20px',
  borderRadius: vars.radius.md,
  backgroundColor: '#0A0B0E',
  border: `1px solid ${vars.color.border}`,
  fontFamily: vars.font.mono,
  fontSize: '13px',
  lineHeight: 1.65,
  overflowX: 'auto',
  color: vars.color.textPrimary,
});

export const facultyCourse = style({
  marginTop: '4px',
  fontSize: '12.5px',
  color: vars.color.textMuted,
});

export const theoryPair = style({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '10px',
  paddingTop: '12px',
  borderTop: `1px solid ${vars.color.border}`,
  width: '100%',
});

export const theoryLabel = style({
  display: 'block',
  fontSize: '11px',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: vars.color.textMuted,
  marginBottom: '2px',
});

export const theoryText = style({
  fontSize: '13px',
  lineHeight: 1.5,
  color: vars.color.textSecondary,
});

export const timelineLayout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.85fr)',
  gap: '32px',
  alignItems: 'start',
  '@media': {
    'screen and (max-width: 920px)': {
      gridTemplateColumns: '1fr',
    },
  },
});

export const timelineList = style({
  listStyle: 'none',
  position: 'relative',
  paddingLeft: '24px',
  borderLeft: `1px solid ${vars.color.border}`,
  display: 'flex',
  flexDirection: 'column',
  gap: '28px',
});

export const timelineItem = style({
  position: 'relative',
  padding: '20px 22px',
  borderRadius: vars.radius.lg,
  backgroundColor: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
});

export const timelineDot = style({
  position: 'absolute',
  left: '-30px',
  top: '26px',
  width: '11px',
  height: '11px',
  borderRadius: '9999px',
  backgroundColor: vars.color.bg,
  border: `2px solid ${vars.color.textSecondary}`,
});

export const timelineMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: '12px',
  fontFamily: vars.font.mono,
  color: vars.color.textMuted,
  marginBottom: '6px',
});

export const timelineTitle = style({
  fontSize: '17px',
  fontWeight: 500,
  color: vars.color.textPrimary,
});

export const timelineOrg = style({
  fontSize: '13px',
  color: vars.color.textSecondary,
  marginTop: '2px',
});

export const timelineSummary = style({
  marginTop: '10px',
  marginBottom: '14px',
  fontSize: '14px',
  lineHeight: 1.6,
  color: vars.color.textSecondary,
});

export const contactCard = style({
  position: 'sticky',
  top: '96px',
  padding: '26px',
  borderRadius: vars.radius.lg,
  backgroundColor: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  boxShadow: vars.shadow.card,
});

export const contactTitle = style({
  fontSize: '22px',
  fontWeight: 500,
  letterSpacing: '-0.02em',
  color: vars.color.textPrimary,
});

export const contactSub = style({
  marginTop: '8px',
  marginBottom: '20px',
  fontSize: '13.5px',
  lineHeight: 1.6,
  color: vars.color.textSecondary,
});

export const formStack = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
});

export const formFeedback = style({
  fontSize: '13px',
  lineHeight: 1.5,
  color: vars.color.statusDone,
  marginTop: '4px',
});

export const footer = style({
  marginTop: '64px',
  paddingTop: '32px',
  paddingBottom: '48px',
  borderTop: `1px solid ${vars.color.border}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  flexWrap: 'wrap',
  fontSize: '13px',
  color: vars.color.textMuted,
});
