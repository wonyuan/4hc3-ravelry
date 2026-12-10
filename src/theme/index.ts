import { createTheme, type CSSVariablesResolver, type MantineColorsTuple } from '@mantine/core';

import { errorColor } from '@/theme/colors';

const clay: MantineColorsTuple = [
  '#fcf3ee',
  '#f3e3da',
  '#e7c5b3',
  '#dba58a',
  '#d08a67',
  '#c97951',
  '#c67045',
  '#af5f36',
  '#9c542f',
  '#884625',
];

export const theme = createTheme({
  primaryColor: 'clay',
  // Shade 8 (#9c542f) gives white text 5.6:1 contrast (WCAG AA).
  primaryShade: 8,
  colors: { clay },
  fontFamily: 'Satoshi, system-ui, sans-serif',
  headings: { fontFamily: 'Satoshi, system-ui, sans-serif', fontWeight: '700' },
  defaultRadius: 'md',
});

/** App-wide colour fixes for WCAG AA text contrast on white. */
export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    // Mantine's default red.6 error is 3.3:1; this is the Okabe-Ito vermillion hue at 6.5:1.
    '--mantine-color-error': errorColor,
    // Mantine's default dimmed gray.6 is 3.3:1; gray.7 is 8.2:1.
    '--mantine-color-dimmed': 'var(--mantine-color-gray-7)',
  },
  dark: {},
});
