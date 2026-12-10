import type { Widen } from '../i18n/ui/en';

/** The reverb adder's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'reverb',
  space: 'Space',
  spaceHint: 'The tail is the shape these three controls make.',
  tailReaches: 'Tail reaches',
  room: 'Room',
  roomSmall: 'Small room, 0.6 s, close and dry',
  roomStudio: 'Studio, 1.2 s, a little air',
  roomHall: 'Hall, 2.5 s, concert stage',
  roomCathedral: 'Cathedral, 5 s, stone and space',
  roomCanyon: 'Canyon, 8 s, enormous',
  roomCustom: 'Custom',
  decay: 'Decay',
  decayNum: 'Decay in seconds',
  mix: 'Mix',
  mixNum: 'Wet mix percentage',
  preDelay: 'Pre-delay',
  preDelayNum: 'Pre-delay in milliseconds',
  tailNote: 'The export will run about {n} seconds past the end of the original so the tail is not cut off.',
  mapDry: 'dry',
  verdictWet:
    'Above about 60% wet the dry sound stops leading and the result reads as an effect rather than a space.',
  verdictPreDelay:
    'A long pre-delay keeps the dry sound clear of the tail, which is how a vocal stays intelligible in a big space.',
  verdictLong:
    'A decay this long is cathedral territory. Fine for a pad, hard work for anything with words in it.',
  verdictDefault:
    'The gap before the tail is the pre-delay; the shaded shape is what one hit leaves behind.',
} as const;

export type Ui = Widen<typeof en>;
