import { LOCALES, type Locale } from '../locales';
import { en, type SharedStrings } from './en';

/**
 * Shared strings per language, from src/i18n/ui/<locale>.ts. Each file is
 * `export default { … } satisfies SharedStrings`, so a missing key fails
 * `astro check`. A language with no file reads English.
 */
const modules = import.meta.glob<{ default: SharedStrings }>('./*.ts', { eager: true });

const TABLES: Partial<Record<Locale, SharedStrings>> = { en };
for (const [path, mod] of Object.entries(modules)) {
  const name = /\.\/([^/]+)\.ts$/.exec(path)?.[1];
  const locale = LOCALES.find((l) => l.code === name)?.code;
  if (locale && locale !== 'en' && mod.default) TABLES[locale] = mod.default;
}

export function strings(locale: Locale): SharedStrings {
  return TABLES[locale] ?? en;
}

export { en };
export type { SharedStrings };
