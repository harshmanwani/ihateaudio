import type { APIRoute } from 'astro';
import { TOOLS, getTool } from '../data/tools';
import { prefixOf } from '../i18n/locales';
import { homeFor } from '../i18n/home';
import { localePages, localesWithHome, localizeCategory } from '../i18n/routes';
import { CATEGORIES } from '../data/tools';
import { strings } from '../i18n/ui';
import { format } from '../lib/i18n';

export const prerender = true;

/**
 * What scripts/generate-og-images.mjs needs to draw the translated social
 * cards: one entry per translated page, named the way Base.astro names its
 * og:image (`<folder>/<slug>.png`, `<folder>/home.png`). Build input only.
 */
export const GET: APIRoute = () => {
  const homes = localesWithHome()
    .filter((locale) => locale !== 'en')
    .map((locale) => {
      const home = homeFor(locale)!;
      return {
        kind: 'home',
        file: `${prefixOf(locale).slice(1)}/home.png`,
        eyebrow: format(home.toolCount, { n: TOOLS.length }),
        title: home.h1,
        summary: strings(locale).site.privacyLine,
      };
    });

  const tools = localePages().map(({ locale, englishSlug, content }) => {
    const tool = getTool(englishSlug);
    const category = CATEGORIES.find((c) => c.id === tool.category)!;
    return {
      kind: 'tool',
      slug: englishSlug,
      category: tool.category,
      file: `${prefixOf(locale).slice(1)}/${content.slug}.png`,
      eyebrow: localizeCategory(category, locale).name,
      title: content.name,
      summary: content.short,
    };
  });

  return new Response(JSON.stringify([...homes, ...tools], null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
