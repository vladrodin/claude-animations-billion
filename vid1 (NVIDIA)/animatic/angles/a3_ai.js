// a3: ACT III · The accidental AI company (a3_card .. a3_2022, 52 cuts). Prefix ai3_ on every top-level name.
// Shared for later acts: ai3_dgx(x, y, s, signed, t) = the gold-and-black DGX-1 box (x centre, y = bottom), signed = the signature on the lid.
// Sets (one look per place): ai3_room (Alex's Toronto room), ai3_lab (NVIDIA lab), ai3_office (OpenAI office), ai3_shop, ai3_street, ai3_gamerRoom.

// ---------- small helpers ----------
const ai3_pop = u => easeOutBack(clamp(u));
function ai3_wv(c, word, from) { return c.w(word, from ?? c.start - 0.3); }
function ai3_sn(c, word, from) { return c.t - ai3_wv(c, word, from); }
function ai3_snow(t, x, y, w, h, n = 40, a = 0.85) { X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); X.fillStyle = `rgba(255,255,255,${a})`;
  for (let i = 0; i < n; i++) { const sx = x + ((rnd(i) * w + Math.sin(t * 1.3 + i) * 12) % w), sy = y + ((rnd(i + 7) * h + t * (30 + rnd(i + 3) * 30)) % h); circ(sx, sy, 2 + rnd(i + 2) * 2.5); X.fill(); } X.restore(); }
function ai3_hood(x, y, s, col, seated = 1) { const ny = y - (seated ? 58 : 100) * s - 86 * s; rr(x - 46 * s, ny - 22 * s, 92 * s, 44 * s, 22 * s); fs(shade(col), 3); }
function ai3_photo(x, y, w, h, kind, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); rr(-w / 2, -h / 2, w, h, 4); fs('#f4f1ea', 3);
  const s = Math.min(w, h) / 110; X.scale(s, s);
  if (kind === 0) { rr(-46, -38, 92, 76, 3); fs('#cfe3c0', 0); circ(0, 6, 26); fs('#f0a050', 2.5); poly([[-22, -8], [-16, -34], [-4, -16]]); fs('#f0a050', 2.5); poly([[22, -8], [16, -34], [4, -16]]); fs('#f0a050', 2.5); circ(-9, 4, 3); fs(INK, 0); circ(9, 4, 3); fs(INK, 0); }
  else if (kind === 1) { rr(-46, -38, 92, 76, 3); fs('#cde3f2', 0); rr(-36, -2, 72, 22, 8); fs('#3498db', 2.5); rr(-20, -16, 40, 18, 6); fs('#3498db', 2.5); circ(-20, 22, 8); fs(INK, 0); circ(20, 22, 8); fs(INK, 0); }
  else if (kind === 2) { rr(-46, -38, 92, 76, 3); fs('#e8dcc4', 0); ell(0, -6, 32, 18); fs('#c0392b', 2.5); for (const [a, b] of [[-14, -12], [8, -14], [18, -2]]) { circ(a, b, 4); fs('#fff', 0); } rr(-8, 4, 16, 26, 4); fs('#fff', 2.5); }
  else { rr(-46, -38, 92, 76, 3); fs('#e0d6ef', 0); circ(0, -8, 16); fs('#8e6fb0', 2.5); rr(-22, 8, 44, 24, 8); fs('#8e6fb0', 2.5); }
  X.restore(); }
function ai3_cross(x, y, r, u) { if (u <= 0) return; const k = lerp(1.8, 1, ease(clamp(u * 3))); X.save(); X.translate(x, y); X.scale(k, k); X.globalAlpha = clamp(u * 4);
  line(-r, -r, r, r, 12, '#e74c3c'); line(r, -r, -r, r, 12, '#e74c3c'); X.restore(); }
function ai3_tick(x, y, r, u, col = '#2ecc71') { if (u <= 0) return; X.save(); X.translate(x, y); X.scale(ai3_pop(u * 2), ai3_pop(u * 2)); X.lineWidth = 10; X.strokeStyle = col; X.lineCap = 'round'; X.beginPath(); X.moveTo(-r, 0); X.lineTo(-r * 0.3, r * 0.7); X.lineTo(r, -r * 0.7); X.stroke(); X.restore(); }
function ai3_coin(x, y, r, rot = 0) { X.save(); X.translate(x, y); X.scale(Math.max(0.08, Math.abs(Math.cos(rot))), 1); circ(0, 0, r); fs('#f2c14e', 3); circ(0, 0, r * 0.74); fs('#e0a92e', 2);
  poly([[0, -r * 0.5], [r * 0.3, 0], [0, r * 0.5], [-r * 0.3, 0]]); fs('#fff3c4', 2); X.restore(); }
// a graphics-card box as it sits on a shop shelf: black with a green stripe
function ai3_gpuBox(x, y, w = 70, h = 90) { rr(x - w / 2, y - h, w, h, 4); fs('#1e2126', 3); X.fillStyle = GREEN; X.fillRect(x - w / 2 + 3, y - h * 0.42, w - 6, h * 0.14); card(x, y - h * 0.68, w / 150, 0); }
// a seated person seen from behind (back of the head)
function ai3_back(x, y, s, col, hairCol) { rr(x - 31 * s, y - 58 * s - 86 * s, 62 * s, 92 * s, 22 * s); fs(col, 3); circ(x, y - 58 * s - 86 * s - 50 * s, 58 * s); fs(hairCol, 3); }

// ---------- the DGX-1 (reused in Act IV and the ending) ----------
// x = centre, y = bottom of the box, s = scale (s 1 ~ 320 px wide), signed = signature on the lid (0..1 = how much is written), t = time for the glint
function ai3_sigX(p, x, w) { const a = p * 7 * Math.PI * 2; return x - w / 2 + p * w - Math.sin(a) * w * 0.035; }
function ai3_sigY(p, y, w) { const a = p * 7 * Math.PI * 2, amp = (0.06 + 0.05 * Math.sin(p * 9)) * w; return y - Math.cos(a) * amp * (p < 0.15 ? 2.2 : 1) + amp - Math.sin(p * Math.PI) * w * 0.05; }
function ai3_sig(x, y, w, u, col = '#f4f4f4', lw = 4) { if (u <= 0) return; const n = 140, m = Math.floor(n * clamp(u)); X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = lw; X.strokeStyle = col; X.beginPath();
  for (let k = 0; k <= m; k++) { const xx = ai3_sigX(k / n, x, w), yy = ai3_sigY(k / n, y, w); k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); }
  X.stroke(); if (u >= 1) line(x - w * 0.42, y + w * 0.14, x + w * 0.38, y + w * 0.11, lw * 0.8, col); X.restore(); }
function ai3_dgx(x, y, s = 1, signed = 0, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  const W2 = 160, Hh = 120, dx = 46, dy = 40;
  poly([[-W2, -Hh], [W2, -Hh], [W2 + dx, -Hh - dy], [-W2 + dx, -Hh - dy]]); fs('#1c1d22', 4);
  poly([[W2, 0], [W2, -Hh], [W2 + dx, -Hh - dy], [W2 + dx, -dy]]); fs('#0f1013', 4);
  rr(-W2, -Hh, W2 * 2, Hh, 6); fs('#16171b', 4);
  rr(-W2 + 14, -Hh + 14, W2 * 2 - 28, Hh - 28, 4); fs('#c9a227', 3);
  X.save(); rr(-W2 + 14, -Hh + 14, W2 * 2 - 28, Hh - 28, 4); X.clip();
  for (let r = 0; r < 9; r++) for (let k = 0; k < 26; k++) { const cx = -W2 + 20 + k * 12 + (r % 2) * 6, cy = -Hh + 20 + r * 10; ell(cx, cy, 4.2, 3.2); X.fillStyle = (r + k) % 5 === 0 ? '#8a6a12' : '#a8841c'; X.fill(); }
  const gx = -W2 + ((t * 120) % (W2 * 3)); X.globalAlpha = 0.45; poly([[gx, -Hh], [gx + 40, -Hh], [gx - 20, 0], [gx - 60, 0]]); X.fillStyle = '#fff6c8'; X.fill(); X.restore();
  rr(-W2 + 22, -Hh + 22, 74, 22, 4); fs('#16171b', 2); txt(-W2 + 59, -Hh + 34, 'DGX-1', 16, '#fff');
  rr(W2 - 70, -Hh + 22, 48, 20, 4); fs('#16171b', 2); txt(W2 - 46, -Hh + 33, 'NVIDIA', 12, GREEN);
  if (signed > 0) { X.save(); X.translate(dx * 0.5, -Hh - dy * 0.5); X.transform(1, 0, -dx / dy * 0.5, 0.55, 0, 0); ai3_sig(0, 0, 200, signed, '#ececec', 4); X.restore(); }
  X.restore();
}
// the box on a flat trolley (used when Jensen wheels it in)
function ai3_trolley(x, y, s, t, rolling) { X.save(); X.translate(x, y); X.scale(s, s); const a = rolling ? x / 18 : 0;
  rr(-190, -46, 380, 18, 4); fs('#8a8f97', 3); for (const k of [-150, 150]) { circ(k, -14, 14); fs('#2a2a2a', 3); line(k, -14, k + Math.cos(a) * 10, -14 + Math.sin(a) * 10, 3, '#888'); }
  line(-190, -40, -224, -190, 7, '#5d636b'); X.restore(); ai3_dgx(x + 6 * s, y - 46 * s, s * 0.95, 0, t); }

// ---------- people helpers ----------
// a black leather jacket hanging from its collar at (x, y); back = 1 seen from behind (no lapels)
function ai3_jacket(x, y, s, rot = 0, back = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  for (const k of [-1, 1]) { X.save(); X.translate(k * 34, 8); X.rotate(k * 0.12); rr(-12, 0, 24, 104, 10); fs('#1b1c20', 3); X.restore(); }
  poly([[-38, 0], [38, 0], [44, 112], [-44, 112]]); fs('#1b1c20', 3);
  if (!back) { poly([[-14, 0], [0, 40], [14, 0], [6, 0], [0, 18], [-6, 0]]); fs('#6b7380', 2); poly([[-16, 0], [-30, 4], [-6, 52]]); fs('#2a2c33', 2); poly([[16, 0], [30, 4], [6, 52]]); fs('#2a2c33', 2); line(0, 52, 0, 110, 2.5, '#3a3d44'); }
  rr(-38, -6, 76, 14, 6); fs('#2a2c33', 3); line(-26, 30, -20, 90, 4, 'rgba(255,255,255,.25)'); X.restore(); }
function ai3_headY(y, s, seated) { return y - (seated ? 58 : 100) * s - 86 * s - 54 * s; }
function ai3_miner(o) { const s = o.s || 1, side = o.f || 1;
  if (o.lamp !== 0) { const hy = ai3_headY(o.y ?? 600, s, 0); X.save(); X.globalAlpha = 0.16; X.fillStyle = '#fff6b0'; poly([[o.x + side * 30 * s, hy - 40 * s], [o.x + side * 420 * s, hy - 120 * s], [o.x + side * 420 * s, hy + 120 * s]]); X.fill(); X.restore(); }
  P('miner', o); const hy = ai3_headY(o.y ?? 600, s, 0) + (o.walk ? -2 : 0); X.save(); X.translate(o.x, hy); X.scale(s, s);
  X.beginPath(); X.arc(0, -8, 62, Math.PI, Math.PI * 2); X.closePath(); fs('#f1c40f', 3); rr(-70, -14, 140, 12, 6); fs('#d4a50f', 3);
  circ(o.f ? side * 34 : 0, -40, 12); fs('#fffbe0', 3); glow(o.f ? side * 34 : 0, -40, 50, 'rgba(255,250,200,A)', 0.6); X.restore();
  if (o.pose === 'cheer') { const sh = (o.y ?? 600) - 172 * s, q = twos(o.t || 0); P('miner', { ...o, only: 'arms', L: [o.x - 90 * s, sh - 40 * s - Math.abs(Math.sin(q * 8)) * 26 * s], R: [o.x + 90 * s, sh - 40 * s - Math.abs(Math.cos(q * 8)) * 26 * s] }); } }
function ai3_pick(hx, hy, side = 1, rot = 0) { X.save(); X.translate(hx, hy); X.rotate(rot); line(0, 18, -side * 40, -100, 7, '#8a5a33');
  X.save(); X.translate(-side * 40, -100); X.rotate(-side * 0.33); X.beginPath(); X.moveTo(-56, 10); X.quadraticCurveTo(0, -18, 56, 10); X.lineTo(50, 2); X.quadraticCurveTo(0, -30, -50, 2); X.closePath(); fs('#9aa3ad', 3); X.restore(); X.restore(); }
function ai3_gamer(o) { P('gamer', o); const s = o.s || 1, hy = ai3_headY(o.y ?? 600, s, o.rise === 0) + (o.dy || 0);
  X.save(); X.translate(o.x + (o.hx || 0), hy); X.scale(s, s); X.beginPath(); X.arc(0, 0, 66, Math.PI * 1.1, Math.PI * 1.9); X.lineWidth = 8; X.strokeStyle = '#2b2f3a'; X.stroke();
  for (const k of [-1, 1]) { rr(k * 64 - 10, -18, 20, 34, 8); fs('#e74c3c', 3); } X.restore(); }
// Jensen drawn directly with fig so he can lean back (look up)
function ai3_jfig(o) { const L0 = LOOK[o.k || 'jnow'], s = o.s || 1; fig({ seed: o.x, ...L0, ...o, s, t: twos(o.t || 0) }); }

// ---------- places ----------
// Alex's room in Toronto at night: bed under the snowy window, desk with monitor + PC tower on the right
function ai3_room(t, o = {}) {
  wallRoom('#262b4a', '#352f48'); for (let i = 0; i < 14; i++) line(i * 96, 0, i * 96, 600, 2, 'rgba(255,255,255,.04)');
  rr(110, 110, 250, 210, 6); fs('#132042', 5); ai3_snow(t, 114, 114, 242, 202, 30); line(235, 110, 235, 320, 5); rr(100, 318, 270, 14, 4); fs('#e8eef5', 3);
  rr(430, 150, 90, 120, 3); fs('#c0504d', 3); txt(475, 210, 'U of T', 18, '#fff');
  rr(60, 470, 380, 70, 14); fs('#4a5a86', 3); rr(60, 540, 380, 40, 6); fs('#3a3350', 3); rr(70, 440, 110, 44, 16); fs('#dfe3ee', 3);
  deskTable(560, 1120, 470, '#5a4a3e');
  monitor(760, 288, 250, 150, '#0e1a2a', o.screen || ((x, y, w, h) => { for (let k = 0; k < 6; k++) line(x + 12, y + 16 + k * 20, x + 30 + ((k * 37 + Math.floor(t * 4) * 13) % (w - 50)), y + 16 + k * 20, 5, '#7fc8ff'); }));
  glow(885, 360, 360, 'rgba(120,190,255,A)', 0.22 + 0.04 * Math.sin(t * 7));
  rr(1030, 320, 74, 150, 6); fs('#20232a', 3); for (let i = 0; i < 2; i++) { circ(1067, 360 + i * 50, 16); fs('#30343c', 2); } glow(1067, 400, 90, 'rgba(118,185,0,A)', 0.25);
  rr(620, 452, 120, 16, 4); fs('#30343c', 2);
}
// the NVIDIA lab (Act III): cream wall, city window left, NVIDIA sign top centre, whiteboard right, wooden floor
function ai3_lab(t, o = {}) {
  wallRoom('#e8e1d4', '#9c8a73'); windowCity(60, 120, 240, 200, t);
  rr(560, 70, 160, 40, 6); fs('#2b2f3a', 3); txt(640, 90, 'NVIDIA', 26, GREEN);
  whiteboard(800, 160, 330, 220, o.board);
  for (let i = 0; i < 3; i++) rr(380 + i * 60, 140 + (i % 2) * 20, 40, 52, 3), fs(['#c0504d', '#4f7cac', '#e8b33a'][i], 2.5);
}
// the small OpenAI office: white walls, plants, a door on the left, a sign
function ai3_office(t, o = {}) { BG.white_office(t); door(200, 300, 140, 300, '#c9ccd2'); if (o.open) { rr(200, 300, 140, 300, 3); fs('#f9f3df', 3); poly([[200, 300], [250, 320], [250, 590], [200, 600]]); fs('#c9ccd2', 3); }
  rr(520, 140, 240, 70, 8); fs('#ffffff', 3); txt(640, 175, 'OpenAI', 40, INK, 'center', 'Hand'); whiteboard(820, 230, 260, 160, (x, y) => { for (let k = 0; k < 4; k++) line(x + 20, y + 30 + k * 30, x + 120 + k * 25, y + 30 + k * 30, 4, '#2b6cb0'); }); }
// the computer shop: door left, three shelves of graphics-card boxes (stock 0..1 how many are left)
function ai3_shop(t, o = {}) { wallRoom('#f0e6d6', '#a68b6d'); const st = o.stock ?? 1;
  rr(60, 290, 190, 310, 4); fs('#cfe8f5', 4); line(155, 290, 155, 600, 4); rr(60, 600, 190, 6, 2); fs('#7a6248', 2);
  rr(500, 66, 280, 56, 8); fs('#2b2f3a', 3); txt(640, 94, 'PC PARTS', 32, GOLD);
  for (let r = 0; r < 3; r++) { const y = 230 + r * 120; for (let i = 0; i < 8; i++) { const idx = r * 8 + i; if (idx < Math.round(st * 24)) ai3_gpuBox(370 + i * 106, y, 74, 92); } rr(320, y, 860, 14, 3); fs('#8a6a4a', 3); }
}
// Wall Street, outside the exchange. mood: 'dark' | 'grey' | 'day'. arrows: show red down arrows on the screens
function ai3_street(t, o = {}) { const m = o.mood || 'day';
  if (m === 'dark') nightSky('#0b1020', '#1d2538', 20); else if (m === 'grey') sky('#7f858e', '#b5b9bf'); else sky('#9fc4e0', '#e3eef5');
  skyline(470, m === 'dark' ? '#141a28' : m === 'grey' ? '#6e737b' : '#a9b8c8', 3, m === 'dark' ? 0.3 : 0);
  const stone = m === 'dark' ? '#4a4f5c' : m === 'grey' ? '#a3a5a8' : '#ddd5c2';
  for (const [x0, x1] of [[0, 340], [940, 1280]]) { X.fillStyle = m === 'dark' ? '#222a3a' : m === 'grey' ? '#80858d' : '#b9a98e'; X.fillRect(x0, 150, x1 - x0, 450); line(x0, 150, x1, 150, 3);
    const sx = x0 + 40, sw = x1 - x0 - 80; rr(sx, 260, sw, 130, 6); fs('#0b0f1a', 4);
    if (o.arrows) { for (let k = 0; k < 3; k++) { const ax = sx + 50 + k * (sw - 100) / 2, d = ((t * 1.6 + k * 0.3) % 1); X.save(); X.globalAlpha = 0.5 + 0.5 * Math.sin(t * 8 + k); X.translate(ax, 290 + d * 50); rr(-9, 0, 18, 30, 3); fs('#e74c3c', 0); poly([[-22, 26], [22, 26], [0, 52]]); fs('#e74c3c', 0); X.restore(); } }
    else { X.save(); X.beginPath(); X.rect(sx, 260, sw, 130); X.clip(); for (let r = 0; r < 3; r++) txt(sx + sw / 2 + Math.sin(t + r) * 20, 290 + r * 36, ['NVDA', 'AMD', 'INTC'][r] + (r % 2 ? ' ▼' : ' ▲'), 24, r % 2 ? '#ff7b7b' : '#7bed9f'); X.restore(); }
    for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { rr(x0 + 30 + k * (x1 - x0 - 60) / 4, 420 + r * 70, 40, 46, 3); fs(m === 'dark' ? '#3b4766' : '#d9e4ec', 2); } }
  rr(380, 230, 520, 30, 3); fs(stone, 3); poly([[370, 232], [640, 150], [910, 232]]); fs(stone, 3); txt(640, 205, 'STOCK EXCHANGE', 24, m === 'dark' ? '#9aa3ad' : '#5a5040');
  for (let i = 0; i < 6; i++) { rr(400 + i * 92, 260, 46, 270, 4); fs(stone, 3); } rr(380, 528, 520, 24, 2); fs(stone, 3); rr(360, 552, 560, 24, 2); fs(stone, 3); rr(340, 576, 600, 24, 2); fs(stone, 3);
  X.fillStyle = m === 'dark' ? '#1a1e28' : m === 'grey' ? '#6b6f76' : '#8c8f95'; X.fillRect(0, 600, 1280, 120); line(0, 600, 1280, 600, 3);
  if (m === 'dark') { streetLamp(180, 600, t); glow(640, 380, 300, 'rgba(255,220,150,A)', 0.08); }
  if (m === 'grey') { X.fillStyle = 'rgba(120,125,135,.25)'; X.fillRect(0, 0, 1280, 720); }
}
// the phone-shaped ARM tower. cx, base y, w, h; taper 0..1 narrows the top (low angle)
function ai3_ukFlag(x, y, w, h, t = 0) { X.save(); X.translate(x, y); const sk = Math.sin(t * 4) * 0.08; X.transform(1, sk, 0, 1, 0, 0); X.beginPath(); X.rect(0, 0, w, h); X.save(); X.clip();
  X.fillStyle = '#1f3a8a'; X.fillRect(0, 0, w, h); for (const [lw, col] of [[h * 0.3, '#fff'], [h * 0.12, '#c0392b']]) { line(0, 0, w, h, lw, col); line(w, 0, 0, h, lw, col); }
  X.fillStyle = '#fff'; X.fillRect(w / 2 - h * 0.17, 0, h * 0.34, h); X.fillRect(0, h / 2 - h * 0.17, w, h * 0.34); X.fillStyle = '#c0392b'; X.fillRect(w / 2 - h * 0.1, 0, h * 0.2, h); X.fillRect(0, h / 2 - h * 0.1, w, h * 0.2);
  X.restore(); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke(); X.restore(); }
function ai3_usFlag(x, y, w, h, t = 0) { X.save(); X.translate(x, y); X.transform(1, Math.sin(t * 4 + 1) * 0.08, 0, 1, 0, 0); for (let i = 0; i < 7; i++) { X.fillStyle = i % 2 ? '#fff' : '#c0392b'; X.fillRect(0, i * h / 7, w, h / 7 + 0.5); }
  X.fillStyle = '#1f3a8a'; X.fillRect(0, 0, w * 0.42, h * 0.54); for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { circ(w * 0.06 + k * w * 0.1, h * 0.1 + r * h * 0.16, 2.5); fs('#fff', 0); }
  rr(0, 0, w, h, 0); fs(null, 2.5); X.restore(); }
function ai3_euFlag(x, y, w, h, t = 0) { X.save(); X.translate(x, y); X.transform(1, Math.sin(t * 4 + 2) * 0.08, 0, 1, 0, 0); rr(0, 0, w, h, 0); fs('#1f3a8a', 2.5);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circ(w / 2 + Math.cos(a) * h * 0.32, h / 2 + Math.sin(a) * h * 0.32, h * 0.045); fs(GOLD, 0); } X.restore(); }
function ai3_armTower(cx, by, w, h, t, taper = 0) {
  const tw2 = w * (1 - taper) / 2, bw = w / 2, ty = by - h;
  poly([[cx - bw, by], [cx + bw, by], [cx + tw2, ty], [cx - tw2, ty]]); fs('#22252c', 5);
  const ins = 0.07; poly([[cx - bw * (1 - ins), by - h * 0.04], [cx + bw * (1 - ins), by - h * 0.04], [cx + tw2 * (1 - ins), ty + h * 0.06], [cx - tw2 * (1 - ins), ty + h * 0.06]]); fs('#0091bd', 3);
  const my = by - h * 0.5, mw = lerp(bw, tw2, 0.5); otxt(cx, my, 'ARM', Math.round(mw * 0.62), '#fff', 'center', 10);
  for (let r = 0; r < 10; r++) { const yy = by - h * (0.1 + r * 0.085), ww = lerp(bw, tw2, 0.1 + r * 0.085) * 0.86; if (Math.abs(yy - my) < mw * 0.4) continue; for (let k = -2; k <= 2; k++) { rr(cx + k * ww * 0.36 - ww * 0.12, yy, ww * 0.24, h * 0.04, 2); X.fillStyle = (Math.sin(t * 2 + r + k * 1.7) > 0.6) ? '#bfefff' : '#2fa8d0'; X.fill(); } }
  rr(cx - tw2 * 0.3, ty + h * 0.018, tw2 * 0.6, Math.max(4, h * 0.012), 4); fs('#111', 0);
  line(cx, ty, cx, ty - h * 0.12, Math.max(3, w * 0.012)); ai3_ukFlag(cx, ty - h * 0.12, h * 0.1, h * 0.065, t);
}
function ai3_cheque(x, y, s, amt, rot = 0, crumple = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s * (1 - crumple * 0.75), s * (1 - crumple * 0.6));
  if (crumple > 0.6) { circ(0, 0, 70); fs('#e8f2e0', 4); for (let k = 0; k < 5; k++) line(-40 + k * 18, -40 + (k % 2) * 30, -10 + k * 14, 30 - (k % 3) * 20, 3, '#9aa3ad'); X.restore(); return; }
  rr(-180, -80, 360, 160, 8); fs('#e8f2e0', 4); txt(-150, -50, 'PAY TO: ARM', 22, INK, 'left'); line(-150, 40, 40, 40, 3, '#9aa3ad'); ai3_sig(100, 34, 90, 1, INK, 3);
  rr(30, -38, 130, 52, 6); fs('#fff', 3); txt(95, -12, amt, 36, '#2d6a1f'); X.restore(); }
// a gamer's bedroom at night (a3_win): poster, desk, monitor with a game, PC under the desk
function ai3_gamerRoom(t, o = {}) { wallRoom('#1d1f33', '#2a2438'); rr(120, 120, 200, 140, 4); fs('#7b2d8e', 3); txt(220, 190, 'GAME ON', 30, GOLD);
  deskTable(420, 1000, 450, '#3a3340'); monitor(560, 250, 300, 170, '#0b0f1a', (x, y, w, h) => { X.fillStyle = '#1b3a5a'; X.fillRect(x, y, w, h); X.fillStyle = '#3d6b3a'; X.fillRect(x, y + h * 0.65, w, h); const e = (t * 1.7) % 1;
    circ(x + w * 0.7, y + h * 0.4, 10 + e * 50); X.fillStyle = `rgba(255,170,40,${1 - e})`; X.fill(); poly([[x + 40, y + h * 0.65], [x + 70, y + h * 0.45], [x + 100, y + h * 0.65]]); fs('#8a8f97', 2); });
  const fl = 0.25 + 0.12 * Math.sin(t * 13) * Math.sin(t * 3.1); glow(710, 330, 380, 'rgba(110,170,255,A)', fl); }

// ======================= a3_card =======================
def('a3_card:street_dark', c => {       // the act card over the dark exchange; a lamp buzzes, a sheet of newspaper blows across
  ai3_street(c.t, { mood: 'dark' }); const p = (c.tc * 0.35) % 1; X.save(); X.translate(lerp(-100, 1380, p), 585 - Math.abs(Math.sin(c.t * 3)) * 40); X.rotate(c.t * 2); rr(-30, -20, 60, 40, 3); fs('#d8d2c0', 2); X.restore();
}, { push: [1.0, 1.05], focus: [640, 400] });
def('a3_card:bedroom_wide', c => {      // the dark bedroom lit by a screen, snow outside; Alex typing; tag TORONTO
  ai3_alexDesk(c);
  tag(235, 380, 'TORONTO', ai3_sn(c, 'toronto') / 0.35 + 0.3, 30);
}, { push: [1.0, 1.06], focus: [600, 380] });

// ======================= a3_imagenet =======================
function ai3_wall(c, n, kinds) { X.fillStyle = '#c9a77c'; X.fillRect(-2000, -2000, 5280, 4720); for (let i = 0; i < 260; i++) { circ(rnd(i) * 1280, rnd(i + 3) * 720, 2); fs('rgba(90,60,30,.3)', 0); } }
def('a3_imagenet:photowall', c => {     // a corkboard wall of photos, pinned on one by one; tag IMAGENET 2012
  ai3_wall(c); for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const i = r * 6 + k, u = clamp((c.tc - i * 0.12) / 0.25); if (u <= 0) continue;
    X.save(); X.translate(220 + k * 168, 150 + r * 150); X.scale(ai3_pop(u), ai3_pop(u)); ai3_photo(0, 0, 140, 116, (i * 7) % 4, (rnd(i) - 0.5) * 0.12); pin(0, -50); X.restore(); }
  tag(640, 590, 'IMAGENET 2012', ai3_sn(c, 'imagenet') / 0.35 + 0.6, 34);
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a3_imagenet:guess_screen', c => {  // a computer screen guesses labels under one photo: the guess flickers, then settles wrong
  X.fillStyle = '#20253a'; X.fillRect(0, 0, 1280, 720); deskTable(140, 1140, 560, '#5a4a3e');
  monitor(330, 90, 620, 400, '#0e1a2a', (x, y, w, h) => { ai3_photo(x + w / 2, y + 150, 260, 210, 0); const g = ['DOG?', 'TOASTER?', 'HAT?', 'CAT?'], i = Math.min(3, Math.floor(c.tc / 0.45)), done = i === 3;
    rr(x + w / 2 - 150, y + 290, 300, 60, 10); fs(done ? '#2ecc71' : '#f39c12', 3); txt(x + w / 2, y + 320, g[i], 36, '#fff');
    for (let k = 0; k < 3; k++) circ(x + 30 + k * 24, y + 24, 7), fs(Math.floor(c.t * 6) % 3 === k ? GREEN : '#2b3a4a', 0); });
  for (let k = 0; k < 6; k++) { rr(420 + k * 70, 520, 56, 22, 4); fs('#30343c', 2); }
}, { push: [1.0, 1.05], focus: [640, 300] });
def('a3_imagenet:photos_more', c => {   // the wall pulls back into endless photos; tag A MILLION+ PHOTOS
  X.fillStyle = '#c9a77c'; X.fillRect(-4000, -3000, 9280, 6720);
  for (let r = -12; r < 16; r++) for (let k = -14; k < 22; k++) { const x = 220 + k * 168, y = 150 + r * 150; if (Math.abs(x - 640) > 3600 || Math.abs(y - 330) > 2600) continue; ai3_photo(x, y, 140, 116, Math.abs(r * 3 + k * 7) % 4, (rnd(r * 40 + k) - 0.5) * 0.12); }
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); tag(640, 360, '1,000,000+ PHOTOS', ai3_sn(c, 'million') / 0.35, 44); X.restore();
}, { push: [1.0, 0.28], focus: [640, 330] });
def('a3_imagenet:labels', c => {        // close on three photos; labels CAT, CAR, MUSHROOM drop on as each word is said
  ai3_wall(c); const W3 = [['cat', 'CAT', 0], ['car', 'CAR', 1], ['mushroom', 'MUSHROOM', 2]];
  W3.forEach(([w, lab, kd], i) => { const x = 260 + i * 380; ai3_photo(x, 300, 320, 270, kd, (i - 1) * 0.04); pin(x, 180);
    const u = ai3_sn(c, w, c.start - 0.3) / 0.3; if (u > 0) { X.save(); X.translate(x, 480 - (1 - ease(clamp(u))) * 60); X.rotate((i - 1) * -0.05); X.globalAlpha = clamp(u * 3); rr(-120, -30, 240, 60, 8); fs('#fffdf3', 3); txt(0, 2, lab, 38, INK); X.restore(); } });
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a3_imagenet:crosses', c => {       // a grid of guessed photos; red crosses land on one in four, ticks on the rest
  ai3_wall(c); for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { const i = r * 4 + k, x = 250 + k * 260, y = 120 + r * 160; ai3_photo(x, y, 180, 140, (i * 5) % 4, (rnd(i + 9) - 0.5) * 0.1);
    const bad = [1, 6, 8].includes(i), u = (c.tc - 0.3 - i * 0.12) / 0.3; if (bad) ai3_cross(x, y, 46, (ai3_sn(c, 'one', ai3_wv(c, 'programs')) + i * 0.08) / 0.3); else ai3_tick(x + 60, y + 40, 24, u); }
  tag(640, 590, '1 IN 4 WRONG', ai3_sn(c, 'four') / 0.35, 36, '#7a1f1f');
}, { push: [1.0, 1.05], focus: [640, 330] });

// ======================= a3_alex =======================
def('a3_alex:uoft', c => {              // the University of Toronto in snow: a stone hall with a tower, a student crunches past
  sky('#5d6f8f', '#c9d3df'); X.fillStyle = '#eef2f6'; X.fillRect(0, 560, 1280, 160); line(0, 560, 1280, 560, 3);
  rr(300, 260, 680, 300, 4); fs('#b9a07a', 4); rr(570, 120, 140, 440, 4); fs('#c4ab84', 4); poly([[560, 124], [640, 40], [720, 124]]); fs('#7a5a3a', 4); circ(640, 190, 30); fs('#fff', 3);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 8; k++) { if (k === 3 || k === 4) continue; X.beginPath(); X.moveTo(330 + k * 80, 420 + r * 0 - r * 100); X.arc(350 + k * 80, 340 + r * 0 - r * 0 + (r ? 90 : 0), 20, Math.PI, 0); X.lineTo(370 + k * 80, 380 + (r ? 90 : 0)); X.lineTo(330 + k * 80, 380 + (r ? 90 : 0)); X.closePath(); fs('#ffe9a8', 3); }
  rr(600, 450, 80, 110, 3); fs('#5a3a22', 3); for (const x of [300, 980]) { rr(x - 10, 250, 20, 10, 2); fs('#fff', 0); } X.fillStyle = '#fff'; X.fillRect(300, 254, 680, 8); X.fillRect(560, 116, 160, 8);
  for (const x of [140, 1140]) bareTree(x, 560, 1.1, c.t);
  const px = lerp(1180, 820, clamp(c.tc / c.dur)); shadowAt(px, 562, 70); ai3_hood(px, 562, 0.6, LOOK.alex.col, 0); P('alex', { x: px, y: 562, s: 0.6, f: -1, walk: true, t: c.t });
  ai3_snow(c.t, 0, 0, 1280, 720, 120, 0.9); tag(640, 620 - 30, 'UNIVERSITY OF TORONTO', c.tc / 0.35 - 0.6, 30);
}, { push: [1.0, 1.06], focus: [640, 330] });
function ai3_alexDesk(c, o = {}) { ai3_room(c.t, o); if (o.before) o.before(); const k = twos(c.t), typing = o.typing ?? 1;
  ai3_hood(680, 560, 0.9, LOOK.alex.col); seated([['alex', { x: 680, y: 560, s: 0.9, t: c.t, look: o.look ?? 0.6, eyes: o.eyes, mouth: o.mouth, L: [650 + Math.sin(k * 20) * 6 * typing, 462], R: [700 + Math.cos(k * 18) * 6 * typing, 462] }]], () => deskTable(560, 1120, 470, '#5a4a3e'));
  rr(620, 452, 120, 16, 4); fs('#30343c', 2); monitor(760, 288, 250, 150, '#0e1a2a', o.screen || ((x, y, w, h) => { for (let q = 0; q < 6; q++) line(x + 12, y + 16 + q * 20, x + 30 + ((q * 37 + Math.floor(c.t * 4) * 13) % (w - 50)), y + 16 + q * 20, 5, '#7fc8ff'); }));
  rr(1030, 320, 74, 150, 6); fs('#20232a', 3); for (let i = 0; i < 2; i++) { circ(1067, 360 + i * 50, 16); fs('#30343c', 2); } glow(1067, 400, 90, 'rgba(118,185,0,A)', 0.25); }
def('a3_alex:alex_desk', c => {         // Alex in his hoodie typing fast; name tag on "Alex"; a little network appears on his screen on "neural"
  const nu = clamp(ai3_sn(c, 'neural') / 0.5);
  ai3_alexDesk(c, { screen: (x, y, w, h) => { for (let q = 0; q < 6; q++) line(x + 12, y + 16 + q * 20, x + 30 + ((q * 37 + Math.floor(c.t * 4) * 13) % (w - 50)), y + 16 + q * 20, 5, `rgba(127,200,255,${1 - nu})`);
    if (nu > 0) { X.globalAlpha = nu; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) line(x + 50, y + 30 + a * 40, x + 120, y + 30 + b * 40, 2, '#7fc8ff'); for (let b = 0; b < 3; b++) line(x + 120, y + 30 + b * 40, x + 190, y + 70, 2, '#7fc8ff');
      for (let a = 0; a < 3; a++) { circ(x + 50, y + 30 + a * 40, 9); fs(GREEN, 2); circ(x + 120, y + 30 + a * 40, 9); fs(GREEN, 2); } circ(x + 190, y + 70, 11); fs(GOLD, 2); X.globalAlpha = 1; } } });
  tag(680, 230, 'ALEX KRIZHEVSKY', ai3_sn(c, 'alex') / 0.35, 28);
}, { push: [1.5, 1.56], focus: [790, 380] });
def('a3_alex:learn', c => {             // insert: a cat photo slides into a little network; wrong, wrong, then right, tick by tick; the links thicken
  X.fillStyle = '#132042'; X.fillRect(0, 0, 1280, 720); const n = Math.floor(c.tc / 0.8), ph = (c.tc % 0.8) / 0.8, skill = clamp(c.tc / (c.dur * 0.85));
  ai3_photo(lerp(-120, 200, ease(clamp(ph * 3))), 330, 200, 170, (n * 3) % 2 === 0 ? 0 : 0, -0.05);
  const L1 = [210, 330, 450], L2 = [250, 410], xs = [420, 640, 860];
  for (const a of L1) for (const b of L2.concat([330])) line(xs[0], a, xs[1], b, 2 + skill * 6, `rgba(118,185,0,${0.3 + skill * 0.7})`);
  for (const b of L2.concat([330])) line(xs[1], b, xs[2], 330, 2 + skill * 6, `rgba(118,185,0,${0.3 + skill * 0.7})`);
  for (const a of L1) { circ(xs[0], a, 22); fs('#2b3a5a', 3); } for (const b of L2.concat([330])) { circ(xs[1], b, 22); fs('#2b3a5a', 3); }
  const pulse = clamp((ph - 0.3) / 0.4); circ(lerp(xs[0], xs[2], pulse), 330, 10); fs(GOLD, 0); circ(xs[2], 330, 30); fs(ph > 0.7 ? (n >= 2 ? '#2ecc71' : '#e74c3c') : '#2b3a5a', 3);
  if (ph > 0.7) { rr(940, 300, 200, 60, 10); fs('#fffdf3', 3); txt(1040, 332, n >= 2 ? 'CAT' : ['DOG', 'CAR'][n % 2], 36, n >= 2 ? '#1e8449' : '#c0392b'); }
  for (let i = 0; i < Math.min(n + (ph > 0.7 ? 1 : 0), 6); i++) { const ok = i >= 2; if (ok) ai3_tick(380 + i * 90, 560, 20, 1); else ai3_cross(380 + i * 90, 560, 18, 1); }
  tag(640, 110, 'LEARNS FROM EXAMPLES', ai3_sn(c, 'examples') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a3_alex:hinton', c => {            // Hinton leans in over Alex's shoulder and points at the screen; name tag on "Geoffrey"
  const lean = ease(clamp(c.tc / 0.8));
  const hp = { x: 560, y: 600, f: 1, t: c.t, pose: 'bow', k: 0.4 * lean, look: 1, eyes: 'dot', mouth: 'smile' };
  ai3_alexDesk(c, { look: c.tc > 1.2 ? -0.6 : 0.6, typing: c.tc > 1.2 ? 0 : 1, before: () => P('hinton', hp) });
  P('hinton', { ...hp, only: 'arms', R: [lerp(600, 800, lean), lerp(470, 370, lean)] });
  tag(480, 210, 'GEOFFREY HINTON', ai3_sn(c, 'geoffrey') / 0.35, 28);
}, { push: [1.22, 1.27], focus: [700, 400] });
function ai3_case(c) { X.fillStyle = '#1a1c22'; X.fillRect(0, 0, 1280, 720); rr(120, 60, 1040, 600, 16); fs('#2a2e36', 6); rr(160, 100, 960, 520, 8); fs('#1e5a3a', 3);
  for (let i = 0; i < 26; i++) line(180 + rnd(i) * 900, 120 + rnd(i + 4) * 480, 180 + rnd(i + 8) * 900, 120 + rnd(i + 4) * 480, 2, 'rgba(160,220,170,.35)');
  rr(220, 140, 160, 160, 6); fs('#9aa3ad', 3); for (let i = 0; i < 6; i++) line(230, 152 + i * 24, 370, 152 + i * 24, 4, '#6f7680');
  for (let i = 0; i < 4; i++) { rr(470 + i * 40, 140, 22, 200, 3); fs('#2b2f3a', 2); } for (const y of [430, 560]) { rr(300, y, 720, 18, 4); fs('#111', 2); line(306, y + 9, 1014, y + 9, 2, GOLD); } }
function ai3_bigCard(x, y, s, fanA, glowA = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-340, -90, 680, 180, 14); fs('#25282f', 4); rr(-340, 60, 680, 30, 6); fs('#3a3f4a', 3);
  for (const k of [-170, 120]) { circ(k, -10, 72); fs('#15171c', 3); X.save(); X.translate(k, -10); X.rotate(fanA); for (let b = 0; b < 7; b++) { X.rotate(Math.PI * 2 / 7); ell(30, 0, 30, 11); fs('#4a4f5a', 2); } X.restore(); circ(k, -10, 16); fs(GREEN, 2); }
  txt(-25, -64, 'GEFORCE', 26, '#cfd6dd'); if (glowA > 0) { glow(-25, 40, 220, 'rgba(118,185,0,A)', 0.55 * glowA); otxt(-25, 40, 'CUDA', 52, GREEN, 'center', 8); }
  rr(-300, 90, 520, 16, 2); fs(GOLD, 2); X.restore(); }
def('a3_alex:cards_in', c => {          // close inside the PC: two GeForce cards slot down into the board, one on "two", one on "NVIDIA"
  ai3_case(c); for (const [i, w] of [[0, 'two'], [1, 'nvidia']]) { const u = ease(clamp((ai3_sn(c, w) + 0.25) / 0.45)), y = lerp(-140, [430, 560][i] - 22, u);
    X.save(); X.translate(660, y); X.scale(0.95, 0.42); rr(-360, -150, 720, 150, 12); fs('#25282f', 4); for (const k of [-180, 120]) { circ(k, -75, 58); fs('#15171c', 3); } rr(-360, -150, 720, 26, 8); fs(GREEN, 3); X.restore();
    txt(660, y - 50, 'GEFORCE', 22, '#cfd6dd'); if (u < 1) { circ(320, y - 40, 22); fs(FIG.HEAD, 3); circ(1000, y - 40, 22); fs(FIG.HEAD, 3); }
    if (u >= 1 && clamp((ai3_sn(c, w) - 0.2) / 0.3) < 1) glow(660, y, 300, 'rgba(255,255,255,A)', 0.4 * (1 - clamp((ai3_sn(c, w) - 0.2) / 0.3))); }
  tag(860, 360 - 20, '2 GAMING CARDS', ai3_sn(c, 'gaming') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [660, 420] });
def('a3_alex:fans', c => {              // close on one card: the fans spin up, the CUDA logo lights on "CUDA"
  X.fillStyle = '#1e5a3a'; X.fillRect(0, 0, 1280, 720); const sp = 2 + c.tc * 18;
  ai3_bigCard(640, 340, 1.4, c.t * sp, clamp(ai3_sn(c, 'cuda') / 0.3));
  for (let i = 0; i < 6; i++) { const p = (c.t * 1.5 + i / 6) % 1; X.save(); X.globalAlpha = 0.4 * (1 - p); line(160 + i * 30, 620 - p * 500, 180 + i * 30, 590 - p * 500, 4, '#bfe6c9'); X.restore(); }
}, { push: [1.0, 1.06], focus: [620, 330] });

// ======================= a3_win =======================
function ai3_board(c, rows, flipT) { X.fillStyle = '#10141c'; X.fillRect(0, 0, 1280, 720); rr(180, 80, 920, 480, 14); fs('#1b2130', 5); txt(640, 130, 'IMAGENET 2012 · RESULTS', 34, '#cfd6dd');
  rows.forEach(([name, pct, col], i) => { const y = 220 + i * 110, f = clamp((c.tc - flipT[i]) / 0.3);
    rr(230, y - 42, 820, 84, 8); fs('#0b0f1a', 3); const sq = Math.abs(Math.cos(f * Math.PI)); X.save(); X.translate(640, y); X.scale(1, Math.max(0.05, sq));
    const show = f > 0.5 ? [name, pct, col] : (c.tc < flipT[i] ? ['------', '--', '#555'] : ['######', '##', '#555']); txt(-360, 4, String(i + 1), 44, '#9aa3ad'); txt(-300, 4, show[0], 48, show[2], 'left'); txt(370, 4, show[1], 48, show[2], 'right'); X.restore(); }); }
def('a3_win:score', c => {              // a split-flap scoreboard flips; ALEXNET lands on the top row on "AlexNet"
  const ta = ai3_wv(c, 'alexnet') - c.start;
  ai3_board(c, [['ALEXNET', '15%', '#7bed9f'], ['RUNNER-UP', '26%', '#ff9f7b'], ['THIRD', '27%', '#cfd6dd']], [ta - 0.1, 0.2, 0.5]);
  if (c.tc > ta + 0.3) { glow(640, 220, 380, 'rgba(118,237,159,A)', 0.25); tag(640, 600 - 20, 'WINS BY A MILE', ai3_sn(c, 'mile') / 0.35, 32); }
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a3_win:score_cu', c => {           // close: two bars of mistakes grow, 15% WRONG against 26%
  X.fillStyle = '#10141c'; X.fillRect(0, 0, 1280, 720); line(200, 540, 1080, 540, 5, '#5d6b82');
  const u1 = ease(clamp(ai3_sn(c, 'fifteen') / 0.6)), u2 = ease(clamp(ai3_sn(c, 'twenty') / 0.6));
  rr(330, 540 - 15 * 14 * u1, 220, 15 * 14 * u1, 6); fs(GREEN, 4); rr(730, 540 - 26 * 14 * u2, 220, 26 * 14 * u2, 6); fs('#e74c3c', 4);
  if (u1 > 0) otxt(440, 540 - 15 * 14 * u1 - 50, Math.round(15 * u1) + '%', 70, '#a6e35a'); if (u2 > 0) otxt(840, 540 - 26 * 14 * u2 - 50, Math.round(26 * u2) + '%', 70, '#ff7b7b');
  txt(440, 580, 'ALEXNET', 36, '#fff'); txt(840, 580, 'RUNNER-UP', 36, '#fff'); txt(640, 90 + 20, 'SHARE WRONG', 34, '#9aa3ad');
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a3_win:conf', c => {               // a conference hall seen from the back; the AlexNet slide is up; row by row, researchers spin round in their chairs, stunned
  wallRoom('#2f3446', '#262a38'); rr(330, 50, 620, 230, 8); fs('#f4f6f8', 5); txt(640, 115, 'ALEXNET', 50, INK); txt(640, 200, '15% WRONG', 60, '#1e8449');
  const T0 = ai3_wv(c, 'whole') - c.start; const rows = [[440, 0.55, 7], [540, 0.72, 6], [690, 0.95, 5]];
  const looks = [['staff', '#5c8a8a', '#4a3826'], ['suit2', '#3d4a5c', '#6b4423'], ['curtis', '#3f6e4a', '#9a7b46'], ['staff2', '#b5838d', '#2a2a2a'], ['suit', '#555b66', '#3a3a3a'], ['gamer', '#2e86ab', '#3a2a1a'], ['white', '#7a8b99', '#d8d8d8']];
  rows.forEach(([y, s, n], r) => { for (let i = 0; i < n; i++) { const x = (i + 0.5) * 1280 / n + (r % 2) * 40 - 20, L = looks[(i + r * 3) % 7], turnT = T0 + (2 - r) * 0.25 + rnd(i + r * 9) * 0.5, on = c.tc > turnT;
      if (on) P(L[0], { x, y, s, rise: 0, t: c.t, f: 0, look: (640 - x) / 900 * 0.0, eyes: 'wide', mouth: 'o', seed: i + r * 10 }); else ai3_back(x, y, s, L[1], L[2]); }
    rr(-20, y - 70 * s, 1320, 80 * s, 6); fs('#5a2f3a', 3); });
}, { push: [1.0, 1.04], focus: [640, 360] });
function ai3_piece(x, y, w, h, col, knob, label) { X.save(); X.translate(x, y); X.beginPath(); X.moveTo(-w / 2, -h / 2); X.lineTo(w / 2, -h / 2);
  if (knob === 1) { X.lineTo(w / 2, -30); X.arc(w / 2 + 26, 0, 34, Math.PI * 1.15, Math.PI * 0.85, false); X.lineTo(w / 2, h / 2); } else X.lineTo(w / 2, h / 2);
  X.lineTo(-w / 2, h / 2); if (knob === -1) { X.lineTo(-w / 2, 30); X.arc(-w / 2 + 26, 0, 34, Math.PI * 0.85, Math.PI * 1.15, true); } X.closePath(); fs(col, 5);
  label.forEach((l, i) => txt(knob === 1 ? -14 : 24, (i - (label.length - 1) / 2) * 50, l, 44, '#fff')); X.restore(); }
def('a3_win:puzzle', c => {             // two puzzle pieces, NEURAL NETWORKS and GPU, slide together and click on "graphics"
  X.fillStyle = '#152033'; X.fillRect(0, 0, 1280, 720); const tc = ai3_wv(c, 'graphics') - c.start, u = ease(clamp(c.tc / tc));
  const d = lerp(240, 0, u) + (c.tc > tc ? 0 : 0); ai3_piece(440 - d, 340, 380, 260, '#4f7cac', 1, ['NEURAL', 'NETWORKS']); ai3_piece(840 + d + 0, 340, 380, 260, '#4c8a12', -1, ['GPU']);
  const k = c.tc - tc; if (k > 0) { glow(640, 340, 300, 'rgba(255,240,180,A)', 0.6 * clamp(1 - k / 0.6)); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = 60 + k * 300; if (k < 0.6) line(640 + Math.cos(a) * r, 340 + Math.sin(a) * r, 640 + Math.cos(a) * (r + 30), 340 + Math.sin(a) * (r + 30), 6, GOLD); } tag(640, 560, 'A PERFECT FIT', k / 0.35, 34); }
}, { push: [1.0, 1.04], focus: [640, 340] });
function ai3_gamerAtDesk(c, o = {}) { ai3_gamerRoom(c.t); const k = twos(c.t);
  seated([['gamer', { x: 600, y: 560, s: 0.95, t: c.t, look: 0.5, eyes: 'wide', mouth: o.mouth ?? 'smile', L: [560 + Math.sin(k * 22) * 8, 442], R: [650 + Math.cos(k * 19) * 10, 444] }]], () => { deskTable(420, 1000, 450, '#3a3340'); });
  const hy = ai3_headY(560, 0.95, 1); X.save(); X.translate(600 + 0.5 * 14 * 0.95 * 0, hy); X.scale(0.95, 0.95); X.beginPath(); X.arc(0, 0, 66, Math.PI * 1.1, Math.PI * 1.9); X.lineWidth = 8; X.strokeStyle = '#2b2f3a'; X.stroke(); for (const s2 of [-1, 1]) { rr(s2 * 64 - 10, -18, 20, 34, 8); fs('#e74c3c', 3); } X.restore();
  monitor(700, 250, 280, 170, '#0b0f1a', (x, y, w, h) => { X.fillStyle = '#1b3a5a'; X.fillRect(x, y, w, h); X.fillStyle = '#3d6b3a'; X.fillRect(x, y + h * 0.65, w, h); const e = (c.t * 1.7) % 1; circ(x + w * 0.7, y + h * 0.4, 10 + e * 50); X.fillStyle = `rgba(255,170,40,${1 - e})`; X.fill(); });
  rr(530, 432, 140, 14, 4); fs('#30343c', 2); rr(870, 470, 90, 130, 6); fs('#1d1f26', 3); glow(915, 535, 120, 'rgba(118,185,0,A)', 0.45 + 0.15 * Math.sin(c.t * 5)); rr(880, 500, 70, 20, 3); fs(GREEN, 2); }
def('a3_win:gamer_night', c => {        // a gamer at night, headset on, hammering the keys; the card under the desk glows green
  ai3_gamerAtDesk(c); tag(250, 330, 'GAMERS', ai3_sn(c, 'gamers') / 0.35, 30);
}, { push: [1.15, 1.2], focus: [680, 400] });
def('a3_win:card_brain', c => {         // close on the PC under the desk: through the glass, the card glows and a tiny brain lights up inside it on "AI"
  X.fillStyle = '#17141f'; X.fillRect(0, 0, 1280, 720); rr(-20, 0, 1320, 70, 0); fs('#3a3340', 4); line(160, 70, 160, 720, 30, '#2a2530');
  rr(360, 120, 560, 520, 18); fs('#1d1f26', 5); rr(400, 160, 480, 440, 10); fs('rgba(40,60,80,.6)', 3); const a = clamp(ai3_sn(c, 'ai') / 0.4);
  X.save(); X.translate(640, 400); X.scale(0.6, 0.6); rr(-340, -90, 680, 180, 14); fs('#25282f', 4); for (const k of [-170, 120]) { circ(k, -10, 72); fs('#15171c', 3); X.save(); X.translate(k, -10); X.rotate(c.t * 12); for (let b = 0; b < 7; b++) { X.rotate(Math.PI * 2 / 7); ell(30, 0, 30, 11); fs('#4a4f5a', 2); } X.restore(); } X.restore();
  glow(640, 400, 300, 'rgba(118,185,0,A)', 0.4 + 0.1 * Math.sin(c.t * 4));
  if (a > 0) { const p = 1 + 0.06 * Math.sin(c.t * 8); X.save(); X.translate(640, 300); X.scale(ai3_pop(a) * p, ai3_pop(a) * p); glow(0, 0, 120, 'rgba(255,140,200,A)', 0.7);
    for (const [bx, by, br] of [[-30, -10, 34], [0, -26, 36], [32, -8, 34], [-14, 18, 30], [20, 20, 28]]) { circ(bx, by, br); fs('#f6a6c8', 3); } line(0, -50, 0, 40, 3, '#c0608a'); X.restore();
    tag(640, 195, 'AI', ai3_sn(c, 'ai') / 0.35, 30); }
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a3_win:gamer_bow', c => {          // close: the gamer gets up from the desk, hand on belly, and takes a little bow on "welcome"
  ai3_gamerRoom(c.t); const b = ai3_sn(c, 'welcome'), k = b > 0 ? Math.sin(clamp(b / 1.3) * Math.PI) : 0, x = 600, y = 790, s = 1.45, sh = y - 172 * s;
  ai3_gamer({ x, y, s, f: 1, t: c.t, pose: 'bow', k: k * 1.3, look: 1, eyes: k > 0.3 ? 'shut' : 'dot', mouth: 'smile', R: [x + 40 * s, sh + 60 * s], hx: Math.sin(0.715 * k) * 86 * s, dy: (1 - Math.cos(0.715 * k)) * 86 * s });
}, { push: [1.0, 1.03], focus: [640, 400] });

// ======================= a3_dgx =======================
function ai3_labScene(c, o = {}) { ai3_lab(c.t, o); }
def('a3_dgx:jacket_on', c => {          // Jensen, now grey, swings the black leather jacket on: shirt -> jacket lands on "jacket", collar flick, glint
  ai3_lab(c.t); deskTable(60, 420, 470, '#c79a6b'); for (let i = 0; i < 2; i++) monitor(110 + i * 160, 350, 120, 80, '#123');
  const T = ai3_wv(c, 'jacket') - c.start, u = ease(clamp((c.tc - (T - 0.9)) / 0.9)), x = 700, s = 1.25, y = 640, sh = y - 172 * s;
  shadowAt(x, y, 150);
  if (u < 1) {
    const a = u * Math.PI, jx = x + Math.cos(a) * 80 * s, jy = sh - 30 * s - Math.sin(a) * 90 * s + u * 40 * s;
    if (u > 0.5) ai3_jacket(jx, jy, s, 0, 1);
    fig({ ...LOOK.jnow, col: '#6b7380', col2: null, x, y, s, f: 0, t: twos(c.t), eyes: u > 0 ? 'wide' : 'dot', mouth: 'flat', seed: 3, L: u > 0.4 ? [jx - 40 * s, jy + 6 * s] : null, R: [jx + (u > 0.4 ? 40 : 0) * s, jy] });
    if (u <= 0.5) ai3_jacket(jx, jy, s, u * 0.6, 0);
  } else {
    const k = c.tc - T; P('jnow', { x, y, s, t: c.t, f: 0, mouth: 'smile', L: k < 0.5 ? [x - 20 * s, sh + 10 * s] : null, R: k < 0.5 ? [x + 20 * s, sh + 10 * s] : null });
    X.save(); X.translate(x, sh); X.scale(s, s); poly([[-16, 2], [-34, -6], [-28, 30]]); fs('#2a2c33', 2); poly([[16, 2], [34, -6], [28, 30]]); fs('#2a2c33', 2); X.restore();
    if (k < 0.8) { const g = clamp(k / 0.8); X.save(); X.globalAlpha = 1 - g; X.translate(x + 60, sh + 20 + g * 60); X.rotate(g * 2); poly([[0, -26], [6, -6], [26, 0], [6, 6], [0, 26], [-6, 6], [-26, 0], [-6, -6]]); fs('#fff', 2); X.restore(); }
  }
  tag(x - 230, 300, 'LEATHER JACKET', ai3_sn(c, 'leather') / 0.35, 28);
}, { push: [1.25, 1.3], focus: [680, 360] });
def('a3_dgx:lab_turn', c => {           // wide lab: an AI sign lights up on the wall; desk by desk, everyone swivels to face it
  ai3_lab(c.t, { board: (x, y, w, h) => { const on = clamp(ai3_sn(c, 'turns') / 0.3); if (on > 0) { glow(x + w / 2, y + h / 2, 220, 'rgba(118,185,0,A)', 0.5 * on); X.save(); X.translate(x + w / 2, y + h / 2); X.scale(ai3_pop(on), ai3_pop(on)); otxt(0, 0, 'AI', 140, GREEN, 'center', 10); X.restore(); } } });
  deskTable(30, 760, 470, '#c79a6b'); for (let i = 0; i < 4; i++) monitor(80 + i * 180, 370, 110, 70, '#123', (x, y, w, h) => { for (let q = 0; q < 3; q++) line(x + 8, y + 12 + q * 16, x + w - 20, y + 12 + q * 16, 4, '#5d8aa8'); });
  const T = ai3_wv(c, 'turns') - c.start, ppl = [['staff', 130, '#5c8a8a', '#4a3826'], ['staff2', 320, '#b5838d', '#2a2a2a'], ['suit2', 510, '#3d4a5c', '#6b4423'], ['curtis', 700, '#3f6e4a', '#9a7b46']];
  for (const [k, x, col, hc] of ppl) { const tt = T + 0.25 + (700 - x) / 900, turned = c.tc > tt, sp = clamp((c.tc - tt) / 0.3);
    line(x, 560, x, 590, 7); for (const d of [-26, 0, 26]) { circ(x + d, 594, 6); fs('#2a2a2a', 2); } rr(x - 38, 540, 76, 16, 6); fs('#3a3f4a', 2);
    if (turned) P(k, { x, y: 600, s: 0.8, f: 1, rise: 0, t: c.t, look: 1, eyes: 'wide', mouth: 'o', seed: x }); else ai3_back(x, 600, 0.8, col, hc);
    if (sp > 0 && sp < 1) { X.save(); X.globalAlpha = 1 - sp; for (let i = 0; i < 3; i++) { X.beginPath(); X.ellipse(x, 450, 70 + i * 12, 20 + i * 4, 0, 0.2, Math.PI - 0.2); X.lineWidth = 4; X.strokeStyle = '#555'; X.stroke(); } X.restore(); } }
  P('jnow', { x: 1180, y: 600, f: -1, t: c.t, pose: c.tc > T ? 'point' : 'stand', R: c.tc > T ? [1100, 300] : null, look: -1 }); shadowAt(1180, 600, 110);
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a3_dgx:dgx', c => {                // close: the gold-and-black DGX-1 rises on a turntable under a spotlight; tags on "supercomputer" and "single box"
  X.fillStyle = '#0d0f14'; X.fillRect(0, 0, 1280, 720); X.save(); X.globalAlpha = 0.12; X.fillStyle = '#fff'; poly([[600, -20], [680, -20], [960, 560], [320, 560]]); X.fill(); X.restore();
  ell(640, 560, 330, 50); fs('#20242e', 4); ell(640, 552, 330, 50); fs('#2c313d', 3);
  const u = ease(clamp(c.tc / 1.2)); ai3_dgx(640, lerp(700, 552, u), 1.5, 0, c.t);
  tag(640, 130 - 0, 'AI SUPERCOMPUTER', ai3_sn(c, 'supercomputer') / 0.35, 34); tag(640, 600, 'IN ONE BOX', ai3_sn(c, 'single') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 400] });
def('a3_dgx:openai_door', c => {        // wide: the office door opens and Jensen wheels the DGX-1 in on a trolley; tag OPENAI, 2016
  ai3_office(c.t, { open: 1 }); const u = ease(clamp(c.tc / (c.dur * 0.8))), x = lerp(-120, 620, u), roll = u < 1;
  ai3_trolley(x + 200, 600, 0.8, c.t, roll); P('jnow', { x: x - 40, y: 600, f: 1, walk: roll, t: c.t, pose: 'push', mouth: 'smile', L: [x + 30, 448], R: [x + 30, 456] }); shadowAt(x - 40, 600, 100);
  tag(640, 290, 'OPENAI, 2016', ai3_sn(c, '2016') / 0.35, 32);
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a3_dgx:researchers', c => {        // medium: a handful of young researchers clap; the box beside them
  ai3_office(c.t, { open: 1 }); const T = ai3_wv(c, 'small') - c.start;
  const ppl = [['staff', 520], ['alex', 700], ['staff2', 880], ['suit', 1060]];
  ai3_trolley(260, 640, 0.75, c.t, 0);
  for (const [k, x] of ppl) { shadowAt(x, 640, 100); P(k, { x, y: 640, s: 0.95, f: 0, t: c.t + x, pose: c.tc > T + (x - 500) / 2000 ? 'clap' : 'stand', look: -0.6, eyes: 'dot', seed: x }); }
  tag(780, 210 + 20, 'A SMALL NEW LAB', ai3_sn(c, 'lab') / 0.35, 28);
}, { push: [1.12, 1.16], focus: [700, 400] });
def('a3_dgx:sign_lid', c => {           // top-down on the lid: his hand signs in silver marker on "signs"; a red bow pops on top on "birthday"
  X.fillStyle = '#e9edf1'; X.fillRect(0, 0, 1280, 720);
  rr(140, 80, 1000, 560, 10); fs('#1c1d22', 6); rr(140, 560, 1000, 80, 8); fs('#c9a227', 4); for (let k = 0; k < 40; k++) { ell(160 + k * 24.5, 600, 7, 6); X.fillStyle = '#a8841c'; X.fill(); }
  txt(240, 120, 'DGX-1', 30, '#5d636b'); const su = clamp(ai3_sn(c, 'signs') / 1.6);
  ai3_sig(560, 320, 560, su, '#f2f2f2', 7);
  const p = clamp(su), hx = ai3_sigX(p, 560, 560), hy = ai3_sigY(p, 320, 560);
  const done = c.t > ai3_wv(c, 'birthday') - 0.2, ax = done ? lerp(hx, 1300, clamp((c.t - ai3_wv(c, 'birthday') + 0.2) / 0.4)) : hx, ay = done ? lerp(hy, 760, clamp((c.t - ai3_wv(c, 'birthday') + 0.2) / 0.4)) : hy;
  capsule(ax + 80, ay + 90, ax + 620, ay + 560, 120); fs('#43464f', 5); line(ax + 110, ay + 100, ax + 500, ay + 420, 6, 'rgba(255,255,255,.22)'); line(ax, ay, ax + 44, ay + 54, 12, '#d9dde2'); line(ax, ay, ax + 6, ay + 8, 7, '#333'); circ(ax + 56, ay + 66, 40); fs(FIG.HEAD, 4);
  const b = ai3_sn(c, 'birthday'); if (b > 0) { const s = ai3_pop(b / 0.35); X.save(); X.translate(980, 220); X.scale(s, s); for (const k of [-1, 1]) { X.beginPath(); X.moveTo(0, 0); X.bezierCurveTo(k * 90, -80, k * 130, 40, 0, 0); fs('#e74c3c', 4); } poly([[-10, 6], [-60, 110], [-30, 100], [-20, 130]]); fs('#c0392b', 3); poly([[10, 6], [60, 110], [30, 100], [20, 130]]); fs('#c0392b', 3); circ(0, 0, 22); fs('#c0392b', 4); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 360] });

// ======================= a3_crypto =======================
function ai3_minerWalk(x, f, t, i, o = {}) { ai3_miner({ x, y: 600, f, walk: o.walk ?? true, t, pose: o.pose || 'hold', seed: i * 7, s: o.s, eyes: o.eyes, mouth: o.mouth, L: o.L, R: o.R, k: o.k,
  holdR: o.noPick ? o.holdR : (hx, hy) => ai3_pick(hx, hy, f) }); }
def('a3_crypto:miners_in', c => {       // wide: miners with pickaxes and headlamps march in through the shop door
  ai3_shop(c.t, { stock: 1 });
  for (let i = 0; i < 4; i++) { const x = lerp(-200 - i * 210, 1000 - i * 210, clamp(c.tc / (c.dur + 0.5))); shadowAt(x, 600, 100); ai3_minerWalk(x, 1, c.t, i, { s: 0.92 }); }
  tag(640, 170 + 0, 'CRYPTO MINERS', ai3_sn(c, 'miners') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 400] });
function ai3_rig(x, y, t, coins) { rr(x, y, 360, 230, 6); fs(null, 6); for (let r = 0; r < 2; r++) { line(x, y + 115 * (r + 1), x + 360, y + 115 * (r + 1), 6, '#8a8f97');
    for (let k = 0; k < 5; k++) { const cx = x + 40 + k * 70, cy = y + 60 + r * 115; X.save(); X.translate(cx, cy); X.rotate(Math.PI / 2); card(0, 0, 0.8, 0); X.restore(); glow(cx, cy, 40, 'rgba(118,185,0,A)', 0.3 + 0.2 * Math.sin(t * 9 + k + r)); } } }
def('a3_crypto:rigs', c => {            // medium: rigs packed with cards hum; coins pop out of them, nonstop
  X.fillStyle = '#23262e'; X.fillRect(0, 0, 1280, 720); X.fillStyle = '#1a1c22'; X.fillRect(0, 600, 1280, 120); line(0, 600, 1280, 600, 3);
  for (const [x, y] of [[90, 120], [520, 120], [90, 370], [520, 370]]) ai3_rig(x, y, c.t); rr(940, 140, 300, 440, 6); fs('#2e333d', 4); txt(1090, 360, '24/7', 72, GREEN);
  const T = ai3_wv(c, 'coins') - c.start - 0.6; for (let i = 0; i < 16; i++) { const p = ((c.tc - T) * 0.9 - i * 0.13); if (p < 0) continue; const q = p % 1, sx = 160 + (i % 4) * 230 + (i % 2) * 60, sy = 260 + Math.floor(i / 4 % 2) * 250;
    ai3_coin(sx + q * 60, sy - q * 260 + q * q * 160, 22, c.t * 6 + i); }
  tag(1090, 230, 'NONSTOP', ai3_sn(c, 'nonstop') / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a3_crypto:armfuls', c => {         // wide: miners stagger out with towers of card boxes in their arms; the shelves empty
  const u = clamp(c.tc / c.dur); ai3_shop(c.t, { stock: 1 - u });
  for (let i = 0; i < 3; i++) { const f = -1, x = lerp(1200 + i * 230, 120 + i * 230, clamp(c.tc / (c.dur + 0.4))), s = 0.92, sh = 600 - 172 * s, bx = x + f * 46;
    shadowAt(x, 600, 100); ai3_miner({ x, y: 600, s, f, walk: true, t: c.t, pose: 'stand', seed: i, L: [bx - 30, sh + 40], R: [bx + 30, sh + 40], lamp: 0 });
    for (let k = 0; k < 4; k++) ai3_gpuBox(bx + Math.sin(c.t * 6 + i + k) * 3, sh + 70 - k * 46, 66, 46); circ(bx - 34, sh + 50, 8.5); fs(FIG.HEAD, 2.5); circ(bx + 34, sh + 50, 8.5); fs(FIG.HEAD, 2.5); }
  tag(640, 170, 'EVERY CARD', ai3_sn(c, 'every') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a3_crypto:gamer_shelf', c => {     // close: a gamer stares at the empty shelf, SOLD OUT; a tumbleweed rolls along the shelf
  wallRoom('#f0e6d6', '#a68b6d', 720); for (let r = 0; r < 2; r++) { rr(-20, 260 + r * 220, 820, 18, 3); fs('#8a6a4a', 3); rr(300, 278 + r * 220, 80, 30, 2); fs('#fff', 2); txt(340, 293 + r * 220, '$ ---', 16, '#c0392b'); }
  tag(330, 180, 'SOLD OUT', clamp(c.tc / 0.35), 34, '#7a1f1f');
  const tx = lerp(-120, 900, clamp(c.tc / c.dur)), ty = 480 - 40 - Math.abs(Math.sin(c.tc * 5)) * 30; X.save(); X.translate(tx, ty); X.rotate(c.tc * 6); for (let i = 0; i < 9; i++) { X.beginPath(); X.ellipse(0, 0, 38, 14, i * 0.7, 0, Math.PI * 2); X.lineWidth = 3; X.strokeStyle = '#a07a40'; X.stroke(); } X.restore();
  P('gamer', { x: 1000, y: 900, s: 1.7, f: -1, t: c.t, look: -1, eyes: 'wide', mouth: c.tc > 1 ? 'flat' : 'o' });
}, { push: [1.0, 1.03], focus: [640, 360] });
def('a3_crypto:miner_cheer', c => {     // medium: miners cheer under a coin price chart that shoots up
  ai3_shop(c.t, { stock: 0 }); rr(330, 60, 620, 250, 10); fs('#0b0f1a', 4); txt(640 - 200, 90, 'COIN PRICE', 22, '#9aa3ad');
  const u = clamp(c.tc / (c.dur * 0.8)); X.beginPath(); for (let k = 0; k <= 30 * u; k++) { const x = 360 + k * 18, y = 280 - Math.pow(k / 30, 2.2) * 180 - Math.sin(k * 1.7) * 6; k ? X.lineTo(x, y) : X.moveTo(x, y); } X.lineWidth = 7; X.strokeStyle = GREEN; X.stroke();
  for (let i = 0; i < 3; i++) { const x = 400 + i * 240; shadowAt(x, 640, 110); ai3_miner({ x, y: 640, s: 0.95, f: 0, t: c.t + i * 0.3, pose: 'cheer', seed: i, lamp: 0 }); }
}, { push: [1.1, 1.14], focus: [640, 380] });
def('a3_crypto:coin_crack', c => {      // close: a big coin, a crack zigzags across it on "crashes", the halves fall apart
  X.fillStyle = '#1a1c22'; X.fillRect(0, 0, 1280, 720); const k = ai3_sn(c, 'crashes'), cr = clamp(k / 0.3), fall = clamp((k - 0.4) / 1.0);
  for (const side of [-1, 1]) { X.save(); X.translate(640 + side * fall * 120, 330 + fall * fall * 600); X.rotate(side * fall * 0.8); X.beginPath();
      if (side < 0) X.rect(-400, -400, 400 + 0, 800); else X.rect(0, -400, 400, 800); if (cr < 1) X.rect(-400, -400, 800, 800); X.clip(); ai3_coin(0, 0, 220, 0); X.restore(); if (cr < 1) break; }
  if (cr > 0 && fall <= 0) { X.beginPath(); const pts = [[0, -220], [-30, -140], [25, -60], [-20, 20], [30, 100], [0, 220]]; for (let i = 0; i < pts.length * cr; i++) { const [px, py] = pts[i]; i ? X.lineTo(640 + px, 330 + py) : X.moveTo(640 + px, 330 + py); } X.lineWidth = 8; X.strokeStyle = INK; X.stroke(); }
  tag(640, 90 + 40, '2018', ai3_sn(c, '2018', c.start - 2) / 0.35 + 1, 32); if (fall > 0) tag(640, 560, 'CRASH', (k - 0.4) / 0.35, 40, '#7a1f1f');
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a3_crypto:miners_out', c => {      // wide: the miners drop their pickaxes with a clatter and trudge out the door
  ai3_shop(c.t, { stock: 0 }); const T = ai3_wv(c, 'stop') - c.start;
  for (let i = 0; i < 3; i++) { const d = c.tc - T - i * 0.15, x0 = 800 + i * 160, dropped = d > 0, x = dropped ? lerp(x0, x0 - 700, clamp((d - 0.4) / 2.6)) : x0;
    if (dropped) { const fu = clamp(d / 0.35); ai3_pick(x0 + 40, lerp(430, 590, fu * fu), 1, lerp(0, Math.PI / 2, fu)); }
    shadowAt(x, 600, 100); ai3_miner({ x, y: 600, s: 0.92, f: dropped && d > 0.4 ? -1 : -1, walk: dropped && d > 0.4, t: c.t, pose: dropped ? 'slump' : 'hold', seed: i, lamp: 0, holdR: dropped ? null : (hx, hy) => ai3_pick(hx, hy, -1) }); }
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a3_crypto:warehouse', c => {       // wide: Jensen alone among towers of unsold card boxes; a box slides off a stack and thumps beside him
  BG.warehouse(c.t); for (let c2 = 0; c2 < 11; c2++) { if (c2 === 5) continue; const h = 4 + (c2 * 3) % 4; for (let r = 0; r < h; r++) box(30 + c2 * 112, 600 - (r + 1) * 82, 104, 80, r % 2 ? '#a67c52' : '#b98a5c', 'GPU', '#fff', 20); }
  const T = 1.0, u = clamp((c.tc - T) / 0.5), bx = lerp(756, 700, u), by = lerp(600 - 5 * 82, 600 - 82, u * u); box(bx, by, 104, 80, '#b98a5c', 'GPU', '#fff', 20);
  shadowAt(620, 600, 100); P('jnow', { x: 620, y: 600, s: 0.9, f: 0, t: c.t, pose: 'slump', look: c.tc > T + 0.5 ? 0.8 : 0 });
  tag(620, 150, 'NOBODY WANTS THEM', ai3_sn(c, 'nobody') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 380] });

// ======================= a3_mellanox =======================
def('a3_mellanox:j_idea', c => {        // medium: Jensen at the lab whiteboard draws one chip, then many joined into one big one
  const k = c.tc, x = 820;
  ai3_lab(c.t, { board: (bx, by, w, h) => { const u1 = clamp(k / 0.6), u2 = clamp((k - 0.9) / 1.4); X.save(); X.globalAlpha = u1; rr(bx + 30, by + 80, 50, 50, 6); fs(null, 4); txt(bx + 55, by + 105, '1', 22, INK); X.restore();
    if (u2 > 0) { line(bx + 95, by + 105, bx + 95 + 50 * u2, by + 105, 4); for (let i = 0; i < Math.floor(u2 * 12); i++) { rr(bx + 160 + (i % 4) * 36, by + 50 + Math.floor(i / 4) * 40, 26, 26, 4); fs(null, 3); } if (u2 >= 1) { rr(bx + 150, by + 40, 150, 130, 8); X.lineWidth = 4; X.strokeStyle = GREEN; X.stroke(); } } } });
  const u = clamp(k / 0.6), hx = 860 + (k < 0.9 ? 55 : 230 + Math.sin(k * 9) * 40), hy = 270 + Math.cos(k * 11) * 20;
  shadowAt(760, 640, 120); P('jnow', { x: 760, y: 640, s: 1.1, f: 1, t: c.t, look: 1, R: [hx, hy], holdR: (a, b) => { line(a, b, a + 10, b - 26, 8, '#2b6cb0'); } });
  tag(420, 300, 'A BIGGER IDEA', ai3_sn(c, 'bigger') / 0.35, 30);
}, { push: [1.28, 1.32], focus: [800, 380] });
def('a3_mellanox:one_chip', c => {      // close: one chip on the lab table, it glows and races; tag ONE CHIP
  X.fillStyle = '#e8e1d4'; X.fillRect(0, 0, 1280, 720); X.fillStyle = '#c79a6b'; X.fillRect(0, 430, 1280, 290); line(0, 430, 1280, 430, 4);
  const s = 2.2; ell(640, 520, 170, 26); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill(); X.save(); X.translate(640, 430); X.scale(1, 0.55); chip(0, 120, s); X.restore();
  glow(640, 497, 260, 'rgba(118,185,0,A)', 0.35 + 0.15 * Math.sin(c.t * 10)); for (let i = 0; i < 5; i++) { const p = (c.t * 2 + i / 5) % 1; line(820 + p * 300, 470 + i * 14, 880 + p * 300, 470 + i * 14, 4, `rgba(118,185,0,${1 - p})`); }
  tag(640, 230, 'ONE CHIP: FAST', ai3_sn(c, 'chip') / 0.35 + 0.4, 34);
}, { push: [1.0, 1.06], focus: [640, 450] });
def('a3_mellanox:many_chips', c => {    // wide: two chips and a cable, then a hundred, then the camera pulls out to a hall of thousands wired as one
  X.fillStyle = '#0f1418'; X.fillRect(-6000, -4000, 13000, 9000); const u = c.u, N = u < 0.3 ? 1 : u < 0.6 ? 5 : 40, sp = 120;
  for (let r = -N; r <= N; r++) for (let k = -N; k <= N + 1; k++) { if (N === 1 && (r !== 0 || k < 0 || k > 1)) continue; const x = 560 + k * sp * 1.4, y = 360 + r * sp; if (k <= N && !(N === 1 && k === 1)) line(x, y, x + sp * 1.4, y, 6, GREEN); if (r < N && N > 1) line(x, y, x, y + sp, 6, GREEN); chip(x, y, 0.55); }
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); tag(640, 170, u < 0.3 ? '2 CHIPS' : u < 0.6 ? '100 CHIPS' : 'THOUSANDS, AS ONE', 1 + (u % 0.3) * 10, 36); X.restore();
}, { push: [1, 1], focus: [640, 360], cam: c => ({ z: c.u < 0.3 ? 1.9 : c.u < 0.6 ? lerp(0.62, 0.55, (c.u - 0.3) / 0.3) : lerp(0.3, 0.12, ease((c.u - 0.6) / 0.4)) }) });
function ai3_spool(x, y, s, t, label = 'MELLANOX', roll = 0) { X.save(); X.translate(x, y); X.scale(s, s); circ(0, -150, 150); fs('#b98a5c', 5); X.save(); X.translate(0, -150); X.rotate(roll);
  for (let i = 0; i < 9; i++) { circ(0, 0, 118 - i * 8); X.lineWidth = 7; X.strokeStyle = i % 2 ? '#1e1f24' : '#2c2e35'; X.stroke(); } circ(0, 0, 40); fs('#8a6a4a', 4); for (let k = 0; k < 4; k++) { X.rotate(Math.PI / 2); circ(0, 22, 6); fs('#5a3a22', 0); } X.restore();
  rr(-130, -330, 260, 54, 8); fs('#fff', 3); txt(0, -302, label, 36, '#1a4f8a'); X.restore(); }
def('a3_mellanox:mellanox', c => {      // medium: a big cable spool rolls in across the lab floor, MELLANOX on it; tag ISRAEL
  ai3_lab(c.t); const u = ease(clamp(c.tc / 1.4)), x = lerp(-200, 640, u); ai3_spool(x, 640, 1.2, c.t, 'MELLANOX', x / 180); shadowAt(x, 640, 300);
  tag(640, 150, '2019', c.tc / 0.35, 30); tag(940, 330, 'ISRAEL', ai3_sn(c, 'israeli') / 0.35, 32);
}, { push: [1.12, 1.16], focus: [640, 420] });
def('a3_mellanox:wires', c => {         // medium: green cables snake off the spool and plug into a row of computers, which light up one by one
  ai3_lab(c.t); ai3_spool(170, 640, 0.7, c.t, 'MELLANOX', -c.t * 2);
  for (let i = 0; i < 5; i++) { const x = 380 + i * 175, u = clamp((c.tc - i * 0.3) / 0.6); rr(x, 300, 130, 300, 6); fs('#1f2a30', 4);
    for (let k = 0; k < 7; k++) { X.fillStyle = u >= 1 && Math.sin(c.t * 8 + k + i) > -0.3 ? GREEN : '#2f4a2f'; X.fillRect(x + 14, 318 + k * 36, 102, 12); }
    const sx = i === 0 ? 170 : x - 175 + 65, sy = i === 0 ? 470 : 560; X.beginPath(); for (let k = 0; k <= 20 * u; k++) { const p = k / 20, px = lerp(sx, x + 65, p), py = lerp(sy, 580, p) + Math.sin(p * Math.PI) * 50; k ? X.lineTo(px, py) : X.moveTo(px, py); } X.lineWidth = 8; X.strokeStyle = GREEN; X.stroke(); }
  tag(640, 220, 'WIRED TOGETHER', ai3_sn(c, 'wires') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 400] });
def('a3_mellanox:price', c => {         // close: a price tag on a string flips round onto the spool: $6.9B
  X.fillStyle = '#e8e1d4'; X.fillRect(0, 0, 1280, 720); X.fillStyle = '#9c8a73'; X.fillRect(0, 600, 1280, 120); ai3_spool(560, 700, 1.8, c.t, 'MELLANOX', 0);
  const u = clamp((ai3_sn(c, 'six') + 0.3) / 0.6), fl = Math.cos(u * Math.PI);
  line(780, 250, 880, 330 - 0, 3); X.save(); X.translate(960, 380); X.rotate(-0.15 + Math.sin(c.t * 2) * 0.04); X.scale(Math.max(0.05, Math.abs(fl)), 1);
  poly([[-120, -70], [100, -70], [140, 0], [100, 70], [-120, 70]]); fs(u > 0.5 ? '#fffdf3' : '#e8d9b8', 4); circ(110, 0, 10); fs('#e8e1d4', 3); if (u > 0.5) txt(-10, 4, '$6.9B', 64, '#2d6a1f'); X.restore();
}, { push: [1.0, 1.04], focus: [700, 380] });

// ======================= a3_arm =======================
function ai3_armStreet(t, o = {}) { sky('#9fc4e0', '#e3eef5'); skyline(600, '#a9b8c8', 5, 0); ai3_armTower(o.tx ?? 640, 600, o.tw ?? 520, o.th ?? 1100, t, 0); X.fillStyle = '#8c8f95'; X.fillRect(-200, 600, 1680, 220); line(-200, 600, 1480, 600, 3); }
def('a3_arm:j_look_up', c => {          // medium: Jensen tips his head back further and further, looking up past the top of the frame; a shadow falls over him
  ai3_armStreet(c.t, { tx: 640, tw: 900, th: 1400 }); const u = ease(clamp(c.tc / (c.dur * 0.8)));
  shadowAt(640, 640, 140); ai3_jfig({ x: 640, y: 640, s: 1.2, f: 0, lean: -0.22 * u, look: 0, eyes: 'wide', mouth: u > 0.5 ? 'o' : 'flat', t: c.t });
  X.save(); X.globalAlpha = 0.25 * u; X.fillStyle = '#0b1020'; X.fillRect(0, 0, 1280, 720); X.restore();
  tag(380, 400, '2020', ai3_sn(c, '2020') / 0.35 + 0.5, 30);
}, { push: [1.2, 1.25], focus: [640, 400], cam: c => ({ y: 40 * ease(c.u) }) });
def('a3_arm:arm_bldg', c => {           // low angle wide: the giant phone-shaped ARM tower narrows into the sky, a little Union flag flapping on top; clouds drift
  sky('#7fb3e0', '#e3eef5'); for (let i = 0; i < 4; i++) { const cx = ((i * 380 + c.t * 30) % 1600) - 160; ell(cx, 100 + i * 60, 90, 26); fs('#fff', 0); }
  ai3_armTower(640, 820, 880, 680, c.t, 0.45); X.save(); X.translate(0, 0); for (const [x0, w] of [[-60, 260], [1080, 260]]) { poly([[x0, 720], [x0 + w, 720], [x0 + w * 0.82, 220], [x0 + w * 0.18, 260]]); fs('#9aa8b8', 4); } X.restore();
  tag(330, 330, 'BRITISH', ai3_sn(c, 'british') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 300] });
function ai3_phone(x, y, s, t, i, on) { X.save(); X.translate(x, y); X.scale(s, s); rr(-34, -64, 68, 128, 12); fs('#22252c', 3); rr(-28, -54, 56, 108, 6); fs('#2b3a5a', 0); rr(-14, -60, 28, 4, 2); fs('#111', 0);
  rr(-16, -16, 32, 32, 4); fs(on ? '#0091bd' : '#3a4a6a', 2); if (on) { glow(0, 0, 40, 'rgba(0,180,255,A)', 0.5); txt(0, 1, 'ARM', 11, '#fff'); } X.restore(); }
def('a3_arm:phones', c => {             // medium: rows of phones; a wave lights the tiny ARM chip in each one
  X.fillStyle = '#20253a'; X.fillRect(0, 0, 1280, 720); const T = ai3_wv(c, 'inside') - c.start - 0.2;
  for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { const x = 150 + k * 140 + (r % 2) * 40, y = 150 + r * 170; ai3_phone(x, y, 1.0, c.t, r * 8 + k, c.tc > T + (k + r) * 0.08); }
  tag(640, 600, 'ALMOST EVERY PHONE', ai3_sn(c, 'every') / 0.35, 32);
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a3_arm:offer', c => {              // medium: in front of the ARM tower, Jensen hoists a giant cheque: $40B on "forty"
  ai3_armStreet(c.t, { tx: 860, tw: 520, th: 700 }); const u = ease(clamp((ai3_sn(c, 'offers') + 0.2) / 0.6)), x = 300, s = 1.1, sh = 640 - 172 * s;
  shadowAt(x, 640, 130); P('jnow', { x, y: 640, s, f: 1, t: c.t, mouth: 'smile', L: [x + 95, lerp(sh + 60, sh - 120, u)], R: [x + 110, lerp(sh + 70, sh - 110, u)] });
  ai3_cheque(x + 260, lerp(sh + 40, sh - 130, u), 0.95 * (0.6 + 0.4 * u), u > 0.5 && ai3_sn(c, 'forty') > -0.1 ? '$40B' : '$', -0.06);
  P('jnow', { x, y: 640, s, f: 1, t: c.t, only: 'arms', L: [x + 95, lerp(sh + 60, sh - 120, u)], R: [x + 110, lerp(sh + 70, sh - 110, u)] });
}, { push: [1.0, 1.04], focus: [640, 380] });
function ai3_logo(x, y, s, kind, t, i) { X.save(); X.translate(x, y + Math.sin(t * 5 + i) * 4); X.scale(s, s); const cols = ['#e74c3c', '#3498db', '#f39c12', '#8e44ad', '#16a085'];
  line(-22, 60, -26, 110, 6); line(22, 60, 26, 110, 6); ell(-28, 112, 14, 7); fs('#2a2a2a', 2); ell(28, 112, 14, 7); fs('#2a2a2a', 2);
  circ(0, 0, 66); fs(cols[kind], 5); X.fillStyle = '#fff';
  if (kind === 0) { poly([[0, -36], [11, -10], [38, -10], [16, 7], [24, 34], [0, 18], [-24, 34], [-16, 7], [-38, -10], [-11, -10]]); X.fill(); }
  if (kind === 1) { poly([[0, -36], [36, 30], [-36, 30]]); X.fill(); } if (kind === 2) { rr(-30, -30, 60, 60, 8); X.fill(); }
  if (kind === 3) { X.beginPath(); X.arc(0, 0, 32, 0, Math.PI * 2); X.arc(0, 0, 16, 0, Math.PI * 2, true); X.fill(); } if (kind === 4) { for (let k = 0; k < 3; k++) { X.beginPath(); X.arc(-20 + k * 20, 0, 12, Math.PI, 0); X.lineWidth = 8; X.strokeStyle = '#fff'; X.stroke(); } }
  X.restore(); }
def('a3_arm:chain', c => {              // wide: rival logos waddle in and link arms in a line in front of the tower; tag RIVALS
  ai3_armStreet(c.t, { tx: 640, tw: 600, th: 820 }); const n = 5, T = ai3_wv(c, 'rivals') - c.start;
  const xs = []; for (let i = 0; i < n; i++) { const u = ease(clamp((c.tc - T - i * 0.12) / 0.6)), x = lerp(i < 2 ? -100 : 1380, 200 + i * 220, u); xs.push(x); }
  const linked = c.tc > T + 1.1; for (let i = 0; i < n - 1; i++) if (linked) { const a = xs[i] + 60, b = xs[i + 1] - 60, my = 470 + Math.sin(c.t * 5 + i) * 4; line(a, 460, (a + b) / 2, my + 14, 6); line((a + b) / 2, my + 14, b, 460, 6); circ((a + b) / 2, my + 14, 9); fs(FIG.HEAD, 2.5); }
  for (let i = 0; i < n; i++) { shadowAt(xs[i], 600, 110); ai3_logo(xs[i], 488, 0.95, i, c.t, i); if (!linked) { line(xs[i] - 60, 470, xs[i] - 80, 520, 6); line(xs[i] + 60, 470, xs[i] + 80, 520, 6); } }
  tag(640, 290, 'RIVALS', ai3_sn(c, 'rivals') / 0.35 + 0.4, 34);
}, { push: [1.0, 1.04], focus: [640, 420] });
def('a3_arm:flags', c => {              // medium: three flags (USA, EU, UK) flap on poles; a calendar flips through eighteen months
  sky('#8fb8d8', '#dfe8ef'); X.fillStyle = '#8c8f95'; X.fillRect(0, 600, 1280, 120); line(0, 600, 1280, 600, 3);
  const fl = [[ai3_usFlag, 220, 'america'], [ai3_euFlag, 480, 'europe'], [ai3_ukFlag, 740, 'britain']];
  for (const [fn, x, w] of fl) { line(x, 600, x, 150, 7, '#5d636b'); circ(x, 146, 8); fs(GOLD, 2); const u = ease(clamp((c.tc - (x - 220) / 600) / 0.5)); fn(x + 4, lerp(520, 160, u), 160, 100, c.t); }
  const M = ['SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB'], i = Math.min(17, Math.floor(clamp(c.tc / (c.dur * 0.9)) * 18));
  X.save(); X.translate(1060, 360); X.scale(1.6, 1.6); rr(-60, -70, 120, 140, 8); fs('#f4efe2', 3); rr(-60, -70, 120, 38, 8); fs('#c0392b', 3); txt(0, -50, i < 4 ? '2020' : i < 16 ? '2021' : '2022', 22, '#fff'); txt(0, 14, M[i], 48, INK);
  const fp = (c.tc * 18 / (c.dur * 0.9)) % 1; if (i < 17) { X.save(); X.scale(1, Math.max(0.02, 1 - fp)); X.translate(0, 0); rr(-60, -32, 120, 100 * (1 - fp), 4); fs('#efe8d6', 2); X.restore(); } X.restore();
  tag(1060, 530, '18 MONTHS', ai3_sn(c, 'year') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a3_arm:denied', c => {             // close: the $40B cheque on a desk; a regulator's stamp slams DENIED on "gives"
  X.fillStyle = '#6d5a46'; X.fillRect(0, 0, 1280, 720); for (let i = 0; i < 8; i++) line(0, 80 + i * 90, 1280, 70 + i * 90, 2, 'rgba(0,0,0,.15)');
  ai3_cheque(620, 360, 1.7, '$40B', -0.04); const k = ai3_sn(c, 'gives'), d = clamp(-k / 0.4), hy = k < 0 ? lerp(330, -200, d) : 330 - Math.max(0, (k - 0.15)) * 1100;
  if (k > -0.05) { X.save(); X.translate(560, 330); X.scale(1.5, 1.5); stamp(0, 0, 'DENIED', (k + 0.05) / 0.6); X.restore(); }
  X.save(); X.translate(620, hy); rr(-90, -30, 180, 50, 8); fs('#5a2a2a', 4); rr(-24, -150, 48, 120, 10); fs('#8a5a33', 4); circ(0, -170, 40); fs('#8a5a33', 4); capsule(0, -200, 120, -560, 80); fs('#3d4a5c', 4); X.restore();
  tag(240, 140, 'FEBRUARY 2022', ai3_sn(c, 'february', c.start - 2) / 0.35 + 1, 28);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a3_arm:j_walk', c => {             // wide: Jensen trudges away from the tower, the crumpled cheque in his hand
  ai3_armStreet(c.t, { tx: 860, tw: 520, th: 700 }); const x = lerp(820, 280, clamp(c.tc / (c.dur + 0.4)));
  shadowAt(x, 600, 100); P('jnow', { x, y: 600, s: 0.9, f: -1, walk: true, t: c.t, eyes: 'down', mouth: 'flat', R: [x - 40, 600 - 0.9 * 100], holdR: (hx, hy) => ai3_cheque(hx - 6, hy + 10, 1.6, '', 0, 1) });
}, { push: [1.0, 1.04], focus: [640, 400] });

// ======================= a3_2022 =======================
def('a3_2022:street_grey', c => {       // wide: a grey street outside the exchange; every screen flashes red arrows pointing down; a sheet of paper drifts down
  ai3_street(c.t, { mood: 'grey', arrows: 1 }); for (let i = 0; i < 4; i++) { const p = (c.tc * 0.4 + i * 0.25) % 1; X.save(); X.translate(200 + i * 300 + Math.sin(c.t + i) * 40, p * 640); X.rotate(Math.sin(c.t * 2 + i)); rr(-24, -16, 48, 32, 2); fs('#efe8d6', 2); X.restore(); }
  tag(640, 120, 'CHIP STOCKS SLUMP', ai3_sn(c, 'slump') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a3_2022:half', c => {              // insert: the NVIDIA logo splits down the middle; the right half tumbles away on "half"
  X.fillStyle = '#10141c'; X.fillRect(0, 0, 1280, 720); const k = ai3_sn(c, 'half'), f = clamp(k / 1.2);
  for (const side of [-1, 1]) { X.save(); if (side === 1) { X.translate(640 + f * 120, 360 + f * f * 700); X.rotate(f * 1.1); X.translate(-640, -360); } X.beginPath(); side < 0 ? X.rect(0, 0, 640 - (k > 0 ? 6 : 0), 720) : X.rect(640, 0, 640, 720); X.clip();
    rr(300, 230, 680, 260, 20); fs('#1a1d26', 5); glow(640, 360, 360, 'rgba(118,185,0,A)', 0.35); otxt(640, 360, 'NVIDIA', 150, '#ffffff', 'center', 12); X.restore(); }
  if (k > 0 && k < 0.5) line(640, 220, 640, 500, 6, '#e74c3c'); tag(640, 600 - 30, '- HALF ITS VALUE', k / 0.35, 34, '#7a1f1f');
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a3_2022:j_jacket', c => {          // medium: on the grey street, Jensen tugs his leather jacket straight, chin up
  ai3_street(c.t, { mood: 'grey', arrows: 1 }); const x = 640, s = 1.35, y = 700, sh = y - 172 * s, tg = ai3_sn(c, 'big'), k = clamp(tg / 0.35), down = k > 0 && k < 1 ? Math.sin(k * Math.PI) * 30 : 0;
  shadowAt(x, y, 160); P('jnow', { x, y, s, f: 0, t: c.t, eyes: k >= 1 ? 'dot' : 'down', mouth: k >= 1 ? 'smile' : 'flat', L: [x - 24 * s, sh + 20 * s + down], R: [x + 24 * s, sh + 20 * s + down] });
  X.save(); X.translate(x, sh + down * 0.3); X.scale(s, s); poly([[-16, 2], [-34, -6], [-28, 30]]); fs('#2a2c33', 2); poly([[16, 2], [34, -6], [28, 30]]); fs('#2a2c33', 2); X.restore();
}, { push: [1.0, 1.03], focus: [640, 360] });
def('a3_2022:game_box', c => {          // close: his hands hold up a gaming-card box; it turns to show GAMING on the front
  ai3_street(c.t, { mood: 'grey' }); X.fillStyle = 'rgba(40,44,52,.55)'; X.fillRect(0, 0, 1280, 720);
  const u = ease(clamp(c.tc / 0.6)), y = lerp(760, 380, u); capsule(240, 760, 430, y + 40, 110); fs('#1b1c20', 4); capsule(1040, 760, 850, y + 40, 110); fs('#1b1c20', 4);
  X.save(); X.translate(640, y); X.rotate(Math.sin(c.t * 1.5) * 0.03); rr(-260, -170, 520, 340, 10); fs('#1e2126', 5); X.fillStyle = GREEN; X.fillRect(-256, 40, 512, 46);
  card(0, -50, 2.6, -0.1); txt(0, 64, 'GAMING CARD', 40, '#10141c'); txt(-200, -140, 'GEFORCE', 26, '#cfd6dd', 'left'); X.restore();
  for (const k of [-1, 1]) { circ(640 + k * 262, y + 30, 34); fs(FIG.HEAD, 4); }
  tag(640, 130, 'STILL MOSTLY GAMING', ai3_sn(c, 'mostly') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 380] });
