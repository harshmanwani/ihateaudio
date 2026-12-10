import type { Widen } from '../i18n/ui/en';

/** The voice recorder's own labels. A translation must give every key. */
export const en = {
  /** The download's file name starts with this. Lowercase ASCII and hyphens only. */
  suffix: 'recording',
  stateIdle: 'Nothing recorded yet',
  stateWaiting: 'Waiting for microphone permission',
  stateRecording: 'Recording',
  statePaused: 'Paused',
  statePreparing: 'Preparing the recording',
  stateDone: 'Recorded. Press record again to replace it.',
  startRecording: 'Start recording',
  pause: 'Pause',
  resume: 'Resume',
  stop: 'Stop',
  discardAria: 'Discard this recording and start over',
  discard: 'Discard',
  decodeTitle: 'Too long to open for playback',
  decodeBody:
    'The recording itself is fine and can be downloaded as it was captured. It is only too large to decode into memory on this device, which is what playback, MP3 and WAV all need. Download the original and split it with the audio splitter if you need to edit it.',
  waveformAria: 'Recording waveform',
  play: 'Play',
  jumpToStart: 'Jump to start',
  format: 'Format',
  formatOriginal: 'Original (no re-encode)',
  quality: 'Quality',
  download: 'Download',
  chainLabel: 'Recorded. Clean it up?',
  mono: 'Mono',
  stereo: 'Stereo',
  sizeAbout: 'about {size}',
  blockedTitle: 'Microphone access was blocked.',
  blockedBody:
    'The browser refused the request, either because permission was denied or because it was denied here before and remembered. Click the padlock or camera icon in the address bar, set Microphone to Allow, and reload the page. On macOS also check System Settings → Privacy & Security → Microphone and confirm your browser is listed.',
  notFoundTitle: 'No microphone was found.',
  notFoundBody:
    'The browser could not see any audio input device at all. Plug in a headset or an external microphone, or check your operating system sound settings to confirm an input exists, then try again.',
  inUseTitle: 'The microphone is in use by another application.',
  inUseBody:
    'Something else has taken exclusive control of the device. Typically a video call, a recorder, or audio software. Quit that application completely, rather than just leaving the call, and try again.',
  failedTitle: 'Recording could not start.',
  failedBody:
    'The browser refused the microphone without saying why. Reloading the page clears most transient causes; if it persists, try another browser.',
  insecureTitle: 'This page needs a secure connection.',
  insecureBody:
    'Browsers only release the microphone to pages served over HTTPS, or to localhost during development. Open the https:// version of this address and try again.',
  unsupportedTitle: 'This browser cannot record audio.',
  unsupportedBody:
    'It does not provide the microphone recording APIs this page needs. Current versions of Chrome, Edge, Firefox and Safari all do. Updating, or switching browser, will fix it.',
  recorderBody:
    'The browser accepted the microphone but refused to open a recorder for it. Reload the page and try again.',
  emptyTitle: 'Nothing was recorded.',
  emptyBody:
    'The microphone opened but produced no audio. Check that the right input is selected in your system sound settings and that it is not muted in hardware.',
  encodeTitle: 'The recording could not be encoded.',
  encodeBody:
    'Downloading the original instead always works, since it needs no conversion at all.',
} as const;

export type Ui = Widen<typeof en>;
