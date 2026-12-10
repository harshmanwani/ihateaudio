import type { Widen } from '../i18n/ui/en';

/** The M4A converter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'm4a',
  action: 'Convert to M4A',
  panelHint:
    'AAC holds up better than MP3 at the same bitrate, so 128 kbps here is roughly equivalent to 160–192 kbps of MP3.',
  title: 'AAC output',
  titleHint: 'Set the bitrate in the export bar below.',
  noteTitle: 'One download, then it is fast',
  noteText:
    'Browsers can decode AAC but none of them can encode it, so the first M4A you make loads a converter of about 31 MB from this site. Your audio still never leaves the tab. Afterwards the converter stays in memory and further exports start immediately.',
  ruleOfThumb:
    'As a rule of thumb, AAC at one step below your usual MP3 bitrate sounds about the same: 128 kbps here is comparable to a 192 kbps MP3, and 256 kbps matches what Apple Music streams.',
} as const;

export type Ui = Widen<typeof en>;
