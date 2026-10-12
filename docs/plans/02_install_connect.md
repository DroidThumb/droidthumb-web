# Plan 02 — Install and connect pages

## Why
These are the two pages a stranger actually follows. Their steps must match what the app shows,
word for word where possible, or people get stuck (especially at Android's restricted-settings
block, which has no computer-based fallback).

## Scope
droidthumb-web only. Fill `install.html` and `connect.html`, add `assets/copy.js`, and add the
styles they need to `assets/style.css`. The checker doesn't change.

## Source of truth (read only)
The app's own text, in the `droidthumb-android` checkout next to this repo
(`../droidthumb-android`). Read only these files and edit nothing there:
- `app/src/main/res/values/strings.xml`: the `onboarding_*` strings.
- `app/src/main/kotlin/com/danielealbano/androidremotecontrolmcp/ui/screens/ClaudeConnectorInstructionsScreen.kt`
- `.../ui/screens/ChatGptConnectorInstructionsScreen.kt`
- `.../ui/screens/CustomMcpConnectorInstructionsScreen.kt`

Keep the app's steps, order and bold labels. Change wording only where in-app phrasing doesn't
work on a website: name the button instead of "tap below" ("tap **Open accessibility settings**"),
and say "the address above" where the app shows its copy box. If a file isn't where this plan
says, stop and ask.

## Design

### Install page (`install.html`)
Replace the stub's placeholder. Inside `<main>`:
1. `<h1>Install DroidThumb</h1>`
2. `<h2>You'll need</h2>` and a list: `An Android phone running Android 13 or newer.` /
   `A Google account.` / `An AI client that can add custom MCP connectors, such as Claude or ChatGPT.`
3. `<p>Open this page on your phone and download the app there.</p>`, then
   `<p><a class="button" href="https://github.com/DroidThumb/droidthumb-android/releases/latest">Download the app (APK)</a></p>`
   and `<p class="placeholder">[D3] Version number and file size</p>`.
4. `<h2>Set it up</h2>` and `<ol class="steps" id="steps">` with these items, in order:
   1. **Install it.** `Open the downloaded file. If Android says your browser isn't allowed to
      install unknown apps, tap <strong>Settings</strong>, turn on <strong>Allow from this
      source</strong>, go back and tap <strong>Install</strong>.`
   2. **Turn on accessibility.** The app's `onboarding_accessibility_body`, with "Tap below"
      replaced by "Open DroidThumb and tap <strong>Open accessibility settings</strong>".
   3. **If Android blocks it** (give this `<li>` `id="restricted"`). The app's
      `onboarding_accessibility_restricted_hint` idea and `onboarding_accessibility_restricted_steps`
      as a nested `<ol>`, starting "Go back to DroidThumb and tap <strong>Open app info</strong>".
      Then `<div class="placeholder figure">[D6] Screenshot of the ⋮ menu showing "Allow restricted settings"</div>`.
   4. **Allow background use.** The app's `onboarding_battery_body`, then "Tap
      <strong>Allow</strong>."
   5. **Sign in with Google.** The app's `onboarding_signin_body`.
5. `<p><a class="button" href="/connect.html">Next: connect your AI</a></p>`
6. `<h2 id="permissions">Why these permissions?</h2>` and a list:
   `<strong>Accessibility</strong>` with the first sentence of `onboarding_accessibility_body`;
   `<strong>Background use</strong>` with `onboarding_battery_body`.

Meta description: `Install the DroidThumb app on your Android phone and set it up in a few steps.`

### Connect page (`connect.html`)
Replace the stub's placeholder. Inside `<main>`:
1. `<h1>Connect your AI</h1>`
2. `<p>Add DroidThumb to your AI client with this address. When asked, sign in with the same
   Google account you used in the app.</p>`
3. The copy box, exactly:
```html
<div class="copy-box"><code id="mcp-url">https://mcp.droidthumb.com/mcp</code> <button type="button" data-copy="mcp-url">Copy</button></div>
```
4. `<p>Jump to: <a href="#claude">Claude</a> · <a href="#chatgpt">ChatGPT</a> · <a href="#custom">Other MCP clients</a></p>`
5. Three sections: `<section id="claude"><h2>Claude</h2>`, `<section id="chatgpt"><h2>ChatGPT</h2>`,
   `<section id="custom"><h2>Other MCP clients</h2>`. Each holds an `<ol class="steps">` with that
   screen's steps from the app (Claude, ChatGPT, Custom MCP respectively), then
   `<p class="placeholder">[CHECK] Steps last checked against the live app: date</p>`.
   Don't copy the app's source notes (the "worth a re-check" lines); the placeholder replaces them.
6. `<section id="try"><h2>Try it</h2><p>Once connected, ask your AI something like:</p>
   <blockquote>Use DroidThumb to open Settings on my phone and tell me which Android version it's running.</blockquote></section>`
7. Before `</body>`: `<script src="/assets/copy.js" defer></script>`. No other page loads a
   script.

Meta description: `Connect Claude, ChatGPT or another MCP client to your phone through DroidThumb.`

### `assets/copy.js` (under about 30 lines, no dependencies)
For every `button[data-copy]`: on click, read the text of the element whose `id` is the button's
`data-copy` value and write it with `navigator.clipboard.writeText`. On success, set the button's
text to `Copied` and restore `Copy` after 2 seconds. If the clipboard API is missing or the write
fails, select the element's text instead (so the user can copy it by hand). Without JavaScript the
URL is still visible and selectable.

### Styles
Add only what these pages need: `.steps` spacing, `.copy-box` (monospace URL that wraps on
narrow screens, button beside or below it), `.figure` (a box roughly phone-screenshot shaped,
`aspect-ratio: 9 / 16`, `max-width: 16rem`), `blockquote`.

## Tests
- `npm test` passes with zero errors; the anchors `#claude`, `#chatgpt`, `#custom`, `#try`,
  `#steps`, `#restricted` and `#permissions` exist.
- Manual: preview the connect page, click Copy, paste somewhere; report the result.

## Out of scope — do not touch
- Any edit to `droidthumb-android` or any other repo; reading anything there beyond the files
  listed above.
- `.github/`, `CNAME`, any hosting or deploy file.
- The checker's rules, npm packages, images, logos (Claude's and ChatGPT's included), fonts.
- Any user-facing text not given here or taken from the listed app files. No legal text.

## Decision log
Add to `docs/decisions-log.md`:

> **Oct 2026 — Install and connect steps mirror the app.** The site's setup steps are taken from
> the app's onboarding strings and connector instruction screens in `droidthumb-android`. When
> those change, change the site to match.
