/**
 * Shared English copy: the page chrome and every message the tool runtime shows.
 *
 * This is the source every translation is checked against. Each other language
 * file declares `satisfies SharedStrings`, so a key added here and missing there
 * fails `astro check` rather than showing English on a translated page.
 *
 * Placeholders are written `{name}` and filled by format() in src/lib/i18n.ts.
 */
export const en = {
  site: {
    privacyLine: 'Your file stays on your device. Always.',
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

/** The shape every language must fill, with English values widened to string. */
export type SharedStrings = Widen<typeof en>;
