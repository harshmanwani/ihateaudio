import type { Locale } from '../locales';
import { en, type SharedStrings } from './en';

/**
 * Shared strings per language. A language that is not written yet reads English,
 * which is only ever true on this branch before its file exists: once it does,
 * `satisfies SharedStrings` makes it complete.
 */
const TABLES: Partial<Record<Locale, SharedStrings>> = { en };

export function strings(locale: Locale): SharedStrings {
  return TABLES[locale] ?? en;
}

export { en };
export type { SharedStrings };
