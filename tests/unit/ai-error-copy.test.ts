import { afterEach, describe, expect, it } from 'vitest';
import { audioError, errorCopy, KeyedError, shownMessage } from '../../src/lib/audio/errors';
import { separationError, workerError } from '../../src/lib/ai/worker-errors';
import { installIsland } from '../../src/lib/i18n';
import { en } from '../../src/i18n/ui/en';
import es from '../../src/i18n/ui/es';

afterEach(() => installIsland({ locale: 'en', ui: en, tool: {} }));

describe('errors from the AI workers', () => {
  it('names the two separation failures a visitor can act on', () => {
    expect(separationError('RangeError: memory access out of bounds').copyKey).toBe('outOfMemory');
    expect(separationError('no available backend found. ERR: wasm').copyKey).toBe('wasmBlocked');
  });

  it('keeps any other worker message for the report, not for the page', () => {
    const error = separationError('tensor shape mismatch');
    expect(error.copyKey).toBe('separationFailed');
    expect(error.message).toContain('tensor shape mismatch');
    installIsland({ locale: 'es', ui: es, tool: {} });
    expect(shownMessage(error, 'engineFailed')).not.toContain('tensor shape mismatch');
    expect(workerError('transcriptionFailed', 'Unsupported model type').copyKey).toBe('transcriptionFailed');
  });

  it('shows a failed model download in the page language', () => {
    const error = new KeyedError('download', { file: 'encoder.onnx', status: 404 });
    installIsland({ locale: 'es', ui: es, tool: {} });
    const shown = shownMessage(error, 'engineFailed');
    expect(shown).toBe(es.errors.ai.download.replace('{file}', 'encoder.onnx').replace('{status}', '404'));
    expect(shown).not.toBe(error.message);
  });
});

describe('encoder fixes', () => {
  it('translates the MP3 encoder and WAV size advice', () => {
    for (const key of ['mp3EncoderLoad', 'wavTooBig'] as const) {
      const error = audioError(key === 'wavTooBig' ? 'too-large' : 'encode-failed', { key });
      expect(errorCopy(error, es).fix).toBe(es.errors.fixes[key]);
      expect(errorCopy(error, en).fix).toBe(en.errors.fixes[key]);
    }
  });
});
