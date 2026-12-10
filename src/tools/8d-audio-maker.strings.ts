import type { Widen } from '../i18n/ui/en';

/** The 8D audio maker's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: '8d',
  headphonesTitle: 'Headphones required',
  headphonesBody:
    'The orbit is created by feeding each ear a different signal. Speakers send both channels to both ears, which cancels most of the effect, on a phone or laptop speaker the result will sound like the volume is wobbling rather than like the music is moving around you. Any wired or wireless headphones or earbuds will do.',
  orbit: 'Orbit',
  orbitHint: 'Twelve seconds per turn is the sound most 8D uploads use.',
  orbitDistance: 'Orbit distance',
  orbitAway: '{n} away',
  turnsAMinute: 'Turns a minute',
  dragHint: 'Drag the dot to set how far away it circles. Arrow keys work too.',
  timePerTurn: 'Time per turn',
  timePerTurnNum: 'Seconds per full rotation',
  distance: 'Distance',
  distanceNum: 'Orbit radius',
  orbitNoteDefault: "Roughly 5 turns a minute, circling at about arm's length.",
  orbitNote: 'Roughly {n} turns a minute, circling {distance}.',
  distanceClose: 'close enough to brush your ears',
  distanceArm: "about arm's length",
  distanceRoom: 'out across the room',
  distanceFar: 'far off in the distance',
  mapFront: 'front',
  mapBehind: 'behind',
} as const;

export type Ui = Widen<typeof en>;
