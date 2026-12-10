import { describe, expect, it } from 'vitest';
import { pageUrlOf, type CatalogTool } from '../../src/lib/site-tools';

const trimmer: CatalogTool = {
  slug: 'audio-trimmer',
  name: 'Audio Trimmer',
  url: '/audio-trimmer',
  category: 'cut',
  summary: '',
  keywords: [],
  localizedUrls: { es: '/es/cortar-audio', de: '/de/audio-schneiden' },
};

describe('pageUrlOf', () => {
  it('keeps a hand-off from a translated page in that language', () => {
    expect(pageUrlOf(trimmer, 'es')).toBe('/es/cortar-audio');
    expect(pageUrlOf(trimmer, 'de')).toBe('/de/audio-schneiden');
  });

  it('uses the English page on English pages and where no translation exists', () => {
    expect(pageUrlOf(trimmer, 'en')).toBe('/audio-trimmer');
    expect(pageUrlOf(trimmer, 'fr')).toBe('/audio-trimmer');
    expect(pageUrlOf({ ...trimmer, localizedUrls: undefined }, 'es')).toBe('/audio-trimmer');
  });
});
