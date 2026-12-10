import type { Widen } from '../i18n/ui/en';

/** The tempo changer's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'tempo',
  tempo: 'Tempo',
  tempoHint: 'The pitch is held throughout. Only the timing moves.',
  tempoNum: 'Tempo as a percentage of the original',
  presets: 'Presets',
  presetPercent: '{n} percent',
  presetOriginal: '100 percent, the original',
  bpmLabel: 'Original BPM (optional)',
  bpmPlaceholder: 'e.g. 120',
  bpmEmpty: 'Enter the source tempo to see what you will be playing at.',
  bpmBecomes: '{from} BPM becomes {to} BPM.',
  newLength: 'New length',
  lengthEmpty: 'Load a file to see the new running time.',
  lengthUnchanged: 'Unchanged, {time}.',
  lengthWas: 'Was {time}.',
  runLabel: 'Preview the tempo',
  runBusy: 'Stretching',
  runHint:
    'Time-stretching is heavy, so it runs when you ask rather than on every drag. Downloading works either way.',
  runDone: 'Rendered. The stretched version has its own player below; the original stays above.',
  previewLabel: 'Stretched',
  bandSpeech: 'speech holds up',
  bandMusic: 'safe for dense music',
  mapNow: 'Now',
  mapAfter: 'After',
  mapStretch: 'Stretch',
  mapQuality: 'quality',
  mapUnchanged: 'unchanged',
  mapFlutter: 'listen for flutter here',
  mapClean: 'clean stretch',
} as const;

export type Ui = Widen<typeof en>;
