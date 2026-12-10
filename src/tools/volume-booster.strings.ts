import type { Widen } from '../i18n/ui/en';

/** The volume booster's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'louder',
  title: 'Volume',
  titleHint: 'Preview plays the boosted audio, not the original.',
  method: 'Method',
  modeBoost: 'Boost by amount',
  modeNormalize: 'Normalize to peak',
  boost: 'Boost',
  boostAria: 'Boost in decibels',
  boostHint:
    'Negative values turn the file down. +6 dB doubles the waveform; +20 dB multiplies it by ten.',
  targetPeak: 'Target peak',
  targetAria: 'Target peak in dBFS',
  targetHint:
    'The loudest sample in the file is moved to exactly this level. −1 dBFS leaves a little room for the encoder.',
  thisFile: 'This file',
  measuring: 'Measuring the peak level…',
  clipTitle: 'This boost will clip',
  /** Canvas labels on the headroom meter. */
  meterNow: 'Now',
  meterAfter: 'After',
  silence: 'silence',
  /** {level} carries its unit; {headroom} is a number of dB. */
  readout:
    'The loudest sample sits at {level}, leaving {headroom} dB of headroom before anything clips.',
  noSignal: 'This file contains no signal at all, so there is nothing to boost.',
  clipDetail:
    '{gain} puts the loudest peak at {level}, which is {over} dB above the ceiling. Anything past 0 dBFS is squared off rather than stored, so those moments will crackle. Lower the boost to {safe} or less, or switch to normalizing.',
} as const;

export type Ui = Widen<typeof en>;
