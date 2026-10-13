# Decisions log

Implementation decisions made where the spec was open, wrong or silent. Newest last.

> **Oct 2026 — Plain static site, no build step.** Plain HTML and CSS in the repo root, no
> framework, no dependencies, nothing loaded from other hosts. Why: a handful of pages; works on
> any static host (GitHub Pages or the droplet's Caddy), so hosting can be decided later; nothing
> to keep patched; no third-party requests means no cookie banner and fits the privacy story.
> Cost: the header and footer are copied into each page, and `scripts/check.mjs` catches broken
> links and anchors.
