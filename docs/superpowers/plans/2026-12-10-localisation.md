# Localised tool pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every tool page and the home page exist in `es`, `pt-BR`, `de` and `fr` under translated slugs, with translated UI, prose and JSON-LD, correct `hreflang`, and no change to English.

**Architecture:** Each tool's controls, style and script move from `src/pages/<slug>.astro` into `src/tools/<slug>.astro`, which reads its labels from a strings object. English page files keep their prose and render the component with English strings. One dynamic route `src/pages/[locale]/[slug].astro` renders the same component with a locale content file. Browser-side messages come from a non-executable JSON island that holds the current locale only.

**Tech Stack:** Astro 7 static output, TypeScript, Playwright e2e, Vitest, transformers.js (Whisper), Cloudflare Workers assets.

**Spec:** `docs/superpowers/specs/2026-12-10-localisation-design.md`

## Global Constraints

- Locales: `en` (root, no prefix), `es` (`/es/`, hreflang `es`, og `es_ES`), `pt-BR` (`/pt-br/`, hreflang `pt-BR`, og `pt_BR`), `de` (`/de/`, `de_DE`), `fr` (`/fr/`, `fr_FR`).
- English URLs, English copy and English behaviour do not change. The English e2e suite is the guard after every task.
- Slugs: lowercase ASCII, hyphens, no accents. Chosen once; never changed on this branch.
- Title at most 60 characters; description 70 to 160 characters; unique per locale.
- More than 450 words of `main` text on each tool page, in every locale.
- No em dash (`—`) in any rendered copy, in any language. No exclamation marks.
- Register: `tú` (es), `você` (pt-BR), `du` (de), `vous` (fr). Neutral Spanish.
- CSP stays `script-src 'self'` with no `'unsafe-inline'`; `npm run csp` passes.
- `data-slug` stays the English slug. No new analytics property.
- WebMCP / agent descriptions, `llms.txt`, `tools.json`, `/mcp` stay English.
- Format names and units stay as they are (MP3, kbps, LUFS, Hz, dB).
- Reference, legal and 404 pages stay English and carry no `hreflang`.
- Commits: no AI attribution trailer (owner's global rule). No push, no deploy, no `models:upload`.

## Review Focus

1. **A locale page links to an English tool URL** (chain bar, related list, a link inside translated prose, the `send_to_tool` hand-off). Expected: every tool link on a locale page stays in that locale. Pinned in Task 6 (prose link rewrite test) and Task 11 (crawl test over all locale pages).
2. **A runtime message appears in English on a locale page** (an error card, "Encoding 2 of 5", an aria label set by script). Expected: locale text. Pinned in Task 3 (unit test: every `AudioError` code resolves in every locale) and Task 11 (load a file and trigger the too-large path on `/es/cortar-audio`).
3. **A visitor types a timecode on a locale page with a decimal comma** ("1:05,50" in de/fr/es/pt-BR). Expected: it parses the same as "1:05.50". Pinned in Task 3 (`parseTimecode` unit test).
4. **A translated AI slug is missing its COOP/COEP rule.** Expected: the build's e2e test fails. Pinned in Task 7.
5. **The download name of a locale export contains an accent or a space** ("recortado" is fine; "écho" is not). Expected: ASCII suffix. Pinned in Task 4 (unit test over every locale tool file's `suffix`).

---

## File map

| Path | Responsibility |
|---|---|
| `src/i18n/locales.ts` | `LOCALES`, `Locale` type, `localeOf(url)`, `prefixOf(locale)` |
| `src/i18n/ui/en.ts` | Shared English UI strings (`SharedStrings` type is `typeof en`) |
| `src/i18n/ui/{es,pt-BR,de,fr}.ts` | Shared strings per locale, `satisfies SharedStrings` |
| `src/i18n/tools/types.ts` | `ToolLocale<U>` content type |
| `src/i18n/tools/<locale>/<slug>.ts` | Per-tool locale content |
| `src/i18n/routes.ts` | Slug map, `localePath()`, `alternatesFor()`, `localizeTool()`, `localizeProseLinks()` |
| `src/i18n/glossary/<locale>.md` | Keyword step output |
| `src/lib/i18n.ts` | Browser side: reads the JSON island, `t()`, `tool()` |
| `src/tools/<slug>.astro` + `src/tools/<slug>.strings.ts` | Shared tool component and its English `ui` strings |
| `src/pages/[locale]/[slug].astro`, `src/pages/[locale]/index.astro` | Locale routes |

---

### Task 1: Locale core and browser `t()`

**Files:**
- Create: `src/i18n/locales.ts`, `src/i18n/ui/en.ts`, `src/lib/i18n.ts`
- Test: `tests/unit/i18n.test.ts`

**Interfaces:**
- Produces:
  - `type Locale = 'en' | 'es' | 'pt-BR' | 'de' | 'fr'`
  - `LOCALES: readonly { code: Locale; prefix: '' | '/es' | '/pt-br' | '/de' | '/fr'; hreflang: string; og: string; name: string }[]` (`name` in its own language: English, Español, Português, Deutsch, Français)
  - `localeOf(pathname: string): Locale`
  - `en` (shared strings object) and `type SharedStrings = typeof en` — nested plain object of strings; placeholders written `{name}`
  - `format(template: string, params?: Record<string, string | number>): string`
  - `plural(locale: Locale, n: number, forms: { one: string; other: string }): string` using `Intl.PluralRules`
  - Browser: `t(path: string, params?): string` reading `#i18n` island; `toolText(key: string, params?): string`; `currentLocale(): Locale`. Missing key → English value from the island's `fallback` copy → the key itself.

- [ ] **Step 1: Write the failing tests** in `tests/unit/i18n.test.ts`:
  - `localeOf('/es/cortar-audio') === 'es'`, `localeOf('/pt-br') === 'pt-BR'`, `localeOf('/audio-trimmer') === 'en'`, `localeOf('/esx') === 'en'`.
  - `format('Encoding {i} of {n}', { i: 2, n: 5 }) === 'Encoding 2 of 5'`; unknown placeholder left as is.
  - `plural('fr', 0, …)` returns `one` (French treats 0 as singular); `plural('de', 0, …)` returns `other`.
  - With a fake island `{"locale":"es","ui":{"a":{"b":"hola"}},"fallback":{"a":{"b":"hi","c":"x"}},"tool":{}}` in a JSDOM document: `t('a.b') === 'hola'`, `t('a.c') === 'x'`, `t('a.z') === 'a.z'`.
- [ ] **Step 2: Run** `npx vitest run tests/unit/i18n.test.ts` — Expected: FAIL, modules missing.
- [ ] **Step 3: Implement** the three files. `src/i18n/ui/en.ts` starts with the keys Task 2 and Task 3 need; those tasks add keys as they move strings.
- [ ] **Step 4: Run** the test — Expected: PASS.
- [ ] **Step 5: Commit** `Add the locale list and the string lookup`.

### Task 2: Shared page chrome reads strings and carries head tags

**Files:**
- Modify: `src/layouts/Base.astro`, `src/layouts/ToolPage.astro`, `src/components/{Header,Footer,ToolShell,ConversionPanel,SendPanel,StemPanel,RunAction,AiSetup,InstallPrompt}.astro`, `src/i18n/ui/en.ts`
- Create: `src/i18n/routes.ts`
- Test: `tests/e2e/site.spec.ts` (English, unchanged, must stay green)

**Interfaces:**
- Consumes: Task 1.
- Produces:
  - `Base` props gain `locale?: Locale` (default `'en'`), `alternates?: { hreflang: string; href: string }[]`, `toolStrings?: Record<string, unknown>`. Base renders `<html lang>`, the alternates plus `x-default` (the `en` entry), `og:locale` + `og:locale:alternate`, and the island `<script type="application/json" id="i18n">` with `{ locale, ui, fallback, tool }`. `fallback` is English shared strings only on non-English pages.
  - `routes.ts`: `localePath(locale: Locale, englishSlug: string | null): string` (`null` = home), `alternatesFor(englishSlug: string | null): { hreflang; href }[]` (only locales that have that page), `localizeTool(tool: Tool, locale: Locale): Tool`, `localizeCategory(c: CategoryMeta, locale: Locale): CategoryMeta`. Until Task 6 the locale slug map is empty, so these return English.
  - Every component reads `localeOf(Astro.url.pathname)` and uses `strings(locale)` (returns that locale's `SharedStrings`) and `localePath` for tool links. Reference/legal links stay English.
  - Footer gains the language switcher: one link per locale that has the current page, labelled with `LOCALES[].name`, `lang` and `hreflang` attributes on each link.

- [ ] **Step 1:** Add an e2e test `English pages carry hreflang and lang` to `site.spec.ts`: `/audio-trimmer` has `html[lang="en"]`, one `link[rel=alternate][hreflang="x-default"]` with `https://ihateaudio.com/audio-trimmer`. Run it — Expected: FAIL.
- [ ] **Step 2:** Move every English literal in the listed components to `en.ts` and read it back. No visible English change.
- [ ] **Step 3:** Implement the Base head tags and island.
- [ ] **Step 4:** Run `npm run build:fast && npx playwright test tests/e2e/site.spec.ts --project=desktop` — Expected: all PASS, including the new test. Run `npm run csp` — Expected: pass (the JSON island is not executable).
- [ ] **Step 5: Commit** `Read shared page copy from a strings table and add hreflang`.

### Task 3: Runtime messages through `t()`

**Files:**
- Modify: `src/lib/tool.ts`, `src/lib/audio/errors.ts`, `src/lib/audio/export.ts`, `src/lib/send.ts`, `src/lib/conversion.ts`, `src/lib/audio/fit.ts`, `src/lib/ai/panel.ts`, `src/lib/ai/stem-panel.ts`, `src/lib/files.ts`, `src/lib/format.ts`, `src/lib/canvas.ts` and any other `src/lib` file with visitor-facing text or `fillText` labels; `src/i18n/ui/en.ts`
- Test: `tests/unit/errors.test.ts`, `tests/unit/format.test.ts`, `tests/unit/i18n-coverage.test.ts`

**Interfaces:**
- Consumes: Task 1 browser `t()`.
- Produces: `errorCopy(code: AudioErrorCode, locale?): { message: string; fix: string }`; `AudioError` constructors keep their signatures, message/fix come from `en.errors.<code>` and are resolved at display time in `showError`. `parseTimecode` accepts `,` as the decimal separator.

Agent/WebMCP strings (descriptions, `error:` results, `note:`) stay English literals. Do not touch them.

- [ ] **Step 1: Write the failing tests:**
  - `errors.test.ts`: for each `AudioErrorCode`, `errorCopy(code, 'en')` is non-empty and equals today's English text (copy the current strings into the expected table).
  - `format.test.ts`: `parseTimecode('1:05,50') === 65.5`, `parseTimecode('1:05.50') === 65.5`.
  - `i18n-coverage.test.ts`: reads every `.ts` under `src/lib` (excluding `agent*.ts`, `site-tools.ts`, `webmcp.ts`, workers) and fails on any `fillText(` whose first argument is a string literal with a letter, and on any `textContent =` / `setAttribute('aria-label',` with a literal English sentence. Allowlist: format names, units, digits.
- [ ] **Step 2: Run** them — Expected: FAIL.
- [ ] **Step 3:** Move the strings into `en.ts` (`errors`, `progress`, `export`, `send`, `conversion`, `ai`, `canvas`, `aria`) and read them with `t()`. Plurals through `plural()`.
- [ ] **Step 4: Run** `npx vitest run` and `npx playwright test tests/e2e/tools.spec.ts tests/e2e/functional.spec.ts --project=desktop` — Expected: PASS (English text unchanged).
- [ ] **Step 5: Commit** `Read runtime messages from the strings table`.

### Task 4: Extract the 49 tool components

**Files:**
- Create: `src/tools/<slug>.astro`, `src/tools/<slug>.strings.ts` for every registry slug
- Modify: `src/pages/<slug>.astro` for every tool (becomes `ToolPage` + `<Tool strings={en} />` + English steps, faq, prose), `scripts/check-registry.mjs` (also requires `src/tools/<slug>.astro`)
- Test: `tests/unit/tool-strings.test.ts`

**Interfaces:**
- Consumes: Tasks 1–3.
- Produces: each `src/tools/<slug>.strings.ts` exports `export const en = { suffix: 'trimmed', … } as const` and `export type Ui = { [K in keyof typeof en]: string }`. Each component takes `strings: Ui`, renders `<ToolShell>` + controls with `strings.*`, keeps its `<style>` and `<script>`, and passes `strings` to `ToolPage` as `toolStrings` so the island carries it. The script reads its labels with `toolText('key')` and its suffix with `toolText('suffix')`. Musical note names in `key-finder` come from `toolText('notes')` (a 12-name list) and `toolText('major'|'minor')`; agent results keep English names.

- [ ] **Step 1:** Write `tool-strings.test.ts`: for every slug, `src/tools/<slug>.strings.ts` exists, `en.suffix` matches `/^[a-z0-9-]+$/`, and the component file contains no text node of three or more English words outside `{…}` (regex over the markup section). Run — Expected: FAIL.
- [ ] **Step 2:** Extract tools in batches by category (cut, convert, send, volume, speed, effects, utility, ai), one commit per batch. After each batch: `npm run build:fast && npx playwright test tests/e2e/tools.spec.ts tests/e2e/functional.spec.ts tests/e2e/site.spec.ts --project=desktop` — Expected: PASS.
- [ ] **Step 3:** Update `check-registry.mjs`; run `npm run registry` — Expected: pass, 49 tools.
- [ ] **Step 4:** Run the unit test — Expected: PASS.
- [ ] **Step 5:** Commit each batch `Move the <category> tools into shared components`.

### Task 5: Multilingual Whisper for locale pages

**Files:**
- Modify: `src/lib/ai/models.ts`, `src/lib/ai/transcribe.ts`, `public/workers/whisper.worker.js`, `src/tools/audio-transcriber.astro`, `src/tools/subtitle-generator.astro`, their `.strings.ts`, `DEPLOY.md`
- Test: `tests/unit/transcribe-language.test.ts`, `tests/e2e/transcribe-locale.spec.ts`

**Interfaces:**
- Produces: `WHISPER_MULTI = { kind: 'whisper', id: 'whisper-tiny', dir: 'whisper-tiny', rate: 16000, windowSeconds: 30 }` with a measured `bytes`; `whisperFor(locale: Locale)` returns `WHISPER` for `en`, `WHISPER_MULTI` otherwise; `languageFor(locale, choice: 'auto' | Locale): string | undefined` returns `spanish|portuguese|german|french|english` or `undefined` for auto. The worker passes `language` and `task: 'transcribe'` when present.
- On locale pages a `select` (`data-control="language"`) offers the five site languages plus "detect", default = page locale. English pages render no select.

- [ ] **Step 1:** Download `Xenova/whisper-tiny` into the main checkout's `public/models/v1/whisper-tiny/` with the same file list `DEPLOY.md` uses for `whisper-tiny-en` (owner approved, about 41 MB, from huggingface.co). Symlink it into this worktree's `public/models/v1/` (see the audio-measurement memory note on worktree fixtures). Record the commands in `DEPLOY.md`.
- [ ] **Step 2:** Write the unit test for `whisperFor` and `languageFor`. Run — FAIL. Implement. Run — PASS.
- [ ] **Step 3:** After Task 6 exists, write `transcribe-locale.spec.ts`: on `/es/<transcriber slug>` load a short Spanish speech clip (fixture made with `say -v Monica`) and expect the transcript to contain at least one expected Spanish word; same for German (`say -v Anna`). Mark it `test.slow()`; skip with a clear reason when `public/models/v1/whisper-tiny` is absent.
- [ ] **Step 4: Commit** `Transcribe in the page language on translated pages`.

### Task 6: Locale content type and routes

**Files:**
- Create: `src/i18n/tools/types.ts`, `src/pages/[locale]/[slug].astro`, `src/pages/[locale]/index.astro`, `src/i18n/tools/es/audio-trimmer.ts` (pilot)
- Modify: `src/i18n/routes.ts`, `src/pages/index.astro` (grid and FAQ move into a shared `src/components/Home.astro` that takes strings)
- Test: `tests/unit/locale-content.test.ts`, `tests/e2e/locale.spec.ts`

**Interfaces:**
- Produces:
  ```ts
  export interface ToolLocale<U> {
    slug: string; name: string; title: string; description: string;
    tagline: string; short: string; keywords: string[];
    steps: string[]; faq: { q: string; a: string }[];
    ui: U; prose: string;
  }
  ```
  Each file: `export default { … } satisfies ToolLocale<Ui>` where `Ui` is imported from `src/tools/<slug>.strings.ts`, so `astro check` fails on a missing key.
  - `routes.ts` loads all locale files with `import.meta.glob('./tools/*/*.ts', { eager: true })` and builds the slug map. `localizeProseLinks(html: string, locale: Locale): string` rewrites `href="/<englishSlug>"` to the locale path; other hrefs untouched.
  - Locale home content: `src/i18n/home/<locale>.ts` (`title`, `description`, `h1`, `lede`, `faq`) typed by `typeof` the English home object.
- The route's `getStaticPaths` yields one path per existing locale file. Locale JSON-LD: `SoftwareApplication`, `HowTo`, `FAQPage`, `BreadcrumbList` with `inLanguage` and locale URLs; breadcrumb root is the locale home.

- [ ] **Step 1:** Write `locale-content.test.ts`: every locale file has title ≤ 60, description 70–160, ≥ 4 FAQ, ≥ 3 steps, slug `/^[a-z0-9-]+$/`, unique slugs, titles and descriptions within a locale, `prose` uses only `h2 h3 p ul ol li strong em a code table thead tbody tr th td`, no `—`, no `!`. Write `locale.spec.ts` for the pilot: `/es/cortar-audio` (or the pilot's slug) returns 200, `html[lang=es]`, six `hreflang` links, canonical is itself, JSON-LD has four tool types with `inLanguage: 'es'`, and no `a[href]` points at an English tool URL except in the language switcher. Run — FAIL.
- [ ] **Step 2:** Implement types, routes, the two pages and the pilot file (pilot content may be a placeholder that passes the rules; Task 9 replaces it).
- [ ] **Step 3:** Run `npx vitest run && npm run build:fast && npx playwright test tests/e2e/locale.spec.ts tests/e2e/site.spec.ts --project=desktop` — PASS.
- [ ] **Step 4: Commit** `Render translated tool pages from locale content files`.

### Task 7: Sitemap, headers, agent files, service worker

**Files:**
- Modify: `src/pages/sitemap.xml.ts`, `public/_headers`, `src/pages/tools.json.ts`, `src/pages/llms.txt.ts`, `public/sw.js` (`VERSION = 'v3'`), `scripts/seo-audit.mjs`
- Test: `tests/e2e/site.spec.ts`

**Interfaces:**
- Consumes: `alternatesFor`, slug map.
- Produces: sitemap `<url>` per locale page with `xhtml:link` alternates (namespace `http://www.w3.org/1999/xhtml`), priorities: locale tools 0.8, locale homes 0.9; `tools.json` `localizedUrls: { es, 'pt-BR', de, fr }` per tool; `llms.txt` section "Other languages" listing the four locale home URLs.

- [ ] **Step 1:** Add e2e tests: sitemap contains each locale URL and `hreflang="x-default"`; `tools.json` entries have four `localizedUrls`; `llms.txt` lists `/es`, `/pt-br`, `/de`, `/fr`; the existing COOP/COEP test also covers every translated slug of every `ai` tool. Run — FAIL.
- [ ] **Step 2:** Implement. Add the `_headers` rules (one block per translated AI slug). In `seo-audit.mjs` add an error when an `hreflang` href has no page in `dist/`.
- [ ] **Step 3:** Run the build and the site spec — PASS. `npm run seo` — 0 errors.
- [ ] **Step 4: Commit** `List translated pages in the sitemap, headers and agent files`.

### Task 8: Keyword glossaries (four agents in parallel)

**Files:** Create `src/i18n/glossary/{es,pt-BR,de,fr}.md`

One agent per locale. Each gets: the spec sections "Production" and "Two tools, one native term", the registry (`src/data/tools.ts`), and this output format per tool:

```
## audio-trimmer
slug: cortar-audio
head term: cortar audio
variants: recortar mp3, cortar canciones
source: autocomplete "cortar au…" (hl=es, gl=es and gl=mx); 123apps /es/ title
```

plus a "Shared terms" table (file, export, download, selection, fade, bitrate, waveform, preview, clear, browse) and a "Collisions" list with the split rule applied. Autocomplete requests use `https://suggestqueries.google.com/complete/search?client=firefox&hl=<hl>&gl=<gl>&q=<term>` with no other data.

- [ ] **Step 1:** Run the four agents. Each checks its slugs are unique and ASCII.
- [ ] **Step 2:** Read the four glossaries; fix any collision or duplicate slug.
- [ ] **Step 3: Commit** `Choose the search terms and slugs for four languages`.

### Task 9: Write the locale content (agents in parallel)

**Files:** Create `src/i18n/ui/{es,pt-BR,de,fr}.ts`, `src/i18n/home/{es,pt-BR,de,fr}.ts`, `src/i18n/tools/<locale>/<slug>.ts` (49 × 4)

Writer agents: one per locale per batch of about ten tools (five batches per locale, plus one agent per locale for the shared `ui` and the home page first). Each agent gets: the spec "Production" section, the global constraints above, its glossary, `src/i18n/tools/types.ts`, the tool's `src/tools/<slug>.strings.ts`, and the English page `src/pages/<slug>.astro` as the source of facts. Instruction: write fresh around the head term; every number and claim stays true; ≥ 450 words of `main` text when rendered (steps + prose + FAQ + controls); keep internal links as `/<englishSlug>` (Task 6 rewrites them).

- [ ] **Step 1:** Shared `ui` + home for four locales (four agents). Run `npx astro check` — 0 errors (`satisfies SharedStrings`).
- [ ] **Step 2:** Tool batches. After each batch: `npx vitest run tests/unit/locale-content.test.ts && npx astro check`.
- [ ] **Step 3:** Build and run `locale.spec.ts` widened to every locale page (Task 11 widens it).
- [ ] **Step 4: Commit** per locale `Write the <language> tool pages`.

### Task 10: Independent language review (four agents in parallel)

One reviewer per locale, with the glossary, the English source pages and the locale files. It reports, per file: literal phrasing, wrong or inconsistent terms, wrong register, changed facts, keyword stuffing, unnatural titles. It also measures vocabulary overlap between pages of its locale with the method in `SEO.md` and flags any pair above 35%.

- [ ] **Step 1:** Run the four reviewers.
- [ ] **Step 2:** Apply the fixes (the reviewer may edit directly; the controller reads the diff).
- [ ] **Step 3:** Re-run unit tests and `astro check`.
- [ ] **Step 4: Commit** `Fix wording found in the language review`.

### Task 11: Locale-wide e2e coverage

**Files:** Modify `tests/e2e/site.spec.ts`, `tests/e2e/locale.spec.ts`

- [ ] **Step 1:** `ALL_PATHS` gains every locale home and tool page. The existing "loads clean", social card, em dash and description tests then cover them. Description uniqueness becomes per locale.
- [ ] **Step 2:** `locale.spec.ts`: for every locale page, `html[lang]`, six reciprocal `hreflang` links whose targets return 200, `main` text > 450 words, valid JSON-LD with four types and `inLanguage`, no tool link to another locale except the switcher. On `/es/<trimmer slug>`, `/de/<trimmer slug>`: load the fixture, check the export bar and one control label are in the locale, trigger the too-large error via the existing test hook and check the error title is the locale text.
- [ ] **Step 3:** Run `npm run build:fast && npx playwright test tests/e2e/site.spec.ts tests/e2e/locale.spec.ts` — PASS on desktop and mobile.
- [ ] **Step 4: Commit** `Test every translated page`.

### Task 12: Social cards per locale

**Files:** Modify `scripts/generate-og-images.mjs`, `src/layouts/Base.astro` (og image path), `src/pages/sitemap.xml.ts`

**Interfaces:** cards at `public/og/<locale>/<slug>.png` and `public/og/<locale>/home.png`; the script reads the locale data from `dist/tools.json` `localizedUrls` plus a new `dist/og-locales.json` emitted by a prerendered endpoint `src/pages/og-locales.json.ts` (name, summary, category label per locale page).

- [ ] **Step 1:** Implement; run `npm run build:fast && node scripts/generate-og-images.mjs` — Expected: 50 English + 200 locale cards.
- [ ] **Step 2:** Open one card per locale and check the accents render (read the PNG).
- [ ] **Step 3:** Run the social card e2e test — PASS (no reuse across 250 pages).
- [ ] **Step 4: Commit** `Draw social cards in each language`.

### Task 13: Final verification and docs

- [ ] **Step 1:** `npm run build` — PASS (registry, astro check, worker tsc, CSP, assets).
- [ ] **Step 2:** `npm run seo` — 0 errors.
- [ ] **Step 3:** `npx playwright test tests/e2e/site.spec.ts tests/e2e/locale.spec.ts` — PASS. `npx vitest run` — PASS.
- [ ] **Step 4:** Update `SEO.md` (page count, the hreflang section replaces "No hreflang", the translation method) and `DEPLOY.md` (the `models:upload` owner step for `whisper-tiny`).
- [ ] **Step 5: Commit** `Record the translated pages in the SEO notes`.
- [ ] **Step 6:** Report page count per language, anything left English, and the owner steps (R2 upload, push).
