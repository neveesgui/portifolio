import { style } from '@vanilla-extract/css';
import { vars } from '../styles/tokens.css';

export const header = style({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 40,
  backgroundColor: vars.color.glass,
  backdropFilter: vars.blur.glass,
  WebkitBackdropFilter: vars.blur.glass,
  borderBottom: `1px solid ${vars.color.border}`,
});

export const progressTrack = style({
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '1px',
  backgroundColor: 'transparent',
  overflow: 'hidden',
});

export const progressBar = style({
  height: '100%',
  backgroundColor: 'rgba(245, 245, 247, 0.55)',
  transformOrigin: '0% 50%',
});

export const navInner = style({
  maxWidth: vars.maxWidth.content,
  margin: '0 auto',
  padding: '12px 24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  '@media': {
    'screen and (max-width: 640px)': {
      padding: '10px 16px',
    },
  },
});

export const brand = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
  fontSize: '14px',
  fontWeight: 500,
  letterSpacing: '-0.01em',
  color: vars.color.textPrimary,
  whiteSpace: 'nowrap',
});

export const brandDot = style({
  width: '8px',
  height: '8px',
  borderRadius: '9999px',
  backgroundColor: vars.color.statusDone,
  boxShadow: '0 0 10px rgba(167, 243, 208, 0.55)',
});

export const links = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  '@media': {
    'screen and (max-width: 900px)': {
      display: 'none',
    },
  },
});

export const navLink = style({
  padding: '6px 12px',
  borderRadius: vars.radius.pill,
  fontSize: '13px',
  color: vars.color.textSecondary,
  transition: 'color 160ms ease, background-color 160ms ease',
  ':hover': {
    color: vars.color.textPrimary,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
});

export const rightGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
});

export const searchWrap = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  '@media': {
    'screen and (max-width: 640px)': {
      display: 'none',
    },
  },
});

export const searchIcon = style({
  position: 'absolute',
  left: '11px',
  color: vars.color.textMuted,
  pointerEvents: 'none',
});

export const searchInput = style({
  width: '185px',
  padding: '7px 12px 7px 32px',
  borderRadius: vars.radius.pill,
  backgroundColor: 'rgba(255, 255, 255, 0.04)',
  border: `1px solid ${vars.color.border}`,
  color: vars.color.textPrimary,
  fontSize: '12.5px',
  transition: 'width 200ms ease, border-color 180ms ease, background-color 180ms ease',
  ':focus': {
    width: '230px',
    borderColor: vars.color.borderHover,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    outline: 'none',
  },
  '::placeholder': {
    color: vars.color.textMuted,
  },
});

export const curatorBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '7px',
  padding: '7px 13px',
  borderRadius: vars.radius.pill,
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  border: `1px solid ${vars.color.border}`,
  color: vars.color.textPrimary,
  fontSize: '12.5px',
  fontWeight: 500,
  transition: 'background-color 160ms ease, border-color 160ms ease',
  ':hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: vars.color.borderHover,
  },
});
