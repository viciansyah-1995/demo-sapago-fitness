import { Platform } from 'react-native';

export const colors = {
  appBg: '#F5F7F4',
  card: '#FFFFFF',
  text: '#101828',
  muted: '#667085',
  softText: '#98A2B3',
  green: '#159447',
  greenDark: '#0F7A39',
  greenSoft: '#EAF7EC',
  greenTint: '#F2FAF3',
  separator: '#EEF1F3',
  danger: '#D92D20',
  warning: '#F59E0B',
  white: '#FFFFFF',
};

export const fonts = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semibold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
  extrabold: 'Poppins_800ExtraBold',
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
};

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
};

export const shadow = {
  soft: {
    boxShadow: '0 10px 30px rgba(16, 24, 40, 0.07)',
  },
  subtle: {
    boxShadow: '0 4px 16px rgba(16, 24, 40, 0.06)',
  },
};

export const hitSlop = { top: 12, bottom: 12, left: 12, right: 12 };

export const isIOS = Platform.OS === 'ios';

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

export const Fonts = Platform.select({
  ios: {
    sans: fonts.regular,
    serif: 'ui-serif',
    rounded: fonts.semibold,
    mono: 'ui-monospace',
  },
  default: {
    sans: fonts.regular,
    serif: 'serif',
    rounded: fonts.semibold,
    mono: 'monospace',
  },
  web: {
    sans: fonts.regular,
    serif: 'serif',
    rounded: fonts.semibold,
    mono: 'monospace',
  },
});

export const Colors = {
  light: {
    text: colors.text,
    background: colors.appBg,
    backgroundElement: colors.card,
    backgroundSelected: colors.greenSoft,
    textSecondary: colors.muted,
  },
  dark: {
    text: colors.white,
    background: '#101513',
    backgroundElement: '#17201B',
    backgroundSelected: '#203D2A',
    textSecondary: '#B8C2BC',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;
