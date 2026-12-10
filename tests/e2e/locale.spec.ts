import { test, expect } from '@playwright/test';

/** The pilot translated page. Task 11 widens these checks to every locale page. */
const PILOT = '/es/cortar-audio';

test.describe('translated tool page', () => {
  test('renders in Spanish with its own canonical and alternates', async ({ page }) => {
    const response = await page.goto(PILOT);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://ihateaudio.com${PILOT}`
    );

    const alternates = await page
      .locator('link[rel="alternate"][hreflang]')
      .evaluateAll((links) => links.map((l) => [l.getAttribute('hreflang'), l.getAttribute('href')]));
    const langs = alternates.map(([lang]) => lang);
    expect(langs).toContain('en');
    expect(langs).toContain('es');
    expect(langs).toContain('x-default');
    expect(alternates.find(([lang]) => lang === 'x-default')?.[1]).toBe(
      'https://ihateaudio.com/audio-trimmer'
    );
  });

  test('describes itself in Spanish to search engines', async ({ page }) => {
    await page.goto(PILOT);
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((n) => JSON.parse(n.textContent ?? '{}')));
    const items = blocks.flat();
    const types = items.map((item) => item['@type']);
    for (const type of ['SoftwareApplication', 'HowTo', 'FAQPage', 'BreadcrumbList']) {
      expect(types, type).toContain(type);
    }
    for (const item of items.filter((i) => ['SoftwareApplication', 'HowTo', 'FAQPage'].includes(i['@type']))) {
      expect(item.inLanguage, item['@type']).toBe('es');
    }
  });

  test('carries the Spanish labels to the tool and its script', async ({ page }) => {
    await page.goto(PILOT);
    const island = JSON.parse((await page.locator('#i18n').textContent()) ?? '{}');
    expect(island.locale).toBe('es');
    expect(island.tool.suffix).toMatch(/^[a-z0-9-]+$/);
    await expect(page.locator('h1')).not.toHaveText(/Audio Trimmer/i);
  });

  test('links to its English page only from the language switcher', async ({ page }) => {
    await page.goto(PILOT);
    const outside = await page
      .locator('a[href="/audio-trimmer"], a[href="https://ihateaudio.com/audio-trimmer"]')
      .evaluateAll((links) => links.filter((a) => !a.closest('[data-languages]')).length);
    expect(outside).toBe(0);
  });
});
