import type { Widen } from '../i18n/ui/en';

/** The acapella extractor's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'vocals',
  action: 'Download vocals',
  title: 'Extraction',
  hint: 'Same model as the vocal remover, keeping the other half. If you have used that tool, this needs no download.',
  aiWhat:
    'It is an AI model that has learned to tell a singing voice apart from the instruments behind it, and it runs on your device rather than on a server. It is the same one the vocal remover uses.',
  aiSpeed:
    'Extracting takes about as long as the song itself, so a four minute track takes roughly four minutes.',
  runLabel: 'Extract the vocals',
  runBusy: 'Extracting',
  runHint: 'Nothing is downloaded until you have heard the result.',
  runDone: 'Extracted. The vocal has its own player below. Listen, then download.',
  settingUp: 'Setting up AI audio studio',
  starting: 'Starting the engine',
  extracting: 'Extracting',
  extractingVocal: 'Extracting the vocal',
  downloadingModel: 'Downloading the AI model (one time)',
  writing: 'Writing the audio',
  longTrack:
    'This is {duration} long, so extraction will take a while and needs a lot of memory. Trimming to the part you need first is usually the better move.',
  stemVocal: 'Vocal',
} as const;

export type Ui = Widen<typeof en>;
