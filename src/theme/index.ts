import { createTheme, type MantineColorsTuple } from '@mantine/core';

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
  primaryShade: 6,
  colors: { clay },
  fontFamily: 'Satoshi, system-ui, sans-serif',
  headings: { fontFamily: 'Satoshi, system-ui, sans-serif', fontWeight: '700' },
  defaultRadius: 'md',
});
