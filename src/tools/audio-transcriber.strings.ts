import type { Widen } from '../i18n/ui/en';

/** The audio transcriber's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'transcript',
  action: 'Transcribe',
  title: 'Transcription',
  hint: 'English, running on your device. A ten minute recording takes a couple of minutes.',
  paragraphs: 'Break into paragraphs where the speaker pauses',
  paragraphsHint:
    'Off gives you one continuous block, which is easier to paste into something that will reflow it anyway.',
  aiWhat:
    'It is an AI model that listens to speech and writes down what it hears, and it runs on your device rather than on a server. It is the same one the subtitle generator uses.',
  aiSpeed: 'Transcribing is quick: a ten minute recording takes a couple of minutes.',
  runLabel: 'Transcribe',
  runBusy: 'Listening',
  runHint: 'Runs on your device. Nothing is downloaded until you copy or save the text.',
  runDone: 'Done. The transcript is below. Read it, then copy or save it.',
  copy: 'Copy',
  downloadTxt: 'Download .txt',
  settingUp: 'Setting up AI audio studio',
  starting: 'Starting the engine',
  listening: 'Listening',
  listeningRecording: 'Listening to the recording',
  noSpeech:
    'No speech was found in that file. If it is music or noise rather than talking, there is nothing here to transcribe.',
  meta: '{words} words, {segments} segments',
  copied: 'Transcript copied to the clipboard.',
  copyFailed: 'The browser would not let us write to the clipboard. Select the text and copy it.',
  /** Shown only on translated pages, above the model setup. */
  language: 'Spoken language',
  detectLanguage: 'Detect automatically',
} as const;

export type Ui = Widen<typeof en>;
