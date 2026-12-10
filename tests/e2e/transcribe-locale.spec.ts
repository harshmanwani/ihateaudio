import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The translated transcriber pages run the multilingual Whisper and pass the
 * page language. Real model, real speech: a clip made with macOS `say`.
 *
 * Skipped, with the reason, when the model or the clip is not on this machine
 * (both are untracked: see DEPLOY.md and tests/fixtures), or before the
 * translated page exists.
 */
const root = process.cwd();
const MODEL = join(root, 'public/models/v1/whisper-tiny/onnx/encoder_model_quantized.onnx');

const CASES = [
  {
    path: '/es/transcribir-audio',
    fixture: 'speech-es.wav',
    lang: 'es',
    expect: /hola|tiempo|música|musica|hablar/i,
  },
  {
    path: '/de/audio-in-text',
    fixture: 'speech-de.wav',
    lang: 'de',
    expect: /morgen|wetter|musik|heute/i,
  },
];

for (const c of CASES) {
  test(`transcribes ${c.lang} speech on ${c.path}`, async ({ page }) => {
    test.slow();
    const clip = join(root, 'tests/fixtures', c.fixture);
    test.skip(!existsSync(MODEL), 'public/models/v1/whisper-tiny is not downloaded (DEPLOY.md)');
    test.skip(!existsSync(clip), `tests/fixtures/${c.fixture} is missing (make it with say + afconvert)`);

    const response = await page.goto(c.path);
    test.skip(response?.status() === 404, `${c.path} has no locale content file yet`);

    await expect(page.locator('[data-control="language"]')).toHaveValue(c.lang);

    const bytes = readFileSync(clip);
    await page.locator('[data-file-input]').setInputFiles({
      name: c.fixture,
      mimeType: 'audio/wav',
      buffer: bytes,
    });
    await page.locator('[data-runner] button').first().click();

    const text = page.locator('[data-transcript-text]');
    await expect(text).toHaveText(c.expect, { timeout: 180_000 });
  });
}

test('English transcriber pages offer no language choice', async ({ page }) => {
  await page.goto('/audio-transcriber');
  await expect(page.locator('[data-control="language"]')).toHaveCount(0);
});
