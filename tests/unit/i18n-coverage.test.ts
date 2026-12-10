/**
 * Visitor copy in the runtime must come from the strings table, or a translated
 * page shows an English sentence the moment a script writes one. This reads the
 * source and fails on literal prose handed to the DOM or a canvas.
 *
 * Agent and WebMCP text is exempt on purpose: agents read English.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = join(__dirname, '..', '..', 'src', 'lib');
const EXEMPT = /(^|\/)(agent[^/]*|site-tools|webmcp|track)\.ts$|\.worker\.ts$/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : full.endsWith('.ts') ? [full] : [];
  });
}

/** Two or more words of letters: prose, not a unit, a format name or a number. */
const PROSE = /['`"]([A-Za-z][a-z']*(?:\s+[A-Za-z(][^'`"]*){1,})['`"]/;

const SINKS = [
  /fillText\(\s*(['`"][^'`"]*['`"])/,
  /textContent\s*=\s*(['`"][^'`"]*['`"])/,
  /setAttribute\(\s*'(?:aria-label|title)'\s*,\s*(['`"][^'`"]*['`"])/,
  /show(?:Progress|Note)\([^,]*,\s*(['`"][^'`"]*['`"])/,
  /setBusy\(\s*true\s*,\s*(['`"][^'`"]*['`"])/,
];

describe('runtime copy goes through the strings table', () => {
  it('has no literal prose written to the page from src/lib', () => {
    const offenders: string[] = [];
    for (const file of walk(root)) {
      if (EXEMPT.test(file)) continue;
      readFileSync(file, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          for (const sink of SINKS) {
            const m = sink.exec(line);
            if (m && PROSE.test(m[1])) offenders.push(`${file.slice(root.length + 1)}:${i + 1}  ${line.trim()}`);
          }
        });
    }
    expect(offenders, offenders.join('\n')).toEqual([]);
  });
});
