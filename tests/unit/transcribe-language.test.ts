import { describe, expect, it } from 'vitest';
import { WHISPER, WHISPER_MULTI, languageFor, whisperFor } from '../../src/lib/ai/models';

describe('whisperFor', () => {
  it('keeps the English-only model on English pages', () => {
    expect(whisperFor('en')).toBe(WHISPER);
  });

  it('uses the multilingual model on every translated page', () => {
    for (const locale of ['es', 'pt-BR', 'de', 'fr'] as const) {
      expect(whisperFor(locale)).toBe(WHISPER_MULTI);
    }
  });

  it('points the multilingual model at its own folder', () => {
    expect(WHISPER_MULTI.dir).toBe('whisper-tiny');
    expect(WHISPER_MULTI.rate).toBe(16000);
    expect(WHISPER_MULTI.bytes).toBeGreaterThan(30_000_000);
  });
});

describe('languageFor', () => {
  it('names the language Whisper expects for each site language', () => {
    expect(languageFor('es', 'es')).toBe('spanish');
    expect(languageFor('es', 'pt-BR')).toBe('portuguese');
    expect(languageFor('de', 'de')).toBe('german');
    expect(languageFor('fr', 'fr')).toBe('french');
    expect(languageFor('fr', 'en')).toBe('english');
  });

  it('lets Whisper detect the language when asked to', () => {
    expect(languageFor('es', 'auto')).toBeUndefined();
  });

  it('never forces a language on the English-only model', () => {
    expect(languageFor('en', 'en')).toBeUndefined();
  });
});
