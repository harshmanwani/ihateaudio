import type { Widen } from '../i18n/ui/en';

/** The slowed and reverb maker's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'slowed-reverb',
  intensity: 'Intensity',
  intensityHint: 'One control for both the slowdown and the reverb.',
  howSlowed: 'How slowed',
  intensityNum: 'Intensity from 0 to 100',
  presets: 'Presets',
  presetSubtle: 'Subtle, 0.92x with light reverb',
  presetClassic: 'Classic slowed, 0.85x with medium reverb',
  presetDeep: 'Deep slowed, 0.80x with heavy reverb',
  levelBarely: 'Barely there',
  levelSubtle: 'Subtle',
  levelClassic: 'Classic',
  levelDeep: 'Deep',
  levelVeryDeep: 'Very deep',
  newLength: 'New length',
  dropHint: 'The pitch comes down with the speed.',
  dropNone: 'No slowdown. The pitch stays where it is.',
  dropAmount: 'Pitch drops about {n} semitones. Was {time}.',
  runLabel: 'Preview',
  runBusy: 'Rendering',
  runHint:
    'Slowing and reverberating a whole track is heavy, so it runs when you ask. Downloading works either way.',
  runDone: 'Rendered. The slowed version has its own player below; the original stays above.',
  previewLabel: 'Slowed + reverb',
  advancedShow: 'Advanced controls',
  advancedHide: 'Hide advanced controls',
  advanced: 'Advanced',
  advancedHint: 'Moving Intensity rewrites these three. Editing one here overrides it.',
  speed: 'Speed',
  speedNum: 'Playback speed multiplier',
  reverbMix: 'Reverb mix',
  reverbMixNum: 'Reverb mix percentage',
  tailLength: 'Tail length',
  tailLengthNum: 'Reverb tail length in seconds',
} as const;

export type Ui = Widen<typeof en>;
