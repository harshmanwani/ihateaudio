import type { Widen } from '../i18n/ui/en';

/** The reverser's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'reversed',
  action: 'Download reversed audio',
  dropHint: 'reversing is instant once it loads',
  range: 'Range',
  rangeHint: 'Drag across the waveform to reverse only part of the file.',
  scopeInitial: 'Reversing the whole file.',
  /** {duration} is the file's length, already formatted. */
  scopeWhole: 'Reversing the whole file, {duration}.',
  /** {start} and {end} are timecodes. */
  scopePart: 'Reversing {start} to {end}. The rest plays forward.',
} as const;

export type Ui = Widen<typeof en>;
