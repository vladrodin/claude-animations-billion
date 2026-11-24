// nvidia_lab plate overrides (colour pass test): shot a2_cuda2 on the painted NVIDIA lab.
// Painting measured in 1280x720 engine units (2688x1536 / 2.1):
const LAB = {
  floor: 493,            // wall base / floor line behind the bench (bench feet at 506)
  benchTop: 375, benchX: [198, 1086], benchFeet: 506,   // long workbench, top surface ~371-381
  sign: [518, 33, 788, 90],        // blank sign plate hanging from the ceiling (x0,y0,x1,y1)
  board: [462, 112, 912, 298],     // blank whiteboard
  chairs: [[419, 506], [771, 864]],// two office chairs in front of the bench (back top 358, feet 512)
  shelf: { x0: 1112, x1: 1280, boards: [128, 202, 276, 349, 419] }, // empty metal shelf right (board tops)
  plant: [83, 192, 515],           // plant pot left, base y 515
  horizon: 280,                    // floor tiles converge here; adult at bench depth (feet 506) ~ 300 px tall
};
const lab_tint = f => { X.save(); X.filter = 'brightness(0.92) saturate(0.9)'; f(); X.restore(); };
function lab_bg(t, o = {}) {       // the painting + NVIDIA on the blank sign + parts on the painted shelf
  plBg('nvidia_lab', o.z || 1, o.px ?? 640, o.py ?? 360, o.blur || 0, o.dim || 0, o.sx ?? 640, o.sy ?? 360);
  if (o.z && o.z !== 1) return;
  const [a, b, c2, d] = LAB.sign; txt((a + c2) / 2, (b + d) / 2 + 2, 'NVIDIA', 40, GREEN);
  lab_tint(() => { const B = LAB.shelf.boards;
    for (let i = 0; i < 2; i++) card(1160 + i * 66, B[1] - 12, 0.42);
    for (let i = 0; i < 2; i++) chip(1165 + i * 64, B[2] - 17, 0.26, i % 2 ? GREEN : '#3c5a2a');
    for (let i = 0; i < 2; i++) card(1160 + i * 66, B[3] - 12, 0.42); });
}
const LAB_DY = 110;                 // the conveyor sits on the floor in front of the bench
function lab_conveyor(t, sc, pressX = 640, rodTop = -200) {  // copy of w2_conveyor moved down onto the floor; press hangs from a ceiling rod
  X.save(); X.translate(0, LAB_DY);
  line(pressX, rodTop, pressX, 70, 10, '#5d6168');
  for (let k = 0; k < 6; k++) { line(k * 260 + 30, 506, k * 260 + 30, 700, 10, '#3b4250'); }
  rr(-100, 470, 1480, 36, 14); fs('#555b66', 4); for (let k = 0; k < 30; k++) { const x = ((k * 60 - sc) % 1800 + 1800) % 1800 - 200; circ(x, 488, 10); fs('#7f8c8d', 2); }
  const sp = 240; let nearest = 1e9;
  for (let i = 0; i < 9; i++) { const x = ((i * sp + sc) % (sp * 7)) - 200; nearest = Math.min(nearest, Math.abs(x - pressX)); chip(x, 451, 0.34); if (x > pressX - 4) { rr(x - 14, 437, 28, 28, 4); fs(GOLD, 2.5); } }
  const down = clamp(1 - nearest / 50); rr(pressX - 20, 120, 40, 230 + down * 62, 4); fs('#7f8c8d', 4); rr(pressX - 60, 330 + down * 62, 120, 40, 6); fs('#2c3e50', 4); txt(pressX, 350 + down * 62, 'CUDA', 22, GOLD);
  rr(pressX - 110, 60, 220, 70, 10); fs('#3b4250', 4); if (down > 0.85) { for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.5; line(pressX + Math.cos(a) * 80, 420 + Math.sin(a) * 30, pressX + Math.cos(a) * 110, 420 + Math.sin(a) * 50, 4, GOLD); } }
  X.restore();
}
const LAB_FY = 545, LAB_S = 1.15;   // people stand on the floor just in front of the bench
const LAB_STAFF = [[1170, 'staff'], [975, 'staff2']];   // the green staffer keeps x 1170 in banner, conveyor and cash_bin

// ================= a2_cuda2 =================
def('a2_cuda2:banner', c => {             // Jensen pulls a cloth off the CUDA banner hung over the whiteboard; tag 2006
  lab_bg(c.t); const [bx0, by0, bx1, by1] = LAB.board, bw = bx1 - bx0 - 16, bh = by1 - by0 - 16;
  lab_tint(() => { line(bx0 + 30, by0 - 20, bx0 + 30, by0 + 10, 3, '#555'); line(bx1 - 30, by0 - 20, bx1 - 30, by0 + 10, 3, '#555'); rr(bx0 + 8, by0 + 8, bw, bh, 10); fs(GREEN, 5); });
  txt((bx0 + bx1) / 2, (by0 + by1) / 2 + 4, 'CUDA', 120, '#fff');
  const v = c.since('called') + 0.2, d = ease(clamp(v / 0.6)), x = 330, y = LAB_FY, s = LAB_S, hx = x + 64 * s, hy = lerp(y - 210 * s, y - 150 * s, d);
  const cl = bx0 - 4, cr = bx1 + 4, cw = (cr - cl) / 10;
  lab_tint(() => {
    if (d < 1) { const top = lerp(by0 - 6, y - 70, d), h = lerp(by1 - by0 + 14, 60, d); X.beginPath(); X.moveTo(cl, top); for (let k = 0; k <= 10; k++) X.lineTo(cl + k * cw, top + Math.sin(k * 1.3 + c.t * 4) * 8 * (1 - d)); X.lineTo(cr, top + h); for (let k = 10; k >= 0; k--) X.lineTo(cl + k * cw, top + h + Math.sin(k) * 10); X.closePath(); fs('#9aa3ad', 4); }
    else { ell(500, y - 6, 110, 22); fs('#9aa3ad', 4); }
    shadowAt(x, y, 120); w2_J({ x, y, s, f: 1, t: c.t, mouth: d > 0.5 ? 'smile' : 'flat', eyes: d > 0.5 ? 'wide' : 'dot', R: d < 1 ? [hx, hy] : [x + 70 * s, y - 250 * s] });
    if (d < 1) line(hx + 4, hy, cl + 6, lerp(by1 + 8, y - 12, d), 4, '#5a3a22');
    LAB_STAFF.forEach(([sx, k], i) => { shadowAt(sx, LAB_FY + 2, 95); P(k, { x: sx, y: LAB_FY, s: LAB_S, f: -1, t: c.t + i, pose: d >= 1 ? 'clap' : 'stand', seed: i * 9 }); });
  });
  tag(640, 430, '2006', c.since('2006') / 0.35, 40);
}, { push: [1.0, 1.04], focus: [640, 360] });

def('a2_cuda2:keyboard', c => {           // a keyboard on the bench; code flows in and the chip lights up (blurred bench behind)
  lab_bg(c.t, { z: 3.4, px: 640, py: 377, blur: 4, dim: 0.12, sx: 640, sy: 440 });
  lab_tint(() => { rr(170, 40, 700, 380, 12); fs('#1b1c26', 5); rr(190, 60, 660, 340, 4); fs('#0f1a12', 2); });
  const code = ['for each pixel:', '  colour(p)', 'for each star:', '  move(s)', 'for each cell:', '  solve(c)'], n = Math.floor(clamp(c.tc / 1.6) * code.length * 12);
  let left = n; code.forEach((l, i) => { if (left <= 0) return; const sh = l.slice(0, Math.min(l.length, left)); left -= 12; txt(220, 100 + i * 46, sh, 32, '#a6e35a', 'left', 'Hand'); });
  const on = clamp((c.tc - 1.2) / 0.5); for (let k = 0; k < 4; k++) { const p = ((c.tc * 1.5 + k / 4) % 1); if (c.tc > 0.4) { circ(lerp(870, 1000, p), 230, 8); fs('#a6e35a', 0); } }
  lab_tint(() => { w2_bigChip(1080, 230, 140, on > 0 ? c.t : 0, 7); if (on <= 0) { rr(1010, 160, 140, 140, 10); X.fillStyle = 'rgba(0,0,0,.6)'; X.fill(); } });
  if (on > 0) glow(1080, 230, 220, 'rgba(118,185,0,A)', 0.5 * on);
  lab_tint(() => { rr(180, 470, 920, 200, 14); fs('#3b4250', 4); for (let r = 0; r < 4; r++) for (let k = 0; k < 14; k++) { const hit = rnd(Math.floor(c.t * 12) * 31 + r * 14 + k) < 0.08; rr(204 + k * 63, 490 + r * 44, 54, 36, 6); fs(hit ? '#d0d6de' : '#eef1f4', 2.5); }
    const q = twos(c.tc); w2_hand(420 + Math.sin(q * 13) * 30, 560 + Math.abs(Math.sin(q * 17)) * 14, 1.3, -0.9); w2_hand(820 + Math.cos(q * 11) * 30, 560 + Math.abs(Math.cos(q * 15)) * 14, 1.3, -2.2); });
}, { push: [1.0, 1.04], focus: [640, 340] });

def('a2_cuda2:conveyor', c => {           // a conveyor of chips on the floor in front of the bench; a CUDA part clicks into each one
  lab_bg(c.t);
  lab_tint(() => { shadowAt(LAB_STAFF[0][0], LAB_FY + 2, 95); P('staff', { x: LAB_STAFF[0][0], y: LAB_FY, s: LAB_S, f: -1, t: c.t, pose: 'nod', mouth: 'smile' });
    lab_conveyor(c.t, twos(c.tc) * 200, 640, LAB.sign[3] - LAB_DY); });   // rod hangs from behind the sign
  tag(300, 250, 'EVERY CHIP', c.since('every', c.w('builds')) / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 380] });

def('a2_cuda2:cheap_chip', c => {         // a cheap gaming card on the bench with a small price tag; CUDA clicks in too
  lab_bg(c.t, { z: 2.6, px: 640, py: 377, blur: 3, dim: 0.06, sx: 640, sy: 500 });
  lab_tint(() => { ell(600, 500, 280, 18); X.fillStyle = 'rgba(0,0,0,.18)'; X.fill(); card(600, 400, 4.2); });
  const v = c.since('cheap'), u = ease(clamp(v / 0.35)); line(820, 330, 880, 230, 3, '#777'); X.save(); X.translate(900, 220); X.rotate(Math.sin(c.t * 3) * 0.1); rr(-60, -26, 120, 52, 8); fs('#fffdf3', 3); circ(-44, 0, 6); fs('#ddd', 2); txt(10, 2, 'CHEAP', 26, '#c0392b'); X.restore();
  X.save(); X.translate(600, lerp(-80, 400, u)); rr(-40, -40, 80, 80, 8); fs(GOLD, 4); txt(0, 2, 'CUDA', 22, INK); X.restore();
  if (v > 0.35 && v < 0.75) { const p = (v - 0.35) / 0.4; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(600 + Math.cos(a) * (70 + p * 40), 400 + Math.sin(a) * (70 + p * 40), 600 + Math.cos(a) * (100 + p * 60), 400 + Math.sin(a) * (100 + p * 60), 5, GOLD); } otxt(760, 600, 'CLICK', 44, GOLD, 'center', 8); }
}, { push: [1.0, 1.05], focus: [640, 380] });

def('a2_cuda2:cash_bin', c => {           // cash falls off the end of the conveyor into a bin on the floor
  lab_bg(c.t); const dy = LAB_DY;
  lab_tint(() => { shadowAt(LAB_STAFF[0][0], LAB_FY + 2, 95); P('staff', { x: LAB_STAFF[0][0], y: LAB_FY, s: LAB_S, f: -1, t: c.t, pose: 'stand', mouth: 'smile' });
    X.save(); X.translate(-500, 0); lab_conveyor(c.t, twos(c.tc) * 200, 1500); X.restore();
    ell(910, 600 + dy, 170, 14); X.fillStyle = 'rgba(0,0,0,.2)'; X.fill();
    rr(760, 420 + dy, 300, 180, 10); fs('#7f8c8d', 4); rr(740, 404 + dy, 340, 24, 6); fs('#5d6168', 4);
    for (let i = 0; i < 12; i++) { const p = ((c.tc * 0.9 + i / 12) % 1);
      X.save(); X.translate(lerp(700, 860 + (i % 5) * 30, p), lerp(440, 410, p) + p * p * 40 - Math.sin(p * Math.PI) * 90 + dy); X.rotate(p * 5 + i); rr(-34, -12, 68, 24, 3); fs('#7fb069', 2.5); circ(0, 0, 6); fs('#5a8a4a', 0); X.restore(); }
    cash(870, 410 + dy, 3); cash(950, 412 + dy, 2); });
  tag(640, 205, 'A FORTUNE', c.since('fortune') / 0.35, 36);
}, { push: [1.0, 1.04], focus: [700, 380] });
