// Paints a vibrant night city into an SVG group: sky, moon, outlined pastel clouds,
// three depths of towers with window bands, neon signs, billboards and antenna lights.
window.paintCity = function paintCity(g, [X, Y, W, H], seed = 1, { moonX = .64 } = {}) {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent = g) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.append(e);
    return e;
  };
  let s = seed * 9973 + 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pick = a => a[(rnd() * a.length) | 0];
  const u = Math.max(W, H) / 1000; // size unit
  const id = `city${seed}`;

  /* ---------- Paint servers ---------- */
  const defs = g.ownerSVGElement.querySelector('defs') || el('defs', {}, g.ownerSVGElement);
  const grad = (tag, gid, attrs, stops) => {
    const gr = el(tag, { id: gid, ...attrs }, defs);
    stops.forEach(([o, c, a = 1]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, gr));
  };
  grad('linearGradient', `${id}-sky`, { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, '#050822'], [.35, '#111a52'], [.62, '#2c2a78'], [.82, '#5a3a92'], [1, '#c45aa8']]);
  grad('radialGradient', `${id}-moon`, { cx: .4, cy: .38, r: .65 }, [[0, '#ffffff'], [.6, '#e3eeff'], [1, '#a9c2ee']]);
  grad('radialGradient', `${id}-halo`, {}, [[0, '#cfe4ff', .45], [.5, '#9fc4ff', .12], [1, '#9fc4ff', 0]]);
  grad('linearGradient', `${id}-cloud`, { x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, '#7fd9df'], [.35, '#9b8fd8'], [.7, '#d58fd0'], [1, '#6ec9de']]);
  grad('radialGradient', `${id}-horizon`, { cx: .5, cy: 1, r: .7 }, [[0, '#6ff4ff', .55], [.45, '#ff5fd2', .22], [1, '#ff5fd2', 0]]);
  grad('linearGradient', `${id}-haze`, { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, '#ff4fd8', 0], [1, '#ff4fd8', .2]]);
  grad('linearGradient', `${id}-board`, { x1: 0, y1: 0, x2: 1, y2: 1 }, [[0, '#ff6ad5'], [.5, '#a46cff'], [1, '#4fe8ff']]);
  const f = el('filter', { id: `${id}-glow`, x: '-60%', y: '-60%', width: '220%', height: '220%' }, defs);
  el('feGaussianBlur', { stdDeviation: 2.6 * u + .6, result: 'b' }, f);
  const m = el('feMerge', {}, f);
  el('feMergeNode', { in: 'b' }, m); el('feMergeNode', { in: 'SourceGraphic' }, m);

  /* ---------- Sky ---------- */
  el('rect', { x: X, y: Y, width: W, height: H, fill: `url(#${id}-sky)` });
  const stars = el('g', {});
  for (let i = 0; i < W * H / 2600; i++)
    el('circle', { cx: X + rnd() * W, cy: Y + rnd() * H * .6, r: (.4 + rnd() * 1.1) * Math.max(1, u), fill: '#fff', opacity: .3 + rnd() * .6 }, stars);
  for (let i = 0; i < Math.max(3, W / 120); i++) {
    const x = X + rnd() * W, y = Y + rnd() * H * .45, r = (5 + rnd() * 7) * Math.max(.7, u);
    const sp = el('path', { d: `M${x - r} ${y}H${x + r}M${x} ${y - r * 1.4}V${y + r * 1.4}`, stroke: '#e9f2ff', 'stroke-width': 1, class: 'twinkle' }, stars);
    sp.style.animationDelay = `${-rnd() * 3}s`;
  }

  /* ---------- Moon ---------- */
  const mr = Math.min(W, H) * .085, mx = X + W * moonX, my = Y + H * .14;
  el('circle', { cx: mx, cy: my, r: mr * 3.2, fill: `url(#${id}-halo)` });
  el('circle', { cx: mx, cy: my, r: mr, fill: `url(#${id}-moon)` });
  for (let i = 0; i < 6; i++)
    el('circle', { cx: mx + (rnd() - .5) * mr * 1.1, cy: my + (rnd() - .5) * mr * 1.1, r: mr * (.08 + rnd() * .16), fill: '#9fb7e6', opacity: .35 });

  /* ---------- Outlined pastel clouds (stroke pass under fill pass = outline of the union) ---------- */
  const clouds = el('g', { class: 'drift', opacity: .9 });
  [[.34, .05, .085], [.46, .04, .07]].forEach(([yy, rMin, rVar]) => {
    const puffs = [];
    for (let x = X - 20 * u; x < X + W + 20 * u;) {
      const r = H * (rMin + rnd() * rVar);
      puffs.push([x, Y + H * yy + (rnd() - .5) * H * .06, r]);
      x += r * (.7 + rnd() * .5);
    }
    puffs.forEach(([cx, cy, r]) => el('circle', { cx, cy, r, fill: 'none', stroke: '#f6ecff', 'stroke-width': 2.6 * u + .8, opacity: .85 }, clouds));
    puffs.forEach(([cx, cy, r]) => el('circle', { cx, cy, r, fill: `url(#${id}-cloud)` }, clouds));
    puffs.forEach(([cx, cy, r]) => { if (rnd() < .35) el('ellipse', { cx: cx - r * .15, cy: cy - r * .35, rx: r * .5, ry: r * .2, fill: '#ffffff', opacity: .14 }, clouds); });
  });

  /* ---------- Horizon glow ---------- */
  el('rect', { x: X, y: Y + H * .45, width: W, height: H * .55, fill: `url(#${id}-horizon)` });

  /* ---------- Towers: far (hazy), mid (neon), near (dark with bright windows) ---------- */
  const glow = el('g', { filter: `url(#${id}-glow)` });
  const NEON = ['#ff3fd0', '#4ff3ff', '#b46bff', '#ff6a9a'];
  function layer({ color, hMin, hMax, wMin, wMax, gap, lit, band, neon, outline }) {
    const grp = el('g', {});
    for (let x = X - wMin; x < X + W;) {
      const w = (wMin + rnd() * (wMax - wMin)), h = H * (hMin + rnd() * (hMax - hMin)), top = Y + H - h;
      el('rect', { x, y: top, width: w, height: h, fill: color }, grp);
      if (rnd() < .45) el('rect', { x: x + w * .2, y: top - h * .06, width: w * .6, height: h * .06, fill: color }, grp); // setback
      if (outline) el('path', { d: `M${x} ${top}H${x + w}`, stroke: pick(['#4ff3ff', '#ff6ad5']), 'stroke-width': 1.4 * u + .4, opacity: .8 }, glow);
      // Windows: glowing horizontal bands or a grid of lit cells
      if (band && rnd() < .5) {
        for (let y = top + 10 * u; y < Y + H - 6 * u; y += (9 + rnd() * 6) * u + 4)
          if (rnd() < .7) el('rect', { x: x + w * .1, y, width: w * .8, height: 2.2 * u + 1, fill: pick(['#57f3ff', '#9ff8ff', '#ffffff']), opacity: .55 + rnd() * .4 }, glow);
      } else {
        const cw = 2.6 * u + 1.4, ch = 3.4 * u + 1.6;
        for (let y = top + 7 * u; y < Y + H - 5 * u; y += ch * 2.1)
          for (let wx = x + 4 * u + 1; wx < x + w - cw - 2; wx += cw * 2)
            if (rnd() < lit) el('rect', { x: wx, y, width: cw, height: ch, fill: pick(['#57f3ff', '#ffffff', '#ffd7f6', '#57f3ff', '#ff7be6']), opacity: .45 + rnd() * .5 }, grp);
      }
      if (neon && rnd() < .35) { // vertical neon sign
        const sh = Math.min(h * .5, (40 + rnd() * 70) * u), sx = rnd() < .5 ? x - 3 * u : x + w - 5 * u;
        el('rect', { x: sx, y: top + h * .12, width: 7 * u + 2, height: sh, fill: pick(NEON), rx: 1 }, glow).classList.add(rnd() < .3 ? 'flicker' : 'steady');
      }
      if (neon && rnd() < .38 && w > 36 * u) { // glowing screens / billboards
        const bw = w * (.55 + rnd() * .3), bh = bw * (.4 + rnd() * .35), by = top + h * (.08 + rnd() * .4);
        const fill = pick([`url(#${id}-board)`, '#3fe6e0', '#ff3b5c', '#8f6bff', `url(#${id}-board)`]);
        el('rect', { x: x + (w - bw) / 2, y: by, width: bw, height: bh, fill, stroke: '#ffffff', 'stroke-width': .7 * u + .3, opacity: .85 }, glow);
        for (let k = 0; k < 3; k++) el('rect', { x: x + (w - bw) / 2 + bw * .1, y: by + bh * (.25 + k * .2), width: bw * (.3 + rnd() * .5), height: .9 * u + .5, fill: '#ffffff', opacity: .55 }, glow);
      }
      if (neon && rnd() < .3) { // stack of small vertical signs down the facade
        const sx = x + w * (.1 + rnd() * .6), sw = 9 * u + 3, col = pick(NEON);
        for (let k = 0, y = top + h * .15; k < 3 + rnd() * 4 && y < Y + H - 20 * u; k++, y += sw * 1.6)
          el('rect', { x: sx, y, width: sw, height: sw * 1.3, fill: 'none', stroke: col, 'stroke-width': 1.2 * u + .4 }, glow);
      }
      if (neon && rnd() < .08) { // holographic ring around the tower
        el('ellipse', { cx: x + w / 2, cy: top + h * .25, rx: w * .9, ry: w * .22, fill: 'none', stroke: '#6ff4ff', 'stroke-width': 1.6 * u + .5, opacity: .8, class: 'holo' }, glow);
      }
      if (rnd() < .3) { // antenna + blinking light
        const ah = (14 + rnd() * 26) * u;
        el('line', { x1: x + w / 2, y1: top, x2: x + w / 2, y2: top - ah, stroke: color, 'stroke-width': 1.4 * u + .4 }, grp);
        el('circle', { cx: x + w / 2, cy: top - ah, r: 1.6 * u + .8, fill: pick(['#ff4060', '#5dff8f', '#ff4060']), class: 'blink' }, glow).style.animationDelay = `${-rnd() * 2}s`;
      }
      x += w + gap * u * rnd();
    }
    g.append(grp, glow);
  }
  layer({ color: '#3a3d8c', hMin: .28, hMax: .55, wMin: 26 * u, wMax: 60 * u, gap: 6, lit: .12 });
  for (let i = 0; i < Math.max(2, W / 260); i++) { // very tall spires with aviation lights
    const sx = X + rnd() * W, sw = (14 + rnd() * 16) * u, sh = H * (.62 + rnd() * .2), st = Y + H - sh;
    el('path', { d: `M${sx} ${Y + H}V${st + sw}L${sx + sw / 2} ${st}L${sx + sw} ${st + sw}V${Y + H}Z`, fill: '#262a70' });
    for (let y = st + sw * 2; y < Y + H; y += (12 + rnd() * 10) * u) el('rect', { x: sx + sw * .2, y, width: sw * .6, height: 1.6 * u + .6, fill: '#7ff6ff', opacity: .5 }, glow);
    el('circle', { cx: sx + sw / 2, cy: st - 2, r: 2 * u + .8, fill: '#ff4060', class: 'blink' }, glow);
  }
  el('rect', { x: X, y: Y + H * .45, width: W, height: H * .55, fill: '#3fe0d0', opacity: .08 }); // teal fog
  layer({ color: '#1a1c55', hMin: .2, hMax: .5, wMin: 34 * u, wMax: 80 * u, gap: 18, lit: .32, band: true, neon: true });
  el('rect', { x: X, y: Y + H * .6, width: W, height: H * .4, fill: '#46d9e6', opacity: .07 }); // fog
  layer({ color: '#0a0b24', hMin: .08, hMax: .3, wMin: 50 * u, wMax: 110 * u, gap: 10, lit: .4, neon: true, outline: true });
  el('rect', { x: X, y: Y + H * .7, width: W, height: H * .3, fill: `url(#${id}-haze)` });
};
