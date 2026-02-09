export const COLORS = {
  primary: '#4FACFE',
  secondary: '#FFB347',
  background: '#FFF9F0',
  text: '#2D3748',
  textLight: '#718096',
  white: '#FFFFFF',
  cardShadow: '#E2E8F0',
  success: '#48BB78',
  error: '#F56565',
  
  joy: '#FFD166',
  bard: '#EF476F',
  science: '#06D6A0',
  seeker: '#118AB2',
};

export const SPACING = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const FONTS = {
  sizes: {
    small: 14,
    body: 18,
    subtitle: 24,
    title: 32,
    hero: 40,
  },
  weights: {
    regular: '400',
    medium: '500',
    bold: '700',
    heavy: '900',
  },
};

export const SHADOWS = {
  soft: {
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  medium: {
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
};
