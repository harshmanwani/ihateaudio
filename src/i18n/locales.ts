/**
 * The languages the site is written in.
 *
 * English lives at the root, so every URL that existed before translation still
 * answers. Each other language has its own folder and its own translated slugs,
 * because a Spanish visitor searches "cortar audio", not "audio trimmer".
 *
 * `pt-br` rather than `pt` as the folder: Portugal's Portuguese is different
 * enough to want its own pages one day, and `/pt/` would then be ambiguous.
 */

export type Locale = 'en' | 'es' | 'pt-BR' | 'de' | 'fr';

export interface LocaleMeta {
  code: Locale;
  /** URL folder with its leading slash; empty for English. */
  prefix: '' | '/es' | '/pt-br' | '/de' | '/fr';
  /** Value for hreflang and for <html lang>. */
  hreflang: string;
  /** Value for og:locale. */
  og: string;
  /** The language's name in that language, for the switcher. */
  name: string;
}

export const LOCALES: readonly LocaleMeta[] = [
  { code: 'en', prefix: '', hreflang: 'en', og: 'en_US', name: 'English' },
  { code: 'es', prefix: '/es', hreflang: 'es', og: 'es_ES', name: 'Español' },
  { code: 'pt-BR', prefix: '/pt-br', hreflang: 'pt-BR', og: 'pt_BR', name: 'Português' },
  { code: 'de', prefix: '/de', hreflang: 'de', og: 'de_DE', name: 'Deutsch' },
  { code: 'fr', prefix: '/fr', hreflang: 'fr', og: 'fr_FR', name: 'Français' },
];

/** Every language except English. */
export const TRANSLATED: readonly LocaleMeta[] = LOCALES.filter((l) => l.code !== 'en');

export function metaOf(locale: Locale): LocaleMeta {
  return LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
}

export function prefixOf(locale: Locale): LocaleMeta['prefix'] {
  return metaOf(locale).prefix;
}

/** The language a path belongs to, from its first segment. */
export function localeOf(pathname: string): Locale {
  const first = '/' + (pathname.split('/')[1] ?? '');
  return TRANSLATED.find((l) => l.prefix === first)?.code ?? 'en';
}

/** Locale from a URL folder name such as `pt-br`, or null. */
export function localeFromFolder(folder: string): Locale | null {
  return TRANSLATED.find((l) => l.prefix === `/${folder}`)?.code ?? null;
}
