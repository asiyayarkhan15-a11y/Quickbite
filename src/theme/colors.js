// Centralised theme for QuickBite — a warm, modern "premium street food" look.
export const COLORS = {
  primary: '#FF5A1F',       // vivid appetite orange
  primaryDark: '#E2440E',
  primaryTint: '#FFE8DF',   // soft orange wash for chips / backgrounds

  secondary: '#1FB7A3',     // fresh teal
  secondaryTint: '#DFF5F2',

  accent: '#FFC233',        // golden yellow — ratings / highlights
  accentTint: '#FFF3D6',

  ink: '#1A1410',           // near-black warm charcoal (headlines)
  background: '#FCF6F0',    // warm paper
  surface: '#FFFFFF',
  card: '#FFFFFF',
  cardAlt: '#FFF1E9',       // tinted card variant

  text: '#241D17',
  textLight: '#7C726A',
  textMuted: '#ADA49B',

  border: '#EFE3D8',
  divider: '#F3EAE0',

  success: '#27AE60',
  successTint: '#E2F6EA',
  danger: '#E5484D',
  dangerTint: '#FCE9EA',
  warning: '#F2994A',

  white: '#FFFFFF',
  black: '#000000',
  shadow: '#3A2A1E',
  overlay: 'rgba(26,20,16,0.55)',
};

export const SIZES = {
  base: 8,
  radius: 18,
  radiusSm: 12,
  radiusLg: 28,
  radiusXl: 36,
  padding: 18,

  h1: 30,
  h2: 23,
  h3: 18,
  body: 15,
  small: 13,
  tiny: 11,
};

export const FONTS = {
  black: { fontWeight: '800' },
  bold: { fontWeight: '700' },
  semibold: { fontWeight: '600' },
  medium: { fontWeight: '500' },
  regular: { fontWeight: '400' },
};

export const SHADOW = {
  card: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  soft: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  glow: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
};
