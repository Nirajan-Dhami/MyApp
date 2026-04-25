import { Platform } from 'react-native';

export const Colors = {
  bg: {
    primary: '#0A0A0F',
    card: '#12121A',
    elevated: '#1A1A2E',
  },
  accent: {
    cyan: '#00F5FF',
    violet: '#7B2FBE',
    neon: '#C77DFF',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#9CA3AF',
  },
  border: {
    subtle: 'rgba(0,245,255,0.15)',
  },
  danger: '#FF4D6D',
};

export const FontFamily = Platform.select({
  ios: 'System',
  android: 'Roboto',
  default: 'System',
});

export const FontSizes = {
  title: 24,
  heading: 18,
  body: 14,
  caption: 12,
};

export const FontWeights = {
  bold: '700' as const,
  semibold: '600' as const,
  regular: '400' as const,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Radius = {
  card: 16,
  button: 12,
  chip: 20,
};
