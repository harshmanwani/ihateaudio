import type { Widen } from '../i18n/ui/en';

/** The splitter's own labels. A translation must give every key. */
export const en = {
  /** Added to each part's file name. Lowercase ASCII and hyphens only. */
  suffix: 'part',
  action: 'Split file',
  howTo: 'How to split',
  howToHint: 'Every piece is copied from the original samples, not re-timed.',
  method: 'Split method',
  equal: 'Equal parts',
  length: 'Fixed length',
  silence: 'At every silence',
  parts: 'Number of parts',
  partLength: 'Length of each part',
  partLengthNum: 'Length of each part in seconds',
  threshold: 'Counts as silence below',
  thresholdNum: 'Silence threshold in decibels relative to full scale',
  gap: 'Gap must last at least',
  gapNum: 'Minimum gap length in seconds',
  planEmpty: 'Nothing to split with these settings.',
  /** {size} is a formatted duration. */
  sizeEach: '{size} each',
  /** {min} and {max} are formatted durations. */
  sizeRange: '{min} to {max} each',
  partsOne: '{n} part',
  partsOther: '{n} parts',
  /** {parts} is partsOne or partsOther; {sizes} is sizeEach or sizeRange. */
  plan: '{parts}, {sizes}. Drag a cut point to move it, double-click the waveform to add one, or press × to remove one.',
  crowded: 'That is a lot of separate downloads. Your browser may ask permission part way through.',
} as const;

export type Ui = Widen<typeof en>;
