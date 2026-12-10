/**
 * One tool's page in one language.
 *
 * `U` is the tool's own label table, taken from `src/tools/<slug>.strings.ts`,
 * so a locale file that misses a label fails `astro check`.
 */
export interface FaqEntry {
  q: string;
  a: string;
}

export interface ToolLocale<U = Record<string, unknown>> {
  /** Translated URL slug: lowercase ASCII and hyphens only. */
  slug: string;
  /** H1 and card name. */
  name: string;
  /** <title>, at most 60 characters. */
  title: string;
  /** Meta description, 70 to 160 characters. */
  description: string;
  /** One line under the H1. */
  tagline: string;
  /** Card blurb on the home page and menus. */
  short: string;
  /** Native search vocabulary, for the on-site search. */
  keywords: string[];
  steps: string[];
  faq: FaqEntry[];
  /** The tool's own labels. */
  ui: U;
  /**
   * The article under the tool, as HTML. Our own content, rendered with set:html.
   * Links to other tools are written as their English path ("/audio-joiner") and
   * rewritten to this language by localizeProseLinks.
   */
  prose: string;
}
