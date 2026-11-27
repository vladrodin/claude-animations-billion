// Billion Counter kit B · places.js: the place kit (PIPELINE_HOST.md §8, item 3). Owner, 26 Nov 2026: places are drawn in
// code like the look test's story room ($0), never AI images unless the owner OKs one (prompt + gem cost first).
// Load after paper.js (uses mshape, mtext, wobble, PB, BOIL, shadowE, rng, hexMix). Everything is drawn in page coordinates
// (1920x1080), under the camera (withCam); the fine-liner boils with BOIL like every other marker shape.
//
// A place is a story panel on the sketchbook page, the look test's roomBack() made general: paper + spiral, a wall from
// y 150 to the horizon y 740, a floor down to y 930. People stand with their feet between y 860 and 930 at H 400-460.
// Each place draws in three layers so people can stand behind furniture:
//     back  (paper, wall, floor, wall props)  ->  people at 'far' spots  ->  mid (desks, counters, benches)  ->  people at
//     'near' spots  ->  front (foreground props, light)
// drawPlace(c, 'office', t, o, { far: c => ..., near: c => ... }) does the layering; PLACES[name].spots gives the standing
// marks [x, y, H] for that place (free floor, checked against the furniture); PLACES[name].bed is a suggested ambience file.
// o: options per place (signs and screens take the episode's own words: text lives on the world, PIPELINE_HOST.md §5).
// t: the video time; place life (blinking server lights, the news ticker, ON AIR, a passing car) is on twos like the cast.

// ---------- place palette: pale tints of the channel palette for walls and floors, plus materials ----------
const PT = { mint: '#CFEBDD', lav: '#E3DAF2', sun: '#FBE7B8', blush: '#F9D6CF', sea: '#C4E3E1', sky: '#D9EEF3', cream: '#FFF9EE',
  wood: '#D9A066', woodLt: '#EBC48E', woodDk: '#B07A45', box: '#D9B98A', steel: '#C9CED6', steelDk: '#8E949E', glass: '#E6F4F6',
  slate: '#4A4A57', night: '#3C4A6B', road: '#CFCAC2', walk: '#EDE3D0', leaf: '#8FD1B0', leafDk: '#5FAF8A', gold: '#F7B32B' };
const ROOM = { x0: 80, x1: 1840, top: 150, hz: 740, fl: 930 };

// draw fn at (x, y) scaled by s (props are drawn around their base point: bottom centre on the floor unless noted)
function at(c, x, y, s, fn) { c.save(); c.translate(x, y); if (s !== 1) c.scale(s, s); fn(c); c.restore(); }
// a quiet ink line (pattern lines on walls and floors): one thin marker stroke
const hair = (c, path, sd, o = {}) => mshape(c, path, null, { seed: sd, lw: o.lw || 2.2, ink: o.ink || hexMix(PB.ink, '#FFFFFF', 0.45) });
// on-twos clock for place life
const ptw = t => Math.floor(t * 15) / 15;
// the time a place's life runs on: null when o.life === false (a place the story has emptied stays still)
const LT = (t, o) => o.life === false ? null : t;

// ---------- the room shell (wall + floor in the look test's panel) ----------
// o: wall, floor (colours), page (paper seed), wallPat ('panels'|'tiles'|'stripes'|null), floorPat ('boards'|'tiles'|'checks'|null),
//    night (true or 0..1: the room's colours dim toward PT.night; lights left on stay bright)
const nightCol = (col, n) => n ? hexMix(col, PT.night, 0.5 * (n === true ? 1 : n)) : col;
function roomShell(c, o = {}) { paperB(c, o.page ?? 8); spiral(c);
  const { x0, x1, top, hz, fl } = ROOM, sd = o.seed || 200;
  mshape(c, q => q.rect(x0, top, x1 - x0, hz - top), nightCol(o.wall || PT.mint, o.night), { seed: sd, dx: 9 });
  const floorP = q => { q.moveTo(x0, hz); q.lineTo(x1, hz); q.lineTo(x1 + 60, fl); q.lineTo(x0 - 60, fl); q.closePath(); };
  mshape(c, floorP, nightCol(o.floor || PT.lav, o.night), { seed: sd + 1 });
  if (o.wallPat === 'panels') { hair(c, q => { for (let x = x0 + 110; x < x1; x += 110) { q.moveTo(x, top + 8); q.lineTo(x, hz - 8); } }, sd + 2);
    hair(c, q => { q.moveTo(x0 + 6, hz - 150); q.lineTo(x1 - 6, hz - 150); }, sd + 3, { lw: 3, ink: PB.ink }); }
  if (o.wallPat === 'tiles') hair(c, q => { for (let x = x0 + 80; x < x1; x += 80) { q.moveTo(x, top + 6); q.lineTo(x, hz - 6); } for (let y = top + 80; y < hz; y += 80) { q.moveTo(x0 + 6, y); q.lineTo(x1 - 6, y); } }, sd + 2, { lw: 1.6 });
  if (o.wallPat === 'stripes') { c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, hz - top); c.clip(); c.fillStyle = 'rgba(255,255,255,0.28)'; for (let x = x0; x < x1; x += 72) c.fillRect(x, top, 30, hz - top); c.restore(); }
  c.save(); c.beginPath(); floorP(c); c.clip();
  if (o.floorPat === 'boards') hair(c, q => { for (let i = -9; i <= 9; i++) { q.moveTo(960 + i * 100, hz); q.lineTo(960 + i * 128, fl); } }, sd + 4);
  if (o.floorPat === 'tiles' || o.floorPat === 'checks') { const rows = [hz, 772, 812, 862, fl];
    if (o.floorPat === 'checks') { c.fillStyle = 'rgba(43,43,43,0.10)'; for (let r = 0; r < 4; r++) for (let i = -10; i < 10; i++) if ((i + r) % 2 === 0) { const xa = k => 960 + k * lerp(100, 128, (rows[r] - hz) / (fl - hz)), xb = k => 960 + k * lerp(100, 128, (rows[r + 1] - hz) / (fl - hz));
      c.beginPath(); c.moveTo(xa(i), rows[r]); c.lineTo(xa(i + 1), rows[r]); c.lineTo(xb(i + 1), rows[r + 1]); c.lineTo(xb(i), rows[r + 1]); c.closePath(); c.fill(); } }
    hair(c, q => { for (let i = -9; i <= 9; i++) { q.moveTo(960 + i * 100, hz); q.lineTo(960 + i * 128, fl); } for (const y of rows.slice(1, -1)) { q.moveTo(x0 - 60, y); q.lineTo(x1 + 60, y); } }, sd + 4); }
  c.restore();
  mshape(c, q => { q.moveTo(x0, hz); q.lineTo(x1, hz); }, null, { seed: sd + 5, lw: 3 });   // the skirting line
}

// ---------- props ----------
// Furniture and objects, each in its own scale (about 200 px per metre at the wall, 250 at the front marks).
// Floor props take (c, x, y, o) with (x, y) the bottom centre; wall props take a box (x, y = top left, w, h).
// o.seed varies the boil; o.s scales a floor prop; o.col recolours its main fill.
const PROPS = {
  // --- office ---
  desk(c, x, y, o = {}) { const w = o.w || 270, h = o.h || 200, sd = o.seed || 110; at(c, x, y, o.s || 1, q => {
    mshape(q, p => p.rect(-w / 2, -h, w, h), o.col || PB.marigold, { seed: sd });
    mshape(q, p => { p.moveTo(-w / 2 + 14, -h + 30); p.lineTo(w / 2 - 14, -h + 30); }, null, { seed: sd + 1, lw: 2.4 }); }); },
  laptopBack(c, x, y, o = {}) { if (o.glow) { c.save(); c.globalAlpha = 0.3; c.fillStyle = '#BFF0F2'; c.beginPath(); c.ellipse(x, y - 60, 120, 70, 0, 0, 7); c.fill(); c.restore(); }   // o.glow: a lit screen's glow at night
    at(c, x, y, o.s || 1, q => mshape(q, p => { p.moveTo(-60, 0); p.lineTo(-49, -72); p.lineTo(51, -72); p.lineTo(61, 0); p.closePath(); }, PT.steel, { seed: o.seed || 120 })); },
  monitor(c, x, y, o = {}) { const sd = o.seed || 125; at(c, x, y, o.s || 1, q => {   // a screen facing the camera, standing on a desk top at y
    mshape(q, p => { p.moveTo(-34, 0); p.lineTo(34, 0); p.lineTo(10, -16); p.lineTo(10, -40); p.lineTo(-10, -40); p.lineTo(-10, -16); p.closePath(); }, PT.steelDk, { seed: sd, lw: 2.6 });
    mshape(q, p => p.rect(-88, -150, 176, 112), o.on === false ? PT.slate : o.screen || PB.teal, { seed: sd + 1 }); if (o.on === false) return;
    q.save(); q.strokeStyle = 'rgba(255,255,255,0.8)'; q.lineWidth = 6; q.lineCap = 'round'; q.beginPath(); for (let i = 0; i < 3; i++) { q.moveTo(-64, -124 + i * 24); q.lineTo(-64 + [110, 70, 92][i], -124 + i * 24); } q.stroke(); q.restore(); }); },
  mug(c, x, y, o = {}) { at(c, x, y, o.s || 1, q => { mshape(q, p => { p.arc(17, -24, 10, -1.6, 1.6); }, null, { seed: (o.seed || 130) + 1, lw: 3 }); mshape(q, p => p.rect(-17, -46, 34, 46), o.col || '#FFFFFF', { seed: o.seed || 130, dx: 3, dy: 2, lw: 2.8 }); }); },
  chair(c, x, y, o = {}) { const sd = o.seed || 135, col = o.col || PB.slate; at(c, x, y, o.s || 1, q => {
    mshape(q, p => { p.moveTo(0, -60); p.lineTo(-62, -8); p.moveTo(0, -60); p.lineTo(62, -8); p.moveTo(0, -60); p.lineTo(0, -6); }, null, { seed: sd, lw: 5 });
    for (const wx of [-62, 0, 62]) mshape(q, p => p.arc(wx, -8, 8, 0, 7), PB.ink, { seed: sd + wx, dx: 0, dy: 0, lw: 2 });
    mshape(q, p => p.rect(-7, -120, 14, 62), PT.steelDk, { seed: sd + 2, lw: 2.6 });
    mshape(q, p => rrect(p, -70, -146, 140, 28, 12), col, { seed: sd + 3 });
    mshape(q, p => rrect(p, -58, -290, 116, 140, 22), col, { seed: sd + 4 }); }); },
  whiteboard(c, x, y, w, h, o = {}) { const sd = o.seed || 140;   // box = the board face; o.doodle draws the look test's sketch
    mshape(c, p => p.rect(x, y, w, h), '#FFFFFF', { seed: sd });
    mshape(c, p => { p.moveTo(x + 20, y + h + 14); p.lineTo(x + w - 20, y + h + 14); }, null, { seed: sd + 1, lw: 5 });
    if (o.doodle) { c.save(); c.lineCap = 'round'; c.lineWidth = 5; c.strokeStyle = PB.teal; c.beginPath(); c.rect(x + 40, y + 45, 90, 64); c.moveTo(x + 130, y + 77); c.lineTo(x + 200, y + 77); c.stroke();
      c.strokeStyle = PB.coral; c.beginPath(); c.arc(x + 240, y + 77, 38, 0, 7); c.stroke(); c.restore(); } },
  window(c, x, y, w, h, o = {}) { const sd = o.seed || 150, view = o.view || 'city';   // view: 'city' (the look test's), 'sky', 'night', 'rival' (a building across the street, o.lit 0..1 of its floors lit from the bottom, o.dark: night sky)
    mshape(c, p => p.rect(x, y, w, h), view === 'sky' ? PT.sky : view === 'night' || (view === 'rival' && o.dark) ? PT.night : view === 'rival' ? PT.sky : PB.teal, { seed: sd });
    if (view === 'rival') { const bx = x + w * 0.14, bw = w * 0.72, by = y + h * 0.12, fl = 6, fh = (y + h - by) / fl, lit = Math.round(clamp(o.lit || 0) * fl);
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); mshape(c, p => p.rect(bx, by, bw, h), PB.lavender, { seed: sd + 5, dx: 3, dy: 2, lw: 2.4 });
      for (let f = 0; f < fl; f++) { const on = fl - 1 - f < lit; for (let k = 0; k < 4; k++) { c.fillStyle = on ? PB.marigold : '#7E74A3'; c.fillRect(bx + 10 + k * (bw - 20) / 4, by + 8 + f * fh, (bw - 20) / 4 - 8, fh - 14); } }
      c.restore(); }
    else if (view !== 'sky') { const r = rng(sd), col = view === 'night' ? '#2A3550' : '#23706F'; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = col;
      for (let bx = x + 10; bx < x + w - 10;) { const bw = 40 + r() * 34, bh = h * (0.2 + r() * 0.35); c.fillRect(bx, y + h - bh, bw, bh);
        if (view === 'night') { c.fillStyle = PB.marigold; for (let wy = y + h - bh + 12; wy < y + h - 12; wy += 22) for (let wx = bx + 8; wx < bx + bw - 10; wx += 16) if (r() < 0.4) c.fillRect(wx, wy, 7, 9); c.fillStyle = col; }
        bx += bw + 6 + r() * 6; } c.restore(); }
    else { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); const dr = o.t == null ? 0 : (o.t * 9) % (w + 160) - 80;   // o.t: clouds drift
      for (const [cx0, cy, s] of [[x + w * 0.3, y + h * 0.35, 1], [x + w * 0.72, y + h * 0.55, 0.7]]) { const cx = o.t == null ? cx0 : x + ((cx0 - x + dr + w + 160) % (w + 160)) - 80; mshape(c, p => { p.arc(cx, cy, 22 * s, 0, 7); p.arc(cx + 26 * s, cy - 8 * s, 26 * s, 0, 7); p.arc(cx + 52 * s, cy, 20 * s, 0, 7); }, '#FFFFFF', { seed: sd + cx0, dx: 3, dy: 2, lw: 2.4 }); } c.restore(); }
    mshape(c, p => { p.moveTo(x + w / 2, y); p.lineTo(x + w / 2, y + h); p.moveTo(x, y + h / 2); p.lineTo(x + w, y + h / 2); }, null, { seed: sd + 1 }); },
  shelf(c, x, y, w, h, o = {}) { const sd = o.seed || 160, r = rng(sd), cols = [PB.coral, PB.teal, PB.lavender, PB.marigold, PB.mint, PT.slate];   // a bookcase, box = its outline
    mshape(c, p => p.rect(x, y, w, h), o.col || PT.wood, { seed: sd });
    const n = o.rows || 3, rh = h / n;
    for (let i = 0; i < n; i++) { const by = y + (i + 1) * rh - 8; let bx = x + 14;
      while (bx < x + w - 34) { const bw = 16 + r() * 16, bh = rh * (0.5 + r() * 0.3), tilt = r() < 0.12; if (tilt) { bx += 10; continue; }
        mshape(c, p => p.rect(bx, by - bh, bw, bh), cols[Math.floor(r() * cols.length)], { seed: sd + bx + by, dx: 2, dy: 1, lw: 2 }); bx += bw + 3; }
      if (i < n - 1) mshape(c, p => { p.moveTo(x + 6, y + (i + 1) * rh); p.lineTo(x + w - 6, y + (i + 1) * rh); }, null, { seed: sd + 50 + i, lw: 3.4 }); } },
  plant(c, x, y, o = {}) { const sd = o.seed || 170; at(c, x, y, o.s || 1, q => {   // the look test's potted plant
    for (const [lx, ly, a] of [[-15, -130, -0.5], [15, -140, 0.5], [0, -170, 0]]) mshape(q, p => p.ellipse(lx, ly, 16, 42, a, 0, 7), PB.mint, { seed: sd + lx });
    mshape(q, p => { p.moveTo(-35, -80); p.lineTo(35, -80); p.lineTo(25, 0); p.lineTo(-25, 0); p.closePath(); }, o.col || PB.coral, { seed: sd + 9 }); }); },
  boxes(c, x, y, o = {}) { for (let i = 0; i < (o.n || 3); i++) mshape(c, p => p.rect(x - 85 + (i % 2) * 26, y - 92 - i * 92, 170, 92), o.col || PB.coral, { seed: (o.seed || 180) + i }); },
  box(c, x, y, o = {}) { const w = o.w || 136, h = o.h || 96, sd = o.seed || 185; at(c, x, y, o.s || 1, q => {   // the look test's cardboard box
    mshape(q, p => p.rect(-w / 2, -h, w, h), PT.box, { seed: sd }); mshape(q, p => { p.moveTo(-w / 2, -h + 26); p.lineTo(w / 2, -h + 26); }, null, { seed: sd + 1 }); }); },
  clock(c, x, y, r, o = {}) { const sd = o.seed || 190, hr = o.time ?? 10.15;   // centre + radius; o.time in hours (10.15 = 10:09)
    mshape(c, p => p.arc(x, y, r, 0, 7), '#FFFFFF', { seed: sd, dx: 3, dy: 2 });
    const ha = (hr % 12) / 12 * 6.283 - 1.571, ma = (hr % 1) * 6.283 - 1.571;
    mshape(c, p => { p.moveTo(x, y); p.lineTo(x + Math.cos(ha) * r * 0.5, y + Math.sin(ha) * r * 0.5); p.moveTo(x, y); p.lineTo(x + Math.cos(ma) * r * 0.78, y + Math.sin(ma) * r * 0.78); }, null, { seed: sd + 1, lw: 3.6 });
    if (o.t != null) { const sa = Math.floor(o.t) / 60 * 6.283 - 1.571; mshape(c, p => { p.moveTo(x, y); p.lineTo(x + Math.cos(sa) * r * 0.86, y + Math.sin(sa) * r * 0.86); }, null, { seed: sd + 2, lw: 2, ink: PB.coral }); }   // o.t: life, a second hand ticks
    c.save(); c.fillStyle = PB.ink; for (let i = 0; i < 12; i += 3) { const a = i / 12 * 6.283; c.beginPath(); c.arc(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82, 2.6, 0, 7); c.fill(); } c.restore(); },
  door(c, x, y, w, h, o = {}) { const sd = o.seed || 200;   // box = the door leaf; o.sign: words on the door, o.glass: a window
    mshape(c, p => p.rect(x - 10, y - 10, w + 20, h + 10), null, { seed: sd + 1, lw: 4 });
    mshape(c, p => p.rect(x, y, w, h), o.col || PB.coral, { seed: sd });
    if (o.glass !== false) mshape(c, p => p.rect(x + w * 0.22, y + 34, w * 0.56, h * 0.26), PT.glass, { seed: sd + 2, dx: 3, dy: 2 });
    mshape(c, p => p.arc(x + w - 26, y + h * 0.55, 8, 0, 7), PB.marigold, { seed: sd + 3, dx: 1, dy: 1, lw: 2.4 });
    if (o.sign) { const sz = o.signSize || Math.min(30, w * 1.6 / o.sign.length); mtext(c, o.sign, x + w / 2, y + h * 0.42 + sz * 0.45, sz, null, { seed: sd + 4 }); } },
  cabinet(c, x, y, o = {}) { const w = o.w || 130, h = o.h || 230, sd = o.seed || 210; at(c, x, y, o.s || 1, q => {   // a filing cabinet
    mshape(q, p => p.rect(-w / 2, -h, w, h), o.col || PT.steel, { seed: sd });
    for (let i = 0; i < 3; i++) { mshape(q, p => { p.moveTo(-w / 2 + 6, -h + (i + 1) * h / 3); p.lineTo(w / 2 - 6, -h + (i + 1) * h / 3); }, null, { seed: sd + 1 + i, lw: 2.4 });
      mshape(q, p => p.rect(-22, -h + i * h / 3 + 22, 44, 9), PT.steelDk, { seed: sd + 5 + i, dx: 1, dy: 1, lw: 2 }); } }); },
  frame(c, x, y, w, h, o = {}) { const sd = o.seed || 215;   // a framed picture / poster; o.text, o.chart ('up'|'down'), o.col
    mshape(c, p => p.rect(x, y, w, h), o.col || '#FFFFFF', { seed: sd, dx: 4, dy: 3 });
    if (o.chart) { const pts = o.chart === 'up' ? [[0.1, 0.8], [0.35, 0.65], [0.55, 0.7], [0.9, 0.2]] : [[0.1, 0.2], [0.4, 0.4], [0.6, 0.35], [0.9, 0.85]];
      mshape(c, p => wobble(p, pts.map(([a, b]) => [x + a * w, y + b * h]), sd + 1, 1), null, { seed: sd + 2, lw: 5, ink: o.chart === 'up' ? PB.teal : PB.coral }); }
    if (o.text) mtext(c, o.text, x + w / 2, y + h / 2 + (o.size || 34) * 0.35, o.size || 34, null, { seed: sd + 3 }); },
  chart(c, x, y, o = {}) { const sd = o.seed || 220, vals = o.vals || [0.25, 0.4, 0.55, 0.9];   // bars on an easel; (x, y) = floor
    at(c, x, y, o.s || 1, q => { mshape(q, p => { p.moveTo(-70, 0); p.lineTo(0, -330); p.lineTo(70, 0); p.moveTo(0, -330); p.lineTo(0, -10); }, null, { seed: sd, lw: 4.4 });
      mshape(q, p => p.rect(-120, -380, 240, 210), '#FFFFFF', { seed: sd + 1 });
      vals.forEach((v, i) => mshape(q, p => p.rect(-96 + i * 50, -192 - v * 150, 36, v * 150), [PB.teal, PB.lavender, PB.marigold, PB.coral][i % 4], { seed: sd + 2 + i, dx: 3, dy: 2, lw: 2.4 }));
      mshape(q, p => { p.moveTo(-104, -190); p.lineTo(104, -190); }, null, { seed: sd + 9, lw: 3 }); }); },
  briefcase(c, x, y, o = {}) { const sd = o.seed || 225; at(c, x, y, o.s || 1, q => { mshape(q, p => rrect(p, -24, -86, 48, 20, 8), null, { seed: sd + 1, lw: 4 });
    mshape(q, p => rrect(p, -62, -72, 124, 72, 8), o.col || PT.wood, { seed: sd }); mshape(q, p => { p.moveTo(-62, -44); p.lineTo(62, -44); }, null, { seed: sd + 2, lw: 2.4 }); }); },
  papers(c, x, y, o = {}) { const sd = o.seed || 230; for (let i = 0; i < (o.n || 4); i++) mshape(c, p => p.rect(x - 60 + (i % 2) * 6, y - 14 - i * 12, 120, 12), '#FFFFFF', { seed: sd + i, dx: 2, dy: 1, lw: 2.2 }); },
  phone(c, x, y, o = {}) { const sd = o.seed || 235; at(c, x, y, o.s || 1, q => { mshape(q, p => rrect(p, -22, -78, 44, 78, 8), PT.slate, { seed: sd, dx: 2, dy: 1, lw: 2.6 });   // a phone held upright, (x, y) its bottom
    q.fillStyle = o.screen || PB.teal; q.fillRect(-16, -70, 32, 58); }); },

  // --- stage ---
  curtain(c, x, y, w, h, o = {}) { const sd = o.seed || 300, n = Math.max(2, Math.round(w / 55));   // box = the drape
    mshape(c, p => { p.moveTo(x, y); p.lineTo(x + w, y); for (let i = n; i >= 0; i--) p.quadraticCurveTo(x + (i + 0.5) * w / n, y + h + 18, x + i * w / n, y + h); p.closePath(); }, o.col || PB.coral, { seed: sd });
    hair(c, p => { for (let i = 1; i < n; i++) { p.moveTo(x + i * w / n, y + 8); p.lineTo(x + i * w / n + (i % 2 ? 6 : -6), y + h - 6); } }, sd + 1, { ink: hexMix(o.col || PB.coral, '#000000', 0.35), lw: 2.6 }); },
  valance(c, x, y, w, h, o = {}) { const sd = o.seed || 310, n = Math.round(w / 110);   // the scalloped top drape
    mshape(c, p => { p.moveTo(x, y); p.lineTo(x + w, y); p.lineTo(x + w, y + h); for (let i = n; i > 0; i--) p.quadraticCurveTo(x + (i - 0.5) * w / n, y + h + 34, x + (i - 1) * w / n, y + h); p.closePath(); }, o.col || PB.coral, { seed: sd }); },
  screen(c, x, y, w, h, o = {}) { const sd = o.seed || 320;   // a big screen; o.text (+ o.size), o.bg, o.draw(c, x, y, w, h) for the episode's own picture
    mshape(c, p => p.rect(x - 14, y - 14, w + 28, h + 28), PT.slate, { seed: sd });
    mshape(c, p => p.rect(x, y, w, h), o.bg || '#FFFFFF', { seed: sd + 1, dx: 0, dy: 0, lw: 2.4 });
    if (o.draw) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); o.draw(c, x, y, w, h); c.restore(); }
    if (o.text) mtext(c, o.text, x + w / 2, y + h / 2 + (o.size || 72) * 0.35, o.size || 72, o.textFill === undefined ? PB.marigold : o.textFill, { seed: sd + 2 }); },
  podium(c, x, y, o = {}) { const sd = o.seed || 330; at(c, x, y, o.s || 1, q => {   // a lectern; o.logo words on its front
    mshape(q, p => { p.moveTo(-100, -300); p.lineTo(100, -300); p.lineTo(80, 0); p.lineTo(-80, 0); p.closePath(); }, o.col || PT.wood, { seed: sd });
    mshape(q, p => { p.moveTo(-122, -300); p.lineTo(122, -300); p.lineTo(112, -330); p.lineTo(-112, -330); p.closePath(); }, PT.woodDk, { seed: sd + 1 });
    if (o.logo) { mshape(q, p => p.rect(-70, -250, 140, 60), o.logoCol || PB.marigold, { seed: sd + 2, dx: 3, dy: 2, lw: 2.6 }); mtext(q, o.logo, 0, -208, 34, null, { seed: sd + 3 }); }
    if (o.mic !== false) mshape(q, p => { p.moveTo(40, -330); p.quadraticCurveTo(46, -380, 16, -404); }, null, { seed: sd + 4, lw: 4 }); }); },
  mic(c, x, y, o = {}) { const h = o.h || 380, sd = o.seed || 335; at(c, x, y, o.s || 1, q => {   // a mic stand
    mshape(q, p => { p.moveTo(-46, 0); p.lineTo(0, -16); p.lineTo(46, 0); p.moveTo(0, -16); p.lineTo(0, -h); }, null, { seed: sd, lw: 5 });
    mshape(q, p => rrect(p, -11, -h - 40, 22, 44, 10), PT.slate, { seed: sd + 1, dx: 2, dy: 1, lw: 2.6 }); }); },
  spotCone(c, x0, y0, xa, xb, y1, o = {}) { c.save(); c.globalAlpha = o.alpha ?? 0.22; c.fillStyle = o.col || '#FFFFFF';   // a light beam from (x0, y0) to the floor span xa..xb at y1
    c.beginPath(); c.moveTo(x0 - 18, y0); c.lineTo(x0 + 18, y0); c.lineTo(xb, y1); c.ellipse((xa + xb) / 2, y1, (xb - xa) / 2, 26, 0, 0, Math.PI); c.lineTo(xa, y1); c.closePath(); c.fill(); c.restore(); },
  stageLight(c, x, y, o = {}) { const sd = o.seed || 340; mshape(c, p => { p.moveTo(x, ROOM.top); p.lineTo(x, y - 30); }, null, { seed: sd, lw: 3 });   // a hanging can light, (x, y) = its lens
    at(c, x, y, o.s || 1, q => { q.rotate(o.rot || 0); mshape(q, p => { p.moveTo(-26, -40); p.lineTo(26, -40); p.lineTo(34, 8); p.lineTo(-34, 8); p.closePath(); }, PT.slate, { seed: sd + 1, lw: 2.8 });
      mshape(q, p => p.ellipse(0, 8, 34, 9, 0, 0, 7), o.on ? PB.marigold : PT.steel, { seed: sd + 2, dx: 0, dy: 0, lw: 2.4 }); }); },
  heads(c, x0, x1, y, o = {}) { const r = rng(o.seed || 350), cols = [PB.lavender, PB.teal, PB.coral, PB.marigold, PT.slate, PB.mint];   // audience backs of heads across the bottom
    for (let x = x0, i = 0; x < x1; x += 120 + r() * 30, i++) { const tt = o.t == null ? null : ptw(o.t), hy = y + (i % 2) * 22 + (tt == null ? 0 : Math.round(3 * Math.sin(tt * 2.2 + i * 1.7) - (rng(i * 31 + Math.floor(tt / 1.6) * 7)() < 0.12 ? 9 : 0))), rr = 52 + r() * 8;   // o.t: heads bob, one lifts now and then
      mshape(c, p => { p.moveTo(x - 80, hy + 150); p.quadraticCurveTo(x - 76, hy + 40, x, hy + 36); p.quadraticCurveTo(x + 76, hy + 40, x + 80, hy + 150); p.closePath(); }, cols[i % cols.length], { seed: (o.seed || 350) + i * 3 });
      mshape(c, p => p.arc(x, hy - 10, rr, 0, 7), [PB.paper, '#F2C7A5', '#8D5A3B', '#C68A5E', '#E0A27E'][Math.floor(r() * 5)], { seed: (o.seed || 350) + i * 3 + 1 });
      if (r() < 0.6) mshape(c, p => p.arc(x, hy - 22, rr * 0.96, 3.3, 6.1), ['#2B1E1A', '#6B4A2E', '#8A3B22', '#A39A92'][Math.floor(r() * 4)], { seed: (o.seed || 350) + i * 3 + 2, dx: 0, dy: 0 }); } },

  // --- bank ---
  column(c, x, y, w, h, o = {}) { const sd = o.seed || 400;   // a classical column, box = the shaft (x, y top left)
    mshape(c, p => p.rect(x, y, w, h), o.col || PT.cream, { seed: sd });
    hair(c, p => { for (let i = 1; i < 4; i++) { p.moveTo(x + i * w / 4, y + 10); p.lineTo(x + i * w / 4, y + h - 10); } }, sd + 1);
    mshape(c, p => p.rect(x - 22, y - 34, w + 44, 34), o.col || PT.cream, { seed: sd + 2 }); mshape(c, p => p.rect(x - 22, y + h, w + 44, 30), o.col || PT.cream, { seed: sd + 3 }); },
  vault(c, cx, cy, r, o = {}) { const sd = o.seed || 410, op = clamp(o.open || 0);   // a round vault door; o.open 0..1 swings it open (gold inside)
    mshape(c, p => p.arc(cx, cy, r + 26, 0, 7), PT.steelDk, { seed: sd });
    if (op > 0) { mshape(c, p => p.arc(cx, cy, r, 0, 7), PT.slate, { seed: sd + 1, dx: 0, dy: 0 });
      PROPS.goldBars(c, cx, cy + r * 0.55, { n: 3, seed: sd + 2, s: r / 220 });
      at(c, cx + r * (1 + 0.1 * op), cy, 1, q => { q.scale(Math.max(0.08, 1 - op * 0.9), 1); mshape(q, p => p.arc(-r, 0, r, 0, 7), PT.steel, { seed: sd + 3 }); }); return; }
    mshape(c, p => p.arc(cx, cy, r, 0, 7), PT.steel, { seed: sd + 1 });
    mshape(c, p => p.arc(cx, cy, r * 0.72, 0, 7), null, { seed: sd + 4, lw: 2.6 });
    mshape(c, p => { for (let i = 0; i < 3; i++) { const a = i / 3 * 3.1416 + 0.3; p.moveTo(cx + Math.cos(a) * r * 0.42, cy + Math.sin(a) * r * 0.42); p.lineTo(cx - Math.cos(a) * r * 0.42, cy - Math.sin(a) * r * 0.42); } }, null, { seed: sd + 5, lw: 7 });
    mshape(c, p => p.arc(cx, cy, r * 0.14, 0, 7), PB.marigold, { seed: sd + 6, dx: 2, dy: 2 });
    c.save(); c.fillStyle = PB.ink; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.beginPath(); c.arc(cx + Math.cos(a) * (r + 13), cy + Math.sin(a) * (r + 13), 4, 0, 7); c.fill(); } c.restore(); },
  counter(c, x0, x1, top, bot, o = {}) { const sd = o.seed || 420;   // a teller counter with glass above it; o.windows: number of teller windows
    const n = o.windows || 2, w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) { const gx = x0 + i * w, gh = o.glass ?? 200;   // the glass is see-through: people behind it stay readable
      c.save(); c.globalAlpha = 0.28; mshape(c, p => p.rect(gx + 12, top - gh, w - 24, gh), PT.glass, { seed: sd + 10 + i, dx: 0, dy: 0, line: false }); c.restore();
      mshape(c, p => p.rect(gx + 12, top - gh, w - 24, gh), null, { seed: sd + 10 + i, lw: 2.6 });
      c.save(); c.globalAlpha = 0.5; c.strokeStyle = '#FFFFFF'; c.lineWidth = 8; c.beginPath(); c.moveTo(gx + w - 90, top - gh + 24); c.lineTo(gx + w - 44, top - gh + 70); c.stroke(); c.restore();
      mshape(c, p => rrect(p, gx + w / 2 - 50, top - 60, 100, 50, 22), null, { seed: sd + 20 + i, lw: 2.6 }); }
    mshape(c, p => p.rect(x0 - 10, top - 14, x1 - x0 + 20, 22), PT.woodDk, { seed: sd });
    mshape(c, p => p.rect(x0, top + 8, x1 - x0, bot - top - 8), o.col || PT.wood, { seed: sd + 1 });
    hair(c, p => { for (let i = 0; i < n * 2; i++) p.rect(x0 + 18 + i * (x1 - x0) / (n * 2), top + 34, (x1 - x0) / (n * 2) - 36, bot - top - 66); }, sd + 2, { ink: PT.woodDk, lw: 2.6 }); },
  moneyBag(c, x, y, o = {}) { const sd = o.seed || 430; at(c, x, y, o.s || 1, q => {
    mshape(q, p => { p.moveTo(-22, -108); p.quadraticCurveTo(-80, -70, -64, -20); p.quadraticCurveTo(-56, 0, 0, 0); p.quadraticCurveTo(56, 0, 64, -20); p.quadraticCurveTo(80, -70, 22, -108); p.closePath(); }, o.col || PT.box, { seed: sd });
    mshape(q, p => { p.moveTo(-22, -108); p.lineTo(-34, -132); p.lineTo(0, -120); p.lineTo(34, -132); p.lineTo(22, -108); }, o.col || PT.box, { seed: sd + 1 });
    mtext(q, '$', 0, -30, 58, null, { seed: sd + 2 }); }); },
  cash(c, x, y, o = {}) { const sd = o.seed || 440; for (let i = 0; i < (o.n || 4); i++) { const yy = y - 16 - i * 16;   // a stack of notes
    mshape(c, p => p.rect(x - 70, yy, 140, 16), '#BFE6CF', { seed: sd + i, dx: 2, dy: 1, lw: 2.2 }); }
    mshape(c, p => p.rect(x - 14, y - 16 * (o.n || 4) - 2, 28, 16 * (o.n || 4) + 2), PB.marigold, { seed: sd + 9, dx: 0, dy: 0, lw: 2 }); },
  coins(c, x, y, o = {}) { const sd = o.seed || 445, r = rng(sd); for (let i = 0; i < (o.n || 6); i++) { const cx = x + (r() - 0.5) * 90, cy = y - 10 - r() * 18 - Math.floor(i / 3) * 16;
    mshape(c, p => p.ellipse(cx, cy, 22, 9, 0, 0, 7), PB.marigold, { seed: sd + i, dx: 1, dy: 1, lw: 2.2 }); } },
  goldBars(c, x, y, o = {}) { const sd = o.seed || 450, n = o.n || 3; at(c, x, y, o.s || 1, q => { for (let row = 0; row < n; row++) for (let i = 0; i < n - row; i++) {
    const bx = -(n - row) * 46 + i * 92 + 46, by = -row * 40;
    mshape(q, p => { p.moveTo(bx - 42, by); p.lineTo(bx + 42, by); p.lineTo(bx + 30, by - 38); p.lineTo(bx - 30, by - 38); p.closePath(); }, PB.marigold, { seed: sd + row * 10 + i, dx: 3, dy: 2, lw: 2.6 }); } }); },
  safe(c, x, y, o = {}) { const sd = o.seed || 455; at(c, x, y, o.s || 1, q => { mshape(q, p => p.rect(-90, -190, 180, 190), PT.steelDk, { seed: sd });
    mshape(q, p => p.rect(-72, -172, 144, 154), PT.steel, { seed: sd + 1, dx: 3, dy: 2 }); mshape(q, p => p.arc(0, -95, 30, 0, 7), '#FFFFFF', { seed: sd + 2, dx: 2, dy: 1 });
    mshape(q, p => { p.moveTo(0, -95); p.lineTo(0, -120); }, null, { seed: sd + 3, lw: 3 }); }); },
  bankSign(c, x, y, w, h, o = {}) { const sd = o.seed || 460;   // the carved name band over a bank hall
    mshape(c, p => { p.moveTo(x - 30, y + h); p.lineTo(x + w / 2, y - 40); p.lineTo(x + w + 30, y + h); p.closePath(); }, PT.cream, { seed: sd });
    mshape(c, p => p.rect(x, y + h, w, h * 0.9), PT.cream, { seed: sd + 1 }); mtext(c, o.name || 'BANK', x + w / 2, y + h * 1.62, h * 0.62, null, { seed: sd + 2 }); },

  // --- lab ---
  serverRack(c, x, y, w, h, t = 0, o = {}) { const sd = o.seed || 500, k = Math.floor(ptw(t) * 4);   // box = the rack; LEDs blink on twos
    mshape(c, p => p.rect(x, y, w, h), PT.slate, { seed: sd });
    const n = Math.floor((h - 30) / 44);
    for (let i = 0; i < n; i++) { const uy = y + 18 + i * 44;
      c.save(); c.fillStyle = '#5E5E6E'; c.fillRect(x + 12, uy, w - 24, 34); c.restore();
      for (let j = 0; j < 3; j++) { const on = rng(sd * 31 + i * 7 + j * 3 + k * 101)() < 0.6; c.save(); c.fillStyle = on ? (j === 2 ? PB.coral : PB.mint) : '#3A3A46'; c.beginPath(); c.arc(x + w - 30 - j * 18, uy + 17, 5, 0, 7); c.fill(); c.restore(); } }
    mshape(c, p => { p.moveTo(x, y); p.lineTo(x, y + h); }, null, { seed: sd + 1, lw: 2 }); },
  netScreen(c, x, y, w, h, t = 0, o = {}) { PROPS.screen(c, x, y, w, h, { seed: o.seed || 510, bg: o.bg || '#F4FBF8', text: o.text, size: o.size, draw: (q, X0, Y0, ww, hh) => {   // a neural-net diagram; one node lights in turn
    const L = [3, 4, 4, 2], pos = L.map((n, i) => Array.from({ length: n }, (_, j) => [X0 + ww * (0.14 + i * 0.24), Y0 + hh * ((j + 1) / (n + 1))]));
    q.save(); q.strokeStyle = 'rgba(43,43,43,0.35)'; q.lineWidth = 2.4; q.beginPath(); for (let i = 0; i < L.length - 1; i++) for (const a of pos[i]) for (const b of pos[i + 1]) { q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); } q.stroke(); q.restore();
    const lit = Math.floor(ptw(t) * 3) % 13; let id = 0;
    for (const col of pos) for (const [nx, ny] of col) { const on = id++ === lit; mshape(q, p => p.arc(nx, ny, Math.min(ww, hh) * 0.055, 0, 7), on ? PB.marigold : PB.teal, { seed: (o.seed || 510) + id, dx: 2, dy: 1, lw: 2.4 }); } } }); },
  labBench(c, x0, x1, top, bot, o = {}) { const sd = o.seed || 520;   // a lab bench: white top + cupboards
    mshape(c, p => p.rect(x0, top + 16, x1 - x0, bot - top - 16), o.col || PB.mint, { seed: sd });
    hair(c, p => { const n = Math.round((x1 - x0) / 170); for (let i = 1; i < n; i++) { p.moveTo(x0 + i * (x1 - x0) / n, top + 28); p.lineTo(x0 + i * (x1 - x0) / n, bot - 8); } }, sd + 1, { lw: 2.6, ink: PB.ink });
    mshape(c, p => p.rect(x0 - 16, top - 6, x1 - x0 + 32, 26), '#FFFFFF', { seed: sd + 2 }); },
  flask(c, x, y, o = {}) { const sd = o.seed || 530, col = o.col || PB.lavender, k = o.kind || 'cone'; at(c, x, y, o.s || 1, q => {   // kind 'cone' | 'beaker' | 'tube'
    const path = k === 'beaker' ? p => { p.moveTo(-30, -90); p.lineTo(-30, 0); p.lineTo(30, 0); p.lineTo(30, -90); } : k === 'tube' ? p => { p.moveTo(-10, -110); p.lineTo(-10, -12); p.arc(0, -12, 10, 3.1416, 0, true); p.lineTo(10, -110); }
      : p => { p.moveTo(-12, -110); p.lineTo(-12, -70); p.lineTo(-44, 0); p.lineTo(44, 0); p.lineTo(12, -70); p.lineTo(12, -110); };
    const liq = k === 'beaker' ? p => p.rect(-30, -48, 60, 48) : k === 'tube' ? p => { p.rect(-10, -56, 20, 44); p.arc(0, -12, 10, 0, 3.1416); } : p => { p.moveTo(-30, -30); p.lineTo(30, -30); p.lineTo(44, 0); p.lineTo(-44, 0); p.closePath(); };
    mshape(q, liq, col, { seed: sd, dx: 0, dy: 0, line: false });
    q.save(); q.globalAlpha = 0.35; q.fillStyle = "#FFFFFF"; q.beginPath(); path(q); q.fill(); q.restore();
    mshape(q, path, null, { seed: sd + 1, lw: 3 }); }); },
  microscope(c, x, y, o = {}) { const sd = o.seed || 540; at(c, x, y, o.s || 1, q => {
    mshape(q, p => rrect(p, -56, -22, 112, 22, 6), PT.slate, { seed: sd });
    mshape(q, p => { p.moveTo(20, -22); p.quadraticCurveTo(46, -90, 10, -150); }, null, { seed: sd + 1, lw: 12 });
    mshape(q, p => { p.save(); p.translate(-6, -120); p.rotate(-0.45); p.rect(-15, -60, 30, 98); p.restore(); }, '#FFFFFF', { seed: sd + 2, dx: 2, dy: 1 });
    mshape(q, p => p.rect(-46, -66, 70, 10), PT.steel, { seed: sd + 3, dx: 1, dy: 1, lw: 2.4 }); }); },

  // --- courtroom ---
  judgeBench(c, x0, x1, top, bot, o = {}) { const sd = o.seed || 600;   // the raised bench; o.label words on its front
    mshape(c, p => p.rect(x0 - 16, top - 18, x1 - x0 + 32, 30), PT.woodDk, { seed: sd });
    mshape(c, p => p.rect(x0, top + 12, x1 - x0, bot - top - 12), o.col || PT.wood, { seed: sd + 1 });
    hair(c, p => { const n = 3; for (let i = 0; i < n; i++) p.rect(x0 + 24 + i * (x1 - x0) / n, top + 40, (x1 - x0) / n - 48, bot - top - 70); }, sd + 2, { ink: PT.woodDk, lw: 2.6 });
    if (o.label) mtext(c, o.label, (x0 + x1) / 2, top + (bot - top) * 0.62, 40, null, { seed: sd + 3 }); },
  witnessBox(c, x0, x1, top, bot, o = {}) { const sd = o.seed || 610;
    mshape(c, p => p.rect(x0 - 10, top - 12, x1 - x0 + 20, 20), PT.woodDk, { seed: sd });
    mshape(c, p => p.rect(x0, top + 8, x1 - x0, bot - top - 8), o.col || PT.woodLt, { seed: sd + 1 });
    hair(c, p => p.rect(x0 + 18, top + 30, x1 - x0 - 36, bot - top - 56), sd + 2, { ink: PT.woodDk, lw: 2.6 }); },
  seal(c, cx, cy, r, o = {}) { const sd = o.seed || 620;   // a round emblem (no real country's seal); o.text inside
    mshape(c, p => p.arc(cx, cy, r, 0, 7), PB.marigold, { seed: sd }); mshape(c, p => p.arc(cx, cy, r * 0.78, 0, 7), PT.cream, { seed: sd + 1, dx: 3, dy: 2 });
    if (o.text) mtext(c, o.text, cx, cy + r * 0.16, r * 0.42, null, { seed: sd + 2 });
    else mshape(c, p => { p.moveTo(cx - r * 0.42, cy - r * 0.2); p.lineTo(cx + r * 0.42, cy - r * 0.2); p.moveTo(cx, cy - r * 0.2); p.lineTo(cx, cy + r * 0.42); p.moveTo(cx - r * 0.3, cy + r * 0.42); p.lineTo(cx + r * 0.3, cy + r * 0.42);
      p.moveTo(cx - r * 0.42, cy - r * 0.2); p.lineTo(cx - r * 0.5, cy + r * 0.12); p.lineTo(cx - r * 0.3, cy + r * 0.12); p.closePath(); p.moveTo(cx + r * 0.42, cy - r * 0.2); p.lineTo(cx + r * 0.3, cy + r * 0.12); p.lineTo(cx + r * 0.5, cy + r * 0.12); p.closePath(); }, null, { seed: sd + 3, lw: 3.4 }); },   // scales of justice
  flag(c, x, y, h, o = {}) { const sd = o.seed || 630, col = o.col || PB.teal;   // a plain flag on a pole (no real country), (x, y) = foot of the pole
    mshape(c, p => { p.moveTo(x, y); p.lineTo(x, y - h); }, null, { seed: sd, lw: 5 }); mshape(c, p => p.arc(x, y - h - 8, 9, 0, 7), PB.marigold, { seed: sd + 1, dx: 1, dy: 1, lw: 2 });
    const fw = h * 0.36, s = o.f || 1, wv = o.t == null ? 0 : 12 * Math.sin(ptw(o.t) * 2.6 + sd);   // o.t: the cloth waves
    mshape(c, p => { p.moveTo(x, y - h + 10); p.bezierCurveTo(x + s * fw * 0.3, y - h - 10 + wv, x + s * fw * 0.6, y - h + 30 - wv, x + s * fw, y - h + 10); p.lineTo(x + s * fw, y - h + 10 + fw * 0.62);
      p.bezierCurveTo(x + s * fw * 0.6, y - h + 30 - wv + fw * 0.62, x + s * fw * 0.3, y - h - 10 + wv + fw * 0.62, x, y - h + 10 + fw * 0.62); p.closePath(); }, col, { seed: sd + 2 }); },
  gavel(c, x, y, o = {}) { const sd = o.seed || 640; at(c, x, y, o.s || 1, q => { mshape(q, p => p.rect(-38, -14, 76, 14), PT.woodDk, { seed: sd, dx: 2, dy: 1, lw: 2.4 });
    q.save(); q.translate(6, -26); q.rotate(-0.35); mshape(q, p => p.rect(-8, -6, 82, 12), PT.wood, { seed: sd + 1, dx: 2, dy: 1, lw: 2.4 }); mshape(q, p => rrect(p, -30, -22, 34, 44, 6), PT.woodDk, { seed: sd + 2, dx: 2, dy: 1, lw: 2.4 }); q.restore(); }); },
  rail(c, x0, x1, top, bot, o = {}) { const sd = o.seed || 650;   // a wooden railing with balusters (the bar of a courtroom)
    mshape(c, p => { for (let x = x0 + 20; x < x1 - 10; x += 46) p.rect(x, top + 14, 14, bot - top - 26); }, PT.woodLt, { seed: sd, dx: 2, dy: 1, lw: 2.2 });
    mshape(c, p => p.rect(x0, top, x1 - x0, 20), PT.woodDk, { seed: sd + 1 }); mshape(c, p => p.rect(x0, bot - 14, x1 - x0, 14), PT.woodDk, { seed: sd + 2 }); },

  // --- newsroom ---
  newsDesk(c, x0, x1, top, bot, o = {}) { const sd = o.seed || 700, mx = (x0 + x1) / 2;   // a curved anchor desk; o.logo words on its front tag
    mshape(c, p => { p.moveTo(x0, top); p.lineTo(x1, top); p.lineTo(x1 - 40, bot); p.quadraticCurveTo(mx, bot + 30, x0 + 40, bot); p.closePath(); }, o.col || PB.teal, { seed: sd });
    mshape(c, p => { p.moveTo(x0 - 24, top); p.quadraticCurveTo(mx, top - 26, x1 + 24, top); p.lineTo(x1 + 24, top + 22); p.quadraticCurveTo(mx, top - 4, x0 - 24, top + 22); p.closePath(); }, '#FFFFFF', { seed: sd + 1 });
    if (o.logo !== false) { mshape(c, p => p.rect(mx - 170, top + 70, 340, 92), o.logoCol || PB.coral, { seed: sd + 2 }); mtext(c, o.logo || 'NEWS', mx, top + 136, 64, '#FFFFFF', { seed: sd + 3 }); } },
  tvCamera(c, x, y, o = {}) { const sd = o.seed || 710; at(c, x, y, o.s || 1, q => { if (o.f === -1) q.scale(-1, 1);   // a studio camera on a tripod, lens facing +x
    mshape(q, p => { p.moveTo(-90, 0); p.lineTo(0, -230); p.lineTo(90, 0); p.moveTo(0, -230); p.lineTo(0, -4); }, null, { seed: sd, lw: 5 });
    mshape(q, p => rrect(p, -90, -350, 170, 110, 12), PT.slate, { seed: sd + 1 });
    mshape(q, p => { p.moveTo(80, -320); p.lineTo(140, -334); p.lineTo(140, -256); p.lineTo(80, -270); p.closePath(); }, PT.steelDk, { seed: sd + 2 });
    mshape(q, p => p.ellipse(140, -295, 10, 38, 0, 0, 7), PT.glass, { seed: sd + 3, dx: 1, dy: 1, lw: 2.4 });
    mshape(q, p => p.arc(-56, -326, 8, 0, 7), o.live === false || (o.t != null && Math.floor(o.t * 1.5) % 2) ? '#3A3A46' : PB.coral, { seed: sd + 4, dx: 0, dy: 0, lw: 2 }); }); },
  onAir(c, x, y, t = 0, o = {}) { const sd = o.seed || 720, on = o.on !== false, glow = on ? 0.5 + 0.5 * Math.sin(ptw(t) * 5) : 0;   // a lit ON AIR box, (x, y) = centre
    if (on) { c.save(); c.globalAlpha = 0.18 + 0.12 * glow; c.fillStyle = PB.coral; c.beginPath(); c.ellipse(x, y, 170, 70, 0, 0, 7); c.fill(); c.restore(); }
    mshape(c, p => rrect(p, x - 120, y - 40, 240, 80, 14), on ? PB.coral : PT.steel, { seed: sd }); mtext(c, o.text || 'ON AIR', x, y + 15, 44, null, { seed: sd + 1, ink: on ? '#FFFFFF' : PB.ink, passes: 0 }); },
  ticker(c, x, y, w, h, text, t = 0, o = {}) { const sd = o.seed || 730;   // a news ticker band; the text scrolls left on twos (o.speed px/s)
    mshape(c, p => p.rect(x, y, w, h), o.col || PB.marigold, { seed: sd, dx: 0, dy: 0, lw: 2.6 });
    c.save(); c.beginPath(); c.rect(x + 4, y, w - 8, h); c.clip(); c.font = `${h * 0.62}px "Marker Felt"`; const tw = c.measureText(text + '   •   ').width, off = (ptw(t) * (o.speed || 120)) % tw;
    c.fillStyle = PB.ink; c.textAlign = 'left'; for (let k = -1; k < w / tw + 2; k++) c.fillText(text + '   •   ', x + 10 + k * tw - off, y + h * 0.74); c.restore();
    if (o.tag) { mshape(c, p => p.rect(x - 4, y - 4, 190, h + 8), PB.coral, { seed: sd + 1, dx: 0, dy: 0, lw: 2.6 }); mtext(c, o.tag, x + 91, y + h * 0.74, h * 0.62, '#FFFFFF', { seed: sd + 2, passes: 1 }); } },
  monitorWall(c, x, y, cols, rows, cw, ch, t = 0, o = {}) { const sd = o.seed || 740, tints = [PB.teal, PB.lavender, PB.mint, PB.coral, PB.marigold];   // a grid of small screens
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const k = i * cols + j, sx = x + j * (cw + 14), sy = y + i * (ch + 14), tint = tints[(k + Math.floor(ptw(t) / 2)) % tints.length];
      mshape(c, p => p.rect(sx, sy, cw, ch), PT.slate, { seed: sd + k * 2 }); c.save(); c.fillStyle = tint; c.fillRect(sx + 8, sy + 8, cw - 16, ch - 16);
      c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(sx + 18, sy + ch - 34, (cw - 36) * (0.4 + 0.5 * rng(sd + k)()), 9); c.restore(); } },

  // --- street ---
  building(c, x, w, top, bot, o = {}) { const sd = o.seed || 800, r = rng(sd), col = o.col || PB.lavender;   // a storefront: facade + windows + shop window, door, awning; o.sign
    mshape(c, p => p.rect(x, top, w, bot - top), col, { seed: sd });
    const sh = 230, wy0 = top + 40;
    for (let wy = wy0; wy < bot - sh - 70; wy += 110) for (let wx = x + 30; wx < x + w - 80; wx += 100) mshape(c, p => p.rect(wx, wy, 60, 74), r() < 0.25 ? PB.marigold : PT.glass, { seed: sd + wx + wy, dx: 2, dy: 1, lw: 2.4 });
    mshape(c, p => p.rect(x + 24, bot - sh + 40, w * 0.55, sh - 40), PT.glass, { seed: sd + 1, dx: 2, dy: 1 });
    mshape(c, p => p.rect(x + w - 24 - 80, bot - 170, 80, 170), PT.woodDk, { seed: sd + 2 });
    const aw = o.awning || PB.coral, ay = bot - sh;
    c.save(); c.beginPath(); c.moveTo(x + 10, ay); c.lineTo(x + w - 10, ay); c.lineTo(x + w + 6, ay + 48); c.lineTo(x - 6, ay + 48); c.closePath(); c.clip(); c.fillStyle = '#FFFFFF'; c.fillRect(x - 10, ay, w + 20, 48); c.fillStyle = aw;
    for (let sx = x - 6; sx < x + w + 6; sx += 52) c.fillRect(sx, ay, 26, 48); c.restore();
    mshape(c, p => { p.moveTo(x + 10, ay); p.lineTo(x + w - 10, ay); p.lineTo(x + w + 6, ay + 48); p.lineTo(x - 6, ay + 48); p.closePath(); }, null, { seed: sd + 3 });
    if (o.sign) { const sw = Math.min(w - 40, o.sign.length * 30 + 60); mshape(c, p => p.rect(x + w / 2 - sw / 2, ay - 70, sw, 58), PT.cream, { seed: sd + 4, dx: 3, dy: 2 }); mtext(c, o.sign, x + w / 2, ay - 27, 40, null, { seed: sd + 5 }); } },
  car(c, x, y, o = {}) { const sd = o.seed || 820, col = o.col || PB.teal; at(c, x, y, o.s || 1, q => { if (o.f === -1) q.scale(-1, 1);   // a side-view car facing +x, (x, y) = ground under its middle
    mshape(q, p => { p.moveTo(-230, -40); p.lineTo(-226, -120); p.lineTo(-120, -128); p.lineTo(-70, -200); p.lineTo(90, -200); p.lineTo(150, -128); p.lineTo(226, -112); p.lineTo(232, -40); p.closePath(); }, col, { seed: sd });
    mshape(q, p => { p.moveTo(-100, -132); p.lineTo(-62, -186); p.lineTo(2, -186); p.lineTo(2, -132); p.closePath(); p.moveTo(18, -132); p.lineTo(18, -186); p.lineTo(82, -186); p.lineTo(128, -132); p.closePath(); }, PT.glass, { seed: sd + 1, dx: 2, dy: 1, lw: 2.6 });
    for (const wx of [-140, 140]) { mshape(q, p => p.arc(wx, -40, 42, 0, 7), PT.slate, { seed: sd + 2 + wx, dx: 0, dy: 0 }); mshape(q, p => p.arc(wx, -40, 16, 0, 7), PT.steel, { seed: sd + 3 + wx, dx: 0, dy: 0, lw: 2 }); }
    mshape(q, p => rrect(p, 200, -104, 26, 18, 6), PB.marigold, { seed: sd + 4, dx: 1, dy: 1, lw: 2 }); }); },
  tree(c, x, y, o = {}) { const sd = o.seed || 830; at(c, x, y, o.s || 1, q => {
    mshape(q, p => { p.moveTo(-16, 0); p.lineTo(-12, -230); p.lineTo(12, -230); p.lineTo(16, 0); p.closePath(); }, PT.woodDk, { seed: sd });
    if (o.t != null) { q.translate(0, -230); q.rotate(0.025 * Math.sin(ptw(o.t) * 1.7 + sd)); q.translate(0, 230); }   // o.t: the crown sways
    mshape(q, p => { p.arc(-60, -260, 70, 0, 7); p.arc(50, -280, 80, 0, 7); p.arc(-10, -350, 84, 0, 7); }, PB.mint, { seed: sd + 1 }); }); },
  lamp(c, x, y, o = {}) { const h = o.h || 520, sd = o.seed || 840; at(c, x, y, o.s || 1, q => {   // a street lamp
    mshape(q, p => { p.moveTo(0, 0); p.lineTo(0, -h); p.quadraticCurveTo(0, -h - 40, 50, -h - 40); }, null, { seed: sd, lw: 8 });
    mshape(q, p => { p.moveTo(30, -h - 40); p.lineTo(80, -h - 40); p.lineTo(70, -h - 12); p.lineTo(40, -h - 12); p.closePath(); }, PT.slate, { seed: sd + 1, lw: 2.6 });
    if (o.on) { q.save(); q.globalAlpha = 0.25; q.fillStyle = PB.marigold; q.beginPath(); q.ellipse(55, -h - 4, 60, 22, 0, 0, 7); q.fill(); q.restore(); } }); },
  hydrant(c, x, y, o = {}) { const sd = o.seed || 850; at(c, x, y, o.s || 1, q => {
    mshape(q, p => { p.rect(-26, -90, 52, 90); p.moveTo(-30, -90); p.quadraticCurveTo(0, -128, 30, -90); p.closePath(); }, o.col || PB.coral, { seed: sd });
    mshape(q, p => { p.rect(-42, -68, 16, 20); p.rect(26, -68, 16, 20); }, o.col || PB.coral, { seed: sd + 1, dx: 2, dy: 1, lw: 2.4 }); }); },
  parkBench(c, x, y, o = {}) { const sd = o.seed || 860; at(c, x, y, o.s || 1, q => {
    mshape(q, p => { p.moveTo(-110, 0); p.lineTo(-110, -70); p.moveTo(110, 0); p.lineTo(110, -70); }, null, { seed: sd, lw: 6 });
    mshape(q, p => p.rect(-140, -84, 280, 18), PT.wood, { seed: sd + 1, dx: 2, dy: 1 }); mshape(q, p => { p.rect(-140, -150, 280, 18); p.rect(-140, -122, 280, 18); }, PT.wood, { seed: sd + 2, dx: 2, dy: 1 }); }); },
};

// ---------- the places ----------
// spots: standing marks { name: [x, y, H, layer] } (layer 'far' = behind the mid layer, 'near' = in front of it). Each mark is
// clear of the furniture for a figure of that height facing either way (checked in kit_b/demo, places sheet).
// bed: a suggested ambience in _shared/sound-pack/sfx (the episode sets the gain); sounds: matching effects for visible events.
const PLACES = {
  office: { bed: 'office-ambience', sounds: ['keyboard-typing'],
    // o: desks [[x, w], ...] (default the look test's two), board (doodle on the whiteboard), view ('city'|'sky'|'night'|'rival'), lit (rival's lit floors 0..1),
    //    door sign, clock time, night, plants (a plant-filled office), screen (words on a big wall screen in place of the whiteboard) or draw (fn: its picture),
    //    screens (false: every screen dark), pledge (words: a framed pledge in place of the bookcase; pledgeLines: its length), plant (false: no front plant)
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || PT.mint, floor: o.floor || PT.lav, page: o.page, seed: 210, floorPat: 'boards', night: o.night });
      PROPS.window(c, 150, 230, 320, 270, { t: LT(t, o), view: o.view || (o.night ? 'night' : 'city'), lit: o.lit, dark: o.night });
      if (o.screen !== undefined || o.draw) PROPS.screen(c, 560, 205, 440, 270, { text: o.screen, draw: o.draw, size: o.size || 56, bg: o.screens === false ? PT.slate : '#FFFFFF', seed: 215 });
      else PROPS.whiteboard(c, 560, 215, 420, 260, { doodle: o.board !== false });
      PROPS.clock(c, 1095, 270, 44, { t: LT(t, o), time: o.time });
      if (o.pledge) PROPS.pledge(c, 1180, 270, 250, 330, { text: o.pledge, lines: o.pledgeLines, seed: 216 }); else PROPS.shelf(c, 1190, 300, 230, 440, { seed: 216 });
      PROPS.door(c, 1500, 330, 170, 410, { sign: o.door, seed: 217 });
      PROPS.cabinet(c, 1760, 740, { seed: 218 });
      PROPS.plant(c, 1060, 740, { seed: 219, s: 0.9 });
      if (o.plants) { PROPS.plant(c, 520, 740, { seed: 241, s: 1.1, col: PB.teal }); PROPS.plant(c, 1455, 740, { seed: 242, s: 0.8 }); PROPS.hangPlant(c, 1450, ROOM.top, { t: LT(t, o), seed: 243, len: 50 }); PROPS.hangPlant(c, 300, ROOM.top, { t: LT(t, o), seed: 244, len: 40 }); } },
    mid(c, t, o = {}) { for (const [dx, dw] of o.desks || [[1130, 270], [1400, 270]]) { PROPS.desk(c, dx + dw / 2, 920, { w: dw, seed: dx }); PROPS.laptopBack(c, dx + 131, 718, { seed: dx + 1, glow: o.screens !== false && o.night }); }
      PROPS.mug(c, 1182, 714, { seed: 249 }); },
    front(c, t, o = {}) { if (o.plant !== false) PROPS.plant(c, 1795, 935, { seed: 240 }); if (o.plants) PROPS.plant(c, 150, 940, { seed: 245, s: 1.15, col: PB.marigold }); },
    spots: { desk1: [1265, 880, 450, 'far'], desk2: [1535, 880, 420, 'far'], board: [1000, 900, 460, 'near'], left: [420, 915, 420, 'near'], mid: [720, 910, 440, 'near'] } },

  street: { bed: 'road-traffic', sounds: ['car-engine-start', 'city-night'],
    // o: signs [3 shop signs], cols [3 facades], car (true: a car drives past every o.carEvery s, default 6), night (lamps on, darker sky)
    back(c, t, o = {}) { paperB(c, o.page ?? 8); spiral(c); const { x0, x1, top, fl } = ROOM;
      c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, 760 - top); c.clip();
      mshape(c, q => q.rect(x0, top, x1 - x0, 760 - top), o.night ? '#B9B4D6' : PT.sky, { seed: 300, dx: 9 });
      if (!o.night) mshape(c, q => { q.arc(1650, 250, 46, 0, 7); }, PB.marigold, { seed: 301, dx: 3, dy: 2 });
      const signs = o.signs || ['CAFE', 'BOOKS', 'MARKET'], cols = o.cols || [PB.lavender, PB.coral, PB.mint], aw = [PB.teal, PB.marigold, PB.coral];
      const B = [[130, 520, 250], [690, 560, 190], [1290, 520, 290]];
      B.forEach(([bx, bw, btop], i) => PROPS.building(c, bx, bw, btop, 640, { sign: signs[i], col: cols[i], awning: aw[i], seed: 310 + i * 40 }));
      c.restore();
      mshape(c, q => q.rect(x0, 640, x1 - x0, 24), PT.walk, { seed: 302 });                                 // far pavement
      if (lifeOn(o)) panelClip(c, () => { extraWalk(c, t + (o.lifeOff || 0), 'ex1', { x0: -100, x1: 2020, y: 660, H: 215, per: 12, seed: 76 }); extraWalk(c, t + (o.lifeOff || 0), 'ex4', { x0: 2020, x1: -100, y: 662, H: 225, per: 13, off: 5, seed: 75 }); });
      mshape(c, q => q.rect(x0, 664, x1 - x0, 96), PT.road, { seed: 303 });                                 // road
      c.save(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 8; c.setLineDash([60, 50]); c.beginPath(); c.moveTo(x0 + 20, 714); c.lineTo(x1 - 20, 714); c.stroke(); c.restore();
      if (o.car !== false) { const ev = o.carEvery || 6, ph = ((t + (o.carAt || 0)) % ev) / ev, cx = lerp(x0 - 400, x1 + 400, ph);   // smooth (camera-like motion, gets motion blur)
        c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, fl - top); c.clip(); if (o.life !== false) { const ph2 = ((t + 2.7) % 7.5) / 7.5; PROPS.car(c, lerp(x1 + 400, x0 - 400, ph2), 712, { s: 0.55, col: PB.coral, f: -1, seed: 331 }); }
        PROPS.car(c, cx, 750, { s: 0.62, col: o.carCol || PB.teal, seed: 330 }); c.restore(); }
      mshape(c, q => { q.moveTo(x0, 760); q.lineTo(x1, 760); q.lineTo(x1 + 60, fl); q.lineTo(x0 - 60, fl); q.closePath(); }, PT.walk, { seed: 304 });   // near pavement
      hair(c, q => { for (let i = -8; i <= 8; i++) { q.moveTo(960 + i * 112, 770); q.lineTo(960 + i * 134, fl - 4); } q.moveTo(x0 - 30, 840); q.lineTo(x1 + 30, 840); }, 305);
      mshape(c, q => { q.moveTo(x0, 760); q.lineTo(x1, 760); }, null, { seed: 306, lw: 4 });                     // kerb
      PROPS.tree(c, 260, 790, { t: LT(t, o), seed: 307 }); PROPS.lamp(c, 1560, 792, { seed: 308, on: o.night }); PROPS.parkBench(c, 1000, 800, { seed: 309, s: 0.9 }); },
    front(c, t, o = {}) { if (o.hydrant !== false) PROPS.hydrant(c, 1790, 935, { seed: 340 }); },
    spots: { left: [470, 915, 430, 'near'], mid: [760, 910, 440, 'near'], right: [1300, 912, 430, 'near'], bench: [1000, 875, 400, 'near'], far: [1660, 895, 410, 'near'] } },

  stage: { bed: 'crowd-talking', sounds: [],
    // o: screen (words on the big screen), draw (fn: the episode's own picture on it), logo (on the podium), podium x (false: none), crowd (audience heads in front), lights
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || '#D9CEF0', floor: o.floor || '#F3D9A4', page: o.page, seed: 400, floorPat: 'boards' });
      PROPS.screen(c, 560, 230, 800, 400, { text: o.screen, draw: o.draw, size: o.size || 80, seed: 401 });
      PROPS.curtain(c, ROOM.x0, ROOM.top, 300, ROOM.hz - ROOM.top + 40, { seed: 402 }); PROPS.curtain(c, ROOM.x1 - 300, ROOM.top, 300, ROOM.hz - ROOM.top + 40, { seed: 403 });
      PROPS.valance(c, ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, 46, { seed: 404 });
      for (const [lx, rot] of [[640, 0.35], [960, 0], [1280, -0.35]]) PROPS.stageLight(c, lx, 236, { rot, on: o.lights !== false, seed: 405 + lx }); },
    mid(c, t, o = {}) { if (o.podium !== false) PROPS.podium(c, o.podium || 1380, 905, { logo: o.logo, seed: 420 }); },
    front(c, t, o = {}) { const { x0, x1, fl } = ROOM; mshape(c, q => { q.moveTo(x0 - 60, fl); q.lineTo(x1 + 60, fl); q.lineTo(x1 + 60, fl + 22); q.lineTo(x0 - 60, fl + 22); q.closePath(); }, PT.woodDk, { seed: 430 });   // stage lip
      if (o.lights !== false) { const d = o.life === false ? 0 : 30 * Math.sin(ptw(t) * 0.9); PROPS.spotCone(c, 640, 250, 560 + d, 900 + d, 905); PROPS.spotCone(c, 1280, 250, 1050 - d, 1420 - d, 905); }
      if (o.crowd) PROPS.heads(c, 120, 1860, 950, { t: LT(t, o), seed: 431 }); },
    spots: { podium: [1380, 880, 450, 'far'], center: [760, 910, 460, 'near'], left: [480, 915, 440, 'near'], right: [1640, 915, 440, 'near'] } },

  bank: { bed: 'office-ambience', sounds: ['stamp-thud'],
    // o: name (over the hall), vault (0..1 open), windows (teller windows), bags (money bags by the vault)
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || PT.sun, floor: o.floor || PT.cream, page: o.page, seed: 500, wallPat: 'panels', floorPat: 'checks' });
      PROPS.bankSign(c, 520, 200, 620, 80, { name: o.name || 'BANK', seed: 501 });
      PROPS.column(c, 380, 260, 70, 450, { seed: 502 }); PROPS.column(c, 1210, 260, 70, 450, { seed: 503 });
      PROPS.vault(c, 1570, 430, 190, { open: o.vault || 0, seed: 504 });
      PROPS.clock(c, 830, 470, 40, { t: LT(t, o), time: o.time, seed: 505 }); },
    mid(c, t, o = {}) { PROPS.counter(c, 110, 1000, 690, 930, { windows: o.windows || 2, seed: 520 }); PROPS.cash(c, 555, 680, { n: 3, seed: 521 }); },
    front(c, t, o = {}) { if (o.bags !== false) { PROPS.moneyBag(c, 1730, 935, { seed: 530 }); PROPS.moneyBag(c, 1640, 940, { seed: 531, s: 0.8 }); } },
    spots: { teller1: [330, 860, 430, 'far'], teller2: [780, 860, 430, 'far'], customer: [1150, 915, 440, 'near'], vault: [1420, 905, 440, 'near'] } },

  lab: { bed: 'office-ambience', sounds: [],
    // o: screen (words on the wall screen; default the neural-net picture), board (true: a big empty whiteboard there instead, for the episode's marks),
    //    racks (number of server racks, 3), bench (false: none; 'desks': a desk of screens at the 'desk' mark), door (words: a door in place of the shelf), night, formula
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || PT.glass, floor: o.floor || PT.lav, page: o.page, seed: 600, wallPat: 'tiles', floorPat: 'tiles', night: o.night });
      for (let i = 0; i < (o.racks ?? 3); i++) PROPS.serverRack(c, 140 + i * 140, 300, 120, 440, t, { seed: 601 + i * 7 });
      if (o.board) PROPS.whiteboard(c, 640, 220, 560, 320, { seed: 610 }); else if (o.screen) PROPS.screen(c, 640, 220, 560, 320, { text: o.screen, size: o.size, seed: 610 }); else PROPS.netScreen(c, 640, 220, 560, 320, t, { seed: 610 });
      PROPS.window(c, 1300, 230, 260, 220, { t: LT(t, o), view: o.view || (o.night ? 'night' : 'sky'), seed: 611 });
      if (o.door !== undefined) PROPS.door(c, 1620, 320, 170, 420, { sign: o.door || null, seed: 612 }); else PROPS.shelf(c, 1610, 260, 200, 260, { rows: 2, seed: 612, col: PT.steel });
      PROPS.whiteboard(c, 1260, 520, 300, 150, { seed: 613 }); mtext(c, o.formula || 'f(x) = ?', 1410, 610, 48, null, { seed: 614 }); },
    mid(c, t, o = {}) { if (o.bench === false) return;
      if (o.bench === 'desks') { PROPS.desk(c, 1400, 925, { w: 480, h: 200, col: PT.woodLt, seed: 626 }); PROPS.monitor(c, 1240, 725, { seed: 627 }); PROPS.monitor(c, 1560, 725, { seed: 628, screen: PB.lavender });
        PROPS.laptopBack(c, 1400, 725, { seed: 629, glow: o.night }); PROPS.mug(c, 1320, 721, { seed: 630 }); return; }
      PROPS.labBench(c, 1120, 1780, 700, 930, { seed: 620 });
      PROPS.flask(c, 1172, 694, { kind: 'cone', col: PB.lavender, seed: 621 }); PROPS.flask(c, 1236, 694, { kind: 'beaker', col: PB.mint, seed: 622 });
      PROPS.flask(c, 1458, 694, { kind: 'tube', col: PB.coral, seed: 623 }); PROPS.microscope(c, 1722, 694, { seed: 624 }); PROPS.laptopBack(c, 1330, 694, { seed: 625 }); },
    front(c, t, o = {}) {},
    spots: { bench1: [1330, 880, 440, 'far'], bench2: [1585, 880, 420, 'far'], desk: [1400, 880, 440, 'far'], door: [1730, 905, 420, 'near'], racks: [660, 910, 440, 'near'], left: [400, 915, 430, 'near'], mid: [930, 910, 450, 'near'] } },

  courtroom: { bed: 'crowd-talking', sounds: ['gavel-wood'],
    // o: seal (words in the wall seal), label (on the bench front), flags (2 colours), rail (true: the bar across the front), tables (true: two lawyer
    //    tables in front, the lawyers stand behind them at lawyerL / lawyerR), notice
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || '#F2DDB8', floor: o.floor || PT.blush, page: o.page, seed: 700, wallPat: 'panels', floorPat: 'boards' });
      PROPS.seal(c, 960, 262, 88, { text: o.seal, seed: 701 });
      const fc = o.flags || [PB.teal, PB.coral]; PROPS.flag(c, 600, 640, 380, { t: LT(t, o), col: fc[0], seed: 702 }); PROPS.flag(c, 1320, 640, 380, { t: LT(t, o), col: fc[1], seed: 703, f: -1 });
      PROPS.door(c, 1600, 300, 170, 440, { col: PT.woodDk, glass: false, seed: 704 });
      PROPS.frame(c, 200, 260, 200, 150, { text: o.notice || 'SILENCE', size: 34, seed: 705 }); },
    // the judge's bench is at the back wall: the judge stands at the 'judge' far mark (smaller: further away)
    mid(c, t, o = {}) { PROPS.judgeBench(c, 700, 1220, 560, 780, { label: o.label, seed: 720 }); PROPS.gavel(c, 1120, 552, { seed: 721 });
      PROPS.witnessBox(c, 230, 520, 650, 860, { seed: 722 }); },
    front(c, t, o = {}) { if (o.tables) for (const [tx, sd] of [[700, 731], [1240, 735]]) { PROPS.desk(c, tx, 940, { w: 330, h: 150, col: PT.woodLt, seed: sd }); PROPS.papers(c, tx + 80, 790, { n: 2, seed: sd + 2 }); }
      if (o.rail) PROPS.rail(c, ROOM.x0 - 40, ROOM.x1 + 40, 860, 960, { seed: 730 }); },
    spots: { judge: [960, 760, 360, 'far'], witness: [375, 840, 410, 'far'], lawyerL: [700, 915, 440, 'near'], lawyerR: [1240, 915, 440, 'near'], accused: [1560, 912, 430, 'near'] } },

  newsroom: { bed: 'office-ambience', sounds: ['tv-news-sting'],
    // o: headline (words on the big screen), draw (fn: the picture on it), ticker (scrolling words), tag (ticker's tag, default 'BREAKING'),
    //    logo (desk front), camera (false: no studio camera), onAir (false: light off)
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || PT.sea, floor: o.floor || PT.lav, page: o.page, seed: 800, wallPat: 'stripes' });
      PROPS.screen(c, 260, 190, 860, 220, { text: o.headline, size: o.size || 64, draw: o.draw, seed: 801, textFill: PB.coral });
      PROPS.ticker(c, 246, 424, 888, 44, o.ticker || 'MARKETS · MONEY · MORE AT ELEVEN', t, { tag: o.tag ?? 'BREAKING', seed: 802 });
      PROPS.monitorWall(c, 1270, 280, 3, 2, 150, 100, t, { seed: 803 });
      PROPS.onAir(c, 1495, 214, t, { on: o.onAir !== false, seed: 804 }); },
    mid(c, t, o = {}) { PROPS.newsDesk(c, 560, 1340, 650, 905, { logo: o.logo, seed: 820 }); PROPS.papers(c, 760, 642, { n: 3, seed: 821 }); PROPS.mug(c, 1180, 642, { seed: 822 }); },
    front(c, t, o = {}) { if (o.camera !== false) PROPS.tvCamera(c, 1755, 935, { t: LT(t, o), f: -1, s: 0.9, seed: 830, live: o.onAir !== false }); },
    spots: { anchor1: [800, 880, 400, 'far'], anchor2: [1110, 880, 400, 'far'], left: [330, 915, 440, 'near'], right: [1480, 910, 440, 'near'] } },
};

// ---------- more props (26 Nov, second set: the places vid4 asked for, kept generic) ----------
Object.assign(PROPS, {
  pledge(c, x, y, w, h, o = {}) { const sd = o.seed || 900, n = o.lines || 6;   // a framed document on a wall: o.text = its title, o.lines its length
    mshape(c, p => p.rect(x - 14, y - 14, w + 28, h + 28), PT.woodDk, { seed: sd }); mshape(c, p => p.rect(x, y, w, h), PT.cream, { seed: sd + 1, dx: 3, dy: 2 });
    mtext(c, o.text || 'OUR PLEDGE', x + w / 2, y + 52, Math.min(40, w * 0.15), null, { seed: sd + 2 });
    hair(c, p => { for (let i = 0; i < n; i++) { const ly = y + 90 + i * Math.min(34, (h - 110) / n); p.moveTo(x + 24, ly); p.lineTo(x + w - 24 - (i === n - 1 ? w * 0.35 : (i * 37) % 40), ly); } }, sd + 3, { lw: 3, ink: PT.slate }); },
  hangPlant(c, x, y, o = {}) { const sd = o.seed || 905, L = o.len || 90;   // a hanging plant from the ceiling line at (x, y); o.t: it sways
    c.save(); if (o.t != null) { c.translate(x, y); c.rotate(0.05 * Math.sin(ptw(o.t) * 1.9 + sd)); c.translate(-x, -y); }
    mshape(c, p => { p.moveTo(x, y); p.lineTo(x, y + L); }, null, { seed: sd, lw: 2.6 });
    for (const [lx, ly, a] of [[-34, 40, 0.9], [34, 44, -0.9], [-14, 66, 0.3], [18, 70, -0.3]]) mshape(c, p => p.ellipse(x + lx, y + L + ly, 13, 34, a, 0, 7), PB.mint, { seed: sd + lx + ly });
    mshape(c, p => { p.moveTo(x - 40, y + L); p.lineTo(x + 40, y + L); p.lineTo(x + 28, y + L + 46); p.lineTo(x - 28, y + L + 46); p.closePath(); }, PB.coral, { seed: sd + 9 }); c.restore(); },
  laptop(c, x, y, o = {}) { const sd = o.seed || 910, w = o.w || 240, h = w * 0.62; at(c, x, y, o.s || 1, q => {   // an open laptop facing the camera, on a desk top at y; o.draw(c, x, y, w, h) its screen, o.on
    mshape(q, p => { p.moveTo(-w / 2 - 20, 0); p.lineTo(w / 2 + 20, 0); p.lineTo(w / 2 + 8, -16); p.lineTo(-w / 2 - 8, -16); p.closePath(); }, PT.steel, { seed: sd });
    mshape(q, p => rrect(p, -w / 2, -16 - h, w, h, 8), PT.slate, { seed: sd + 1 });
    const sx = -w / 2 + 10, sy = -6 - h, sw = w - 20, sh = h - 20; q.save(); q.fillStyle = o.on === false ? '#3A3A46' : '#FFFFFF'; q.fillRect(sx, sy, sw, sh);
    if (o.on !== false) { q.beginPath(); q.rect(sx, sy, sw, sh); q.clip(); if (o.draw) o.draw(q, sx, sy, sw, sh); else {   // default: a chat window
      q.fillStyle = PB.lavender; q.fillRect(sx, sy, sw, 18); q.fillStyle = '#E3DAF2'; q.fillRect(sx + 10, sy + 28, sw * 0.55, 20); q.fillStyle = '#CFEBDD'; q.fillRect(sx + sw * 0.35, sy + 56, sw * 0.58, 20); q.fillRect(sx + sw * 0.35, sy + 80, sw * 0.4, 20); } }
    q.restore(); }); },
  calendar(c, x, y, o = {}) { const sd = o.seed || 915, w = o.w || 120;   // a wall calendar, (x, y) = top centre; o.text (big), o.month
    mshape(c, p => p.rect(x - w / 2, y, w, w * 1.1), '#FFFFFF', { seed: sd }); mshape(c, p => p.rect(x - w / 2, y, w, w * 0.3), PB.coral, { seed: sd + 1, dx: 0, dy: 0 });
    if (o.month) mtext(c, o.month, x, y + w * 0.23, w * 0.2, '#FFFFFF', { seed: sd + 2, passes: 1 }); mtext(c, o.text || '1', x, y + w * 0.9, w * 0.5, null, { seed: sd + 3 }); },
  padlock(c, x, y, o = {}) { const sd = o.seed || 920, s = o.s || 1, op = o.open ? 14 : 0; at(c, x, y, s, q => {   // (x, y) = body centre
    mshape(q, p => { p.moveTo(-18, -14); p.lineTo(-18, -34 - op); p.arc(0, -34 - op, 18, 3.1416, 0); p.lineTo(18, -14 - op); }, null, { seed: sd, lw: 6 });
    mshape(q, p => rrect(p, -28, -16, 56, 46, 8), PB.marigold, { seed: sd + 1, dx: 2, dy: 2 }); mshape(q, p => p.arc(0, 4, 6, 0, 7), PB.ink, { seed: sd + 2, dx: 0, dy: 0, lw: 1.6 }); }); },
  keyTag(c, x, y, o = {}) { const sd = o.seed || 925; at(c, x, y, o.s || 1, q => {   // a gold key tag hanging from (x, y)
    mshape(q, p => { p.moveTo(0, 0); p.lineTo(0, 22); }, null, { seed: sd, lw: 2.4 }); mshape(q, p => { p.moveTo(-16, 22); p.lineTo(16, 22); p.lineTo(16, 64); p.lineTo(0, 78); p.lineTo(-16, 64); p.closePath(); }, PB.marigold, { seed: sd + 1, dx: 2, dy: 1, lw: 2.4 });
    if (o.text) mtext(q, o.text, 0, 54, 20, null, { seed: sd + 2, passes: 1 }); }); },
  ballotBox(c, x, y, o = {}) { const sd = o.seed || 930, f = clamp(o.fill || 0); at(c, x, y, o.s || 1, q => {   // a glass ballot box, o.fill 0..1
    q.save(); q.globalAlpha = 0.35; q.fillStyle = PT.glass; q.fillRect(-90, -150, 180, 150); q.restore();
    if (f > 0) mshape(q, p => p.rect(-86, -146 * f, 172, 146 * f), '#B9BCC6', { seed: sd + 3, dx: 0, dy: 0, lw: 1.8 });
    mshape(q, p => p.rect(-90, -150, 180, 150), null, { seed: sd, lw: 3 }); mshape(q, p => p.rect(-100, -170, 200, 22), PT.slate, { seed: sd + 1 }); mshape(q, p => p.rect(-36, -164, 72, 8), PB.ink, { seed: sd + 2, dx: 0, dy: 0, lw: 1 }); }); },
  // trading floor
  flipBoard(c, x, y, w, h, text, t = 0, o = {}) { const sd = o.seed || 940, n = Math.max(text.length, o.cells || 0), tw = (w - 24) / n, fa = o.flipAt;   // a split-flap board; it flips at o.flipAt (s), tile by tile
    mshape(c, p => p.rect(x, y, w, h), PT.slate, { seed: sd }); const pad = (n - text.length) >> 1, tt = ptw(t);
    for (let i = 0; i < n; i++) { const ch = text[i - pad] || ' ', tx = x + 12 + i * tw, ty = y + 12, th = h - 24, d = fa == null ? 9 : tt - fa - i * 0.05;
      c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, tw - 6, th);
      if (d >= 0 && d < 0.2) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * (d / 0.2) * 0.5, tw - 6, th * 0.5 * (1 - d / 0.2)); }   // the flap falling
      else if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = o.col || PB.marigold; c.fillText(ch, tx + tw / 2, ty + th * 0.8); }
      c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); }
    if (o.label) mtext(c, o.label, x + w / 2, y - 18, 40, null, { seed: sd + 1 }); },
  tv(c, x, y, w, h, o = {}) { PROPS.screen(c, x, y, w, h, { seed: o.seed || 950, bg: o.on === false ? '#3A3A46' : o.bg || PT.sky, text: o.text, size: o.size || h * 0.3, textFill: o.textFill, draw: o.draw });   // a wall TV on a bracket
    mshape(c, p => { p.moveTo(x + w / 2, y - 14); p.lineTo(x + w / 2, ROOM.top); }, null, { seed: (o.seed || 950) + 9, lw: 4 }); },
  mailbox(c, x, y, o = {}) { const sd = o.seed || 955; at(c, x, y, o.s || 1, q => {   // a wall mail slot box, (x, y) = its bottom centre
    mshape(q, p => { p.rect(-60, -110, 120, 110); }, o.col || PT.steel, { seed: sd }); mshape(q, p => p.rect(-40, -86, 80, 12), PB.ink, { seed: sd + 1, dx: 0, dy: 0, lw: 1.4 });
    mtext(q, o.text || 'MAIL', 0, -30, 30, null, { seed: sd + 2 }); }); },
  tradeDesk(c, x0, x1, top, bot, o = {}) { const sd = o.seed || 960, n = Math.max(1, Math.round((x1 - x0) / 150));   // a row of trading desks with a screen each (facing the camera), o.tone 'green'|'red'|'mix'|'off'
    for (let i = 0; i < n; i++) { const mx = x0 + (i + 0.5) * (x1 - x0) / n, tone = o.tone || 'mix', fl = o.t == null ? 0 : Math.floor(ptw(o.t) * 1.5 + i * 0.37), col = tone === 'off' ? PT.slate : tone === 'green' || (tone === 'mix' && (i + fl) % 2) ? '#7CC59A' : PB.coral;   // o.t: mixed screens flick
      PROPS.monitor(c, mx, top, { seed: sd + i * 3, screen: col, on: tone !== 'off', s: o.s || 0.8 }); }
    mshape(c, p => p.rect(x0, top, x1 - x0, bot - top), o.col || PT.steel, { seed: sd + 1 }); mshape(c, p => p.rect(x0 - 10, top - 6, x1 - x0 + 20, 16), PT.slate, { seed: sd + 2 }); },
  // server hall
  rollerDoor(c, x, y, w, h, o = {}) { const sd = o.seed || 970, op = clamp(o.open || 0), sh = h * (1 - op);   // a loading door; o.open 0..1; o.out (fn): what is seen outside; o.sign
    mshape(c, p => p.rect(x - 16, y - 16, w + 32, h + 16), PT.steelDk, { seed: sd });
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = PT.sky; c.fillRect(x, y, w, h); c.fillStyle = PT.road; c.fillRect(x, y + h * 0.72, w, h * 0.28); if (o.out) o.out(c, x, y, w, h); c.restore();
    if (sh > 2) { mshape(c, p => p.rect(x, y, w, sh), PT.steel, { seed: sd + 1, dx: 0, dy: 0 }); hair(c, p => { for (let ly = y + 22; ly < y + sh; ly += 22) { p.moveTo(x + 4, ly); p.lineTo(x + w - 4, ly); } }, sd + 2, { lw: 1.8 }); }
    if (o.sign) { mshape(c, p => p.rect(x + w / 2 - 110, y - 90, 220, 60), PB.marigold, { seed: sd + 3, dx: 3, dy: 2 }); mtext(c, o.sign, x + w / 2, y - 47, 36, null, { seed: sd + 4 }); } },
  truckBack(c, x, y, o = {}) { const sd = o.seed || 975; at(c, x, y, o.s || 1, q => {   // the back of a box truck, (x, y) = ground centre
    mshape(q, p => p.rect(-150, -300, 300, 260), '#FFFFFF', { seed: sd }); mshape(q, p => { p.moveTo(0, -296); p.lineTo(0, -44); }, null, { seed: sd + 1, lw: 3 });
    for (const hx of [-24, 24]) mshape(q, p => p.rect(hx - 4, -200, 8, 50), PT.steelDk, { seed: sd + hx, dx: 0, dy: 0, lw: 1.6 });
    mshape(q, p => p.rect(-160, -44, 320, 24), PT.slate, { seed: sd + 2 }); for (const wx of [-110, 110]) mshape(q, p => p.rect(wx - 30, -22, 60, 22), PB.ink, { seed: sd + 3 + wx, dx: 0, dy: 0, lw: 1 });
    for (const lx of [-140, 124]) mshape(q, p => p.rect(lx, -70, 16, 20), PB.coral, { seed: sd + 5 + lx, dx: 0, dy: 0, lw: 1.6 }); }); },
  cage(c, x0, x1, top, bot, t = 0, o = {}) { const sd = o.seed || 980;   // a locked mesh cage round one rack (front face), o.label, o.open
    PROPS.serverRack(c, (x0 + x1) / 2 - 70, top + 40, 140, bot - top - 50, t, { seed: sd + 9 });
    c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, bot - top); c.clip(); c.strokeStyle = 'rgba(43,43,43,0.45)'; c.lineWidth = 1.8; c.beginPath();
    for (let d = -(bot - top); d < x1 - x0; d += 26) { c.moveTo(x0 + d, top); c.lineTo(x0 + d + (bot - top), bot); c.moveTo(x0 + d + (bot - top), top); c.lineTo(x0 + d, bot); } c.stroke(); c.restore();
    mshape(c, p => { p.rect(x0, top, x1 - x0, bot - top); p.moveTo((x0 + x1) / 2, top); p.lineTo((x0 + x1) / 2, bot); }, null, { seed: sd, lw: 5 });
    PROPS.padlock(c, (x0 + x1) / 2, top + (bot - top) * 0.5, { seed: sd + 1, open: o.open });
    if (o.label) { mshape(c, p => p.rect((x0 + x1) / 2 - 90, top + 20, 180, 50), '#FFFFFF', { seed: sd + 2, dx: 3, dy: 2 }); mtext(c, o.label, (x0 + x1) / 2, top + 58, 34, null, { seed: sd + 3 }); } },
  glassPen(c, x0, x1, top, bot, t = 0, o = {}) { const sd = o.seed || 985, dpt = 60;   // a glass test room with a rack inside, seen from the front; o.sign hangs on it
    c.save(); c.globalAlpha = 0.25; c.fillStyle = PT.glass; c.fillRect(x0, top, x1 - x0, bot - top); c.restore();
    mshape(c, p => { p.rect(x0, top, x1 - x0, bot - top); p.moveTo(x0, top); p.lineTo(x0 + dpt, top - dpt * 0.6); p.lineTo(x1 + dpt, top - dpt * 0.6); p.lineTo(x1, top); p.moveTo(x1 + dpt, top - dpt * 0.6); p.lineTo(x1 + dpt, bot - dpt * 0.6); p.lineTo(x1, bot); }, null, { seed: sd, lw: 3 });
    c.save(); c.globalAlpha = 0.5; c.strokeStyle = '#FFFFFF'; c.lineWidth = 9; c.beginPath(); c.moveTo(x1 - 120, top + 30); c.lineTo(x1 - 50, top + 100); c.moveTo(x0 + 40, top + 60); c.lineTo(x0 + 90, top + 110); c.stroke(); c.restore();
    if (o.sign) { mshape(c, p => p.rect((x0 + x1) / 2 - 100, top - 30, 200, 56), PB.coral, { seed: sd + 2, dx: 3, dy: 2 }); mtext(c, o.sign, (x0 + x1) / 2, top + 10, 34, '#FFFFFF', { seed: sd + 3, passes: 1 }); } },
  // crypto exchange
  coinScreen(c, x, y, w, h, o = {}) { const sd = o.seed || 990, st = o.state || 'up', r = rng(sd);   // a screen with a coin and its chart; state 'up' | 'down' | 'off'
    mshape(c, p => p.rect(x, y, w, h), PT.slate, { seed: sd }); if (st === 'off') return;
    c.save(); c.fillStyle = st === 'up' ? '#E9F7EE' : '#FBE3DF'; c.fillRect(x + 8, y + 8, w - 16, h - 16); c.restore();
    mshape(c, p => p.arc(x + 34, y + 34, 16, 0, 7), PB.marigold, { seed: sd + 1, dx: 1, dy: 1, lw: 2 }); c.save(); c.fillStyle = PB.ink; c.font = '22px "Marker Felt"'; c.textAlign = 'center'; c.fillText(o.sym || '¢', x + 34, y + 42); c.restore();
    const pts = []; for (let i = 0; i <= 6; i++) { const k = i / 6, base = (st === 'up' ? 0.85 - k * 0.6 : 0.25 + k * 0.6) + (o.t != null && i === 6 ? 0.07 * Math.sin(ptw(o.t) * 5 + sd) : 0); pts.push([x + 20 + k * (w - 40), y + 20 + (base + (r() - 0.5) * 0.18) * (h - 40)]); }
    mshape(c, p => wobble(p, pts, sd + 2, 1), null, { seed: sd + 3, lw: 4, ink: st === 'up' ? '#2F9E5B' : '#D8402F' }); },
  tape(c, x, y, w, h, o = {}) { const sd = o.seed || 995;   // tape across a box (an X), and o.sign stapled on
    for (const [a, b] of [[[x, y], [x + w, y + h]], [[x + w, y], [x, y + h]]]) mshape(c, p => { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); p.save(); p.translate(a[0], a[1]); p.rotate(ang); p.rect(0, -14, L, 28); p.restore(); }, PB.marigold, { seed: sd + a[0], dx: 0, dy: 0, lw: 2 });
    if (o.sign) { mshape(c, p => p.rect(x + w / 2 - 100, y + h * 0.32, 200, 66), '#FFFFFF', { seed: sd + 3, dx: 3, dy: 2 }); mtext(c, o.sign, x + w / 2, y + h * 0.32 + 46, 34, null, { seed: sd + 4, ink: '#C0392B' }); } },
  // studio
  goldRecord(c, x, y, o = {}) { const sd = o.seed || 1000, s = o.s || 1;   // a framed gold record, (x, y) = top left
    mshape(c, p => p.rect(x, y, 150 * s, 190 * s), PT.slate, { seed: sd }); mshape(c, p => p.arc(x + 75 * s, y + 78 * s, 56 * s, 0, 7), PB.marigold, { seed: sd + 1, dx: 2, dy: 1 });
    mshape(c, p => p.arc(x + 75 * s, y + 78 * s, 14 * s, 0, 7), '#FFFFFF', { seed: sd + 2, dx: 0, dy: 0, lw: 2 }); c.save(); c.fillStyle = '#FFFFFF'; c.fillRect(x + 30 * s, y + 152 * s, 90 * s, 14 * s); c.restore(); },
  speaker(c, x, y, o = {}) { const sd = o.seed || 1005; at(c, x, y, o.s || 1, q => {   // a speaker on a stand, (x, y) = floor
    mshape(q, p => { p.moveTo(0, 0); p.lineTo(0, -180); p.moveTo(-40, 0); p.lineTo(40, 0); }, null, { seed: sd, lw: 6 });
    mshape(q, p => rrect(p, -55, -350, 110, 170, 10), PT.slate, { seed: sd + 1 }); mshape(q, p => p.arc(0, -230, 32, 0, 7), PT.steelDk, { seed: sd + 2, dx: 1, dy: 1, lw: 2.4 }); mshape(q, p => p.arc(0, -310, 16, 0, 7), PT.steelDk, { seed: sd + 3, dx: 1, dy: 1, lw: 2.4 }); }); },
  foam(c, x, y, w, h, o = {}) { const sd = o.seed || 1010;   // an acoustic foam panel (wavy rows)
    mshape(c, p => p.rect(x, y, w, h), o.col || PB.lavender, { seed: sd }); hair(c, p => { for (let ly = y + 20; ly < y + h; ly += 26) { p.moveTo(x + 6, ly); for (let lx = x + 6; lx < x + w - 6; lx += 24) p.quadraticCurveTo(lx + 6, ly - 10, lx + 12, ly), p.quadraticCurveTo(lx + 18, ly + 10, lx + 24, ly); } }, sd + 1, { lw: 2, ink: hexMix(o.col || PB.lavender, '#000000', 0.35) }); },
  console(c, x0, x1, top, bot, o = {}) { const sd = o.seed || 1015, r = rng(sd);   // a mixing desk: a sloped top with faders and knobs
    mshape(c, p => { p.moveTo(x0 + 30, top); p.lineTo(x1 - 30, top); p.lineTo(x1, top + 90); p.lineTo(x0, top + 90); p.closePath(); }, PT.slate, { seed: sd });
    for (let fx = x0 + 60; fx < x1 - 50; fx += 36) { c.save(); c.fillStyle = '#2E2E36'; c.fillRect(fx, top + 34, 6, 46); c.fillStyle = '#FFFFFF'; c.fillRect(fx - 7, top + 40 + r() * 30 + (o.t == null ? 0 : Math.round(5 * Math.sin(ptw(o.t) * 6 + fx))), 20, 9); c.fillStyle = [PB.coral, PB.mint, PB.marigold][Math.floor(r() * 3)]; c.beginPath(); c.arc(fx + 3, top + 16, 6, 0, 7); c.fill(); c.restore(); }
    mshape(c, p => p.rect(x0, top + 90, x1 - x0, bot - top - 90), PT.woodDk, { seed: sd + 1 }); },
  // forum
  post(c, x, y, w, h, t = 0, o = {}) { const sd = o.seed || 1020, r = rng(sd * 7919 + 13); r();   // (spread seed: neighbouring seeds give near-equal first draws)   // a message-board post card with an upvote arrow and a ticking count
    mshape(c, p => rrect(p, x, y, w, h, 12), '#FFFFFF', { seed: sd, dx: 4, dy: 3 });
    mshape(c, p => { p.moveTo(x + 28, y + 22); p.lineTo(x + 46, y + 46); p.lineTo(x + 10, y + 46); p.closePath(); }, PB.coral, { seed: sd + 1, dx: 1, dy: 1, lw: 2 });
    const n = (o.base || Math.floor(r() * 900)) + Math.floor(ptw(t) * (o.rate ?? (2 + r() * 6)));
    c.save(); c.fillStyle = PB.ink; c.font = '22px "Marker Felt"'; c.textAlign = 'center'; c.fillText(String(n), x + 28, y + 74); c.restore();
    mshape(c, p => p.arc(x + 78, y + 30, 14, 0, 7), [PB.teal, PB.lavender, PB.marigold, PB.mint][Math.floor(r() * 4)], { seed: sd + 2, dx: 1, dy: 1, lw: 2 });
    c.save(); c.fillStyle = 'rgba(43,43,43,0.25)'; c.fillRect(x + 100, y + 24, w * 0.35, 12); for (let i = 0; i < 3; i++) c.fillRect(x + 66, y + 58 + i * 22, (w - 90) * (0.5 + r() * 0.5), 10); c.restore(); },
  // street
  placard(c, x, y, o = {}) { const sd = o.seed || 1030, w = o.w || 170, h = o.h || 110; at(c, x, y, o.s || 1, q => { q.rotate(o.rot || 0);   // a protest sign held at (x, y) (the hand)
    mshape(q, p => { p.moveTo(0, 30); p.lineTo(0, -150); }, null, { seed: sd, lw: 7 }); mshape(q, p => p.rect(-w / 2, -150 - h, w, h), o.col || '#FFFFFF', { seed: sd + 1, dx: 3, dy: 2 });
    if (o.text) mtext(q, o.text, 0, -150 - h / 2 + 12, Math.min(38, w / o.text.length * 1.6), null, { seed: sd + 2 }); }); },
});

// ---------- more places (26 Nov, second set) ----------
// an outdoor panel: paper + spiral + a sky clipped to the panel (outdoor places draw their own ground)
function skyShell(c, o, sky) { paperB(c, o.page ?? 8); spiral(c); mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.hz - ROOM.top + 20), sky, { seed: (o.seed || 1100), dx: 9 }); }
function pavement(c, y0, sd) { const { x0, x1, fl } = ROOM; mshape(c, q => { q.moveTo(x0, y0); q.lineTo(x1, y0); q.lineTo(x1 + 60, fl); q.lineTo(x0 - 60, fl); q.closePath(); }, PT.walk, { seed: sd });
  hair(c, q => { for (let i = -8; i <= 8; i++) { q.moveTo(960 + i * 112, y0 + 8); q.lineTo(960 + i * 134, fl - 4); } q.moveTo(x0 - 30, 840); q.lineTo(x1 + 30, 840); }, sd + 1); mshape(c, q => { q.moveTo(x0, y0); q.lineTo(x1, y0); }, null, { seed: sd + 2, lw: 4 }); }
Object.assign(PLACES, {
  boardroom: { bed: 'office-ambience', sounds: [],
    // o: chairs (number behind the table, 7), tags (how many chairs carry a key tag), locked (padlock on the door), view, art (words on the framed print), night
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || '#E6E0F2', floor: o.floor || '#D8D2C8', page: o.page, seed: 1200, wallPat: 'panels', night: o.night });
      PROPS.window(c, 150, 230, 360, 300, { t: LT(t, o), view: o.view || (o.night ? 'night' : 'city'), seed: 1201 });
      PROPS.frame(c, 640, 250, 240, 170, { text: o.art, chart: o.art ? null : 'up', seed: 1202 });
      PROPS.door(c, 1560, 320, 180, 420, { col: PT.woodDk, glass: false, seed: 1203 }); if (o.locked) PROPS.padlock(c, 1700, 540, { seed: 1204 });
      PROPS.clock(c, 1100, 300, 44, { t: LT(t, o), time: o.time, seed: 1205 });
      const n = o.chairs ?? 7; for (let i = 0; i < n; i++) { const cx = 520 + i * (880 / Math.max(1, n - 1));
        PROPS.chair(c, cx, 880, { seed: 1210 + i * 5, col: PT.slate }); if (i < (o.tags || 0)) PROPS.keyTag(c, cx, 610, { seed: 1240 + i }); } },
    mid(c, t, o = {}) { mshape(c, q => q.rect(400, 700, 1120, 28), PT.woodDk, { seed: 1250 }); mshape(c, q => q.rect(430, 728, 1060, 190), PT.wood, { seed: 1251 });
      hair(c, q => { for (let i = 0; i < 4; i++) q.rect(450 + i * 262, 750, 236, 150); }, 1252, { ink: PT.woodDk, lw: 2.6 }); },
    front(c, t, o = {}) {},
    spots: { left: [270, 915, 440, 'near'], right: [1640, 915, 440, 'near'], head: [960, 860, 420, 'far'] } },

  trading: { bed: 'crowd-talking', sounds: ['marker-line'],
    // o: board (words on the split-flap board, e.g. '$61.5B'), flipAt (s: when it flips), label (over the board), tv / tvDraw (left TV), tv2 / tv2Draw (right TV),
    //    tone ('green'|'red'|'mix'|'off': the desk screens), door (words on the far door), mail (false: no mailbox)
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || '#DCE4EE', floor: o.floor || '#D3D6DE', page: o.page, seed: 1300, floorPat: 'tiles' });
      PROPS.flipBoard(c, 560, 220, 800, 170, o.board || '$ ???', t, { flipAt: o.flipAt, label: o.label, cells: 10, seed: 1301 });
      PROPS.tv(c, 140, 230, 320, 190, { text: o.tv, draw: o.tvDraw, seed: 1302 }); PROPS.tv(c, 1420, 230, 220, 140, { text: o.tv2, draw: o.tv2Draw, seed: 1303 });
      PROPS.door(c, 1665, 370, 160, 370, { sign: o.door, seed: 1304, col: PT.steelDk });
      if (o.mail !== false) PROPS.mailbox(c, 1530, 600, { seed: 1305 });
      tradersLife(c, t, o); PROPS.tradeDesk(c, 150, 1650, 600, 740, { tone: o.tone, seed: 1310, s: 0.55, t: LT(t, o) }); },   // traders (life) behind the far row of desks
    mid(c, t, o = {}) { PROPS.tradeDesk(c, 140, 860, 760, 930, { tone: o.tone, seed: 1340 }); },
    front(c, t, o = {}) {},
    spots: { trader1: [330, 890, 420, 'far'], trader2: [660, 890, 420, 'far'], mid: [1040, 912, 440, 'near'], right: [1330, 912, 440, 'near'], door: [1610, 905, 430, 'near'] } },

  govroom: { bed: 'office-ambience', sounds: [],
    // a grey government conference room with a long table running away from the camera. o.end: 'head' (flags behind the far end, default) or 'foot' (the
    // reverse view: a door and windows behind), flags (2 colours), screen (words on the wall screen), papers (true)
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || '#DCDDE2', floor: o.floor || '#BFC2CB', page: o.page, seed: 1400, wallPat: 'panels' });
      if (o.end === 'foot') { PROPS.window(c, 200, 230, 300, 260, { t: LT(t, o), view: 'sky', seed: 1401 }); PROPS.door(c, 860, 330, 200, 410, { col: PT.steelDk, glass: false, seed: 1402 }); PROPS.window(c, 1420, 230, 300, 260, { t: LT(t, o), view: 'sky', seed: 1403 }); }
      else { const fc = o.flags || [PB.teal, PB.coral]; PROPS.flag(c, 700, 740, 420, { t: LT(t, o), col: fc[0], seed: 1404 }); PROPS.flag(c, 1220, 740, 420, { t: LT(t, o), col: fc[1], seed: 1405, f: -1 });
        PROPS.seal(c, 960, 300, 80, { seed: 1406 }); PROPS.screen(c, 180, 250, 340, 200, { text: o.screen, size: 44, seed: 1407 }); PROPS.clock(c, 1600, 300, 44, { t: LT(t, o), seed: 1408 }); } },
    mid(c, t, o = {}) { const top = 640, bot = 930;   // chairs along both sides, then the table top in perspective
      for (const [i, k] of [[0, 0.08], [1, 0.42], [2, 0.76]]) { const y = lerp(top, bot - 40, k), sx = lerp(0.55, 1, k), half = lerp(150, 440, k); for (const sgn of [-1, 1]) PROPS.chair(c, 960 + sgn * (half + 70 * sx), y + 20, { s: sx * 0.75, seed: 1410 + i * 2 + (sgn > 0), col: '#6E6A72' }); }
      mshape(c, q => { q.moveTo(810, top); q.lineTo(1110, top); q.lineTo(1400, bot - 40); q.lineTo(520, bot - 40); q.closePath(); }, PT.woodDk, { seed: 1420 });
      mshape(c, q => { q.moveTo(520, bot - 40); q.lineTo(1400, bot - 40); q.lineTo(1400, bot - 10); q.lineTo(520, bot - 10); q.closePath(); }, PT.wood, { seed: 1421 });
      if (o.papers !== false) { PROPS.papers(c, 900, 760, { n: 2, seed: 1422 }); PROPS.papers(c, 1060, 820, { n: 3, seed: 1423 }); } },
    front(c, t, o = {}) {},
    spots: { head: [960, 700, 330, 'far'], footL: [290, 915, 450, 'near'], footR: [1630, 915, 450, 'near'] } },

  corridor: { bed: 'office-ambience', sounds: [],
    // a grey corridor in one-point perspective: a wall of screens on the left, doors on the right. o.labels { index: words } on screens (0-7),
    // o.off [indexes] dark screens, o.end (words on the far door)
    back(c, t, o = {}) { paperB(c, o.page ?? 8); spiral(c); const { x0, x1, top, fl } = ROOM, vx = 960, ex0 = 760, ex1 = 1160, et = 330, eb = 640;
      mshape(c, q => q.rect(x0, top, x1 - x0, fl - top), '#D4D6DC', { seed: 1500, dx: 9 });                                   // ceiling + walls
      mshape(c, q => { q.moveTo(x0, fl); q.lineTo(ex0, eb); q.lineTo(ex1, eb); q.lineTo(x1, fl); q.closePath(); }, '#BFC2CB', { seed: 1501 });   // floor
      mshape(c, q => { q.moveTo(x0, top); q.lineTo(ex0, et); q.lineTo(ex1, et); q.lineTo(x1, top); q.closePath(); }, '#E7E8EC', { seed: 1502 });  // ceiling
      mshape(c, q => q.rect(ex0, et, ex1 - ex0, eb - et), '#C9CBD4', { seed: 1503 }); PROPS.door(c, 900, 420, 120, 220, { col: PT.steelDk, glass: false, sign: o.end, signSize: 22, seed: 1504 });
      for (let i = 0; i < 4; i++) { const lx = lerp(x0 + 140, ex0 - 40, i / 4), ly = lerp(top + 10, et, (lx - x0) / (ex0 - x0)); c.save(); c.fillStyle = '#FFFFFF'; c.globalAlpha = i === 2 && o.life !== false && rng(Math.floor(ptw(t) * 15) * 13 + 5)() < 0.18 ? 0.15 : 0.7; c.fillRect(lx, ly + 6, 60 * (1 - i * 0.18), 10); c.fillRect(W - lx - 60 * (1 - i * 0.18), ly + 6, 60 * (1 - i * 0.18), 10); c.restore(); }
      // the screen wall on the left: 4 columns x 2 rows, shrinking toward the end wall
      const yAt = (x, ya, yb) => lerp(ya, yb, (x - x0) / (ex0 - x0)); let k = 0;
      for (let j = 0; j < 4; j++) { const xa = lerp(x0 + 40, ex0 - 30, j / 4), xb = lerp(x0 + 40, ex0 - 30, (j + 0.82) / 4);
        for (let r = 0; r < 2; r++, k++) { ya0 = yAt(xa, top + 110 + r * 220, et + 40 + r * 70), yb0 = yAt(xb, top + 110 + r * 220, et + 40 + r * 70), h0 = yAt(xa, 190, 60), h1 = yAt(xb, 190, 60);
          const off = (o.off || []).includes(k), lab = (o.labels || {})[k];
          mshape(c, q => { q.moveTo(xa, ya0); q.lineTo(xb, yb0); q.lineTo(xb, yb0 + h1); q.lineTo(xa, ya0 + h0); q.closePath(); }, off ? '#3A3A46' : [PB.teal, PT.sky, PB.lavender, PB.mint][k % 4], { seed: 1510 + k, dx: 3, dy: 2 });
          if (lab && !off) mtext(c, lab, (xa + xb) / 2, (ya0 + yb0) / 2 + h0 * 0.55, h0 * 0.28, null, { seed: 1530 + k }); } }
      for (let j = 0; j < 3; j++) { const xa = lerp(x1 - 60, ex1 + 40, j / 3 + 0.08), xb = lerp(x1 - 60, ex1 + 40, j / 3 + 0.24), ta = lerp(fl, eb, (x1 - xa) / (x1 - ex1)), tb = lerp(fl, eb, (x1 - xb) / (x1 - ex1));
        const ha = (ta - top) * 0.62, hb = (tb - top) * 0.62 * 0.9; mshape(c, q => { q.moveTo(xa, ta); q.lineTo(xa, ta - ha); q.lineTo(xb, tb - hb); q.lineTo(xb, tb); q.closePath(); }, PT.steelDk, { seed: 1540 + j }); } },
    front(c, t, o = {}) {},
    spots: { near: [560, 915, 450, 'near'], mid: [800, 815, 380, 'near'], far: [1060, 690, 270, 'near'], right: [1300, 912, 440, 'near'] } },

  exchange: { bed: 'crowd-talking', sounds: [],
    // a glossy crypto exchange floor with a wall of coin-chart screens. o.state 'bright' (default) | 'dark' (closed, screens off, lights off);
    // o.red 0..1 (share of screens turned red, in order); o.taped (true: the door taped shut; o.sign on it, default 'BANKRUPT'); o.table (false: no table)
    back(c, t, o = {}) { const dark = o.state === 'dark'; roomShell(c, { wall: o.wall || '#E6E0F7', floor: o.floor || '#F7F4FB', page: o.page, seed: 1600, night: dark ? 0.9 : 0 });
      const n = 10, red = Math.round(clamp(o.red || 0) * n);
      for (let k = 0; k < n; k++) { const col = k % 5, row = Math.floor(k / 5); PROPS.coinScreen(c, 150 + col * 250, 200 + row * 190, 220, 160, { t: LT(t, o), seed: 1610 + k * 4, state: dark ? 'off' : k < red ? 'down' : 'up', sym: ['B', 'E', 'S', 'D', 'X'][col] }); }
      PROPS.door(c, 1460 + 120, 330, 190, 410, { col: '#5E5E6E', glass: !o.taped, seed: 1605 }); if (o.taped) PROPS.tape(c, 1580, 340, 190, 390, { sign: o.sign || 'BANKRUPT', seed: 1606 });
      c.save(); c.globalAlpha = dark ? 0.08 : 0.22; c.fillStyle = '#FFFFFF'; for (const [rx, rw] of [[300, 220], [820, 300], [1300, 180]]) { c.beginPath(); c.moveTo(rx, 760); c.lineTo(rx + rw, 760); c.lineTo(rx + rw * 1.3, 920); c.lineTo(rx + rw * 0.2, 920); c.closePath(); c.fill(); } c.restore(); },   // floor gloss
    mid(c, t, o = {}) { if (o.table === false) return; mshape(c, q => q.ellipse(960, 760, 260, 34, 0, 0, 7), '#FFFFFF', { seed: 1650 });
      mshape(c, q => { q.moveTo(940, 790); q.lineTo(940, 900); q.moveTo(880, 912); q.lineTo(1040, 912); }, null, { seed: 1651, lw: 7 }); },
    front(c, t, o = {}) { if (o.chair) PROPS.chair(c, o.chair, 935, { seed: 1660, col: PB.lavender }); },
    spots: { tableL: [830, 860, 410, 'far'], tableR: [1090, 860, 410, 'far'], left: [330, 912, 440, 'near'], right: [1420, 912, 440, 'near'] } },

  tower: { bed: 'road-traffic', sounds: [],
    // a generic curved stock-market tower on a city square (no real logos). o.time 'night' (default) | 'morning' | 'grey'; o.board (price on the wrap
    // screen), o.flipAt, o.ticker (scrolling words), o.sticker (words slapped on the glass; o.stickerPop extra scale for the slap), o.peel 0..1 (the sticker's corner curls off)
    back(c, t, o = {}) { const tm = o.time || 'night', sky = tm === 'night' ? PT.night : tm === 'morning' ? '#FBE0C8' : '#C9CED6';
      skyShell(c, { ...o, seed: 1700 }, sky); const lit = tm !== 'grey';
      if (tm === 'morning') mshape(c, q => q.arc(1620, 260, 52, 0, 7), PB.marigold, { seed: 1701, dx: 3, dy: 2 });
      if (tm === 'night') { c.save(); c.fillStyle = '#FFFFFF'; const r = rng(1702); for (let i = 0; i < 30; i++) c.fillRect(100 + r() * 1700, 165 + r() * 120, 3, 3); c.restore(); }
      c.save(); c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, 590); c.clip();
      for (const [bx, bw, bt, col] of [[90, 240, 300, '#8A86A8'], [320, 260, 230, '#9AA6B8'], [1340, 250, 260, '#9AA6B8'], [1580, 270, 320, '#8A86A8']]) {
        mshape(c, q => q.rect(bx, bt, bw, 760 - bt), tm === 'night' ? hexMix(col, PT.night, 0.35) : col, { seed: 1710 + bx });
        const r = rng(bx); c.save(); for (let wy = bt + 24; wy < 700; wy += 44) for (let wx = bx + 18; wx < bx + bw - 30; wx += 40) { c.fillStyle = tm === 'night' && r() < 0.6 ? PB.marigold : 'rgba(255,255,255,0.45)'; c.fillRect(wx, wy, 22, 26); } c.restore();
        mshape(c, q => q.rect(bx + 30, bt + 140, bw - 60, 90), [PB.coral, PB.teal, PB.marigold, PB.lavender][(bx >> 4) % 4], { seed: 1720 + bx, dx: 3, dy: 2 }); }   // blank billboards
      // the tower: a curved facade (glass lines bunch toward the edges) with a wrap-around screen band
      mshape(c, q => { q.moveTo(620, 160); q.lineTo(1300, 160); q.lineTo(1300, 740); q.lineTo(620, 740); q.closePath(); }, tm === 'night' ? '#5C6A8C' : '#AFC3D1', { seed: 1730 });
      hair(c, q => { for (let i = 1; i < 14; i++) { const x = 960 - Math.cos(i / 14 * Math.PI) * 340; q.moveTo(x, 170); q.lineTo(x, 730); } }, 1731, { ink: 'rgba(255,255,255,0.6)', lw: 2 });
      c.restore();
      const band = q => { q.moveTo(612, 270); q.quadraticCurveTo(960, 310, 1308, 270); q.lineTo(1308, 450); q.quadraticCurveTo(960, 490, 612, 450); q.closePath(); };
      mshape(c, band, '#2E2E36', { seed: 1732 });
      if (lit) { c.save(); c.beginPath(); band(c); c.clip(); c.globalAlpha = 0.35; c.fillStyle = PB.teal; c.fillRect(612, 270, 696, 220); c.restore(); }
      PROPS.flipBoard(c, 700, 300, 520, 110, o.board || '$ ???', t, { flipAt: o.flipAt, cells: 8, seed: 1733, col: lit ? PB.marigold : '#E9D9A8' });
      PROPS.ticker(c, 640, 424, 640, 36, o.ticker || 'MARKETS OPEN · MARKETS OPEN', t, { seed: 1734, col: lit ? PB.mint : PT.steel });
      if (o.sticker) at(c, 1150, 640, 1 + (o.stickerPop || 0), q => { q.rotate(-0.12); const p = clamp(o.peel || 0); mshape(q, pp => { pp.moveTo(-90, -40); pp.lineTo(90, -40); pp.lineTo(90, 40 - 50 * p); pp.lineTo(90 - 50 * p, 40); pp.lineTo(-90, 40); pp.closePath(); }, PB.coral, { seed: 1735 });
        if (p > 0) mshape(q, pp => { pp.moveTo(90, 40 - 50 * p); pp.lineTo(90 - 50 * p, 40); pp.lineTo(90 - 40 * p, 40 - 40 * p); pp.closePath(); }, '#F8C9C1', { seed: 1736, dx: 0, dy: 0, lw: 2 });
        mtext(q, o.sticker, 0, 16, 48, '#FFFFFF', { seed: 1737, passes: 1 }); });
      mshape(c, q => q.rect(ROOM.x0, 700, ROOM.x1 - ROOM.x0, 60), PT.road, { seed: 1740 });
      if (o.life !== false) panelClip(c, () => { const ph = ((t + 1.3) % 6.5) / 6.5; PROPS.car(c, lerp(ROOM.x0 - 300, ROOM.x1 + 300, ph), 758, { s: 0.45, col: PB.marigold, seed: 1742 }); });
      pavement(c, 760, 1741); },
    front(c, t, o = {}) {},
    spots: { left: [380, 912, 440, 'near'], mid: [760, 905, 430, 'near'], right: [1480, 912, 440, 'near'], far: [1700, 890, 410, 'near'] } },

  serverhall: { bed: 'office-ambience', sounds: [],
    // a big server hall. o.racks 0..1 (how full the hall is), o.door 0..1 (loading door open), o.truck 0..1 (a truck backing up in the doorway),
    // o.sign (on the loading door), o.hallSign (taped on the hall door), o.cage (true: a locked cage round one rack; o.cageLabel), o.pen (true: a glass
    // test room; o.penSign), o.cables (true: cables snaking across the floor)
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || '#D5DCE6', floor: o.floor || '#C9CED6', page: o.page, seed: 1800, floorPat: 'tiles' });
      hair(c, q => { for (let x = 140; x < 1840; x += 200) { q.moveTo(x, ROOM.top + 4); q.lineTo(x + 40, ROOM.top + 60); } q.moveTo(ROOM.x0, ROOM.top + 60); q.lineTo(ROOM.x1, ROOM.top + 60); }, 1801, { lw: 3 });   // roof trusses
      for (const lx of [400, 800, 1200]) { mshape(c, q => q.rect(lx - 70, ROOM.top + 60, 140, 18), '#FFFFFF', { seed: 1802 + lx, dx: 0, dy: 0, lw: 2 }); }
      const slots = 10, full = Math.round(clamp(o.racks ?? 1) * slots);
      for (let i = 0; i < slots; i++) { const rx = 110 + i * 136; if (i < full) PROPS.serverRack(c, rx, 330, 116, 410, t, { seed: 1810 + i * 3 }); else { c.save(); c.setLineDash([12, 10]); hair(c, q => q.rect(rx, 700, 116, 34), 1840 + i, { lw: 2 }); c.restore(); } }
      PROPS.rollerDoor(c, 1520 + 40, 370, 260, 370, { open: o.door || 0, sign: o.sign, seed: 1850, out: (q, x, y, w, h) => { if (o.truck) PROPS.truckBack(q, x + w / 2, y + h, { s: lerp(0.35, 0.85, clamp(o.truck)), seed: 1851 }); } });
      if (o.hallSign) { mshape(c, q => q.rect(1600, 200, 200, 60), '#FFFFFF', { seed: 1852, dx: 3, dy: 2 }); mtext(c, o.hallSign, 1700, 242, 26, null, { seed: 1853 }); } },
    mid(c, t, o = {}) { if (o.cables) mshape(c, q => { q.moveTo(300, 760); q.bezierCurveTo(600, 820, 700, 740, 1000, 800); q.bezierCurveTo(1200, 840, 1400, 770, 1560, 790); }, null, { seed: 1860, lw: 7, ink: PT.slate });
      if (o.pen) PROPS.glassPen(c, 260, 820, 420, 900, t, { sign: o.penSign, seed: 1870 });
      if (o.pen) PROPS.serverRack(c, 470, 520, 130, 370, t, { seed: 1871 });
      if (o.cage) PROPS.cage(c, 1060, 1360, 440, 900, t, { label: o.cageLabel, seed: 1880 }); },
    front(c, t, o = {}) {},
    spots: { left: [170, 912, 440, 'near'], mid: [960, 912, 440, 'near'], right: [1470, 912, 440, 'near'], door: [1690, 900, 430, 'near'], penIn: [690, 870, 400, 'far'] } },

  studio: { bed: null, sounds: [],
    // a recording studio: foam panels, gold records, a vocal booth window, speakers and a mixing desk. o.records (number of gold records, 3), o.laptop (false: none) / o.laptopDraw
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || '#E3DAF2', floor: o.floor || '#D9C4A8', page: o.page, seed: 1900, floorPat: 'boards' });
      PROPS.window(c, 150, 240, 420, 290, { t: LT(t, o), view: 'sky', seed: 1901 }); PROPS.mic(c, 360, 520, { h: 150, seed: 1902 });
      PROPS.foam(c, 640, 210, 250, 320, { seed: 1903 }); PROPS.foam(c, 1560, 210, 240, 320, { seed: 1904, col: PB.teal });
      for (let i = 0; i < (o.records ?? 3); i++) PROPS.goldRecord(c, 960 + i * 190, 230, { seed: 1905 + i * 3, s: 0.8 });
      PROPS.speaker(c, 760, 740, { seed: 1915, s: 0.9 }); PROPS.speaker(c, 1440, 740, { seed: 1916, s: 0.9 }); },
    mid(c, t, o = {}) { PROPS.console(c, 640, 1460, 690, 930, { t: LT(t, o), seed: 1920 }); if (o.laptop !== false) PROPS.laptop(c, 1300, 688, { w: 160, seed: 1921, draw: o.laptopDraw }); },
    front(c, t, o = {}) {},
    spots: { desk: [1000, 870, 420, 'far'], left: [380, 915, 440, 'near'], right: [1640, 915, 440, 'near'] } },

  forum: { bed: null, sounds: ['pop-bubble'],
    // a giant wall of message-board posts, upvote counts ticking. o.rate (votes a second), o.title (a band over the wall)
    back(c, t, o = {}) { roomShell(c, { wall: o.wall || '#F2EEE6', floor: o.floor || PT.lav, page: o.page, seed: 2000 });
      if (o.title) { mshape(c, q => q.rect(560, 166, 800, 54), PB.coral, { seed: 2001, dx: 3, dy: 2 }); mtext(c, o.title, 960, 206, 38, '#FFFFFF', { seed: 2002, passes: 1 }); }
      for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) PROPS.post(c, 110 + k * 285 + (r % 2) * 30, 236 + r * 166, 250, 146, t, { seed: 2010 + r * 6 + k, rate: o.life === false ? 0 : o.rate });
      if (o.life !== false) { const j = Math.floor(ptw(t) / 2.2), ph = (ptw(t) / 2.2) % 1, r = j % 3, k = (j * 7) % 6; if (ph < 0.45) mshape(c, q => rrect(q, 104 + k * 285 + (r % 2) * 30, 230 + r * 166, 262, 158, 14), null, { seed: 2030 + j, lw: 5, ink: PB.coral }); } },
    front(c, t, o = {}) {},
    spots: { left: [400, 915, 440, 'near'], mid: [960, 912, 440, 'near'], right: [1500, 912, 440, 'near'] } },

  officefront: { bed: 'road-traffic', sounds: ['crowd-talking'],
    // a city street outside a modern office building: a glass front with a closed door, planters, a wide pavement with room for a crowd.
    // o.name (words over the door, default none), o.door (words on the door), o.night. Marks crowd1-6 for protesters (PROPS.placard for their signs)
    back(c, t, o = {}) { skyShell(c, { ...o, seed: 2100 }, o.night ? PT.night : PT.sky);
      c.save(); c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, 610); c.clip();
      mshape(c, q => q.rect(260, 170, 1400, 600), '#B9CBD6', { seed: 2101 }); hair(c, q => { for (let x = 340; x < 1660; x += 80) { q.moveTo(x, 172); q.lineTo(x, 760); } for (let y = 250; y < 560; y += 70) { q.moveTo(262, y); q.lineTo(1658, y); } }, 2102, { ink: 'rgba(255,255,255,0.7)', lw: 2 });
      if (o.night) { c.fillStyle = PB.marigold; const r = rng(2103); for (let y = 255; y < 550; y += 70) for (let x = 345; x < 1650; x += 80) if (r() < 0.35) c.fillRect(x + 4, y + 5, 70, 60); }
      c.restore();
      mshape(c, q => q.rect(640, 560, 640, 40), PT.slate, { seed: 2104 }); if (o.name) mtext(c, o.name, 960, 592, 32, '#FFFFFF', { seed: 2105, passes: 1 });
      mshape(c, q => q.rect(780, 600, 360, 160), PT.glass, { seed: 2106 }); mshape(c, q => { q.moveTo(960, 600); q.lineTo(960, 760); }, null, { seed: 2107, lw: 4 });
      for (const hx of [944, 976]) mshape(c, q => q.rect(hx - 3, 660, 6, 50), PT.steelDk, { seed: 2108 + hx, dx: 0, dy: 0, lw: 1.6 });
      if (o.door) { mshape(c, q => q.rect(880, 630, 160, 44), '#FFFFFF', { seed: 2110, dx: 2, dy: 1 }); mtext(c, o.door, 960, 661, 24, null, { seed: 2111 }); }
      for (const px of [560, 1360]) { mshape(c, q => q.rect(px - 60, 690, 120, 70), PT.slate, { seed: 2112 + px }); mshape(c, q => { q.arc(px - 28, 680, 30, 0, 7); q.arc(px + 24, 676, 34, 0, 7); q.arc(px, 650, 34, 0, 7); }, PB.mint, { seed: 2113 + px }); }
      pavement(c, 760, 2120); },
    front(c, t, o = {}) {},
    spots: { door: [960, 880, 430, 'near'], crowd1: [230, 915, 430, 'near'], crowd2: [420, 900, 420, 'near'], crowd3: [620, 915, 440, 'near'], crowd4: [1300, 915, 440, 'near'], crowd5: [1500, 900, 420, 'near'], crowd6: [1690, 915, 430, 'near'] } },
});


// ---------- life (owner, 26 Nov: "make sure there is life in scenes that require life") ----------
// Busy places keep moving on their own: background extras (unnamed people built like the host, never speaking, smaller and
// further back than the story's marks), plus place motion (clocks tick, flags wave, heads bob, screens tick, clouds drift).
// o.life === false stills a place the story has emptied; o.extras === false keeps the place motion but no extras.
// Extras walk in and out past the panel edge (nobody pops in mid-frame) and are drawn behind every story person.
Object.assign(CAST, { ex1: { skin: '#E8B896', hair: '#3B2A20', top: '#F26B5B', legs: '#4A4A57' }, ex2: { skin: '#7A4A30', hair: '#1E1717', top: '#F7B32B', legs: '#3E3A52' },
  ex3: { skin: '#F5D0B5', hair: '#C98A3A', top: '#9B8BC4', legs: '#F5D0B5', shoes: '#4A4A57' }, ex4: { skin: '#C68A5E', hair: '#2B1E1A', top: '#5E7A9A', tie: '#F7B32B' },
  ex5: { skin: '#A0674A', top: '#8FD1B0', legs: '#4A4A57', hat: '#F26B5B' }, ex6: { skin: '#F2C7A5', hair: '#8A8A8A', top: '#6E6A72', tie: '#F26B5B' } });
Object.assign(CASTDEF, { ex1: { outfit: 'tee', hair: 'short' }, ex2: { outfit: 'hoodie', hair: 'curly' }, ex3: { outfit: 'dress', hair: 'long', build: 'petite' },
  ex4: { outfit: 'suit', hair: 'short', build: 'wide' }, ex5: { outfit: 'tee', hair: 'cap' }, ex6: { outfit: 'suit', hair: 'bun' } });
const lifeOn = o => o.life !== false && o.extras !== false;
// an extra's height from its floor line, on the same scale as the story marks (y 912 -> H 440, y 860 -> H 410), so nobody reads as a child
const exH = y => Math.round(440 - (912 - y) * 0.58);
// a background extra walking x0 -> x1 at y, every `per` s (off: phase), 2 strides a second; w.carry(c, x, y, f) draws what it carries
function extraWalk(c, t, k, w) { const tc = twos(t), H = w.H || exH(w.y), dur = w.dur || Math.abs(w.x1 - w.x0) / (H * 0.9), ph = ((tc + (w.off || 0)) % w.per + w.per) % w.per;
  if (ph >= dur) return; const wk = walkAt(ph, { x0: w.x0, x1: w.x1, t0: 0, t1: dur, H, stride: H * 0.45 }), f = w.x1 > w.x0 ? 1 : -1, y = (w.y1 == null ? w.y : lerp(w.y, w.y1, ph / dur));
  const HH = w.H1 == null ? H : lerp(H, w.H1, ph / dur);
  castFig(c, k, { x: wk.x, y: y + wk.bob, H: HH, f, expr: w.expr || 'smirk', pose: w.pose || 'hang', look: 0.5, walk: wk.ph, rot: wk.rot, shadow: [HH * 0.16, HH * 0.024] }, w.seed || 80, tc);
  if (w.carry) w.carry(c, wk.x, y + wk.bob, f, HH); }
// a background extra standing at x, y and acting through a looping list of [time, expr, pose] keys (cycle `cyc` s)
function extraIdle(c, t, k, o) { o = { ...o, H: o.H || exH(o.y) }; const tc = twos(t), lt = ((tc + (o.off || 0)) % o.cyc + o.cyc) % o.cyc, a = act(o.keys, lt), typing = a.pose2 === 'type' && a.pb >= 1;
  const tap = s => typing ? 0.012 * Math.max(0, Math.sin(tc * 23 + s)) : 0;
  castFig(c, k, { x: o.x, y: o.y, H: o.H, f: o.f || 1, ...a, look: o.look ?? 0.4, tapL: tap(0), tapR: tap(1.7), shadow: [o.H * 0.16, o.H * 0.024] }, o.seed || 90, tc); }
const panelClip = (c, fn) => { c.save(); c.beginPath(); c.rect(ROOM.x0, 0, ROOM.x1 - ROOM.x0, H); c.clip(); fn(); c.restore(); };
const carryBox = (c, x, y, f, HH) => mshape(c, q => q.rect(x - HH * 0.14, y - HH * 0.6, HH * 0.28, HH * 0.2), PT.box, { seed: 1961, dx: 2, dy: 1, lw: 2.4 });
const carryCart = (c, x, y, f, HH) => { const cx = x + f * HH * 0.42; mshape(c, q => q.rect(cx - HH * 0.22, y - HH * 0.42, HH * 0.44, HH * 0.32), PT.slate, { seed: 1962, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(x + f * HH * 0.12, y - HH * 0.48); q.lineTo(cx - f * HH * 0.22, y - HH * 0.38); }, null, { seed: 1963, lw: 3 });
  for (const wx of [-0.16, 0.16]) mshape(c, q => q.arc(cx + wx * HH, y - HH * 0.05, HH * 0.04, 0, 7), PB.ink, { seed: 1964, dx: 0, dy: 0, lw: 1.4 }); };
// the trading floor's traders (drawn by trading.back behind its far desk row)
const TRADER_KEYS = [[0, 'excited', 'cheer'], [1.2, 'thinking', 'type'], [3.0, 'smirk', 'whisper'], [4.6, 'shocked', 'pointup'], [6.0, 'thinking', 'type'], [7.0, 'excited', 'cheer']];
const TRADERS = [[450, 'ex1', 0], [750, 'ex4', 2.3], [1200, 'ex3', 4.1], [1500, 'ex2', 5.6]];   // [x, extra, cycle offset], standing at y 742 between the far screens
// o.traders: which of the 4 to show (indices, default all). Their heads sit at a standing person's head height, so leave out the ones behind
// a used mark: trader1 (330) clashes with 0, door (1610) with 3, mid/right with 2/3 (contactCheck, 26 Nov)
const tradersOf = o => TRADERS.filter((_, i) => !o.traders || o.traders.includes(i));
function tradersLife(c, t, o) { if (!lifeOn(o) || o.tone === 'off') return; TRADERS.forEach(([x, k, off], i) => (!o.traders || o.traders.includes(i)) &&
  extraIdle(c, t, k, { x, y: 742, f: i % 2 ? -1 : 1, keys: TRADER_KEYS, cyc: 7, off, seed: 91 + i })); }
const GUARD_X = o => o.guard === true ? 1335 : o.guard;   // the bank's guard is off unless asked: o.guard true (by the vault, x 1335) or an x
// where extras stand still in each place for these options (for frameCuts: walkers pass through frame, standers must not be cut)
function standsOf(place, o = {}) { if (!lifeOn(o)) return [];
  if (place === 'trading') return o.tone === 'off' ? [] : tradersOf(o).map(([x]) => [x, 742, exH(742)]);
  if (place === 'courtroom') return [[1400, 770, exH(770)], [1745, 765, exH(765)]];
  if (place === 'bank' && o.guard) return [[GUARD_X(o), 790, exH(790)]];
  return []; }
// each place's life behind the story people (LIFE) and over the mid layer (LIFE_MID); places that hide extras behind their own
// furniture call their life from inside back (trading, street, tower)
const LIFE = {
  office(c, t, o) { if (o.screens === false || !lifeOn(o)) return; extraWalk(c, t, 'ex3', { x0: -150, x1: 2070, y: 775, per: 14, off: 3, seed: 81, pose: 'carry', carry: carryBox }); },
  bank(c, t, o) { if (!lifeOn(o)) return; if (o.guard) extraIdle(c, t, 'ex4', { x: GUARD_X(o), y: 790, f: -1, keys: [[0, 'smirk', 'crossed'], [3, 'thinking', 'chin'], [5, 'smirk', 'hang'], [8, 'smirk', 'crossed']], cyc: 8, seed: 92 });
    extraWalk(c, t, 'ex3', { x0: 2070, x1: -150, y: 800, per: 15, off: 6, seed: 82 }); },
  lab(c, t, o) { if (!lifeOn(o)) return; extraWalk(c, t, 'ex2', { x0: -150, x1: 2070, y: 775, per: 13, off: 1, seed: 83, pose: 'carry', carry: (q, x, y, f, HH) => mshape(q, p => p.rect(x + f * HH * 0.17, y - HH * 0.62, HH * 0.1, HH * 0.14), '#FFFFFF', { seed: 1965, dx: 1, dy: 1, lw: 2 }) }); },
  courtroom(c, t, o) { if (!lifeOn(o)) return; extraIdle(c, t, 'ex6', { x: 1400, y: 770, f: -1, keys: [[0, 'thinking', 'chin'], [4, 'smirk', 'hang'], [6.5, 'thinking', 'chin']], cyc: 9, seed: 93 });
    extraIdle(c, t, 'ex4', { x: 1745, y: 765, f: -1, keys: [[0, 'deadpan', 'crossed'], [4.5, 'smirk', 'hang'], [7, 'deadpan', 'crossed']], cyc: 10, seed: 94 }); },
  newsroom(c, t, o) { if (!lifeOn(o)) return; extraWalk(c, t, 'ex5', { x0: -150, x1: 2070, y: 790, per: 15, off: 8, seed: 84 }); },
  corridor(c, t, o) { if (!lifeOn(o)) return; c.save(); c.beginPath(); c.rect(760, 0, 400, 660); c.clip();   // someone crosses the far end, out of one side passage into the other
    extraWalk(c, t, 'ex4', { x0: 700, x1: 1220, y: 642, H: 190, per: 9, off: 2, seed: 85 }); c.restore(); },
  exchange(c, t, o) { if (!lifeOn(o) || o.state === 'dark') return; extraWalk(c, t, 'ex3', { x0: -150, x1: 2070, y: 785, per: 11, seed: 86 }); extraWalk(c, t, 'ex5', { x0: 2070, x1: -150, y: 795, per: 13, off: 5, seed: 87 }); },
  serverhall(c, t, o) { if (!lifeOn(o)) return; extraWalk(c, t, 'ex2', { x0: -250, x1: 2100, y: 772, per: 16, off: 4, seed: 88, pose: 'carry', carry: carryCart }); },
  officefront(c, t, o) { if (!lifeOn(o)) return; extraWalk(c, t, 'ex4', { x0: -150, x1: 2070, y: 795, per: 11, seed: 89 }); extraWalk(c, t, 'ex3', { x0: 2070, x1: -150, y: 805, per: 14, off: 6, seed: 79 }); },
  tower(c, t, o) { if (!lifeOn(o)) return; extraWalk(c, t, 'ex1', { x0: -150, x1: 2070, y: 800, per: 10, seed: 78 }); extraWalk(c, t, 'ex6', { x0: 2070, x1: -150, y: 808, per: 13, off: 7, seed: 77 }); },
};
const LIFE_MID = {
  office(c, t, o) { if (o.life === false || o.screens === false || o.steam === false) return; const tt = ptw(t);   // steam off the mug on the desk (o.steam false: none, 27 Nov vid4 Part 2)
    c.save(); c.lineCap = 'round'; for (let k = 0; k < 3; k++) { const ph = (tt * 0.7 + k / 3) % 1, y0 = 668 - ph * 70, x = 1168 + k * 12;
      c.globalAlpha = Math.min(1, 3 * (1 - ph)); c.beginPath(); c.moveTo(x, y0); c.bezierCurveTo(x + 14 * Math.sin(tt * 3 + k), y0 - 14, x - 14 * Math.sin(tt * 3 + k), y0 - 28, x, y0 - 42);
      c.strokeStyle = 'rgba(42,37,48,0.3)'; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 5; c.stroke(); } c.restore(); },
  lab(c, t, o) { if (o.life === false || o.bench === false || o.bench === 'desks') return; const tt = ptw(t);   // bubbles rising in the flasks
    for (const [fx, top, bot, col] of [[1172, 610, 668, PB.lavender], [1236, 600, 650, PB.mint]]) for (let k = 0; k < 3; k++) { const ph = (tt * 0.9 + k / 3) % 1, by = lerp(bot, top, ph);
      c.save(); c.strokeStyle = hexMix(col, '#000000', 0.3); c.lineWidth = 2; c.beginPath(); c.arc(fx + Math.sin(k * 2.1 + ph * 6) * 6, by, 3 + k, 0, 7); c.stroke(); c.restore(); } },
};

// draw a place with people in it: back -> its life (extras) -> who.far -> mid -> its mid life -> who.near -> front. who.far / who.near are fns (c) => {...}
function drawPlace(c, name, t, o = {}, who = {}) { const P = PLACES[name]; if (!P) throw new Error('no place ' + name);
  // o.lifeOff (s): shifts the extras' walks, e.g. to keep a walker out from under the host
  P.back(c, t, o); if (LIFE[name]) panelClip(c, () => LIFE[name](c, t + (o.lifeOff || 0), o)); if (who.far) who.far(c); if (P.mid) P.mid(c, t, o); if (LIFE_MID[name]) LIFE_MID[name](c, t, o);
  if (who.near) who.near(c); if (P.front) P.front(c, t, o); }

// ---------- framings (rules-2d STAGING: >= 5 framings per act: wide, close-up, over-the-shoulder, low/high angle, insert) ----------
// frameOf(place, kind, arg) -> [zoom, focus x, focus y] for stage.js MOVE / drawShot. Kinds:
//   'wide'               the whole room
//   'full', mark         one person head to feet with room around (z ~1.6 at H 440)
//   'medium', mark       knees up (z ~2.2)
//   'close', mark        head and chest, the bust close-up (z capped at 2.8: past that the marker lines turn heavy)
//   'two', [markA, markB] both people, as tight as fits
//   'insert', key        a key prop, from INSERTS[place][key] = [centre x, centre y, frame width] (z capped at 3)
// Marks are PLACES[place].spots names, or an [x, y, H] of your own.
const INSERTS = {
  office: { board: [770, 345, 700], pledge: [1305, 440, 640], desk: [1190, 680, 620] },
  street: { shops: [960, 500, 1000], bench: [1000, 760, 760] },
  stage: { screen: [960, 430, 1000], podium: [1380, 760, 680] },
  bank: { vault: [1590, 430, 640], cash: [560, 650, 640], sign: [830, 240, 860] },
  lab: { board: [920, 380, 760], flasks: [1210, 650, 640], microscope: [1700, 640, 640] },
  courtroom: { gavel: [1110, 540, 640], seal: [960, 270, 640], bench: [960, 640, 900] },
  newsroom: { screen: [700, 400, 1000], onair: [1495, 220, 640], wall: [1450, 330, 760] },
  boardroom: { lock: [1700, 540, 640], chart: [760, 335, 640], chairs: [960, 640, 960] },
  trading: { board: [960, 380, 800], tv: [300, 325, 640], door: [1745, 555, 640], mailbox: [1530, 600, 640] },
  govroom: { seal: [960, 430, 900], papers: [980, 790, 640] },
  corridor: { end: [960, 530, 640], screens: [480, 470, 920] },
  exchange: { screens: [660, 380, 860], door: [1675, 535, 640] },
  tower: { board: [960, 355, 760], ticker: [960, 442, 700], sticker: [1040, 600, 640] },
  serverhall: { racks: [700, 520, 860], door: [1690, 555, 640], cage: [1210, 670, 700], pen: [470, 660, 640] },
  studio: { console: [1100, 700, 960], records: [1150, 290, 760], laptop: [1300, 640, 640] },
  forum: { posts: [960, 385, 800] },
  officefront: { door: [960, 640, 860] },
};
function frameOf(place, kind = 'wide', arg) { const P = PLACES[place], m = k => Array.isArray(k) ? k : P.spots[k];
  if (kind === 'wide') return [1, 960, 540];
  if (kind === 'insert') { const [x, y, w] = INSERTS[place][arg]; return [Math.min(3, W / w), x, y]; }
  if (kind === 'two') { const [a, b] = arg.map(m), h = Math.max(a[2], b[2]), z = clamp(Math.min(W / (Math.abs(a[0] - b[0]) + h * 0.9), H / (h * 1.3)), 1, 2.2);
    return [z, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - h * 0.52]; }
  const [x, y, h] = m(arg);
  if (kind === 'full') return [clamp(H / (h * 1.5), 1, 2.2), x, y - h * 0.5];
  if (kind === 'medium') { const z = clamp(H / (h * 1.15), 1, 2.4); return [z, x, y - h + 0.4 * H / z]; }      // head 10% below the top
  if (kind === 'close') { const z = clamp(H / (h * 0.62), 1, 2.8); return [z, x, y - h + 0.4 * H / z]; }
  throw new Error('frameOf: no kind ' + kind); }

// people the frame cuts badly: [[x, y, H], ...] (feet x, y, height). A person may be wholly out of frame or wholly in, or cut
// below the chest (a bust); never cut down a side, never a head cut at the top or a face cut at the bottom. -> [{ i, why }]
function frameCuts([z, fx, fy], people) { const hw = W / 2 / z, hh = H / 2 / z, L = fx - hw, R = fx + hw, T = fy - hh, B = fy + hh, out = [];
  people.forEach(([x, y, h], i) => { const l = x - 0.24 * h, r = x + 0.24 * h, top = y - 1.03 * h, chin = y - 0.7 * h;
    if (r < L || l > R || top > B || y < T) return;                       // wholly out
    if (l < L || r > R) out.push({ i, why: 'cut at the ' + (l < L ? 'left' : 'right') + ' edge' });
    else if (top < T) out.push({ i, why: 'head cut at the top' });
    else if (B < chin) out.push({ i, why: 'face cut at the bottom' }); });
  return out; }
