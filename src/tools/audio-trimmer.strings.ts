import type { Widen } from '../i18n/ui/en';

/** The trimmer's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'trimmed',
  selection: 'Selection',
  selectionHint: 'Drag the handles, or type exact times.',
  start: 'Start',
  end: 'End',
  modeLabel: 'What to do with it',
  keep: 'Keep selection',
  cut: 'Remove selection',
  extras: 'Extras',
  fade: 'Fade the edges (20 ms)',
} as const;

export type Ui = Widen<typeof en>;
