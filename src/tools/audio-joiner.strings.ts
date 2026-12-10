import type { Widen } from '../i18n/ui/en';

/** The joiner's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'merged',
  action: 'Download merged file',
  dropTitle: 'Drop the files you want to merge',
  dropHint: 'choose them all at once, you can reorder them after',
  order: 'Order',
  orderHint: 'Drag a row, or use the arrows.',
  listLabel: 'Files to merge, in play order',
  previewNote: 'The player above previews the first file only. The merged result is built when you download.',
  gap: 'Gap between tracks',
  gapNumLabel: 'Gap between tracks in seconds',
  /** {n} files, {silence} a formatted duration. */
  runSilence: '{n} files plus {silence} of silence',
  runNoGaps: '{n} files, no gaps',
  /** Fallback name for a file with no name; {n} is its position. */
  track: 'Track {n}',
  trackGeneric: 'track',
  oneFile: 'One file, add more to merge them.',
  /** {n} files, {total} a formatted duration. */
  total: '{n} files · {total} total',
  moveUp: 'Move {name} up',
  moveDown: 'Move {name} down',
} as const;

export type Ui = Widen<typeof en>;
