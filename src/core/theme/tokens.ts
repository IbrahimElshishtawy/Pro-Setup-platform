/**
 * PRO-SETUP Global Design System Tokens
 * Deep navy editorial surfaces, electric blue & cyan accents, accessible contrast.
 */
export const DESIGN_TOKENS = {
  colors: {
    bgCanvas: '#020617',
    bgSurface: '#070F20',
    bgElevated: '#0C1730',
    borderSubtle: 'rgba(255, 255, 255, 0.08)',
    borderAccent: 'rgba(56, 189, 248, 0.35)',
    electricBlue: '#0066FF',
    cyanHighlight: '#00D2FF',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
  },
  typography: {
    display: 'font-display font-black tracking-tight',
    heading: 'font-display font-bold tracking-tight',
    body: 'font-sans leading-relaxed',
    mono: 'font-mono tracking-wide',
  },
  spacing: {
    sectionY: 'py-20 lg:py-28',
    container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  },
  radius: {
    card: 'rounded-2xl',
    panel: 'rounded-3xl',
    pill: 'rounded-full',
  },
  motion: {
    fast: 'duration-200 ease-out',
    base: 'duration-300 ease-out',
    slow: 'duration-500 ease-out',
  },
} as const;
