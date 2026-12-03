// The 4 Paws themes. Users pick one in the app (palette button in the header).
export const THEMES = {
  nebo: {
    dark: false,
    c: { bg: '#F4F8FD', bg2: '#FFFFFF', card: '#FFFFFF', line: '#E3EAF4', txt: '#0F2440', mut: '#5B6B82', g1: '#1E5AA8', g1b: '#3F89D0', g2: '#F97316', ok: '#16A34A', soft: 'rgba(15,36,64,0.06)' },
    f: { h: 'VarelaRound_400Regular', r: 'NunitoSans_400Regular', b: 'NunitoSans_700Bold', x: 'NunitoSans_800ExtraBold' },
  },
  ponoc: {
    dark: true,
    c: { bg: '#0B1426', bg2: '#0F1A30', card: '#132240', line: '#22365A', txt: '#EAF1FB', mut: '#8FA3BF', g1: '#3F89D0', g1b: '#6AA8E8', g2: '#E9B84A', ok: '#3DDC97', soft: 'rgba(255,255,255,0.07)' },
    f: { h: 'PlusJakartaSans_800ExtraBold', r: 'PlusJakartaSans_400Regular', b: 'PlusJakartaSans_600SemiBold', x: 'PlusJakartaSans_800ExtraBold' },
  },
  livada: {
    dark: false,
    c: { bg: '#F7F5EE', bg2: '#FFFFFF', card: '#FFFFFF', line: '#E4E2D6', txt: '#1E2B22', mut: '#66705F', g1: '#2F7D5B', g1b: '#4FA37A', g2: '#1E5AA8', ok: '#16A34A', soft: 'rgba(30,43,34,0.06)' },
    f: { h: 'Fredoka_600SemiBold', r: 'Nunito_400Regular', b: 'Nunito_700Bold', x: 'Nunito_800ExtraBold' },
  },
  cisto: {
    dark: false,
    c: { bg: '#FFFFFF', bg2: '#F6F7F9', card: '#F6F7F9', line: '#E5E7EB', txt: '#0F172A', mut: '#64748B', g1: '#1E5AA8', g1b: '#3F89D0', g2: '#E11D48', ok: '#16A34A', soft: 'rgba(15,23,42,0.05)' },
    f: { h: 'Inter_800ExtraBold', r: 'Inter_400Regular', b: 'Inter_600SemiBold', x: 'Inter_800ExtraBold' },
  },
};
export const THEME_ORDER = ['nebo', 'ponoc', 'livada', 'cisto'];
export const DEFAULT_THEME = 'nebo';

export const FONT_FILES = {
  VarelaRound_400Regular: require('@expo-google-fonts/varela-round/400Regular/VarelaRound_400Regular.ttf'),
  NunitoSans_400Regular: require('@expo-google-fonts/nunito-sans/400Regular/NunitoSans_400Regular.ttf'),
  NunitoSans_700Bold: require('@expo-google-fonts/nunito-sans/700Bold/NunitoSans_700Bold.ttf'),
  NunitoSans_800ExtraBold: require('@expo-google-fonts/nunito-sans/800ExtraBold/NunitoSans_800ExtraBold.ttf'),
  PlusJakartaSans_400Regular: require('@expo-google-fonts/plus-jakarta-sans/400Regular/PlusJakartaSans_400Regular.ttf'),
  PlusJakartaSans_600SemiBold: require('@expo-google-fonts/plus-jakarta-sans/600SemiBold/PlusJakartaSans_600SemiBold.ttf'),
  PlusJakartaSans_800ExtraBold: require('@expo-google-fonts/plus-jakarta-sans/800ExtraBold/PlusJakartaSans_800ExtraBold.ttf'),
  Fredoka_600SemiBold: require('@expo-google-fonts/fredoka/600SemiBold/Fredoka_600SemiBold.ttf'),
  Nunito_400Regular: require('@expo-google-fonts/nunito/400Regular/Nunito_400Regular.ttf'),
  Nunito_700Bold: require('@expo-google-fonts/nunito/700Bold/Nunito_700Bold.ttf'),
  Nunito_800ExtraBold: require('@expo-google-fonts/nunito/800ExtraBold/Nunito_800ExtraBold.ttf'),
  Inter_400Regular: require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
  Inter_600SemiBold: require('@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf'),
  Inter_800ExtraBold: require('@expo-google-fonts/inter/800ExtraBold/Inter_800ExtraBold.ttf'),
};
