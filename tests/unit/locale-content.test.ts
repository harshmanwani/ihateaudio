import { describe, expect, it } from 'vitest';
import { localePages } from '../../src/i18n/routes';
import { TRANSLATED } from '../../src/i18n/locales';
import { TOOLS } from '../../src/data/tools';

const ALLOWED_TAGS = new Set([
  'h2', 'h3', 'p', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'code',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
]);

const pages = localePages();

describe('locale content files', () => {
  it('exist for at least the pilot', () => {
    expect(pages.length).toBeGreaterThan(0);
  });

  for (const { locale, englishSlug, content } of pages) {
    describe(`${locale}/${englishSlug}`, () => {
      it('names a real tool', () => {
        expect(TOOLS.some((t) => t.slug === englishSlug)).toBe(true);
      });

      it('has a title that fits a results page', () => {
        expect(content.title.length).toBeLessThanOrEqual(60);
      });

      it('has a description search engines show whole', () => {
        expect(content.description.length).toBeGreaterThanOrEqual(70);
        expect(content.description.length).toBeLessThanOrEqual(160);
      });

      it('has enough steps and questions for its structured data', () => {
        expect(content.steps.length).toBeGreaterThanOrEqual(3);
        expect(content.faq.length).toBeGreaterThanOrEqual(4);
      });

      it('has an ASCII slug', () => {
        expect(content.slug).toMatch(/^[a-z0-9-]+$/);
      });

      it('writes prose with only the allowed tags', () => {
        const tags = [...content.prose.matchAll(/<\/?([a-z0-9]+)/gi)].map((m) => m[1]!.toLowerCase());
        expect(tags.filter((tag) => !ALLOWED_TAGS.has(tag))).toEqual([]);
      });

      it('uses no em dash and no exclamation mark in visible copy', () => {
        const visible = [
          content.name, content.title, content.description, content.tagline, content.short,
          ...content.steps, ...content.faq.flatMap((f) => [f.q, f.a]),
          content.prose.replace(/<[^>]+>/g, ' '),
          ...Object.values(content.ui).flat().filter((v): v is string => typeof v === 'string'),
        ].join('\n');
        expect(visible).not.toContain('—');
        expect(visible).not.toMatch(/!/);
      });

      it('keeps an ASCII download suffix', () => {
        expect(String((content.ui as { suffix?: string }).suffix)).toMatch(/^[a-z0-9-]+$/);
      });
    });
  }

  for (const { code } of TRANSLATED) {
    const mine = pages.filter((p) => p.locale === code).map((p) => p.content);
    if (mine.length === 0) continue;
    describe(code, () => {
      it('has unique slugs, titles and descriptions', () => {
        for (const field of ['slug', 'title', 'description'] as const) {
          const values = mine.map((c) => c[field]);
          expect(new Set(values).size, field).toBe(values.length);
        }
      });
    });
  }
});
