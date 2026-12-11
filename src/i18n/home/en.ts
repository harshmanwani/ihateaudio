/**
 * The home page's copy, in English. A translation is a file beside this one,
 * typed by `HomeCopy`, so a missing key fails `astro check`.
 */
import type { Widen } from '../ui/en';
import { SITE } from '../../consts';

export const en = {
  /** <title>, at most 60 characters. */
  title: 'ihateaudio: Free Audio Tools That Run in Your Browser',
  /** Meta description, 70 to 160 characters. */
  description: SITE.description,
  crosspromo: 'Need to edit video? Try {site}',
  h1: 'Audio editing is miserable. We make it less so.',
  lede: '{n} tools that run right here in your browser. Drop a file in, get it back fixed. No uploads, no signup, everything free.',
  /** The hero's link to the Claude connector listing. Plain text, no markup. */
  claude: 'Using Claude? Add these tools as a connector',
  searchPlaceholder: 'Search {n} tools…',
  searchLabel: 'Search tools',
  filterLabel: 'Filter tools by category',
  all: 'All',
  searchEmpty: 'Nothing there. Try “trim”, “mp4 to mp3”, “louder” or “ringtone”.',
  toolCount: '{n} tools',
  itemListName: 'Free browser audio tools',
  trust: {
    heading: 'Your audio never leaves your device.',
    lede: 'Every tool here works inside your browser, on your own device. You do not have to take that on faith. It takes about thirty seconds to check, and we would rather you did.',
    steps: [
      {
        title: 'Drop your file in',
        body: 'It gets read straight off your device. Nothing to transfer, no queue to wait in, no size cap. A two hour recording opens about as fast as your device can read it.',
      },
      {
        title: 'Do the thing',
        body: 'Your browser has had a proper audio engine inside it for years, the same one running web games and video calls. We just gave it a decent set of buttons. Your device does the work, so nothing is waiting on a server somewhere.',
      },
      {
        title: 'Take it and go',
        body: 'The finished file is written by the same page and lands in your downloads. Close the tab and every trace of your audio is gone with it. That is the whole lifecycle.',
      },
    ],
    facts: [
      {
        title: 'Zero uploads, checkable',
        body: 'Watch your network tab while you work. Not one request carries your file anywhere.',
      },
      {
        title: 'Fine on airplane wifi',
        body: 'Load a tool, go offline, keep working. No upload site on earth can pull that off.',
      },
      {
        title: 'Nothing to sign into',
        body: 'No accounts exist here at all, so there is no password, profile or mailing list to end up somewhere it should not.',
      },
    ],
    cared: {
      title: 'Built like someone cared',
      body: 'We spent an unreasonable number of hours on things like waveform accuracy so you would never have to think about them.',
      about: 'What went into it',
      and: 'and',
      privacy: 'what we do with your data',
    },
  },
  faqHeading: 'Common questions',
  faq: [
  {
    q: 'Is this actually free, or is there a catch?',
    a: "Actually free. No trial that runs out, no \u201cpro\u201d tier hiding the good stuff, no watermark on your file, no daily limit, no account. You will not be asked for an email. There is genuinely nothing to upgrade to.",
  },
  {
    q: 'Does my file get uploaded somewhere?',
    a: 'Nope. Your browser reads the file straight off your device and does all the work there. You do not have to trust us on this either: open your network tab while you edit, or flip on airplane mode after the page loads. Everything keeps working, because there was never anything on the other end.',
  },
  {
    q: 'How big a file can I throw at it?',
    a: 'There is no limit we set, because there is no upload to cap. The real ceiling is your own device: roughly 40 minutes of audio at once on a phone, a few hours on a laptop. If your file is too big, the tool says so up front instead of dying halfway through.',
  },
  {
    q: 'Which formats work?',
    a: 'MP3, WAV, M4A, AAC, OGG, Opus, FLAC and WebM all open straight away. WMA, AIFF and other oddballs go through the converter, which grabs a fuller decoder the first time you need it. Video files work too if you just want the audio out of them.',
  },
  {
    q: 'Can I use this on my phone?',
    a: 'Yes, and it is built for it. Every control is thumb-sized, the waveform takes touch drags properly, and the ringtone makers assume you are on the phone you want the ringtone on. It also installs to your home screen if you want it there.',
  },
  {
    q: 'Does it work offline?',
    a: 'Once you have loaded a page, yes. Take it on a plane, use it on hotel wifi that barely works, whatever. The one exception is the format converter, which needs a single download the first time you ask for something unusual.',
  },
  {
    q: 'Why should I believe the no-upload thing?',
    a: 'Because you can check it in about thirty seconds and you do not need to take our word for anything. Open your browser tools, watch the network, and edit a file. Nothing leaves. Then pull your wifi and keep editing. No site that uploads your audio can do that.',
  },
],
};

export type HomeCopy = Widen<typeof en>;
