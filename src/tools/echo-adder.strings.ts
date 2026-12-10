import type { Widen } from '../i18n/ui/en';

/** The echo adder's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'echo',
  delay: 'Delay',
  delayHint: 'Every repeat this will make, and how loud each one is.',
  audibleRepeats: 'Audible repeats',
  echoLasts: 'Echo lasts',
  preset: 'Preset',
  presetSlapback: 'Slapback',
  presetClassic: 'Classic echo',
  presetDub: 'Dub',
  delayTime: 'Delay time',
  delayTimeNum: 'Delay time in milliseconds',
  feedback: 'Feedback',
  feedbackNum: 'Feedback percentage',
  mix: 'Mix',
  mixNum: 'Wet mix percentage',
  repeatsNone: 'No repeats. Feedback is off, so you get the original with a single delayed copy.',
  repeatsOne: 'About {n} audible repeat, trailing off roughly {time} seconds after each sound.',
  repeatsOther: 'About {n} audible repeats, trailing off roughly {time} seconds after each sound.',
  mapDry: 'dry',
  verdictFeedback:
    'Feedback this high takes a long time to die away, and repeats start piling onto each other before the previous one has finished.',
  verdictSlapback: 'One delayed copy and nothing after it: a slapback rather than an echo.',
  verdictTempo:
    "At this spacing the repeats fall at about {bpm} a minute, so matching them to the track's tempo is what makes an echo sit in time rather than blur it.",
} as const;

export type Ui = Widen<typeof en>;
