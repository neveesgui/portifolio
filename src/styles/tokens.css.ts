import { createGlobalTheme } from '@vanilla-extract/css';

export const vars = createGlobalTheme(':root', {
  color: {
    bg: '#050507',
    bgElevated: '#0B0C10',
    surface: '#0E1014',
    surfaceHover: '#161920',
    surfaceActive: '#1C2029',
    glass: 'rgba(14, 16, 20, 0.72)',
    glassStrong: 'rgba(11, 12, 16, 0.88)',
    border: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'rgba(255, 255, 255, 0.16)',
    borderStrong: 'rgba(255, 255, 255, 0.24)',
    textPrimary: '#F5F5F7',
    textSecondary: '#A1A1AA',
    textMuted: '#71717A',
    accent: '#E4E4E7',
    accentSoft: 'rgba(245, 245, 247, 0.08)',
    statusDone: '#A7F3D0',
    statusDoneBg: 'rgba(167, 243, 208, 0.09)',
    statusProgress: '#FDE68A',
    statusProgressBg: 'rgba(253, 230, 138, 0.09)',
    statusAcademic: '#BFDBFE',
    statusAcademicBg: 'rgba(191, 219, 254, 0.09)',
    statusSnippet: '#DDD6FE',
    statusSnippetBg: 'rgba(221, 214, 254, 0.09)',
  },
  font: {
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  radius: {
    sm: '10px',
    md: '16px',
    lg: '22px',
    xl: '28px',
    pill: '9999px',
  },
  space: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '36px',
    xxl: '56px',
    section: '112px',
  },
  shadow: {
    card: '0 1px 0 rgba(255, 255, 255, 0.04) inset, 0 18px 40px rgba(0, 0, 0, 0.45)',
    modal: '0 1px 0 rgba(255, 255, 255, 0.06) inset, 0 32px 80px rgba(0, 0, 0, 0.72)',
  },
  blur: {
    glass: 'blur(20px) saturate(160%)',
  },
  maxWidth: {
    content: '1180px',
  },
});
