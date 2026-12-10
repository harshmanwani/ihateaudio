import type { Widen } from '../i18n/ui/en';

/** The nightcore maker's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'nightcore',
  title: 'Nightcore rate',
  titleHint: 'Speed and pitch move together, that is the effect.',
  rate: 'Rate',
  rateNum: 'Nightcore rate multiplier',
  presets: 'Presets',
  presetSubtle: 'Subtle',
  presetClassic: 'Classic',
  presetHyper: 'Hyper',
  pitchRise: 'Pitch rise',
  semitonesUp: '+{n} semitones',
  pitchHint: 'Twelve semitones would be a full octave.',
  newLength: 'New length',
  lengthEmpty: 'Load a track to see the new running time.',
  lengthWas: 'Was {time}.',
} as const;

export type Ui = Widen<typeof en>;
