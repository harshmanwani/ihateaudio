import type { Widen } from '../i18n/ui/en';

/** The audio compressor's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'smaller',
  action: 'Download smaller file',
  dropTitle: 'Drop the file that is too big',
  dropHint: 'any size. There is no upload to limit',
  title: 'Size settings',
  titleHint: 'Bitrate is the lever that changes the byte count.',
  waiting: 'Waiting for a file.',
  targetBitrate: 'Target bitrate',
  sampleRate: 'Sample rate',
  keepOriginal: 'Keep original',
  rate48000: '48 kHz, video and broadcast',
  rate44100: '44.1 kHz. CD standard',
  rate32000: '32 kHz. FM-radio range',
  rate22050: '22.05 kHz, acceptable for voice',
  rate16000: '16 kHz, wideband speech',
  rate11025: '11.025 kHz, very rough',
  rate8000: '8 kHz, telephone quality',
  channels: 'Channels',
  unchanged: 'Unchanged',
  mono: 'Mono',
  originalFile: 'Original file',
  projectedOutput: 'Projected output',
  saved: 'Saved',
  byteNote:
    'Sample rate and channel count do not change the byte count of a lossy file, the bitrate alone decides that. What they change is how much the encoder has to describe with those bytes, which is why a mono 16 kHz voice recording sounds far better at 64 kbps than a stereo 44.1 kHz one does.',
  /** Canvas labels on the size plot. */
  plotSize: 'Output size',
  plotBitrate: 'bitrate, kbps',
  plotOriginal: 'Original',
  mailServer: 'Mail server',
  /** {rate} is in kHz; {channels} is sourceMono or sourceStereo. */
  sourceInfo: 'Source: {rate} kHz, {channels}.',
  sourceMono: 'mono',
  sourceStereo: 'stereo',
  limitAttached: '{label} {nominal} ({limit} once attached)',
  fitsUpTo: '{name}: up to {kbps} kbps',
  outOfReach: '{name}: out of reach at any bitrate, the file is too long',
  fitsSummary: 'Highest setting that still fits: {lines}.',
  underEvery:
    'This file is already under every common sharing limit, so choose on quality rather than size.',
  aboutSize: 'about {size}',
  smaller: '{n}% smaller',
  same: 'about the same',
  larger: '{n}% larger',
} as const;

export type Ui = Widen<typeof en>;
