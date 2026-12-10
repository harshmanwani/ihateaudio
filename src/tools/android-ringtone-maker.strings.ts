import type { Widen } from '../i18n/ui/en';

/** The Android ringtone maker's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'ringtone',
  action: 'Download ringtone',
  title: 'Ringtone',
  selectionHint: 'Drag the handles, or type exact times.',
  start: 'Start',
  end: 'End',
  length: 'Length',
  lengthHint: 'No limit, but a call stops ringing after about 25 seconds.',
  fadeOut: 'Fade out at the end',
  fadeLength: 'Fade length',
  fadeLengthAria: 'Fade-out length in seconds',
  longNote:
    'That selection is longer than a call rings for. Android will accept it, but the last part will only ever be heard if someone lets the phone ring out to voicemail.',
  installHeading: 'Setting the MP3 as your ringtone',
  installGet:
    'Get the file onto the phone. If you downloaded it on the phone it is already in Downloads. From a computer, use a USB cable, Google Drive, Nearby Share, or email it to yourself, anything that leaves a real file in storage rather than a streaming link.',
  installOpen: 'Open the ringtone setting for your phone:',
  samsungLabel: 'Samsung (One UI):',
  samsungPath: 'Settings → Sounds and vibration → Ringtone.',
  pixelLabel: 'Pixel (stock Android):',
  pixelPath: 'Settings → Sound & vibration → Phone ringtone → My Sounds.',
  otherLabel: 'Xiaomi, OnePlus, Motorola and others:',
  otherPath:
    'Settings → Sound (or Sound & vibration) → Ringtone. The wording differs, the screen does not.',
  installAdd:
    'Tap the plus button. Usually top right on Samsung, at the end of the list on a Pixel. And pick the MP3 from Downloads. This is the step that matters: it copies the file into the system tone library, which is why it works even when the file is in a folder the picker would never have scanned.',
  installSave:
    'Select the new tone and confirm with Save or the back gesture. It now appears in the list permanently, alongside the built-in tones.',
  installHint:
    'For one contact only: Contacts → the person → Edit or the three-dot menu → Set ringtone. For a notification sound, the same file appears under Settings → Sound → Notification sound.',
} as const;

export type Ui = Widen<typeof en>;
