import type { Widen } from '../i18n/ui/en';

/** The pitch shifter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'pitch',
  pitch: 'Pitch',
  pitchHint: 'The running time never changes, only the pitch moves.',
  semitonesLabel: 'Semitones (half steps)',
  semitonesNum: 'Shift in semitones',
  fineTune: 'Fine tune',
  fineTuneNum: 'Fine tune in cents',
  cents: '{n} cents',
  interval: 'Interval',
  noChange: 'No change',
  intervalHint: 'Twelve semitones is one octave. One hundred cents is one semitone.',
  runLabel: 'Preview the shift',
  runBusy: 'Rendering the shift',
  runHint:
    'Pitch shifting is heavy, so it runs when you ask rather than on every drag. Downloading works either way.',
  runDone: 'Rendered. The shifted version has its own player below; the original stays above.',
  previewLabel: 'Shifted',
  mapNow: 'now',
  mapOctaveDown: 'octave down',
  mapOctaveUp: 'octave up',
  mapHuman: 'voices still sound human in here',
  mapFrequency: '440 Hz becomes {hz} Hz',
  /** Interval names from unison (0 semitones) to octave (12). The script capitalises the first letter. */
  intervals: [
    'unison',
    'minor second',
    'major second',
    'minor third',
    'major third',
    'perfect fourth',
    'tritone',
    'perfect fifth',
    'minor sixth',
    'major sixth',
    'minor seventh',
    'major seventh',
    'octave',
  ],
  oneOctave: 'One octave',
  intervalUp: '{interval} up',
  intervalDown: '{interval} down',
  centsSharp: '{n} cents sharp',
  centsFlat: '{n} cents flat',
} as const;

export type Ui = Widen<typeof en>;
