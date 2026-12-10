/**
 * Home page copy by language. A language has a home page when it has this file
 * and at least one translated tool.
 */
import { LOCALES, type Locale } from '../locales';
import { en, type HomeCopy } from './en';

const modules = import.meta.glob<{ default: HomeCopy }>('./*.ts', { eager: true });

const HOMES = new Map<Locale, HomeCopy>([['en', en]]);
for (const [path, mod] of Object.entries(modules)) {
  const match = /\.\/([^/]+)\.ts$/.exec(path);
  if (!match || match[1] === 'en' || match[1] === 'index') continue;
  // Files are named by locale code, as the tool folders are: es.ts, pt-BR.ts.
  const locale = LOCALES.find((l) => l.code === match[1])?.code;
  if (locale && mod.default) HOMES.set(locale, mod.default);
}

export function homeFor(locale: Locale): HomeCopy | undefined {
  return HOMES.get(locale);
}
