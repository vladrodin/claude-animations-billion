// a2: ACT II · The graphics war (shots a2_card, a2_ipo, a2_gpu, a2_3dfx, a2_peak01, a2_crash02, a2_cuda1, a2_cuda2, a2_cuda3, a2_2008). Prefix w2_.
// Sets (one look per place): w2_street (Wall Street outside the exchange), w2_floor (the exchange floor + balcony), w2_lab (the NVIDIA lab),
// w2_board (the boardroom / Jensen's office, window right), w2_shop (the game shop), w2_track (the race track), w2_chipIn (inside a chip).
// Jensen = j93 all act long.

LOOK.w2_vood = { hair: 'default', hairCol: '#5a3a22', col: '#c0392b', col2: '#f5d76e' };
LOOK.w2_nv = { hair: 'default', hairCol: '#1d1d22', col: GREEN, col2: '#ffffff' };
LOOK.w2_nv2 = { hair: 'bob', hairCol: '#3a2a1a', col: '#5f9a1a', col2: '#ffffff' };
LOOK.w2_sci = { hair: 'default', hairCol: '#6b4423', glasses: 1, col: '#f7f7f4', col2: '#7fb3d5' };
LOOK.w2_sci2 = { hair: 'bob', hairCol: '#2a2a2a', glasses: 1, col: '#f7f7f4', col2: '#c39bd3' };

// ---------- helpers ----------
const w2_H = (y, s) => y - 240 * s;                     // head centre of a standing figure
function w2_grey(g) { if (g <= 0) return; X.save(); X.globalCompositeOperation = 'saturation'; X.globalAlpha = clamp(g); X.fillStyle = '#808080'; X.fillRect(-400, -400, 2080, 1520); X.restore();
  X.save(); X.globalAlpha = 0.18 * clamp(g); X.fillStyle = '#30343c'; X.fillRect(-400, -400, 2080, 1520); X.restore(); }
function w2_confetti(t, n = 60, seed = 1, a = 1) { const q = twos(t), cols = [GOLD, GREEN, '#e74c3c', '#3498db', '#fff', '#f39c12'];
  for (let i = 0; i < n; i++) { const sp = 140 + rnd(i * 3 + seed) * 120, x = rnd(i + seed) * 1400 - 60 + Math.sin(q * 2 + i) * 24, y = ((rnd(i * 7 + seed) * 900 + q * sp) % 900) - 100;
    X.save(); X.globalAlpha = a; X.translate(x, y); X.rotate(q * 3 + i); X.scale(1, Math.abs(Math.sin(q * 5 + i)) + 0.2); X.fillStyle = cols[i % 6]; X.fillRect(-7, -4, 14, 8); X.restore(); } }
function w2_tie(x, y, s, lean = 0) { const ny = y - 186 * s; poly([[x - 6 * s, ny + 10 * s], [x + 6 * s, ny + 10 * s], [x + 9 * s, ny + 62 * s], [x, ny + 74 * s], [x - 9 * s, ny + 62 * s]]); fs('#c0392b', 2.5 * s); }
function w2_J(o) { P('j93', o); if (o.tie && (o.f ?? 0) === 0) w2_tie(o.x, o.y ?? 600, o.s || 1); }
function w2_bell(x, y, s, sw) { X.save(); X.translate(x, y); X.scale(s, s); line(0, -40, 0, 0, 5); X.rotate(sw);
  X.beginPath(); X.moveTo(-14, 0); X.quadraticCurveTo(-16, 40, -42, 64); X.lineTo(42, 64); X.quadraticCurveTo(16, 40, 14, 0); X.closePath(); fs('#d4a437', 4); circ(0, 70, 9); fs('#8a6a1f', 3); X.restore(); }
function w2_rings(x, y, u, col = GOLD) { for (let k = 0; k < 3; k++) { const p = (u + k / 3) % 1; X.save(); X.globalAlpha = 1 - p; X.lineWidth = 4; X.strokeStyle = col;
  for (const d of [-1, 1]) { X.beginPath(); X.arc(x, y, 40 + p * 70, d > 0 ? -0.6 : Math.PI - 0.6, d > 0 ? 0.6 : Math.PI + 0.6); X.stroke(); } X.restore(); } }
function w2_flag(x, y, s, t, txtS = 'VOODOO', col = '#c0392b', ph = 0) { X.save(); X.translate(x, y); X.scale(s, s); line(0, 10, 0, -90, 5, '#5a3a22');
  const q = twos(t), wv = k => Math.sin(q * 8 + k * 0.08 + ph) * 6; X.beginPath(); X.moveTo(0, -90); for (let k = 0; k <= 90; k += 10) X.lineTo(k, -90 + wv(k)); for (let k = 90; k >= 0; k -= 10) X.lineTo(k, -42 + wv(k)); X.closePath(); fs(col, 3);
  if (txtS) txt(45, -66 + wv(45), txtS, 15, '#fff'); X.restore(); }
function w2_tile(x, y, s, rot, i) { const N = ['pets.com', 'shop.com', 'mail.com', 'portal.com', 'web.com', 'NVIDIA', 'e-toys.com'], C2 = ['#e74c3c', '#9b59b6', '#3498db', '#f39c12', '#1abc9c', '#2b2f3a', '#e67e22'];
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-70, -28, 140, 56, 8); fs(C2[i % 7], 3); txt(0, 2, N[i % 7], N[i % 7] === 'NVIDIA' ? 28 : 22, N[i % 7] === 'NVIDIA' ? GREEN : '#fff'); X.restore(); }
function w2_bag(x, y, s, label = '$200M') { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-26, -96); X.quadraticCurveTo(-70, -60, -62, -20); X.quadraticCurveTo(-56, 6, 0, 6); X.quadraticCurveTo(56, 6, 62, -20); X.quadraticCurveTo(70, -60, 26, -96); X.closePath(); fs('#c9a86a', 4);
  rr(-30, -112, 60, 20, 8); fs('#a8874a', 3); line(-20, -96, 20, -96, 4); txt(0, -44, label, 30, INK); X.restore(); }
function w2_jar(x, y, s, n) { X.save(); X.translate(x, y); X.scale(s, s); for (let i = 0; i < n; i++) { ell(-24 + (i % 4) * 16, -14 - Math.floor(i / 4) * 9, 14, 5); fs('#e0b84a', 2); }
  rr(-46, -110, 92, 110, 14); X.fillStyle = 'rgba(200,230,240,.35)'; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); rr(-40, -122, 80, 16, 4); fs('#7f8c8d', 3);
  rr(-36, -84, 72, 32, 4); fs('#fbf7ee', 2.5); txt(0, -67, 'CUDA', 24, GREEN); X.restore(); }
function w2_coin(x, y, r = 16, rot = 0) { X.save(); X.translate(x, y); X.scale(Math.max(0.15, Math.abs(Math.cos(rot))), 1); circ(0, 0, r); fs('#e0b84a', 3); circ(0, 0, r * 0.65); fs(null, 2); X.restore(); }
function w2_hand(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); line(-120, 0, 0, 0, 22, INK); line(-120, 0, -4, 0, 15, '#34495e'); circ(6, 0, 22); fs(FIG.HEAD, 3); X.restore(); }

// ---------- places ----------
function w2_street(t, o = {}) {           // Wall Street: the exchange's columns centre, towers behind, steps, pavement at y 600, WALL ST sign right
  sky('#8fc9ee', '#dff1fb'); X.fillStyle = '#8fc9ee'; X.fillRect(-400, -400, 2080, 400);
  for (let i = 0; i < 10; i++) { const x = -120 + i * 160, h = 300 + rnd(i * 5 + 2) * 240, w = 120; rr(x, 600 - h, w, h + 10, 2); fs(i % 2 ? '#b8c4d0' : '#a9b6c4', 3);
    for (let r = 0; r < h / 40 - 1; r++) for (let k = 0; k < 3; k++) { X.fillStyle = '#d7e3ee'; X.fillRect(x + 14 + k * 36, 600 - h + 16 + r * 40, 20, 22); } }
  rr(320, 230, 640, 320, 2); fs('#c9c0ad', 4); poly([[300, 196], [640, 96], [980, 196]]); fs('#e8e2d2', 4); rr(310, 190, 660, 56, 3); fs('#ddd5c2', 4); txt(640, 219, 'STOCK EXCHANGE', 34, INK);
  for (let k = 0; k < 6; k++) { const x = 360 + k * 112; rr(x, 246, 44, 296, 4); fs('#f3efe4', 3); line(x + 14, 256, x + 14, 532, 2, '#d2cbbb'); line(x + 30, 256, x + 30, 532, 2, '#d2cbbb'); }
  if (o.banner) for (const bx of [416, 864]) { rr(bx - 34, 262, 68, 200, 4); fs(GREEN, 4); for (let k = 0; k < 4; k++) txt(bx, 296 + k * 44, 'NVDA'[k], 38, '#fff'); }
  for (let k = 0; k < 3; k++) { rr(300 - k * 20, 540 + k * 20, 680 + k * 40, 20, 2); fs('#d8d1c0', 3); }
  X.fillStyle = '#9aa0a6'; X.fillRect(-400, 600, 2080, 520); line(-400, 600, 1680, 600, 3); for (let x = -400; x < 1680; x += 160) line(x, 600, x - 60, 760, 2, '#868c93');
  line(1150, 600, 1150, 300, 8, '#3b4250'); rr(1070, 270, 160, 44, 6); fs('#2e7d32', 3); txt(1150, 293, 'WALL ST', 28, '#fff');
  line(140, 600, 140, 330, 8, '#3b4250'); ell(140, 322, 26, 14); fs('#3b4250', 3); glow(140, 330, 50, 'rgba(255,240,180,A)', 0.2);
}
function w2_floor(t, o = {}) {            // the exchange floor: navy room, big ticker board right, balcony with the bell left
  X.fillStyle = '#1f2a44'; X.fillRect(-400, -400, 2080, 1000); X.fillStyle = '#2a3350'; X.fillRect(-400, 600, 2080, 520); line(-400, 600, 1680, 600, 3);
  rr(440, 140, 800, 170, 8); fs('#0b0f1a', 4); X.save(); X.beginPath(); X.rect(450, 150, 780, 150); X.clip();
  for (let r = 0; r < 3; r++) { const off = (t * 70 * (r % 2 ? 1 : -1)) % 420; for (let i = -1; i < 4; i++) { const k = (i + r + 8) % 4; txt(450 + i * 420 + off + 160, 180 + r * 46, ['NVDA ▲', 'AMD ▼', 'INTC ▼', 'MSFT ▲'][k] + ' ' + (o.price && k === 0 ? o.price : (10 + ((i * 7 + r * 3) % 90)).toFixed(2)), 30, k === 0 || k === 3 ? '#7bed9f' : '#ff6b6b'); } }
  X.restore();
  for (let i = 0; i < 4; i++) { const x = 500 + i * 190; rr(x, 470, 150, 130, 6); fs('#3a4766', 3); rr(x + 20, 482, 110, 50, 3); fs('#123', 2); line(x + 30, 507, x + 70 + (i % 2) * 40, 507, 5, i % 2 ? '#ff6b6b' : '#7bed9f'); }
  rr(20, 330, 400, 26, 3); fs('#4b5878', 4); for (let k = 0; k < 7; k++) line(40 + k * 60, 330, 40 + k * 60, 270, 4, '#c9b37a'); line(30, 270, 410, 270, 6, '#c9b37a');
  rr(40, 356, 30, 244, 2); fs('#3a4766', 3); rr(370, 356, 30, 244, 2); fs('#3a4766', 3);
}
function w2_lab(t, o = {}) {              // the NVIDIA lab: cream wall, window left, NVIDIA plaque centre-left, parts shelf right, floor y 600
  wallRoom('#e8e1d4', '#9c8a73'); X.fillStyle = '#e8e1d4'; X.fillRect(-400, -400, 2080, 400); X.fillRect(-400, 0, 400, 600); X.fillRect(1280, 0, 400, 600); X.fillStyle = '#9c8a73'; X.fillRect(-400, 600, 2080, 520);
  windowCity(60, 110, 240, 200, t); rr(420, 70, 180, 44, 6); fs('#2b2f3a', 3); txt(510, 92, 'NVIDIA', 28, GREEN);
  rr(1000, 180, 220, 14, 3); fs('#8a6a4a', 3); rr(1000, 290, 220, 14, 3); fs('#8a6a4a', 3);
  for (let i = 0; i < 3; i++) { card(1040 + i * 70, 160, 0.42); chip(1040 + i * 70, 262, 0.26, i % 2 ? GREEN : '#3c5a2a'); }
  if (o.dim) { X.fillStyle = `rgba(20,24,34,${o.dim})`; X.fillRect(-400, -400, 2080, 1520); }
}
function w2_board(t, o = {}) {            // the boardroom (also Jensen's office): tan wall, chart board centre, window right with the city
  wallRoom('#d9cbb5', '#6d5a46'); X.fillStyle = '#d9cbb5'; X.fillRect(-400, -400, 2080, 400); X.fillRect(-400, 0, 400, 600); X.fillRect(1280, 0, 400, 600); X.fillStyle = '#6d5a46'; X.fillRect(-400, 600, 2080, 520);
  rr(1000, 150, 230, 300, 4); fs(o.night ? '#1d2b4a' : '#a9d6f5', 5); X.save(); X.beginPath(); X.rect(1000, 150, 230, 300); X.clip();
  for (let i = 0; i < 6; i++) { const bx = 1000 + i * 42, bh = 90 + rnd(i * 3 + 4) * 170; rr(bx, 450 - bh, 38, bh + 4, 2); fs(o.night ? '#2c3e66' : '#8fa8c0', 2);
    if (o.night) for (let r = 0; r < bh / 26 - 1; r++) if (rnd(i * 40 + r) < 0.35) { X.fillStyle = 'rgba(255,214,140,.7)'; X.fillRect(bx + 12, 460 - bh + r * 26, 10, 10); } } X.restore();
  line(1115, 150, 1115, 450, 5); rr(990, 446, 250, 14, 3); fs('#a88a68', 3);
  rr(60, 470, 70, 80, 8); fs('#c46a3a', 3); for (let i = 0; i < 5; i++) { ell(95 + (i - 2) * 16, 440 - (i % 2) * 34, 18, 40, (i - 2) * 0.3); fs('#5e9e5a', 2.5); }
  rr(330, 90, 560, 250, 6); fs('#fff', 5);
  if (o.chart !== false) { line(390, 300, 840, 300, 4); line(390, 300, 390, 150, 4); txt(615, 122, 'CUDA REVENUE', 30, INK); line(392, 297, 836, 297, 4, '#c0392b'); txt(400, 318, '0', 18, '#888', 'left'); }
  if (o.dim) { X.fillStyle = `rgba(20,24,34,${o.dim})`; X.fillRect(-400, -400, 2080, 1520); }
}
function w2_boardTable() { deskTable(180, 1100, 520, '#5a4636'); }
const W2_BOXC = ['#3498db', '#e74c3c', '#9b59b6', '#e67e22', '#16a085', GREEN, '#7f8c8d', '#c0392b'];
function w2_shop(t, o = {}) {             // the game shop: shelves of boxes left, counter + till right
  wallRoom('#f0e6d6', '#a68b6d'); X.fillStyle = '#f0e6d6'; X.fillRect(-400, -400, 2080, 400); X.fillRect(-400, 0, 400, 600); X.fillRect(1280, 0, 400, 600); X.fillStyle = '#a68b6d'; X.fillRect(-400, 600, 2080, 520);
  rr(330, 40, 300, 60, 8); fs('#2b2f3a', 3); txt(480, 71, 'GAME SHOP', 36, GOLD);
  const lab = o.gpu ?? 1;
  for (let r = 0; r < 3; r++) { const y = 210 + r * 120; for (let i = 0; i < 8; i++) { const x = 70 + i * 104, k = r * 8 + i, u = typeof lab === 'function' ? lab(k, x, y) : lab;
      rr(x, y - 82, 84, 82, 3); fs(W2_BOXC[(k * 5) % 8], 3); if (u > 0) { X.save(); X.translate(x + 42, y - 41); const sc = easeOutBack(clamp(u)); X.scale(sc, sc); txt(0, 0, 'GPU', 28, '#fff'); X.restore(); } }
    rr(50, y, 860, 14, 3); fs('#8a6a4a', 3); }
}
function w2_counter() { rr(930, 450, 340, 150, 4); fs('#8a6a4a', 4); rr(920, 440, 360, 20, 4); fs('#6d5236', 3); rr(1150, 380, 90, 62, 6); fs('#555b66', 3); rr(1160, 390, 70, 22, 3); fs('#7bed9f', 2); }
function w2_track(t, o = {}) {            // the race track: sky, stands with gamers, grass, lanes VOODOO (red, top) and NVIDIA (green, bottom)
  const sc = o.scroll || 0; sky('#9fd3f2', '#e6f4fb'); X.fillStyle = '#9fd3f2'; X.fillRect(-400, -400, 2080, 400);
  rr(-40, 210, 1360, 170, 4); fs('#7f8c8d', 4); for (let r = 0; r < 4; r++) rr(-40, 240 + r * 36, 1360, 10, 2), fs('#95a5a6', 2);
  for (let i = 0; i < 28; i++) for (let r = 0; r < 3; r++) { const x = ((i * 50 + r * 23 - sc * 0.3) % 1400 + 1400) % 1400 - 60, y = 260 + r * 36, b = Math.abs(Math.sin(twos(t) * 6 + i + r)) * 5;
    circ(x, y - b, 13); fs(['#f6f1e6', '#e8c49b', '#f6f1e6'][(i + r) % 3], 2); rr(x - 14, y + 10 - b, 28, 22, 8); fs(['#2e86ab', '#c0392b', '#8e44ad', '#16a085'][(i * 3 + r) % 4], 2);
    if ((i + r) % 3 === 0) { const wv = Math.sin(twos(t) * 8 + i) * 4; line(x + 12, y - b, x + 16, y - 40 - b, 3, '#5a3a22'); rr(x + 16, y - 40 - b + wv, 26, 16, 2); fs('#c0392b', 2); } }
  X.fillStyle = '#8fc06a'; X.fillRect(-400, 380, 2080, 90); line(-400, 380, 1680, 380, 3);
  X.fillStyle = '#c0573f'; X.fillRect(-400, 470, 2080, 80); X.fillStyle = '#6aa23f'; X.fillRect(-400, 550, 2080, 80); X.fillStyle = '#8fc06a'; X.fillRect(-400, 630, 2080, 500);
  for (const y of [470, 550, 630]) line(-400, y, 1680, y, 5, '#fff');
  for (let k = -1; k < 4; k++) { const x = ((k * 520 - sc) % 520 + 520) % 520 - 200 + k * 0; for (let j = 0; j < 4; j++) { const xx = x + j * 520 - 520; txt(xx, 512, 'VOODOO', 34, 'rgba(255,255,255,.55)'); txt(xx + 260, 592, 'NVIDIA', 34, 'rgba(255,255,255,.6)'); } break; }
}
function w2_chipIn(t) { X.fillStyle = '#0f2a1a'; X.fillRect(-400, -400, 2080, 1520); for (let i = 0; i < 22; i++) { const y = 20 + i * 34; line(-100, y, 1380, y, 2, '#1d4a2c'); }
  for (let i = 0; i < 40; i++) { const x = i * 34; line(x, -100, x, 820, 2, '#1d4a2c'); } for (let i = 0; i < 30; i++) { circ(rnd(i) * 1280, rnd(i + 3) * 720, 5); fs('#3f8a4f', 0); } }
function w2_tiny(x, y, s, col, up, t) { X.save(); X.translate(x, y); X.scale(s, s); const a = up ? -1 : 1; line(-7, -18, -14, -18 + a * 12, 3); line(7, -18, 14, -18 + a * 12, 3);
  rr(-8, -24, 16, 22, 6); fs(col, 2); line(-4, -2, -4, 6, 3); line(4, -2, 4, 6, 3); circ(0, -32, 9); fs(FIG.HEAD, 2); X.restore(); }
function w2_ticker(t, o) {                // close-up LED ticker board
  X.fillStyle = '#10141c'; X.fillRect(-400, -400, 2080, 1520); rr(80, 130, 1120, 440, 18); fs('#05070a', 6);
  X.save(); X.beginPath(); X.rect(96, 146, 1088, 408); X.clip(); X.fillStyle = 'rgba(255,255,255,.03)'; for (let x = 96; x < 1184; x += 8) X.fillRect(x, 146, 2, 408);
  const off = (t * 120) % 520; for (let i = -1; i < 4; i++) txt(150 + i * 520 - off + 260, 180, ['AMD ▼ 14.20', 'INTC ▲ 38.10', 'MSFT ▲ 61.30', 'CSCO ▼ 22.70'][(i + 4) % 4], 30, '#5a6a7a');
  o.draw(); X.restore();
}
function w2_pie(cx, cy, r, o = {}) {      // the NVIDIA pie: 8 slices. o.lift = 0..1 slice 0 lifts out; o.gone = 0..1 slices 2..7 drop away
  const n = 8; for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i * Math.PI * 2 / n, a1 = a0 + Math.PI * 2 / n, am = (a0 + a1) / 2;
    let dx = 0, dy = 0, al = 1; if (i === 0 && o.lift) { dx = Math.cos(am) * 60 * o.lift; dy = Math.sin(am) * 60 * o.lift - 70 * o.lift; }
    if (i >= 2 && o.gone) { const g = clamp(o.gone * 1.6 - (i - 2) * 0.12); dy = g * g * 520; dx = Math.cos(am) * 50 * g; al = 1 - g; }
    if (al <= 0) { X.save(); X.setLineDash([10, 10]); X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, r, a0, a1); X.closePath(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.35)'; X.stroke(); X.restore(); continue; }
    X.save(); X.globalAlpha = al; X.beginPath(); X.moveTo(cx + dx, cy + dy); X.arc(cx + dx, cy + dy, r, a0, a1); X.closePath(); fs(i % 2 ? '#5f9a1a' : GREEN, 5); X.restore();
    if (i === 0 && o.lift > 0.3) { const tx = cx + dx + Math.cos(am) * r * 0.62, ty = cy + dy + Math.sin(am) * r * 0.62; tag(tx + 190, ty + 30, '$12 A SHARE', (o.lift - 0.3) / 0.25, 30); } }
  circ(cx, cy, r * 0.28); fs('#1b1c26', 4); txt(cx, cy + 2, 'NVIDIA', r * 0.13, GREEN);
}
function w2_gfbox(x, y, s, rot, o = {}) { // the GeForce 256 box: green front, darker side; o.letters = [[ch, u], ...] stamped on the front
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  poly([[160, -110], [200, -140], [200, 90], [160, 120]]); fs('#4e7a12', 4); poly([[-160, -110], [-120, -140], [200, -140], [160, -110]]); fs('#8ccf2a', 4);
  rr(-160, -110, 320, 230, 4); fs(GREEN, 4); rr(-160, -110, 320, 44, 4); fs('#1b1c26', 3); txt(0, -88, 'NVIDIA', 26, GREEN); txt(-6, -34, 'GeForce 256', 42, '#fff');
  chip(-90, 52, 0.62, '#2f5d10'); rr(-20, 10, 168, 92, 8); fs('#5f9a1a', 3);
  if (o.letters) o.letters.forEach(([ch, u], i) => { if (u <= 0) return; const k = 1 + 1.6 * (1 - easeOutBack(clamp(u * 2.5))); X.save(); X.translate(14 + i * 50, 58); X.scale(k, k); X.globalAlpha = clamp(u * 5); otxt(0, 0, ch, 64, GOLD, 'center', 8); X.restore(); });
  X.restore();
}
function w2_laptop(x, y, s, o = {}) {      // a laptop on a surface (y = base). o.on 0..1 screen light, o.smoke, o.t
  X.save(); X.translate(x, y); X.scale(s, s); poly([[-110, 0], [110, 0], [96, -18], [-96, -18]]); fs('#9aa3ad', 3); rr(-90, -150, 180, 132, 8); fs('#3b4250', 3);
  rr(-80, -140, 160, 112, 4); fs(o.on > 0 ? `rgb(${lerp(20, 90, o.on)},${lerp(24, 150, o.on)},${lerp(30, 220, o.on)})` : '#141820', 2);
  if (o.on > 0.5) { for (let k = 0; k < 3; k++) line(-60, -118 + k * 22, 20 + k * 10, -118 + k * 22, 6, 'rgba(255,255,255,.6)'); }
  if (o.smoke) for (let i = 0; i < 6; i++) { const p = ((o.t || 0) * 0.5 + i / 6) % 1; circ(Math.sin(p * 6 + i) * 18 + 30, -24 - p * 220, 12 + p * 30); X.fillStyle = `rgba(80,80,86,${0.55 * (1 - p)})`; X.fill(); }
  X.restore(); }

// ================= a2_card =================
def('a2_card:j_hungry', c => {            // Wall Street; Jensen cracks his knuckles, looking at the exchange
  w2_street(c.t); const s = 1.1, x = 210, y = 670, sh = y - 172 * s, q = twos(c.tc), b = Math.sin(q * 14) * 6;
  shadowAt(x, y, 110); w2_J({ x, y, s, f: 1, t: c.t, look: 1, mouth: 'smile', L: [x + 40 * s, sh + 34 * s + b], R: [x + 52 * s, sh + 30 * s - b] });
  if (Math.sin(q * 14) > 0.6) for (let k = 0; k < 3; k++) { const a = -0.9 + k * 0.6; line(x + 70 * s + Math.cos(a) * 26, sh + 30 * s + Math.sin(a) * 26, x + 70 * s + Math.cos(a) * 44, sh + 30 * s + Math.sin(a) * 44, 4, GOLD); }
}, { push: [1.0, 1.05], focus: [400, 420] });

// ================= a2_ipo =================
def('a2_ipo:exchange_wide', c => {        // the floor; Jensen on the balcony rings the bell
  w2_floor(c.t); const s = 0.62, x = 210, y = 330, ring = c.tc > 1.0, q = twos(c.tc), hit = ring ? Math.sin(q * 16) : 0;
  shadowAt(x, y, 80); w2_J({ x, y, s, f: 1, t: c.t, mouth: ring ? 'o' : 'smile', eyes: ring ? 'wide' : 'dot', R: [330 + hit * 8, 236 + hit * 6], holdR: (hx, hy) => { line(hx, hy, hx + 22, hy - 18, 5, '#8a6a1f'); circ(hx + 26, hy - 22, 9); fs('#5a3a22', 2.5); } });
  w2_bell(360, 200, 0.75, ring ? Math.sin(q * 16) * 0.25 : 0); if (ring) w2_rings(360, 240, (c.tc * 2) % 1);
  const tr = [[520, 'suit'], [650, 'staff'], [780, 'suit2'], [910, 'staff2'], [1040, 'suit'], [1170, 'staff']];
  tr.forEach(([tx, k], i) => P(k, { x: tx, y: 640, s: 0.66, f: i % 2 ? -1 : 0, t: c.t + i, look: -0.6, pose: c.since('public') > 0 ? 'cheer' : 'stand', seed: i * 7 }));
  tag(700, 380, 'JANUARY 1999', c.since('January') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a2_ipo:pie', c => {                  // an NVIDIA pie; one slice lifts off with a price tag
  X.fillStyle = '#1f2a44'; X.fillRect(-400, -400, 2080, 1520); for (let i = 0; i < 12; i++) line(-100, 60 * i, 1400, 60 * i - 200, 30, 'rgba(255,255,255,.025)');
  w2_pie(600, 370, 210, { lift: ease(clamp(c.since('buy') / 0.6)) });
}, { push: [1.0, 1.05], focus: [600, 360] });
def('a2_ipo:ticker', c => {               // close on the ticker: NVDA $12.00 up
  w2_ticker(c.t, { draw: () => { const u = clamp(c.since('twelve') / 0.4); otxt(330, 370, 'NVDA', 130, '#ffffff', 'center', 10);
    const p = u < 1 ? (Math.floor(rnd(Math.floor(c.t * 12)) * 9000) / 100).toFixed(2) : '12.00'; txt(760, 370, '$' + p, 130, '#7bed9f');
    if (u >= 1) { const b = Math.sin(twos(c.tc) * 10) * 6; poly([[1060, 330 + b], [1110, 400 + b], [1010, 400 + b]]); fs('#7bed9f', 0); glow(760, 370, 360, 'rgba(123,237,159,A)', 0.18); }
    for (let i = 0; i < 14; i++) { const yy = 520 - Math.min(i, 14 * u) * 6 - Math.sin(i) * 8; circ(200 + i * 62, yy, 6); fs('#7bed9f', 0); } } });
}, { push: [1.0, 1.06], focus: [640, 370] });
def('a2_ipo:floor_cheer', c => {          // traders' arms go up; confetti
  w2_floor(c.t, { price: '12.00' }); w2_bell(360, 200, 0.75, Math.sin(twos(c.tc) * 16) * 0.12); w2_J({ x: 210, y: 330, s: 0.62, f: 1, t: c.t, pose: 'cheer' });
  const tr = [[470, 'staff2', 0.86], [620, 'suit', 0.9], [770, 'staff', 0.86], [920, 'suit2', 0.9], [1070, 'suit', 0.86], [1210, 'staff', 0.9]];
  tr.forEach(([tx, k, s], i) => { const up = c.tc > 0.1 + i * 0.06; shadowAt(tx, 660, 90 * s); P(k, { x: tx, y: 660, s, f: 0, t: c.t + i * 0.3, pose: up ? 'cheer' : 'stand', seed: i * 11 }); });
  w2_confetti(c.t, 70, 3);
}, { push: [1.02, 1.06], focus: [700, 400] });
def('a2_ipo:j_glance', c => {             // Jensen at the balcony rail glances up toward the counter
  w2_floor(c.t, { price: '12.00' }); const s = 1.35, x = 420, y = 660, g = ease(clamp(c.since('counter') / 0.4));
  w2_J({ x, y, s, f: 1, t: c.t, look: lerp(0.2, 1, g), lean: -0.12 * g, mouth: g > 0.5 ? 'smile' : 'flat', eyes: c.since('billion') > 0 ? 'wide' : 'dot' });
  rr(-100, 520, 1480, 26, 4); fs('#c9b37a', 4); for (let k = 0; k < 12; k++) line(-60 + k * 130, 546, -60 + k * 130, 720, 8, '#c9b37a');
  if (g > 0) { X.save(); X.globalAlpha = g; X.setLineDash([12, 12]); line(x + 120, w2_H(y, s) - 40, 900, 150, 4, GOLD); X.restore(); }
}, { push: [1.0, 1.04], focus: [520, 360] });

// ================= a2_gpu =================
function w2_gfDark(t) { X.fillStyle = '#121620'; X.fillRect(-400, -400, 2080, 1520); glow(640, 340, 520, 'rgba(118,185,0,A)', 0.22); ell(640, 590, 330, 40); X.fillStyle = 'rgba(0,0,0,.4)'; X.fill(); }
def('a2_gpu:gf_box', c => {               // the GeForce 256 box spins in
  w2_gfDark(c.t); const u = clamp(c.tc / 1.2), e = easeOutBack(u); w2_gfbox(640, 360, lerp(0.2, 1.3, e), lerp(-Math.PI * 2, 0, ease(u)) + Math.sin(twos(c.tc) * 1.6) * 0.03 * u);
  if (u >= 1) for (let k = 0; k < 4; k++) { const a = c.t * 0.6 + k * Math.PI / 2; glint(640 + Math.cos(a) * 310, 360 + Math.sin(a) * 220, 1.4, c.t); }
  tag(260, 170, '1999', c.since('1999') / 0.35, 34); tag(1000, 560, 'GEFORCE 256', c.since('GeForce') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [640, 360] });
def('a2_gpu:gpu_letters', c => {          // G, P, U stamp onto the box one by one
  w2_gfDark(c.t); const tG = c.since('world'), tP = c.since('first', c.w('world')), tU = c.since('GPU'), sh = [tG, tP, tU].map(v => v > 0 && v < 0.15 ? (1 - v / 0.15) * 8 : 0).reduce((a, b) => a + b);
  w2_gfbox(640 + (rnd(Math.floor(c.t * 24)) - 0.5) * sh, 360, 1.7, 0, { letters: [['G', tG / 0.4], ['P', tP / 0.4], ['U', tU / 0.4]] });
}, { push: [1.0, 1.04], focus: [700, 420] });
def('a2_gpu:gpu_spell', c => {            // the letters unfold into GRAPHICS PROCESSING UNIT
  w2_gfDark(c.t); w2_gfbox(1080, 470, 0.7, 0.05, { letters: [['G', 1], ['P', 1], ['U', 1]] });
  const W = [['G', 'RAPHICS', 'graphics'], ['P', 'ROCESSING', 'processing'], ['U', 'NIT', 'unit']];
  W.forEach(([a, rest, wd], i) => { const y = 180 + i * 130, u = ease(clamp((c.since(wd) + 0.15) / 0.45)); otxt(180, y, a, 110, GOLD, 'left', 10);
    X.save(); X.beginPath(); X.rect(240, y - 80, 760 * u, 160); X.clip(); otxt(250, y, rest, 110, '#ffffff', 'left', 10); X.restore(); });
}, { push: [1.0, 1.03], focus: [600, 330] });
def('a2_gpu:old_chips', c => {            // a museum shelf of older chips, each doodling a picture
  wallRoom('#e9e2d0', '#a07a52'); X.fillStyle = '#e9e2d0'; X.fillRect(-400, -400, 2080, 400); rr(360, 40, 560, 56, 6); fs('#2b2f3a', 3); txt(640, 69, 'CHIP MUSEUM', 34, '#e9e2d0');
  for (let i = 0; i < 4; i++) { const x = 220 + i * 280, p = clamp((c.tc - i * 0.25) / 2.6);
    rr(x - 100, 150, 200, 160, 4); fs('#fffdf6', 6); rr(x - 112, 138, 224, 184, 6); X.lineWidth = 10; X.strokeStyle = '#b08d57'; X.stroke();
    X.save(); X.beginPath(); X.rect(x - 96, 154, 192, 152); X.clip(); X.lineWidth = 5; X.strokeStyle = ['#2b6cb0', '#c0392b', '#27ae60', '#8e44ad'][i]; X.beginPath();
    const pts = [[[-60, 50], [-60, -10], [0, -50], [60, -10], [60, 50], [-60, 50]], [[-70, 40], [-40, 10], [40, 10], [70, 40], [-70, 40]], [[0, -50], [0, 50], [-50, 0], [50, 0]], [[-60, 40], [-20, -40], [20, 30], [60, -30]]][i];
    const n = pts.length - 1, upto = p * n; for (let k = 0; k <= Math.floor(upto) && k <= n; k++) { const [px, py] = pts[k]; k ? X.lineTo(x + px, 230 + py) : X.moveTo(x + px, 230 + py); }
    if (upto < n) { const k = Math.floor(upto), f = upto - k, [ax, ay] = pts[k], [bx, by] = pts[k + 1]; X.lineTo(x + lerp(ax, bx, f), 230 + lerp(ay, by, f)); } X.stroke();
    if (i === 3) { circ(x - 50, 190, 16); fs('#f1c40f', 3); } X.restore();
    const pk = pts[Math.min(n, Math.floor(upto) + 1)], pe = upto < n ? [lerp(pts[Math.floor(upto)][0], pk[0], upto % 1), lerp(pts[Math.floor(upto)][1], pk[1], upto % 1)] : pts[n];
    line(x + 40, 470, x + pe[0], 230 + pe[1], 3, '#555'); circ(x + pe[0], 230 + pe[1], 5); fs(INK, 0);
    rr(x - 70, 470, 140, 130, 4); fs('#d8cfba', 4); rr(x - 80, 456, 160, 20, 3); fs('#c4b99e', 3); chip(x, 420, 0.42, ['#7f8c8d', '#95a5a6', '#a67c52', '#6c7a89'][i]);
    rr(x - 40, 520, 80, 34, 3); fs('#fffdf6', 2.5); line(x - 26, 532, x + 26, 532, 2, '#999'); line(x - 26, 542, x + 14, 542, 2, '#999'); }
  for (let i = 0; i < 3; i++) { const x = 360 + i * 280; X.beginPath(); X.moveTo(x - 60, 520); X.quadraticCurveTo(x, 560, x + 60, 520); X.lineWidth = 6; X.strokeStyle = '#a3263a'; X.stroke(); }
}, { push: [1.0, 1.05], focus: [640, 340] });
def('a2_gpu:gpu_stamp', c => {            // a stamp prints GPU on a box
  X.fillStyle = '#7a5a3a'; X.fillRect(-400, -400, 2080, 1520); for (let i = 0; i < 9; i++) line(-100, 90 * i, 1400, 90 * i, 3, '#6a4c30');
  rr(330, 250, 620, 380, 6); fs('#3498db', 5); rr(330, 250, 620, 60, 6); fs('#1b1c26', 3); txt(640, 280, 'GRAPHICS CARD', 30, '#fff');
  const v = c.since('word'), down = v < 0 ? clamp(1 + v / 0.35) : 1 - clamp((v - 0.15) / 0.4), hy = lerp(-160, 330, ease(down));
  if (v > 0) { X.save(); X.translate(640, 450); X.rotate(-0.08); X.globalAlpha = clamp(v * 6); otxt(0, 0, 'GPU', 170, '#c0392b', 'center', 0); X.lineWidth = 12; X.strokeStyle = '#c0392b'; rr(-200, -100, 400, 200, 16); X.stroke(); X.restore();
    if (v < 0.3) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(640 + Math.cos(a) * 240, 450 + Math.sin(a) * 140, 640 + Math.cos(a) * (270 + v * 200), 450 + Math.sin(a) * (160 + v * 120), 5, GOLD); } }
  X.save(); X.translate(640, hy); rr(-210, 0, 420, 60, 10); fs('#5a3a22', 4); rr(-50, -120, 100, 120, 16); fs('#8a5a33', 4); ell(0, -140, 80, 40); fs('#8a5a33', 4); X.restore();
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a2_gpu:shop_gpu', c => {             // a shop where every box now says GPU
  w2_shop(c.t, { gpu: (k, x, y) => (c.tc - (x / 1280) * 0.7 - (y - 210) / 1000) / 0.3 }); w2_counter();
  shadowAt(1050, 640, 110); P('gamer', { x: 1050, y: 640, s: 0.95, f: -1, t: c.t, pose: 'point', eyes: 'wide', mouth: 'o' });
}, { push: [1.0, 1.04], focus: [560, 330] });

// ================= a2_3dfx =================
function w2_fan(x, bench, s, k, t, seed, flag = 1) { const y = bench + 58 * s, q = twos(t);
  P(k, { x, y, s, f: 0, rise: 0, t, mouth: 'o', eyes: 'wide', seed, R: [x + 46 * s, y - 210 * s + Math.sin(q * 9 + seed) * 14 * s], L: [x - 40 * s, y - 120 * s],
    holdR: flag ? (hx, hy) => w2_flag(hx, hy + 10 * s, s * 1.1, t, 'VOODOO', '#c0392b', seed) : null }); }
def('a2_3dfx:stands', c => {              // gamers in the stands wave Voodoo flags
  sky('#9fd3f2', '#e6f4fb'); X.fillStyle = '#9fd3f2'; X.fillRect(-400, -400, 2080, 400);
  rr(-100, 140, 1480, 600, 4); fs('#7f8c8d', 4);
  const rows = [[250, 0.62, ['staff', 'gamer', 'staff2', 'bro', 'gamer', 'staff', 'staff2', 'gamer']], [400, 0.74, ['gamer', 'staff2', 'staff', 'gamer', 'bro', 'staff2']], [560, 0.88, ['staff', 'gamer', 'staff2', 'gamer', 'bro']]];
  rows.forEach(([bench, s, ks], r) => { ks.forEach((k, i) => { const x = (i + 0.5) * 1280 / ks.length + (r % 2) * 40 - 20; w2_fan(x, bench, s, k, c.t + i * 0.2 + r, i * 5 + r * 3, (i + r) % 2 === 0 || r === 2); });
    rr(-100, bench + 40 * s, 1480, 24, 3); fs('#95a5a6', 3); rr(-100, bench + 40 * s + 24, 1480, 200, 0); fs('#7f8c8d', 3); });
  tag(640, 110, '3DFX FANS', c.since('3dfx') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a2_3dfx:track_wide', c => {          // two lanes; the Voodoo runner ahead waves to the crowd, NVIDIA runner behind
  const sc = twos(c.tc) * 260; w2_track(c.t, { scroll: sc }); X.save(); X.translate(-sc, 0);
  shadowAt(760 + sc, 540, 70); P('w2_vood', { x: 760 + sc, y: 540, s: 0.62, f: 1, walk: 1, t: c.t, look: 0, mouth: 'smile', R: [760 + sc + 46 + Math.sin(twos(c.t) * 9) * 10, 540 - 0.62 * 290], holdR: null });
  card(760 + sc - 20, 540 - 100, 0.3);
  shadowAt(420 + sc, 620, 80); P('w2_nv', { x: 420 + sc, y: 620, s: 0.7, f: 1, walk: 1, lean: 0.15, t: c.t, mouth: 'flat', R: [420 + sc + 50, 620 - 140], holdR: (hx, hy) => chip(hx, hy, 0.2) });
  X.restore();
}, { push: [1.3, 1.36], focus: [600, 520] });
def('a2_3dfx:relay', c => {               // NVIDIA runners hand off a new chip baton; tag EVERY 6 MONTHS
  const sc = twos(c.tc) * 300, hand = c.since('chip'); w2_track(c.t, { scroll: sc }); X.save(); X.translate(-sc, 0);
  const s = 1.1, y = 640, x1 = lerp(220, 560, ease(clamp(c.tc / 1.0))) - Math.max(0, hand) * 120, x2 = 700 + Math.max(0, hand) * 160, has2 = hand > 0;
  const baton = (hx, hy) => { chip(hx, hy, 0.34, has2 ? '#a6e35a' : GREEN); };
  shadowAt(x1 + sc, y, 120); P('w2_nv', { x: x1 + sc, y, s, f: 1, walk: 1, lean: 0.12, t: c.t, mouth: 'smile', R: has2 ? null : [x1 + sc + 80 * s, y - 172 * s + 20], holdR: has2 ? null : baton });
  shadowAt(x2 + sc, y, 120); P('w2_nv2', { x: x2 + sc, y, s, f: 1, walk: 1, lean: 0.1, t: c.t, look: has2 ? 1 : -0.6, mouth: 'smile', L: has2 ? null : [x2 + sc - 70 * s, y - 172 * s + 26], R: has2 ? [x2 + sc + 60 * s, y - 172 * s - 10] : null, holdR: has2 ? baton : null });
  X.restore(); if (has2 && hand < 0.3) glow(630, 420, 120, 'rgba(255,216,74,A)', 0.6 * (1 - hand / 0.3));
  tag(640, 150, 'EVERY 6 MONTHS', c.since('every') / 0.35, 38);
}, { push: [1.0, 1.03], focus: [640, 400] });
def('a2_3dfx:voodoo_tired', c => {        // the Voodoo runner panting, falling behind
  const sc = twos(c.tc) * 90; w2_track(c.t, { scroll: sc * 2 }); const s = 1.9, y = 840, x = 560, q = twos(c.tc);
  const pass = c.since("can't"); if (pass > 0 && pass < 1.2) { const px = lerp(-200, 1500, pass / 1.2); P('w2_nv', { x: px, y: 640, s: 0.9, f: 1, walk: 1, lean: 0.2, t: c.t }); for (let k = 0; k < 5; k++) line(px - 120 - k * 40, 420 + k * 30, px - 300 - k * 40, 420 + k * 30, 4, 'rgba(255,255,255,.8)'); }
  P('w2_vood', { x: x + sc * 0.2, y, s, f: 1, walk: 1, lean: 0.3 + Math.sin(q * 6) * 0.04, t: c.t, eyes: 'shut', mouth: 'o', drop: Math.abs(Math.sin(q * 6)) * 6 });
  const hx = x + sc * 0.2 + 70, hy = w2_H(y, s) + 30; for (let k = 0; k < 3; k++) { const p = (c.tc * 1.4 + k / 3) % 1; X.save(); X.globalAlpha = 1 - p; X.translate(hx + 60 + p * 40, hy - 70 + p * 80); ell(0, 0, 7, 11); fs('#7fc8f8', 2); X.restore(); }
  for (let k = 0; k < 2; k++) { const p = (c.tc * 2 + k / 2) % 1; X.save(); X.globalAlpha = 1 - p; ell(hx + 90 + p * 60, hy + 40, 14 + p * 20, 9 + p * 10); X.fillStyle = '#fff'; X.fill(); X.restore(); }
}, { push: [1.0, 1.03], focus: [600, 400] });
function w2_xbox(x, y, s, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-90, -60, 180, 120, 18); fs('#2c2c2c', 4); circ(0, -6, 36); fs('#1b1b1b', 3); circ(0, -6, 26); fs(GREEN, 3); line(-12, -18, 12, 6, 6, '#1b1b1b'); line(12, -18, -12, 6, 6, '#1b1b1b'); txt(0, 44, 'XBOX', 22, '#ddd'); X.restore(); }
def('a2_3dfx:xbox', c => {                // an Xbox drops from the sky onto NVIDIA's lane
  const sc = twos(c.tc) * 200; w2_track(c.t, { scroll: sc }); const v = c.since('Microsoft') - 0.3, land = 1.1, u = clamp(v / land), yb = lerp(-200, 560, u * u), bnc = v > land ? Math.abs(Math.sin((v - land) * 9)) * 30 * Math.max(0, 1 - (v - land) * 1.5) : 0;
  shadowAt(860, 600, lerp(40, 220, u)); w2_xbox(860, yb - bnc, 1.3, u < 1 ? (1 - u) * 0.6 : 0);
  if (v > land && v < land + 0.6) { const p = (v - land) / 0.6; for (let k = 0; k < 6; k++) { const a = Math.PI + k * Math.PI / 5; circ(860 + Math.cos(a) * (140 + p * 90), 600 + Math.sin(a) * 30 * p, 22 * (1 - p)); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); } }
  X.save(); X.translate(-sc, 0); shadowAt(420 + sc, 620, 80); P('w2_nv', { x: 420 + sc, y: 620, s: 0.7, f: 1, walk: 1, lean: 0.12, t: c.t, look: 1, eyes: v > land ? 'wide' : 'dot', mouth: v > land ? 'o' : 'smile' });
  shadowAt(300 + sc, 540, 60); P('w2_vood', { x: 300 + sc, y: 540, s: 0.62, f: 1, walk: 1, lean: 0.25, t: c.t, eyes: 'down', mouth: 'flat' }); X.restore();
  tag(240, 160, '2000', c.tc / 0.35, 34); if (v > land) tag(860, 330, 'MICROSOFT PICKS NVIDIA', (v - land) / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 450] });
function w2_finishLine(t) { line(950, 640, 950, 300, 8, '#555'); rr(940, 270, 20, 30, 3); fs('#555', 2); for (let i = 0; i < 2; i++) for (let k = 0; k < 16; k++) { X.fillStyle = (i + k) % 2 ? '#fff' : INK; X.fillRect(950 - 8 + i * 8, 470 + k * 10, 8, 10); }
  rr(860, 230, 300, 50, 6); fs('#fff', 3); for (let k = 0; k < 15; k++) { X.fillStyle = k % 2 ? INK : '#fff'; X.fillRect(866 + k * 19, 236, 19, 19); X.fillStyle = k % 2 ? '#fff' : INK; X.fillRect(866 + k * 19, 255, 19, 19); } }
def('a2_3dfx:finish', c => {              // Jensen at the finish line; the Voodoo runner sits down
  w2_track(c.t, { scroll: 0 }); w2_finishLine(c.t); const sd = ease(clamp((c.since('finished') + 0.5) / 0.7)), vx = 560;
  w2_flag(vx - 110, 556, 0.8, 0, 'VOODOO', '#c0392b'); X.save(); X.translate(vx - 110, 556); X.restore();
  shadowAt(vx, 548 + 40 * sd, 80); P('w2_vood', { x: vx, y: 540 + 40 * sd, s: 0.72, f: 1, rise: 1 - sd, t: c.t, eyes: 'down', mouth: 'flat', lean: 0.2 * (1 - sd) });
  shadowAt(1060, 622, 90); w2_J({ x: 1060, y: 620, s: 0.78, f: 0, t: c.t, look: -0.7, mouth: 'smile', pose: 'arms' });
  shadowAt(1180, 622, 80); P('w2_nv', { x: 1180, y: 620, s: 0.7, f: -1, t: c.t, pose: 'cheer' });
  tag(320, 160, 'DECEMBER 2000', c.since('December') / 0.35, 32);
}, { push: [1.0, 1.04], focus: [800, 450] });
def('a2_3dfx:flag_fold', c => {           // Jensen picks up the Voodoo flag, folds it and tucks it into his pocket
  w2_track(c.t, { scroll: 0 }); const s = 1.9, x = 560, y = 330 + 240 * s, sh = y - 172 * s, up = ease(clamp(c.tc / 0.4)), fo = clamp((c.tc - 0.4) / 0.9), steps = Math.floor(fo * 4);
  const w = 230 / Math.pow(1.8, steps), h = 130 / Math.pow(1.35, steps), pk = ease(clamp((c.tc - 1.35) / 0.45)), px = x + 22 * s, py = sh + 8 * s;
  const fx = lerp(x - 20, px, pk), fy = lerp(lerp(800, sh + 60 * s, up), py - 4, pk);
  w2_J({ x, y, s, f: 0, t: c.t, look: 0.2, eyes: 'down', mouth: pk > 0.5 ? 'smile' : 'flat', L: pk > 0.3 ? null : [fx - w / 2, fy], R: [fx + (pk > 0.3 ? 10 : w / 2), fy - (pk > 0.3 ? h / 2 : 0)] });
  X.save(); X.translate(fx, fy); X.rotate((1 - up) * 0.4); rr(-w / 2, -h / 2, w, h, 3); fs('#c0392b', 4); if (steps < 1) txt(0, 0, 'VOODOO', 40, '#fff');
  for (let k = 1; k <= steps; k++) line(-w / 2 + 4, -h / 2 + k * h / (steps + 1), w / 2 - 4, -h / 2 + k * h / (steps + 1), 2.5, '#8e2a1f'); X.restore();
  rr(px - 26, py, 52, 44, 5); fs('#2c3e50', 3); line(px - 22, py + 7, px + 22, py + 7, 2, '#1f2d3a');
}, { push: [1.0, 1.03], focus: [600, 380] });

// ================= a2_peak01 =================
def('a2_peak01:street_crowd', c => {      // Jensen in a suit on the steps waves to a crowd
  w2_street(c.t, { banner: 1 }); shadowAt(640, 542, 90); w2_J({ x: 640, y: 540, s: 0.78, f: 0, t: c.t, pose: 'wave', mouth: 'smile', tie: 1 });
  for (let i = 0; i < 16; i++) { const x = (i + 0.5) * 80, b = Math.abs(Math.sin(twos(c.t) * 5 + i)) * 8, up = i % 3 === 0; circ(x, 640 - b, 26); fs('#20242e', 0); rr(x - 32, 662 - b, 64, 90, 22); fs('#20242e', 0);
    if (up) { line(x + 18, 670 - b, x + 30, 600 - b + Math.sin(twos(c.t) * 9 + i) * 8, 10, '#20242e'); } }
  w2_confetti(c.t, 40, 5);
}, { push: [1.0, 1.05], focus: [640, 400] });
def('a2_peak01:j_wave', c => {            // close on Jensen waving, confetti falling
  w2_street(c.t, { banner: 1 }); const s = 2.1, x = 560, y = 330 + 240 * s;
  w2_J({ x, y, s, f: 0, t: c.t, look: 0.15, mouth: 'smile', eyes: c.since('six') > 0 ? 'wide' : 'dot', R: [x + 150 * s * 0.5 + 40, y - 172 * s - 110 + Math.sin(twos(c.t) * 9) * 20], tie: 1 });
  w2_confetti(c.t, 70, 9);
}, { push: [1.0, 1.04], focus: [560, 340] });

// ================= a2_crash02 =================
function w2_bubble(cx, cy, r, t, pop) {   // the dot-com bubble with logos inside; pop = seconds since it popped (<0 = whole)
  const q = twos(t);
  for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3, rr0 = i === 5 ? 0 : r * 0.55, bx = cx + Math.cos(a) * rr0 + Math.sin(q * 1.3 + i) * 8, by = cy + Math.sin(a) * rr0 * 0.8 + Math.cos(q * 1.1 + i) * 8;
    if (pop < 0) w2_tile(bx, by, 0.9, Math.sin(q + i) * 0.1, i); else { const d = Math.max(0, pop - i * 0.05), gy = 552 + (i % 3) * 18, y = Math.min(gy, by + d * d * 700), fl = y >= gy; w2_tile(bx + Math.min(d, 0.8) * (i - 3) * 40, y, 0.9, fl ? (i % 2 ? 0.25 : -0.3) : d * (i % 2 ? 3 : -3), i); } }
  if (pop < 0) { const w = Math.sin(q * 3) * 8; ell(cx, cy, r + w, r - w); X.fillStyle = 'rgba(190,230,255,.22)'; X.fill(); X.lineWidth = 5; X.strokeStyle = 'rgba(255,255,255,.85)'; X.stroke();
    ell(cx - r * 0.45, cy - r * 0.5, r * 0.18, r * 0.08, -0.6); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); X.save(); X.globalAlpha = 0.35; ell(cx, cy, r + w - 10, r - w - 10); X.lineWidth = 8; X.strokeStyle = '#d6a2e8'; X.stroke(); X.restore(); }
  else if (pop < 0.5) { const p = pop / 0.5; for (let k = 0; k < 18; k++) { const a = k * Math.PI / 9; circ(cx + Math.cos(a) * r * (1 + p * 0.5), cy + Math.sin(a) * r * (1 + p * 0.5), 9 * (1 - p)); X.fillStyle = 'rgba(220,240,255,.9)'; X.fill(); }
    X.save(); X.globalAlpha = 1 - p; otxt(cx, cy - r - 10, 'POP!', 70, '#fff', 'center', 10); X.restore(); }
}
def('a2_crash02:bubble', c => {           // a giant soap bubble holds tech logos above the street
  w2_street(c.t); w2_bubble(640, 300 - Math.sin(c.tc) * 10, 230, c.t, -1); tag(640, 590, 'THE DOT-COM BOOM', c.since('dot') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a2_crash02:pop', c => {              // the bubble pops; the logos fall like loose tiles
  w2_street(c.t); w2_bubble(640, 300, 230, c.t, c.since('pops')); w2_J({ x: 1000, y: 640, s: 0.8, f: -1, t: c.t, look: -0.6, eyes: c.since('pops') > 0 ? 'wide' : 'dot', mouth: c.since('pops') > 0 ? 'o' : 'smile' }); shadowAt(1000, 642, 90);
}, { push: [1.1, 1.15], focus: [700, 330] });
def('a2_crash02:logo_bounce', c => {      // the NVIDIA logo hits the pavement and bounces
  X.fillStyle = '#c9c0ad'; X.fillRect(-400, -400, 2080, 900); for (let k = 0; k < 3; k++) { rr(-400, 330 + k * 40, 2080, 40, 2); fs('#d8d1c0', 3); }
  X.fillStyle = '#9aa0a6'; X.fillRect(-400, 450, 2080, 800); line(-400, 450, 1680, 450, 3); for (let x = -400; x < 1680; x += 220) line(x, 450, x - 120, 760, 3, '#868c93');
  w2_tile(300, 540, 1.6, 0.3, 0); w2_tile(1000, 560, 1.5, -0.2, 3); w2_tile(180, 610, 1.3, -0.5, 4);
  const v = c.tc, ground = 520, fall = 0.45; let y, rot;
  if (v < fall) { y = lerp(-120, ground, (v / fall) ** 2); rot = (1 - v / fall) * 1.2; } else { const b = v - fall; y = ground - Math.abs(Math.sin(b * 7)) * 120 * Math.exp(-b * 2.2); rot = Math.sin(b * 7) * 0.12 * Math.exp(-b * 2); }
  shadowAt(640, ground + 50, 300 - (ground - y) * 0.8); w2_tile(640, y, 2.4, rot, 5);
  if (v > fall && v < fall + 0.5) { const p = (v - fall) / 0.5; for (let k = 0; k < 8; k++) { const a = Math.PI + k * Math.PI / 7; circ(640 + Math.cos(a) * (180 + p * 120), ground + 50 + Math.sin(a) * 40 * p, 24 * (1 - p)); X.fillStyle = 'rgba(240,240,240,.9)'; X.fill(); } }
}, { push: [1.0, 1.03], focus: [640, 450] });
def('a2_crash02:j_watch', c => {          // Jensen on the pavement, hands in pockets, watching the fallen logos
  w2_street(c.t); const s = 1.2, x = 760, y = 660;
  w2_tile(420, 640, 1.1, 0.2, 0); w2_tile(250, 610, 1.0, -0.4, 2); w2_tile(1120, 630, 1.0, 0.5, 4); w2_tile(560, 680, 1.2, -0.1, 5);
  shadowAt(x, y + 2, 130); w2_J({ x, y, s, f: 0, t: c.t, look: -0.5, eyes: 'down', mouth: 'flat', L: [x - 34 * s, y - 92 * s], R: [x + 34 * s, y - 92 * s] });
  rr(x - 44 * s, y - 104 * s, 22 * s, 18 * s, 4); fs('#2c3e50', 2.5); rr(x + 22 * s, y - 104 * s, 22 * s, 18 * s, 4); fs('#2c3e50', 2.5);
  tag(380, 200, '$1.2 BILLION', c.since('one', c.w('back')) / 0.35, 30, '#7a1f1f');
}, { push: [1.0, 1.04], focus: [700, 400] });
def('a2_crash02:j_shrug', c => {          // Jensen shrugs
  w2_street(c.t); const s = 2.1, x = 640, y = 330 + 240 * s, u = Math.sin(clamp((c.tc - 0.15) / 1.0) * Math.PI), sh = y - 172 * s;
  w2_J({ x, y: y - 10 * u, s, f: 0, t: c.t, eyes: u > 0.3 ? 'shut' : 'dot', mouth: 'smile', L: [x - lerp(30, 110, u) * s, sh + lerp(80, -10, u) * s], R: [x + lerp(30, 110, u) * s, sh + lerp(80, -10, u) * s] });
}, { push: [1.0, 1.03], focus: [640, 340] });

// ================= a2_cuda1 =================
function w2_bigChip(cx, cy, size, t, cells = 10) { rr(cx - size * 0.62, cy - size * 0.45 + size * 0.0, size * 1.24, size * 0.9 + 10, 10); fs('#2c3e50', 4);
  for (let i = -6; i <= 6; i++) for (const k of [-1, 1]) { line(cx + i * size / 14, cy + k * size * 0.5, cx + i * size / 14, cy + k * size * 0.58, 5, '#c9a64a'); }
  rr(cx - size / 2, cy - size / 2, size, size, 12); fs('#1f2328', 5); const g = size * 0.84 / cells;
  for (let r = 0; r < cells; r++) for (let k = 0; k < cells; k++) { X.fillStyle = Math.sin(twos(t) * 8 + r * 1.3 + k * 0.7) > 0 ? GREEN : '#3c5a2a'; X.fillRect(cx - size * 0.42 + k * g + 1, cy - size * 0.42 + r * g + 1, g - 3, g - 3); } }
def('a2_cuda1:chip_zoom', c => {          // the camera dives into a graphics chip
  w2_lab(c.t); deskTable(160, 1120, 520, '#c79a6b'); rr(300, 300, 680, 220, 10); fs('#2c3e50', 4); for (let k = 0; k < 14; k++) rr(320 + k * 46, 520, 30, 16, 2), fs(GOLD, 2);
  w2_bigChip(640, 410, 180, c.t, 12); tag(640, 210, 'A GRAPHICS CHIP', c.since('graphics') / 0.35, 30);
}, { push: [1.0, 3.4], focus: [640, 410] });
def('a2_cuda1:workers', c => {            // thousands of tiny workers do one sum at once; one big worker does sums one at a time
  w2_chipIn(c.t); const q = twos(c.tc), beat = Math.floor(q * 2.5), up = (q * 2.5) % 1 < 0.5;
  rr(40, 140, 760, 400, 14); fs('rgba(0,0,0,.25)', 4);
  for (let r = 0; r < 9; r++) for (let k = 0; k < 22; k++) { const x = 70 + k * 33, y = 190 + r * 40; if (up) { rr(x - 9, y - 58, 18, 10, 2); fs('#a6e35a', 0); } w2_tiny(x, y, 0.85, ['#2e86ab', '#e67e22', '#9b59b6', '#16a085'][(r + k) % 4], up, c.t); }
  tag(420, 580, 'THOUSANDS AT ONCE', c.since('thousands') / 0.35, 30);
  rr(880, 420, 300, 24, 4); fs('#c79a6b', 3); rr(900, 444, 20, 156, 2); fs('#a67c52', 2); rr(1140, 444, 20, 156, 2); fs('#a67c52', 2);
  paperSheet(1060, 410, 110, 30, 0, 0); shadowAt(980, 600, 110);
  P('staff', { x: 960, y: 600, s: 0.9, f: 1, t: c.t, mouth: 'flat', R: [1040 + Math.sin(q * 10) * 10, 405] });
  const sums = ['2+3', '7+1', '4+4', '9+6', '5+2']; rr(1000, 160, 140, 70, 14); fs('#fff', 3); txt(1070, 196, sums[Math.floor(q * 0.8) % 5], 36, INK); poly([[1020, 228], [1040, 228], [1000, 260]]); fs('#fff', 0);
  tag(1070, 300, 'ONE AT A TIME', c.since('same') / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 380] });
const w2_PIX = (i, j) => { if (j >= 7) return '#6aa23f'; if (j === 6) return (i % 3 === 0) ? '#4f8a2a' : '#6aa23f'; if (i >= 6 && i <= 9 && j >= 4 && j <= 5) return j === 4 && (i === 6 || i === 9) ? '#5ab0e0' : '#e74c3c';
  if (j === 6 && (i === 6 || i === 9)) return '#222'; if (i >= 12 && i <= 13 && j >= 1 && j <= 2) return '#f1c40f'; if ((i === 2 || i === 3) && j === 2) return '#fff'; return '#5ab0e0'; };
def('a2_cuda1:pixels', c => {             // each tiny worker colours one pixel of a game frame
  w2_chipIn(c.t); const cw = 48, x0 = 640 - 8 * cw, y0 = 120, u = ease(clamp((c.tc - 0.3) / 2.4));
  rr(x0 - 14, y0 - 14, 16 * cw + 28, 9 * cw + 28, 10); fs('#1b1c26', 5);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { const x = x0 + i * cw, y = y0 + j * cw; X.fillStyle = '#2a2f3a'; X.fillRect(x, y, cw, cw);
    X.fillStyle = w2_PIX(i, j); X.fillRect(x, y + cw * (1 - u), cw, cw * u); X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = 1; X.strokeRect(x, y, cw, cw);
    if (u < 0.98) { X.save(); X.globalAlpha = 1 - u * u; w2_tiny(x + cw / 2, y + cw - 4, 0.6, '#2e86ab', Math.sin(twos(c.t) * 14 + 0.0) > 0, c.t); X.restore(); } }
  tag(640, 600, 'ONE PIXEL EACH', c.since('pixel') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a2_cuda1:j_diagram', c => {          // Jensen at the diagram; a lightbulb pops
  w2_lab(c.t); whiteboard(560, 140, 420, 300, (x, y, w, h) => { for (let r = 0; r < 5; r++) for (let k = 0; k < 8; k++) { rr(x + 30 + k * 46, y + 30 + r * 46, 34, 34, 4); fs('#d9f0b8', 2); } });
  const s = 1.15, x = 360, y = 640, b = c.since('sees'), bu = clamp(b / 0.3);
  shadowAt(x, y, 130); w2_J({ x, y, s, f: 1, t: c.t, look: b > 0 ? 0.3 : 1, eyes: b > 0 ? 'wide' : 'dot', mouth: b > 0 ? 'o' : 'flat', R: b > 0 ? [x + 50 * s, y - 230 * s] : [x + 100 * s, y - 180 * s] });
  if (b > 0) { const hy = w2_H(y, s) - 120, k = easeOutBack(bu); glow(x, hy, 160, 'rgba(255,230,120,A)', 0.5 + 0.2 * Math.sin(c.t * 10)); X.save(); X.translate(x, hy); X.scale(k, k);
    circ(0, 0, 40); fs('#ffe066', 4); rr(-18, 34, 36, 26, 4); fs('#95a5a6', 3); for (let a = 0; a < 7; a++) { const an = -Math.PI + a * Math.PI / 6; line(Math.cos(an) * 56, Math.sin(an) * 56, Math.cos(an) * 76, Math.sin(an) * 76, 5, GOLD); } X.restore(); }
}, { push: [1.0, 1.04], focus: [560, 330] });
function w2_icon(k, x, y, u) { if (u <= 0) return; const s = easeOutBack(clamp(u)); X.save(); X.translate(x, y); X.scale(s, s); circ(0, 0, 120); fs('#fff', 5);
  if (k === 0) { for (const [a, b, r] of [[-40, 10, 40], [10, -16, 52], [52, 14, 36]]) { circ(a, b, r); fs('#9fc5e8', 0); } rr(-80, 10, 170, 44, 22); fs('#9fc5e8', 0); for (let i = 0; i < 3; i++) line(-30 + i * 30, 70, -40 + i * 30, 96, 6, '#2b6cb0'); }
  if (k === 1) { X.rotate(-0.6); rr(-80, -32, 160, 64, 32); fs('#fff', 4); X.save(); X.beginPath(); X.rect(-82, -34, 82, 68); X.clip(); rr(-80, -32, 160, 64, 32); fs('#e74c3c', 4); X.restore(); }
  if (k === 2) { for (const a of [0, 1.05, 2.1]) { ell(0, 0, 86, 30, a); fs(null, 5); } circ(0, 0, 16); fs('#8e44ad', 3); }
  X.restore(); }
def('a2_cuda1:icons', c => {              // icons pop in time: a cloud, a pill, an atom
  X.fillStyle = '#fdfdfb'; X.fillRect(-400, -400, 2080, 1520); for (let i = 0; i < 20; i++) line(-100, 40 * i, 1400, 40 * i, 1.5, '#e3e8ee');
  const W = [['weather', 'WEATHER'], ['medicine', 'MEDICINE'], ['physics', 'PHYSICS']];
  W.forEach(([w, l], i) => { const u = c.since(w) / 0.35, x = 260 + i * 380; w2_icon(i, x, 330, u); tag(x, 510, l, u, 30); });
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a2_cuda1:scientist', c => {          // a scientist in a lab coat at the chip, stuck
  w2_lab(c.t); deskTable(620, 1180, 470, '#c79a6b'); monitor(700, 230, 360, 220, '#123', (x, y, w, h) => { w2_bigChip(x + w / 2, y + h / 2 + 4, 120, c.t, 8); });
  const s = 1.15, x = 440, y = 640, q = twos(c.tc), sc = c.tc > 0.6;
  shadowAt(x, y, 130); P('w2_sci', { x, y, s, f: 1, t: c.t, mouth: 'flat', eyes: 'dot', R: sc ? [x + 30 * s + Math.sin(q * 14) * 8, w2_H(y, s) - 40 * s] : [x + 90 * s, y - 170 * s] });
  if (c.tc > 0.9) { const u = easeOutBack(clamp((c.tc - 0.9) / 0.3)); X.save(); X.translate(x + 80, w2_H(y, s) - 120); X.scale(u, u); otxt(0, 0, '?', 90, GOLD, 'center', 10); X.restore(); }
  tag(880, 560, 'SCIENTIST', c.since('scientists') / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a2_cuda1:disguise', c => {           // an equation in a fake moustache, framed like a picture
  X.fillStyle = '#7b2d3a'; X.fillRect(-400, -400, 2080, 1520); for (let x = -400; x < 1680; x += 60) line(x, -400, x, 1120, 2, '#6d2633');
  rr(310, 110, 660, 420, 6); fs('#fffdf6', 0); X.lineWidth = 34; X.strokeStyle = '#c9a24a'; X.stroke(); rr(292, 92, 696, 456, 8); X.lineWidth = 4; X.strokeStyle = INK; X.stroke(); rr(328, 128, 624, 384, 2); X.lineWidth = 3; X.stroke();
  txt(640, 350, 'E = mc²', 120, '#1b1c26', 'center', 'Hand');
  const g = c.since('their') + 0.1, gu = easeOutBack(clamp(g / 0.3)); if (g > 0) { X.save(); X.translate(640, lerp(-200, 250, gu)); for (const k of [-1, 1]) { circ(k * 70, 0, 46); fs('rgba(255,255,255,.3)', 7); } line(-24, 0, 24, 0, 7); line(-116, -6, -170, -20, 6); line(116, -6, 170, -20, 6); X.restore(); }
  const m = c.since('math'), mu = easeOutBack(clamp(m / 0.3)); if (m > 0) { const wg = Math.sin(twos(c.t) * 12) * 0.08; X.save(); X.translate(640, lerp(800, 430, mu)); X.rotate(wg);
    X.beginPath(); X.moveTo(0, -10); X.bezierCurveTo(-60, -40, -150, -20, -170, 30); X.bezierCurveTo(-110, 10, -50, 20, 0, 6); X.bezierCurveTo(50, 20, 110, 10, 170, 30); X.bezierCurveTo(150, -20, 60, -40, 0, -10); fs('#3a2a1a', 4); X.restore(); }
  rr(530, 580, 220, 40, 4); fs('#c9a24a', 3); txt(640, 600, 'A PICTURE', 24, INK);
}, { push: [1.0, 1.05], focus: [640, 340] });

// ================= a2_cuda2 =================
def('a2_cuda2:banner', c => {             // Jensen pulls a cloth off the CUDA banner; tag 2006
  w2_lab(c.t); rr(380, 130, 520, 170, 10); fs(GREEN, 5); txt(640, 215, 'CUDA', 110, '#fff');
  const v = c.since('called') + 0.2, d = ease(clamp(v / 0.6)), x = 250, y = 620, s = 0.95, hx = x + 64 * s, hy = lerp(y - 210 * s, y - 150 * s, d);
  if (d < 1) { X.save(); const top = lerp(110, 520, d), h = lerp(210, 70, d); X.beginPath(); X.moveTo(360, top); for (let k = 0; k <= 10; k++) X.lineTo(360 + k * 56, top + Math.sin(k * 1.3 + c.t * 4) * 8 * (1 - d)); X.lineTo(920, top + h); for (let k = 10; k >= 0; k--) X.lineTo(360 + k * 56, top + h + Math.sin(k) * 10); X.closePath(); fs('#9aa3ad', 4); X.restore(); }
  else { ell(420, 590, 110, 24); fs('#9aa3ad', 4); }
  shadowAt(x, y, 110); w2_J({ x, y, s, f: 1, t: c.t, mouth: d > 0.5 ? 'smile' : 'flat', eyes: d > 0.5 ? 'wide' : 'dot', R: d < 1 ? [hx, hy] : [x + 70 * s, y - 250 * s] });
  if (d < 1) line(hx + 4, hy, 366, lerp(318, 586, d), 4, '#5a3a22');
  [[1000, 'staff'], [1150, 'staff2']].forEach(([sx, k], i) => { shadowAt(sx, 622, 90); P(k, { x: sx, y: 620, s: 0.85, f: -1, t: c.t + i, pose: d >= 1 ? 'clap' : 'stand', seed: i * 9 }); });
  tag(640, 380, '2006', c.since('2006') / 0.35, 40);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a2_cuda2:keyboard', c => {           // a keyboard; code flows in and the chip lights up
  X.fillStyle = '#2b2f3a'; X.fillRect(-400, -400, 2080, 1520); X.fillStyle = '#c79a6b'; X.fillRect(-400, 440, 2080, 800); line(-400, 440, 1680, 440, 4);
  rr(170, 40, 700, 380, 12); fs('#1b1c26', 5); rr(190, 60, 660, 340, 4); fs('#0f1a12', 2);
  const code = ['for each pixel:', '  colour(p)', 'for each star:', '  move(s)', 'for each cell:', '  solve(c)'], n = Math.floor(clamp(c.tc / 1.6) * code.length * 12);
  let left = n; code.forEach((l, i) => { if (left <= 0) return; const sh = l.slice(0, Math.min(l.length, left)); left -= 12; txt(220, 100 + i * 46, sh, 32, '#a6e35a', 'left', 'Hand'); });
  const on = clamp((c.tc - 1.2) / 0.5); for (let k = 0; k < 4; k++) { const p = ((c.tc * 1.5 + k / 4) % 1); if (c.tc > 0.4) { circ(lerp(870, 1000, p), 230, 8); fs('#a6e35a', 0); } }
  w2_bigChip(1080, 230, 140, on > 0 ? c.t : 0, 7); if (on <= 0) { rr(1010, 160, 140, 140, 10); X.fillStyle = 'rgba(0,0,0,.6)'; X.fill(); } else glow(1080, 230, 220, 'rgba(118,185,0,A)', 0.5 * on);
  rr(180, 470, 920, 200, 14); fs('#3b4250', 4); for (let r = 0; r < 4; r++) for (let k = 0; k < 14; k++) { const hit = rnd(Math.floor(c.t * 12) * 31 + r * 14 + k) < 0.08; rr(204 + k * 63, 490 + r * 44, 54, 36, 6); fs(hit ? '#d0d6de' : '#eef1f4', 2.5); }
  const q = twos(c.tc); w2_hand(420 + Math.sin(q * 13) * 30, 560 + Math.abs(Math.sin(q * 17)) * 14, 1.3, -0.9); w2_hand(820 + Math.cos(q * 11) * 30, 560 + Math.abs(Math.cos(q * 15)) * 14, 1.3, -2.2);
}, { push: [1.0, 1.04], focus: [640, 340] });
function w2_conveyor(t, sc, pressX = 640) {  // chips ride right; a press clicks a gold CUDA part into each as it passes pressX
  rr(-100, 470, 1480, 36, 14); fs('#555b66', 4); for (let k = 0; k < 30; k++) { const x = ((k * 60 - sc) % 1800 + 1800) % 1800 - 200; circ(x, 488, 10); fs('#7f8c8d', 2); }
  for (let k = 0; k < 6; k++) { line(k * 260 + 30, 506, k * 260 + 30, 600, 10, '#3b4250'); }
  const sp = 240; let nearest = 1e9;
  for (let i = 0; i < 9; i++) { const x = ((i * sp + sc) % (sp * 7)) - 200; nearest = Math.min(nearest, Math.abs(x - pressX)); chip(x, 440, 0.34); if (x > pressX - 4) { rr(x - 14, 426, 28, 28, 4); fs(GOLD, 2.5); } }
  const down = clamp(1 - nearest / 50); rr(pressX - 20, 120, 40, 230 + down * 50, 4); fs('#7f8c8d', 4); rr(pressX - 60, 330 + down * 50, 120, 40, 6); fs('#2c3e50', 4); txt(pressX, 350 + down * 50, 'CUDA', 22, GOLD);
  rr(pressX - 110, 60, 220, 70, 10); fs('#3b4250', 4); if (down > 0.85) { for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.5; line(pressX + Math.cos(a) * 80, 420 + Math.sin(a) * 30, pressX + Math.cos(a) * 110, 420 + Math.sin(a) * 50, 4, GOLD); } }
}
def('a2_cuda2:conveyor', c => {           // a conveyor of chips; a CUDA part clicks into each one
  w2_lab(c.t); w2_conveyor(c.t, twos(c.tc) * 200, 640); shadowAt(1130, 622, 90); P('staff', { x: 1130, y: 620, s: 0.85, f: -1, t: c.t, pose: 'nod', mouth: 'smile' });
  tag(300, 250, 'EVERY CHIP', c.since('every', c.w('builds')) / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a2_cuda2:cheap_chip', c => {         // a cheap gaming card with a small price tag; CUDA clicks in too
  X.fillStyle = '#e8e1d4'; X.fillRect(-400, -400, 2080, 1520); X.fillStyle = '#c79a6b'; X.fillRect(-400, 500, 2080, 800); line(-400, 500, 1680, 500, 4);
  card(600, 400, 4.2); const v = c.since('cheap'), u = ease(clamp(v / 0.35)); line(820, 330, 880, 230, 3, '#777'); X.save(); X.translate(900, 220); X.rotate(Math.sin(c.t * 3) * 0.1); rr(-60, -26, 120, 52, 8); fs('#fffdf3', 3); circ(-44, 0, 6); fs('#ddd', 2); txt(10, 2, 'CHEAP', 26, '#c0392b'); X.restore();
  X.save(); X.translate(600, lerp(-80, 400, u)); rr(-40, -40, 80, 80, 8); fs(GOLD, 4); txt(0, 2, 'CUDA', 22, INK); X.restore();
  if (v > 0.35 && v < 0.75) { const p = (v - 0.35) / 0.4; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(600 + Math.cos(a) * (70 + p * 40), 400 + Math.sin(a) * (70 + p * 40), 600 + Math.cos(a) * (100 + p * 60), 400 + Math.sin(a) * (100 + p * 60), 5, GOLD); } otxt(760, 560, 'CLICK', 44, GOLD, 'center', 8); }
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a2_cuda2:cash_bin', c => {           // cash falls off the end of the conveyor into a bin
  w2_lab(c.t); X.save(); X.translate(-500, 0); w2_conveyor(c.t, twos(c.tc) * 200, 1500); X.restore();
  rr(760, 420, 300, 180, 10); fs('#7f8c8d', 4); rr(740, 404, 340, 24, 6); fs('#5d6168', 4);
  for (let i = 0; i < 12; i++) { const p = ((c.tc * 0.9 + i / 12) % 1), x = lerp(740, 900 + (i % 4) * 20, p) - 120 * (1 - p) * 0, y = 470 - 40 + p * p * 40 - Math.sin(p * Math.PI) * 120 * 0.6 + p * 0;
    X.save(); X.translate(lerp(700, 860 + (i % 5) * 30, p), lerp(440, 410, p) + p * p * 40 - Math.sin(p * Math.PI) * 90); X.rotate(p * 5 + i); rr(-34, -12, 68, 24, 3); fs('#7fb069', 2.5); circ(0, 0, 6); fs('#5a8a4a', 0); X.restore(); }
  cash(870, 410, 3); cash(950, 412, 2);
  tag(900, 220, 'A FORTUNE', c.since('fortune') / 0.35, 36);
}, { push: [1.0, 1.04], focus: [700, 380] });

// ================= a2_cuda3 =================
def('a2_cuda3:lab_hug', c => {            // two scientists hug a CUDA card
  w2_lab(c.t); const s = 1.1, y = 640, cx = 640, cy = y - 150 * s, hg = ease(clamp(c.tc / 0.5));
  shadowAt(cx, y, 300); P('w2_sci', { x: lerp(470, 540, hg), y, s, f: 1, t: c.t, eyes: 'shut', mouth: 'smile', R: [cx - 30, cy], L: [cx - 10, cy + 30] });
  P('w2_sci2', { x: lerp(810, 740, hg), y, s, f: -1, t: c.t, eyes: 'shut', mouth: 'smile', R: [cx + 30, cy], L: [cx + 10, cy + 30] });
  card(cx, cy - 10, 1.0); txt(cx, cy - 10, 'CUDA', 20, GOLD);
  for (let k = 0; k < 4; k++) { const p = (c.tc * 0.8 + k / 4) % 1, hx = cx + Math.sin(k * 2 + p * 4) * 80, hy = cy - 160 - p * 160; X.save(); X.globalAlpha = 1 - p; X.translate(hx, hy); X.scale(1 + p * 0.5, 1 + p * 0.5);
    X.beginPath(); X.moveTo(0, 10); X.bezierCurveTo(-26, -8, -12, -26, 0, -12); X.bezierCurveTo(12, -26, 26, -8, 0, 10); fs('#e74c3c', 2.5); X.restore(); }
  tag(320, 200, 'SCIENCE LABS', c.since('science') / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a2_cuda3:gamer_meh', c => {          // a gamer shrugs and keeps playing
  BG.bedroom(c.t); const s = 1.7, x = 640, y = 330 + 240 * s * 0.84 + 30, q = twos(c.tc), sh = c.since("don't") + 0.2, u = Math.sin(clamp(sh / 0.8) * Math.PI);
  glow(640, 360, 500, 'rgba(120,190,255,A)', 0.25 + 0.08 * Math.sin(c.t * 9));
  const sy = y - 130 * s, pad = (hx, hy) => { if (u < 0.2) { rr(hx - 30, hy - 12, 60, 26, 12); fs('#2b2f3a', 2.5); } };
  P('gamer', { x, y, s, f: 0, rise: 0, t: c.t, eyes: u > 0.3 ? 'shut' : 'dot', mouth: 'flat', L: u > 0.05 ? [x - lerp(30, 100, u) * s, sy + lerp(60, -10, u) * s] : [x - 26 * s, sy + 60 * s + Math.sin(q * 14) * 3], R: u > 0.05 ? [x + lerp(30, 100, u) * s, sy + lerp(60, -10, u) * s] : [x + 26 * s, sy + 60 * s + Math.cos(q * 13) * 3], holdR: pad });
  if (c.tc < 0.9) { X.save(); X.globalAlpha = clamp((0.9 - c.tc) / 0.3); card(250, 250, 1.4); txt(250, 250, 'CUDA', 24, GOLD); X.restore(); }
}, { push: [1.0, 1.03], focus: [640, 360] });
def('a2_cuda3:boardroom', c => {          // investors fold their arms round a table; the CUDA REVENUE chart is blank
  w2_board(c.t); const fold = c.since('Shareholders') + 0.2;
  shadowAt(1000, 622, 90); w2_J({ x: 1000, y: 620, s: 0.85, f: -1, t: c.t, look: -1, mouth: 'flat', R: [880, 400] });
  const inv = [['suit', 300, 0.3], ['suit2', 520, 0.1], ['suit', 740, -0.2]];
  seated(inv.map(([k, x, lk], i) => [k, { x, y: 600, s: 0.95, f: 0, look: lk, mouth: 'flat', eyes: fold > 0 ? 'down' : 'dot', t: c.t + i, seed: i * 13, pose: fold > i * 0.15 ? 'arms' : 'stand', elbow: 0.4 }]), w2_boardTable);
}, { push: [1.0, 1.04], focus: [600, 360] });
def('a2_cuda3:shop_line', c => {          // gamers queue at a shop and buy cards; the counter climbs
  w2_shop(c.t); w2_counter(); const q = twos(c.tc), buy = clamp((c.tc - 0.5) / 0.5);
  shadowAt(1150, 450, 60); P('staff2', { x: 1110, y: 600, s: 0.9, f: -1, t: c.t, mouth: 'smile', R: [lerp(1040, 960, buy), 400] }); w2_counter();
  const Q = [['gamer', 880], ['bro', 740], ['staff', 600], ['alex', 460], ['gamer', 320]];
  Q.forEach(([k, x], i) => { const step = i === 0 ? 0 : Math.sin(clamp((c.tc - 1.4) / 0.6) * Math.PI) * 0; shadowAt(x, 642, 90);
    P(k, { x: x + step, y: 640, s: 0.88, f: 1, t: c.t + i, seed: i * 17, look: 1, mouth: 'smile', pose: i === 0 && buy >= 1 ? 'holdup' : 'stand', holdR: i === 0 && buy >= 1 ? (hx, hy) => { rr(hx - 34, hy - 50, 68, 56, 3); fs(GREEN, 3); txt(hx, hy - 22, 'GPU', 18, '#fff'); } : null }); });
  if (buy >= 1) tag(880, 260, '+ GAMING MONEY', (c.tc - 1.0) / 0.35, 26);
}, { push: [1.0, 1.04], focus: [700, 380] });
def('a2_cuda3:j_smile', c => {            // close on Jensen in the boardroom, a small smile
  w2_board(c.t); const s = 2.0, x = 560, y = 330 + 240 * s, sm = c.since('nineteen') > -0.3;
  w2_J({ x, y, s, f: 0, t: c.t, look: 0.25, eyes: 'dot', mouth: sm ? 'smile' : 'flat', pose: 'nod' });
}, { push: [1.0, 1.05], focus: [560, 330] });

// ================= a2_2008 =================
function w2_desk(t) { X.fillStyle = '#3b4252'; X.fillRect(-400, -400, 2080, 1520); X.fillStyle = '#5a4636'; X.fillRect(-400, 520, 2080, 800); line(-400, 520, 1680, 520, 4); glow(640, 300, 520, 'rgba(255,220,150,A)', 0.12); }
def('a2_2008:laptop', c => {              // a laptop smoking on a desk; tag JULY 2008
  w2_desk(c.t); const fl = Math.sin(c.t * 40) > 0.2 ? 1 : 0.3; w2_laptop(640, 560, 2.3, { on: fl, smoke: 1, t: c.t });
  tag(260, 170, 'JULY 2008', c.since('July') / 0.35, 34);
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a2_2008:laptops', c => {             // rows of laptops flicker off
  w2_desk(c.t); for (let r = 0; r < 3; r++) { const y = 260 + r * 150, s = 0.62 + r * 0.12, n = 6 - r; X.fillStyle = '#4a3a2c'; X.fillRect(-400, y, 2080, 14);
    for (let i = 0; i < 7; i++) { const x = 100 + i * 180 + (r % 2) * 60, off = c.tc - 0.2 - (i * 0.22 + r * 0.5 + rnd(i * 7 + r) * 0.3), on = off < 0 ? 1 : off < 0.3 ? (Math.sin(c.t * 50 + i) > 0 ? 1 : 0) : 0; w2_laptop(x, y, s, { on }); } }
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a2_2008:money_bag', c => {           // Jensen carries a $200M money bag and sets it on a shelf labelled REPAIRS
  w2_board(c.t); rr(600, 500, 400, 18, 3); fs('#8a6a4a', 4); for (const bx of [640, 960]) { poly([[bx - 8, 518], [bx + 8, 518], [bx + 8, 570], [bx - 8, 530]]); fs('#6d5236', 2); }
  rr(700, 524, 200, 40, 4); fs('#fffdf3', 3); txt(800, 545, 'REPAIRS', 28, '#c0392b');
  const s = 1.05, wk = ease(clamp(c.tc / 0.8)), x = lerp(380, 560, wk), y = 640, pu = ease(clamp((c.tc - 0.85) / 0.45)), bx = lerp(x + 66, 680, pu), by = lerp(y - 150, 470, pu);
  shadowAt(x, y, 110); w2_J({ x, y, s, f: 1, walk: wk < 1, t: c.t, mouth: 'flat', eyes: 'dot', look: 1, L: pu < 1 ? [bx - 34, by] : null, R: pu < 1 ? [bx - 24, by + 18] : null });
  w2_bag(bx, by + 46, 0.8); tag(330, 220, '$200 MILLION', c.since('two', c.w('aside')) / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a2_2008:repair', c => {              // a screwdriver opens a dead laptop; a new chip goes in
  X.fillStyle = '#5a4636'; X.fillRect(-400, -400, 2080, 1520); rr(240, 120, 800, 470, 18); fs('#7f8c8d', 5);
  const op = ease(clamp((c.tc - 0.35) / 0.35)), out = ease(clamp((c.tc - 0.7) / 0.3)), inn = ease(clamp((c.tc - 1.0) / 0.35));
  rr(300, 170, 680, 370, 8); fs('#1d3a2a', 3); for (let k = 0; k < 8; k++) line(330, 200 + k * 42, 950, 200 + k * 42, 3, '#2f5a3f');
  if (out < 1) { X.save(); X.translate(lerp(640, 640, out), lerp(355, -200, out)); chip(0, 0, 1.1, '#555'); line(-20, -10, 10, 20, 4, '#222'); line(10, -14, -6, 18, 4, '#222'); X.restore(); }
  if (inn > 0) { X.save(); X.translate(640, lerp(-200, 355, inn)); chip(0, 0, 1.1, GREEN); X.restore(); if (inn >= 1) glow(640, 355, 200, 'rgba(118,185,0,A)', 0.4); }
  X.save(); X.translate(lerp(0, 1100, op), lerp(0, 60, op)); X.rotate(op * 0.2); rr(300, 170, 680, 370, 8); fs('#95a5a6', 4); for (const [sx, sy] of [[330, 200], [950, 200], [330, 510], [950, 510]]) { circ(sx, sy, 12); fs('#bdc3c7', 2.5); line(sx - 7, sy, sx + 7, sy, 3); } X.restore();
  if (op < 0.2) { const r = twos(c.tc) * 20; X.save(); X.translate(950, 510); X.rotate(-0.7); rr(-8, -8, 16, 120, 4); fs('#bdc3c7', 3); rr(-22, 100, 44, 160, 14); fs('#e67e22', 4); line(-10, 140 + (r % 3) * 20, 10, 140 + (r % 3) * 20, 4, '#b35a12'); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a2_2008:ticker_drop', c => {         // the ticker drops a third
  w2_ticker(c.t, { draw: () => { const u = ease(clamp(c.since('drops') / 0.9)); otxt(330, 300, 'NVDA', 120, '#ffffff', 'center', 10);
    const b = Math.sin(twos(c.tc) * 10) * 6; poly([[1060, 340 + b], [1110, 270 + b], [1010, 270 + b]]); fs('#ff6b6b', 0); txt(760, 300, '- ' + Math.round(u * 33) + '%', 120, '#ff6b6b');
    X.beginPath(); for (let i = 0; i <= 20; i++) { const yy = i < 12 ? 400 + Math.sin(i) * 6 : 400 + Math.min(1, (i - 12) / 8 / Math.max(u, 0.01)) * 120 * u; i ? X.lineTo(200 + i * 44, yy) : X.moveTo(200, yy); } X.lineWidth = 8; X.strokeStyle = '#ff6b6b'; X.stroke();
    if (u > 0.5) glow(760, 300, 360, 'rgba(255,90,90,A)', 0.15); } });
  tag(640, 600, 'IN ONE DAY', c.since('one', c.w('third')) / 0.35, 30, '#7a1f1f');
}, { push: [1.0, 1.05], focus: [640, 340] });
def('a2_2008:skyline', c => {             // the whole skyline turns grey; tag FINANCIAL CRISIS
  sky('#8fc9ee', '#dff1fb'); X.fillStyle = '#8fc9ee'; X.fillRect(-400, -400, 2080, 400);
  for (let i = 0; i < 18; i++) { const x = -60 + i * 78, h = 220 + rnd(i * 9 + 1) * 300, w = 70; rr(x, 600 - h, w, h + 10, 2); fs(['#d35400', '#2980b9', '#8e44ad', '#16a085', '#c0392b', '#f39c12'][i % 6], 3);
    for (let r = 0; r < h / 36 - 1; r++) { X.fillStyle = 'rgba(255,255,255,.45)'; X.fillRect(x + 12, 600 - h + 14 + r * 36, 18, 18); X.fillRect(x + 40, 600 - h + 14 + r * 36, 18, 18); } }
  X.fillStyle = '#7f8c8d'; X.fillRect(-400, 600, 2080, 520); line(-400, 600, 1680, 600, 3);
  const g = ease(clamp((c.since('financial') + 0.2) / 1.0)); w2_grey(g);
  if (g > 0) for (let i = 0; i < 6; i++) { const x = ((i * 260 + c.t * 40) % 1600) - 200; X.save(); X.globalAlpha = 0.6 * g; ell(x, 110 + (i % 3) * 30, 140, 40); X.fillStyle = '#6b7079'; X.fill(); X.restore(); }
  tag(640, 360, 'FINANCIAL CRISIS', c.since('financial') / 0.35, 44, '#7a1f1f');
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a2_2008:pie_lost', c => {            // the NVIDIA pie; three quarters vanish
  X.fillStyle = '#2b2f3a'; X.fillRect(-400, -400, 2080, 1520); w2_pie(640, 350, 220, { gone: clamp((c.since('three') + 0.1) / 1.4) });
  tag(1000, 520, '- 3/4', c.since('three') / 0.35, 40, '#7a1f1f');
}, { push: [1.0, 1.04], focus: [640, 350] });
def('a2_2008:cuda_jar', c => {            // Jensen at the night window slides a coin into a jar labelled CUDA
  w2_board(c.t, { night: 1, dim: 0.25 }); const s = 1.4, x = 840, y = 700, v = c.since('paying'), u = ease(clamp(v / 0.5));
  rr(930, 580, 160, 16, 3); fs('#5a4636', 3); rr(944, 596, 14, 60, 2); fs('#4a3a2c', 2); rr(1062, 596, 14, 60, 2); fs('#4a3a2c', 2); w2_jar(1010, 580, 1.0, 9 + (v > 0.7 ? 1 : 0));
  const hx = lerp(925, 1000, u), hy = lerp(470, 440, u);
  w2_J({ x, y, s, f: 1, t: c.t, look: 1, eyes: 'down', mouth: 'flat', R: v > 1.0 ? null : [hx, hy + 12] });
  if (v < 0.5) w2_coin(hx + 8, hy - 4, 15, 0); else if (v < 0.8) { const p = (v - 0.5) / 0.3; w2_coin(1010, lerp(440, 565, p * p), 15, p * 6); }
}, { push: [1.0, 1.04], focus: [800, 400] });
