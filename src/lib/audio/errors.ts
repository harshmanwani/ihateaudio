/**
 * Every failure a tool can surface, with copy attached.
 *
 * Real audio files break in strange ways — variable-bitrate MP3s with bad
 * headers, DRM'd M4A from iTunes, four-hour Zoom recordings, WhatsApp Opus in
 * exotic configurations. A tool that says exactly what went wrong beats a tool
 * that spins forever, so every throw site uses one of these.
 */
import { describeError, type DiagnosticProps } from './diagnose';
import { format, t, type Params } from '../i18n';

export type AudioErrorCode =
  | 'unsupported-format'
  | 'decode-failed'
  | 'drm-protected'
  | 'empty-file'
  | 'too-large'
  | 'too-long'
  | 'out-of-memory'
  | 'no-audio-track'
  | 'encode-failed'
  | 'ffmpeg-load-failed'
  | 'ffmpeg-unsupported'
  | 'model-load-failed'
  | 'cancelled'
  | 'unknown-error';

export class AudioError extends Error {
  readonly code: AudioErrorCode;
  /** What the user should actually do next. Rendered under the message. */
  readonly fix: string;
  /**
   * Facts about the failure for the error report, from diagnose.ts: never
   * the file's name, size or content. Shown to nobody.
   */
  detail?: DiagnosticProps;
  /** Set when the fix came from the strings table, so it can be translated. */
  fixKey?: KeyedFix;

  constructor(code: AudioErrorCode, message: string, fix: string) {
    super(message);
    this.name = 'AudioError';
    this.code = code;
    this.fix = fix;
  }
}

/**
 * The English copy. The shared strings table (src/i18n/ui/en.ts) reads it from
 * here, so the English text has one home and the browser bundle does not carry
 * the whole table.
 */
export const ERROR_COPY: Record<AudioErrorCode, { message: string; fix: string }> = {
    'unsupported-format': {
      message: "This browser can't read that file type.",
      fix: 'Try converting it to MP3 or WAV first, or open this page in Chrome or Firefox.',
    },
    'decode-failed': {
      message: "The file couldn't be decoded.",
      fix: 'It may be corrupted or only partly downloaded. Try re-exporting or re-downloading the original.',
    },
    'drm-protected': {
      message: 'This file is copy-protected.',
      fix: 'Purchased iTunes and Apple Music tracks are encrypted and cannot be edited by any browser tool.',
    },
    'empty-file': {
      message: 'That file is empty.',
      fix: 'Check the file transferred completely, then drop it again.',
    },
    'too-large': {
      message: 'That file is too large for this device.',
      fix: 'Phones run out of memory faster than laptops. Try a shorter file, or the same file on a desktop.',
    },
    'too-long': {
      message: 'That recording is too long to hold in memory.',
      fix: 'Split it into shorter parts first, then process each part.',
    },
    'out-of-memory': {
      message: 'The browser ran out of memory.',
      fix: 'Close other tabs and try again, or use a shorter file.',
    },
    'no-audio-track': {
      message: "That file doesn't contain any audio.",
      fix: 'If it is a video, check it actually has a soundtrack.',
    },
    'encode-failed': {
      message: 'Something went wrong while writing the output file.',
      fix: 'Try a different output format — WAV is the most reliable.',
    },
    'ffmpeg-load-failed': {
      message: "The converter couldn't load.",
      fix: 'Check your connection and reload the page. Nothing is uploaded — only the converter code is downloaded.',
    },
    'ffmpeg-unsupported': {
      message: "This browser can't run the converter this format needs.",
      fix: 'MP3 and WAV work here without it. For other formats, use a current Chrome, Firefox, Edge or Safari.',
    },
    'model-load-failed': {
      message: "The AI model couldn't load.",
      fix: 'Check your connection and reload the page. Nothing is uploaded — only the model is downloaded.',
    },
    cancelled: {
      message: 'Cancelled.',
      fix: 'Nothing was changed.',
    },
    'unknown-error': {
      message: 'Something went wrong processing that file.',
      fix: 'Try a different file, or reload the page and try once more.',
    },
  };

/** Fixes that replace the standard one at a particular throw site. */
export const ERROR_FIXES = {
    lowMemory:
      'This device has too little memory for the converter. MP3 and WAV work here without it.',
    iosVersion:
      'The converter needs iOS 16.4 or later. MP3 and WAV work on this iPhone without it.',
    converterStalled:
      'The converter download stopped. Check your connection and press the button again. Nothing is uploaded — only the converter code is downloaded.',
    converterWontStart:
      'The converter downloaded but will not start on this device. MP3 and WAV work without it.',
    converterDidNotStart:
      'The converter downloaded but did not start. Press the button again to retry: it will not download again. MP3 and WAV work without it.',
    mp3EncoderLoad:
      'The MP3 encoder failed to load. Check your connection and reload, or export as WAV instead.',
    wavTooBig: 'WAV files cannot exceed 4 GB. Export as MP3, or split the file first.',
    aacLoad:
      'The AAC encoder failed to load. Check your connection and press the button again, or choose MP3 instead.',
    browsersCantDecode:
      "Browsers can't decode .{ext} directly. Use the audio converter, which loads a fuller decoder on demand.",
    browserCouldNotDecode:
      'This browser could not decode this .{ext} file. Open it in Chrome or Firefox on a computer, or convert it to MP3 first.',
    tooLongForDevice:
      'This device can hold about {canHold} minutes of this file at once, and it is {minutes} minutes long. Split it into shorter parts first.',
    overBudget:
      'This would not come in under {size} at these settings. Lower the bitrate or pick a smaller format.',
  };

/**
 * The copy also lives in the shared strings table, so a translated page can show it
 * in its own language. The error object itself always carries English: logs,
 * agents and the error report read that, never the visitor's language.
 */
type FixTable = typeof ERROR_FIXES;
export type FixKey = keyof FixTable;

/** A fix from the table, by key, with values to fill in. */
export interface KeyedFix {
  key: FixKey;
  params?: Params;
}

/** Builds a known error with its standard copy, optionally overriding the fix. */
export function audioError(
  code: AudioErrorCode,
  fix?: string | KeyedFix,
  detail?: DiagnosticProps
): AudioError {
  const copy = ERROR_COPY[code];
  const keyed = typeof fix === 'object' ? fix : undefined;
  const fixText = keyed
    ? format(ERROR_FIXES[keyed.key], keyed.params)
    : typeof fix === 'string'
      ? fix
      : copy.fix;
  const error = new AudioError(code, copy.message, fixText);
  if (keyed) error.fixKey = keyed;
  if (detail) error.detail = detail;
  return error;
}

interface ErrorTable {
  errors: {
    codes: Partial<Record<AudioErrorCode, { message: string; fix: string }>>;
    fixes?: Partial<Record<string, string>>;
  };
}

/**
 * What to show for an error in the page's language. A fix written as free text
 * at the throw site stays as written; a keyed fix and the standard copy come
 * from the table.
 */
export function errorCopy(error: AudioError, table: ErrorTable): { message: string; fix: string } {
  const copy = table.errors.codes[error.code];
  const message = copy?.message ?? error.message;
  if (error.fixKey) {
    const template = table.errors.fixes?.[error.fixKey.key];
    return { message, fix: template ? format(template, error.fixKey.params) : error.fix };
  }
  const standard = ERROR_COPY[error.code].fix;
  return { message, fix: error.fix === standard ? (copy?.fix ?? standard) : error.fix };
}

/** Failures in the AI tools that are not AudioErrors, in English. */
export const AI_ERRORS = {
    denoiseSilence:
      'The denoiser produced silence rather than cleaned audio, so nothing was changed. This is a fault in the tool, not in your file.',
    separationStalled:
      'Separation stopped responding partway through. On a long track this is almost always the browser running out of memory. Try a shorter section, or close other tabs and start again.',
    engineNoStart:
      'The AI engine did not start. This is usually memory pressure or an extension blocking WebAssembly. Close other tabs and try again.',
    engineFailed: 'The AI engine failed to start.',
    handBackFailed: 'The separated audio could not be handed back from the worker.',
    transcriberFailed: 'The transcriber failed to start.',
    checksum: '{file} did not download correctly (checksum mismatch). Check your connection and try again.',
    stemEncode: 'Could not encode that stem.',
    stemMix: 'Could not mix those stems down.',
    outOfMemory:
      'Ran out of memory partway through. This track is long enough that the browser could not hold it all. Try a shorter section, or close other tabs.',
    wasmBlocked:
      'The AI engine could not start in this browser. It needs WebAssembly, which every current browser has, so this is usually an extension blocking it.',
    separationFailed: 'Separation failed. Try again, or try a shorter section.',
    transcriptionFailed: 'Transcription failed. Try again, or try a shorter file.',
    download: 'Could not download {file} (HTTP {status}). Check your connection and try again.',
    denoiserLoad: 'Could not load the denoiser (HTTP {status}). Check your connection and try again.',
    nothingAudible: 'Nothing is audible to mix down. Turn at least one stem back on.',
  };

export type AiErrorKey = keyof typeof AI_ERRORS;

/**
 * An Error whose message is English, for logs and the error report, and which
 * carries the key to show it in the page's language.
 */
export class KeyedError extends Error {
  constructor(
    readonly copyKey: AiErrorKey,
    readonly params?: Params,
    /** A library's own words, English, kept for the error report only. */
    detail?: string
  ) {
    super(format(AI_ERRORS[copyKey], params) + (detail ? ` (${detail})` : ''));
  }
}

/** An error's message in the page's language, or `fallback` for a non-Error. */
export function shownMessage(error: unknown, fallback: AiErrorKey): string {
  if (error instanceof KeyedError) return t(`errors.ai.${error.copyKey}`, error.params);
  if (error instanceof AudioError) {
    const shown = t(`errors.codes.${error.code}.message`);
    return shown.startsWith('errors.') ? error.message : shown;
  }
  return error instanceof Error ? error.message : t(`errors.ai.${fallback}`);
}

/** Normalises anything thrown into an AudioError so the UI can always render it. */
export function toAudioError(err: unknown): AudioError {
  if (err instanceof AudioError) return err;

  // The AI tools and fetch stop on an aborted signal by throwing AbortError,
  // which is a cancel the visitor asked for, not a failure. Matched by name:
  // older Safari does not make DOMException an Error, and some libraries throw a
  // plain Error named this way. TimeoutError stays a failure, since nobody
  // pressed anything.
  if ((err as { name?: unknown } | null)?.name === 'AbortError') {
    return audioError('cancelled');
  }

  const text = err instanceof Error ? err.message : String(err);
  // What the error report may say about it; see diagnose.ts.
  const detail = describeError(err);

  // Browsers report OOM inconsistently; these are the observed shapes.
  if (/allocation|out of memory|Array buffer allocation/i.test(text)) {
    return audioError('out-of-memory', undefined, detail);
  }
  // Matched by name as well as wording. Safari rejects decodeAudioData with an
  // EncodingError whose whole message is "Decoding failed", which the Chromium
  // and Firefox wordings missed, so a file Safari could not decode was reported
  // as one of our own crashes (see decodeOn in decode.ts for the other half).
  if (
    (err as { name?: unknown } | null)?.name === 'EncodingError' ||
    /EncodingError|Unable to decode|decodeAudioData|Decoding failed/i.test(text)
  ) {
    return audioError('decode-failed', undefined, detail);
  }

  // The AI tools fetch their runtime the first time they are used, and a failure
  // there says nothing about the file. Left unrecognised it became
  // 'unknown-error', whose copy tells the visitor to try a different file — advice
  // that cannot work, because every file fails identically until the runtime
  // loads. The three engine wordings for a failed dynamic import, transformers.js
  // reporting a weight it could not find, and our own worker fallback.
  if (
    /dynamically imported module|Importing a module script failed|Could not locate file|failed to start/i.test(
      text
    )
  ) {
    return audioError('model-load-failed', undefined, detail);
  }

  // Anything that reaches here is unrecognised, which in practice means one of
  // our own bugs. It must not borrow 'decode-failed': that code is the signal
  // for "the file is broken", and folding crashes into it made the two
  // indistinguishable in analytics. The error's type and its scrubbed message
  // go with it, because the code alone cannot say which bug it was.
  return audioError('unknown-error', undefined, detail);
}
