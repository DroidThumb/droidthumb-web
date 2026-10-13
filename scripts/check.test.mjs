import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSite } from './check.mjs';

const BASE_FILES = ['/index.html', '/install.html', '/connect.html', '/assets/style.css'];

const fullPage = (body, title = 'Test — DroidThumb', extraHead = '') => `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="A test page.">
${extraHead}
</head>
<body>
${body}
<footer class="site-footer">DroidThumb is run by DRH Consulting Ltd, company number 15959641.</footer>
</body>
</html>`;

const rulesOf = (result) => result.errors.map((e) => e.rule);

test('head: a correct page passes', () => {
  const result = checkSite({ pages: { '/index.html': fullPage('<p>hi</p>') }, files: BASE_FILES });
  assert.deepEqual(rulesOf(result), []);
});

test('head: a page missing everything gives exactly 6 head errors', () => {
  const result = checkSite({ pages: { '/index.html': '<p>hi</p>' }, files: BASE_FILES });
  const headErrors = result.errors.filter((e) => e.rule === 'head');
  assert.equal(headErrors.length, 6);
  const messages = headErrors.map((e) => e.message).join(' ');
  for (const part of ['doctype', 'lang', 'charset', 'viewport', 'title', 'description']) {
    assert.ok(messages.includes(part), `expected a "${part}" error, got: ${messages}`);
  }
});

test('head: empty title and empty description are caught', () => {
  const html = fullPage('<p>hi</p>').replace('<title>Test — DroidThumb</title>', '<title></title>')
    .replace('content="A test page."', 'content=""');
  const result = checkSite({ pages: { '/index.html': html }, files: BASE_FILES });
  const messages = result.errors.filter((e) => e.rule === 'head').map((e) => e.message).join(' ');
  assert.ok(messages.includes('title'));
  assert.ok(messages.includes('description'));
});

test('title-unique: two pages sharing a title give one error per page', () => {
  const result = checkSite({
    pages: {
      '/index.html': fullPage('<p>a</p>', 'Same — DroidThumb'),
      '/install.html': fullPage('<p>b</p>', 'Same — DroidThumb'),
      '/connect.html': fullPage('<p>c</p>', 'Other — DroidThumb'),
    },
    files: BASE_FILES,
  });
  const titleErrors = result.errors.filter((e) => e.rule === 'title-unique');
  assert.equal(titleErrors.length, 2);
  assert.deepEqual(titleErrors.map((e) => e.file).sort(), ['/index.html', '/install.html']);
});

test('title-unique: distinct titles pass', () => {
  const result = checkSite({
    pages: {
      '/index.html': fullPage('<p>a</p>', 'One — DroidThumb'),
      '/install.html': fullPage('<p>b</p>', 'Two — DroidThumb'),
    },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), []);
});

test('link: broken root-relative href fails', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<a href="/missing.html">x</a>') },
    files: BASE_FILES,
  });
  const linkErrors = result.errors.filter((e) => e.rule === 'link');
  assert.equal(linkErrors.length, 1);
  assert.ok(linkErrors[0].message.includes('/missing.html'));
});

test('link: / resolves to /index.html', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<a href="/">home</a>') },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), []);
});

test('link: query strings are ignored', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<a href="/install.html?x=1">x</a>') },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), []);
});

test('link: missing script src fails', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<script src="/assets/missing.js"></script>') },
    files: BASE_FILES,
  });
  const linkErrors = result.errors.filter((e) => e.rule === 'link');
  assert.equal(linkErrors.length, 1);
  assert.ok(linkErrors[0].message.includes('/assets/missing.js'));
});

test('link: a protocol-relative src gives external-resource and no link error', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<img src="//cdn.example.com/a.png" alt="">') },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), ['external-resource']);
});

test('anchor: fragment to an id on the same page passes', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<a href="#how">x</a><div id="how">y</div>') },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), []);
});

test('anchor: fragment to a missing id on the same page fails', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<a href="#nope">x</a>') },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), ['anchor']);
});

test('anchor: fragment to a missing id on another page fails on the referencing page', () => {
  const result = checkSite({
    pages: {
      '/index.html': fullPage('<a href="/connect.html#chatgpt">x</a>'),
      '/connect.html': fullPage('<p>no such id</p>', 'Connect — DroidThumb'),
    },
    files: BASE_FILES,
  });
  const anchorErrors = result.errors.filter((e) => e.rule === 'anchor');
  assert.equal(anchorErrors.length, 1);
  assert.equal(anchorErrors[0].file, '/index.html');
});

test('anchor: fragment to an existing id on another page passes', () => {
  const result = checkSite({
    pages: {
      '/index.html': fullPage('<a href="/connect.html#claude">x</a>'),
      '/connect.html': fullPage('<div id="claude">y</div>', 'Connect — DroidThumb'),
    },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), []);
});

test('anchor: /#how on another page resolves to /index.html', () => {
  const result = checkSite({
    pages: {
      '/install.html': fullPage('<a href="/#how">x</a>', 'Install — DroidThumb'),
      '/index.html': fullPage('<div id="how">y</div>'),
    },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), []);
});

test('anchor: /#nope on another page fails', () => {
  const result = checkSite({
    pages: {
      '/install.html': fullPage('<a href="/#nope">x</a>', 'Install — DroidThumb'),
      '/index.html': fullPage('<p>y</p>'),
    },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), ['anchor']);
});

test('anchor: empty fragment fails', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<a href="#">x</a>') },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), ['anchor']);
});

test('anchor and link: mailto and tel links produce no errors', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<a href="mailto:a@b.c">mail</a> <a href="tel:123">call</a>') },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), []);
});

test('external-resource: stylesheet link to another host fails', () => {
  const result = checkSite({
    pages: {
      '/index.html': fullPage('<p>x</p>', 'Test — DroidThumb',
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2">'),
    },
    files: BASE_FILES,
  });
  assert.ok(rulesOf(result).includes('external-resource'));
});

test('external-resource: https script src fails', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<script src="https://example.com/a.js"></script>') },
    files: BASE_FILES,
  });
  const external = result.errors.filter((e) => e.rule === 'external-resource');
  assert.equal(external.length, 1);
  assert.ok(external[0].message.includes('https://example.com/a.js'));
});

test('external-resource: an <a> to another site is allowed', () => {
  const result = checkSite({
    pages: {
      '/index.html': fullPage('<a href="https://github.com/DroidThumb/droidthumb-android">x</a>'),
    },
    files: BASE_FILES,
  });
  assert.deepEqual(rulesOf(result), []);
});

test('external-resource: css @import to another host fails', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<p>x</p>') },
    css: { '/assets/style.css': '@import url("https://example.com/a.css");' },
    files: BASE_FILES,
  });
  const external = result.errors.filter((e) => e.rule === 'external-resource');
  assert.equal(external.length, 1);
  assert.equal(external[0].file, '/assets/style.css');
});

test('external-resource: css url() with a protocol-relative value fails', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<p>x</p>') },
    css: { '/assets/style.css': 'body { background: url("//example.com/a.png"); }' },
    files: BASE_FILES,
  });
  assert.ok(rulesOf(result).includes('external-resource'));
});

test('external-resource: local css url passes', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<p>x</p>') },
    css: { '/assets/style.css': 'body { background: url("/assets/bg.png"); }' },
    files: [...BASE_FILES, '/assets/bg.png'],
  });
  assert.deepEqual(rulesOf(result), []);
});

test('footer: a page without DRH Consulting Ltd fails', () => {
  const result = checkSite({
    pages: { '/index.html': fullPage('<p>x</p>').replace('DRH Consulting Ltd, company number 15959641', 'Someone else') },
    files: BASE_FILES,
  });
  assert.ok(rulesOf(result).includes('footer'));
});

test('footer: the footer line passes', () => {
  const result = checkSite({ pages: { '/index.html': fullPage('<p>x</p>') }, files: BASE_FILES });
  assert.deepEqual(rulesOf(result), []);
});

test('shared-blocks: identical header and footer on two pages pass', () => {
  const withHeader = (body) => `<header class="site-header"><a class="wordmark" href="/">DroidThumb</a></header>\n${body}`;
  const result = checkSite({
    pages: {
      '/index.html': fullPage(withHeader('<p>a</p>')),
      '/install.html': fullPage(withHeader('<p>b</p>')),
    },
    files: BASE_FILES,
  });
  assert.deepEqual(result.errors.filter((e) => e.rule === 'shared-blocks'), []);
});

test('shared-blocks: a different header gives one error on that page, none on index', () => {
  const result = checkSite({
    pages: {
      '/index.html': fullPage('<header class="site-header"><a class="wordmark" href="/">DroidThumb</a></header><p>a</p>'),
      '/install.html': fullPage('<header class="site-header"><nav>different</nav></header><p>b</p>'),
    },
    files: BASE_FILES,
  });
  const shared = result.errors.filter((e) => e.rule === 'shared-blocks');
  assert.equal(shared.length, 1);
  assert.equal(shared[0].file, '/install.html');
  assert.ok(shared[0].message.includes('header'));
});

test('shared-blocks: a different footer gives one error', () => {
  const header = '<header class="site-header"><a class="wordmark" href="/">DroidThumb</a></header>';
  const result = checkSite({
    pages: {
      '/index.html': fullPage(`${header}<p>a</p>`),
      '/install.html': fullPage(`${header}<p>b</p>`).replace(
        '<footer class="site-footer">DroidThumb is run by DRH Consulting Ltd, company number 15959641.</footer>',
        '<footer class="site-footer">Different footer.</footer>'
      ),
    },
    files: BASE_FILES,
  });
  const shared = result.errors.filter((e) => e.rule === 'shared-blocks');
  assert.equal(shared.length, 1);
  assert.equal(shared[0].file, '/install.html');
  assert.ok(shared[0].message.includes('footer'));
});

test('shared-blocks: a page with no header gives one error', () => {
  const result = checkSite({
    pages: {
      '/index.html': fullPage('<header class="site-header"><a class="wordmark" href="/">DroidThumb</a></header><p>a</p>'),
      '/install.html': fullPage('<p>b</p>'),
    },
    files: BASE_FILES,
  });
  const shared = result.errors.filter((e) => e.rule === 'shared-blocks');
  assert.equal(shared.length, 1);
  assert.ok(shared[0].message.includes('missing'));
});

test('shared-blocks: no /index.html among pages gives no shared-blocks errors', () => {
  const result = checkSite({
    pages: {
      '/install.html': fullPage('<p>b</p>'),
      '/connect.html': fullPage('<p>c</p>'),
    },
    files: BASE_FILES,
  });
  assert.deepEqual(result.errors.filter((e) => e.rule === 'shared-blocks'), []);
});

test('placeholders: counts both plain and multi-class placeholders, not lookalikes', () => {
  const result = checkSite({
    pages: {
      '/index.html': fullPage(
        '<p class="placeholder">[D1] one</p><div class="placeholder video-box">[D6] two</div><span class="no-placeholder-here">fine</span>'
      ),
    },
    files: BASE_FILES,
  });
  assert.equal(result.placeholders['/index.html'], 2);
  assert.deepEqual(rulesOf(result), []);
});
