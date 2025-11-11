export const palette = {
  // Primary Colors - Vibrant Indigo to Purple Gradient
  primary: '#5B21B6',
  primaryDark: '#4C1D95',
  primaryLight: '#7C3AED',
  primaryBright: '#8B5CF6',
  
  // Secondary Colors - Electric Blue
  secondary: '#2563EB',
  secondaryDark: '#1E40AF',
  secondaryLight: '#3B82F6',
  secondaryBright: '#60A5FA',
  
  // Accent Colors - Vibrant Emerald & Cyan
  accent: '#06B6D4',
  accentDark: '#0891B2',
  accentLight: '#22D3EE',
  accentBright: '#67E8F9',
  
  // Success - Vibrant Green
  success: '#10B981',
  successDark: '#059669',
  successLight: '#34D399',
  
  // Warning - Amber Gold
  warning: '#F59E0B',
  warningDark: '#D97706',
  warningLight: '#FBBF24',
  
  // Danger - Vibrant Red
  danger: '#EF4444',
  dangerDark: '#DC2626',
  dangerLight: '#F87171',
  
  // Info - Sky Blue
  info: '#0EA5E9',
  infoDark: '#0284C7',
  infoLight: '#38BDF8',
  
  // Backgrounds - Soft & Modern
  background: '#FAFBFC',
  backgroundAlt: '#F4F6F8',
  backgroundElevated: '#FFFFFF',
  backgroundDark: '#E8ECF1',
  
  // Surfaces - Clean Whites with Tints
  surface: '#FFFFFF',
  surfaceElevated: '#FEFEFF',
  surfaceHover: '#F8F9FF',
  surfaceActive: '#F0F4FF',
  
  // Borders - Subtle & Refined
  border: '#E1E7ED',
  borderLight: '#F0F4F8',
  borderDark: '#CBD5E1',
  borderAccent: '#C7D2FE',
  
  // Text - High Contrast & Readable
  text: '#0F172A',
  textSecondary: '#475569',
  textTertiary: '#64748B',
  textMuted: '#94A3B8',
  textInverse: '#FFFFFF',
  
  // Gradient Definitions - Premium & Vibrant
  gradientPrimary: ['#5B21B6', '#7C3AED', '#8B5CF6'] as const,
  gradientSecondary: ['#2563EB', '#3B82F6', '#60A5FA'] as const,
  gradientAccent: ['#06B6D4', '#22D3EE', '#67E8F9'] as const,
  gradientSuccess: ['#10B981', '#34D399', '#6EE7B7'] as const,
  gradientWarning: ['#F59E0B', '#FBBF24', '#FCD34D'] as const,
  gradientDanger: ['#EF4444', '#F87171', '#FCA5A5'] as const,
  gradientSurface: ['#FFFFFF', '#F8FAFF', '#F0F4FF'] as const,
  gradientHero: ['#5B21B6', '#7C3AED', '#8B5CF6', '#A78BFA'] as const,
  gradientSunset: ['#F59E0B', '#EF4444', '#EC4899', '#8B5CF6'] as const,
  
  // Overlay Colors
  overlay: 'rgba(15, 23, 42, 0.65)',
  overlayLight: 'rgba(15, 23, 42, 0.35)',
  overlayDark: 'rgba(15, 23, 42, 0.85)',
  overlayPrimary: 'rgba(91, 33, 182, 0.15)',
};

export const typography = {
  regular: 'Inter-Regular',
  medium: 'Inter-Medium',
  semibold: 'Inter-SemiBold',
  bold: 'Inter-Bold',
  
  sizes: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 40,
    '6xl': 48,
  },
  
  lineHeights: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
  
  letterSpacing: {
    tighter: -1,
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
  },
};

export const spacing = {
  xxxs: 2,
  xxs: 4,
  xs: 6,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
  '6xl': 80,
};

export const radii = {
  none: 0,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  '4xl': 32,
  full: 9999,
};

export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  xs: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 12,
  },
  '2xl': {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.14,
    shadowRadius: 32,
    elevation: 16,
  },
  primary: {
    shadowColor: '#5B21B6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  accent: {
    shadowColor: '#06B6D4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  success: {
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
};

export const theme = {
  colors: palette,
  typography,
  spacing,
  radii,
  shadows,
};

export type AppTheme = typeof theme;
