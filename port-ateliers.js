function createPortMap() {
  // Coordinates use the same 800 × 450 reference as the port artwork.
  const start = [95, 393];
  const stops = [
    {place: 'La criée', topic: 'Effectif total', x: 162, y: 354, curve: 'C 124 389 193 376 162 354'},
    {place: 'Le marché', topic: 'Pourcentages', x: 193, y: 299, curve: 'C 133 340 142 323 166 313 Q 183 306 193 299'},
    {place: 'Le moulin', topic: 'Multiplication de fractions', x: 224, y: 253, curve: 'C 229 281 207 270 224 253'},
    {place: 'La cartographie', topic: 'Échelles', x: 309, y: 206, curve: 'C 241 229 279 219 309 206'},
    {place: 'Le phare', topic: 'Angles', x: 444, y: 148, curve: 'C 338 197 360 199 351 183 C 345 164 407 162 444 148'}
  ];
  const layer = document.getElementById('portWorkshops');
  const list = document.getElementById('portList');
  const path = document.getElementById('quayPath');
  const hero = document.getElementById('quayHero');
  let route = 'M ' + start.join(' ');
  let distance = 0;
  let frame;
  function position(d) {
    distance = d;
    const point = path.getPointAtLength(d);
    hero.style.left = point.x / 8 + '%';
    hero.style.top = point.y / 4.5 + '%';
  }
  function visit(index) {
    cancelAnimationFrame(frame);
    const stop = stops[index];
    stops.forEach((s, i) => s.buttons.forEach(b => b.setAttribute('aria-pressed', String(i === index))));
    document.getElementById('portStatus').textContent = stop.place + ' · ' + stop.topic;
    const from = distance;
    const duration = Math.abs(stop.distance - from) * 8;
    const begin = performance.now();
    function walk(now) {
      const t = duration ? Math.min(1, (now - begin) / duration) : 1;
      position(from + (stop.distance - from) * t);
      if (t < 1) frame = requestAnimationFrame(walk);
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) position(stop.distance);
    else frame = requestAnimationFrame(walk);
  }
  stops.forEach((stop, i) => {
    route += ' ' + stop.curve;
    path.setAttribute('d', route);
    stop.distance = path.getTotalLength();
    const marker = document.createElement('button');
    marker.className = 'port-marker';
    marker.textContent = i + 1;
    marker.style.left = stop.x / 8 + '%';
    marker.style.top = stop.y / 4.5 + '%';
    layer.append(marker);
    const item = document.createElement('li');
    const entry = document.createElement('button');
    entry.innerHTML = '<b>' + (i + 1) + '</b><span>' + stop.place + '<small>' + stop.topic + '</small></span>';
    item.append(entry);
    list.append(item);
    stop.buttons = [marker, entry];
    stop.buttons.forEach(b => {
      b.type = 'button';
      b.setAttribute('aria-label', 'Atelier ' + (i + 1) + ', ' + stop.place + ', ' + stop.topic);
      b.onclick = () => visit(i);
    });
  });
  return {reset(inFlight) {
    cancelAnimationFrame(frame);
    layer.hidden = inFlight;
    if (!inFlight) {
      position(0);
      stops.forEach(s => s.buttons.forEach(b => b.setAttribute('aria-pressed', 'false')));
    }
  }};
}
