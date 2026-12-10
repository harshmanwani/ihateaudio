import type { Widen } from '../i18n/ui/en';

/** The FLAC converter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'flac',
  action: 'Convert to FLAC',
  panelHint:
    'FLAC size depends on the material. Sparse or quiet recordings compress much further than dense ones, so treat the estimate as approximate.',
  title: 'Lossless output',
  titleHint: 'No bitrate to choose, nothing is discarded.',
  noteTitle: 'The FLAC encoder loads once',
  noteText:
    'No browser can write FLAC on its own, so the first conversion of your session downloads an encoder of about 31 MB from this site. Your file stays in the tab throughout. Later conversions reuse the encoder and start straight away.',
  warnTitle: 'Only worth doing from a lossless source',
  warnText:
    'If the file you dropped in is an MP3, M4A, OGG or Opus, the audio has already been through a lossy encoder and the damage is permanent. FLAC will preserve it perfectly and hand you a much larger file for no gain. Convert from WAV, AIFF or a CD rip.',
} as const;

export type Ui = Widen<typeof en>;
