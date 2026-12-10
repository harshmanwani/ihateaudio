import type { Widen } from '../i18n/ui/en';

/** The iPhone ringtone maker's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'ringtone',
  action: 'Download ringtone',
  title: 'Ringtone',
  selectionHint: 'Drag the handles, or type exact times.',
  start: 'Start',
  end: 'End',
  length: 'Length',
  lengthHint: 'Maximum 30 seconds. iOS will not list a longer tone.',
  fadeOut: 'Fade out at the end',
  fadeLength: 'Fade length',
  fadeLengthAria: 'Fade-out length in seconds',
  limitTitle: 'Trimmed to 30 seconds',
  limitBody:
    'iOS only installs ringtones of 30 seconds or less. Anything longer syncs without an error and then never shows up in the tone list, so the selection is capped here instead. Move the start handle to choose which 30 seconds you keep.',
  encoderNote:
    'M4R needs a real AAC encoder, which browsers do not include. The first export downloads one (about 31 MB, or 200 KB on iPhones older than iOS 16.4) and caches it, so the next ringtone is immediate. Your audio is still never uploaded.',
  installHeading: 'Installing the ringtone on your iPhone',
  installWarn:
    'There is no way to install a custom ringtone from a browser on iOS. Safari can save the .m4r into Files, but iOS gives Files no route into the ringtone list. You need either a computer or GarageBand. Both methods are below.',
  macHeading: 'With a Mac (macOS Catalina 10.15 or later)',
  macSteps: [
    'Move the .m4r file to the Mac if you downloaded it elsewhere.',
    'Connect the iPhone by cable and open Finder. The phone appears in the sidebar under Locations; click it and trust the computer if prompted.',
    'Drag the .m4r file from Finder straight onto the iPhone in the sidebar. It copies across in a second or two, there is no separate Tones tab in Finder.',
    'On the phone, open Settings → Sounds & Haptics → Ringtone. The new tone sits at the top of the list, above the built-in ones.',
  ],
  windowsHeading: 'With Windows, or macOS Mojave and earlier',
  windowsSteps: [
    'Install iTunes, or the Apple Devices app on Windows 11, and open it.',
    'Connect the iPhone and click the device icon in the toolbar.',
    'Select Tones in the sidebar, then drag the .m4r file into the tone list.',
    'Click Sync. When it finishes, pick the tone under Settings → Sounds & Haptics → Ringtone on the phone.',
  ],
  phoneHeading: 'With no computer at all',
  phoneSteps: [
    'Install GarageBand from the App Store. It is free and this is the only Apple-supported route that does not involve a cable.',
    'GarageBand does not import .m4r files. Convert your clip to M4A or MP3 first with the audio converter, and save it into Files.',
    'Create an empty Audio Recorder project, open the loop browser (the loop icon), choose Files, and bring the clip in.',
    'Go back to My Songs, press and hold the project, choose Share → Ringtone, name it and tap Export. GarageBand enforces the same 30-second limit and will offer to trim for you.',
  ],
  renameHint:
    'The name shown in the ringtone list is the filename without its extension, so rename the file before you sync if you want something shorter.',
} as const;

export type Ui = Widen<typeof en>;
