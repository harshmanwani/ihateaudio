import type { Widen } from '../i18n/ui/en';

/** The fader's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'faded',
  action: 'Download faded audio',
  fade: 'Fade',
  fadeHint: 'The faded version plays below the controls; the original stays above.',
  fadeIn: 'Fade in',
  fadeInNum: 'Fade in length in seconds',
  fadeOut: 'Fade out',
  fadeOutNum: 'Fade out length in seconds',
  curve: 'Curve',
  linear: 'Linear, straight line',
  scurve: 'S-curve, flat at both ends',
  exponential: 'Exponential, leaves a tail',
  logarithmic: 'Logarithmic, moves early',
  /** Drawn on the envelope plot at full gain and at silence. */
  full: 'full',
  silent: 'silent',
} as const;

export type Ui = Widen<typeof en>;
