import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The translated pages, read from the content files rather than the built site,
 * so the list exists before the preview server starts. The site renders a page
 * for exactly these files (src/i18n/routes.ts), so the two cannot drift.
 */
const root = process.cwd();

export const LOCALES = [
  { code: 'es', prefix: '/es' },
  { code: 'pt-BR', prefix: '/pt-br' },
  { code: 'de', prefix: '/de' },
  { code: 'fr', prefix: '/fr' },
] as const;

export interface LocalePage {
  locale: string;
  prefix: string;
  englishSlug: string;
  path: string;
}

function slugOf(file: string): string {
  const match = /^\s*slug:\s*['"]([a-z0-9-]+)['"]/m.exec(readFileSync(file, 'utf8'));
  if (!match) throw new Error(`no slug in ${file}`);
  return match[1]!;
}

export const LOCALE_TOOL_PAGES: LocalePage[] = LOCALES.flatMap(({ code, prefix }) => {
  const dir = join(root, 'src', 'i18n', 'tools', code);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.ts'))
    .map((f) => ({
      locale: code,
      prefix,
      englishSlug: f.replace(/\.ts$/, ''),
      path: `${prefix}/${slugOf(join(dir, f))}`,
    }));
});

export const LOCALE_HOMES = LOCALES.filter(({ code }) =>
  existsSync(join(root, 'src', 'i18n', 'home', `${code}.ts`))
).map(({ code, prefix }) => ({ locale: code, path: prefix }));

export const LOCALE_PATHS = [...LOCALE_HOMES.map((h) => h.path), ...LOCALE_TOOL_PAGES.map((p) => p.path)];

/** The translated path of an English tool in one locale, if it has one. */
export function localePathOf(locale: string, englishSlug: string): string | undefined {
  return LOCALE_TOOL_PAGES.find((p) => p.locale === locale && p.englishSlug === englishSlug)?.path;
}
