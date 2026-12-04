// a3_code.js (prefix cd_): Act III middle. a3_authors (the authors sue), a3_seriesE ($61.5B), a3_code (Claude Code), a3_ruling (the fair-use ruling),
// a3_reddit (Reddit sues). Places: BG.office, BG.trading + tradeBoard, BG.court + courtBench, BG.forum. Props: kit terminal look, dial, priceTag,
// padlock, pressRelease, wallCal, stamp. Shared here: cd_mountain() = the grey pirated-book mountain (a3_authors grey_books, a3_ruling mountain/two_stacks).

// ---------- helpers ----------
// seconds since WORD said in this cut. If the word falls before the cut (cuts were retimed), the action plays 0.1 s into the cut so it is still seen.
function cd_s(c, word) { let wt = c.w(word, c.start); if (wt > c.start + c.dur) { const e = c.w(word, c.start - 3); wt = e < c.start + c.dur ? Math.max(e, c.start + 0.1) : c.start + 0.1; } return c.t - wt; }
function cd_tag(x, y, text, u, size = 30, bg) { X.save(); X.setTransform(SC, 0, 0, SC, 0, 0); tag(x, y, text, u, size, bg); X.restore(); }   // tag in screen units (ignores push)
// camera: plate point (px,py) lands on screen point (sx,sy), zoom z0 -> z1 over the cut
function cd_frame(px, py, sx, sy, z0, z1) { return { push: [z0, z1], focus: [640, 360], cam: c => { const z = lerp(z0, z1, ease(c.u)); return { x: (sx - 640) / z - (px - 640), y: (sy - 360) / z - (py - 360) }; } }; }
// a hardback held by an author (blank cover)
function cd_book(x, y, s = 1, rot = 0, col = '#a0584a') { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-28, -38, 56, 76, 4); fs(col, 3); rr(-28, -38, 10, 76, 3); fs(shadeCol(col), 2); line(-12, -30, 20, -30, 2, 'rgba(255,255,255,.35)'); X.restore(); }
// one grey photocopied book (the pirated copies)
function cd_copy(x, y, s = 1, rot = 0, k = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); const bw = 92, bh = 24;
  rr(-bw / 2, -bh / 2, bw, bh, 3); fs(['#9b9ea3', '#8d9096', '#a7a9ad'][k % 3], 2.5); rr(bw / 2 - 15, -bh / 2 + 3, 11, bh - 6, 2); fs('#e2e0da', 1.5);
  line(-bw / 2 + 8, 5, bw / 2 - 24, 5, 2, 'rgba(60,62,68,.35)'); txt(-8, -1, 'COPY', 12, '#5f6268'); X.restore(); }
// the grey mountain of pirated copies: rows of grey books in a heap, base centre (cx, by). grow 0..1 raises it row by row
function cd_mountain(cx, by, s = 1, grow = 1, t = 0, rows = 11) {
  for (let r = 0; r < rows; r++) { const n = Math.max(1, Math.round((rows - r) * 1.1)), show = clamp(grow * rows - r); if (show <= 0) break;
    for (let i = 0; i < n; i++) { const k = r * 17 + i * 3, x = cx + (i - (n - 1) / 2) * 84 * s + (rnd(k) - 0.5) * 18 * s, y = by - (r + 0.5) * 22 * s - (1 - ease(show)) * -26 * s;
      X.save(); X.globalAlpha = clamp(show * 2); cd_copy(x, y, s, (rnd(k + 5) - 0.5) * 0.16, k); X.restore(); } } }
// a coffee mug, base centre (x,y). Cold: no steam
function cd_mug(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.arc(15, -15, 8, -Math.PI / 2, Math.PI / 2); X.lineWidth = 3.5; X.strokeStyle = INK; X.stroke();
  rr(-15, -30, 30, 30, 5); fs('#f4f1ea', 2.5); rr(-15, -30, 30, 6, 3); fs('#4a3020', 2); X.restore(); }
function cd_gavel(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-4, -4, 46, 8, 3); fs('#7a4a2a', 2); rr(36, -16, 18, 32, 4); fs('#8a5530', 2.5); X.restore(); }

// ---------- the programmer's desk (a3_code): side view, the programmer at x 500 facing right, desk top y 505, laptop screen turned to us ----------
const CDK = { x: 500, s: 0.95, top: 505, mug: [872, 505] };
const cd_hip = (lean = 0) => { const s = CDK.s, hx = CDK.x - 24 * s, hy = 610 - 58 * s, nx = hx + Math.sin(lean) * 86 * s, ny = hy - Math.cos(lean) * 86 * s; return { hx, hy, nx, ny, hcx: nx, hcy: ny - 54 * s }; };
function cd_chair(rec = 0) { const { hx, hy } = cd_hip(0), s = CDK.s; line(hx, hy + 10, hx, 590, 7, '#2b2f3a'); line(hx - 40, 596, hx + 40, 596, 7, '#2b2f3a'); for (const k of [-40, 40]) { circ(hx + k, 602, 7); fs('#1d2027', 2); }
  X.save(); X.translate(hx - 40 * s, hy + 4); X.rotate(-0.08 - rec); rr(-10, -105 * s, 18, 108 * s, 7); fs('#30343e', 3); X.restore(); rr(hx - 44 * s, hy + 2, 80 * s, 13, 6); fs('#30343e', 3); }
// the laptop screen content box: 320x200 units mapped onto the turned screen
function cd_screen(draw) { X.save(); X.transform(210 / 320, -15 / 320, 0, 170 / 200, 622, 328); X.beginPath(); X.rect(0, 0, 320, 200); X.clip(); X.fillStyle = '#e9edf2'; X.fillRect(0, 0, 320, 200); if (draw) draw(); X.restore(); }
function cd_laptop(draw) { const T = CDK.top; poly([[612, 320], [840, 304], [840, 486], [612, 503]]); fs('#2b2f3a', 4); cd_screen(draw);
  poly([[580, T - 7], [790, T - 7], [800, T], [570, T]]); fs('#8d949e', 3); }
function cd_desk(draw, mug = 1) { const T = CDK.top; for (const x of [560, 1000]) { rr(x - 8, T + 10, 16, 610 - T - 10, 3); fs('#5a4a3a', 2.5); } rr(520, T, 520, 16, 4); fs('#d39d5e', 3);
  shadowAt(780, 612, 560, 0.25); cd_laptop(draw); if (mug) cd_mug(CDK.mug[0], T, 0.95); }
// what is on the laptop: 'editor' (messy code, an error), or a terminal (kit look) with lines; open = 0..1 window pop
function cd_editor() { X.fillStyle = '#f7f7f4'; X.fillRect(0, 0, 320, 200); X.fillStyle = '#d9dde3'; X.fillRect(0, 0, 320, 18); for (let i = 0; i < 9; i++) { line(16 + (i % 3) * 10, 32 + i * 18, 120 + rnd(i) * 160, 32 + i * 18, 5, i === 5 ? '#e06060' : '#a8b0bc'); } circ(300, 122, 7); X.fillStyle = '#e04848'; X.fill(); }
function cd_termIn(lines, u, t, open = 1) { if (open <= 0) return; X.save(); X.translate(160, 100); const k = easeOutBack(clamp(open)); X.scale(k, k); X.translate(-160, -100); terminal(8, 8, 304, 184, lines, u, t); X.restore(); }
const CD_CODE = ['> build me a to-do app', 'reading the project...', 'writing app.js', 'writing list.js', 'writing style.css', 'running the tests...', 'tests passed', 'done'];
// the programmer at the desk: o = {lean, eyes, mouth, R, L, holdR, type:false (hands off the keys), legs: [[fx,fy],[fx,fy]] own legs (feet up), rec, mug}
function cd_progOpts(t, o = {}) { const q = twos(t), kb = (dx, a, b) => [dx + Math.sin(q * a) * 5, CDK.top - 9 - Math.abs(Math.sin(q * b)) * 5];
  return { x: CDK.x, y: 610, s: CDK.s, f: 1, t, lean: o.lean ?? 0.2, eyes: o.eyes || 'dot', mouth: o.mouth ?? 'flat', rise: 0, elbow: 0.6, holdR: o.holdR,
    R: o.R || (o.type === false ? null : kb(592, 13, 12)), L: o.L || (o.type === false ? null : kb(565, 14, 11)) }; }
// the whole set: background, chair, desk + laptop (scr draws the screen), programmer (body, desk, then arms over the desk)
function cd_codeSet(c, scr, o = {}) { BG.office(c.t); cd_chair(o.rec || 0); shadowAt(CDK.x - 20, 612, 120); const po = cd_progOpts(c.t, o);
  if (o.legs) { cd_desk(scr, o.mug ?? 1); const s = CDK.s, H = cd_hip(po.lean);
    for (const [fx, fy] of o.legs) { const [kx, ky] = ik2(H.hx, H.hy, fx, fy - 4, 54 * s, 54 * s, -1); limb(H.hx, H.hy, kx, ky, fx, fy - 4, 5.5 * s, '#2b2f3a'); ell(fx + 6 * s, fy - 6, 11 * s, 6 * s); fs('#2a2a2a', 2.5); }
    X.save(); X.beginPath(); X.rect(-400, -400, 2200, H.hy + 400 + 3); X.clip(); P('prog', po); X.restore(); }
  else { P('prog', po); cd_desk(scr, o.mug ?? 1); P('prog', { ...po, only: 'arms' }); } }
// a big terminal for close-ups: same look as the kit terminal (black body, grey title bar, cream first line, green after), bigger type
function cd_bigTerm(x, y, w, h, lines, u, t, size = 34, cursor = 1) { rr(x, y, w, h, 14); fs('#0f1115', 4); rr(x, y, w, 44, 14); fs('#2a2e36', 4); X.fillStyle = '#2a2e36'; X.fillRect(x + 2, y + 30, w - 4, 14);
  for (let i = 0; i < 3; i++) { circ(x + 26 + i * 22, y + 22, 6); X.fillStyle = '#5a606c'; X.fill(); }
  const n = lines.length; let last = [x + 30, y + 44 + size * 1.2]; X.save(); X.beginPath(); X.rect(x + 4, y + 46, w - 8, h - 50); X.clip();
  const shown = lines.map((l, i) => clamp(u * n - i)).filter(k => k > 0).length, over = Math.max(0, shown - Math.floor((h - 70) / (size * 1.45)));
  lines.forEach((l, i) => { const k = clamp(u * n - i); if (k <= 0) return; const ly = y + 44 + size * 1.2 + (i - over) * size * 1.45, s = l.slice(0, Math.round(l.length * k));
    X.font = `${size}px monospace`; X.fillStyle = i === 0 || l.startsWith('$') || l.startsWith('>') ? '#e8e2d3' : '#7bed9f'; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(s, x + 30, ly); last = [x + 32 + X.measureText(s).width, ly]; });
  X.restore(); if (cursor && Math.floor(t * 2.5) % 2 === 0) { rr(last[0] + 4, last[1] - size * 0.55, size * 0.55, size * 1.1, 2); X.fillStyle = '#e8e2d3'; X.fill(); } }
// the laptop seen close and front-on (bezel fills the frame)
function cd_bezel() { X.fillStyle = '#1b1d22'; X.fillRect(-200, -200, 1680, 1120); rr(70, 30, 1140, 580, 22); fs('#2b2f3a', 5); }

// =====================================================================================================================
// a3_authors (321.73-332.02) — the authors sue
const CD_AUTH = [['author1', 470, '#b5523e'], ['author2', 640, '#3f6e8a'], ['author3', 810, '#6c8a3e']];
def('a3_authors:authors_in', c => {        // three authors walk in from the left, each hugging their own book; they stop and face us
  BG.office(c.t); const s = 0.85;
  CD_AUTH.forEach(([k, mx, col], i) => { const u = clamp((c.tc - i * 0.1) / 1.15), x = mx - (1 - ease(u)) * 680, moving = u < 1, f = moving ? 1 : 0, side = 1;
    shadowAt(x, 612, 80 * s); P(k, { x, y: 610, s, f, t: c.t, walk: moving, eyes: 'dot', mouth: 'flat', R: [x + side * 16 * s, 610 - 150 * s], L: [x - 14 * s, 610 - 140 * s], holdR: (hx, hy) => cd_book(hx - 4 * s, hy - 4 * s, 0.95 * s, 0.05, col) }); });
  cd_tag(170, 110, 'AUGUST 2024', c.tc / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 420] });
def('a3_authors:author_close', c => {      // one author lifts her book up beside her face: the cover is blank
  BG.office(c.t); const s = 0.85, x = 620, up = ease(clamp(c.tc / 0.45));
  shadowAt(x, 612, 80 * s); P('author1', { x, y: 610, s, f: 0, t: c.t, eyes: 'dot', mouth: 'flat', look: 0.3, R: [x + lerp(16, 92, up) * s, 610 - lerp(150, 215, up) * s], holdR: (hx, hy) => cd_book(hx + 6 * s, hy - 40 * s * up, lerp(0.95, 1.5, up) * s, lerp(0.05, -0.06, up), '#b5523e') });
}, { push: [1.75, 1.82], focus: [650, 400] });
def('a3_authors:grey_books', c => {        // behind the three authors a mountain of grey photocopies rises, row by row
  BG.office(c.t); const g = clamp(cd_s(c, 'pirated') / 1.4 + 0.08); cd_mountain(640, 604, 1.0, g, c.t, 14);
  CD_AUTH.forEach(([k, mx, col], i) => { const x = 470 + i * 170, s = 0.78; shadowAt(x, 614, 80 * s); P(k, { x, y: 612, s, f: 0, t: c.t, eyes: g > 0.4 ? 'wide' : 'dot', mouth: 'flat', look: i - 1, R: [x + 16 * s, 612 - 150 * s], L: [x - 14 * s, 612 - 140 * s], holdR: (hx, hy) => cd_book(hx - 4 * s, hy - 4 * s, 0.95 * s, 0.05, col) }); });
}, { push: [1.0, 1.04], focus: [640, 440] });
def('a3_authors:shadow_site', c => {       // a dark website: its padlock icon breaks open and grey books pour out of the screen
  X.fillStyle = '#16181e'; X.fillRect(-200, -200, 1680, 1120); glow(640, 300, 600, 'rgba(90,110,160,A)', 0.12);
  rr(190, 60, 900, 450, 14); fs('#0d0f14', 4); rr(190, 60, 900, 44, 14); fs('#2a2e36', 4); X.fillStyle = '#2a2e36'; X.fillRect(192, 90, 896, 14);
  for (let i = 0; i < 3; i++) { circ(216 + i * 22, 82, 6); X.fillStyle = '#5a606c'; X.fill(); } rr(300, 70, 560, 24, 12); X.fillStyle = '#3a3f4a'; X.fill();
  X.save(); X.filter = 'blur(3px)'; rr(320, 76, 220, 12, 6); X.fillStyle = '#7a8090'; X.fill(); X.restore();
  for (let i = 0; i < 6; i++) { rr(240, 150 + i * 52, 160, 34, 4); X.fillStyle = '#1b1f27'; X.fill(); rr(880, 150 + i * 52, 160, 34, 4); X.fill(); }
  const br = clamp((c.tc - 0.25) / 0.25); X.save(); X.translate(640, 300); X.rotate(br * 0.12 * Math.sin(c.tc * 30) * (1 - clamp((c.tc - 0.5) / 0.3)));
  padlock(0, 0, 1.6, 1 - br); if (br > 0) { line(-20, -40, 6, 4, 4, '#1b1c26'); line(6, 4, -8, 60, 4, '#1b1c26'); } X.restore();
  for (let i = 0; i < 16; i++) { const p = (c.tc - 0.55 - i * 0.11); if (p <= 0) continue; const k = clamp(p / 0.9), a = Math.PI * (0.15 + 0.7 * rnd(i * 3)) + (rnd(i) > 0.5 ? 0 : Math.PI * 0.0), dir = i % 2 ? 1 : -1;
    const x = 640 + dir * Math.cos(a) * 520 * ease(k), y = 330 + Math.sin(a) * 280 * ease(k) - 60 * Math.sin(Math.PI * k); if (k >= 1) continue;
    cd_copy(x, y, lerp(0.5, 2.0, k), dir * k * 2.2 + i, i); }
  cd_tag(640, 565, 'SHADOW LIBRARIES', c.tc / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 300] });
def('a3_authors:summons', c => {           // a court summons drops onto a desk; SUED stamps on it
  X.fillStyle = '#c99a62'; X.fillRect(-200, -200, 1680, 1120); for (let i = 0; i < 12; i++) line(-200, 30 + i * 62 + Math.sin(i) * 8, 1480, 40 + i * 62, 2, 'rgba(120,80,40,.25)');
  const k = ease(clamp(c.tc / 0.25)), y = lerp(-380, 330, k), rot = lerp(-0.25, -0.03, k);
  if (k >= 1) { X.save(); X.globalAlpha = 0.25; rr(452, 92, 390, 500, 4); X.fillStyle = '#000'; X.fill(); X.restore(); }
  X.save(); X.translate(640, y); X.rotate(rot); rr(-190, -245, 380, 490, 4); fs('#fbf8ef', 3); txt(0, -200, 'SUMMONS', 52, INK); txt(0, -152, 'DISTRICT COURT', 22, '#555'); line(-150, -130, 150, -130, 2);
  for (let i = 0; i < 10; i++) line(-150, -96 + i * 30, 150 - (i % 3) * 40, -96 + i * 30, 4, '#b6bcc6'); X.restore();
  if (k >= 1 && c.tc < 0.42) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, d = 230 + (c.tc - 0.25) * 400; line(640 + Math.cos(a) * d, 330 + Math.sin(a) * d * 0.6, 640 + Math.cos(a) * (d + 30), 330 + Math.sin(a) * (d + 30) * 0.6, 3, 'rgba(255,255,255,.7)'); }
  stamp(640, 360, 'SUED', (c.tc - 0.5) / 0.3, '#c0392b', 110);
}, { push: [1.0, 1.04], focus: [640, 340] });

// =====================================================================================================================
// a3_seriesE (332.02-340.35) — $61.5B
def('a3_seriesE:board_e', c => {           // the trading floor: the big board flips to ANTHROPIC; a trader hurries in, another points up
  BG.trading(c.t); tradeBoard('ANTHROPIC', clamp((c.tc - 0.9) / 1.3), { t: c.t, label: 'NEW FUNDING ROUND' });
  const tx = lerp(-80, 400, ease(clamp(c.tc / 1.6))); shadowAt(tx, 612, 70); P('trader', { x: tx, y: 610, s: 0.85, f: c.tc < 1.6 ? 1 : 0, walk: c.tc < 1.6, t: c.t, look: 0.4, mouth: 'flat' });
  shadowAt(660, 612, 70); P('analyst', { x: 660, y: 610, s: 0.85, f: 0, t: c.t, look: -0.2, mouth: c.tc > 2.3 ? 'o' : 'flat', eyes: c.tc > 2.3 ? 'wide' : 'dot' });
  shadowAt(910, 612, 70); P('trader2', { x: 910, y: 610, s: 0.85, f: -1, t: c.t, pose: c.tc > 1.0 ? 'point' : 'stand', R: c.tc > 1.0 ? [910 - 70, 610 - 260] : null, mouth: 'flat' });
  cd_tag(170, 110, 'MARCH 2025', c.tc / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a3_seriesE:value_61', c => {          // close on the board: it flips to $61.5B on "sixty-one"
  BG.trading(c.t); const u = clamp(cd_s(c, 'sixty') / 1.0 + 0.05); tradeBoard('$61.5B', u, { t: c.t, label: 'ANTHROPIC · MARCH 2025', size: 62 });
  if (u >= 1) glow(710, 140, 360, 'rgba(255,216,74,A)', 0.25 * (1 - clamp((cd_s(c, 'sixty') - 1.0) / 0.8)));
}, cd_frame(710, 144, 640, 300, 1.55, 1.62));
def('a3_seriesE:tags_three', c => {        // three $18 BILLION tags drop in, hanging one under the other, beside the new $61.5B tag
  plBg('exchange_floor', 1.6, 700, 330, 7, 0.35);
  const sw = Math.sin(c.t * 2.2) * 0.04; priceTag(900, 330, 1.45, '$61.5B', sw, '#ffe08a', 220);
  for (let i = 0; i < 3; i++) { const p = c.tc - (0.12 + i * 0.32); if (p <= 0) continue; const k = easeOutBack(clamp(p / 0.35)), y = lerp(-120, 170 + i * 150, k);
    priceTag(380, y, 0.9, '$18 BILLION', Math.sin(p * 9) * 0.12 * Math.exp(-p * 3), '#f6e7b8', i === 0 ? 260 : 96); }
  if (c.tc > 1.2) otxt(650, 330, '<', 110 * ease(clamp((c.tc - 1.2) / 0.3)), '#fff', 'center', 10);
}, { push: [1.0, 1.03], focus: [640, 330] });

// =====================================================================================================================
// a3_code (340.35-366.31) — Claude Code
def('a3_code:programmer', c => {           // a tired programmer types at a laptop full of red errors; the coffee beside him has gone cold
  cd_codeSet(c, cd_editor, { lean: 0.28, eyes: 'down', mouth: 'flat' });
  cd_tag(170, 110, 'MAY 2025', c.tc / 0.35, 30);
}, { push: [1.15, 1.21], focus: [640, 440] });
def('a3_code:terminal', c => {             // close: a plain black window; the words CLAUDE CODE type on
  cd_bezel(); cd_bigTerm(130, 70, 1020, 500, [], 0, c.t, 34, 0);
  const n = 'CLAUDE CODE', k = Math.round(n.length * clamp((c.tc - 0.05) / 0.6)), s = n.slice(0, k); X.font = '84px monospace'; const w = X.measureText(n).width;
  X.fillStyle = '#e8e2d3'; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(s, 640 - w / 2, 320);
  if (Math.floor(c.t * 2.5) % 2 === 0 || k < n.length) { rr(640 - w / 2 + X.measureText(s).width + 8, 280, 44, 80, 3); X.fillStyle = '#7bed9f'; X.fill(); }
}, { push: [1.0, 1.05], focus: [640, 320] });
def('a3_code:terminal_wide', c => {        // the programmer clicks; the black window pops open on his laptop on "terminal"
  const op = clamp((cd_s(c, 'terminal') + 0.1) / 0.35), click = c.tc > 0.3 && op < 0.3;
  cd_codeSet(c, () => { cd_editor(); cd_termIn(['$ '], 1, c.t, op); }, { lean: 0.22, eyes: op > 0 ? 'dot' : 'down', mouth: 'flat', R: click ? [600, CDK.top - 6 + Math.sin(c.t * 30) * 3] : null });
}, { push: [1.5, 1.56], focus: [620, 430] });
def('a3_code:prompt', c => {               // the black window: a cursor blinks at the prompt; on "type" a short command runs
  cd_bezel(); const tp = cd_s(c, 'type'), L = ['$ ls'], k = clamp(tp / 0.35);
  const lines = tp < 0 ? ['$ '] : k < 1 ? ['$ ' + 'ls'.slice(0, Math.round(2 * k))] : ['$ ls', 'notes.txt   photos/   app/', '$ '];
  cd_bigTerm(130, 70, 1020, 500, lines, 1, c.t, 44);
  cd_tag(1000, 520, 'THE TERMINAL', (c.tc - 0.3) / 0.35, 30);
}, { push: [1.0, 1.06], focus: [400, 200] });
def('a3_code:typing_ask', c => {           // close on the laptop: two hands tap the keys; one short line types on screen
  X.fillStyle = '#c99a62'; X.fillRect(-200, -200, 1680, 1120);
  rr(170, 20, 940, 420, 18); fs('#2b2f3a', 5); cd_bigTerm(200, 46, 880, 370, ['> build me a to-do app'], clamp((c.tc - 0.1) / 1.2), c.t, 40);
  poly([[150, 448], [1130, 448], [1180, 610], [100, 610]]); fs('#9aa1ab', 4);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const x = 230 + i * 70 + r * 8, y = 468 + r * 34; rr(x, y, 58, 26, 5); fs('#d8dce2', 2); }
  const q = twos(c.t); for (const [k, bx] of [[-1, 470], [1, 800]]) { const tap = Math.abs(Math.sin(q * 11 + k)) * 14, hx = bx + Math.sin(q * 7 + k) * 30, hy = 520 - tap;
    limb(bx + k * 120, 760, bx + k * 70, 640, hx, hy, 9, INK); circ(hx, hy, 17); fs(FIG.HEAD, 3); }
}, { push: [1.0, 1.04], focus: [640, 230] });
def('a3_code:code_types', c => {           // the black window fills with code, line after line, by itself
  cd_bezel(); const lines = ['> build me a to-do app', 'function addTask(list, text) {', '  list.push({ text, done: false });', '  save(list);', '}', 'function finish(list, i) {', '  list[i].done = true;', '}', 'tests passed', 'done'];
  cd_bigTerm(130, 70, 1020, 500, lines, clamp(c.tc / 1.1), c.t, 30);
}, { push: [1.0, 1.08], focus: [640, 300] });
def('a3_code:lean_back', c => {            // he leans back, lifts the cold coffee and sips while the code keeps writing itself
  const lb = ease(clamp(c.tc / 0.6)), lean = lerp(0.22, -0.16, lb), H = cd_hip(lean), sip = ease(clamp((c.tc - 0.6) / 0.5)) * (1 - ease(clamp((c.tc - 2.4) / 0.4)));
  const R = [lerp(572, H.nx + 34, sip), lerp(CDK.top - 12, H.hcy + 30, sip)];
  cd_codeSet(c, () => cd_termIn(CD_CODE, clamp(0.3 + c.tc / 2.6), c.t, 1), { lean, eyes: sip > 0.5 ? 'shut' : 'dot', mouth: 'smile', type: false, mug: 0, R, L: null,
    holdR: (hx, hy) => { X.save(); X.translate(hx + 6, hy + 14); X.rotate(-0.5 * sip); cd_mug(0, 0, 0.95); X.restore(); } });
}, { push: [1.22, 1.27], focus: [620, 440] });
def('a3_code:calendar_25', c => {          // a wall calendar: DECEMBER 2024 flips over to JANUARY 2025 on "2025"; the 1st gets circled
  plBg('open_office', 1.7, 640, 230, 6, 0.15); const f = clamp((cd_s(c, '2025') + 0.25) / 0.35);
  line(640, 108, 640, 120, 4); circ(640, 106, 6); fs('#888', 2); wallCal(640, 330, 1.35, 'JANUARY 2025', 1, clamp((cd_s(c, '2025') - 0.2) / 0.5));
  if (f < 1) { X.save(); X.translate(640, 128); X.scale(1, 1 - f); X.translate(-640, -128); wallCal(640, 330, 1.35, 'DECEMBER 2024', -1); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 330] });
const CD_DIAL = (c, frac, val, label = 'PER YEAR') => { plBg('open_office', 1.5, 640, 260, 7, 0.2); rr(370, 120, 540, 400, 18); fs('#fbf7ee', 4); txt(640, 160, 'ANTHROPIC SALES', 30, '#3a3f4a'); dial(640, 410, 180, label, frac, val); };
def('a3_code:runrate_1', c => {            // the PER YEAR dial swings up to $1B on "one"
  const p = cd_s(c, 'one'), k = easeOutBack(clamp(p / 0.6)); CD_DIAL(c, 0.2 * k, p > 0.25 ? '$1B' : '');
}, { push: [1.0, 1.04], focus: [640, 330] });
def('a3_code:runrate_5', c => {            // closer: the dial swings on to $5B on "five"; ANTHROPIC'S FIGURES
  const p = cd_s(c, 'five'), k = easeOutBack(clamp(p / 0.7)), v = Math.round(lerp(1, 5, clamp(p / 0.6)));
  CD_DIAL(c, lerp(0.2, 0.45, k), '$' + Math.max(1, v) + 'B');
  cd_tag(640, 585, "ANTHROPIC'S FIGURES", c.tc / 0.35, 30);
}, { push: [1.3, 1.36], focus: [640, 330] });
def('a3_code:feet_up', c => {              // he swings his feet up onto the desk, coffee on his belly, while the code types itself
  const up = ease(clamp((c.tc - 0.2) / 0.5)), lean = lerp(0.05, -0.22, up), H = cd_hip(lean);
  const legs = [[lerp(485, 584, up), lerp(612, CDK.top + 1, up)], [lerp(515, 604, up), lerp(612, CDK.top - 2, up)]];
  cd_codeSet(c, () => cd_termIn(CD_CODE.slice(0, 1).concat(['writing app.js', 'writing list.js', 'writing style.css', 'running the tests...', 'tests passed', 'writing more...']), clamp((c.tc + 0.2) / 2.8), c.t, 1),
    { lean, legs, eyes: up > 0.8 ? 'shut' : 'dot', mouth: 'smile', mug: 0, R: [H.nx + 34, H.ny + 62], L: [H.nx + 22, H.ny + 70], holdR: (hx, hy) => cd_mug(hx + 4, hy + 4, 0.95), rec: 0.2 * up });
}, { push: [1.1, 1.15], focus: [640, 430] });

// =====================================================================================================================
// a3_ruling (366.31-385.21) — the fair-use ruling. Judge Alsup sits behind the bench (seated at y 385, s 0.9 so his head clears the bench top)
const CD_J = { x: 640, y: 385, s: 0.9 };
function cd_tables() { for (const x0 of [60, 840]) { rr(x0, 540, 380, 20, 5); fs('#7d4f30', 3); rr(x0 + 20, 560, 340, 60, 4); fs('#6b4228', 3); } }
function cd_court(c, o = {}) { BG.court(c.t);
  seated([['alsup', { x: CD_J.x, y: CD_J.y, s: CD_J.s, f: 0, t: c.t, eyes: o.jeyes || 'down', mouth: 'flat', R: o.jR || [690, 296], L: [590, 298], elbow: 0.4, holdR: o.jhold }]], () => { courtBench(); paperSheet(640, 284, 120, 34, 0.02, 0); if (o.gavelRest !== false) cd_gavel(560, 282, 0.9); });
  if (o.lawyers !== false) seated([['lawyer1', { x: 260, y: 604, s: 0.8, f: 1, t: c.t, mouth: 'flat', R: [330, 538], L: [300, 540] }], ['lawyer2', { x: 1020, y: 604, s: 0.8, f: -1, t: c.t, mouth: 'flat', R: [950, 536 - Math.abs(Math.sin(twos(c.t) * 6)) * 4], L: [975, 540] }]],
    () => { cd_tables(); paperSheet(380, 530, 70, 20, 0.1, 0); paperSheet(900, 530, 70, 20, -0.1, 0); }); }
// the neat stack of bought books (colours, straight spines)
function cd_bought(x, by, s = 1) { const cols = ['#b5523e', '#3f6e8a', '#d0a24a', '#6c8a3e', '#7a5c9a', '#c76b4a', '#3a7a74', '#a04a5a']; X.save(); X.translate(x, by); X.scale(s, s);
  cols.forEach((col, i) => { const w = 150 - (i % 3) * 10, h = 24 + (i % 2) * 4, y = -i * 27 - h; rr(-w / 2 + (i % 2) * 4, y, w, h, 3); fs(col, 2.5); rr(w / 2 - 18 + (i % 2) * 4, y + 3, 12, h - 6, 2); fs('#f3ead6', 1.5); });
  X.restore(); }
function cd_tick(x, y, s, u) { if (u <= 0) return; X.save(); X.translate(x, y); X.scale(s, s); circ(0, 0, 56); X.fillStyle = `rgba(46,160,90,${0.9 * clamp(u * 3)})`; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
  const p = [[-28, 2], [-8, 24], [30, -22]], k = clamp(u * 1.6); X.beginPath(); X.moveTo(...p[0]); if (k < 0.4) X.lineTo(lerp(p[0][0], p[1][0], k / 0.4), lerp(p[0][1], p[1][1], k / 0.4)); else { X.lineTo(...p[1]); X.lineTo(lerp(p[1][0], p[2][0], (k - 0.4) / 0.6), lerp(p[1][1], p[2][1], (k - 0.4) / 0.6)); }
  X.lineWidth = 14; X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = '#fff'; X.stroke(); X.restore(); }
def('a3_ruling:court_wide', c => {         // the wood-panelled courtroom: Judge Alsup reads at the bench, the two sides at their tables
  cd_court(c);
  cd_tag(200, 110, 'JUNE 2025', c.tc / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a3_ruling:judge', c => {              // the judge on the bench, reading glasses on; he looks up from the paper on "says"
  const up = cd_s(c, 'says') > 0; cd_court(c, { jeyes: up ? 'dot' : 'down', lawyers: false });
  cd_tag(960, 250, 'WILLIAM ALSUP', (c.tc - 0.15) / 0.35, 32);
}, cd_frame(640, 250, 560, 330, 1.75, 1.82));
def('a3_ruling:fair_use', c => {           // an open law book: FAIR USE is highlighted in yellow; then COPYRIGHT LAW is underlined
  X.fillStyle = '#6b4228'; X.fillRect(-200, -200, 1680, 1120);
  X.save(); X.globalAlpha = 0.3; rr(160, 96, 980, 500, 10); X.fillStyle = '#000'; X.fill(); X.restore();
  for (const k of [-1, 1]) { X.beginPath(); const x0 = 640, x1 = 640 + k * 480; X.moveTo(x0, 90); X.quadraticCurveTo((x0 + x1) / 2, 70, x1, 84); X.lineTo(x1, 574); X.quadraticCurveTo((x0 + x1) / 2, 560, x0, 580); X.closePath(); fs('#fbf6e8', 3); }
  line(640, 90, 640, 580, 3, 'rgba(0,0,0,.35)');
  const hl = clamp((cd_s(c, 'copyright') - 0.05) / 0.4); if (hl > 0) { rr(222, 132, 330 * hl, 46, 4); X.fillStyle = 'rgba(255,230,60,.7)'; X.fill(); }
  txt(388, 156, 'COPYRIGHT LAW', 38, INK);
  for (let i = 0; i < 10; i++) line(200, 214 + i * 34, 590 - (i % 3) * 50, 214 + i * 34, 5, '#b9bcc4');
  for (let i = 0; i < 10; i++) { const y = 136 + i * 42; if (i === 3) continue; line(700, y, 1080 - (i % 4) * 40, y, 5, '#b9bcc4'); }
  const f = clamp((cd_s(c, 'fair') - 0.05) / 0.45), fy = 136 + 3 * 42; if (f > 0) { rr(700, fy - 26, 260 * f, 52, 4); X.fillStyle = 'rgba(255,230,60,.85)'; X.fill(); }
  txt(708, fy + 1, 'FAIR USE', 46, INK, 'left'); line(976, fy, 1080, fy, 5, '#b9bcc4');
  const mk = c.tc < 1.2 ? [700 + 260 * f, fy] : [222 + 330 * hl, 156]; X.save(); X.translate(mk[0] + 10, mk[1] - 30); X.rotate(0.6); rr(-14, -90, 28, 110, 6); fs('#f2d23a', 3); rr(-14, -90, 28, 26, 6); fs('#3a3f4a', 3); X.restore();
}, { push: [1.0, 1.04], focus: [640, 330] });
def('a3_ruling:copy_ok', c => {            // close on the left table: a neat stack of bought books (receipt tucked in) gets a green tick
  cd_court(c, { lawyers: true }); X.save(); X.translate(0, 0); cd_bought(250, 540, 0.9); X.save(); X.translate(305, 470); X.rotate(0.15); receipt(0, 0, 0.35, 0.35); X.restore();
  cd_tick(250, 360, 1.0, clamp((c.tc - 0.35) / 0.4)); X.restore();
}, cd_frame(250, 440, 640, 340, 2.0, 2.08));
def('a3_ruling:quote_alsup', c => {        // a card: the judge's words type on, "EXCEEDINGLY TRANSFORMATIVE"
  X.save(); X.filter = 'blur(6px) brightness(0.6)'; BG.court(c.t); X.restore();
  const k = easeOutBack(clamp(c.tc / 0.3)); X.save(); X.translate(640, 320); X.scale(k, k); rr(-420, -150, 840, 300, 14); fs('#fbf7ee', 4);
  quoteType(0, -20, '"EXCEEDINGLY TRANSFORMATIVE"', clamp((c.tc - 0.15) / 0.9), 62, INK, 760); txt(0, 96, 'JUDGE WILLIAM ALSUP · JUNE 2025', 24, '#7a5a3a', 'center', 'Hand'); X.restore();
}, { push: [1.0, 1.03], focus: [640, 320] });
def('a3_ruling:mountain', c => {           // the grey mountain of copies fills the courtroom; a red TRIAL stamp slams on it
  const p = cd_s(c, 'copies'); cd_court(c, { lawyers: false }); cd_mountain(640, 612, 1.12, 1, c.t, 12);
  stamp(640, 470, 'TRIAL', p / 0.3, '#c0392b', 110);
}, { push: [1.12, 1.17], focus: [640, 430], cam: c => { const p = cd_s(c, 'copies'); return p > 0.08 && p < 0.3 ? { x: Math.sin(p * 90) * 5, y: Math.cos(p * 70) * 4 } : {}; } });
def('a3_ruling:value_books', c => {        // a tally on the copies rolls past 7,000,000
  X.save(); X.filter = 'blur(5px) brightness(0.8)'; X.fillStyle = '#5b3a26'; X.fillRect(-200, -200, 1680, 1120); cd_mountain(640, 760, 1.9, 1, c.t, 10); X.restore();
  const tc = c.tc, n = tc < 0.3 ? lerp(5.9e6, 7.0e6, tc / 0.3) : 7.0e6, s = Math.floor(n).toLocaleString('en-US') + (n >= 7e6 ? '+' : '');   // the script says only 'more than seven million': stop at 7,000,000+
  rr(290, 190, 700, 250, 16); fs('#20242f', 5); txt(640, 236, tc >= 0.3 ? 'MORE THAN · PIRATED COPIES' : 'PIRATED COPIES', 32, '#c9cdd4');
  X.font = '110px Anton'; const w = X.measureText(s).width; rr(640 - w / 2 - 24, 266, w + 48, 150, 10); fs('#0c0f14', 3);
  txt(640, 343, s, 110, n >= 7e6 ? '#ffd84a' : '#ffffff'); if (n >= 7e6) glow(640, 343, 380, 'rgba(255,216,74,A)', 0.25 * (1 - clamp((tc - 0.3) / 0.6)));
}, { push: [1.0, 1.04], focus: [640, 330] });
def('a3_ruling:two_stacks', c => {         // wide: the neat bought stack (ticked) on the left, the stamped grey mountain on the right; the gavel falls on "trial"
  const g = cd_s(c, 'trial'), hit = g > 0 && g < 0.12, lift = g > -0.35 && g <= 0 ? ease(clamp((g + 0.35) / 0.3)) : 0;
  cd_court(c, { gavelRest: false, lawyers: false, jeyes: 'dot', jR: [700, 290 - 34 * lift], jhold: (hx, hy) => cd_gavel(hx - 6, hy, 0.9, -0.3 - 0.4 * lift) });
  cd_bought(250, 540, 0.85); cd_tick(250, 330, 0.8, 1);
  cd_mountain(1030, 612, 0.78, 1, c.t, 11); stamp(1030, 500, 'TRIAL', 1, '#c0392b', 72 * (hit ? 1.08 : 1));
  if (g > 0 && g < 0.4) for (let i = 0; i < 5; i++) line(700 + (i - 2) * 22, 268 - g * 60, 700 + (i - 2) * 30, 252 - g * 90, 3, 'rgba(255,240,200,.9)');
}, { push: [1.0, 1.04], focus: [640, 400] });

// =====================================================================================================================
// a3_reddit (385.21-401.03) — Reddit sues. The Reddit quote card (engine overlay, y ~470-590) covers helmet..reply_card: key pictures sit above y 450 there.
// the message board for these views: the kit's wall colours and forumPost cards, laid out in a safe grid (3 rows x 5, y 140-570, x 50-1244):
// nothing under the value counter (x > 960, y < 125), nothing in the subtitle band (y > 630), no card cut by the frame. Floor at y 610.
const cd_postXY = (r, cc) => [50 + cc * 240 + (r % 2) * 14, 140 + r * 150];
function cd_forum(t, skip = []) { wallRoom('#e9ecf1', '#c9d1d8', 610);
  for (let r = 0; r < 3; r++) for (let cc = 0; cc < 5; cc++) { if (skip.some(([a, b]) => a === r && b === cc)) continue; const [x, y] = cd_postXY(r, cc); forumPost(x, y, 220, 'user_' + (r * 5 + cc + 11), 2, Math.floor(40 + rnd(r * 5 + cc) * 900 + t * (3 + cc))); } }
def('a3_reddit:board_wall', c => {         // the wall of message-board posts, upvotes ticking (no longer shown: kept for safety)
  cd_forum(c.t); cd_tag(180, 68, 'JUNE 2025', c.tc / 0.35 + 3, 30);
}, { push: [1.0, 1.0] });
def('a3_reddit:reddit_complaint', c => {   // opens the shot: a legal complaint headed REDDIT drops onto the board wall; JUNE 2025 and REDDIT on the clear wall above the cards
  X.save(); X.filter = 'blur(4px)'; cd_forum(c.t); X.restore(); X.fillStyle = 'rgba(20,24,32,.25)'; X.fillRect(-200, -200, 1680, 1120);
  const k = ease(clamp(c.tc / 0.3)), y = lerp(-320, 340, k);
  if (k >= 1) { X.save(); X.globalAlpha = 0.25; rr(478, 138, 336, 432, 4); X.fillStyle = '#000'; X.fill(); X.restore(); }
  pressRelease(640, y, 1.2, 'REDDIT', 'COMPLAINT', lerp(-0.2, -0.02, k));
  if (k >= 1 && c.tc < 0.5) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, d = 250 + (c.tc - 0.3) * 300; line(640 + Math.cos(a) * d, 340 + Math.sin(a) * d * 0.55, 640 + Math.cos(a) * (d + 30), 340 + Math.sin(a) * (d + 30) * 0.55, 3, 'rgba(255,255,255,.8)'); }
  cd_tag(180, 66, 'JUNE 2025', c.tc / 0.35, 30); cd_tag(440, 66, 'REDDIT', (c.tc - 0.35) / 0.35, 34);
}, { push: [1.0, 1.0] });
def('a3_reddit:posts_close', c => {        // close on one post, whole and centred on the wall: the username is blurred; its upvotes tick up
  wallRoom('#e9ecf1', '#c9d1d8', 610); const k = 2.3, px = 640 - 110 * k, py = 330 - 65 * k;
  X.save(); X.translate(px, py); X.scale(k, k); forumPost(0, 0, 220, '', 2, 0); rr(6, 50, 36, 30, 4); X.fillStyle = '#fff'; X.fill();
  const v = 412 + Math.floor(c.tc * 18), b = Math.abs(Math.sin(c.tc * 10)) * 3; X.fillStyle = '#ff7a45'; poly([[24, 30 - b], [36, 46 - b], [12, 46 - b]]); X.fill(); txt(24, 62, String(v), 15, '#ff7a45');
  X.filter = 'blur(10px)'; txt(54, 22, 'user_name_88', 16, '#5a6474', 'left', 'Hand'); X.restore();
}, { push: [1.0, 1.03], focus: [640, 330] });
def('a3_reddit:posts_flow', c => {         // posts peel off the wall one by one and fly into a server rack
  const RK = [1125, 380], pick = [[1, 1], [0, 2], [2, 0], [1, 3], [2, 2], [0, 0], [2, 3], [0, 1], [0, 3], [2, 1], [1, 0], [1, 2]];
  cd_forum(c.t, pick.filter((_, i) => c.tc - 0.1 - i * 0.3 > 0));
  pick.forEach(([r, cc], i) => { const p = c.tc - 0.1 - i * 0.3; if (p <= 0) return; const [px, py] = cd_postXY(r, cc);
    rr(px, py, 220, 130, 8); X.fillStyle = '#e1e5eb'; X.fill(); X.setLineDash([8, 8]); X.lineWidth = 2; X.strokeStyle = '#b8c0cc'; X.stroke(); X.setLineDash([]); });
  shadowAt(1125, 612, 200, 0.3); rr(1040, 200, 170, 410, 10); fs('#1d2129', 4);
  for (let i = 0; i < 8; i++) { rr(1056, 220 + i * 46, 138, 34, 4); fs('#2a2f3a', 2); for (let k = 0; k < 3; k++) { if (Math.sin(c.t * 7 + i * 1.3 + k * 2) > 0.1) { circ(1070 + k * 12, 237 + i * 46, 3.5); X.fillStyle = '#5fd0ff'; X.fill(); } } }
  rr(1070, 372, 110, 18, 4); X.fillStyle = '#0a0c10'; X.fill();
  pick.forEach(([r, cc], i) => { const p = c.tc - 0.1 - i * 0.3; if (p <= 0) return; const [px, py] = cd_postXY(r, cc), k = clamp(p / 0.95);
    if (k >= 1) return; const peel = clamp(k / 0.2), fly = ease(clamp((k - 0.2) / 0.8)), x0 = px + 110, y0 = py + 65, x = lerp(x0, RK[0], fly), y = lerp(y0, RK[1], fly) - Math.sin(Math.PI * fly) * 60;
    X.save(); X.translate(x, y); X.rotate((1 - fly) * peel * 0.25 * (i % 2 ? 1 : -1) + fly * 0.6); const s = lerp(1 + 0.06 * peel, 0.12, fly); X.scale(s, s); X.translate(-110, -65);
    forumPost(0, 0, 220, 'user_' + (r * 5 + cc + 11), 2, 100 + i * 37); X.restore(); });
}, { push: [1.0, 1.0] });
// the white knight's helmet on a stand. visor: 0 = up (open, empty inside), 1 = down. gleam 0..1 sweeps a shine across
function cd_helmet(x, y, s = 1, visor = 0, gleam = -1, L = Math.min(220, (600 - y) / s - 124)) { X.save(); X.translate(x, y); X.scale(s, s);
  line(0, 110, 0, 110 + L, 12, '#6b5a3a'); ell(0, 114 + L, 80, 14); fs('#5a4a30', 3); rr(-60, 96, 120, 20, 8); fs('#7a6a4a', 3);
  X.save(); X.beginPath(); X.moveTo(-6, -118); X.quadraticCurveTo(-30, -200, 16, -236); X.quadraticCurveTo(40, -190, 8, -118); X.closePath(); fs('#ffffff', 3); line(0, -125, 14, -220, 2, '#d0d4da'); X.restore();
  X.beginPath(); X.moveTo(-96, 100); X.lineTo(-100, -20); X.bezierCurveTo(-100, -150, 100, -150, 100, -20); X.lineTo(96, 100); X.quadraticCurveTo(0, 124, -96, 100); X.closePath(); fs('#eef1f5', 4);
  X.save(); X.clip(); X.fillStyle = '#d3d9e1'; X.fillRect(40, -160, 80, 300); X.restore(); line(0, -128, 0, -60, 4, '#c3cad4');
  rr(-64, -40, 128, 92, 12); fs('#15171c', 3);
  const vy = lerp(-150, -52, visor), vh = lerp(34, 112, visor); rr(-74, vy, 148, vh, 14); fs('#e4e8ee', 4);
  if (visor > 0.6) { rr(-56, vy + 24, 112, 12, 5); fs('#15171c', 0); for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) { circ(-30 + i * 20, vy + 62 + k * 16, 3.5); X.fillStyle = '#15171c'; X.fill(); } }
  for (const k of [-1, 1]) { circ(k * 84, -14, 9); fs('#c9a24a', 2.5); }
  if (gleam > 0 && gleam < 1) { const gx = lerp(-140, 140, gleam); X.save(); X.beginPath(); X.moveTo(-96, 100); X.lineTo(-100, -20); X.bezierCurveTo(-100, -150, 100, -150, 100, -20); X.lineTo(96, 100); X.closePath(); X.clip();
    X.globalAlpha = 0.7; X.fillStyle = '#ffffff'; poly([[gx - 20, -160], [gx + 10, -160], [gx - 40, 140], [gx - 70, 140]]); X.fill(); X.restore();
    X.save(); X.translate(gx * 0.6 + 30, -90); X.globalAlpha = Math.sin(Math.PI * gleam); X.fillStyle = '#fff'; poly([[0, -26], [6, -6], [26, 0], [6, 6], [0, 26], [-6, 6], [-26, 0], [-6, -6]]); X.fill(); X.restore(); }
  X.restore(); }
function cd_helmetBg(c) { X.save(); X.filter = 'blur(6px) brightness(0.55)'; cd_forum(c.t); X.restore(); glow(640, 260, 420, 'rgba(255,250,235,A)', 0.25); }
def('a3_reddit:helmet', c => {             // a white knight's helmet on a stand, visor up; a shine sweeps across it on "white knight"
  cd_helmetBg(c); cd_helmet(640, 252, 1.0, 0, clamp((cd_s(c, 'white') + 0.05) / 0.7));
}, { push: [1.0, 1.04], focus: [640, 250] });
def('a3_reddit:helmet_close', c => {       // closer: the visor drops shut on "adds"
  cd_helmetBg(c); const v = clamp(cd_s(c, 'adds') / 0.15), b = cd_s(c, 'adds') > 0.15 && cd_s(c, 'adds') < 0.35 ? Math.sin(cd_s(c, 'adds') * 60) * 3 : 0;
  cd_helmet(640, 322 + b, 1.3, ease(v));
}, { push: [1.0, 1.03], focus: [640, 250] });
def('a3_reddit:stamp_but', c => {          // the shut helmet; a red stamp slams across it: "IT IS ANYTHING BUT"
  cd_helmetBg(c); const p = cd_s(c, 'anything'); cd_helmet(640, 286, 1.15, 1);
  stamp(640, 272, '"IT IS ANYTHING BUT"', (p + 0.02) / 0.3, '#c0392b', 58);
}, { push: [1.0, 1.03], focus: [640, 260], cam: c => { const p = cd_s(c, 'anything'); return p > 0.06 && p < 0.25 ? { x: Math.sin(p * 90) * 5, y: Math.cos(p * 70) * 4 } : {}; } });
def('a3_reddit:reply_card', c => {         // the stamped helmet steps aside; Anthropic's reply card slides in from the right
  cd_helmetBg(c); X.save(); X.translate(330, 0); X.scale(0.72, 0.72); X.translate(-640, 0); cd_helmet(640, 330, 1.15, 1, -1, 200); stamp(640, 320, '"IT IS ANYTHING BUT"', 1, '#c0392b', 58); X.restore();
  const k = ease(clamp((cd_s(c, 'anthropic') + 0.1) / 0.45)), x = lerp(1600, 850, k);
  X.save(); X.translate(x, 285); X.rotate(lerp(0.1, 0.015, k)); rr(-235, -145, 470, 290, 10); fs('#ffffff', 4); txt(-205, -110, 'ANTHROPIC', 28, '#3a3f4a', 'left'); line(-205, -88, 205, -88, 2);
  txt(0, -44, '"WE DISAGREE …', 40, INK); txt(0, 8, 'WILL DEFEND OURSELVES', 40, INK); txt(0, 60, 'VIGOROUSLY"', 40, INK); X.restore();
}, { push: [1.0, 1.03], focus: [640, 300] });
