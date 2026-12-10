import type { Widen } from '../i18n/ui/en';

/** The stereo-to-mono tool's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'mono',
  /** File-name suffixes for the other modes. Lowercase ASCII and hyphens only. */
  suffixStereo: 'stereo',
  suffixLeft: 'left',
  suffixRight: 'right',
  title: 'Channels',
  titleHint: 'Preview plays the converted version.',
  conversion: 'Conversion',
  modeMono: 'Stereo to mono',
  modeStereo: 'Mono to stereo',
  modeSplit: 'Split the channels',
  thisFile: 'This file',
  reading: 'Reading the channel layout…',
  /** Canvas labels on the downmix report. */
  plotCorrelation: 'Phase correlation over the file',
  plotBands: 'Share of each band that a downmix discards',
  readoutMono:
    'This file is mono, one channel. It can be duplicated into a stereo pair, but that adds structure, not stereo information.',
  readoutStereo:
    'This file is stereo, two channels. It can be folded down to mono, or split so that left and right become separate files.',
  readoutMany:
    'This file has {n} channels. Folding to mono averages all of them; splitting gives you the first two, which are front left and front right.',
  verdictSame:
    'The two channels are all but identical, so folding to mono changes nothing audible and halves the file.',
  verdictNarrow:
    'About {percent}% of this file is difference between the channels. Folding down loses the width and little else.',
  /** {band} carries its unit, such as "2 kHz". */
  verdictCancel:
    '{percent}% of this file lives in the difference between the channels, and the correlation goes negative in places; those passages will partly cancel rather than merely narrow. The {band} band is worst hit.',
  verdictWide:
    '{percent}% of this file lives in the difference between the channels, most of it around {band}. That part disappears in a downmix. Splitting keeps both, or keep one channel instead of averaging.',
  verdictOtherMode:
    '{verdict} Nothing is lost in this mode; the reading describes what folding down would cost.',
} as const;

export type Ui = Widen<typeof en>;
