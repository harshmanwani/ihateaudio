import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TOOLS } from '../../src/data/tools';

const root = join(__dirname, '../..');

/** The markup part of an .astro file: after the frontmatter, before <style>/<script>. */
function markupOf(source: string): string {
  const afterFront = source.replace(/^---[\s\S]*?\n---\n/, '');
  return afterFront
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '');
}

/** Visible prose: runs of three or more words in text nodes or quoted attributes a person reads. */
function proseIn(markup: string): string[] {
  const found: string[] = [];
  const withoutExpressions = markup.replace(/\{[^{}]*(\{[^{}]*\}[^{}]*)*\}/g, ' ');
  for (const match of withoutExpressions.matchAll(/>([^<>]+)</g)) {
    const text = match[1]!.trim();
    if (/[A-Za-z]{2,}(\s+[A-Za-z'’-]+){2,}/.test(text)) found.push(text);
  }
  for (const match of withoutExpressions.matchAll(
    /\s(?:aria-label|title|placeholder|alt|action|dropTitle|dropHint)="([^"]+)"/g
  )) {
    if (/[A-Za-z]{2,}/.test(match[1]!)) found.push(match[1]!);
  }
  return found;
}

describe('tool components', () => {
  for (const tool of TOOLS) {
    describe(tool.slug, () => {
      const stringsPath = join(root, 'src/tools', `${tool.slug}.strings.ts`);
      const componentPath = join(root, 'src/tools', `${tool.slug}.astro`);

      it('has a strings table and a component', () => {
        expect(existsSync(stringsPath), stringsPath).toBe(true);
        expect(existsSync(componentPath), componentPath).toBe(true);
      });

      it('has a download suffix that is safe in any file name', async () => {
        const mod = (await import(stringsPath)) as { en: { suffix: string } };
        expect(mod.en.suffix).toMatch(/^[a-z0-9-]+$/);
      });

      it('writes no English prose into its markup', () => {
        if (!existsSync(componentPath)) return;
        const prose = proseIn(markupOf(readFileSync(componentPath, 'utf8')));
        expect(prose).toEqual([]);
      });
    });
  }
});
