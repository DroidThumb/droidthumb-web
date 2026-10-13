import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import fs from 'node:fs';

export function checkSite({ pages, css = {}, files }) {
  const errors = [];
  const placeholders = {};
  const filesSet = new Set(files);

  const add = (file, rule, message) => errors.push({ file, rule, message });

  const attrValue = (tag, name) => {
    const m = tag.match(new RegExp(`\\b${name}="([^"]*)"`));
    return m ? m[1] : null;
  };

  // Collect per-page data: title, ids, placeholder count, attributes.
  const titles = {};
  const pageIds = {};
  const pageAttrs = {}; // list of { tag, name, value } for href/src

  for (const [page, html] of Object.entries(pages)) {
    const classAttrs = html.match(/class="([^"]*)"/g) || [];
    let count = 0;
    for (const attr of classAttrs) {
      const classes = attr.slice('class="'.length, -1).split(/\s+/);
      if (classes.includes('placeholder')) count++;
    }
    placeholders[page] = count;

    const title = html.match(/<title>([\s\S]*?)<\/title>/);
    titles[page] = title ? title[1].trim() : '';

    pageIds[page] = new Set();
    for (const m of html.matchAll(/\bid="([^"]*)"/g)) pageIds[page].add(m[1]);

    pageAttrs[page] = [];
    for (const m of html.matchAll(/<(?:a|script|img|iframe|source|video|audio|link)\b[^>]*>/g)) {
      const tag = m[0];
      for (const name of ['href', 'src']) {
        const value = attrValue(tag, name);
        if (value !== null) pageAttrs[page].push({ tag, name, value });
      }
    }
  }

  // Rule: head
  for (const [page, html] of Object.entries(pages)) {
    if (!/^\s*<!doctype html>/i.test(html)) add(page, 'head', 'missing doctype');
    if (!/<html[^>]*\blang="en-GB"/.test(html)) add(page, 'head', 'missing lang="en-GB"');
    if (!/<meta[^>]*\bcharset="utf-8"/i.test(html)) add(page, 'head', 'missing charset="utf-8"');
    if (!/<meta[^>]*\bname="viewport"/.test(html)) add(page, 'head', 'missing viewport meta');
    const title = titles[page];
    if (!title) add(page, 'head', 'missing title');
    let hasDescription = false;
    for (const m of html.matchAll(/<meta\b[^>]*>/g)) {
      if (attrValue(m[0], 'name') === 'description') {
        const content = attrValue(m[0], 'content');
        if (content && content.trim()) hasDescription = true;
      }
    }
    if (!hasDescription) add(page, 'head', 'missing description');
  }

  // Rule: title-unique
  const byTitle = {};
  for (const [page, title] of Object.entries(titles)) {
    (byTitle[title] = byTitle[title] || []).push(page);
  }
  for (const group of Object.values(byTitle)) {
    if (group.length >= 2) {
      for (const page of group) {
        add(page, 'title-unique', `title "${titles[page]}" is also used by another page`);
      }
    }
  }

  // Rule: link (root-relative hrefs and srcs that must exist in files)
  for (const [page, attrs] of Object.entries(pageAttrs)) {
    for (const { value } of attrs) {
      if (!value.startsWith('/') || value.startsWith('//')) continue;
      const pathOnly = value.split('#')[0].split('?')[0] || '/';
      const resolved = pathOnly === '/' ? '/index.html' : pathOnly;
      if (!filesSet.has(resolved)) add(page, 'link', `broken link to ${value}`);
    }
  }

  // Rule: anchor
  for (const [page, attrs] of Object.entries(pageAttrs)) {
    for (const { name, value } of attrs) {
      if (name !== 'href') continue;
      if (/^(mailto:|tel:|http:|https:)/.test(value)) continue;
      const hashIndex = value.indexOf('#');
      if (hashIndex === -1) continue;
      const fragment = value.slice(hashIndex + 1);
      if (fragment === '') {
        add(page, 'anchor', 'href has an empty fragment (#)');
        continue;
      }
      let targetPath = page;
      if (value.startsWith('/')) {
        const pathOnly = value.slice(0, hashIndex) || '/';
        targetPath = pathOnly === '/' ? '/index.html' : pathOnly;
      }
      const targetIds = pageIds[targetPath];
      if (!targetIds) continue; // missing page is reported by the link rule
      if (!targetIds.has(fragment)) {
        add(page, 'anchor', `no element with id "${fragment}" on ${targetPath}`);
      }
    }
  }

  // Rule: external-resource
  const isExternal = (v) => /^(https?:)?\/\//.test(v) || /^(http:|https:)/.test(v);
  for (const [page, attrs] of Object.entries(pageAttrs)) {
    for (const { tag, name, value } of attrs) {
      if (name === 'src' && isExternal(value)) {
        add(page, 'external-resource', `src loads from another host: ${value}`);
      }
      if (name === 'href' && tag.startsWith('<link') && isExternal(value)) {
        add(page, 'external-resource', `link loads from another host: ${value}`);
      }
    }
  }
  for (const [page, text] of Object.entries(css)) {
    for (const m of text.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)|@import\s+(?:url\(\s*(['"]?)([^'")]+)\3\s*\)|(['"])([^'"]+)\5)/g)) {
      const value = m[2] || m[4] || m[6];
      if (isExternal(value)) {
        add(page, 'external-resource', `css loads from another host: ${value}`);
      }
    }
  }

  // Rule: footer
  for (const [page, html] of Object.entries(pages)) {
    if (!html.includes('DRH Consulting Ltd')) {
      add(page, 'footer', 'footer does not mention DRH Consulting Ltd');
    }
  }

  // Rule: shared-blocks (header and footer must match /index.html exactly)
  const block = (html, tag, cls) => {
    const m = html.match(new RegExp(`<${tag} class="${cls}">[\\s\\S]*?</${tag}>`));
    return m ? m[0].trim() : null;
  };
  if (pages['/index.html']) {
    const refHeader = block(pages['/index.html'], 'header', 'site-header');
    const refFooter = block(pages['/index.html'], 'footer', 'site-footer');
    for (const [page, html] of Object.entries(pages)) {
      if (page === '/index.html') continue;
      const header = block(html, 'header', 'site-header');
      if (refHeader === null) {
        // no header on /index.html to compare against: skip
      } else if (header === null) {
        add(page, 'shared-blocks', 'missing <header class="site-header"> block');
      } else if (header !== refHeader) {
        add(page, 'shared-blocks', 'header differs from the one on /index.html');
      }
      const footer = block(html, 'footer', 'site-footer');
      if (refFooter === null) {
        // no footer on /index.html to compare against: skip
      } else if (footer === null) {
        add(page, 'shared-blocks', 'missing <footer class="site-footer"> block');
      } else if (footer !== refFooter) {
        add(page, 'shared-blocks', 'footer differs from the one on /index.html');
      }
    }
  }

  return { errors, placeholders };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const pages = {};
  const files = [];
  const css = {};

  const walk = (dir, prefix) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const rel = prefix + entry.name;
      if (entry.isDirectory()) {
        walk(path.join(dir, entry.name), rel + '/');
      } else {
        files.push('/' + rel);
        const abs = path.join(dir, entry.name);
        if (entry.name.endsWith('.html') && !prefix) {
          pages['/' + rel] = fs.readFileSync(abs, 'utf8');
        } else if (prefix === 'assets/' && entry.name.endsWith('.css')) {
          css['/' + rel] = fs.readFileSync(abs, 'utf8');
        }
      }
    }
  };
  walk(root, '');

  const { errors, placeholders } = checkSite({ pages, css, files });
  for (const { file, rule, message } of errors) {
    console.log(`${file}: ${rule}: ${message}`);
  }
  for (const [page, count] of Object.entries(placeholders)) {
    console.log(`${page}: ${count} placeholder${count === 1 ? '' : 's'}`);
  }
  if (errors.length > 0) process.exit(1);
}
