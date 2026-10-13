# Plan 04 — "My account" button and interim account page

## Why
Visitors who already use DroidThumb need an obvious way to their account (their devices and AI connections). A web account page needs server work and can only work once production switches to accounts, so for now the button leads to a short page that sends people to the app, where the account lives today.

## Scope
droidthumb-web only. Add a green "My account" button to the shared header on every page, add a new account.html page, and adjust the styles.

## Design

### Header (every page, identical)
Inside `<nav class="site-nav" aria-label="Main">`, after the last `</details>` (the Services menu) and before `</nav>`, add exactly:
```html
    <a class="account-button" href="/account.html">My account</a>
```
Nothing else in the header changes. All eight pages (index, install, connect, services, privacy, terms, 404, account) carry the identical header; the checker's shared-blocks rule enforces this.

### New page: account.html
Same shell as the other pages (head, header, preview banner, footer, nav.js script before `</body>`).
- `<title>My account — DroidThumb</title>`
- description: `Where to find your DroidThumb account, devices and AI connections.`
- `<main>` contains only:
```html
<h1>My account</h1>
<p>For now, your account lives in the DroidThumb app on your phone. Open the app's <strong>Account</strong> card to see your AI connections and revoke any of them.</p>
<p>A web account page, where you can see all your devices and AI connections in one place, is on the way.</p>
<p><a class="button" href="/install.html">Don't have the app yet? Install it</a></p>
```

### Styles (`assets/style.css`)
1. Add a colour variable `--account` to `:root` (light: `#1f8a4c`) and to the dark-mode `:root` (dark: `#3fb96f`).
2. `.site-nav`: add `flex-wrap: wrap` and `align-items: center`.
3. `.account-button`: `display: inline-flex`, `align-items: center`, at least 44px tall, padding `0 1rem`, margin-left `0.5rem`, background `var(--account)`, colour `var(--bg)`, `font-weight: 600`, no underline, `border-radius: 0.375rem`. On hover and keyboard focus: `filter: brightness(0.92)`.
4. The last menu's panel is right-aligned by a selector using `details.menu:last-child`. The button is now the nav's last child, so change that selector to `details.menu:last-of-type > ul` (same declarations).
5. Nothing else changes.

## Tests
- No checker or test changes. `npm test` passes on the real site with zero errors, now with eight pages; shared-blocks confirms the header is identical everywhere.

## Out of scope — do not touch
- Menu contents, footer, preview banner, and every page's main content (account.html's is new).
- `.github/`, `CNAME`, hosting or deploy files, other repos, npm packages, images, logos, fonts.
- Checker rules and tests.

## Decision log
Add to `docs/decisions-log.md` (a blank line before it, no `>` on that line):

> **Oct 2026 — Account button points to an interim page.** The header's "My account" button links to `/account.html`, which sends people to the app. When the web account page exists on `app.droidthumb.com` (after production switches to accounts), change the button's link in every page's header to it and retire account.html.
