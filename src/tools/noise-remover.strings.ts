import type { Widen } from '../i18n/ui/en';

/** The noise remover's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'cleaned',
  action: 'Download cleaned audio',
  title: 'Cleanup',
  hint: 'An AI denoiser, running on your device. Nothing to download first.',
  strength: 'Strength',
  strengthAria: 'Cleanup strength as a percentage',
  strengthHint:
    'Full strength removes the most noise. Backing off blends the original back in, which sounds more natural when the room is part of the recording.',
  runLabel: 'Clean the recording',
  runBusy: 'Cleaning',
  runHint:
    'Runs in seconds. Listen before you download, and change the strength if the voice sounds thin.',
  runDone:
    'Cleaned. The result has its own player below. Compare it with the original above, then download.',
  cleaning: 'Cleaning',
  resultLabel: 'Cleaned',
  reportNothing:
    'Almost nothing was removed, which usually means the recording was already clean, or that the noise is not the steady kind this handles.',
  reportRemoved:
    'The result is about {db} dB quieter overall, which is the noise that came out. If the voice sounds thin, lower the strength and run it again.',
} as const;

export type Ui = Widen<typeof en>;
