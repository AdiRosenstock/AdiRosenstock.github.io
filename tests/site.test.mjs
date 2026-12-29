import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const pages = readdirSync(root, { recursive: true })
  .filter(name => name === 'stadiums/index.html' || /^(?:(?:projects|essays)\/[^/]+\/)?index\.html$/.test(name));

test('local pages, section anchors, assets and versioned links resolve', () => {
  for (const page of pages) {
    const html = readFileSync(resolve(root, page), 'utf8');
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'Duplicate ID on ' + page);
    for (const [, ref] of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
      if (/^(?:\w+:|\/\/)/.test(ref)) continue;
      const url = new URL(ref, 'https://portfolio.local/' + page);
      const file = resolve(root, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''));
      const label = page + ' → ' + ref;
      assert.ok(existsSync(file), label);
      if (url.hash && file.endsWith('.html')) {
        const target = readFileSync(file, 'utf8');
        assert.ok(target.includes('id="' + url.hash.slice(1) + '"'), label);
      }
      if (/\.(css|js)$/.test(file) || url.pathname === '/assets/Adi_Rosenstock_Resume.pdf') {
        const hash = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 12);
        assert.equal(url.searchParams.get('v'), hash, label);
      }
    }
  }
});

test('local assets referenced in stylesheets exist', () => {
  for (const name of readdirSync(root, {recursive: true}).filter(name => name.endsWith('.css'))) {
    const css = readFileSync(resolve(root, name), 'utf8');
    for (const [, ref] of css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
      if (/^(?:\w+:|#|\/\/)/.test(ref)) continue;
      assert.ok(existsSync(resolve(root, name, '..', ref.split(/[?#]/)[0])), name + ' → ' + ref);
    }
  }
});

test('next-project navigation visits every project before returning to the start', () => {
  const links = new Map();
  for (const page of pages.filter(page => page.startsWith('projects/'))) {
    const html = readFileSync(resolve(root, page), 'utf8');
    if (!html.includes('class="project-page')) continue; // Skip redirects.
    const next = html.match(/<a class="next-link" href="([^"]+)"/);
    assert.ok(next, 'Missing next project on ' + page);
    const url = new URL(page, 'https://portfolio.local/');
    links.set(new URL('.', url).pathname, new URL(next[1], url).pathname);
  }
  const home = readFileSync(resolve(root, 'index.html'), 'utf8');
  const projects = [...home.matchAll(/href="(projects\/[^/]+\/)"/g)].map(match => '/' + match[1]);
  assert.deepEqual(new Set(projects), new Set(links.keys()), 'Homepage must link to every active project');
  const first = links.keys().next().value;
  const seen = new Set();
  let page = first;
  while (!seen.has(page)) {
    assert.ok(links.has(page), 'Unknown project ' + page);
    seen.add(page);
    page = links.get(page);
  }
  assert.equal(seen.size, links.size);
  assert.equal(page, first);
});
