import type { Widen } from '../i18n/ui/en';

/** The subtitle generator's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'subtitles',
  action: 'Generate subtitles',
  title: 'Subtitles',
  hint: 'English. The file never leaves the browser, video included.',
  runLabel: 'Generate subtitles',
  runBusy: 'Listening for the timings',
  runHint: 'Runs on your device. Nothing is downloaded until you pick .srt or .vtt.',
  runDone: 'Done. The cues are below. Check the timings, then download .srt or .vtt.',
  aiWhat:
    'It is an AI model that listens to speech and writes down what it hears, and it runs on your device rather than on a server. It is the same one the audio transcriber uses.',
  aiSpeed: 'Making the subtitles is quick: a ten minute file takes a couple of minutes.',
  downloadSrt: 'Download .srt',
  settingUp: 'Setting up AI audio studio',
  starting: 'Starting the engine',
  listening: 'Listening',
  listeningTimings: 'Listening for the timings',
  noSpeech:
    'No speech with usable timings was found. If the file is music or noise rather than talking, there is nothing here to subtitle.',
  tooQuick: 'About {cps} characters a second, too quick to read',
  metaTightOne: '{n} cue, {tight} too quick to read comfortably',
  metaTightOther: '{n} cues, {tight} too quick to read comfortably',
  metaReadableOne: '{n} cue, all readable',
  metaReadableOther: '{n} cues, all readable',
  /** Shown only on translated pages, above the model setup. */
  language: 'Spoken language',
  detectLanguage: 'Detect automatically',
} as const;

export type Ui = Widen<typeof en>;
