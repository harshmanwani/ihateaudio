import type { Widen } from '../i18n/ui/en';

/** The video-to-audio extractor's own labels. A translation must give every key. */
export const en = {
  /** Added to the download's file name. Lowercase ASCII and hyphens only. */
  suffix: 'audio',
  action: 'Extract audio',
  dropTitle: 'Drop a video file here',
  dropHint: 'only the soundtrack is read, the picture is ignored',
  panelHint:
    'Only the soundtrack is read, the picture is discarded. The output length matches the video exactly.',
  title: 'Extraction',
  titleHint: 'The picture is ignored; only the audio track is read.',
  noteTitle: 'Most videos need no converter download',
  noteText:
    "MP4, M4V, MOV and WEBM are read by the browser's own media engine, so their soundtracks are extracted instantly. MKV, AVI, WMV and FLV are not, and neither are MP4 files whose audio is AC-3 or DTS, for those, the audio converter loads a fuller decoder on demand.",
  pickNote:
    'Pick MP3 for something you just want to listen to, or WAV if the audio is going into an editor next. Both write without any download.',
} as const;

export type Ui = Widen<typeof en>;
