# Plan 05 — Visual redesign: brand colours, logo, fonts and the new home page

## Why
The site works but looks plain. Daniel designed a new look on a design canvas (logo, colours, type, home page layout and copy). This plan brings that look to the real site. Brand reference: hq `brand/README.md`.

## Scope
droidthumb-web only. Change `assets/style.css` (colours, fonts, header, footer, buttons, home page styles), the shared header and footer in all eight pages (identical everywhere, as today), and the `<main>` of `index.html`. Other pages keep their content and pick up the new look through the shared stylesheet.

## Design

### 1. Fonts (self-hosted)
The checker forbids loading anything from another host, so the fonts are served from this site. Add at the top of `assets/style.css`:
```css
@font-face {
  font-family: "Oxanium";
  src: url("/assets/fonts/oxanium-latin-wght-normal.woff2") format("woff2");
  font-weight: 200 800;
  font-display: swap;
}

@font-face {
  font-family: "Instrument Sans";
  src: url("/assets/fonts/instrument-sans-latin-wght-normal.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
```
Do NOT create `assets/fonts/` or any font file, and do not download anything. Daniel adds the two .woff2 files himself in a separate commit. Until then the fallback fonts show, which is expected.

### 2. Colour variables
Replace the two `:root` blocks (light, and dark inside `@media (prefers-color-scheme: dark)`) with exactly:
```css
:root {
  --bg: #f3f0e8;
  --surface: #ffffff;
  --raised: #e9e5da;
  --fg: #15171b;
  --muted: #5a5d63;
  --border: #d8d3c6;
  --brand: #ff5a1f;
  --on-brand: #15171b;
  --accent: #0b6f79;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #15171b;
    --surface: #1d2025;
    --raised: #262a30;
    --fg: #f3f0e8;
    --muted: #a6a49e;
    --border: #343840;
    --brand: #ff5a1f;
    --on-brand: #15171b;
    --accent: #5cc8cf;
  }
}
```
`--account` is removed; nothing may still use it.

### 3. Base styles (edit the existing rules)
1. `body`: `font-family: "Instrument Sans", system-ui, -apple-system, "Segoe UI", sans-serif;` and `font-size: 1.0625rem;` (keep the rest).
2. Width: the rule `.site-header, main, .site-footer` becomes two rules: `main` keeps `max-width: 42rem`; `.site-header, .site-footer` get `max-width: 75rem`. Both keep `margin: 0 auto; padding: 0 1rem;`.
3. `h1, h2`: add `font-family: "Oxanium", "Instrument Sans", system-ui, sans-serif; font-weight: 700; letter-spacing: -0.02em;`.
4. `.wordmark`: replace its declarations with `display: inline-flex; align-items: center; gap: 0.6rem; min-height: 44px; font-family: "Oxanium", "Instrument Sans", system-ui, sans-serif; font-weight: 700; font-size: 1.5rem; color: var(--fg); text-decoration: none;`
5. New rules: `.wordmark .logo { height: 40px; width: auto; }`, `.logo-ink { fill: var(--fg); }`, `.brand-t { color: var(--brand); }`.
6. `details.menu summary`: add `font-weight: 500;`. `details.menu > ul`: background `var(--surface)`.
7. `.account-button`: background `var(--brand)`, colour `var(--on-brand)`, `border-radius: 999px`, padding `0 1.1rem` (keep the rest).
8. `.button`: `display: inline-flex; align-items: center;`, padding `0.75rem 1.5rem`, background `var(--brand)`, colour `var(--on-brand)`, border `1px solid var(--brand)`, `border-radius: 14px` (keep the rest).
9. `.button.secondary`: background `var(--surface)`, colour `var(--fg)`, `border-color: var(--border)`.
10. New: `.button.dark { background: var(--fg); color: var(--bg); border-color: var(--fg); }`
11. Links stay `color: var(--accent)` (now teal). The copy-box button keeps `var(--accent)`.

### 4. Header (all eight pages, identical)
Replace only the line `<a class="wordmark" href="/">DroidThumb</a>` with these lines (the SVG is one line; copy it exactly):
```html
  <a class="wordmark" href="/">
    <svg class="logo" viewBox="24 54 392 380" aria-hidden="true" focusable="false"><g fill="#FF5A1F"><g transform="translate(249.9 118.95) rotate(45) scale(0.89) translate(-202.3 -127.25)"><path d="M202.3,36.75 H226 A35,35 0 0 1 261,71.75 V117.25 A10,10 0 0 1 251,127.25 H202.3 Z"/></g><g transform="rotate(15 229 219)"><path fill-rule="evenodd" d="M202,250 V159.5 A27,27 0 0 1 256,159.5 V250 Z M238.5,159.2 A9.5,9.5 0 1 0 219.5,159.2 A9.5,9.5 0 1 0 238.5,159.2 Z"/></g><path d="M181,207.25 H383.6 A24,24 0 0 1 383.6,255.25 H181 Z"/><path d="M202.3,231 H255.7 V370 A8,8 0 0 0 263.7,378 H394 V396 A30,30 0 0 1 364,426 H262.3 A60,60 0 0 1 202.3,366 Z"/></g><g class="logo-ink"><path fill-rule="evenodd" d="M31.7,196.75 H107.3 A73.7,75.5 0 0 1 181,272.25 V350.5 A73.7,75.5 0 0 1 107.3,426 H31.7 Z M100.4,369.5 A18.6,18.6 0 1 0 63.2,369.5 A18.6,18.6 0 1 0 100.4,369.5 Z"/><path d="M271.7,271.25 H370.3 A20,20 0 0 1 370.3,311.25 H271.7 Z"/><path d="M271.7,324.75 H359.35 A18.75,18.75 0 0 1 359.35,362.25 H271.7 Z"/></g></svg>
    <span>Droid<span class="brand-t">T</span>humb</span>
  </a>
```
The menus and the My account button stay exactly as they are.

### 5. Footer (all eight pages, identical)
Replace the whole `<footer class="site-footer">…</footer>` block with:
```html
<footer class="site-footer">
  <div class="footer-top">
    <a class="wordmark" href="/">Droid<span class="brand-t">T</span>humb</a>
    <nav aria-label="Footer"><a href="/install.html">Install</a> <a href="/connect.html">Connect</a> <a href="/services.html">Services</a> <a href="/privacy.html">Privacy</a> <a href="/terms.html">Terms</a> <a href="https://github.com/DroidThumb/droidthumb-android">Source code</a></nav>
  </div>
  <p>DroidThumb is a product of DRH Consulting Ltd, registered in England and Wales, company number 15959641. <span class="placeholder">[LEGAL] Registered office address</span></p>
</footer>
```
Add: `.site-footer .footer-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; }` and `.site-footer .wordmark { font-size: 1.25rem; }`.

### 6. Home page: replace the whole `<main>…</main>` of index.html with exactly
```html
<main class="home">
  <section id="hero" class="hero">
    <div class="hero-text">
      <p class="badge"><span class="dot" aria-hidden="true"></span>Early preview · Android</p>
      <h1>Automate phones with AI</h1>
      <p class="lead">DroidThumb connects Claude, ChatGPT or your own agent to your Android phone. It taps, types and scrolls through apps for you — even apps with no API. No computer needed.</p>
      <p class="actions"><a class="button" href="/install.html">Install the app</a> <a class="button secondary" href="/connect.html">Connect your AI</a></p>
      <p class="small"><strong>Free</strong> for one phone. Works with Claude, ChatGPT and any MCP client.</p>
    </div>
    <div class="phone" aria-hidden="true">
      <div class="phone-row"></div>
      <div class="phone-row active"><span class="tap"></span></div>
      <div class="phone-row"></div>
      <div class="phone-row"></div>
      <div class="control-bar"><span class="dot"></span><span class="label">Opening your latest order</span><span class="ctl"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></span><span class="ctl"><svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1"/></svg></span></div>
    </div>
  </section>
  <section id="how" class="band">
    <h2>Three steps, about five minutes.</h2>
    <div class="cards">
      <div class="card"><span class="num">01</span><h3>Install the free app</h3><p>Sign in with Google and switch on the accessibility permission. Your phone connects itself.</p></div>
      <div class="card"><span class="num">02</span><h3>Add it to your AI</h3><p>Paste one link into Claude, ChatGPT or any client that speaks MCP (Model Context Protocol).</p></div>
      <div class="card"><span class="num">03</span><h3>Ask for something</h3><p>"Check where my parcel is." Your AI opens the app and does it while you watch.</p></div>
    </div>
  </section>
  <section id="demo">
    <h2>See it work.</h2>
    <div class="placeholder video-box">[D6] Demo video or GIF</div>
  </section>
  <section id="trust">
    <h2>You stay in charge.</h2>
    <div class="features">
      <div><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="14" width="18" height="6" rx="3"/><path d="M8 17h3"/></svg><h3>A control bar on screen</h3><p>See what your AI is doing as it happens. Pause or stop it any time.</p></div>
      <div><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M13.5 4.5l-3 15"/></svg><h3>Open source</h3><p>The application is open-source and maintained by us. For your security. <a href="https://github.com/DroidThumb/droidthumb-android">Source code</a></p></div>
      <div><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.7"/><path d="M4 4v4h4"/></svg><h3>Do it once, replay it</h3><p>Save a task as a flow and run it again the same way, quickly. No LLM calls needed.</p></div>
      <div><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7H7a5 5 0 0 0 0 10h2"/><path d="M15 7h2a5 5 0 0 1 0 10h-2"/><path d="M8 12h8"/></svg><h3>Bring your own AI</h3><p>Claude, ChatGPT or your own agent. Nothing to install on a computer.</p></div>
    </div>
    <p class="note">When your AI reads the screen, what's on it is sent to that AI's provider (for example Anthropic or OpenAI). You can disconnect any AI from the app at any time.</p>
  </section>
  <section id="automate" class="cta">
    <div>
      <h2>Need an automation built?</h2>
      <p class="placeholder">[SERVICES] What DRH Consulting builds, and for whom</p>
    </div>
    <a class="button dark" href="/services.html">Get in touch</a>
  </section>
</main>
```
The `#examples` section is removed. The head (title, description) does not change.

### 7. Home page styles: append to style.css exactly
```css
main.home {
  max-width: 75rem;
  padding-top: 0;
}

.home section {
  padding: 4rem 0;
}

.home h1 {
  margin: 0;
  font-size: clamp(2.6rem, 4.5vw + 1rem, 4.75rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
}

.home h2 {
  margin: 0 0 2rem;
  font-size: clamp(2rem, 3vw + 1rem, 2.75rem);
  line-height: 1.05;
}

.home h3 {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
}

.hero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4rem;
}

.hero-text {
  flex: 1 1 28rem;
  min-width: 0;
}

.hero-text p {
  margin: 1.5rem 0 0;
}

.hero-text .badge {
  margin: 0 0 1.5rem;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.3rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  font-size: 0.875rem;
  color: var(--muted);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
}

.lead {
  max-width: 34rem;
  font-size: 1.25rem;
  color: var(--muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.small,
.note {
  font-size: 0.9375rem;
  color: var(--muted);
}

.phone {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 300px;
  height: 600px;
  margin: 0 auto;
  padding: 28px 18px 18px;
  border: 10px solid var(--raised);
  border-radius: 44px;
  background: var(--surface);
  box-shadow: 0 0 0 2px var(--brand), 0 30px 80px rgba(0, 0, 0, 0.25);
}

.phone-row {
  position: relative;
  height: 64px;
  border-radius: 14px;
  background: var(--raised);
}

.phone-row::before {
  content: "";
  position: absolute;
  top: 12px;
  left: 12px;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--border);
}

.phone-row::after {
  content: "";
  position: absolute;
  top: 27px;
  left: 64px;
  right: 60px;
  height: 10px;
  border-radius: 5px;
  background: var(--border);
}

.phone-row.active {
  outline: 2px solid var(--brand);
}

.tap {
  position: absolute;
  top: 17px;
  right: 18px;
  width: 30px;
  height: 30px;
  border: 3px solid var(--brand);
  border-radius: 50%;
  background: rgba(255, 90, 31, 0.18);
}

.control-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding: 10px 10px 10px 16px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--bg);
  font-size: 13px;
  font-weight: 500;
}

.control-bar .dot {
  background: var(--brand);
}

.control-bar .label {
  flex: 1;
}

.ctl {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--raised);
}

.ctl svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
}

.home .band {
  padding: 3rem;
  border: 1px solid var(--border);
  border-radius: 28px;
  background: var(--surface);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1.25rem;
}

.card {
  padding: 1.75rem;
  border: 1px solid var(--border);
  border-radius: 20px;
  background: var(--bg);
}

.card p,
.features p {
  margin: 0;
  color: var(--muted);
}

.num {
  display: block;
  margin-bottom: 0.75rem;
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 0.9375rem;
  color: var(--accent);
}

.home .video-box {
  border-radius: 24px;
  background: var(--surface);
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 2rem;
}

.icon {
  display: block;
  width: 28px;
  height: 28px;
  margin-bottom: 0.75rem;
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.note {
  margin: 2rem 0 0;
}

.home .cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 4rem;
  padding: 3rem;
  border-radius: 28px;
  background: var(--raised);
}

.cta > div {
  flex: 1 1 26rem;
  min-width: 0;
}

.home .cta h2 {
  margin: 0 0 0.5rem;
  font-size: 2.125rem;
}

@media (max-width: 40rem) {
  .home .band,
  .home .cta {
    padding: 1.5rem;
  }
}
```

## Tests
- No checker or test changes. `npm test` passes with zero errors on all eight pages; shared-blocks confirms the new header and footer are identical everywhere.
- Expected placeholder counts: index.html 3 ([D6], [SERVICES], [LEGAL]); every other page keeps its current count (the footer still has exactly one placeholder).

## Out of scope — do not touch
- Every page's `<head>` and `<main>` except index.html's `<main>` (account.html, install.html etc. keep their content).
- Header menus and the My account button's markup; the preview banner.
- `assets/nav.js`, `assets/copy.js`, `scripts/`, `package.json`, `.github/`, `CNAME`, hosting or deploy files, other repos.
- No new files except this plan. No font files, images or npm packages; no downloads.

## Decision log
Add to `docs/decisions-log.md` (a blank line before it, no `>` on that line):

> **Oct 2026 — Redesign: brand colours, logo and self-hosted fonts.** Colours and logo come from hq `brand/` (orange #FF5A1F, ink #15171B, cream #F3F0E8, teal accent). The logo is inlined as SVG in the shared header so its ink parts follow the light/dark theme. Fonts (Oxanium for headings and the wordmark, Instrument Sans for text) are served from `/assets/fonts/` because the checker forbids loading from other hosts.
