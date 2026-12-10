import type { Widen } from '../i18n/ui/en';

/** The BPM detector's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'bpm',
  tempo: 'Tempo',
  bpmUnit: 'beats per minute',
  measuring: 'Measuring',
  reading: 'Reading',
  whenToCount: 'When to count it this way',
  halfName: 'Half-time',
  halfWhen:
    'Count this way for drum and bass, jungle, and anything you would tap on every other beat.',
  mainName: 'Detected',
  mainWhen: 'The spacing that correlated most strongly, folded into the 70–180 range.',
  doubleName: 'Double-time',
  doubleWhen:
    'Count this way for slow hip-hop and ballads, where the pulse you feel is half the programmed grid.',
  whereTitle: 'Where to measure',
  whereHint: 'Drag across the waveform to pick a section.',
  selectionOnly: 'Measure the selection only',
  selectionOnlyHint:
    'Useful when an intro, an outro or a breakdown is dragging the result off. Turn it on and select eight bars of steady drums.',
  noneLabel: 'No tempo found',
  noneText:
    'Nothing in this audio repeats regularly enough to measure. That is normal for speech, ambient material and unaccompanied vocals.',
  highLabel: 'High confidence',
  highText:
    'One beat spacing stood out clearly above every other. On grid-produced music a reading this strong is usually exact.',
  fairLabel: 'Fair confidence',
  fairText:
    'The beat is there but not perfectly even, typical of a live take. Expect the figure to be right within a beat or so.',
  unclearLabel: 'Unclear',
  unclearText:
    'No single spacing stood out, so treat this as a guess. Try again on a section with a steady, audible beat using the switch below.',
} as const;

export type Ui = Widen<typeof en>;
