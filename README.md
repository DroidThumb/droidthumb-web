# droidthumb-web

The public website for DroidThumb (droidthumb.com): plain static HTML and CSS, no build step and
no dependencies.

## Preview

```
python3 -m http.server 8080
```

from the repo root, then open http://localhost:8080.

## Check

```
npm test
```

runs the checker's unit tests, then checks every page (broken links, anchors, external resources,
placeholder counts). Pages with unfinished copy contain elements marked `class="placeholder"`;
their text says what goes there.

## Layout

- Pages (`index.html`, `install.html`, `connect.html`, `privacy.html`, `terms.html`, `404.html`)
  in the repo root. The header and footer are copied into each page — there is no build step.
- `assets/style.css` is the only stylesheet.
- `scripts/check.mjs` is the page checker; `scripts/check.test.mjs` its unit tests.
- Plans live in `docs/plans/`; implementation decisions in `docs/decisions-log.md`.
