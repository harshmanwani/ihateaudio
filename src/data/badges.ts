/**
 * Directory badges: the "Featured on" strip at the bottom of the homepage.
 *
 * Most free launch directories grant the listing (and the dofollow link back)
 * only while their badge sits on our homepage, and they verify it by fetching
 * the page and looking for their own URLs. So the strip is server-rendered
 * HTML, never injected by script: a verifier that does not run JavaScript has
 * to find the anchor and the image in the raw response.
 *
 * Learned on Supercut and SuperMailOS, worth knowing before changing this:
 *
 *  1. Keep `href` and the image URL exactly as the directory hands them out.
 *     ScrollLaunch, LaunchPact and Startup Fame grep for their own image URL, so
 *     a proxied or self-hosted copy fails the check even though it is visible.
 *  2. Some directories require rel to be exactly "noopener": "noreferrer" hides
 *     the Referer they attribute with. Never add nofollow, sponsored or ugc; the
 *     dofollow link is the whole point of the trade.
 *  3. Every badge image host must be in img-src in public/_headers, or the CSP
 *     blocks it and the strip shows broken images. scripts/check-csp.mjs fails
 *     the build when one is missing.
 *  4. A platform that publishes an exact snippet (an anchor with inline styles,
 *     or specific attributes) goes in `exactHtml`, rendered byte for byte.
 *
 * Only add a badge once the listing is live. An empty list renders nothing, so
 * the homepage never shows a "Featured on" heading with no proof under it.
 *
 * TO ADD ONE: append here, add the image host to img-src, rebuild.
 */

interface BadgeBase {
  /** Short id, also used as a stable key. */
  id: string;
  /** Display name, used for the alt text and the title. */
  platform: string;
  /** Day the listing went live, YYYY-MM-DD. */
  since: string;
}

export interface ImageBadge extends BadgeBase {
  kind: 'image';
  /** The listing page the badge links to, exactly as the directory gives it. */
  href: string;
  /** The directory's own badge image URL, exactly as given. */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Override the default rel of "noopener" when a directory asks for another. */
  rel?: string;
}

export interface HtmlBadge extends BadgeBase {
  kind: 'html';
  /** The directory's snippet, rendered verbatim. */
  exactHtml: string;
}

export type DirectoryBadge = ImageBadge | HtmlBadge;

export const DIRECTORY_BADGES: DirectoryBadge[] = [
  {
    // Free listing in exchange for this link on the homepage; "Verify" on their
    // side fetches the page and looks for it. Their snippet, byte for byte.
    kind: 'html',
    id: 'twelvetools',
    platform: 'Twelve Tools',
    since: '2026-10-13',
    exactHtml:
      '<a href="https://twelve.tools" target="_blank"><img src="https://twelve.tools/badge1-light.svg" alt="Featured on Twelve Tools" width="148" height="40"></a>',
  },
  /*
   * The five below went up on 10 Dec 2026, before their listings were live: each
   * of these directories checks for the badge first and publishes second. Until
   * a directory publishes, its link leads to a page that is not there yet. If a
   * listing is refused or abandoned, delete its entry here and its host from
   * img-src rather than leave a badge that points nowhere.
   */
  {
    // Free row in the directory, dofollow, granted while this links to /startups.
    // "Verify now" on their submit form fetches the homepage and looks for it.
    kind: 'html',
    id: 'launchpact',
    platform: 'LaunchPact',
    since: '2026-12-10',
    exactHtml:
      '<a href="https://www.launchpact.io/startups?utm_source=badge&utm_medium=embed&utm_campaign=directory-badge" target="_blank" rel="noopener noreferrer"><img src="https://www.launchpact.io/badge-listed.png" alt="Listed on LaunchPact" width="180" height="60" /></a>',
  },
  {
    // Free launch, scheduled for the week of 3 May 2027 (the first free week with
    // a slot). Their rules: do not change the href or the img src, and rel is
    // "noopener" only. They fetch the homepage weekly; the product page link is
    // dofollow only while this is found.
    kind: 'html',
    id: 'scrolllaunch',
    platform: 'ScrollLaunch',
    since: '2026-12-10',
    exactHtml:
      '<a href="https://www.scrolllaunch.com/products/ihateaudio?ref=badge" target="_blank" rel="noopener"><img src="https://www.scrolllaunch.com/api/badge/ihateaudio" alt="Featured on ScrollLaunch" width="220" height="48" loading="lazy" /></a>',
  },
  {
    // Free pass: a permanent listing page with a nofollow link, activated by
    // "Verify badge" in their dashboard. Kept for the listing, not for the link.
    kind: 'html',
    id: 'launchbuff',
    platform: 'LaunchBuff',
    since: '2026-12-10',
    exactHtml:
      '<a href="https://launchbuff.com/products/ihateaudio-c4x8db" target="_blank" rel="noopener noreferrer" title="Featured on LaunchBuff"><img src="https://launchbuff.com/badge-featured-dark.svg" alt="Featured on LaunchBuff" width="256" height="80" /></a>',
  },
  {
    // The free "Verified" plan: their bot checks for this, then a person reviews
    // the listing (about 7 days). Their snippet carries no rel.
    kind: 'html',
    id: 'startupfame',
    platform: 'Startup Fame',
    since: '2026-12-10',
    exactHtml:
      '<a href="https://startupfa.me/s/ihateaudio?utm_source=ihateaudio.com" target="_blank"><img src="https://startupfa.me/badges/featured-badge.webp" alt="ihateaudio - Featured on Startup Fame" width="171" height="54" /></a>',
  },
  {
    // Free launch: they look for a link to /p/ihateaudio in the raw HTML, daily.
    // Publishing also needs 3 upvotes and 1 comment from the owner's account on
    // that week's launches, which is the owner's to do. The light theme of their
    // own snippet.
    kind: 'html',
    id: 'whatisnewtoday',
    platform: 'What\u2019s New Today',
    since: '2026-12-10',
    exactHtml:
      '<a href="https://whatisnew.today/p/ihateaudio?ref=badge"><img src="https://whatisnew.today/badge/ihateaudio.svg?theme=light" alt="ihateaudio on What\u2019s New Today" width="172" height="40"></a>',
  },
];
