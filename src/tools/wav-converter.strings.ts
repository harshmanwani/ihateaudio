import type { Widen } from '../i18n/ui/en';

/** The WAV converter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'wav',
  action: 'Convert to WAV',
  title: 'WAV settings',
  titleHint: 'Uncompressed PCM. No encoder, no waiting.',
  bitDepth: 'Bit depth',
  depth16: '16-bit',
  depth24: '24-bit',
  depth32: '32-bit float',
  dynamicRange: 'Dynamic range',
  note16:
    '16-bit integer. About 96 dB of range, and what CD audio uses. The safe default for anything you are handing to other software.',
  note24:
    '24-bit integer. About 144 dB of range. The studio hand-off standard, and worth choosing when the file has more processing ahead of it.',
  note32:
    "32-bit IEEE float. Stores exactly what the browser's audio engine holds, including anything above full scale, but some hardware and older software will not open it.",
} as const;

export type Ui = Widen<typeof en>;
