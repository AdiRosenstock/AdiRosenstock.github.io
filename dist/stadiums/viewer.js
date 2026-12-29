// The ticket and expanded gallery share the same model and viewing angle.
function createStadiumViewer(root) {
  const find = selector => root.querySelector(selector);
  const full = find('#album');
  const stages = root.querySelectorAll('.model-stage');
  const model = find('.view-model');
  const photo = find('.view-photo');
  let angle = 0, frame, place, spec;
  const specs = new Map();

  function paint(canvas) {
    if (!spec || !canvas.clientWidth || !canvas.clientHeight) return;
    // Supersample the fine seating rows, stairways and pitch markings.
    const scale = Math.min(3, 2048 / canvas.clientWidth);
    const w = Math.round(canvas.clientWidth * scale);
    const h = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    drawMiniature(canvas, spec, angle);
  }

  function update() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => paint(stages[full.open ? 1 : 0]));
  }

  for (const canvas of stages) {
    let start;
    canvas.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !event.isPrimary) return;
      canvas.setPointerCapture(event.pointerId);
      start = { x: event.clientX, angle };
    });
    canvas.addEventListener('pointermove', event => {
      if (!start || !canvas.hasPointerCapture(event.pointerId)) return;
      angle = start.angle + (event.clientX - start.x) * 300 / canvas.clientWidth;
      update();
    });
    canvas.addEventListener('lostpointercapture', () => { start = null; });
    canvas.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','Home'].includes(event.key)) return;
      event.stopPropagation();
      event.preventDefault();
      angle = event.key === 'Home' ? 0 : angle + (event.key === 'ArrowLeft' ? -15 : 15);
      update();
    });
    new ResizeObserver(() => paint(canvas)).observe(canvas);
  }

  const save = find('.model-save button');
  save.addEventListener('click', async () => {
    save.disabled = true;
    save.textContent = 'Saving…';
    const canvas = document.createElement('canvas');
    canvas.width = 2400;
    canvas.height = 1500;
    // The export is read back just once. Rasterize it in system memory to
    // avoid waiting on a large GPU texture transfer after drawing the stands.
    canvas.getContext('2d', {willReadFrequently: true});
    const link = document.createElement('a');
    link.download = place.id + '-stadium.png';
    try {
      drawMiniature(canvas, spec, angle);
      const blob = await new Promise(resolve => canvas.toBlob(resolve));
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      save.textContent = 'Save PNG';
    } catch {
      save.textContent = 'Retry saving PNG';
    } finally {
      save.disabled = false;
    }
  });

  function show(in3D) {
    model.setAttribute('aria-pressed', in3D);
    photo.setAttribute('aria-pressed', !in3D);
    find('.ticket-image').hidden = in3D;
    find('.ticket-model').hidden = !in3D;
    find('.album-full').hidden = in3D;
    find('.album-model').hidden = !in3D;
    find('.album-controls span').hidden = in3D;
    find('.model-save').hidden = !in3D;
    find('.ticket-credit').textContent = in3D ? 'Photo reference' : 'Photo credit';
    const [prev, next] = full.querySelectorAll('.album-controls > button');
    prev.setAttribute('aria-label', in3D ? 'Previous model' : 'Previous photo');
    next.setAttribute('aria-label', in3D ? 'Next model' : 'Next photo');
    if (in3D) update();
  }
  model.addEventListener('click', () => show(true));
  photo.addEventListener('click', () => show(false));
  full.addEventListener('close', update);
  find('.ticket-views').hidden = false;
  show(true);
  return function select(venue) {
    if (place === venue) return;
    place = venue;
    if (!specs.has(place.id)) specs.set(place.id, {id: place.id, ...stadiumModels[place.id]});
    spec = specs.get(place.id);
    angle = 0;
    for (const canvas of stages) {
      canvas.setAttribute('aria-label', '3D illustration of ' + place.name + '. Drag or use left and right arrows to rotate. Home resets the angle.');
    }
    update();
  };
}
