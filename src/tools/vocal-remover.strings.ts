import type { Widen } from '../i18n/ui/en';

/** The vocal remover's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'instrumental',
  title: 'Separation',
  hint: 'Runs on your device. Expect roughly the length of the track, less if you have cores to spare.',
  aiWhat:
    'It is an AI model that has learned to tell a singing voice apart from the instruments behind it, and it runs on your device rather than on a server. It is the same one the acapella extractor uses.',
  aiSpeed:
    'Separating takes about as long as the song itself, so a four minute track takes roughly four minutes.',
  runLabel: 'Separate the vocals',
  runBusy: 'Separating',
  runHint: 'Nothing is downloaded until you have heard the result.',
  runDone: 'Separated. Hear both halves below, then download.',
  settingUp: 'Setting up AI audio studio',
  starting: 'Starting the engine',
  separating: 'Separating',
  downloadingModel: 'Downloading the AI model (one time)',
  writing: 'Writing the audio',
  longTrack:
    'This is {duration} long, so separation will take a while and needs a lot of memory. Trimming to the part you actually need first is usually the better move.',
  stemMusic: 'Music',
  stemVocal: 'Vocal',
} as const;

export type Ui = Widen<typeof en>;
