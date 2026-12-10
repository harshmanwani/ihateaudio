import type { Widen } from '../i18n/ui/en';

/** The crossfade joiner's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'blended',
  action: 'Download blended file',
  dropTitle: 'Drop the files you want to blend',
  dropHint: 'choose them all at once, you can reorder them after',
  order: 'Order and blend',
  orderHint: 'Drag a row, or use the arrows.',
  listLabel: 'Files to blend, in play order',
  previewNote: 'The player above previews the first file only. The blended result is built when you download.',
  fade: 'Crossfade length',
  fadeNum: 'Crossfade length in seconds',
  /** Labels drawn on the join diagram. */
  endToEnd: 'Laid out end to end',
  /** {n} joins, {fade} seconds with one decimal, {shorter} a formatted duration. */
  overlap: '{n} × {fade} s of overlap, {shorter} shorter than the sum',
  dip: '−3 dB dip, straight fade',
  holds: 'level holds across the join',
  outgoing: 'outgoing',
  incoming: 'incoming',
  /** Fallback name for a file with no name; {n} is its position. */
  track: 'Track {n}',
  trackGeneric: 'track',
  oneFile: 'One file, add more to blend them.',
  /** {files} files, {length} a formatted duration, {n} the number of crossfades. */
  totalOne: '{files} files · {length} after {n} crossfade',
  totalOther: '{files} files · {length} after {n} crossfades',
  moveUp: 'Move {name} up',
  moveDown: 'Move {name} down',
} as const;

export type Ui = Widen<typeof en>;
