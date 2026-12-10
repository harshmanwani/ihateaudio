import type { Widen } from '../i18n/ui/en';

/** The sample rate converter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'resampled',
  action: 'Convert and download',
  title: 'Sample rate',
  titleHint: 'Read from the file when it loads.',
  readingSpectrum: 'Reading the spectrum…',
  convertTo: 'Convert to',
  rate8000: '8 kHz, telephone, narrowband VoIP',
  rate16000: '16 kHz, speech models, wideband voice',
  rate22050: '22.05 kHz, half of CD, embedded audio',
  rate32000: '32 kHz, broadcast and DAT long-play',
  rate44100: '44.1 kHz. CD and music standard',
  rate48000: '48 kHz, video, film and pro audio',
  rate96000: '96 kHz, high-resolution production',
  highestFrequency: 'Highest frequency it can hold',
  /** {half} and {rate} are already written with their kHz unit. */
  nyquist: 'Half the sample rate, which is {half} at {rate}.',
  upsampleTitle: 'This is upsampling',
  mp3Title: 'MP3 cannot store this rate',
  /** Canvas label; {value} is a number of kHz. */
  ceilingLabel: '{value} kHz ceiling',
  thisFileIs: 'This file is {rate}.',
  emptyRoom:
    'This file holds nothing above {half}, so the extra room {ceiling} provides stays empty. Nothing is lost and nothing is gained.',
  notMoving: 'The ceiling is not moving, so the spectrum survives intact.',
  sharedAbove:
    '{percent}% of this file sits above {ceiling}. The converter filters it out before resampling, so it is removed rather than folded back into the audible range. {verdict}',
  inaudibleLoss: 'At this level nothing audible goes, which is why speech converts cleanly.',
  audibleLoss: 'That is enough to hear as a duller top end.',
  upsampleText:
    'The file was recorded at {source}, so it contains nothing above {half}. Converting up to {rate} interpolates new samples between the existing ones. It makes the file larger and cannot add detail that was never recorded. Do this only because something downstream demands the higher rate.',
  mp3Text:
    'MP3 permits only a fixed set of sample rates, and {rate} is not one of them. The encoder will resample your file again, to {nearest}. Choose WAV or FLAC in the export bar to keep the rate you picked.',
} as const;

export type Ui = Widen<typeof en>;
