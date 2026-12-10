import type { Widen } from '../i18n/ui/en';

/** The audio normalizer's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'normalized',
  action: 'Download normalized',
  title: 'Measured',
  titleHint: 'ITU-R BS.1770-4, the same algorithm the platforms run.',
  tableCaption: 'Loudness measurements for the loaded file',
  colMeasurement: 'Measurement',
  colValue: 'Value',
  colMeaning: 'What it tells you',
  integrated: 'Integrated loudness',
  integratedMeaning: 'How loud the whole file sounds',
  range: 'Loudness range',
  rangeMeaning: 'How much the level moves across it',
  truePeak: 'True peak',
  truePeakMeaning: 'The highest point after reconstruction',
  samplePeak: 'Sample peak',
  samplePeakMeaning: 'The largest value actually stored',
  platform: 'Platform',
  presetSpotify: 'Spotify, −14 LUFS',
  presetApple: 'Apple Music, −14 LUFS',
  presetYoutube: 'YouTube, −14 LUFS',
  presetAmazon: 'Amazon Music, −14 LUFS',
  presetTidal: 'Tidal, −14 LUFS',
  presetPodcast: 'Podcasts, Apple and Spotify, −16 LUFS',
  presetAes: 'AES streaming recommendation, −16 LUFS',
  presetEbu: 'Broadcast, EBU R128, −23 LUFS',
  presetCustom: 'Custom target',
  platformHint: 'Picking a platform sets both the target and its peak ceiling.',
  targetLoudness: 'Target loudness',
  targetAria: 'Target loudness in LUFS',
  ceiling: 'True-peak ceiling',
  ceilingAria: 'True-peak ceiling in dBTP',
  ceilingHint: 'Gain stops here even if the target is not reached.',
  planTitle: 'What will be applied',
  waiting: 'Waiting for a file.',
  limitedTitle: 'The peak ceiling limited the gain',
  /** Canvas labels on the travel drawing. */
  markBroadcast: 'Broadcast',
  markPodcast: 'Podcast',
  markStreaming: 'Streaming',
  axisLoudness: 'Loudness',
  axisTruePeak: 'True peak',
  axisCeiling: 'ceiling',
  /** {n} is a number of LU. */
  short: '{n} LU short',
  measuringLoudness: 'Measuring loudness',
  measuringPlan: 'Measuring the file. The gain is worked out from that.',
  silent: 'This file is silent, so there is nothing to normalize.',
  /** {gain}, {level} and {peak} carry their units; {range} is a number of LU. */
  plan:
    '{gain} of gain, landing the file at {level} with a true peak of {peak}. The loudness range of {range} LU is unchanged, this is one static gain, not compression.',
  limitedDetail:
    'Reaching {target} needs {wanted}, which would put the true peak at {peak}, past your ceiling. Only {applied} is applied, so the file finishes {short} LU below target. To get the rest, compress or limit the peaks first, then normalize again.',
} as const;

export type Ui = Widen<typeof en>;
