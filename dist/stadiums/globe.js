// Orthographic camera. The land texture and the interactive markers share the
// same rotation, including the horizon test on the far side of the sphere.
function createStadiumGlobe(map, {base, locations, selected, preview, hidePreview, open, fallback}) {
  const surface = map.querySelector('.globe-surface');
  const earth = surface.querySelector('.earth');
  const sky = surface.querySelector('.sky');
  const ctx = earth.getContext('2d');
  const ink = sky.getContext('2d');
  const plus = map.querySelector('[data-zoom="2"]');
  const minus = map.querySelector('[data-zoom=".5"]');
  const reset = map.querySelector('.globe-home');
  const rad = Math.PI / 180;
  const home = {lon: -35, lat: 23, zoom: 1};
  const camera = {...home};
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const canMove = () => !motion.matches && !document.body.classList.contains('motion-paused') && !document.hidden;
  let width, height, radius, frame, sharpFrame, pixels;
  let enabled = false;
  const source = new Image();
  source.onload = () => {
    const texture = document.createElement('canvas');
    texture.width = source.width;
    texture.height = source.height;
    const paint = texture.getContext('2d');
    paint.drawImage(source, 0, 0);
    pixels = paint.getImageData(0, 0, source.width, source.height).data;
    if (enabled) draw();
  };
  source.onerror = fallback;
  source.src = base + 'earth.webp';

  // Cast a ray through each visible pixel into a unit sphere. Render fewer
  // samples while dragging and use the full screen density on release.
  function renderEarth(moving, sin, cos) {
    const size = Math.min(moving ? 390 : 1040, Math.max(width, height) * Math.max(1.5, devicePixelRatio || 1));
    const ratio = Math.min(size / Math.max(width, height), (moving ? 310 : 900) / Math.min(height, width));
    const w = Math.round(width * ratio), h = Math.round(height * ratio);
    if (earth.width !== w || earth.height !== h) { earth.width = w; earth.height = h; }
    const image = ctx.createImageData(w, h);
    const rgba = image.data;
    const r = radius * ratio;
    const offset = camera.lon / 360 + 1.5;
    const sx = source.width, sy = source.height;
    for (let row = 0; row < h; row++) {
      const y = (h / 2 - row - .5) / r;
      const chord = 1 - y * y;
      if (chord <= 0) continue;
      const reach = r * Math.sqrt(chord);
      const last = Math.min(w, w / 2 + reach - .5);
      for (let col = Math.max(0, Math.ceil(w / 2 - reach - .5)); col < last; col++) {
        const x = (col + .5 - w / 2) / r;
        const z = Math.sqrt(chord - x*x);
        const lon = Math.atan2(x, z*cos - y*sin) / (2 * Math.PI) + offset;
        const lat = .5 - Math.asin(clamp(y*cos + z*sin, -1, 1)) / Math.PI;
        const index = 4 * (Math.min(sy - 1, Math.floor(lat * sy)) * sx + Math.floor((lon % 1) * sx));
        const i = (row*w + col) * 4;
        const sun = Math.max(.36, .76 + .47*z + .32*y - .23*x);
        const edge = 1-z;
        const rim = edge*edge*edge;
        const sea = pixels[index + 2] > pixels[index] * 1.45;
        rgba[i] = pixels[index] * sun + 4 + 70*rim;
        rgba[i+1] = (pixels[index+1] + (sea ? 29 : 13)) * sun + 8 + 162*rim;
        rgba[i+2] = (pixels[index+2] + (sea ? 37 : 11)) * sun + 14 + 211*rim;
        rgba[i+3] = Math.min(255, (chord - x*x) * r * 136);
      }
    }
    ctx.putImageData(image, 0, 0);
  }

  const countries = [...new Set(locations.map(p => p.country))].map(country => {
    const places = locations.filter(p => p.country === country);
    const lon = places.reduce((s, p) => s + p.lon, 0) / places.length;
    const lat = places.reduce((s, p) => s + p.lat, 0) / places.length;
    const pin = document.createElement('button');
    pin.className = 'globe-pin';
    pin.type = 'button';
    pin.dataset.country = country;

    const label = document.createElement('span');
    label.textContent = country;
    const badge = document.createElement('b');
    badge.textContent = places.length;
    const unit = document.createElement('span');
    unit.className = 'sr-only';
    unit.textContent = places.length === 1 ? ' stadium' : ' stadiums';
    pin.append(label, ' ', badge, unit);
    surface.append(pin);
    const point = {pin, places, country, lon, lat, label};
    pin.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !touches.size) preview(pin, point, country);
    });
    pin.addEventListener('focus', () => {
      if (pin.matches(':focus-visible')) preview(pin, point, country);
    });
    pin.addEventListener('pointerleave', hidePreview);
    pin.addEventListener('blur', hidePreview);
    pin.addEventListener('click', () => {
      const keyboard = pin.matches(':focus-visible');
      fly({lon, lat, zoom: 5}, () => open(places, keyboard));
    });
    return point;
  });

  function positionPins(sin, cos) {
    ink.clearRect(0, 0, width, height);
    const small = width <= 500;
    const gap = small ? 31 : 37;
    const visible = [];
    for (const p of countries) {
      const delta = (p.lon - camera.lon) * rad;
      const a = Math.sin(p.lat*rad), b = Math.cos(p.lat*rad);
      const z = a*sin + b*Math.cos(delta)*cos;
      p.x = p.u = width/2 + radius*b*Math.sin(delta);
      p.y = p.v = height/2 - radius*(a*cos - b*Math.cos(delta)*sin);
      p.pin.hidden = z <= 0 || p.x < 0 || p.y < 0 || p.x > width || p.y > height;
      if (!p.pin.hidden) visible.push(p);
    }
    // Fan out the European pins to leave their coasts visible at world scale.
    const spread = clamp(2 - camera.zoom, 0, 1) * gap * .87;
    const offsets = {
      England: [-.95, -.55], Germany: [-.35,-.95], Russia: [.48,-.5],
      Italy: [.75,-.48], Greece: [1.1,.18], Qatar: [1.02,1.18], Israel: [.58,1.91],
      Spain: [.55,1.44], Portugal: [-.6,.61]
    };
    for (const p of visible) {
      const [dx,dy] = offsets[p.country] || [0,0];
      p.x += dx*spread;
      p.y += dy*spread;
    }
    // Separate adjacent countries just enough to tap. Leader lines retain
    // the exact attachment to the globe when markers have to move.
    for (let pass = 0; pass < 16; pass++) {
      for (let i = 0; i < visible.length; i++) {
        const a = visible[i];
        for (let j = i + 1; j < visible.length; j++) {
          const b = visible[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const distance = Math.hypot(dx, dy);
          if (distance >= gap || !distance) continue;
          const move = (gap - distance) / (2 * distance);
          a.x -= dx*move; a.y -= dy*move;
          b.x += dx*move; b.y += dy*move;
        }
        a.x = clamp(a.x, 18, width - 18);
        a.y = clamp(a.y, 19, height - 19);
        if (a.y < 66 && a.x > width - 163) a.y = 66;
        if (a.x < 71 && a.y > height - 153) a.x = 71;
      }
    }
    const reserved = visible.map(({x,y}) => [x-gap/2, y-gap/2, x+gap/2, y+gap/2]);
    reserved.push([width-160, 0, width, 57], [0, height-148, 60, height], [width-181, height-40, width, height]);
    ink.font = '600 ' + (small ? 11 : 13) + 'px "DM Sans", sans-serif';
    visible.sort((a,b) => Number(b.places.includes(selected())) - Number(a.places.includes(selected())));
    for (const p of visible) {
      const {pin, x, y, u, v, label} = p;
      const active = p.places.includes(selected());
      pin.classList.toggle('current', active);
      pin.style.left = x + 'px';
      pin.style.top = y + 'px';
      if (Math.hypot(x-u, y-v) > 14) {
        ink.beginPath(); ink.moveTo(u,v); ink.lineTo(x,y);
        ink.lineWidth = 2.5;
        ink.strokeStyle = '#08223666';
        ink.stroke();
        ink.lineWidth = 1;
        ink.strokeStyle = '#e4fffad9';
        ink.stroke();
        ink.fillStyle = '#b4ffee';
        ink.strokeStyle = '#0a3c56';
        ink.beginPath(); ink.arc(u,v,2.5,0,Math.PI*2); ink.fill(); ink.stroke();
      }
      const half = ink.measureText(p.country).width/2 + 3;
      const side = (half + gap/2 + 1) * (x < width/2 || (spread && ['England','Germany','Portugal'].includes(p.country)) ? -1 : 1);
      label.className = 'sr-only';
      for (const [dx,dy] of [[side,0],[0,gap/2+10],[0,-gap/2-10],[-side,0],[side,13],[side,-13],[-side,-10],[-side,10],[0,36],[0,-36]]) {
        const l = x+dx-half, r = l+2*half, t = y+dy-8, b = t+16;
        if (l < 4 || r > width-4 || t < 4 || b > height-4) continue;
        if (reserved.some(rect => l < rect[2] && r > rect[0] && t < rect[3] && b > rect[1])) continue;
        label.style.transform = 'translate(-50%, -50%) translate(' + dx + 'px,' + dy + 'px)';
        label.className = '';
        reserved.push([l,t,r,b]);
        break;
      }
    }
  }

  function draw(moving = false) {
    if (!enabled || !width || !height) return;
    hidePreview();
    const sin = Math.sin(camera.lat * rad), cos = Math.cos(camera.lat * rad);
    radius = Math.min(width, height) * .441 * camera.zoom;
    surface.style.setProperty('--radius', radius + 'px');
    if (pixels) renderEarth(moving, sin, cos);
    positionPins(sin, cos);
    plus.disabled = camera.zoom >= 8 && !nearest();
    minus.disabled = camera.zoom <= 1;
    reset.disabled = camera.zoom === 1 && camera.lon === home.lon && camera.lat === home.lat;
    clearTimeout(sharpFrame);
    if (moving) sharpFrame = setTimeout(() => draw(), 150);
  }

  function stop() {
    cancelAnimationFrame(frame);
    clearTimeout(sharpFrame);
  }

  function fly(target, done) {
    stop();
    const from = {...camera};
    const distance = ((target.lon - from.lon + 540) % 360) - 180;
    const start = performance.now();
    function animate(now) {
      const t = canMove() ? Math.min(1, (now - start) / (done ? 670 : 460)) : 1;
      const ease = t*t*(3-2*t);
      camera.lon = from.lon + distance*ease;
      camera.lat = from.lat + (target.lat - from.lat)*ease;
      camera.zoom = from.zoom + (target.zoom - from.zoom)*ease*ease;
      if (t < 1) {
        draw(true);
        frame = requestAnimationFrame(animate);
      } else {
        Object.assign(camera, target);
        draw();
        done?.();
      }
    }
    animate(start);
  }

  function rotate(dx, dy) {
    camera.lon = ((camera.lon - dx / (radius*rad) + 900) % 360) - 180;
    camera.lat = clamp(camera.lat + dy / (radius*rad), -89, 89);
  }
  function nearest() {
    const distance = p => Math.hypot(p.u - width/2, p.v - height/2);
    return countries.filter(p => !p.pin.hidden).sort((a,b) => distance(a) - distance(b))[0];
  }

  function zoom(factor, dx, dy) {
    stop();
    if (!factor) return fly(home);
    // With buttons or keys, zoom towards the selected stadium at home and
    // the nearest visible pin after a spin. Pinching follows the fingers.
    if (dx === undefined) {
      const atHome = camera.lon === home.lon && camera.lat === home.lat;
      const target = atHome ? countries.find(p => p.places.includes(selected())) : nearest();
      if (factor > 1 && target) {
        if (camera.zoom >= 3.9) return target.pin.click();
        return fly({lon:target.lon, lat:target.lat, zoom:camera.zoom * factor});
      }
      if (factor < 1 && camera.zoom * factor <= 1) return fly(home);
      dx = dy = 0;
    }
    const next = clamp(camera.zoom * factor, 1, 8);
    const delta = camera.zoom / next - 1;
    rotate(dx * delta, dy * delta);
    camera.zoom = next;
    draw(true);
  }
  function zoomAt(event, factor) {
    const box = surface.getBoundingClientRect();
    zoom(factor, event.clientX - box.left - width/2, event.clientY - box.top - height/2);
  }
  surface.addEventListener('wheel', event => {
    if (!enabled || (!event.ctrlKey && !surface.matches(':focus-within'))) return;
    if (camera.zoom === 1 && event.deltaY > 0 && !event.ctrlKey) return;
    event.preventDefault();
    zoomAt(event, Math.exp(-clamp(event.deltaY, -100, 100)*.005));
  }, {passive: false});
  surface.addEventListener('dblclick', event => {
    if (!event.target.closest('button')) zoomAt(event, 1.8);
  });
  surface.addEventListener('keydown', event => {
    if (event.key === 'Escape') { hidePreview(); return; }
    const keys = {ArrowLeft: [43,0], ArrowRight: [-43,0], ArrowDown: [0,-43], ArrowUp: [0,43]};
    if (event.key in keys) {
      stop();
      rotate(...keys[event.key]);
      draw(true);
    } else if (['+', '=', '-', 'Home'].includes(event.key)) {
      zoom(event.key === 'Home' ? 0 : event.key === '-' ? .6 : 1.7);
    } else return;
    event.preventDefault();
  });

  const touches = new Map();
  const distance = ([a,b]) => Math.hypot(a.x - b.x, a.y - b.y);
  surface.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    stop();
    const pin = event.target.closest('button');
    (pin || surface).setPointerCapture(event.pointerId);
    touches.set(event.pointerId, {x:event.clientX, y:event.clientY, pin});
  });
  surface.addEventListener('pointermove', event => {
    const p = touches.get(event.pointerId);
    if (!p) return;
    const before = touches.size === 2 && distance([...touches.values()]);
    const dx = event.clientX - p.x, dy = event.clientY - p.y;
    if (p.pin) {
      if (!before && Math.hypot(dx,dy) < 6) return;
      surface.setPointerCapture(event.pointerId);
      p.pin = null;
    }
    p.x = event.clientX; p.y = event.clientY;
    if (before) {
      const [a,b] = touches.values();
      zoomAt({clientX:(a.x+b.x)/2, clientY:(a.y+b.y)/2}, distance([a,b])/before);
    } else {
      rotate(dx,dy);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => draw(true));
    }
  });
  const release = event => touches.delete(event.pointerId);
  surface.addEventListener('pointerup', release);
  surface.addEventListener('pointercancel', release);
  surface.addEventListener('lostpointercapture', event => {
    if (event.target === surface) release(event);
  });

  return {
    show() {
      enabled = true;
      Object.assign(camera, home);
      this.resize();
    },
    hide() { enabled = false; touches.clear(); stop(); },
    resize() {
      width = map.clientWidth;
      height = map.clientHeight;
      const ratio = Math.min(2, devicePixelRatio || 1);
      sky.width = width * ratio;
      sky.height = height * ratio;
      ink.setTransform(ratio,0,0,ratio,0,0);
      draw();
    },
    focus(place, done) { fly({lon: place.lon, lat: place.lat, zoom: done ? 6 : 1.5}, done); },
    zoom
  };
}
