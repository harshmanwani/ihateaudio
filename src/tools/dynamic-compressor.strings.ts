import type { Widen } from '../i18n/ui/en';

/** The dynamic compressor's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'compressed',
  title: 'Compressor',
  titleHint: 'The curve is what your settings actually do to a level.',
  factMaterial: 'Your material',
  factReduction: 'Gain reduction',
  factOut: 'Out, after makeup',
  factPeak: 'Export peak',
  preset: 'Preset',
  presetVoice: 'Voice / podcast',
  presetMusic: 'Music',
  presetGentle: 'Gentle',
  presetHeavy: 'Heavy',
  presetCustom: 'Custom',
  threshold: 'Threshold',
  thresholdAria: 'Threshold in decibels',
  thresholdHint:
    'Where the compressor starts working. Louder than this gets turned down; quieter than this passes through untouched.',
  ratio: 'Ratio',
  ratioAria: 'Compression ratio',
  ratioHint:
    'How firmly it is held. At 4:1, four decibels above the threshold come out as one. Past 10:1 you have a limiter.',
  attack: 'Attack',
  attackAria: 'Attack time in milliseconds',
  attackHint:
    'How long it waits before clamping down. Fast removes the bite of consonants and drum hits; 15–30 ms leaves the punch intact.',
  release: 'Release',
  releaseAria: 'Release time in milliseconds',
  releaseHint:
    'How long it takes to let go again. Too short and the noise floor breathes between words; too long and one loud moment ducks everything after it.',
  knee: 'Knee',
  kneeAria: 'Knee width in decibels',
  kneeHint:
    'How gradually the ratio comes in around the threshold. 0 dB switches abruptly; 10 dB and up eases in and suits voices.',
  makeup: 'Makeup gain',
  makeupAria: 'Makeup gain in decibels',
  makeupHint:
    'Compression lowers the peaks, so this puts the level back. About two thirds of the gain reduction keeps the file as loud as it was; all of it can clip a loud file.',
  /** Canvas label at the bend of the curve. */
  curveThreshold: 'threshold',
  /** {by} is a number of dB; {to} carries its unit. */
  clipFix: 'Lower the makeup gain by {by} dB, to {to}.',
  clipOver: 'The export peaks at {peak}, so it will clip. {fix}',
  clipNear: 'The export peaks at {peak}, close enough to clip once it is encoded. {fix}',
  noteIdle:
    'The threshold is above where this recording sits, so nothing is being compressed. Lower it until the dot crosses the bend.',
  noteHeavy:
    'More than 12 dB of reduction is a heavy effect rather than a correction. Expect to hear it working.',
  noteNormal:
    'The dot is where this recording sits on the curve, and the drop from the dashed line is what it loses.',
} as const;

export type Ui = Widen<typeof en>;
