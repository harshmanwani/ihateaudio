import type { Widen } from '../i18n/ui/en';

/** The voice changer's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'voice',
  dropHint: 'a voice note or phone recording works fine',
  voice: 'Voice',
  voiceHint: 'The preset runs first, then any manual pitch shift.',
  preset: 'Preset',
  presetDeeper: 'Deeper',
  presetHigher: 'Higher',
  presetChipmunk: 'Chipmunk',
  presetGiant: 'Giant',
  presetRobot: 'Robot',
  presetTelephone: 'Telephone',
  presetRadio: 'Radio',
  presetNone: 'None, manual pitch only',
  noteDeeper: 'Four semitones down, length unchanged.',
  noteHigher: 'Four semitones up, length unchanged.',
  noteChipmunk: 'Played at 1.5x, so it is higher and about a third shorter.',
  noteGiant: 'Played at 0.7x, so it is lower and noticeably longer.',
  noteRobot: 'A very short delay fed back on itself, plus a lowpass. Metallic.',
  noteTelephone: 'Band-limited to 300 Hz–3.4 kHz, like an old phone line.',
  noteRadio: 'Narrowed, lifted around 2 kHz and compressed like a broadcast chain.',
  noteNone: 'No preset. Only the manual pitch shift below is applied.',
  manualPitch: 'Manual pitch',
  manualPitchNum: 'Manual pitch shift in semitones',
  semitonesOne: '{n} semitone',
  semitonesOther: '{n} semitones',
  runLabel: 'Preview the voice',
  runBusy: 'Rendering the chain',
  runHint:
    'The chain is heavy to render, so it runs when you ask rather than on every change. Downloading works either way.',
  runDone: 'Rendered. The changed voice has its own player below; the original stays above.',
  previewLabel: 'Changed',
  bandBuzz: 'the buzz: pitch lives here',
  bandWords: 'the resonances: the words live here',
  mapStays: 'a {hz} Hz voice stays put',
  mapBecomes: 'a {hz} Hz voice becomes {to} Hz',
  captionMovesUp: 'the buzz moves {n} semitones up',
  captionMovesDown: 'the buzz moves {n} semitones down',
  captionDiscarded: 'everything outside {low} Hz to {high} is discarded',
  captionLength: 'and the file changes length with it',
  captionNothing: 'Nothing is being changed yet. Pick a preset, or move the pitch.',
  captionBuzzGone:
    'That band starts above the fundamental of most adult voices, so the buzz itself is gone; the words still come through because the resonances that carry them survive.',
} as const;

export type Ui = Widen<typeof en>;
