import type { Widen } from '../i18n/ui/en';

/** The audio converter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'converted',
  action: 'Convert and download',
  panelHint:
    'Change the format in the bar below and this updates. WAV and MP3 need no download; every other format loads a converter once.',
  output: 'Output',
  outputHint: 'Choose the format and bitrate in the bar below.',
  tierTitle: '{label} needs the converter',
  tierText:
    'No browser can encode this format on its own, so the first export of your session downloads a converter of about 31 MB from this site. It is reused for every conversion afterwards, and nothing is uploaded either way. Pick MP3 or WAV instead if you would rather avoid the download.',
  instantTitle: '{label} encodes immediately',
  instantWav:
    'WAV is written directly from the decoded samples, so the file appears as fast as your disk can accept it. There is nothing to download and nothing to wait for.',
  instantMp3:
    'The MP3 encoder is about 110 KB and loads on demand, so encoding starts within a moment of the click. There is no large converter download on this path.',
} as const;

export type Ui = Widen<typeof en>;
