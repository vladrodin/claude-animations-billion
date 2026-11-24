// office_1993 plate overrides (colour pass test, 20 Nov): shot a1_thirty on the painted 1993 office.
// Everything inside o93() is drawn in PLATE units (the painting at 1280x720); each view only chooses how the plate is framed.
// Measured on the painting (1280x720 units):
const O93 = {
  floor: 515,                                   // back wall meets the floor behind the desks; floor in front of the desks from ~520 down
  desks: [[218, 497], [505, 765], [790, 1063]], // three grey desks, top surface y 375-395, legs end ~517
  chairs: [331, 616, 922],                      // painted office chairs (backs to camera), seat ~445, wheels ~520-531
  backs: [[287, 368, 88, 64], [572, 368, 88, 64], [878, 368, 88, 64]],   // chair backrest boxes (x, y, w, h)
  seats: [[288, 428, 98, 36], [572, 428, 96, 36], [876, 428, 96, 36]],
  scr: [[335, 300, 70, 45], [593, 300, 72, 45], [890, 308, 60, 37]],      // CRT screens
  board: [767, 144, 1017, 284],                 // whiteboard writing area (frame 758-1024 x 140-291)
  cal: { x0: 1071, y0: 186, x1: 1169, y1: 281, hdr: 205, grid: [1074, 207, 93, 72] },   // wall calendar: red header 186-205, paper below
  clock: [1119, 116, 45], sign: [608, 88],      // painted clock; blank sign 463-752 x 57-120
  boxes: [1069, 326, 1197, 538], cabinet: [1180, 375, 1280, 570], plant: [105, 576], window: [0, 26, 176, 410],
  S: 1.2,                                       // figure scale with feet at the desk fronts (y ~535); ~+0.002 per px nearer
};
const o93s = y => O93.S + (y - 535) * 0.002;
// plBg draws the 1280x720 painting over -12..1292 x -7..727 (bleed); O93 numbers are measured on the painting itself, so o93()
// maps them: painting point (px,py) lands at world (sx,sy), zoom z (x1.019 bleed); fn draws in painting units
const O93K = [1304 / 1280, 734 / 720];
function o93(fn, z = 1, px = 640, py = 360, sx = 640, sy = 360, blur = 0) {
  X.save(); X.translate(sx, sy); X.scale(z * O93K[0], z * O93K[1]); X.translate(-px, -py); X.__o93blur = blur; o93img(); fn(); X.restore();
}
function o93img() { X.save(); X.scale(1 / O93K[0], 1 / O93K[1]); X.translate(12, 7); plBg('office_1993', 1, 640, 360, X.__o93blur || 0); X.restore(); }
const o93world = (m, n, z, px, py, sx, sy) => [sx + (m - px) * z * O93K[0], sy + (n - py) * z * O93K[1]];
function o93tint(fn) { X.save(); X.filter = 'brightness(0.92) saturate(0.9)'; fn(); X.restore(); }
// redraw a painted chair's backrest + seat over whoever sits in it
function o93chairOver(i) {
  const [bx, by, bw, bh] = O93.backs[i], [qx, qy, qw, qh] = O93.seats[i];
  X.save(); X.beginPath(); X.roundRect(bx, by, bw, bh, 14); X.roundRect(qx, qy, qw, qh, 10); X.rect(bx + bw / 2 - 11, by + bh - 6, 22, 14); X.clip();
  o93img(); X.restore();
}
// someone sitting in painted chair i, back to camera, typing at the desk
function o93seat(k, i, t, o = {}) {
  const x = O93.chairs[i], s = O93.S, q = twos(t), y = 445 + FIG.SEAT * s;
  X.save(); X.beginPath(); X.rect(-2000, -2000, 5000, 2000 + 440); X.clip();
  o93tint(() => t1_back(k, { x, y, s, rise: 0, t, elbow: 0.5, L: [x - 26 + Math.sin(q * 13 + i) * 4, 388], R: [x + 26 + Math.cos(q * 11 + i) * 4, 388], ...o }));
  X.restore(); o93chairOver(i);
}
function o93screen(i, draw) { const [x, y, w, h] = O93.scr[i]; X.save(); X.beginPath(); X.roundRect(x, y, w, h, 4); X.clip(); draw(x, y, w, h); X.restore(); }
function o93sign() { txt(O93.sign[0], O93.sign[1] + 2, 'NVIDIA', 40, '#4e8a00'); }
// the painted wall calendar: year/word on the red header, 30 days on the paper (6 x 5), first `crossed` X'd, red loop if circle
function o93cal(year = '1996', crossed = 0, circle = 0, flash = 0) {
  const C = O93.cal, [gx, gy, gw, gh] = C.grid, cw = gw / 6, ch = gh / 5;
  rr(C.x0 + 2, C.y0 + 2, C.x1 - C.x0 - 4, C.hdr - C.y0 - 2, 2); X.fillStyle = '#844d48'; X.fill();
  txt((C.x0 + C.x1) / 2, (C.y0 + C.hdr) / 2 + 1, year, 15, '#fbf3ea');
  if (flash > 0) { X.save(); X.globalAlpha = flash; rr(C.x0 + 2, C.y0 + 2, C.x1 - C.x0 - 4, C.hdr - C.y0 - 2, 2); X.fillStyle = '#fff'; X.fill(); X.restore(); }
  X.fillStyle = '#dbcfb8'; X.fillRect(gx - 1, gy, gw + 2, gh + 1);
  for (let i = 1; i < 6; i++) line(gx + i * cw, gy + 1, gx + i * cw, gy + gh - 1, 0.6, '#ac9c8c');
  for (let j = 1; j < 5; j++) line(gx + 1, gy + j * ch, gx + gw - 1, gy + j * ch, 0.6, '#ac9c8c');
  for (let i = 0; i < 30; i++) { const cx = gx + cw * (i % 6 + 0.5), cy = gy + ch * (Math.floor(i / 6) + 0.5); txt(cx, cy, String(i + 1), 8.5, INK, 'center', 'Hand');
    if (i < crossed) { line(cx - 5, cy - 5, cx + 5, cy + 5, 1.6, '#c0392b'); line(cx + 5, cy - 5, cx - 5, cy + 5, 1.6, '#c0392b'); } }
  if (circle) { rr(gx + 0.5, gy + 0.5, gw - 1, gh - 1, 11); X.lineWidth = 1.8; X.strokeStyle = '#c0392b'; X.stroke(); rr(gx + 2, gy + 2, gw - 4, gh - 4, 12); X.lineWidth = 0.9; X.stroke(); }
}
const o93cell = i => { const [gx, gy, gw, gh] = O93.cal.grid; return [gx + gw / 6 * (i % 6 + 0.5), gy + gh / 5 * (Math.floor(i / 6) + 0.5)]; };
// "30 DAYS" on the painted whiteboard, revealed left to right by write 0..1; returns the marker tip (plate units)
function o93board30(write = 1) {
  const w = clamp(write), [bx0, by0, bx1, by1] = O93.board;
  X.save(); X.beginPath(); X.rect(bx0, by0, 20 + 190 * w, by1 - by0); X.clip();
  txt(838, 250, '30', 96, '#c0392b'); txt(935, 262, 'DAYS', 36, '#c0392b'); X.restore();
  const x = 788 + 185 * w; return [x, x < 893 ? 250 + Math.sin(w * 18) * 30 : 262 + Math.sin(w * 30) * 10];
}
// the wide room furniture overlays (sign, calendar), shared by the wide views
function o93room(o = {}) { o93sign(); o93cal(o.year || '1996', 0, o.circle || 0, o.flash || 0); }

// ================= a1_thirty on office_1993 =================
// wide: Chris and Curtis keep typing at desks 1 and 3; two staff carry their boxes out to the right (desk 2 already cleared)
def('a1_thirty:lab_desks', c => o93(() => {
  o93room();
  o93seat('chris', 0, c.t); o93seat('curtis', 2, c.t + 1);
  [['staff', 560, 0, 588], ['staff2', 860, 0.3, 606]].forEach(([k, x0, d, y]) => { const x = x0 + Math.max(0, c.tc - d) * 150, s = o93s(y);
    o93tint(() => { shadowAt(x, y, 80 * s); t1_carry(k, { x, y, s, f: 1, walk: true, t: c.t, look: 1, eyes: 'down', mouth: 'flat' }); }); });
}), { push: [1.0, 1.03], focus: [640, 400] });

// wide, pushed in: the same two at their desks; desk 2 left empty, its screen goes dark, the plant left on it droops
def('a1_thirty:empty_desks', c => {
  o93(() => {
    o93room(); const off = c.since('half') > 0.25;
    o93screen(1, (x, y, w, h) => { if (off) { X.fillStyle = '#1a1d24'; X.fillRect(x, y, w, h); } else t1_scrTri(x, y, w, h, c.t); });
    for (const i of [0, 2]) o93screen(i, (x, y, w, h) => t1_scrTri(x, y, w, h, c.t + i));
    o93tint(() => t1_plant(752, 381, 0.55, c.t, clamp(c.tc / 3)));
    o93seat('chris', 0, c.t, { eyes: 'down' }); o93seat('curtis', 2, c.t + 1, { eyes: 'down' });
  });
  tag(330, 120, 'HALF THE STAFF: GONE', c.since('go') / 0.35, 30);
}, { push: [1.22, 1.26], focus: [560, 420] });

// close-up on the painted calendar: PAYROLL, thirty days circled, a pen crosses them off
const O93_CALZ = 4.6, O93_CALP = [1120, 233];
def('a1_thirty:calendar', c => {
  const n = Math.min(30, Math.floor(c.tc * 16));
  o93(() => o93cal('PAYROLL', n, 1), O93_CALZ, O93_CALP[0], O93_CALP[1], 640, 340);
  const [px, py] = o93cell(n), [cx, cy] = o93world(px, py, O93_CALZ, O93_CALP[0], O93_CALP[1], 640, 340);
  const q = twos(c.t), j = Math.sin(q * 40) * 8;
  o93tint(() => { X.save(); X.translate(cx + 20 + j, cy + 10); X.rotate(0.6); rr(-8, 0, 16, 120, 4); fs('#c0392b', 3); poly([[-8, 0], [8, 0], [0, -18]]); fs('#f2c94c', 2); rr(-40, 100, 80, 300, 30); fs('#34495e', 4); circ(0, 100, 38); fs(FIG.HEAD, 4); X.restore(); });
  tag(1020, 380, '1 MONTH LEFT', c.since('month') / 0.35, 32, '#c0392b');
}, { push: [1.0, 1.05], focus: [640, 340] });

// medium: Jensen stands right of the writing (in front of desk 3), faces left and writes 30 DAYS on the painted whiteboard (his head
// stays right of the marker, so what he has written stays visible), then steps back right and points at it; Chris and the
// staffer watch from the left, in front of desks 1-2. Plate shifted (-139, +20) so the board sits in the old camera focus.
def('a1_thirty:board_30', c => o93(() => {
  const w = clamp((c.tc - 0.3) / 1.4), back = ease(clamp((c.tc - 1.8) / 0.5));
  o93room(); const tip = o93board30(w);
  const y = 556, s = o93s(y), jw = Math.max(890, tip[0] + 90), jx = lerp(jw, 1125, back);
  const UA = FIG.UARM, FA = FIG.FARM; FIG.UARM = UA * 1.55; FIG.FARM = FA * 1.55;   // reach the wall board over the desk (this view only)
  o93tint(() => { shadowAt(jx, y, 90 * s);
    t1_P('j93', { x: jx, y, s, f: -1, t: c.t, look: -1, mouth: 'flat', eyes: 'dot', walk: back > 0 && back < 1, R: w > 0 && w < 1 ? tip : back > 0.5 ? [jx - 120 * s, y - 225 * s] : [jx - 50 * s, y - 120 * s],
      holdR: (hx, hy) => { rr(hx - 4, hy - 30, 8, 32, 3); fs('#c0392b', 2); } }); });
  FIG.UARM = UA; FIG.FARM = FA;
  [['staff2', 555, 574], ['chris', 672, 566]].forEach(([k, x, yy], i) => { const ss = o93s(yy);
    o93tint(() => { shadowAt(x, yy, 90 * ss); t1_P(k, { x, y: yy, s: ss, f: 1, t: c.t + i, look: 1, mouth: 'flat', eyes: w > 0.5 ? 'wide' : 'dot' }); }); });
}, 1, 640, 360, 640 - 139, 360 + 20), { push: [1.45, 1.5], focus: [700, 380] });

// wide: the same board with 30 DAYS; the calendar flips 1997, 1998, 1999 while the people at the desks change
def('a1_thirty:years', c => o93(() => {
  const k3 = Math.min(2, Math.floor(c.tc / 0.45)), yr = ['1997', '1998', '1999'][k3], f = (c.tc / 0.45) % 1;
  o93sign(); o93cal(yr, 0, 1, f < 0.2 ? 1 - f / 0.2 : 0); o93board30(1);
  const sets = [['chris', 'staff'], ['staff2', 'curtis'], ['staff', 'chris', 'staff2']][k3];
  for (const i of [0, 1]) o93screen(i, (x, y, w, h) => t1_scrTri(x, y, w, h, c.t + i));   // desk 3 stays empty so the board reads
  o93seat(sets[0], 0, c.t); o93seat(sets[1], 1, c.t + 1);
  if (sets[2]) { const y = 562, s = o93s(y); o93tint(() => { shadowAt(462, y, 80 * s); t1_P(sets[2], { x: 462, y, s, f: 1, t: c.t, look: 0.5, mouth: 'flat' }); }); }
  tag(1120, 313, yr, 1, 30);
}), { push: [1.0, 1.02], focus: [640, 380] });

// close-up: Chris, Curtis and the staffer in front of the desks, faces turned right to the 30 DAYS on the (blurred) board
const O93_CU = [1.46, 187, 570, 0, 786];   // zoom, plate x at world 0, plate y at world 786
def('a1_thirty:team_cu', c => {
  const [z, px, py, sx, sy] = O93_CU, g = clamp(c.since('thirty') / 0.3);
  o93(() => { X.save(); X.filter = 'blur(3px)'; o93sign(); o93board30(1); X.restore(); }, z, px, py, sx, sy, 3);
  const [bx, by] = o93world(880, 250, z, px, py, sx, sy);
  if (g > 0) glow(bx, by, 260, 'rgba(255,80,60,A)', 0.25 * g * (0.7 + 0.3 * Math.sin(c.t * 6)));
  [['chris', 170], ['curtis', 410], ['staff2', 650]].forEach(([k, x], i) => { const o = { x, y: 786, s: 1.9, f: 0, t: c.t + i, look: 0.6, eyes: c.since('business') > 0 && i === 1 ? 'down' : 'dot', mouth: 'flat' };
    o93tint(() => { t1_P(k, o); t1_brows(t1_hp(k, o), 2, 0.8); }); });
}, { push: [1.0, 1.04], focus: [700, 340] });
