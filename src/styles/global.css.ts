import { globalStyle } from '@vanilla-extract/css';
import { vars } from './tokens.css';

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
  margin: 0,
  padding: 0,
});

globalStyle('html', {
  backgroundColor: vars.color.bg,
  color: vars.color.textPrimary,
  fontFamily: vars.font.sans,
  fontSize: '16px',
  lineHeight: 1.6,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  textRendering: 'optimizeLegibility',
  colorScheme: 'dark',
});

globalStyle('body', {
  minHeight: '100vh',
  backgroundColor: vars.color.bg,
  color: vars.color.textPrimary,
  overflowX: 'hidden',
});

globalStyle('a', {
  color: 'inherit',
  textDecoration: 'none',
});

globalStyle('button, input, textarea, select', {
  fontFamily: 'inherit',
  color: 'inherit',
});

globalStyle('button', {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
});

globalStyle(':focus-visible', {
  outline: `2px solid ${vars.color.textPrimary}`,
  outlineOffset: '3px',
  borderRadius: '6px',
});

globalStyle('::selection', {
  backgroundColor: 'rgba(245, 245, 247, 0.18)',
  color: vars.color.textPrimary,
});

globalStyle('::-webkit-scrollbar', {
  width: '8px',
  height: '8px',
});

globalStyle('::-webkit-scrollbar-track', {
  background: vars.color.bg,
});

globalStyle('::-webkit-scrollbar-thumb', {
  background: 'rgba(255, 255, 255, 0.12)',
  borderRadius: '9999px',
});

globalStyle('::-webkit-scrollbar-thumb:hover', {
  background: 'rgba(255, 255, 255, 0.22)',
});

globalStyle('pre.shiki', {
  margin: 0,
  padding: '18px 20px',
  borderRadius: vars.radius.md,
  fontSize: '13px',
  lineHeight: 1.65,
  fontFamily: vars.font.mono,
  overflowX: 'auto',
  backgroundColor: '#0A0B0E !important',
  border: `1px solid ${vars.color.border}`,
});

globalStyle('pre.shiki code', {
  fontFamily: vars.font.mono,
});

globalStyle('html', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      scrollBehavior: 'auto',
    },
  },
});
