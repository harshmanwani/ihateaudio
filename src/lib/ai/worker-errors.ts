import { KeyedError, type AiErrorKey } from '../audio/errors';

/**
 * Turns a worker's raw failure text into an error the page can show in its own
 * language. A worker has no strings table, so it sends the runtime's words and
 * the page decides what they mean; the raw words stay on the error for the
 * report only.
 */
export function workerError(key: AiErrorKey, raw: string): KeyedError {
  return new KeyedError(key, undefined, raw || undefined);
}

/** The separation worker's failure, naming the two causes a visitor can act on. */
export function separationError(raw: string): KeyedError {
  if (/out of memory|Aborted\(\)|memory access out of bounds/i.test(raw)) {
    return workerError('outOfMemory', raw);
  }
  if (/no available backend|wasm|WebAssembly/i.test(raw)) {
    return workerError('wasmBlocked', raw);
  }
  return workerError('separationFailed', raw);
}
