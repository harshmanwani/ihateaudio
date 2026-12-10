/**
 * Copy for scripts that run in the browser.
 *
 * The page carries one JSON island, `<script type="application/json" id="i18n">`,
 * written by Base.astro. It holds the current language only, plus English as a
 * fallback, so a Spanish page never downloads the other four languages and no
 * bundle grows with every translation. A JSON island is never executed, which is
 * why the strict script-src in public/_headers can stay as it is.
 */
import type { Locale } from '../i18n/locales';

type Tree = { [key: string]: string | string[] | Tree };

export interface Island {
  locale: Locale;
  ui: Tree;
  /** English shared strings; absent on English pages, where `ui` is English. */
  fallback?: Tree;
  /** The current tool's own strings, already in the page's language. */
  tool: Tree;
}

export type Params = Record<string, string | number>;

/** Fills `{name}` placeholders. An unknown placeholder stays as written. */
export function format(template: string, params: Params = {}): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in params ? String(params[key]) : whole
  );
}

/** Picks the singular or plural form by the language's own rule. */
export function plural(
  locale: Locale,
  n: number,
  forms: { one: string; other: string }
): string {
  return new Intl.PluralRules(locale).select(n) === 'one' ? forms.one : forms.other;
}

function walk(tree: Tree | undefined, path: string): unknown {
  let node: unknown = tree;
  for (const part of path.split('.')) {
    if (node === null || typeof node !== 'object') return undefined;
    node = (node as Tree)[part];
  }
  return node;
}

export interface Lookup {
  locale: Locale;
  /** A shared string by dotted path, filled with params. */
  t(path: string, params?: Params): string;
  /** A string from the current tool's own table. */
  tool(key: string, params?: Params): string;
  /** A list from the current tool's own table, such as note names. */
  list(key: string): string[];
  /** A subtree of the shared table, for code that takes a whole table. */
  raw(path: string): unknown;
}

export function createLookup(island: Island): Lookup {
  const pick = (tree: Tree | undefined, path: string): string | undefined => {
    const value = walk(tree, path);
    return typeof value === 'string' ? value : undefined;
  };
  return {
    locale: island.locale,
    t: (path, params) =>
      format(pick(island.ui, path) ?? pick(island.fallback, path) ?? path, params),
    tool: (key, params) => format(pick(island.tool, key) ?? key, params),
    list: (key) => {
      const value = walk(island.tool, key);
      return Array.isArray(value) ? value : [];
    },
    raw: (path) => walk(island.ui, path),
  };
}

let cached: Lookup | null = null;

/**
 * Sets the lookup directly. Unit tests run in Node with no page, and install the
 * English table here so code under test reads real copy rather than key paths.
 */
export function installIsland(island: Island): void {
  cached = createLookup(island);
}

/** The page's lookup, read from the island once. */
export function lookup(): Lookup {
  if (cached) return cached;
  let island: Island = { locale: 'en', ui: {}, tool: {} };
  if (typeof document !== 'undefined') {
    const node = document.getElementById('i18n');
    if (node?.textContent) {
      try {
        island = JSON.parse(node.textContent) as Island;
      } catch {
        /* A broken island leaves keys showing, which a test catches. */
      }
    }
  }
  cached = createLookup(island);
  return cached;
}

export const t = (path: string, params?: Params): string => lookup().t(path, params);
export const toolText = (key: string, params?: Params): string => lookup().tool(key, params);
export const currentLocale = (): Locale => lookup().locale;
