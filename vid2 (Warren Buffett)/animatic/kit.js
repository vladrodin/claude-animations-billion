// BUFFETT ANIMATIC KIT (21 Nov 2026) — exact NVIDIA/Heists source of truth!
// Built on 2D/Heists/kit/flat.js (rr, fs, circ, ell, line, poly, glow, tag, shadowAt, nightSky, rain, ease, lerp, clamp, easeOutBack, rnd, twos, INK...)
// and 2D/Billion Counter/kit/fig.js (fig()).
// CAST: P(lookName, {x, y=600 floor, s, f facing -1/0/1, t, pose, walk, look, eyes, mouth, L, R, holdR, rise, only})
//   wkid6 (Warren age 6), wkid11 (Warren 11), wteen (Warren 14-15), wyoung (Warren 20-39, glasses), wmid (Warren 41-65), wold (Warren 69-95, white hair + glasses)
//   doris (older sister), graham (Benjamin Graham), davidson (Lorimer Davidson), janitor, farmer, neighbor
//   stanton (Seabury Stanton), charlie (Charlie Munger), katharine (Katharine Graham), abel (Greg Abel), howard (Howard Buffett), suit, suit2
// poses: stand | wave | cheer | point | gesture | bow | nod | scrub | push | hold | holdup | slump | clap | write | arms
// seated(list, tableFn): bodies, then table, then arms over table.
// PLACES: BG.omaha_house(sunset), BG.buffett_grocery(), BG.omaha_street(), BG.nebraska_farm(), BG.omaha_office(),
//   BG.berkshire_mill(dark), BG.sees_shop(), BG.geico_hq(), BG.wall_street(), BG.exchange_floor(), BG.arena(),
//   BG.stage(), BG.lecture(), BG.boardroom(), BG.newsroom(), BG.congress(), BG.desk(), BG.bank(), BG.diner()
const GREEN = '#76b900', LIME = '#a6e35a', GOLD = '#ffd84a', RED = '#e74c3c';

const REUSE = ['wall_street', 'exchange_floor', 'keynote_arena', 'keynote_stage', 'lecture_hall', 'boardroom', 'bank_hall', 'bank_vault', 'newsroom', 'desk_topdown', 'conference_hall', 'uoft_snow', 'dennys_day'];
const BUFFETT_NEW = ['omaha_house', 'buffett_grocery', 'omaha_street', 'nebraska_farm', 'omaha_bedroom_office', 'berkshire_mill', 'sees_shop', 'geico_hq'];
const IMG = {}; let loaded = 0; const want = REUSE.length + BUFFETT_NEW.length;
for (const k of REUSE) { const im = new Image(); im.onload = im.onerror = () => loaded++; im.src = `../../vid1 (NVIDIA)/art/img/${k}.jpg`; IMG[k] = im; }
for (const k of BUFFETT_NEW) { const im = new Image(); im.onload = im.onerror = () => loaded++; im.src = `../art/img/${k}.jpg`; IMG[k] = im; }
window.platesReady = new Promise(r => { const iv = setInterval(() => { if (loaded === want) { clearInterval(iv); r(1); } }, 30); });

function plBg(name, z = 1, px = 640, py = 360, blur = 0, dim = 0, sx = 640, sy = 360) {
  const im = IMG[name]; if (!im || !im.complete || !im.naturalWidth) return;
  X.save(); if (blur) X.filter = `blur(${blur}px)`; X.translate(sx, sy); X.scale(z, z); X.translate(-px, -py);
  X.drawImage(im, -12, -7, 1304, 734); X.restore();
  if (dim) { X.fillStyle = typeof dim === 'string' ? dim : `rgba(0,0,0,${dim})`; X.fillRect(0, 0, 1280, 720); }
}

let REC = null;
const recT = (x, y, s, size, align) => { if (REC && size >= 16) REC.s.push(String(s)); };
const txt = (x, y, s, size, col = INK, align = 'center', font = 'Anton') => { X.font = `${size}px ${font}`; recT(x, y, s, size, align); X.fillStyle = col; X.textAlign = align; X.textBaseline = 'middle'; X.fillText(s, x, y); };
const otxt = (x, y, s, size, col, align = 'center', sw = 10) => { X.font = `${size}px Anton`; recT(x, y, s, size, align); X.textAlign = align; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.lineWidth = sw; X.strokeStyle = INK; X.strokeText(s, x, y); X.fillStyle = col; X.fillText(s, x, y); };
const tw = (u, a, b) => clamp((u - a) / (b - a));

// ---------- cast (fig.js looks) ----------
const LOOK = {
  wkid6:     { hair: 'side',    hairCol: '#7a5230', col: '#5b82a6', col2: '#f1e6c8', s: 0.84 },
  wkid11:    { hair: 'side',    hairCol: '#6b4728', col: '#4a6b8a', col2: '#f1e6c8', s: 0.90 },
  wteen:     { hair: 'side',    hairCol: '#6b4728', col: '#7a6248', col2: '#f3efe6', s: 0.90 },
  wyoung:    { hair: 'side',    hairCol: '#5c3d22', glasses: 1, col: '#2c3e50', col2: '#f7f5f0' },
  wmid:      { hair: 'side',    hairCol: '#8b8d94', glasses: 1, col: '#263648', col2: '#f7f5f0' },
  wold:      { hair: 'side',    hairCol: '#e4e7ec', glasses: 1, col: '#1f2d3d', col2: '#ffffff' },
  doris:     { hair: 'bob',     hairCol: '#6b4728', col: '#b56576', col2: '#f8e9ec', s: 0.84 },
  graham:    { hair: 'side',    hairCol: '#cfd4da', glasses: 1, col: '#3b424c', col2: '#f5f5f5' },
  davidson:  { hair: 'default', hairCol: '#9aa2ad', glasses: 1, col: '#2c3e50', col2: '#ffffff' },
  janitor:   { hair: 'default', hairCol: '#666a73', col: '#4a607a', col2: '#c9d6e2' },
  farmer:    { hair: 'default', hairCol: '#8a623c', col: '#4d7341', col2: '#d9c59a' },
  neighbor:  { hair: 'bob',     hairCol: '#4a3728', col: '#7d5a8a', col2: '#f4edf7' },
  stanton:   { hair: 'default', hairCol: '#bfc5ce', glasses: 1, col: '#2b2d42', col2: '#e8e8e8' },
  charlie:   { hair: 'side',    hairCol: '#d8dce2', glasses: 1, col: '#3a424d', col2: '#eef2f5' },
  katharine: { hair: 'bob',     hairCol: '#7f848c', col: '#5c3c5e', col2: '#f4eef5' },
  abel:      { hair: 'side',    hairCol: '#95a0a8', glasses: 1, col: '#25394d', col2: '#ffffff' },
  howard:    { hair: 'default', hairCol: '#c4cad0', col: '#3c4c5c', col2: '#f0f3f5' },
  suit:      { hair: 'default', hairCol: '#3a3a3a', col: '#4b525e', col2: '#ffffff' },
  suit2:     { hair: 'bob',     hairCol: '#5e3c23', col: '#3d4a5c', col2: '#ffffff' },
};

function P(k, o = {}) {
  const L0 = LOOK[k] || LOOK.wold;
  if (REC && !o.only) { const s0 = (o.s || 1) * (L0.s || 1), y0 = o.y ?? 600; REC.f.push({ x: o.x, y: y0, s: s0, head: y0 - 240 * s0 * (o.rise === 0 ? 0.8 : 1) }); }
  const s = (o.s || 1) * (L0.s || 1), x = o.x, y = o.y ?? 600, f = o.f ?? 0, side = f || 1, t = o.t ?? 0, q = twos(t), sh = y - 172 * s;
  let L = null, R = null, lean = o.lean || 0, sq = 1, eyes = o.eyes || 'dot', mouth = o.mouth ?? 'smile', drop = o.drop || 0;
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
  if (!o.only && (o.rise ?? 1) > 0.3 && !o.noShadow) shadowAt(x, y, 52 * s);
  fig({ x, y, s, f, rise: o.rise ?? 1, walk: o.walk, lean, sq, L, R, look: o.look ?? f, eyes, mouth, t: q, holdR: o.holdR, elbow: o.elbow, only: o.only, drop, seed: o.seed || x, ...L0 });
  if (p === 'arms') { X.save(); X.translate(x, y); X.scale(s, s); for (const k2 of [1, -1]) { X.save(); X.translate(0, -138 + k2 * 6); X.rotate(k2 * 0.18); rr(-44, -11, 88, 22, 11); fs(shade(L0.col), 3.5); circ(k2 * 40, 0, 9); fs(FIG.HEAD, 2.5); X.restore(); } X.restore(); }
}
function shade(c) { const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * 0.82 + 12))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join(''); }
function seated(list, tableFn) { for (const [k, o] of list) P(k, { ...o, rise: 0 }); tableFn(); for (const [k, o] of list) P(k, { ...o, rise: 0, only: 'arms' }); }

// Head centre helper for brows / sweat drops (same maths as fig())
function hp(k, o = {}) {
  const L0 = LOOK[k] || LOOK.wold, s = (o.s || 1) * (L0.s || 1), r = o.rise ?? 1, f = o.f ?? 0, side = f || 1, front = f === 0;
  const lean = (o.lean || 0) * side, hipY = lerp(-FIG.SEAT, -FIG.HIP, ease(r)) + (o.drop || 0), hipX = front ? 0 : lerp(-24 * side, 0, ease(r));
  const nx = hipX + Math.sin(lean) * FIG.TORSO, ny = hipY - Math.cos(lean) * FIG.TORSO;
  return { x: o.x + nx * s, y: (o.y ?? 600) + (ny - FIG.R + 4) * s, s, look: o.look ?? f, R: FIG.R * s };
}
function brows(h, up = 0, anger = 0) {
  for (const k of [-1, 1]) {
    const ex = h.x + (h.look * 14 + k * 18) * h.s, ey = h.y - (22 + up) * h.s;
    line(ex - k * 11 * h.s, ey - anger * 6 * h.s, ex + k * 11 * h.s, ey + anger * 5 * h.s, 3.8 * h.s);
  }
}
function sweat(x, y, s = 1, u = 0) {
  const p = ((u % 1) + 1) % 1, yy = y + p * 34 * s;
  X.save(); X.globalAlpha = 1 - p * 0.7; X.beginPath();
  X.moveTo(x, yy - 16 * s); X.quadraticCurveTo(x + 10 * s, yy + 2 * s, x, yy + 7 * s); X.quadraticCurveTo(x - 10 * s, yy + 2 * s, x, yy - 16 * s);
  fs('#8fd3ff', 2.5); X.restore();
}

// ---------- shared props ----------
function deskTable(x0, x1, ty, col = '#b88758') { rr(x0, ty, x1 - x0, 18, 4); fs(col, 3); rr(x0 + 10, ty + 18, x1 - x0 - 20, 620 - ty, 4); fs(shade(col), 3); }
function box(x, y, w, h, col, label, lc = '#fff', ls = 20) { rr(x, y, w, h, 4); fs(col, 3); if (label) txt(x + w / 2, y + h / 2, label, ls, lc); }
function paperSheet(x, y, w, h, rot = 0, lines = 4, head) {
  X.save(); X.translate(x, y); X.rotate(rot); rr(-w / 2, -h / 2, w, h, 4); fs('#fbf7ee', 3);
  if (head) txt(0, -h / 2 + 24, head, 22, INK);
  for (let i = 0; i < lines; i++) line(-w / 2 + 16, -h / 2 + 52 + i * 18, w / 2 - 16 - (i % 2) * 32, -h / 2 + 52 + i * 18, 3, '#9aa3ad');
  X.restore();
}
function cash(x, y, n = 3) { for (let i = 0; i < n; i++) { rr(x - 30 + i * 2, y - i * 7, 60, 12, 2); fs('#7fb069', 2.5); } }
function stamp(x, y, word, u, col = '#c0392b') {
  if (u <= 0) return;
  const k = 1 + 1.4 * (1 - easeOutBack(clamp(u * 3)));
  X.save(); X.translate(x, y); X.rotate(-0.12); X.scale(k, k); X.globalAlpha = clamp(u * 4);
  X.font = '60px Anton'; const w = X.measureText(word).width + 40;
  rr(-w / 2, -42, w, 84, 10); X.lineWidth = 8; X.strokeStyle = col; X.stroke(); txt(0, 4, word, 60, col); X.restore();
}
function clockWall(x, y, r, t) { circ(x, y, r); fs('#fff', 4); line(x, y, x + Math.sin(t * 6) * r * 0.75, y - Math.cos(t * 6) * r * 0.75, 3); line(x, y, x + Math.sin(t * 0.5) * r * 0.5, y - Math.cos(t * 0.5) * r * 0.5, 5); }
function crowd(y, n, t, col = '#20242e', seed = 1) {
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * 1280 / n + (rnd(i + seed) - 0.5) * 30, b = Math.abs(Math.sin(twos(t) * 3 + i)) * 4;
    circ(x, y - 50 - b, 22); X.fillStyle = col; X.fill(); rr(x - 28, y - 30 - b, 56, 60, 18); X.fill();
  }
}
function cokeBottle(x, y, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-11, -34, 22, 68, 8); fs('#3b150e', 3);
  rr(-5, -54, 10, 22, 3); fs('#3b150e', 2.5);
  rr(-11, -10, 22, 18, 2); fs('#d93829', 2);
  X.restore();
}
function drawChart(x, y, w, h, pts, color = LIME, progress = 1) {
  X.save();
  rr(x, y, w, h, 12); fs('rgba(14,18,26,0.92)', 3);
  X.strokeStyle = 'rgba(255,255,255,0.08)'; X.lineWidth = 2;
  for (let i = 1; i < 4; i++) { const gy = y + (h * i) / 4; line(x + 20, gy, x + w - 20, gy, 2, 'rgba(255,255,255,0.08)'); }
  const p = clamp(progress), segs = pts.length - 1, pos = p * segs, idx = Math.min(segs - 1, Math.floor(pos)), frac = pos - idx;
  X.beginPath();
  for (let i = 0; i <= idx; i++) {
    const px = x + 30 + (w - 60) * pts[i][0], py = y + h - 30 - (h - 60) * pts[i][1];
    if (i === 0) X.moveTo(px, py); else X.lineTo(px, py);
  }
  const lx = x + 30 + (w - 60) * lerp(pts[idx][0], pts[idx + 1][0], frac);
  const ly = y + h - 30 - (h - 60) * lerp(pts[idx][1], pts[idx + 1][1], frac);
  X.lineTo(lx, ly); X.strokeStyle = color; X.lineWidth = 8; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke();
  circ(lx, ly, 10); fs(GOLD, 3); X.restore();
}

// ---------- places (8 painted Buffett plates + 13 reused plates) ----------
const BG = {
  omaha_house: (sunset = false) => plBg('omaha_house', 1, 640, 360, 0, sunset ? 'rgba(235,120,40,0.22)' : 0),
  buffett_grocery: () => plBg('buffett_grocery'),
  omaha_street: () => plBg('omaha_street'),
  nebraska_farm: () => plBg('nebraska_farm'),
  omaha_office: () => plBg('omaha_bedroom_office'),
  berkshire_mill: (dark = false) => plBg('berkshire_mill', 1, 640, 360, 0, dark ? 0.56 : 0),
  sees_shop: () => plBg('sees_shop'),
  geico_hq: () => plBg('geico_hq'),
  wall_street: (dim = 0) => plBg('wall_street', 1, 640, 360, 0, dim),
  exchange_floor: (dim = 0) => plBg('exchange_floor', 1, 640, 360, 0, dim),
  arena: (dim = 0) => plBg('keynote_arena', 1, 640, 360, 0, dim),
  stage: (dim = 0) => plBg('keynote_stage', 1, 640, 360, 0, dim),
  lecture: (dim = 0) => plBg('lecture_hall', 1, 640, 360, 0, dim),
  boardroom: (dim = 0) => plBg('boardroom', 1, 640, 360, 0, dim),
  newsroom: (dim = 0) => plBg('newsroom', 1, 640, 360, 0, dim),
  congress: (dim = 0) => plBg('conference_hall', 1, 640, 360, 0, dim),
  desk: (dim = 0) => plBg('desk_topdown', 1, 640, 360, 0, dim),
  bank: (dim = 0) => plBg('bank_hall', 1, 640, 360, 0, dim),
  diner: (dim = 0) => plBg('dennys_day', 1, 640, 360, 0, dim),
  dark: () => { X.fillStyle = '#111620'; X.fillRect(0, 0, 1280, 720); },
};
