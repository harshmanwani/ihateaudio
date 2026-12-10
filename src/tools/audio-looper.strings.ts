import type { Widen } from '../i18n/ui/en';

/** The looper's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'looped',
  action: 'Download looped audio',
  repeats: 'Repeats',
  repeatsHint: 'Set a count to see the resulting length.',
  seamReading: 'Reading the loop point…',
  times: 'Number of repeats',
  gap: 'Gap between repeats',
  gapNum: 'Gap between repeats in seconds',
  /** Drawn on the seam plot. {n} is 2 or more; {gap} is seconds with one decimal. */
  copiesGap: '{n} copies with {gap} s between',
  copiesBackToBack: '{n} copies back to back',
  clipEnd: 'end of the clip',
  nextStart: 'start of the next copy',
  /** {level} is a percentage; {gap} is seconds with one decimal. */
  seamGapTick:
    'The clip is still playing at {level}% of full scale when it stops, so cutting straight into {gap} s of silence will tick. A short fade on the end fixes it.',
  seamGapClean:
    'Silence between the repeats, so the join cannot click. The clip already stops quietly, which is what makes that work.',
  /** {step} is a percentage. */
  seamStep:
    'The two edges are {step}% of full scale apart, so every repeat starts with a step in the waveform, and a step is a click. Trim the clip so both ends land on a zero crossing, or leave a gap.',
  /** {db} is a whole number of dB. */
  seamQuieter:
    'The clip ends about {db} dB quieter than it starts, so each repeat restarts with an audible jump. The join itself is clean; it is the levels that do not match.',
  seamLouder:
    'The clip ends about {db} dB louder than it starts, so each repeat restarts with an audible jump. The join itself is clean; it is the levels that do not match.',
  /** {db} is dB with one decimal. */
  seamClean:
    'The edges meet within {db} dB of each other and there is no step at the join, so this will loop without a click.',
  /** {n} is 2 or more; {total} is a formatted duration. */
  total: '{n} repeats · {total} in total',
  /** {length} is a formatted duration; {memory} a formatted file size. */
  heavy:
    '{length} of audio needs about {memory} of memory while it is built. That is enough to fail on a phone and to be slow on a laptop, try fewer repeats.',
} as const;

export type Ui = Widen<typeof en>;
