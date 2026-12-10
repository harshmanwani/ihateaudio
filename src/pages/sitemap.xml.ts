import type { APIRoute } from 'astro';
import { TOOLS } from '../data/tools';
import { SITE } from '../consts';
import { prefixOf } from '../i18n/locales';
import {
  alternatesFor,
  localePages,
  localePath,
  localesWithHome,
  type Alternate,
} from '../i18n/routes';

export const prerender = true;

interface Entry {
  path: string;
  priority: string;
  changefreq: string;
  /** The same page in every language that has it; empty for English-only pages. */
  alternates?: Alternate[];
}

/**
 * Hand-built rather than generated from the file tree so priorities reflect
 * what actually matters: the homepage and the tools, then the reference pages
 * that earn links, then the boilerplate.
 */
const entries: Entry[] = [
  { path: '/', priority: '1.0', changefreq: 'weekly', alternates: alternatesFor(null) },
  ...TOOLS.map((tool) => ({
    path: `/${tool.slug}`,
    priority: '0.9',
    changefreq: 'monthly',
    alternates: alternatesFor(tool.slug),
  })),
  // Translated homes and tools. English-only reference pages stay English-only.
  ...localesWithHome()
    .filter((locale) => locale !== 'en')
    .map((locale) => ({
      path: localePath(locale, null),
      priority: '0.9',
      changefreq: 'weekly',
      alternates: alternatesFor(null),
    })),
  ...localePages().map(({ locale, englishSlug }) => ({
    path: localePath(locale, englishSlug),
    priority: '0.8',
    changefreq: 'monthly',
    alternates: alternatesFor(englishSlug),
  })),
  { path: '/loudness-targets', priority: '0.7', changefreq: 'monthly' },
  { path: '/audio-formats', priority: '0.7', changefreq: 'monthly' },
  { path: '/about', priority: '0.4', changefreq: 'yearly' },
  { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms', priority: '0.2', changefreq: 'yearly' },
  { path: '/support', priority: '0.3', changefreq: 'yearly' },
];

const PREFIXES = new Set<string>(
  localesWithHome()
    .filter((locale) => locale !== 'en')
    .map((locale) => prefixOf(locale))
);

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);

  const urls = entries
    .map((entry) => {
      // The same card name Base.astro uses: a translated home is <folder>/home.
      const trimmed = entry.path.replace(/^\//, '');
      const isLocaleHome = PREFIXES.has(entry.path);
      const slug = trimmed === '' ? 'home' : isLocaleHome ? `${trimmed}/home` : trimmed;
      const card = new URL(`/og/${slug}.png`, SITE.url).href;
      // A page with only itself has nothing to declare.
      const links =
        entry.alternates && entry.alternates.length > 1
          ? [
              ...entry.alternates.map(
                (alt) =>
                  `\n    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}"/>`
              ),
              `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${
                entry.alternates.find((alt) => alt.locale === 'en')!.href
              }"/>`,
            ].join('')
          : '';
      return `  <url>
    <loc>${new URL(entry.path, SITE.url).href}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${links}
    <image:image>
      <image:loc>${card}</image:loc>
    </image:image>
  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
