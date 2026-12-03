import { style } from '@vanilla-extract/css';
import { vars } from '../styles/tokens.css';

export const heroSection = style({
  position: 'relative',
  paddingTop: '148px',
  paddingBottom: '72px',
  overflow: 'hidden',
  '@media': {
    'screen and (max-width: 768px)': {
      paddingTop: '116px',
      paddingBottom: '48px',
    },
  },
});

export const ambientGlow = style({
  position: 'absolute',
  top: '-140px',
  left: '50%',
  transform: 'translateX(-50%)',
  width: 'min(900px, 100vw)',
  height: '420px',
  background:
    'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.015) 45%, transparent 72%)',
  pointerEvents: 'none',
  zIndex: 0,
});

export const heroContent = style({
  position: 'relative',
  zIndex: 1,
  maxWidth: '820px',
});

export const statusPill = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
  padding: '6px 14px',
  borderRadius: vars.radius.pill,
  backgroundColor: 'rgba(255, 255, 255, 0.04)',
  border: `1px solid ${vars.color.border}`,
  fontSize: '12.5px',
  color: vars.color.textSecondary,
  marginBottom: '28px',
});

export const statusDot = style({
  width: '7px',
  height: '7px',
  borderRadius: '9999px',
  backgroundColor: vars.color.statusDone,
});

export const headline = style({
  fontSize: 'clamp(38px, 6.2vw, 68px)',
  fontWeight: 500,
  letterSpacing: '-0.04em',
  lineHeight: 1.04,
  color: vars.color.textPrimary,
});

export const headlineMuted = style({
  color: vars.color.textMuted,
});

export const bio = style({
  marginTop: '24px',
  maxWidth: '640px',
  fontSize: '17px',
  lineHeight: 1.65,
  color: vars.color.textSecondary,
  '@media': {
    'screen and (max-width: 640px)': {
      fontSize: '15.5px',
    },
  },
});

export const actions = style({
  marginTop: '34px',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px',
  alignItems: 'center',
});

export const metaGrid = style({
  marginTop: '56px',
  paddingTop: '28px',
  borderTop: `1px solid ${vars.color.border}`,
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: '20px',
  '@media': {
    'screen and (max-width: 820px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
  },
});

export const metaLabel = style({
  fontSize: '11.5px',
  textTransform: 'uppercase',
  letterSpacing: '0.09em',
  color: vars.color.textMuted,
  marginBottom: '6px',
});

export const metaValue = style({
  fontSize: '14px',
  fontWeight: 500,
  color: vars.color.textPrimary,
});

export const metaSub = style({
  fontSize: '12.5px',
  color: vars.color.textSecondary,
  marginTop: '2px',
});
