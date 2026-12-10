/**
 * Where each page lives in each language.
 *
 * Built from the locale content files that exist, so a tool with no Spanish file
 * simply has no Spanish URL: nothing links to it, the sitemap omits it, and no
 * hreflang points at a page that is not there.
 */
import { SITE } from '../consts';
import { CATEGORIES, TOOLS, type CategoryMeta, type Tool } from '../data/tools';
import { LOCALES, prefixOf, type Locale } from './locales';
import { strings } from './ui';
import type { ToolLocale } from './tools/types';
import { homeFor } from './home';

const modules = import.meta.glob<{ default: ToolLocale }>('./tools/*/*.ts', {
  eager: true,
});

/** locale → English slug → content. */
const CONTENT = new Map<Locale, Map<string, ToolLocale>>();

for (const [path, mod] of Object.entries(modules)) {
  const match = /\.\/tools\/([^/]+)\/([^/]+)\.ts$/.exec(path);
  if (!match) continue;
  const [, folder, englishSlug] = match;
  const locale = LOCALES.find((l) => l.code === folder)?.code;
  if (!locale || locale === 'en') continue;
  if (!CONTENT.has(locale)) CONTENT.set(locale, new Map());
  CONTENT.get(locale)!.set(englishSlug, mod.default);
}

/** Locales with a home page: its home copy exists and it has at least one tool. */
export function localesWithHome(): Locale[] {
  return LOCALES.filter(
    (l) => l.code === 'en' || (CONTENT.has(l.code) && homeFor(l.code) !== undefined)
  ).map((l) => l.code);
}

export function contentFor(locale: Locale, englishSlug: string): ToolLocale | undefined {
  return CONTENT.get(locale)?.get(englishSlug);
}

/** Every (locale, English slug) pair that has a page, English excluded. */
export function localePages(): { locale: Locale; englishSlug: string; content: ToolLocale }[] {
  const out: { locale: Locale; englishSlug: string; content: ToolLocale }[] = [];
  for (const [locale, map] of CONTENT) {
    for (const [englishSlug, content] of map) out.push({ locale, englishSlug, content });
  }
  return out;
}

export function hasPage(locale: Locale, englishSlug: string | null): boolean {
  if (locale === 'en') return true;
  if (englishSlug === null) return localesWithHome().includes(locale);
  return Boolean(contentFor(locale, englishSlug));
}

/**
 * The path of a page in a language. `null` is the home page. Falls back to the
 * English path when that language has no such page, so a link is never dead.
 */
export function localePath(locale: Locale, englishSlug: string | null): string {
  if (englishSlug === null) {
    return locale === 'en' || !hasPage(locale, null) ? '/' : prefixOf(locale);
  }
  const content = locale === 'en' ? undefined : contentFor(locale, englishSlug);
  return content ? `${prefixOf(locale)}/${content.slug}` : `/${englishSlug}`;
}

/** The English slug behind a translated one, or null. */
export function englishSlugOf(locale: Locale, slug: string): string | null {
  for (const [english, content] of CONTENT.get(locale) ?? []) {
    if (content.slug === slug) return english;
  }
  return null;
}

export interface Alternate {
  hreflang: string;
  href: string;
  locale: Locale;
}

/** hreflang alternates for a page, one per language that has it. */
export function alternatesFor(englishSlug: string | null): Alternate[] {
  return LOCALES.filter((l) => hasPage(l.code, englishSlug)).map((l) => ({
    hreflang: l.hreflang,
    locale: l.code,
    href: new URL(localePath(l.code, englishSlug), SITE.url).href,
  }));
}

/** A registry entry with its visible fields in the given language. */
export function localizeTool(tool: Tool, locale: Locale): Tool {
  const content = locale === 'en' ? undefined : contentFor(locale, tool.slug);
  if (!content) return tool;
  return {
    ...tool,
    name: content.name,
    title: content.title,
    description: content.description,
    tagline: content.tagline,
    short: content.short,
    keywords: content.keywords,
  };
}

export function localizeCategory(category: CategoryMeta, locale: Locale): CategoryMeta {
  const s = strings(locale).categories[category.id];
  return s ? { ...category, name: s.name, blurb: s.blurb } : category;
}

export function localizedCategories(locale: Locale): CategoryMeta[] {
  return CATEGORIES.map((c) => localizeCategory(c, locale));
}

const ENGLISH_SLUGS = new Set(TOOLS.map((t) => t.slug));

/**
 * Points links inside translated prose at the same language. Writers keep the
 * English path ("/audio-joiner"), which is unambiguous; this swaps it for
 * "/es/unir-audio". Reference and legal pages are not translated and keep their
 * English path.
 */
export function localizeProseLinks(html: string, locale: Locale): string {
  return html.replace(/href="\/([a-z0-9-]+)"/g, (whole, slug: string) =>
    ENGLISH_SLUGS.has(slug) ? `href="${localePath(locale, slug)}"` : whole
  );
}
