# Localisation of the tool pages: design

**Status:** design, approved in conversation on 2026-12-10, written up for the plan.
**Scope of this branch:** `es`, `pt-BR`, `de`, `fr`, all 49 tools, plus a locale home page each.

## Intent

ihateaudio.com has one language. Google sends it about one visitor a month, because
old domains (123apps, vocalremover.org) hold the English head terms. Non-English tool
queries ("cortar audio", "MP3 schneiden", "couper un audio") have much weaker
competition, and real visitors already come from FR, DE, ES, PL, BR, CO, AR. A
same-name site, ihateaudio.app, ships 13 languages and sits next to us on the brand
query.

Translated tool pages are the largest open search lever. Success is organic visits
from search in these four languages, measured in Search Console by locale folder.

## Goals

- A native-reading tool page for every tool in `es`, `pt-BR`, `de` and `fr`.
- Everything a visitor sees on those pages is in that language: controls, runtime
  messages, errors, prose, FAQ, steps, header, footer.
- Search engines see each locale as its own set of pages, correctly linked with
  `hreflang`.
- No change to the English URLs, English copy, or English behaviour.

## Non-goals

- Translating the reference pages (`/loudness-targets`, `/audio-formats`) and the
  boilerplate pages (`/about`, `/privacy`, `/terms`, `/support`). They stay English.
  Locale pages link to the English versions.
- Language detection or automatic redirects. A visitor gets the URL they asked for.
  Redirecting by `Accept-Language` hides pages from crawlers and annoys people.
- Translating `llms.txt`, `tools.json`, WebMCP tool descriptions, the ChatGPT `/mcp`
  endpoint, or `agent-tools.json`. Agents read English. They only gain the locale
  URLs (see below).
- More languages on this branch (ja, pl, ru come later, with the same method).

## Anti-goals

These would make the work a failure even if every test passed.

- **Literal translation of English keywords.** A page titled "Recortador de audio"
  when Spanish speakers search "cortar audio" ranks for nothing.
- **Templated pages.** Locale pages that read as one template with the tool name
  swapped. `SEO.md` already guards English against this; the same guard applies to
  each locale.
- **Mixed-language pages.** Spanish prose with English buttons, or an English error
  card on a German page.
- **A regression on the English site.** The English pages are the only ones that earn
  traffic today.
- **A weaker privacy promise.** No new analytics property that could identify a file.

## Decisions taken with the owner

1. **Languages:** `es`, `pt-BR`, `de`, `fr`, together on this branch.
2. **URL shape:** translated slugs under a locale prefix. English stays at the root.
   - Prefixes: `/es/`, `/pt-br/`, `/de/`, `/fr/`. `pt-br`, not `pt`, so that `pt-PT`
     can be added later without a conflict.
   - One Spanish locale, `es` (hreflang `es`), written in neutral Spanish for Spain and
     Latin America. Where the two differ, use the word both understand, or name both
     ("móvil o celular").
   - Example: `/es/cortar-audio`, `/pt-br/cortar-audio`, `/de/audio-schneiden`,
     `/fr/couper-audio`. The real slugs come from the keyword step.
3. **Production and review:** keyword step, then fresh writing from the English facts,
   then an independent reviewer agent per locale. Pages are **indexable** when merged.
   There is no `noindex` gate and no wait for a human reviewer.
4. **Architecture:** Approach 1 below.

## Approaches considered

| | Approach | Trade-off | Verdict |
|---|---|---|---|
| 1 | Move each tool's controls, style and script into a shared component. English page files stay and keep their prose. One dynamic route renders the locale pages from locale content files. | A mechanical refactor of 49 files first. English URLs, the registry check and English tests stay the same. | **Chosen** |
| 2 | One route renders all five languages; English also moves into content files. | Most uniform, but rewrites every English page and the registry check. Largest risk to the only site that earns traffic, for no gain in English. | Rejected |
| 3 | Copy each page file for each locale. | No refactor, but 245 copies of control code. Every fix has to be made five times, and the copies drift. | Rejected |

## Design

### File layout

```
src/i18n/
  locales.ts               LOCALES list: code, prefix, hreflang, og:locale, name in own language
  ui/<locale>.ts           shared UI strings: header, footer, ToolShell, ToolPage, runtime messages, errors
  glossary/<locale>.md     the keyword step output (see Production)
  tools/<locale>/<slug>.ts per-tool content for one locale
src/tools/<slug>.astro     controls + <style> + <script> of one tool, moved out of src/pages/<slug>.astro
src/pages/<slug>.astro     English page: ToolPage + <Tool strings={en}> + English prose (unchanged text)
src/pages/[locale]/index.astro    locale home page
src/pages/[locale]/[slug].astro   locale tool page, getStaticPaths from the locale content files
```

### Per-tool locale content

Each `src/i18n/tools/<locale>/<slug>.ts` exports one object:

- `slug`: the translated URL slug (lowercase ASCII, hyphens, no accents).
- `name`, `title`, `description`, `tagline`, `short`: the registry fields, in the locale.
  Same length rules as English: title at most 60 characters, description 70 to 160.
- `keywords`: native search vocabulary, for on-site search.
- `steps`, `faq`: as in English, also emitted as HowTo and FAQPage JSON-LD.
- `ui`: the labels in this tool's own controls (the strings that sit in the control
  markup and in the page script today).
- `prose`: the "about" section as an HTML string, rendered with `set:html`. The
  source is our own content, so this is safe. Only `h2`, `h3`, `p`, `ul`, `ol`, `li`,
  `strong`, `em`, `a`, `code` and `table` elements are allowed; a test checks it.

English remains the source of facts. A locale file does not have to match the
English sentence for sentence, but every number, limit and claim in it must be true
for the product (for example "about 40 minutes on a phone", "20 ms fade").

### Shared tool component

`src/tools/<slug>.astro` takes `strings` (that tool's `ui` object) and `locale`. Its
markup uses `strings.*` in place of literal English. The English page passes the
English `ui` object, which lives next to the component (`src/tools/<slug>.strings.ts`)
so that the English text stays in one place.

The page `<script>` stays in the component. Astro bundles it once for all five
languages, so a tool's JavaScript is the same file in every locale.

### Runtime strings in the browser

Messages the scripts build at run time (progress, errors, "Encoding 2 of 5", export
bar text, aria labels, the tool's own `ui` strings used in scripts) come from one
JSON data island per page:

```html
<script type="application/json" id="i18n">{"locale":"es","ui":{...},"tool":{...}}</script>
```

- It holds only the current locale, so no page carries the other four languages.
- `type="application/json"` is not executed, so the CSP keeps `script-src 'self'`
  with no `unsafe-inline`. `check-csp.mjs` must still pass.
- A small `src/lib/i18n.ts` reads it once and exposes `t(key, params)`. A missing key
  falls back to English and logs nothing in production.
- English pages also emit the island, so one code path serves all languages.
- `AudioError` keeps its `code`; its `message` and `fix` are looked up by code, so
  error copy is translated without touching every throw site's logic.

WebMCP and agent descriptions stay English and stay in code. They are not visitor
copy.

### Routing, links and the hand-off between tools

- `LOCALES` maps each English slug to the translated slug for each locale (built from
  the content files). Helpers: `localePath(locale, englishSlug)` and
  `alternatesFor(englishSlug)`.
- On a locale page, every internal tool link (header menu, footer, related tools,
  "More in", chain bar after an export, home grid) goes to the same locale.
  Reference and legal links go to the English pages.
- The tool-to-tool hand-off (`send_to_tool`, the chain bar's `window.location.assign`)
  resolves the target to the current locale's URL.
- `data-slug` on the tool root stays the **English** slug in every locale. Analytics,
  the agent catalogue and `resolveTool` key on it, so dashboards do not split by
  language and no new property is added. The page URL already tells PostHog the
  locale.

### Head tags

On every page that has translations (home and the 49 tools, in all five languages):

- `<html lang>`: `en`, `es`, `pt-BR`, `de`, `fr`.
- `<link rel="alternate" hreflang>` for all five languages plus `x-default`, which
  points at the English URL. Every page lists itself and its siblings, so the set is
  reciprocal.
- `og:locale` (`es_ES`, `pt_BR`, `de_DE`, `fr_FR`) and `og:locale:alternate` for the
  others.
- Canonical: each page is its own canonical. A locale page never canonicals to
  English.
- Pages with no translation (reference, legal) emit no `hreflang`.

JSON-LD on locale pages: `SoftwareApplication`, `HowTo`, `FAQPage` and
`BreadcrumbList` all carry locale text and the locale URL, with `inLanguage`. The
breadcrumb root is the locale home page. `Organization` and `WebSite` stay as they
are (one entity, one site).

### Sitemap

`sitemap.xml` lists every locale URL. Each `<url>` for a translated page carries
`<xhtml:link rel="alternate" hreflang>` entries for all five languages and
`x-default`. Locale tool pages get priority 0.8 (English stays 0.9), locale home
pages 0.9.

### Social cards

`scripts/generate-og-images.mjs` gains a locale loop: one card per locale page, named
`/og/<locale>/<translated-slug>.png`, with the translated name, summary and category
label. The card text uses the locale; the font subset must cover the accents in
these four languages (the current subset is "latin", which covers them; the test
spot-checks one card per locale).

### Locale home page

`/es/`, `/pt-br/`, `/de/`, `/fr/`: the same grid, search and FAQ as the English home,
in the locale, linking to the locale tool pages. On-site search uses the locale
`keywords`. The cross-promo for supercut stays English-only (it is an English
product) and is left off locale home pages.

### Language switcher

A small link list in the footer ("English · Español · Português · Deutsch ·
Français"), each item linking to the same tool in that language. No banner, no
auto-redirect, no cookie.

### Headers, worker and service worker

- `public/_headers`: COOP and COEP rules for every translated AI slug
  (6 tools × 4 locales). A test builds the expected list from the content files and
  fails if one is missing.
- The service worker caches navigations by URL, so locale pages need no change. Bump
  its version so the old cache does not serve stale English chrome.
- The Worker only handles `/ffmpeg/*`, `/models/*`, `/mcp`, `/mcp-files/*`. No change.
- `html_handling: drop-trailing-slash` applies to `/es/cortar-audio` too. The locale
  home page canonical is `/es` with no trailing slash, to match.
- The 404 page stays English.

### Agent files

- `llms.txt`: a new section, "Other languages", listing the locale home pages and
  saying that every tool has a page in es, pt-BR, de and fr.
- `tools.json`: each tool gains `localizedUrls: { es, "pt-BR", de, fr }`. The rest of
  the shape is unchanged, so current consumers do not break.

## Production of the translations

1. **Keyword step, per locale.** For each tool, find the native head term and two or
   three variants. Sources: Google autocomplete in that language, titles and slugs of
   localized competitor pages (123apps, ihateaudio.app, vocalremover.org), and
   common usage. Output: `src/i18n/glossary/<locale>.md` with, per tool, the chosen
   slug, head term and variants, plus a fixed list of UI terms (file, export,
   download, selection, fade, bitrate, and so on) so that all pages use the same
   words.
2. **Writing.** Write each locale page fresh from the English facts and structure,
   around the head term. Do not translate sentence by sentence. House style holds in
   every language: plain, short, no exclamation marks, no em dash, no "awesome".
   Register: `tú` (es), `você` (pt-BR), `du` (de), `vous` (fr). `du` and `tú` match
   the informal English voice; `vous` is the norm for French web tools.
3. **Independent review, per locale.** A separate agent reads every page of one locale
   against the glossary and the English facts. It flags literal phrasing, wrong or
   inconsistent terms, wrong register, changed facts and keyword stuffing. Fixes are
   applied before commit.

Work can run in parallel per locale (one writer agent per locale), because the files
do not overlap.

**Keyword sources (builder's call).** There is no volume data (no Search Console
export by locale, no DataForSEO). The builder uses Google autocomplete in each
language (`hl`/`gl` per locale, fetched with no user data in the request), the titles
and slugs of localized competitor pages, and judgement. The glossary records the
source of each choice. Slugs are permanent; a slug change after indexing needs a
301, which `wrangler.jsonc` does not do today, so slugs are chosen with care and not
changed on this branch.

**Two tools, one native term (builder's call).** Some pairs collapse to one term in a
locale: `audio-compressor` / `dynamic-compressor`, `speed-changer` /
`tempo-changer`, `vocal-remover` / `acapella-extractor`, `audio-converter` /
`mp3-converter`. Rule: the tool whose job matches the dominant search intent takes
the head term; the other takes a qualified variant that names its own job
("reducir el tamaño de un audio" for the file-size compressor, "compresor de audio"
for the dynamics one; "cambiar el tempo sin cambiar el tono" for the tempo changer).
The two pages link to each other in the first paragraph so a visitor who lands on the
wrong one gets to the right one. The glossary lists each such pair and its split.

## Transcription in the four languages (owner's decision: option 3)

`audio-transcriber` and `subtitle-generator` use `whisper-tiny-en`, which reads
English speech only. A locale visitor who searches "transcribir audio" has audio in
their own language, so on this branch the locale pages get a multilingual model.

- New model entry `WHISPER_MULTI` in `src/lib/ai/models.ts`: `Xenova/whisper-tiny`
  (the multilingual conversion of `openai/whisper-tiny`), quantized graphs, same
  layout as `whisper-tiny-en`, in `public/models/<version>/whisper-tiny/`. Size is
  close to the English model (about 41 MB); the setup panel reads the real byte count.
- English pages keep `whisper-tiny-en`. It is more accurate on English at the same
  size, and English visitors gain nothing from the change.
- Locale pages load `whisper-tiny` and pass `language` (`spanish`, `portuguese`,
  `german`, `french`) and `task: 'transcribe'` to the pipeline. A language control on
  the page lets the visitor pick another language (the five site languages plus
  "detect"), because a German visitor can have an English recording.
- The locale FAQ says what the model is good and bad at, in the same honest tone as
  the English FAQ: the tiny model is weaker on accents, noise and names than the large
  models.
- `DEPLOY.md` gains the download commands for `whisper-tiny`, next to the existing
  ones for `whisper-tiny-en`.
- **Owner steps, not done on this branch:** the model files are gitignored and
  production serves them from R2. Before the locale transcriber pages work in
  production, run `npm run models:upload` (the owner approves that upload). Until then,
  the two locale pages load but the model download fails with the existing
  "model-load-failed" error. The report says this clearly.
- Verified locally: one Spanish and one German speech clip transcribe through the
  locale page with the local model files (the method in the memory note on audio
  measurement: Playwright against the built site).

## What counts as visible copy (builder's call)

In scope, translated:

- DOM text in controls, ToolShell, ToolPage, header, footer, home page.
- Runtime messages: progress, errors, export bar, aria labels, status text.
- Text drawn on canvas panels (for example the labels drawn in `src/lib/send.ts`).
- Download file-name suffixes (`song-trimmed.mp3` becomes `song-recortado.mp3`),
  ASCII only, no accents, so that every file system accepts them.
- Musical note names in the key finder: solfège in `es`, `pt-BR` and `fr`
  ("La menor"); German letter names with `H` for B ("a-Moll", "H-Dur"). Agent
  results stay in English letter names, because agents read English.

Out of scope, stays English:

- WebMCP and agent descriptions and results, `llms.txt`, `tools.json`, `/mcp`.
- Format names and units (MP3, WAV, kbps, LUFS, Hz, dB).

The mixed-language guard in the tests also checks canvas labels through the
strings table, not the pixels: a unit test asserts that every canvas label is read
through `t()`.

## Tests and checks

Extended, not replaced:

- `tests/e2e/site.spec.ts`
  - `ALL_PATHS` includes the locale home pages and every locale tool page, so "loads
    clean", one `h1`, title and description lengths, canonical, social card per page
    and the em dash check run on all of them.
  - Per locale: unique titles and unique descriptions across that locale's pages.
  - JSON-LD on locale tool pages parses and has the four types, with `inLanguage`.
  - `hreflang`: every translated page lists five languages plus `x-default`, every
    target returns 200, and the set is reciprocal.
  - `<html lang>` matches the locale.
  - Content quality: more than 450 words of `main` text for each locale tool page.
  - Mixed-language guard: on a sample of locale pages, the visible text of the tool
    controls contains no string from the English `ui` set (except brand names and
    format names).
  - Sitemap lists every locale URL with alternates.
  - `tools.json` carries `localizedUrls`, and `llms.txt` lists the locale home pages.
  - `_headers` has a COOP/COEP rule for every translated AI slug.
- `scripts/seo-audit.mjs`: already reads all of `dist/`, so it covers locale pages.
  Add: a warning when a page has `hreflang` targets that do not exist in `dist/`.
- Unit test: every locale content file has every key of the English `ui` object, and
  no title or description is outside the length rules.
- Vocabulary overlap between locale pages of the same locale stays low, measured with
  the same method as English (the English converter pages are at 22%).

## Done

- `npm run build` passes (registry check, astro check, CSP and asset checks).
- `npm run seo` reports 0 errors.
- The e2e site spec passes.
- All four locales are complete for all 49 tools and the home page.
- The locale transcriber and subtitle pages run on `whisper-tiny` locally. The R2
  upload is an owner step.
- Committed on the branch. No push, no deploy.
- The report states the page count per language and anything left untranslated.

## Left to the builder

- The exact keys of the shared `ui` dictionary and how `t()` interpolates parameters.
- Whether the English `ui` strings for a tool live in `src/tools/<slug>.strings.ts` or
  at the top of the component, provided English text exists in one place only.
- Order of the refactor (one tool at a time with the English e2e suite as the guard is
  the expected method).
- How plural forms are handled (`Intl.PluralRules` is enough for these four
  languages).
- Number and time formatting per locale (`Intl.NumberFormat`), as long as timecode
  inputs still accept the format the parser reads.
