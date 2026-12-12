/**
 * Okabe-Ito colour-blind-safe palette (Okabe & Ito, 2008). Its hues stay
 * distinguishable with protanopia, deuteranopia and tritanopia.
 */
export const okabeIto = {
  orange: '#E69F00',
  skyBlue: '#56B4E9',
  bluishGreen: '#009E73',
  yellow: '#F0E442',
  blue: '#0072B2',
  vermillion: '#D55E00',
  reddishPurple: '#CC79A7',
  black: '#000000',
} as const;

type StepColors = { fill: string; border: string; icon: string };

/**
 * Submission status colours. Contrast against a white page:
 * every fill or border is at least 3:1 (WCAG 1.4.11) and every icon at least 3:1 on its fill.
 */
export const statusColors: Record<'submitted' | 'review' | 'accepted' | 'rejected', StepColors> = {
  // Sky blue is too light on white (2.3:1), so it gets a darker sky-blue border (3.8:1) and a black icon (9.1:1).
  submitted: { fill: okabeIto.skyBlue, border: '#2E8BC0', icon: okabeIto.black },
  // Yellow is very light on white (1.3:1), so it gets a dark olive border (4.1:1) and a black icon (15.9:1).
  review: { fill: okabeIto.yellow, border: '#8A8000', icon: okabeIto.black },
  // 3.4:1 fill, white icon 3.4:1
  accepted: { fill: okabeIto.bluishGreen, border: okabeIto.bluishGreen, icon: '#FFFFFF' },
  // 3.9:1 fill, white icon 3.9:1
  rejected: { fill: okabeIto.vermillion, border: okabeIto.vermillion, icon: '#FFFFFF' },
};

/** Darker vermillion for error text: 6.5:1 on white (WCAG 1.4.3). */
export const errorColor = '#A33E00';

export const infoColor = okabeIto.blue;
