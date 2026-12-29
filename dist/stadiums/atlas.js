(() => {
  const root = document.querySelector('[data-stadium-atlas]');
  if (!root) return;
  const preview = root.classList.contains('stadium-preview');
  if (!preview) {
    try {
      document.body.classList.toggle('motion-paused', localStorage.getItem('adi-motion-paused') === 'true');
    } catch { /* Storage is optional. */ }
  }
  const base = preview ? 'stadiums/' : '';
  const find = selector => root.querySelector(selector);
  const locations = stadiumVisits.map(venue => ({
    ...venue,
    // Normalized Web Mercator coordinates shared by the relief map and street tiles.
    x: (venue.lon + 180) / 360,
    y: 0.5 - Math.asinh(Math.tan(venue.lat * Math.PI / 180)) / (2 * Math.PI)
  }));
  const requested = new URLSearchParams(location.search).get('stadium');
  let selected = locations.find(place => place.id === requested) || locations[0];
  let results = locations;
  const map = find('.ground-map');
  const countries = [...new Set(locations.map(place => place.country))];
  const country = find('#ground-country');
  const search = find('#ground-query');
  const matches = () => results.length ? results : locations;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const formatPlace = place => place.city + ', ' + place.country;
  const osm = 'https://tile.openstreetmap.org';
  let width, height, scale, minScale, cx, cy;
  let overviewX, overviewY;
  const maxScale = 256 * 2 ** 17;

  map.innerHTML = `
    <div class="ground-surface" role="group" tabindex="0" aria-label="Stadium map. Use plus or minus to zoom, arrow keys to pan and Home to reset.">
      <canvas aria-hidden="true"></canvas>
      <div class="street-layer" aria-hidden="true"></div>
      <div class="ground-pins"></div>
    </div>
    <div class="map-tools">
      <button type="button" aria-label="Zoom in" title="Zoom in" data-zoom="2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg></button>
      <button type="button" aria-label="Zoom out" title="Zoom out" data-zoom=".5"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button>
    </div>
    <button type="button" class="map-context" data-zoom="0" hidden>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>All countries
    </button>
    <span class="map-hint">Pick a country to explore</span>
    <div class="map-popover" aria-hidden="true" hidden>
      <img alt="" width="68" height="46">
      <div><strong></strong><span></span></div>
    </div>
    <span class="ground-attribution"><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></span>
    <span class="map-offline" role="status" hidden>Street map unavailable</span>`;
  const surface = find('.ground-surface');
  const canvas = map.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const tiles = find('.street-layer');
  const pins = find('.ground-pins');
  const popover = find('.map-popover');
  const reset = find('.map-context');
  const world = new Image();
  const screenX = x => width / 2 + (x - cx) * scale;
  const screenY = y => height / 2 + (y - cy) * scale;

  function fit(places, limit = 256 * 2 ** 14) {
    const xs = places.map(p => p.x), ys = places.map(p => p.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const y0 = Math.min(...ys), y1 = Math.max(...ys);
    cx = (x0 + x1) / 2;
    cy = (y0 + y1) / 2;
    // Leave room for the controls on the left, including in narrow views of Spain.
    const pad = places === locations ? (width < 480 ? 76 : 116) : 142;
    const vPad = places === locations ? 98 : 154;
    scale = Math.min((width - pad) / (x1 - x0), (height - vPad) / (y1 - y0), limit);
    if (places === locations) {
      minScale = scale;
      overviewX = cx;
      overviewY = cy;
    }
    scale = Math.max(minScale, scale);
    draw();
  }

  function zoom(factor, x = width / 2, y = height / 2) {
    if (!factor) {
      if (reset.matches(':focus-visible')) surface.focus({preventScroll: true});
      if (!preview && (search.value || country.value)) {
        search.value = country.value = '';
        country.dispatchEvent(new Event('change'));
      } else fit(locations);
      return;
    }
    if (scale === minScale && factor > 1 && x === width / 2 && y === height / 2) {
      cx = selected.x;
      cy = selected.y;
    }
    const next = clamp(scale * factor, minScale, maxScale);
    cx += (x - width / 2) * (1 / scale - 1 / next);
    cy += (y - height / 2) * (1 / scale - 1 / next);
    scale = next;
    draw();
  }

  // Only request visible street tiles after a visitor zooms past the local world map.
  function drawStreets() {
    const z = Math.round(Math.log2(scale / 256));
    const keep = new Set();
    if (z >= 5) {
      const n = 2 ** z;
      const left = Math.max(0, Math.floor((cx - width / (2 * scale)) * n));
      const top = Math.max(0, Math.floor((cy - height / (2 * scale)) * n));
      for (let i = left; i < n && screenX(i / n) < width; i++) {
        for (let j = top; j < n && screenY(j / n) < height; j++) {
          const key = z + '/' + i + '/' + j;
          let tile = tiles.querySelector('[data-tile="' + key + '"]');
          if (!tile) {
            tile = new Image();
            tile.alt = '';
            tile.draggable = false;
            tile.dataset.tile = key;
            tile.onerror = () => {
              tile.hidden = true;
              if (tile.isConnected) find('.map-offline').hidden = false;
            };
            tile.src = osm + '/' + key + '.png';
            tiles.append(tile);
          }
          const x = Math.round(screenX(i / n)), y = Math.round(screenY(j / n));
          tile.style.left = x + 'px';
          tile.style.top = y + 'px';
          tile.width = Math.round(screenX((i + 1) / n)) - x;
          tile.height = Math.round(screenY((j + 1) / n)) - y;
          keep.add(tile);
        }
      }
    }
    for (const tile of [...tiles.children]) if (!keep.has(tile)) tile.remove();
    find('.map-offline').hidden = !tiles.querySelector('[hidden]');
  }

  function center(places) {
    const x = places.reduce((sum, p) => sum + screenX(p.x), 0) / places.length;
    const y = places.reduce((sum, p) => sum + screenY(p.y), 0) / places.length;
    return { places, x, y, anchorX: x, anchorY: y };
  }

  function clusters() {
    // Give each country a separate target on the overview, even in Central America.
    if (scale === minScale) {
      const groups = countries.map(country => matches().filter(place => place.country === country))
        .filter(group => group.length).map(center);
      const gap = width < 480 ? 32 : 41;
      for (let pass = 0; pass < 18; pass++) {
        groups.forEach((a, index) => {
          for (const b of groups.slice(index + 1)) {
            const distance = Math.hypot(b.x - a.x, b.y - a.y);
            if (!distance || distance >= gap) continue;
            const push = (gap - distance) / (2 * distance);
            const dx = (b.x - a.x) * push, dy = (b.y - a.y) * push;
            a.x -= dx; b.x += dx; a.y -= dy; b.y += dy;
          }
          a.x = clamp(a.x, 21, width - 21);
          a.y = clamp(a.y, 22, height - 28);
        });
      }
      return groups;
    }
    const groups = matches().map(p => center([p]));
    // Merge nearest neighbors first. Recompute the centroid after every merge.
    while (groups.length > 1) {
      let closest = 42, pair;
      groups.forEach((a, i) => {
        for (let j = i + 1; j < groups.length; j++) {
          const b = groups[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < closest) { closest = distance; pair = [i, j]; }
        }
      });
      if (!pair) break;
      const [i, j] = pair;
      groups[i] = center([...groups[i].places, ...groups[j].places]);
      groups.splice(j, 1);
    }
    return groups.filter(g => g.x > 0 && g.x < width && g.y > 0 && g.y < height);
  }

  // Preview a location without changing the selection or loading street tiles.
  function showPreview(pin, group, countryNames) {
    const lead = group.places[0];
    const count = group.places.length;
    popover.querySelector('img').src = base + 'thumbs/' + lead.id + '.webp';
    popover.querySelector('strong').textContent = count > 1 ? countryNames : lead.name;
    popover.querySelector('span').textContent = count > 1 ? count + ' stadiums' : formatPlace(lead);
    popover.hidden = false;
    const y = pin.offsetTop;
    popover.style.left = clamp(group.x - popover.offsetWidth / 2, 6, width - popover.offsetWidth - 6) + 'px';
    popover.style.top = (y < popover.offsetHeight + 32 ? y + 25 : y - popover.offsetHeight - 25) + 'px';
  }

  function drawPins() {
    popover.hidden = true;
    const groups = clusters();
    const overview = scale === minScale;
    const reserved = groups.map(({x, y}) => [x - 18, y - (overview ? 19 : 30), x + 18, y + 18]);
    reserved.push([0, height - 142, 57, height], [width - 240, height - 20, width, height]);
    const oldFocus = document.activeElement;
    const hadFocus = pins.contains(oldFocus);
    const buttons = [];
    for (const g of groups) {
      const {places, x, y} = g;
      const active = places.includes(selected);
      const multiple = places.length > 1;
      const names = [...new Set(places.map(p => p.country))].join(', ');
      const title = multiple ? names + ' · ' + places.length + ' stadiums' : places[0].name;
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'ground-pin' + (multiple ? ' numbered' : '') + (active ? ' current' : '');
      pin.setAttribute('aria-label', (multiple ? 'Zoom to ' : 'View ') + title);
      pin.dataset.key = places.map(p => p.id).join(' ');
      pin.style.left = x + 'px';
      pin.style.top = (multiple || scale === minScale ? y : y - 14) + 'px';
      if (multiple) pin.textContent = places.length;
      else pin.innerHTML = '<svg viewBox="0 0 28 36" aria-hidden="true"><path d="M14 34C11 30 2 20 2 14a12 12 0 1 1 24 0c0 6-9 16-12 20Z"/><circle cx="14" cy="14" r="4"/></svg>';
      pin.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && !drag) showPreview(pin, g, names);
      });
      pin.addEventListener('focus', () => {
        if (pin.matches(':focus-visible')) showPreview(pin, g, names);
      });
      pin.addEventListener('pointerleave', () => { popover.hidden = true; });
      pin.addEventListener('blur', () => { popover.hidden = true; });
      pin.addEventListener('click', () => {
        const focus = pin.matches(':focus-visible');
        if (overview && !preview && !search.value && !country.value) {
          country.value = places[0].country;
          country.dispatchEvent(new Event('change'));
        } else {
          select(active ? selected : places[0]);
          if (multiple) fit(places);
          else if (overview) fit(places, 256 * 2 ** 10);
          else draw();
        }
        if (focus) (pins.querySelector('.current') || surface).focus({ preventScroll: true });
      });
      buttons.push(pin);
      // Beneath the street tiles, keep a labeled local map for slow or offline connections.
      const label = overview || multiple ? names : places[0].city;
      if (Math.hypot(x - g.anchorX, y - g.anchorY) > 12) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(g.anchorX, g.anchorY);
        ctx.strokeStyle = '#315b60';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      // Country labels yield to nearby markers on small screens.
      const size = width < 480 ? 11 : 13;
      ctx.font = '650 ' + size + 'px "DM Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const half = ctx.measureText(label).width / 2 + 3;
      const right = half + 18;
      const positions = [[x, y + 26], [x - right, y], [x + right, y], [x, y - 27],
        [x + right, y - 13], [x - right, y - 13], [x + right, y + 13], [x - right, y + 13]];
      for (const [u, v] of positions) {
        if (u - half < 4 || u + half > width - 4 || v < 10 || v > height - 10) continue;
        if (reserved.some(([l,t,r,b]) => u + half > l && u - half < r && v + 7 > t && v - 7 < b)) continue;
        reserved.push([u - half, v - 8, u + half, v + 8]);
        ctx.strokeStyle = '#ffffffde';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 3;
        ctx.strokeText(label, u, v);
        ctx.fillStyle = '#203939';
        ctx.fillText(label, u, v);
        break;
      }
    }
    pins.replaceChildren(...buttons);
    if (hadFocus) (buttons.find(b => b.dataset.key === oldFocus.dataset.key) || surface).focus({ preventScroll: true });
  }

  function draw() {
    if (!width || !height) return;
    const overview = scale === minScale;
    if (overview) { cx = overviewX; cy = overviewY; }
    surface.classList.toggle('overview', overview);
    reset.hidden = overview && (preview || (!country.value && !search.value));
    find('.map-hint').hidden = !reset.hidden;
    const insetX = Math.min(.5, width / (2 * scale));
    const insetY = Math.min(.5, height / (2 * scale));
    cx = clamp(cx, insetX, 1 - insetX);
    cy = clamp(cy, insetY, 1 - insetY);
    ctx.clearRect(0, 0, width, height);
    if (world.naturalWidth) {
      ctx.drawImage(world, screenX(0), screenY(0), scale, scale);
      if (scale > 8192) {
        ctx.fillStyle = '#eff7f477';
        ctx.fillRect(0, 0, width, height);
      }
    }
    drawStreets();
    drawPins();
    find('[data-zoom="2"]').disabled = scale >= maxScale;
    find('[data-zoom=".5"]').disabled = scale <= minScale;
  }

  function resetSize() {
    if (surface.clientWidth === width && surface.clientHeight === height) return;
    width = surface.clientWidth;
    height = surface.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const previous = scale > minScale && { cx, cy, scale };
    fit(locations);
    if (previous && previous.scale > minScale) {
      ({cx, cy, scale} = previous);
      draw();
    }
  }

  function startMap() {
    map.hidden = false;
    resetSize();
    if (requested === selected.id && !preview) fit([selected], 256 * 2 ** 13);
    new ResizeObserver(resetSize).observe(surface);
    world.onload = draw;
    world.src = base + 'world.webp';
    document.fonts.ready.then(draw);
  }

  map.querySelectorAll('[data-zoom]').forEach(button => {
    button.addEventListener('click', () => zoom(Number(button.dataset.zoom)));
  });
  surface.addEventListener('keydown', event => {
    const moves = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};
    if (event.key === 'Escape') {
      popover.hidden = true;
      return;
    }
    if (event.key in moves) {
      const [x,y] = moves[event.key];
      cx += x * 70 / scale;
      cy += y * 70 / scale;
      draw();
    } else if (['+', '=', '-', 'Home'].includes(event.key)) {
      zoom(event.key === 'Home' ? 0 : event.key === '-' ? .5 : 2);
    } else return;
    event.preventDefault();
  });
  surface.addEventListener('dblclick', event => {
    if (event.target.closest('button')) return;
    const rect = surface.getBoundingClientRect();
    zoom(2, event.clientX - rect.left, event.clientY - rect.top);
  });
  let drag;
  surface.addEventListener('pointerdown', event => {
    if (scale === minScale || !event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    surface.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY, cx, cy };
  });
  surface.addEventListener('pointermove', event => {
    if (!drag || !surface.hasPointerCapture(event.pointerId)) return;
    cx = drag.cx + (drag.x - event.clientX) / scale;
    cy = drag.cy + (drag.y - event.clientY) / scale;
    draw();
  });
  surface.addEventListener('lostpointercapture', () => { drag = null; });

  function external(url, text) {
    const link = document.createElement('a');
    link.href = url;
    link.textContent = text;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function select(place, updateUrl = true) {
    selected = place;
    if (preview) {
      const link = find('.ground-preview-link');
      link.hidden = false;
      link.href = 'stadiums/?stadium=' + place.id;
      link.querySelector('img').src = base + 'thumbs/' + place.id + '.webp';
      link.querySelector('strong').textContent = place.name;
      link.querySelector('.ground-preview-caption span').textContent = formatPlace(place);
      return;
    }
    const image = find('.ticket-image');
    image.querySelector('img').src = 'photos/' + place.id + '.webp';
    image.querySelector('img').alt = 'Open photo gallery for ' + place.name + ' in ' + place.city;
    find('.ticket-place').textContent = formatPlace(place);
    find('.ticket-name').textContent = place.name;
    const note = find('.ticket-note');
    note.textContent = place.note || '';
    if (place.match) {
      const date = new Date(place.matchDate + 'T12:00Z').toLocaleDateString('en-US',
        {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'});
      note.replaceChildren(external(place.matchSource, place.match + ' · ' + date));
    }
    const sequence = matches();
    find('.ticket-number').textContent = String(sequence.indexOf(place) + 1).padStart(2, '0') + ' / ' + sequence.length;
    find('.ticket-prev').disabled = find('.ticket-next').disabled = sequence.length < 2;
    find('.ground-list [aria-current]')?.removeAttribute('aria-current');
    find('[data-ground="' + place.id + '"]')?.setAttribute('aria-current', 'true');
    if (!updateUrl) return;
    const url = new URL(location.href);
    url.searchParams.set('stadium', place.id);
    url.hash = '';
    if (url.href !== location.href) history.replaceState(null, '', url);
  }

  function visit(place) {
    select(place);
    fit([place], 256 * 2 ** 13);
    find('.ticket-name').focus({ preventScroll: true });
    find('.stadium-tour').scrollIntoView({block: 'start'});
  }

  function directory() {
    const list = find('.ground-list');
    const [gridView, listView] = root.querySelectorAll('.directory-views button');
    function setCompact(compact) {
      list.classList.toggle('compact', compact);
      gridView.setAttribute('aria-pressed', !compact);
      listView.setAttribute('aria-pressed', compact);
    }
    gridView.addEventListener('click', () => setCompact(false));
    listView.addEventListener('click', () => setCompact(true));
    for (const name of [...countries].sort()) {
      const count = locations.filter(p => p.country === name).length;
      country.add(new Option(name + ' (' + count + ')', name));
    }
    const plain = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'.-]/g, '');
    const rows = locations.map(place => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.ground = place.id;
      const img = new Image(480, 304);
      img.loading = 'lazy';
      img.alt = '';
      img.src = 'thumbs/' + place.id + '.webp';
      const label = document.createElement('span');
      const name = document.createElement('strong');
      name.textContent = place.name;
      label.append(name, formatPlace(place));
      button.append(img, label);
      button.addEventListener('click', () => visit(place));
      if (place === selected) button.setAttribute('aria-current', 'true');
      li.append(button);
      list.append(li);

      const credit = document.createElement('li');
      credit.id = 'photo-' + place.id;
      const {photo} = place;
      credit.append(external(place.locationSource || place.source, place.name), ' · ',
        external(photo.source, photo.title), ' by ' + photo.author + ' · ', external(photo.licenseUrl, photo.license));
      find('.ground-credits ul').append(credit);
      const text = plain([place.name, place.alias, place.city, place.country, place.match, place.note].join(' '));
      return {li, place, text};
    });

    function filter() {
      clearTimeout(timer);
      const terms = plain(search.value.trim()).split(/\s+/);
      results = [];
      for (const {li, place, text} of rows) {
        li.hidden = (country.value && place.country !== country.value) || !terms.every(term => text.includes(term));
        if (!li.hidden) results.push(place);
      }
      const count = results.length;
      find('#collection-title').textContent = count === locations.length ? 'All stadiums'
        : country.value && !search.value ? country.value : 'Search results';
      find('.ground-status').textContent = count === locations.length ? '' : !count
        ? 'No matches. Try another name or country.'
        : count + (count === 1 ? ' stadium' : ' stadiums');
      select(matches().includes(selected) ? selected : matches()[0]);
      if (!count || count === locations.length) fit(locations);
      else fit(results, 256 * 2 ** 13);
    }
    let timer;
    search.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(filter, 180);
    });
    country.addEventListener('change', filter);
    find('.ground-filters').hidden = false;
    find('.ticket-credit').addEventListener('click', event => {
      event.preventDefault();
      const details = find('#credits');
      details.open = true;
      details.querySelector('.chosen')?.classList.remove('chosen');
      const row = find('#photo-' + selected.id);
      row.classList.add('chosen');
      row.querySelector('a').focus({preventScroll:true});
      row.scrollIntoView({block:'center'});
    });
  }

  if (preview) {
    select(selected);
    const lazy = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      lazy.disconnect();
      startMap();
    }, {rootMargin: '600px'});
    map.hidden = false;
    lazy.observe(map);
  } else {
    find('.stadium-tour').hidden = false;
    directory();
    startMap();
    select(selected, false);
    find('.ticket-focus').addEventListener('click', () => {
      fit([selected], 256 * 2 ** 16);
      if (map.getBoundingClientRect().top < 70) map.scrollIntoView({block:'start'});
    });
    const album = find('#album');
    const [close, prev, forward] = album.querySelectorAll('button');
    function showPhoto() {
      const { id, name, photo } = selected;
      find('#album-name').textContent = name;
      find('.album-location').textContent = formatPlace(selected);
      const link = find('.album-full');
      link.href = 'photos/' + id + '.webp';
      link.querySelector('img').src = link.href;
      link.querySelector('img').alt = 'Open full photo of ' + name + ' in a new tab';
      find('.album-controls span').replaceChildren(external(photo.source, photo.author), ' · ',
        external(photo.licenseUrl, photo.license));
      prev.disabled = forward.disabled = matches().length < 2;
    }
    let openingPlace;
    find('.ticket-image').addEventListener('click', () => {
      openingPlace = selected;
      showPhoto();
      album.showModal();
    });
    close.addEventListener('click', () => album.close());
    album.addEventListener('click', event => { if (event.target === album) album.close(); });
    album.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        next(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    const syncMap = () => {
      if (scale > minScale) fit([selected], 256 * 2 ** 13);
      else draw();
    };
    album.addEventListener('close', () => { if (openingPlace !== selected) syncMap(); });
    prev.addEventListener('click', () => next(-1));
    forward.addEventListener('click', () => next(1));
    function next(direction) {
      const sequence = matches();
      const index = (sequence.indexOf(selected) + direction + sequence.length) % sequence.length;
      select(sequence[index]);
      if (album.open) showPhoto();
      else syncMap();
    }
    find('.ticket-prev').addEventListener('click', () => next(-1));
    find('.ticket-next').addEventListener('click', () => next(1));
  }
})();
