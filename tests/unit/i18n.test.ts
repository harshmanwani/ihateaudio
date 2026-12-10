import { describe, expect, it } from 'vitest';
import { LOCALES, localeOf, prefixOf } from '../../src/i18n/locales';
import { createLookup, format, plural } from '../../src/lib/i18n';

describe('localeOf', () => {
  it('reads the locale from the first path segment', () => {
    expect(localeOf('/es/cortar-audio')).toBe('es');
    expect(localeOf('/pt-br')).toBe('pt-BR');
    expect(localeOf('/pt-br/')).toBe('pt-BR');
    expect(localeOf('/de/audio-schneiden')).toBe('de');
    expect(localeOf('/fr')).toBe('fr');
  });

  it('treats every other path as English', () => {
    expect(localeOf('/')).toBe('en');
    expect(localeOf('/audio-trimmer')).toBe('en');
    expect(localeOf('/esx')).toBe('en');
    expect(localeOf('/espanol/x')).toBe('en');
  });

  it('gives English no prefix and the others their folder', () => {
    expect(prefixOf('en')).toBe('');
    expect(prefixOf('pt-BR')).toBe('/pt-br');
    expect(LOCALES.map((l) => l.code)).toEqual(['en', 'es', 'pt-BR', 'de', 'fr']);
  });
});

describe('format', () => {
  it('fills named placeholders', () => {
    expect(format('Encoding {i} of {n}', { i: 2, n: 5 })).toBe('Encoding 2 of 5');
  });

  it('leaves an unknown placeholder as written', () => {
    expect(format('Hello {who}', {})).toBe('Hello {who}');
  });
});

describe('plural', () => {
  const forms = { one: 'one', other: 'other' };
  it('follows each language rule for zero', () => {
    expect(plural('fr', 0, forms)).toBe('one');
    expect(plural('de', 0, forms)).toBe('other');
    expect(plural('en', 1, forms)).toBe('one');
    expect(plural('pt-BR', 2, forms)).toBe('other');
  });
});

describe('createLookup', () => {
  const lookup = createLookup({
    locale: 'es',
    ui: { a: { b: 'hola {name}' } },
    fallback: { a: { b: 'hi {name}', c: 'x' } },
    tool: { suffix: 'recortado' },
  });

  it('reads the locale string and fills it', () => {
    expect(lookup.t('a.b', { name: 'Ana' })).toBe('hola Ana');
  });

  it('falls back to English, then to the key', () => {
    expect(lookup.t('a.c')).toBe('x');
    expect(lookup.t('a.z')).toBe('a.z');
  });

  it('reads tool strings and the locale', () => {
    expect(lookup.tool('suffix')).toBe('recortado');
    expect(lookup.locale).toBe('es');
  });
});
