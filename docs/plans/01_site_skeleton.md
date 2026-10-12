# Plan 01 — Site skeleton, home page and page checker

## Why
DroidThumb needs a public site (roadmap step D4) so strangers can install the app and connect
their AI, and so Google will publish the OAuth consent screen, which needs a live home page and
privacy policy. The final home page copy (D1), the legal text and the logo aren't ready, so this
milestone builds the structure with clearly marked placeholders for that copy to drop into.

## Scope
droidthumb-web only. Shared stylesheet, home page, 404 page, stub pages for install, connect,
privacy and terms, a zero-dependency checker with unit tests, and a README. Plan 02 fills in the
install and connect pages.

## Files
| Path | What |
|---|---|
| `package.json` | name `droidthumb-web`, `"private": true`, the two scripts below, **no dependencies or devDependencies** |
| `index.html` | home page |
| `install.html`, `connect.html` | stubs (filled by plan 02) |
| `privacy.html`, `terms.html` | stubs (legal text is drafted separately) |
| `404.html` | not-found page |
| `assets/style.css` | the only stylesheet |
| `scripts/check.mjs` | the checker |
| `scripts/check.test.mjs` | unit tests for the checker, using `node:test` |
| `README.md` | what this repo is, how to preview, `npm test` |
| `docs/decisions-log.md` | create it, with the entry at the end of this plan |

Scripts:
```json
"test": "node --test scripts/check.test.mjs && node scripts/check.mjs",
"check": "node scripts/check.mjs"
```

## Design

### Rules for every page
1. Starts with `<!doctype html>`, then `<html lang="en-GB">`.
2. `<head>` contains `<meta charset="utf-8">`,
   `<meta name="viewport" content="width=device-width, initial-scale=1">`, a `<title>` ending in
   ` — DroidThumb` that differs from every other page's, a non-empty
   `<meta name="description" content="…">`, and `<link rel="stylesheet" href="/assets/style.css">`.
3. Links between pages are root-relative with the `.html` extension (`/install.html`,
   `/connect.html#claude`). The home page is `/`.
4. The header and the preview banner come first in `<body>`, then `<main>`, then the footer.
   Use exactly this header and footer on every page:

```html
<header class="site-header">
  <a class="wordmark" href="/">DroidThumb</a>
  <nav><a href="/install.html">Install</a> <a href="/connect.html">Connect</a></nav>
</header>
<p class="preview-banner">Early preview: it works, but expect rough edges.</p>
```

```html
<footer class="site-footer">
  <nav><a href="/privacy.html">Privacy</a> <a href="/terms.html">Terms</a> <a href="https://github.com/DroidThumb/droidthumb-android">Source code</a></nav>
  <p>DroidThumb is run by DRH Consulting Ltd, company number 15959641. <span class="placeholder">[LEGAL] Registered office address</span></p>
</footer>
```

5. Placeholder convention: unfinished copy is an element with `class="placeholder"` whose text
   starts with a tag (`[D1]`, `[D3]`, `[D6]`, `[W2]`, `[LEGAL]`) and says what goes there.

### Home page (`index.html`)
Title `DroidThumb — let your AI use your phone`; description `Connect Claude, ChatGPT or another
AI to your Android phone so it can use your apps for you.` Inside `<main>`, these sections in this
order, with exactly this text:

```html
<section id="hero">
  <h1 class="placeholder">[D1] Headline: one line saying what DroidThumb lets your AI do</h1>
  <p class="placeholder">[D1] One or two sentences under the headline</p>
  <p><a class="button" href="/install.html">Install the app</a> <a class="button secondary" href="#how">How it works</a></p>
</section>
<section id="demo">
  <h2>See it in action</h2>
  <div class="placeholder video-box">[D6] Demo video or GIF</div>
</section>
<section id="how">
  <h2>How it works</h2>
  <ol class="steps">
    <li><strong>Install the app</strong> on your Android phone. <a href="/install.html">Install guide</a></li>
    <li><strong>Sign in with Google</strong> in the app. This connects the phone to your DroidThumb account.</li>
    <li><strong>Connect your AI.</strong> Add DroidThumb to Claude, ChatGPT or another MCP client. <a href="/connect.html">Connection guide</a></li>
  </ol>
</section>
<section id="examples">
  <h2>What it can do today</h2>
  <div class="placeholder">[D1] Three to five concrete examples</div>
</section>
<section id="trust">
  <h2>You stay in control</h2>
  <ul>
    <li>A bar on your screen shows whenever your AI is using the phone, with Pause and Stop.</li>
    <li>When your AI reads the screen, what's on it is sent to that AI's provider (for example Anthropic or OpenAI).</li>
    <li>You can disconnect any AI from the app at any time.</li>
    <li>The Android app is open source.</li>
  </ul>
</section>
<section id="automate">
  <h2>What would you automate?</h2>
  <p class="placeholder">[D1] Short ask, plus a way to reply (form or email, to be decided)</p>
</section>
```

### Stub pages
Each has the shared header and footer and a `<main>` with only:
| Page | Title | `<h1>` | Placeholder paragraph |
|---|---|---|---|
| `install.html` | `Install — DroidThumb` | `Install DroidThumb` | `[W2] Install steps (plan 02)` |
| `connect.html` | `Connect your AI — DroidThumb` | `Connect your AI` | `[W2] Connection guides (plan 02)` |
| `privacy.html` | `Privacy — DroidThumb` | `Privacy policy` | `[LEGAL] Privacy policy text` |
| `terms.html` | `Terms — DroidThumb` | `Terms of use` | `[LEGAL] Terms of use text` |
| `404.html` | `Page not found — DroidThumb` | `Page not found` | none; instead `<p><a href="/">Go to the home page</a></p>` |

Write a short, factual description for each stub page's meta description (for example
`Install the DroidThumb app on your Android phone.`).

### Stylesheet (`assets/style.css`)
- Font: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. No web fonts.
- Colours as variables on `:root`: `--bg`, `--fg`, `--muted`, `--accent`, `--border`, with dark
  values under `@media (prefers-color-scheme: dark)`. The accent is a stand-in until the logo
  arrives; pick one blue.
- Mobile first. Header, main and footer content: `max-width: 42rem`, centred, `1rem` side padding.
- `.button`: accent background, readable text, at least 44px tall. `.button.secondary`: outlined.
- `.placeholder`: 2px dashed outline in an amber colour, so unfinished copy is obvious in preview.
- `.preview-banner`: small, muted strip under the header.
- `.video-box`: `aspect-ratio: 16 / 9`.
- Only rules for classes and elements these pages use. Keep it under about 150 lines.

### Checker (`scripts/check.mjs`)
Exports `checkSite({ pages, css, files })`:
- `pages`: an object mapping a page's path (`"/index.html"`) to its HTML.
- `css`: an object mapping a stylesheet's path to its text.
- `files`: an array of every root-relative path that exists (pages, `/assets/...`).

Returns `{ errors, placeholders }`. `errors` is a list of `{ file, rule, message }`.
`placeholders` maps each page to its count of `class="placeholder"` occurrences (a report only,
never an error).

Run directly (`node scripts/check.mjs`), it reads every `*.html` in the repo root and every
`assets/*.css`, builds `files` from what is on disk, calls `checkSite`, prints each error as
`<file>: <rule>: <message>`, prints the placeholder count per page, and exits with code 1 if there
are any errors. Guard this part so importing the module in tests does not run it
(`import.meta.url === pathToFileURL(process.argv[1]).href`). Regular expressions are fine for
parsing; attribute values always use double quotes.

Rules, by the name printed in output:
1. `head`: one error per missing item from "Rules for every page" items 1 and 2 (doctype,
   `lang="en-GB"`, charset, viewport, non-empty title, non-empty description).
2. `title-unique`: two or more pages share a title (one error per page involved).
3. `link`: an `href` or `src` value starting with `/` but not `//`, whose path (after removing
   any `#fragment` and `?query`) isn't in `files`. `/` means `/index.html`.
4. `anchor`: an `href` with a fragment (`#how`, `/#how`, `/connect.html#claude`) whose target
   page has no element with that `id`. A fragment-only `href` targets the same page. An empty
   fragment (`href="#"`) is an error.
5. `external-resource`: any `src` value, or the `href` of a `<link>` tag, starting with `http:`,
   `https:` or `//`; or, in CSS, an `@import` or `url(...)` whose value starts with one of those.
   An `<a href>` to another site is allowed.
6. `footer`: the page does not contain `DRH Consulting Ltd`.

Links that start with `mailto:`, `tel:`, `http:` or `https:` in an `<a>` are not checked by rules
3 and 4.

Worked examples:
| Input | Result |
|---|---|
| on `/index.html`: `<a href="#how">`, and `/index.html` contains `id="how"` | ok |
| on `/index.html`: `<a href="/connect.html#chatgpt">`, `/connect.html` has no `id="chatgpt"` | `anchor` error on `/index.html` |
| `<a href="/">` with `/index.html` in `files` | ok |
| `<a href="/install.html?x=1">` with `/install.html` in `files` | ok |
| `<a href="/missing.html">` | `link` error |
| `<link rel="stylesheet" href="https://fonts.googleapis.com/css2">` | `external-resource` error |
| `<img src="//cdn.example.com/a.png">` | `external-resource` error |
| `<a href="https://github.com/DroidThumb/droidthumb-android">` | ok |
| CSS `@import url("https://example.com/a.css");` | `external-resource` error |

## Tests
- `scripts/check.test.mjs`: for each of the six rules, at least one case that passes and one that
  fails, built from small in-memory HTML strings passed to `checkSite`. Include every worked
  example above. One test that the placeholder count is right for a page with two placeholders.
- `npm test` passes on the real site with zero errors.

## Out of scope — do not touch
- `.github/`, `CNAME`, any hosting or deploy file, and every other repo (don't read them either).
- npm packages of any kind.
- JavaScript in pages (plan 02 adds one small script).
- Images, logos (especially Claude's and ChatGPT's), icons, fonts.
- Any user-facing text this plan doesn't give verbatim, apart from the stub pages' meta
  descriptions. Everything else is a placeholder. No legal text.

## Decision log
Add to `docs/decisions-log.md`:

> **Oct 2026 — Plain static site, no build step.** Plain HTML and CSS in the repo root, no
> framework, no dependencies, nothing loaded from other hosts. Why: a handful of pages; works on
> any static host (GitHub Pages or the droplet's Caddy), so hosting can be decided later; nothing
> to keep patched; no third-party requests means no cookie banner and fits the privacy story.
> Cost: the header and footer are copied into each page, and `scripts/check.mjs` catches broken
> links and anchors.
