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
import { AI_ERRORS, ERROR_COPY, ERROR_FIXES } from '../../lib/audio/errors';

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
  home: {
    agentFailed: 'Agent tools could not register',
    agentReady: '{n} agent tools ready',
  },
  runtime: {
    readingFile: 'Reading file',
    readingNamed: 'Reading {name}',
    processing: 'Processing',
    starting: 'Starting',
    encoding: 'Encoding',
    encodingPart: 'Encoding {i} of {n}',
    loadingConverter: 'Loading the converter (one time, ~10 MB)',
    loadingDecoder: 'Loading the {name} decoder (one time, ~10 MB)',
    audioDecoder: 'audio',
    decoding: 'Decoding',
    decodingNamed: 'Decoding {name}',
    preview: 'Preview',
    files: '{n} files',
    mono: 'Mono',
    stereo: 'Stereo',
    aboutSize: 'about {size}',
    notInBrowser: '{format} (not in this browser)',
    cutPoint: 'Cut point {n}',
    removeCutPoint: 'Remove cut point {n}',
    play: 'Play',
    pause: 'Pause',
    runAgain: 'Run again',
    previewOfBitrate: '{kbps}k preview',
  },
  formats: {
    m4rLabel: 'M4R (iPhone ringtone)',
  },
  errors: {
    codes: ERROR_COPY,
    fallbackFix: 'Try reloading the page.',
    fixes: ERROR_FIXES,
    ai: AI_ERRORS,
  },
  aiPanel: {
    checking: 'Checking {file}',
    stored: 'Stored on this device. Next time it starts instantly.',
    running: 'Running on your machine. Nothing is uploaded, which is also why it takes a moment.',
  },
  stemsRuntime: {
    mute: 'Mute {name}',
    solo: 'Solo {name}',
    hearAlone: 'Hear {name} on its own',
    level: '{name} level',
    download: 'Download {name}',
    pauseAll: 'Pause all stems',
    playAll: 'Play all stems',
  },
  sendRuntime: {
    recommended: 'Recommended',
    whatYouHave: 'What you have',
    whatYouWouldSend: 'What you would send',
    nothingFits:
      'Nothing gets this under {budget} without sounding bad. Trimming it first is the better move.',
    theLimit: 'The limit',
    tax: '{name} is {size}, but attachments are encoded on the way out, so the real ceiling is {budget}.',
    alreadyUnder: 'This is already under {budget}.',
    parts: '{n} files, each under {budget}, cut at pauses so none of them opens mid-word.',
    oneFile: 'One file of about {size}, under the {budget} that fits.',
    overBudget: 'over the {budget} that fits',
    smallEnough: 'already small enough',
    soundsLike: 'Sounds like {kind}: {reasons}.',
    notSure: 'Not sure whether this is speech or music, so it is being treated as {kind}.',
    speech: 'speech',
    music: 'music',
    itsMusic: "It's music",
    itsSpeech: "It's speech",
    findingPauses: 'Finding the pauses',
    ranLarger:
      'The encoder ran larger than predicted on this audio, so it comes as {n} files instead of {planned}, each under {budget}.',
    one: 'one',
    previewFailed:
      'That preview could not be decoded back for playback, which does not stop the download from working.',
    hearFirst: 'Hear it first',
    reasons: {
      'short gaps between words': 'short gaps between words',
      'no gaps in the sound': 'no gaps in the sound',
      'a steady beat': 'a steady beat',
      'a bass line': 'a bass line',
      'real stereo width': 'real stereo width',
      'too short to tell': 'too short to tell',
      'too quiet to tell': 'too quiet to tell',
      'not certain': 'not certain',
      'you said so': 'you said so',
    },
    routes: {
      oneFile: 'One file',
      parts: '{n} parts',
      mono: 'mono',
      asIs: 'Send it as it is',
      asIsWhy: 'Already small enough. Nothing needs doing.',
      rough: 'Fits, but this low it will sound rough.',
      onlyWay: 'The only way this fits in one file.',
      instantOne: 'Fits in one file, nothing to download.',
      smaller: 'Smaller, but downloads a converter first.',
      better: 'Sounds better at the same size, after a one-time download.',
      instantParts: 'Nothing to download, but arrives as {n} files.',
      betterParts: 'Sounds better, but arrives as {n} files.',
      noneFit: 'Nothing fits in one file. {n} parts, cut at pauses.',
    },
    destinations: {
      whatsapp: {
        hint: 'WhatsApp caps audio at 16 MB. Past that it has to get smaller, or arrive in pieces.',
        escapeTitle: 'Send it as a document',
        escapeReason: 'Untouched, but arrives as a file card rather than a playable message.',
      },
      discord: {
        hint: "Your cap depends on your Nitro tier and on the server's boost level, so set it first.",
      },
      email: {
        hint: 'Attachments are encoded on the way out, so the real ceiling is about a quarter below the advertised one.',
      },
    },
    ceilings: {
      media: {
        label: 'Sent as audio, 16 MB',
        note: 'The cap on anything that arrives as a message you can tap to play.',
      },
      free: { label: 'Free, 10 MB', note: '' },
      boost2: {
        label: 'Server at boost level 2, 50 MB',
        note: 'A boosted server raises the cap for everyone in it, whether or not they pay.',
      },
      basic: { label: 'Nitro Basic, 50 MB', note: '' },
      boost3: {
        label: 'Server at boost level 3, 100 MB',
        note: 'A boosted server raises the cap for everyone in it, whether or not they pay.',
      },
      nitro: { label: 'Nitro, 500 MB', note: '' },
      gmail: { label: 'Gmail, 25 MB', note: '' },
      outlook: { label: 'Outlook, 20 MB', note: '' },
      work: {
        label: 'A work address, assume 10 MB',
        note: 'Company mail servers are usually stricter than the big providers, and they rarely say so.',
      },
    },
  },
};

/** The shape of a strings table with every literal widened to string, read-only throughout. */
export type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { readonly [K in keyof T]: Widen<T[K]> };

/** The shape every language must fill, with English values widened to string. */
export type SharedStrings = Widen<typeof en>;
