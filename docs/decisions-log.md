# Decisions log

Implementation decisions made where the spec was open, wrong or silent. Newest last.

> **Oct 2026 — Plain static site, no build step.** Plain HTML and CSS in the repo root, no
> framework, no dependencies, nothing loaded from other hosts. Why: a handful of pages; works on
> any static host (GitHub Pages or the droplet's Caddy), so hosting can be decided later; nothing
> to keep patched; no third-party requests means no cookie banner and fits the privacy story.
> Cost: the header and footer are copied into each page, and `scripts/check.mjs` catches broken
> links and anchors.

> **Oct 2026 — Install and connect steps mirror the app.** The site's setup steps are taken from
> the app's onboarding strings and connector instruction screens in `droidthumb-android`. When
> those change, change the site to match.

> **Oct 2026 — Dropdown menus use `<details>`.** The top bar's menus are `<details>` elements, so they open and close without JavaScript and work by tap on phones. `assets/nav.js` only adds closing other menus, closing on outside click and on Escape. The checker's `shared-blocks` rule keeps the copied header and footer identical across pages.

> **Oct 2026 — Account button points to an interim page.** The header's "My account" button links to `/account.html`, which sends people to the app. When the web account page exists on `app.droidthumb.com` (after production switches to accounts), change the button's link in every page's header to it and retire account.html.

> **Oct 2026 — Redesign: brand colours, logo and self-hosted fonts.** Colours and logo come from hq `brand/` (orange #FF5A1F, ink #15171B, cream #F3F0E8, teal accent). The logo is inlined as SVG in the shared header so its ink parts follow the light/dark theme. Fonts (Oxanium for headings and the wordmark, Instrument Sans for text) are served from `/assets/fonts/` because the checker forbids loading from other hosts.

> **18 Dec 2026 — Privacy policy, terms and registered office.** `privacy.html` and `terms.html` carry the text Daniel approved on 18 Dec (drafted by the orchestrator and checked against `droidthumb-server` and `droidthumb-android`; reasoning in hq `decisions.md` and `status/website.md`). The shared footer now shows DRH Consulting's registered office. Any change to the legal text comes from Daniel, verbatim. The same pages also have to be served live at droidthumb.com/privacy and /terms (hq `status/website.md`).

> **19 Dec 2026 — Alpha launch copy:** 'alpha' label and a Report a problem link on every page; open-source edition, flows and multiple phones shown as coming soon; install page downloads the newest published release's `droidthumb.apk` directly; written setup and problem reporting on install.html (DroidThumb/hq decisions.md, 18 Dec).

> **23 Dec 2026 — Unfinished parts removed.** Daniel asked for everything unfinished to come off the site, so visitors no longer see placeholder boxes. Removed: the home page demo and "Need an automation built?" sections, `services.html` with its menu and footer links, the three "last checked" lines on connect.html and the screenshot box on install.html. The "coming soon" copy approved on 19 Dec stays. Put the demo section back when the GIF is recorded, and Services when its copy is written (`git show edfd889:index.html`, `git show edfd889:services.html`).

> **27 Dec 2026 — Favicon.** The violet mark on an ink tile, matching the app's release icon so it shows on light and dark browser themes. `assets/favicon.svg` is the source; `favicon.ico`, `assets/icon-192.png` and `assets/apple-touch-icon.png` are rendered from it.
