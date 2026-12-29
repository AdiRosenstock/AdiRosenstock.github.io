import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../dist/stadiums/' + file, import.meta.url));
const visits = runInNewContext(read('venues.js').toString() + '\nstadiumVisits');
const home = read('../index.html').toString();
const page = read('index.html').toString();

test('About, the stadium map and its text fallback describe the same visits', () => {
  for (const file of ['globe.js', 'atlas.js', 'viewer.js']) new Script(read(file).toString());
  const countries = new Set(visits.map(place => place.country));
  const title = 'The soccer stadiums I have visited.';
  for (const [html, heading] of [[home, 'h3'], [page, 'h1']]) {
    const headings = [...html.matchAll(new RegExp('<' + heading + '>(.*?)</' + heading + '>', 'g'))];
    assert.ok(headings.some(([, text]) => text.replace(/<[^>]+>/g, '') === title));
  }
  const summary = visits.length + ' stadiums in ' + countries.size + ' countries';
  assert.ok(home.includes(summary) && page.includes(summary));
  assert.equal(new Set(visits.map(place => place.id)).size, visits.length);
  assert.equal(new Set(visits.map(place => [place.lat, place.lon].join(','))).size, visits.length);
  const fallback = page.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
  for (const place of visits) {
    assert.match(place.id, /^[a-z0-9-]+$/);
    assert.ok(Math.abs(place.lat) <= 85 && Math.abs(place.lon) <= 180);
    assert.ok(fallback.includes(place.name), place.name);
    assert.ok(fallback.includes('<strong>' + place.country + '</strong>'), place.country);
  }
});

test('each pin has a local thumbnail, full photo and linked credit', () => {
  const assets = ['earth.webp', 'world.webp'];
  for (const {id, photo, source, match, matchDate, matchSource} of visits) {
    assets.push('photos/' + id + '.webp', 'thumbs/' + id + '.webp');
    assert.ok(photo.title && photo.author && photo.license, id);
    for (const url of [source, photo.source, photo.licenseUrl]) assert.equal(new URL(url).protocol, 'https:', id);
    if (match) {
      assert.match(matchDate, /^\d{4}-\d{2}-\d{2}$/);
      assert.equal(new URL(matchSource).protocol, 'https:');
    }
  }
  for (const asset of assets) assert.equal(read(asset).toString('ascii', 8, 12), 'WEBP', asset);
});

test('every stadium has a miniature that projects valid geometry at different angles', () => {
  const models = runInNewContext(read('models.js').toString() + '\nstadiumModels');
  const draw = runInNewContext(read('miniature.js').toString() + '\nwindow.drawMiniature', {window: {}});
  assert.deepEqual(Object.keys(models).sort(), Array.from(visits, place => place.id).sort());

  let points;
  const context = {
    save() {}, restore() {}, setTransform() {}, clearRect() {}, translate() {}, scale() {},
    beginPath() {}, closePath() {}, stroke() {}, fill() {},
    lineTo(x, y) {
      if (!Number.isFinite(x + y)) throw new Error('Invalid projected point');
      points++;
    }
  };
  const canvas = { width: 800, height: 500, getContext: () => context };
  for (const [id, options] of Object.entries(models)) {
    const spec = {id, ...options};
    for (const key of ['seats', 'accent', 'facade']) assert.match(spec[key], /^#[a-f0-9]{6}$/i, id);
    for (const angle of [0, 135]) {
      points = 0;
      draw(canvas, spec, angle);
      assert.ok(points > 0, id);
    }
  }
});
