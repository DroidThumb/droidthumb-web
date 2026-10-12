# droidthumb-web

The public website for DroidThumb (droidthumb.com): home, install, connect, privacy, terms.

## Stack (deliberately minimal)
- Plain static HTML pages in the repo root, one stylesheet (`assets/style.css`), and only the
  small scripts a plan names. No build step, no framework, no npm dependencies.
- Nothing loads from another host: no CDNs, web fonts, analytics, trackers or cookies.
  Ordinary `<a href>` links to other sites are fine.
- Attribute values always use double quotes (the checker relies on it).
- Header and footer are copied into every page (there is no build step to include them). Keep
  them identical on every page.
- British English, plain language.

## Commands
- `npm test`: runs the checker's unit tests, then checks every page (`scripts/check.mjs`).
- Preview: `python3 -m http.server 8080` from the repo root, then open http://localhost:8080.

## Copy
- Only write user-facing text that a plan gives you verbatim. Anything else is a placeholder:
  an element with `class="placeholder"` whose text starts with a tag such as `[D1]` and says what
  goes there.
- Never write legal text (privacy policy, terms) or claims about what DroidThumb does with data.

## Workflow
- Plans in `docs/plans/`; decisions in `docs/decisions-log.md`, in the same commit as the change
  they describe.
- Branch `hermes/<task>` (or `claude/<task>`) from `main`. Stop at local commits: never push,
  open or merge PRs, tag, or deploy. The founder does those.
- Out of bounds unless the approved plan says otherwise, including temporary edits: `.github/`,
  `CNAME`, any hosting or deploy config, and every other repo.
