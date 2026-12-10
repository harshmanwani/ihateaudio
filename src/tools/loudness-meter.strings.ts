import type { Widen } from '../i18n/ui/en';

/** The loudness meter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'measured',
  integratedLabel: 'Integrated loudness',
  integratedNote: 'Gated average across the whole file',
  rangeLabel: 'Loudness range',
  rangeNote: 'Spread between quiet and loud passages',
  truePeakLabel: 'True peak',
  truePeakNote: 'Reconstructed peak, 4x oversampled',
  samplePeakLabel: 'Sample peak',
  samplePeakNote: 'Tallest single sample in the file',
  ebuName: 'EBU R128 broadcast',
  overTime: 'Loudness over time',
  momentary: 'Momentary',
  integrated: 'Integrated',
  peakTitle: 'True peak is above -1 dBTP',
  platform: 'Platform',
  target: 'Target',
  difference: 'Difference',
  whatHappens: 'What happens to your file',
  waiting: 'Waiting for a measurement',
  /** The note under the table holds two links; the text runs around them. */
  linksBefore: 'To move the file onto any of these targets while keeping the true peak under its ceiling, use the',
  normalizerLink: 'audio normalizer',
  linksMiddle:
    '. It applies the same BS.1770 measurement in reverse. The full reference, including peak ceilings and what each service does with files that miss, is on the',
  targetsLink: 'loudness targets',
  linksAfter: 'page.',
  verdictNone: 'Nothing measurable in this file.',
  verdictOn: 'On target. Nothing to change.',
  verdictLoud: '{lu} LU too loud. Playback normalization will turn it down by that much.',
  verdictQuiet: '{lu} LU quieter than the target. Some services lift it, some do not.',
  markSpotify: 'Spotify, YouTube',
  markApple: 'Apple, podcasts',
  markEbu: 'EBU R128',
  measuringLoudness: 'Measuring loudness',
  peakBody:
    'The reconstructed waveform reaches {peak} dBTP, which is above the -1 dBTP ceiling every streaming platform asks for. It may survive as a WAV and still clip once encoded to MP3 or AAC. Normalizing with a peak ceiling fixes it.',
  captionFlat:
    'The level barely moves ({lu} LU range), so the integrated figure describes the whole file. That is typical of a mastered or heavily compressed track.',
  captionWide:
    'The level swings a lot ({lu} LU range). The integrated figure is an average of quite different passages, so normalizing to a target will still leave loud and quiet sections far apart.',
  captionMid:
    'A {lu} LU range: some movement between passages, which is normal for music that has not been squashed flat.',
} as const;

export type Ui = Widen<typeof en>;
