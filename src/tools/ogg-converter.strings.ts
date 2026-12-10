import type { Widen } from '../i18n/ui/en';

/** The OGG converter's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'ogg',
  action: 'Convert to OGG',
  panelHint:
    'Vorbis sits close to AAC in quality. 128 kbps is the usual choice for game and web audio.',
  title: 'Vorbis output',
  titleHint: 'Bitrate is set in the export bar below.',
  noteTitle: 'The Vorbis encoder loads once',
  noteText:
    'Vorbis has no encoder built into any browser, so the first OGG of your session pulls a converter of about 31 MB from this site. The audio itself never leaves the tab, and every OGG after the first one encodes without any further wait.',
  enginesNote:
    'Game engines are the most common destination for these files. Unity and Godot both accept .ogg directly and will not re-compress it, so what you export here is what ships.',
} as const;

export type Ui = Widen<typeof en>;
