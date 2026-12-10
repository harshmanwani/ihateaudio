import type { Widen } from '../i18n/ui/en';

/** The equalizer's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'eq',
  curve: 'Curve',
  curveHint: 'Presets are a starting point. Move any band and the curve becomes custom.',
  preset: 'Preset',
  presetFlat: 'Flat, no change',
  presetVoice: 'Voice / podcast, clarity for speech',
  presetMusic: 'Music, gentle smile curve',
  presetBass: 'Bass boost, weight at the bottom',
  presetTreble: 'Treble boost, detail and air',
  presetPodcast: 'Podcast, rumble cut, mid forward',
  presetRadio: 'Radio, band-limited broadcast tone',
  presetCustom: 'Custom',
  /** {band} is a frequency such as "60 Hz" or "2.4 kHz". */
  bandGain: '{band} gain in decibels',
  headroomFlat: 'Flat. The export will be identical to the source apart from the format change.',
  headroomCuts:
    'Cuts only, so there is no risk of clipping and the file will come out a little quieter.',
  headroomBoost:
    'Largest boost is {gain} at {band}. If the source was already close to full scale, keep the switch below on so the boost cannot clip.',
  level: 'Level',
  fit: 'Pull peaks back to −1 dBFS if a boost would clip',
  previewLabel: 'Equalised',
} as const;

export type Ui = Widen<typeof en>;
