import type { Widen } from '../i18n/ui/en';

/** The MP3 converter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'mp3',
  action: 'Convert to MP3',
  panelHint:
    'If your source is already an MP3, matching its bitrate keeps the size similar without paying a second quality penalty.',
  title: 'Choosing a bitrate',
  titleHint: 'Sizes are per minute of stereo audio.',
  colBitrate: 'Bitrate',
  colPerMinute: 'Per minute',
  colUse: 'What it is for',
  /** One per row of the bitrate table, in the same order as the rates. */
  bitrateUses: [
    'Speech only. Music sounds hollow and swirly.',
    'Voice memos, lectures, audiobooks.',
    'The old CD-ripping default. Audible on cymbals.',
    'Comfortable for casual music listening.',
    'The sensible default for music. Hard to fault.',
    'Effectively transparent on most material.',
    'The MP3 ceiling. Use when storage is irrelevant.',
  ],
  cbrNote:
    'MP3 is constant bitrate here, so the size is fixed by the bitrate and the duration alone. A quiet acoustic track and a dense mix at 192 kbps come out identical in size.',
} as const;

export type Ui = Widen<typeof en>;
