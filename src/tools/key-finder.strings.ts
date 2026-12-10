import type { Widen } from '../i18n/ui/en';

/** The key finder's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'key',
  title: 'Key',
  hint: 'Measured from the notes in the recording. No upload, no model to fetch.',
  key: 'Key',
  camelot: 'Camelot',
  confidence: 'Confidence',
  notesInTrack: 'Notes in this track',
  listening: 'Listening for which notes the track spends its time on.',
  finding: 'Finding the key',
  close:
    'This one is close. {name} scored almost as well, and if the two are a relative pair they share every note, and only where the music comes to rest tells them apart.',
  next: 'Next closest was {name}.',
  noteTitle: '{note}: {pct}% of the loudest note',
  wheelCaption:
    '{code} mixes with {relative}, {down} and {up}. Outer ring is major, inner ring is minor, and the dashed cell is the runner-up.',
  /** A key name, such as "A minor". */
  keyName: '{note} {mode}',
  major: 'major',
  minor: 'minor',
  /** The twelve notes from C, spelled with sharps. */
  notes: ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'],
  /** The same twelve notes spelled with flats, used for keys written with flats. */
  flats: ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'],
} as const;

export type Ui = Widen<typeof en>;
