import type { Widen } from '../i18n/ui/en';

/** The waveform image maker's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'waveform',
  presetBanner: '1600 × 400, banner',
  presetSquare: '1080 × 1080, square post',
  presetVideo: '1920 × 1080, video frame',
  presetLink: '1200 × 630, link preview',
  presetStrip: '800 × 200, small strip',
  presetCustom: 'Custom size',
  title: 'Image',
  hint: 'The preview is the file you download, pixel for pixel.',
  sizePreset: 'Size preset',
  width: 'Width (px)',
  height: 'Height (px)',
  style: 'Style',
  bars: 'Bars',
  filled: 'Filled',
  line: 'Line',
  waveColour: 'Waveform colour',
  backgroundColour: 'Background colour',
  background: 'Background',
  transparent: 'Transparent',
  transparentHint:
    'Previewed against this page, so a pale waveform will look faint here and still composite correctly over dark video.',
  downloadPng: 'Download PNG',
  previewAria: 'Waveform image preview',
} as const;

export type Ui = Widen<typeof en>;
