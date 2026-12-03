import { style } from '@vanilla-extract/css';
import { vars } from '../styles/tokens.css';

export const backdrop = style({
  position: 'fixed',
  inset: 0,
  zIndex: 60,
  backgroundColor: 'rgba(5, 5, 7, 0.72)',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '20px',
});

export const modal = style({
  width: '100%',
  maxWidth: '720px',
  maxHeight: '86vh',
  overflowY: 'auto',
  backgroundColor: vars.color.bgElevated,
  border: `1px solid ${vars.color.borderHover}`,
  borderRadius: vars.radius.xl,
  padding: '28px',
  boxShadow: vars.shadow.modal,
});

export const drawerBackdrop = style({
  position: 'fixed',
  inset: 0,
  zIndex: 60,
  backgroundColor: 'rgba(5, 5, 7, 0.68)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  display: 'flex',
  justifyContent: 'flex-end',
});

export const drawer = style({
  width: '100%',
  maxWidth: '460px',
  height: '100vh',
  overflowY: 'auto',
  backgroundColor: vars.color.bgElevated,
  borderLeft: `1px solid ${vars.color.borderHover}`,
  padding: '28px 24px',
  boxShadow: vars.shadow.modal,
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
});

export const headerRow = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: '16px',
  marginBottom: '18px',
});

export const closeBtn = style({
  width: '34px',
  height: '34px',
  borderRadius: vars.radius.pill,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  border: `1px solid ${vars.color.border}`,
  color: vars.color.textSecondary,
  flexShrink: 0,
  ':hover': {
    color: vars.color.textPrimary,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});

export const title = style({
  fontSize: '24px',
  fontWeight: 500,
  letterSpacing: '-0.025em',
  color: vars.color.textPrimary,
});

export const subtitle = style({
  marginTop: '6px',
  fontSize: '14.5px',
  lineHeight: 1.6,
  color: vars.color.textSecondary,
});

export const block = style({
  marginTop: '20px',
  paddingTop: '18px',
  borderTop: `1px solid ${vars.color.border}`,
});

export const blockLabel = style({
  fontSize: '11.5px',
  textTransform: 'uppercase',
  letterSpacing: '0.09em',
  color: vars.color.textMuted,
  marginBottom: '10px',
});

export const list = style({
  paddingLeft: '18px',
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  fontSize: '14px',
  color: vars.color.textSecondary,
});

export const actionRow = style({
  marginTop: '24px',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
});

export const tabRow = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '8px',
});

export const notice = style({
  padding: '12px 14px',
  borderRadius: vars.radius.sm,
  backgroundColor: 'rgba(255, 255, 255, 0.035)',
  border: `1px solid ${vars.color.border}`,
  fontSize: '13px',
  lineHeight: 1.55,
  color: vars.color.textSecondary,
});
