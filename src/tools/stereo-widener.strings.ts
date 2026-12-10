import type { Widen } from '../i18n/ui/en';

/** The stereo widener's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'wide',
  width: 'Width',
  widthHint: '1 is the original. Below 1 narrows toward the centre.',
  correlation: 'Correlation',
  corrNegative:
    'Below zero the channels are partly out of phase. Anything that folds this to mono (a phone speaker, a club system, a Bluetooth speaker) will cancel part of the mix.',
  corrVeryWide:
    'Very wide. It will survive mono, but the centre is thin and the image is close to the point where it stops holding together.',
  corrMono:
    'Effectively mono: almost everything is in the centre, so there is little side signal here to widen.',
  corrHealthy:
    'A healthy stereo image. The centre stays solid and a mono fold keeps the mix intact.',
  monoTitle: 'This file is mono',
  monoBody:
    'There is no side signal to widen, so the controls are switched off. Convert the file to stereo first, or use the 8D tool, which builds a stereo image from a mono source rather than stretching one that already exists.',
  dualMonoTitle: 'Both channels are identical',
  dualMonoBody:
    'This is a dual-mono file: two channels carrying the same audio. The side signal is silent, and multiplying silence has no effect, so widening cannot do anything with it.',
  stereoWidth: 'Stereo width',
  stereoWidthNum: 'Stereo width multiplier',
  jumpTo: 'Jump to',
  presetMono: 'Mono',
  presetOriginal: 'Original',
  presetWide: 'Wide',
  monoLoss: 'Folded to mono, this loses {n} dB of what a stereo listener hears.',
  clipWarning:
    'At this width the loudest peaks reach {level} above full scale and will be clipped. Lower the width, or reduce the level with the volume tool before widening.',
} as const;

export type Ui = Widen<typeof en>;
