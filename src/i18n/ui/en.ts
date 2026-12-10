/**
 * Shared English copy: the page chrome and every message the tool runtime shows.
 *
 * This is the source every translation is checked against. Each other language
 * file declares `satisfies SharedStrings`, so a key added here and missing there
 * fails `astro check` rather than showing English on a translated page.
 *
 * Placeholders are written `{name}` and filled by format() in src/lib/i18n.ts.
 * Agent and WebMCP text is not here on purpose: agents read English.
 */
import { CATEGORIES, type ToolCategory } from '../../data/tools';

const categories = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, { name: c.name, blurb: c.blurb }])
) as Record<ToolCategory, { name: string; blurb: string }>;

export const en = {
  site: {
    privacyLine: 'Your file stays on your device. Always.',
    skipLink: 'Skip to the tool',
    homeLabel: 'ihateaudio, home',
  },
  categories,
  header: {
    menuLabel: 'All tools menu',
    allTools: 'All tools',
    loudnessTargets: 'Loudness targets',
    formatGuide: 'Format guide',
    about: 'About',
    menuPrivacy: 'Nothing you open here is uploaded',
    install: 'Install',
    mainNav: 'Main',
  },
  footer: {
    reference: 'Reference',
    loudnessTargets: 'Loudness targets by platform',
    formatGuide: 'Audio format guide',
    privacy: 'Privacy',
    terms: 'Terms',
    support: 'Support',
    about: 'About',
    brokenTitle: 'Something broken?',
    brokenText: 'Tell us and we will fix it.',
    builtBy: 'Built by',
    languages: 'Languages',
  },
  toolPage: {
    breadcrumb: 'Breadcrumb',
    allTools: 'All tools',
    howToUse: 'How to use it',
    howToName: 'How to use the {name}',
    questions: 'Questions',
    worksWellWith: 'Works well with',
    moreIn: 'More in {category}',
    reference: 'Reference',
    loudnessTargets: 'Loudness targets by platform',
    formatGuide: 'Which format should I use?',
    englishOnly: 'in English',
    webBrowser: 'A web browser',
    operatingSystem: 'Any browser',
    features: [
      'Runs entirely in the browser',
      'No file upload',
      'No account required',
      'No file size limit',
    ],
  },
  shell: {
    dropOne: 'Drop an audio file here',
    dropMany: 'Drop your audio files here',
    dropVideo: 'Drop a video or audio file here',
    dropHint: 'or paste one from your clipboard',
    chooseOne: 'Choose file',
    chooseMany: 'Choose files',
    formatsAudio: 'MP3 · WAV · M4A · AAC · OGG · FLAC and more',
    formatsVideo: 'MP4 · MOV · MKV · WEBM · MP3 · WAV and more',
    dismiss: 'Dismiss',
    addFiles: 'Add files',
    addFilesLong: 'Add more files to the ones already loaded',
    clear: 'Clear',
    clearLong: 'Remove file and start over',
    waveform: 'Audio waveform',
    selectionStart: 'Selection start',
    selectionEnd: 'Selection end',
    cutPoints: 'Cut points',
    play: 'Play',
    pause: 'Pause',
    jumpStart: 'Jump to start',
    jumpEnd: 'Jump to end',
    loop: 'Loop playback',
    keysPlay: 'play',
    keysZoom: 'scroll zoom',
    keysCut: 'double-click to cut',
    zoom: 'Zoom',
    zoomOut: 'Zoom out',
    zoomOutTitle: 'Zoom out (-)',
    zoomFitTitle: 'Fit the whole file (0)',
    zoomIn: 'Zoom in',
    zoomInTitle: 'Zoom in (+)',
    zoomSelection: 'Zoom to the selection',
    zoomSelectionTitle: 'Zoom to the selection (S)',
    format: 'Format',
    quality: 'Quality',
    download: 'Download',
    chainLabel: 'Saved. Keep going?',
    dropOverlay: 'Drop the file anywhere',
  },
  conversion: {
    have: 'You have',
    get: 'You will get',
    length: 'Length',
    sampleRate: 'Sample rate',
    channels: 'Channels',
    size: 'Size',
  },
  send: {
    title: 'Getting it under the limit',
    yourLimit: 'Your actual limit',
    waiting: 'Waiting for a file.',
    howToSend: 'How to send it',
    hearFirst: 'Hear it first',
    hearFirstNote:
      'Encodes fifteen seconds at these exact settings, so you can check before committing.',
  },
  runner: {
    busy: 'Working',
    done: 'Done. Listen below, then download.',
    stale: 'Settings changed. Render again to hear them.',
    cancel: 'Cancel',
    again: 'Run again',
  },
  ai: {
    needsDownload: 'This tool needs a {mb} MB download, once',
    runsOnDevice: 'This tool uses AI that runs on your device',
    savedOnce:
      'It is saved afterwards, so this only happens once, and from then on the tool works even with no internet.',
    setUp: 'Set up',
    setUpSize: 'Set up ({mb} MB)',
    settingUp: 'Setting up AI audio studio',
    oneTime:
      'One time only. Nothing is being uploaded: this is the AI model downloading to your device.',
    ready:
      'The AI is ready on your device. It works with no internet, and nothing you open here leaves your browser.',
  },
  stems: {
    playAll: 'Play all stems',
    timeline:
      'Track timeline. Arrow keys move through the audio, Home and End jump to the start and finish.',
    soloHint: 'Solo a track to hear it alone. What you can hear is what gets mixed down.',
    downloadFormat: 'Download format',
    downloadMix: 'Download the mix',
  },
  install: {
    title: 'Keep it on your home screen',
    text: 'Opens like a real app, and every tool still works with no internet.',
    textIos: 'Tap Share, then Add to Home Screen. Every tool keeps working with no internet.',
    install: 'Install',
    notNow: 'Not now',
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

/** The shape every language must fill, with English values widened to string. */
export type SharedStrings = Widen<typeof en>;
