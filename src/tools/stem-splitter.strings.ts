import type { Widen } from '../i18n/ui/en';

/** The stem splitter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'stem',
  title: 'Stems',
  hint: 'One AI model and one pass per stem. Pick only what you need: it is the difference between minutes and a quarter of an hour.',
  vocals: 'Vocals',
  drums: 'Drums',
  bass: 'Bass',
  other: 'Other',
  /** The stem names inside a sentence, such as "Loading the drums model". */
  vocalsLower: 'vocals',
  drumsLower: 'drums',
  bassLower: 'bass',
  otherLower: 'other',
  aiWhat:
    'Each part you tick is a separate 28 MB download, saved afterwards so it only happens once. They are AI models that have learned what a voice, drums or a bass sound like on their own, and they run on your device rather than on a server.',
  aiSpeed: 'Expect about the length of the song for each part you picked.',
  runLabel: 'Split into stems',
  runBusy: 'Splitting',
  runHint: 'Nothing is downloaded until you have heard the result.',
  runDone: 'Split. Listen to the parts below, then download the ones you want.',
  settingUp: 'Setting up AI audio studio',
  starting: 'Starting the engine',
  splitting: 'Splitting',
  pickOne: 'Pick at least one stem.',
  pickOneFirst: 'Pick at least one stem first.',
  costPaidOne: '{n} stem: {size} to download, then roughly {duration} of processing.',
  costPaidOther: '{n} stems: {size} to download, then roughly {duration} of processing.',
  costFreeOne: '{n} stem: nothing to download, roughly {duration} of processing.',
  costFreeOther: '{n} stems: nothing to download, roughly {duration} of processing.',
  stemProgress: '{stem}, {i} of {n}',
  separatingStem: 'Separating {label}',
  downloadingStem: 'Downloading the {stem} model',
  loadingStem: 'Loading the {stem} model',
  writingStem: 'Writing {stem}',
  failedOneError:
    'The {stem} stem could not be separated. This is usually the browser running out of memory. Try a shorter section, or close other tabs.',
  failedAllError:
    'None of the stems could be separated. This is usually the browser running out of memory on a long track. Try trimming it first, or asking for fewer stems.',
  /** Joins the names of stems that failed, such as "Bass and Other". */
  joiner: ' and ',
  failedOneNote:
    '{stems} could not be separated, so it is missing below. The rest came through. Running just that stem on its own, or on a shorter section, usually works.',
  failedOtherNote:
    '{stems} could not be separated, so they are missing below. The rest came through. Running just those stems on its own, or on a shorter section, usually works.',
} as const;

export type Ui = Widen<typeof en>;
