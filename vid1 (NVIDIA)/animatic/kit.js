// NVIDIA ANIMATIC KIT (19 Nov 2026). Shared by every angles/*.js file. Built on 2D/Heists/kit/flat.js (rr, fs, circ, ell, line, poly, glow,
// lerp, ease, clamp, easeOutBack, rnd, twos, INK...) and 2D/Billion Counter/kit/fig.js (fig()). Lifted from the free sketch (sketch/sketch.html),
// where every place and prop was first drawn: read that file's SH table for examples of each shot.
// CAST: P(lookName, {x, y=600 floor, s, f facing -1/0/1, t, pose, walk, look, eyes, mouth, L, R, holdR, rise, only}); LOOK has the names.
//   jkid (Jensen 9), bro, jteen (Jensen 15, apron), j93 (Jensen 1990s), jnow (Jensen grey + black leather jacket, from the DGX-1 on),
//   chris, curtis, iri (Sega's president), alex, hinton, suit, suit2, staff, staff2, waitress, miner, gamer, white (clean-room suit)
// poses: wave cheer point gesture bow nod scrub push hold holdup slump clap write arms. Mouths never talk (narrator only).
// seated(list, tableFn): bodies, then the table, then the arms over it.
// PROPS: mug boothTable deskTable box chip card(graphics card) paperSheet monitor whiteboard cash stamp clockWall silhouette crowd
// PLACES: BG.booth (painted Denny's plate) school bathroom lab sega exchange boardroom track bedroom white_office shop warehouse fab map stage newsroom chat racks
// TEXT: txt(x,y,s,size,col,align,font) / otxt(...) outlined; flat.js tag(x,y,text,u,size) pop-in tags.
const GREEN = '#76b900', GOLD = '#ffd84a';
// painted plates (colour pass, 20 Nov): st_flat + st_flat_ext from the look test + the 19 NVIDIA place plates & 24 grid cells in ../art/img (ART_PLAN.md)
const PLATES = [
  'keynote_stage', 'office_1993', 'nvidia_lab', 'wall_street', 'pc_shop',
  'school_hills', 'school_bathroom', 'sega_office', 'exchange_floor', 'race_track', 'boardroom', 'alex_room',
  'openai_office', 'arm_street', 'server_hall', 'shop_street', 'tsmc_fab', 'keynote_arena', 'newsroom',
  'school_low', 'dennys_day', 'lecture_hall', 'engineer_desk', 'diner_kitchen', 'booth_tabletop', 'tokyo_tower', 'sega_reverse',
  'chip_museum', 'gamer_room', 'uoft_snow', 'conference_hall', 'warehouse', 'arm_tower_low', 'city_crowd', 'nvidia_hq',
  'bank_hall', 'bank_vault', 'taiwan_shore', 'open_office', 'desk_topdown', 'megaspeed_bldg', 'intel_door', 'san_jose_night'
];
const IMG = {}; let loaded = 0; const want = 2 + PLATES.length;
for (const [k, dir] of [['st_flat', '../../_archive/denny-test/art/img/'], ['st_flat_ext', '../../_archive/denny-test/art/img/'], ...PLATES.map(k => [k, '../art/img/'])]) { const im = new Image(); im.onload = im.onerror = () => loaded++; im.src = dir + k + '.jpg'; IMG[k] = im; }
window.platesReady = new Promise(r => { const iv = setInterval(() => { if (loaded === want) { clearInterval(iv); r(1); } }, 30); });
// draw plate `name` so its point (px,py) (1280x720 units) sits at screen point (sx,sy), zoomed z; optional blur (px) and dim (0..1)
function plBg(name, z = 1, px = 640, py = 360, blur = 0, dim = 0, sx = 640, sy = 360) {
  X.save(); if (blur) X.filter = `blur(${blur}px)`; X.translate(sx, sy); X.scale(z, z); X.translate(-px, -py);
  X.drawImage(IMG[name], -12, -7, 1304, 734); X.restore(); if (dim) { X.fillStyle = `rgba(0,0,0,${dim})`; X.fillRect(0, 0, 1280, 720); } }
let REC = null; const recT = (x, y, s, size, align) => { if (REC && size >= 16) REC.s.push(String(s)); };   // reading-time probe (retime.py)
const txt = (x, y, s, size, col = INK, align = 'center', font = 'Anton') => { X.font = `${size}px ${font}`; recT(x, y, s, size, align); X.fillStyle = col; X.textAlign = align; X.textBaseline = 'middle'; X.fillText(s, x, y); };
const otxt = (x, y, s, size, col, align = 'center', sw = 10) => { X.font = `${size}px Anton`; recT(x, y, s, size, align); X.textAlign = align; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.lineWidth = sw; X.strokeStyle = INK; X.strokeText(s, x, y); X.fillStyle = col; X.fillText(s, x, y); };
const tw = (u, a, b) => clamp((u - a) / (b - a));

// ---------- cast ----------
const LOOK = {
  jkid: { hair: 'side', hairCol: '#1d1d22', col: '#c0504d', col2: '#f1e6c8', s: 0.72 },
  bro: { hair: 'default', hairCol: '#1d1d22', col: '#4f7cac', col2: '#f1e6c8', s: 0.82 },
  jteen: { hair: 'side', hairCol: '#1d1d22', col: '#f3f3f3', col2: '#c0392b', s: 0.92 },
  j93: { hair: 'side', hairCol: '#1d1d22', col: '#34495e', col2: '#dfe6ee' },
  jnow: { hair: 'side', hairCol: '#a9adb3', col: '#1b1c20', col2: '#3a3d44', legCol: '#24262c' },
  chris: { hair: 'side', hairCol: '#5a3a22', col: '#8a5a33', col2: '#f0e2c8' },
  curtis: { hair: 'curly', hairCol: '#9a7b46', glasses: 1, col: '#3f6e4a', col2: '#e8efe6' },
  iri: { hair: 'default', hairCol: '#2a2a2a', glasses: 1, col: '#2b2d42', col2: '#ffffff' },
  alex: { hair: 'curly', hairCol: '#2a2118', col: '#6c5b7b', col2: '#8d7a9c' },
  hinton: { hair: 'side', hairCol: '#d8d8d8', glasses: 1, col: '#7a8b99', col2: '#e9eef2' },
  suit: { hair: 'default', hairCol: '#3a3a3a', col: '#555b66', col2: '#ffffff' },
  suit2: { hair: 'bob', hairCol: '#6b4423', col: '#3d4a5c', col2: '#ffffff' },
  staff: { hair: 'default', hairCol: '#4a3826', col: '#5c8a8a', col2: '#e8f0f0' },
  staff2: { hair: 'bob', hairCol: '#2a2a2a', col: '#b5838d', col2: '#f5e6e8' },
  waitress: { hair: 'bob', hairCol: '#8a4b2a', col: '#e8b33a', col2: '#ffffff' },
  miner: { hair: 'default', hairCol: '#e8b33a', col: '#e67e22', col2: '#3a3a3a' },
  gamer: { hair: 'curly', hairCol: '#3a2a1a', col: '#2e86ab', col2: '#a7d3e8' },
  white: { hair: 'default', hairCol: '#e9eef2', col: '#e9eef2', col2: '#cfd8dc', legCol: '#cfd8dc' },
};
// one person. pose: stand | wave | cheer | point | arms | bow | nod | write | scrub | push | hold | slump | clap | look
function P(k, o) {
  if (REC && !o.only) { const s0 = (o.s || 1) * (LOOK[k].s || 1), y0 = o.y ?? 600; REC.f.push({ x: o.x, y: y0, s: s0, head: y0 - 240 * s0 * (o.rise === 0 ? 0.8 : 1) }); }
  const L0 = LOOK[k], s = (o.s || 1) * (L0.s || 1), x = o.x, y = o.y ?? 600, f = o.f ?? 0, side = f || 1, t = o.t ?? 0, q = twos(t), sh = y - 172 * s;
  let L = null, R = null, lean = 0, sq = 1, eyes = o.eyes || 'dot', mouth = o.mouth ?? 'smile', drop = 0;
  const p = o.pose || 'stand';
  if (p === 'wave') R = [x + side * 70 * s, sh - 70 * s + Math.sin(q * 9) * 14 * s];
  if (p === 'cheer') { L = [x - 55 * s, sh - 90 * s + Math.sin(q * 8) * 8 * s]; R = [x + 55 * s, sh - 90 * s + Math.cos(q * 8) * 8 * s]; mouth = 'o'; eyes = o.eyes || 'wide'; }
  if (p === 'point') R = [x + side * 85 * s, sh - 20 * s];
  if (p === 'gesture') R = [x + side * 60 * s, sh + 20 * s + Math.sin(q * 3) * 10 * s];
  if (p === 'bow') lean = 0.55 * (o.k ?? 1);
  if (p === 'nod') drop = Math.abs(Math.sin(q * 4)) * 6;
  if (p === 'scrub') R = [x + side * 60 * s + Math.sin(q * 12) * 14 * s, y - 60 * s];
  if (p === 'push') { L = [x + side * 70 * s, sh + 30 * s]; R = [x + side * 74 * s, sh + 40 * s]; lean = 0.2; }
  if (p === 'hold') R = [x + side * 46 * s, sh + 30 * s];
  if (p === 'holdup') R = [x + side * 40 * s, sh - 40 * s];
  if (p === 'slump') { sq = 0.93; eyes = 'down'; mouth = 'flat'; }
  if (p === 'clap') { const c = Math.abs(Math.sin(q * 10)) * 14 * s; L = [x - c, sh + 30 * s]; R = [x + c, sh + 30 * s]; mouth = 'smile'; }
  if (p === 'write') R = o.R;
  if (o.L) L = o.L; if (o.R) R = o.R;
  fig({ x, y, s, f, rise: o.rise ?? 1, walk: o.walk, lean, sq, L, R, look: o.look ?? f, eyes, mouth, t: q, holdR: o.holdR, elbow: o.elbow, only: o.only, drop, seed: o.seed || x, ...L0 });
  if (p === 'arms') { X.save(); X.translate(x, y); X.scale(s, s); for (const k2 of [1, -1]) { X.save(); X.translate(0, -138 + k2 * 6); X.rotate(k2 * 0.18); rr(-44, -11, 88, 22, 11); fs(shade(L0.col), 3.5); circ(k2 * 40, 0, 9); fs(FIG.HEAD, 2.5); X.restore(); } X.restore(); }
}
function shade(c) { const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * 0.82 + 12))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join(''); }
// seated behind a table: body first, the table, then the arms over it
function seated(list, tableFn) { for (const [k, o] of list) P(k, { ...o, rise: 0 }); tableFn(); for (const [k, o] of list) P(k, { ...o, rise: 0, only: 'arms' }); }

// ---------- props ----------
function mug(x, y, s = 1.2, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-16, -30, 32, 30, 5); fs('#f4f1ea', 2.5); rr(-16, -30, 32, 7, 3); fs('#5a3a22', 2);
  X.beginPath(); X.arc(17, -15, 8, -Math.PI / 2, Math.PI / 2); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  for (const d of [-6, 5]) { X.beginPath(); for (let k = 0; k <= 10; k++) { const yy = -36 - k * 4, xx = d + Math.sin(t * 3 + k * 0.7 + d) * 4; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 2.5; X.strokeStyle = 'rgba(255,255,255,.45)'; X.stroke(); } X.restore(); }
function boothTable() { const x0 = 300, x1 = 930, ty = 382; line(615, ty + 26, 615, 548, 14, '#7c8088'); ell(615, 552, 70, 12); fs('#5d6168', 3);
  poly([[x0 + 20, ty - 18], [x1 - 20, ty - 18], [x1, ty + 4], [x0, ty + 4]]); fs('#cfd8d4', 3); rr(x0, ty + 4, x1 - x0, 16, 4); fs('#b9bec6', 3); }
function deskTable(x0, x1, ty, col = '#c79a6b') { rr(x0, ty, x1 - x0, 18, 4); fs(col, 3); rr(x0 + 10, ty + 18, x1 - x0 - 20, 600 - ty - 18 + 40, 4); fs(shade(col), 3); }
function box(x, y, w, h, col, label, lc = '#fff', ls = 20) { rr(x, y, w, h, 4); fs(col, 3); if (label) txt(x + w / 2, y + h / 2, label, ls, lc); }
function chip(x, y, s = 1, col = GREEN) { X.save(); X.translate(x, y); X.scale(s, s); for (let i = -3; i <= 3; i++) for (const k of [-1, 1]) { line(i * 12, k * 44, i * 12, k * 56, 5); line(k * 44, i * 12, k * 56, i * 12, 5); }
  rr(-46, -46, 92, 92, 12); fs('#2c2f36', 4); rr(-28, -28, 56, 56, 8); fs(col, 3); X.restore(); }
function card(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-60, -22, 120, 44, 5); fs('#2c3e50', 3); circ(-24, 0, 14); fs('#555', 2); circ(18, 0, 14); fs('#555', 2); rr(-60, 22, 120, 6, 2); fs(GOLD, 2); X.restore(); }
function paperSheet(x, y, w, h, rot = 0, lines = 4, head) { X.save(); X.translate(x, y); X.rotate(rot); rr(-w / 2, -h / 2, w, h, 3); fs('#fbf7ee', 3); if (head) txt(0, -h / 2 + 22, head, 22, INK);
  for (let i = 0; i < lines; i++) line(-w / 2 + 14, -h / 2 + 46 + i * 16, w / 2 - 14 - (i % 2) * 30, -h / 2 + 46 + i * 16, 3, '#9aa3ad'); X.restore(); }
function monitor(x, y, w, h, scr = '#123', draw) { rr(x, y, w, h, 6); fs('#2b2f3a', 3); rr(x + 8, y + 8, w - 16, h - 16, 3); fs(scr, 0); if (draw) { X.save(); X.beginPath(); X.rect(x + 8, y + 8, w - 16, h - 16); X.clip(); draw(x + 8, y + 8, w - 16, h - 16); X.restore(); } line(x + w / 2, y + h, x + w / 2, y + h + 26, 8); rr(x + w / 2 - 40, y + h + 24, 80, 8, 3); fs('#2b2f3a', 2); }
function whiteboard(x, y, w, h, draw) { rr(x, y, w, h, 4); fs('#fdfdfb', 4); if (draw) draw(x, y, w, h); rr(x, y + h, w, 8, 2); fs('#aab', 2); }
function cash(x, y, n = 3) { for (let i = 0; i < n; i++) { rr(x - 30 + i * 2, y - i * 7, 60, 12, 2); fs('#7fb069', 2.5); } }
function stamp(x, y, word, u, col = '#c0392b') { if (u <= 0) return; const k = 1 + 1.4 * (1 - easeOutBack(clamp(u * 3))); X.save(); X.translate(x, y); X.rotate(-0.12); X.scale(k, k); X.globalAlpha = clamp(u * 4);
  X.font = '64px Anton'; const w = X.measureText(word).width + 40; rr(-w / 2, -44, w, 88, 10); X.lineWidth = 8; X.strokeStyle = col; X.stroke(); txt(0, 4, word, 64, col); X.restore(); }
function clockWall(x, y, r, t) { circ(x, y, r); fs('#fff', 4); line(x, y, x + Math.sin(t * 6) * r * 0.75, y - Math.cos(t * 6) * r * 0.75, 3); line(x, y, x + Math.sin(t * 0.5) * r * 0.5, y - Math.cos(t * 0.5) * r * 0.5, 5); }
function silhouette(x, y, s = 1, col = '#2b2f3a', hair = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-34, -170, 68, 120, 26); X.fillStyle = col; X.fill(); circ(0, -205, 46); X.fill(); if (hair) { rr(-52, -250, 104, 100, 34); X.fill(); } X.restore(); }
function crowd(y, n, t, col = '#20242e', seed = 1) { for (let i = 0; i < n; i++) { const x = (i + 0.5) * 1280 / n + (rnd(i + seed) - 0.5) * 30, b = Math.abs(Math.sin(twos(t) * 3 + i)) * 4; circ(x, y - 50 - b, 22); X.fillStyle = col; X.fill(); rr(x - 28, y - 30 - b, 56, 60, 18); X.fill(); } }

// ---------- places ----------
function sky(top, bot) { const g = X.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, top); g.addColorStop(1, bot); X.fillStyle = g; X.fillRect(0, 0, 1280, 720); }
function wallRoom(wall, floor, fy = 600) { X.fillStyle = wall; X.fillRect(0, 0, 1280, fy); X.fillStyle = floor; X.fillRect(0, fy, 1280, 720 - fy); line(0, fy, 1280, fy, 3); }
function windowCity(x, y, w, h, t, night = 0) { rr(x, y, w, h, 4); fs(night ? '#1d2b4a' : '#a9d6f5', 4); X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
  for (let i = 0; i < 9; i++) { const bx = x + i * w / 8 - 10, bh = 40 + rnd(i * 3) * h * 0.6; rr(bx, y + h - bh, w / 9, bh + 4, 2); fs(night ? '#2c3e66' : '#8fa8c0', 2); }
  X.restore(); line(x + w / 2, y, x + w / 2, y + h, 4); }
const BG = {
  booth(t) { X.drawImage(IMG.st_flat, 0, -5, 1280, 731); },
  school(t) { plBg('school_hills'); },
  bathroom(t) { plBg('school_bathroom'); },
  lab(t) { plBg('nvidia_lab'); txt(653, 63, 'NVIDIA', 40, GREEN); },
  sega(t) { plBg('sega_office'); },
  exchange(t) { plBg('exchange_floor');
    X.save(); X.beginPath(); X.rect(240, 80, 800, 140); X.clip();
    for (let r = 0; r < 3; r++) { const off = (t * 60 * (r % 2 ? 1 : -1)) % 400; for (let i = -1; i < 4; i++) txt(250 + i * 400 + off + 160, 108 + r * 40, ['NVDA ▲', 'AMD ▼', 'INTC ▼', 'MSFT ▲'][(i + r + 8) % 4] + ' ' + (10 + ((i * 7 + r * 3) % 90)).toFixed(2), 26, r % 2 ? '#ff6b6b' : '#7bed9f'); } X.restore(); },
  boardroom(t) { plBg('boardroom'); },
  track(t) { plBg('race_track'); },
  bedroom(t) { plBg('alex_room'); glow(930, 340, 340, 'rgba(120,190,255,A)', 0.18); },
  white_office(t) { plBg('openai_office'); },
  shop(t) { plBg('pc_shop'); },
  warehouse(t) { plBg('warehouse'); },
  fab(t) { plBg('tsmc_fab'); rr(980, 60, 260, 150, 8); fs('#ffffff', 3); X.save(); X.translate(1110, 135); ell(0, 0, 24, 56, 0.3); fs('#7cb342', 3); X.restore(); txt(1040, 85, 'TAIWAN', 22, INK); },
  map(t) { sky('#cfe8f5', '#eaf5fb'); ell(330, 380, 230, 150); fs('#b8d8a8', 4); txt(330, 380, 'USA', 48, '#3c6e47'); ell(980, 380, 230, 160); fs('#f2c6a0', 4); txt(980, 380, 'CHINA', 48, '#8a4b2a'); },
  stage(t) { ks_stage(t, { lights: 1, logo: 1, mic: false }); },
  newsroom(t) { plBg('newsroom'); },
  chat(t) { wallRoom('#f4f6f8', '#c9d1d8'); },
  racks(t) { plBg('server_hall'); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const k = i < 3 ? -1 : 1, d = (i % 3) + r * 2, x = 640 + k * (190 + d * 65), y = 210 + d * 45;
    if (Math.sin(t * 6 + i * 2 + r) > 0.2) { circ(x, y, 4); X.fillStyle = GREEN; X.fill(); } } },
};

