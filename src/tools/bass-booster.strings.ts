import type { Widen } from '../i18n/ui/en';

/** The bass booster's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'bass',
  title: 'Low shelf',
  titleHint: 'The shaded area is what gets lifted, and by how much.',
  amount: 'Amount',
  amountAria: 'Bass boost amount in decibels',
  amountHint: '3–6 dB is an adjustment. 12 dB is an effect.',
  corner: 'Corner frequency',
  cornerAria: 'Corner frequency in hertz',
  cornerHint: '60–80 Hz for sub only, 100 Hz for general weight, 150–250 Hz for body, and mud.',
  level: 'Level',
  fit: 'Pull the file back to −1 dBFS after boosting',
  loudTitle: 'That is a lot of shelf',
  /** {amount} carries its unit; {corner} is a number of Hz. */
  loudDetail:
    '{amount} below {corner} Hz is more than a phone, laptop or small Bluetooth speaker can reproduce. Those drivers answer a boost they cannot follow with distortion spread across the midrange, so the track ends up sounding rattly rather than deeper. It is fine on headphones, a car system or anything with a real woofer. Audition it on whatever people will actually use.',
} as const;

export type Ui = Widen<typeof en>;
