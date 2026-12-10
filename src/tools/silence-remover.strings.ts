import type { Widen } from '../i18n/ui/en';

/** The silence remover's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'tightened',
  action: 'Download trimmed audio',
  detection: 'Detection',
  detectionHint: 'A stretch is cut only if it is quiet enough and long enough.',
  threshold: 'Counts as silence below',
  thresholdNum: 'Silence threshold in decibels relative to full scale',
  minGap: 'Minimum gap length',
  minGapNum: 'Minimum gap length in seconds',
  pad: 'Padding kept each side',
  padNum: 'Padding kept on each side of a gap, in seconds',
  /** Drawn on the level plot. {threshold} is a number of dB. */
  thresholdLine: '{threshold} dB: anything under this line is a candidate',
  /** {threshold} is a number of dB; {min} is seconds with two decimals. */
  noneFound:
    'No stretch is both quieter than {threshold} dB and longer than {min} s. Move the threshold up toward -20 dB, or shorten the minimum gap.',
  gapsOne: '{n} gap',
  gapsOther: '{n} gaps',
  /** {gaps} is gapsOne or gapsOther. */
  allKept:
    '{gaps} found, but the padding is wide enough to keep all of them. Lower the padding to start removing time.',
  /** {gaps} is gapsOne or gapsOther; {removed}, {left} and {total} are durations; {share} a percentage. */
  result:
    'Highlighted on the waveform: {gaps} found. About {removed} comes out ({share}% of the file) leaving {left} of {total}.',
} as const;

export type Ui = Widen<typeof en>;
