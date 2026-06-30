export const Colors = {
  // Dark Base Space Theme
  background: '#0B0F19',
  surface: '#10131A',
  
  // Surface Containers (Glassmorphic layers)
  surfaceContainerLowest: '#0B0E15',
  surfaceContainerLow: '#191B23',
  surfaceContainer: '#1D2027',
  surfaceContainerHigh: '#272A31',
  surfaceContainerHighest: '#32353C',
  
  // On-surfaces
  onBackground: '#E1E2EC',
  onSurface: '#E1E2EC',
  onSurfaceVariant: '#C2C6D6',
  
  // Brand & Accents
  primary: '#3B82F6', // AI Brain Accent Blue (Active/Triggers)
  primaryDim: '#ADC6FF', // Lighter primary for texts/glow
  primaryContainer: '#4D8EFF',
  onPrimary: '#002E6A',
  
  secondary: '#22C55E', // Success Green (Healthy states)
  secondaryContainer: '#00B954',
  onSecondary: '#003915',
  
  tertiary: '#F59E0B', // Warning Orange
  tertiaryContainer: '#CA8100',
  onTertiary: '#472A00',
  
  error: '#FFB4AB', // Danger Red
  errorContainer: '#93000A',
  onError: '#690005',
  
  // Borders/Outlines
  outline: '#8C909F',
  outlineVariant: '#424754',
  borderGlass: 'rgba(255, 255, 255, 0.1)',
  
  // Semi-transparent fills
  glassCardFill: 'rgba(22, 27, 34, 0.8)',
  radialGlow: 'rgba(173, 198, 255, 0.08)',
};

export const Spacing = {
  xs: 4,
  base: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  marginMobile: 20,
  marginDesktop: 40,
};

export const Typography = {
  fontFamily: 'Inter',
  
  displayLg: {
    fontSize: 40,
    fontWeight: '700',
    lineHeight: 48,
    letterSpacing: -0.8, // -0.02em
  },
  headlineLg: {
    fontSize: 32,
    fontWeight: '600',
    lineHeight: 40,
    letterSpacing: -0.32, // -0.01em
  },
  headlineLgMobile: {
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 36,
  },
  titleLg: {
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 28,
  },
  bodyLg: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  bodyMd: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  labelLg: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
    letterSpacing: 0.6, // 0.05em
  },
  labelMd: {
    fontSize: 11,
    fontWeight: '500',
    lineHeight: 16,
  },
};
