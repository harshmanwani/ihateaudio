import { test, expect } from '@playwright/test';
import { TOOLS } from '../../src/data/tools';
import { en } from '../../src/i18n/ui/en';
import es from '../../src/i18n/ui/es';
import de from '../../src/i18n/ui/de';
import { LOCALES, LOCALE_HOMES, LOCALE_TOOL_PAGES, localePathOf } from './locales';

const SITE = 'https://ihateaudio.com';
const HREFLANG: Record<string, string> = { es: 'es', 'pt-BR': 'pt-BR', de: 'de', fr: 'fr' };
const ENGLISH_TOOL_PATHS = new Set(TOOLS.map((tool) => `/${tool.slug}`));
const OTHER_PREFIXES = (own: string) =>
  LOCALES.map((l) => l.prefix).filter((prefix) => prefix !== own);

/** Parse the alternates from raw HTML: faster than a browser for 200 pages. */
function alternatesOf(html: string): Map<string, string> {
  const found = new Map<string, string>();
  for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)) {
    found.set(m[1]!, m[2]!);
  }
  return found;
}

test.describe('every translated page', () => {
  for (const { code, prefix } of LOCALES) {
    const pages = [
      ...LOCALE_HOMES.filter((h) => h.locale === code).map((h) => ({ path: h.path, tool: null as string | null })),
      ...LOCALE_TOOL_PAGES.filter((p) => p.locale === code).map((p) => ({ path: p.path, tool: p.englishSlug })),
    ];

    test(`${code}: language, alternates and structured data`, async ({ request }) => {
      test.skip(pages.length === 0, `no ${code} pages yet`);
      const titles = new Map<string, string>();
      const descriptions = new Map<string, string>();

      for (const { path, tool } of pages) {
        const response = await request.get(path);
        expect(response.status(), path).toBe(200);
        const html = await response.text();

        expect(html, `${path} lang`).toContain(`<html lang="${HREFLANG[code]}"`);

        // Five languages plus x-default, each a page that exists, and the
        // same set on every page of the group so the links are reciprocal.
        const alternates = alternatesOf(html);
        expect([...alternates.keys()].sort(), `${path} hreflang set`).toEqual(
          ['de', 'en', 'es', 'fr', 'pt-BR', 'x-default']
        );
        expect(alternates.get(HREFLANG[code]!), `${path} lists itself`).toBe(`${SITE}${path}`);
        const english = tool ? `${SITE}/${tool}` : `${SITE}/`;
        expect(alternates.get('x-default'), `${path} x-default`).toBe(english);
        for (const [lang, href] of alternates) {
          if (lang === 'x-default') continue;
          const target = await request.get(href.replace(SITE, '') || '/');
          expect(target.status(), `${path} -> ${lang}`).toBe(200);
          const back = alternatesOf(await target.text());
          expect(back.get(HREFLANG[code]!), `${href} does not list ${path} back`).toBe(`${SITE}${path}`);
        }

        // Unique titles and descriptions inside the locale.
        const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
        const description = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
        expect(titles.get(title), `${path} repeats a title`).toBeUndefined();
        expect(descriptions.get(description), `${path} repeats a description`).toBeUndefined();
        titles.set(title, path);
        descriptions.set(description, path);

        if (!tool) continue;
        const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
          .map((m) => JSON.parse(m[1]!))
          .flat();
        const types = blocks.map((b) => b['@type']);
        for (const type of ['SoftwareApplication', 'HowTo', 'FAQPage', 'BreadcrumbList']) {
          expect(types, `${path} ${type}`).toContain(type);
        }
        for (const block of blocks.filter((b) => ['SoftwareApplication', 'HowTo', 'FAQPage'].includes(b['@type']))) {
          expect(block.inLanguage, `${path} ${block['@type']}`).toBe(HREFLANG[code]);
        }
      }
    });

    test(`${code}: enough text, and links stay in the language`, async ({ page }) => {
      test.skip(pages.length === 0, `no ${code} pages yet`);
      for (const { path, tool } of pages) {
        await page.goto(path);
        if (tool) {
          const words = (await page.locator('main').innerText()).split(/\s+/).filter(Boolean).length;
          expect(words, `${path} is too thin`).toBeGreaterThan(450);
        }

        // Tool and home links outside the language switcher stay in this locale.
        const hrefs = await page
          .locator('a[href]')
          .evaluateAll((links) =>
            links.filter((a) => !a.closest('[data-languages]')).map((a) => a.getAttribute('href') ?? '')
          );
        const strays = hrefs
          .map((href) => href.replace(SITE, '').split(/[?#]/)[0]!)
          .filter(
            (href) =>
              href === '/' ||
              ENGLISH_TOOL_PATHS.has(href) ||
              OTHER_PREFIXES(prefix).some((p) => href === p || href.startsWith(`${p}/`))
          );
        expect(strays, `${path} links out of ${code}`).toEqual([]);
      }
    });
  }
});

test.describe('a translated tool at work', () => {
  for (const [code, table] of [
    ['es', es],
    ['de', de],
  ] as const) {
    test(`${code}: labels and error messages are in the page language`, async ({ page }) => {
      const path = localePathOf(code, 'audio-trimmer');
      test.skip(!path, `no ${code} trimmer yet`);
      await page.goto(path!);

      // The drop zone and the export button are drawn from the locale table.
      await expect(page.locator('[data-download]').first()).not.toHaveText(en.shell.download);
      await expect(page.locator('[data-download]').first()).toHaveText(table.shell.download);

      // An empty file fails before decoding; the error card reads the locale.
      // (Ruling: the plan asks for the too-large path, which needs a 2 GB file.)
      await page.locator('[data-file-input]').setInputFiles({
        name: 'leer.mp3',
        mimeType: 'audio/mpeg',
        buffer: Buffer.alloc(0),
      });
      const title = page.locator('[data-alert-title]');
      await expect(title).toBeVisible();
      await expect(title).toHaveText(table.errors.codes['empty-file'].message);
      await expect(title).not.toHaveText(en.errors.codes['empty-file'].message);
    });
  }
});

test.describe('send pages', () => {
  for (const [code, table] of [
    ['es', es],
    ['de', de],
  ] as const) {
    test(`${code}: the destination hint and limits are in the page language`, async ({ page }) => {
      const path = localePathOf(code, 'send-audio-by-email');
      test.skip(!path, `no ${code} email page`);
      await page.goto(path!);
      await expect(page.locator('[data-send-hint]')).toHaveText(table.sendRuntime.destinations.email.hint);
      const options = await page.locator('[data-control="ceiling"] option').allTextContents();
      expect(options).toEqual(
        (['gmail', 'outlook', 'work'] as const).map((id) => table.sendRuntime.ceilings[id].label)
      );
    });
  }
});

test.describe('translated home search', () => {
  // Each word appears only with its accent in that tool's card, so the bare
  // spelling finds it only if the search folds accents on both sides.
  const cases = [
    ['es', 'silence-remover', 'grabacion'],
    ['de', 'audio-trimmer', 'kurzen'],
    ['fr', 'audio-splitter', 'duree'],
  ] as const;
  for (const [code, slug, query] of cases) {
    test(`${code}: "${query}" finds the tool without its accent`, async ({ page }) => {
      const home = LOCALE_HOMES.find((h) => h.locale === code);
      const target = localePathOf(code, slug);
      test.skip(!home || !target, `no ${code} home`);
      await page.goto(home!.path);
      await page.fill('#tool-search', query);
      await expect(page.locator(`[data-tile][href="${target}"]`)).toBeVisible();
    });
  }
});
