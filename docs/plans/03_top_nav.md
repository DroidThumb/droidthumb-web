# Plan 03 — Top navigation bar with dropdown menus

## Why
The header has two plain links. Visitors need a clear menu: getting the app installed, connecting their AI, and the services DRH Consulting offers. Dropdowns keep the bar short on a phone.

## Scope
droidthumb-web only. Replace the header on every page with a nav bar of three dropdown menus, add a Services stub page, add one small script, add an id to install step 5, and add a checker rule that keeps the header and footer identical on every page.

## Design

### Header (identical on every page, replacing the current header)
```html
<header class="site-header">
  <a class="wordmark" href="/">DroidThumb</a>
  <nav class="site-nav" aria-label="Main">
    <details class="menu">
      <summary>Install</summary>
      <ul>
        <li><a href="/install.html">On your phone</a></li>
        <li><a href="/install.html#account">Create your account</a></li>
        <li><a href="/install.html#restricted">If Android blocks it</a></li>
      </ul>
    </details>
    <details class="menu">
      <summary>Connect</summary>
      <ul>
        <li><a href="/connect.html#claude">Claude</a></li>
        <li><a href="/connect.html#chatgpt">ChatGPT</a></li>
        <li><a href="/connect.html#custom">Other MCP clients</a></li>
      </ul>
    </details>
    <details class="menu">
      <summary>Services</summary>
      <ul>
        <li><a href="/services.html#app-development">App development</a></li>
      </ul>
    </details>
  </nav>
</header>
```
The preview banner and footer stay exactly as they are.

### Pages
1. All seven pages (index, install, connect, privacy, terms, 404, services) get the header above, and `<script src="/assets/nav.js" defer></script>` immediately before `</body>`. On connect.html it goes after the existing copy.js script tag.
2. install.html: add `id="account"` to step 5's `<li>` (the "Sign in with Google" step). No other change to its content.
3. New services.html, same shell as the other pages:
   - `<title>Services — DroidThumb</title>`
   - description: `Services from DRH Consulting, the company behind DroidThumb.`
   - `<main>` contains only:
```html
<h1>Services</h1>
<section id="app-development">
  <h2>App development</h2>
  <p class="placeholder">[D1] What we offer for app development, who it is for, and how to get in touch</p>
</section>
```

### Script (`assets/nav.js`, under about 30 lines, no dependencies)
The menus work without JavaScript (`<details>` opens and closes on tap or click). The script only improves them:
1. Opening one `details.menu` closes any other open one (use the `toggle` event).
2. A click anywhere outside an open menu closes it.
3. Pressing Escape closes open menus and moves focus to that menu's `<summary>`.
4. Clicking a link inside a menu closes that menu.

### Styles (`assets/style.css`)
1. The current rules `.site-header nav a, .site-footer nav a { ... }` and the matching `:hover` rule apply to both header and footer. Split them so the footer's look is unchanged, and drop the header part (header links now live in menus).
2. `.site-header`: allow wrapping (`flex-wrap: wrap`) so on narrow phones the nav drops below the wordmark.
3. `.site-nav`: a row of the three menus, small gap.
4. `details.menu`: `position: relative`. `summary`: no default marker (`list-style: none` and `summary::-webkit-details-marker { display: none; }`), a small ▾ after the text via `::after`, `cursor: pointer`, at least 44px tall, horizontal padding.
5. Menu panel (`details.menu > ul`): absolutely positioned under the summary (`top: 100%`, `left: 0`), `z-index: 10`, `min-width: 12rem`, background `var(--bg)`, `1px solid var(--border)`, `border-radius: 0.375rem`, a subtle shadow, list bullets and padding reset. The last menu's panel aligns right instead (`right: 0; left: auto`) so it never runs off the screen edge.
6. Panel links: `display: block`, at least 44px tall, padding `0.5rem 0.75rem`, colour `var(--fg)`, no underline; on hover or keyboard focus, a light background using `var(--border)`.
7. Works in light and dark mode through the existing variables only.

### Checker (`scripts/check.mjs`)
New rule `shared-blocks`: take the `<header class="site-header">...</header>` block and the `<footer class="site-footer">...</footer>` block from `/index.html` as the reference. Every other page whose header block differs (exact string match, after trimming) gets one error naming the header; the same for the footer. A page missing either block gets an error for each missing one. If `/index.html` is not among the pages, skip this rule.

## Tests
- `scripts/check.test.mjs`, new cases for `shared-blocks`: identical header and footer on two pages pass; a page whose header differs gets exactly one `shared-blocks` error and the index page gets none; a page with a different footer gets one error; a page with no header gets one error; no `/index.html` among pages gives no `shared-blocks` errors.
- Existing tests unchanged and still passing. `npm test` passes on the real site with zero errors.

## Out of scope — do not touch
- Footer markup, preview banner, page content other than install step 5's id and the new services page.
- `.github/`, `CNAME`, hosting or deploy files, other repos, npm packages, images, logos, fonts.
- Existing checker rules and tests.

## Decision log
Add to `docs/decisions-log.md` (with a blank line before it, no `>` on that line):

> **Oct 2026 — Dropdown menus use `<details>`.** The top bar's menus are `<details>` elements, so they open and close without JavaScript and work by tap on phones. `assets/nav.js` only adds closing other menus, closing on outside click and on Escape. The checker's `shared-blocks` rule keeps the copied header and footer identical across pages.
