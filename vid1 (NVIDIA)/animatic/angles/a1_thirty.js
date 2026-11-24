// a1: ACT I · Thirty days (shots a1_card, a1_kid, a1_toilets, a1_teen, a1_meet, a1_found, a1_name, a1_nv1, a1_flop, a1_sega1, a1_sega2, a1_sega3, a1_thirty, a1_riva).
// Every top-level name starts with t1_. Sets (one look per place):
//   t1_hills(t) + t1_school(x, y, s, t, bell) Kentucky; t1_bath(t) the school bathroom; t1_dinerDay(t) Denny's Portland by day;
//   t1_booth(t, people, o) the Denny's booth (op_booth's painted plate, seats T1_SEAT); t1_lab(t, o) the NVIDIA office/lab (+ t1_desk);
//   t1_sega(t, o) Sega's Tokyo office; t1_shop(t, o) the computer shop.
// FOR ACT V: t1_board30(x, y, s, fade, write) the lab whiteboard with the big red 30 (fade 1 = full ink, 0 = wiped to a ghost;
//   write 0..1 = how much of the 30 is drawn; returns the marker tip [x, y]); t1_calendar30(x, y, s, crossed, year) the 30-day calendar,
//   all thirty days circled in red, the first `crossed` days X'd off, `year` in the red header (default 'PAYROLL'). In the lab both hang at
//   T1_BOARD and T1_CAL (a 6th arg circle=0 hides the red loop: the lab calendar before the thirty-days scene).

const T1_BOARD = [640, 345, 0.77], T1_CAL = [960, 300, 0.6], T1_SEAT = { j93: 430, chris: 615, curtis: 800 };

// ---------- people helpers ----------
// P() with a working size for looks that carry their own s (jkid, bro, jteen): kit P() spreads LOOK after s, so o.s is lost for them
function t1_P(k, o) {
  const sc = o.s || 1; if (!LOOK[k].s || sc === 1) return P(k, o); const y = o.y ?? 600, tr = p => p ? [p[0] / sc, (p[1] - y) / sc] : p;
  X.save(); X.translate(0, y); X.scale(sc, sc); P(k, { ...o, x: o.x / sc, y: 0, s: 1, L: tr(o.L), R: tr(o.R) }); X.restore();
}
// head centre of a t1_P() figure (for brows, green eyes, sweat), same maths as fig()
function t1_hp(k, o) {
  const s = (o.s || 1) * (LOOK[k].s || 1), r = o.rise ?? 1, f = o.f ?? 0, side = f || 1, front = f === 0;
  const lean = (o.pose === 'bow' ? 0.55 * (o.k ?? 1) : o.pose === 'push' ? 0.2 : 0) * side, sq = o.pose === 'slump' ? 0.93 : 1;
  const hipY = lerp(-FIG.SEAT, -FIG.HIP, ease(r)) + (o.drop || 0), hipX = front ? 0 : lerp(-24 * side, 0, ease(r));
  const nx = hipX + Math.sin(lean) * FIG.TORSO * sq, ny = hipY - Math.cos(lean) * FIG.TORSO * sq;
  return { x: o.x + nx * s, y: (o.y ?? 600) + (ny - FIG.R + 4) * s, s, look: o.look ?? f, R: FIG.R * s };
}
function t1_eyes(h, fn) { for (const k of [-1, 1]) fn(h.x + (h.look * 14 + k * 18) * h.s, h.y - 2 * h.s, k); }
function t1_brows(h, up = 0, worry = 0) { t1_eyes(h, (x, y, k) => { const yy = y - (20 + up) * h.s; line(x + k * 10 * h.s, yy + worry * 3 * h.s, x - k * 10 * h.s, yy - worry * 7 * h.s, 3.5 * h.s); }); }
function t1_greenEyes(h, a) { if (a <= 0) return; X.save(); X.globalAlpha = a; t1_eyes(h, (x, y) => { circ(x, y, 8 * h.s); fs(GREEN, 2 * h.s); circ(x, y, 3 * h.s); fs('#0d2a00', 0); }); glow(h.x, h.y, 90 * h.s, 'rgba(118,185,0,A)', 0.35 * a); X.restore(); }
function t1_sweat(x, y, s = 1, u = 0) { const p = ((u % 1) + 1) % 1, yy = y + p * 34 * s; X.save(); X.globalAlpha = 1 - p * 0.7; X.beginPath(); X.moveTo(x, yy - 16 * s); X.quadraticCurveTo(x + 10 * s, yy + 2 * s, x, yy + 7 * s); X.quadraticCurveTo(x - 10 * s, yy + 2 * s, x, yy - 16 * s); fs('#8fd3ff', 2.5); X.restore(); }
// a person seen from behind: the body, then the back of the head (hair) over the face
function t1_back(k, o) {
  t1_P(k, { ...o, f: 0, look: 0, eyes: 'shut', mouth: '' }); const h = t1_hp(k, { ...o, f: 0 }), L0 = LOOK[k];
  for (const e of [-1, 1]) { circ(h.x + e * h.R * 0.97, h.y + 6 * h.s, 11 * h.s); fs(FIG.HEAD, 2.5); }
  circ(h.x, h.y, h.R); fs(L0.hairCol, 3);
  X.save(); circ(h.x, h.y, h.R); X.clip(); ell(h.x, h.y + h.R * 0.95, h.R * 0.55, h.R * 0.3); fs(FIG.HEAD, 0); X.restore();
  if (L0.hair === 'curly') for (let i = 0; i < 7; i++) { circ(h.x - h.R * 0.8 + i * h.R * 0.27, h.y - h.R * 0.78 + (i % 2) * 6 * h.s, 17 * h.s); fs(L0.hairCol, 2); }
}
// lean a seated/standing figure by angle a around its seat (hands stay on their world targets)
function t1_leanP(k, o, a) {
  const s = (o.s || 1) * (LOOK[k].s || 1), px = o.x, py = (o.y ?? 600) - FIG.SEAT * s, ca = Math.cos(-a), sa = Math.sin(-a);
  const rot = p => p ? [px + (p[0] - px) * ca - (p[1] - py) * sa, py + (p[0] - px) * sa + (p[1] - py) * ca] : p;
  X.save(); X.translate(px, py); X.rotate(a); X.translate(-px, -py); t1_P(k, { ...o, L: rot(o.L), R: rot(o.R) }); X.restore();
}
// carry a box in both hands (side view f=+-1 or front)
function t1_carry(k, o, col = '#c8a165', label = '') {
  const s = (o.s || 1) * (LOOK[k].s || 1), side = o.f || 1, bx = o.x + side * 46 * s, by = (o.y ?? 600) - 150 * s;
  t1_P(k, { ...o, L: [bx - side * 6 * s, by + 8 * s], R: [bx + side * 6 * s, by + 12 * s] });
  rr(bx - 34 * s, by - 30 * s, 68 * s, 56 * s, 3); fs(col, 3); line(bx - 34 * s, by - 18 * s, bx + 34 * s, by - 18 * s, 2, 'rgba(0,0,0,.25)'); if (label) txt(bx, by + 4 * s, label, 18 * s, '#fff');
  circ(bx - side * 30 * s, by + 8 * s, 8.5 * s); fs(FIG.HEAD, 2.5);
}
function t1_chair(x, y, s = 1, col = '#3a3f4a') { X.save(); X.translate(x, y); X.scale(s, s); line(0, -6, 0, -50, 6, '#555'); for (const k of [-1, 1]) { line(0, -8, k * 34, 0, 5, '#555'); circ(k * 34, -2, 5); fs('#222', 2); }
  rr(-40, -64, 80, 16, 6); fs(col, 3); rr(-34, -150, 68, 82, 14); fs(col, 3); X.restore(); }
function t1_plant(x, y, s = 1, t = 0, droop = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-22, -44, 44, 44, 5); fs('#c46a3a', 3);
  for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.35 + Math.sin(t * 1.5 + i) * 0.04 + (i - 2) * droop * 0.3; X.save(); X.translate(0, -40); X.rotate(a); ell(0, -30 + droop * 10, 11, 30); fs('#5e9e5a', 2.5); X.restore(); } X.restore(); }
function t1_brush(hx, hy, ang, s = 1) { X.save(); X.translate(hx, hy); X.rotate(ang); line(0, -10 * s, 0, 46 * s, 6 * s, '#8e6e53'); ell(0, 56 * s, 14 * s, 9 * s); fs('#4fa3d1', 2.5); X.restore(); }

// ---------- Kentucky ----------
function t1_tree(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-9, -70, 18, 72, 4); fs('#7a5233', 3); X.rotate(Math.sin(t * 1.2 + x) * 0.03); circ(0, -110, 52); fs('#5e9e45', 3); circ(-30, -90, 30); fs('#5e9e45', 3); circ(28, -88, 32); fs('#6aab4f', 3); X.restore(); }
function t1_hills(t) {
  sky('#9fd3f2', '#e6f4fb');
  for (let i = 0; i < 4; i++) { const cx = ((i * 380 + t * 14) % 1600) - 160; ell(cx, 90 + (i % 2) * 50, 80, 26); fs('#fff', 0); ell(cx + 50, 76 + (i % 2) * 50, 50, 22); fs('#fff', 0); }
  X.beginPath(); X.moveTo(0, 420); X.bezierCurveTo(250, 340, 520, 380, 760, 400); X.bezierCurveTo(980, 420, 1150, 350, 1280, 380); X.lineTo(1280, 720); X.lineTo(0, 720); fs('#a7cf7a', 3);
  X.beginPath(); X.moveTo(0, 500); X.bezierCurveTo(300, 450, 700, 520, 1280, 470); X.lineTo(1280, 720); X.lineTo(0, 720); fs('#8fc06a', 3);
  for (const [x, y, s] of [[90, 450, 0.9], [1190, 430, 0.8], [330, 480, 0.6]]) t1_tree(x, y, s, t);
}
function t1_school(x, y, s = 1, t = 0, bell = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-24, -360, 48, 90, 3); fs('#c9c2b0', 3); poly([[-34, -356], [0, -392], [34, -356]]); fs('#6d3b2c', 3);
  X.save(); X.translate(0, -340); X.rotate(Math.sin(t * 7) * 0.55 * bell); X.beginPath(); X.moveTo(-13, 24); X.quadraticCurveTo(-13, 0, 0, 0); X.quadraticCurveTo(13, 0, 13, 24); X.closePath(); fs(GOLD, 2.5); X.restore();
  poly([[-236, -226], [0, -306], [236, -226]]); fs('#6d3b2c', 4);
  rr(-220, -230, 440, 230, 4); fs('#b5563c', 4);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) if (!(r === 2 && (c === 2 || c === 3))) { rr(-196 + c * 66, -206 + r * 62, 36, 40, 3); fs('#f3e6c4', 2.5); line(-178 + c * 66, -206 + r * 62, -178 + c * 66, -166 + r * 62, 2); }
  rr(-32, -84, 64, 84, 3); fs('#5a3a22', 3); line(0, -84, 0, 0, 2);
  X.restore();
}

// ---------- the school bathroom: four stalls, the third one open ----------
const T1_TOILET = 902;
function t1_toilet(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-40, -160, 80, 70, 8); fs('#fff', 3); rr(-46, -168, 92, 14, 6); fs('#f4f6f8', 3);
  X.beginPath(); X.moveTo(-56, -62); X.quadraticCurveTo(-50, -10, -26, -6); X.lineTo(26, -6); X.quadraticCurveTo(50, -10, 56, -62); X.closePath(); fs('#fff', 3);
  rr(-28, -8, 56, 10, 4); fs('#eef', 2.5); ell(0, -64, 58, 16); fs('#fff', 3); ell(0, -64, 40, 9); fs('#bfe3f0', 2); X.restore(); }
function t1_bath(t, day = 1) {
  wallRoom('#dfe9ee', '#b9c6cc'); for (let y = 0; y < 600; y += 40) line(0, y, 1280, y, 1.5, '#c7d3d9'); for (let x = 0; x < 1280; x += 40) line(x, 0, x, 600, 1.5, '#c7d3d9');
  rr(120, 110, 150, 110, 4); fs(day ? '#eaf6fb' : '#33415e', 4); line(195, 110, 195, 220, 3); stripLight(640, 40, 300, t);
  rr(60, 380, 180, 30, 4); fs('#fff', 3); rr(100, 300, 100, 70, 4); fs('#cfe3ea', 3);
  for (let i = 0; i < 4; i++) { const x0 = 340 + i * 225; if (i !== 2) { rr(x0 + 14, 250, 197, 322, 4); fs('#7fa7b8', 3); circ(x0 + 190, 420, 6); fs('#ddd', 2); } else { rr(x0 + 10, 250, 205, 325, 0); fs('#d3e0e6', 0); } }
  for (let i = 0; i <= 4; i++) { rr(340 + i * 225 - 8, 236, 16, 340, 3); fs('#5f8799', 3); }
  X.save(); X.translate(340 + 2 * 225 + 205, 250); X.transform(1, 0.25, 0, 1, 0, 0); rr(0, 0, 40, 322, 2); fs('#7fa7b8', 3); X.restore();
}
function t1_bucket(x, y, s = 1, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-34, -70); X.lineTo(34, -70); X.lineTo(26, 0); X.lineTo(-26, 0); X.closePath(); fs('#e0a33a', 3); ell(0, -70, 34, 8); fs('#a9d8ea', 2.5);
  for (let i = 0; i < 3; i++) { const p = (t * 0.8 + i / 3) % 1; circ(-14 + i * 14, -78 - p * 40, 5 + p * 4); X.save(); X.globalAlpha = 1 - p; fs('rgba(255,255,255,.7)', 1.5); X.restore(); } X.restore(); }
function t1_scrub(c, kid = {}) {
  const tx = T1_TOILET, sw = Math.sin(twos(c.t) * 14) * 14;
  t1_toilet(tx, 588, 1); t1_bucket(tx + 110, 590, 0.9, c.t); shadowAt(tx - 70, 600, 80);
  t1_P('jkid', { x: tx - 72, f: 1, t: c.t, pose: 'bow', k: 0.4, R: [tx - 22 + sw, 512], mouth: 'flat', eyes: 'down', ...kid, holdR: (hx, hy) => t1_brush(hx, hy, -0.5, 1.2) });
  for (let i = 0; i < 4; i++) { const p = (c.t * 1.3 + i / 4) % 1; circ(tx - 10 + Math.sin(i * 3 + c.t) * 30, 515 - p * 70, 4 + p * 6); X.save(); X.globalAlpha = 1 - p; fs('rgba(255,255,255,.8)', 1.5); X.restore(); }
}

// ---------- Denny's ----------
function t1_dinerDay(t, door = 0) {
  sky('#8fd0f5', '#e3f4fb'); for (let i = 0; i < 3; i++) { const cx = ((i * 520 + t * 10) % 1600) - 160; ell(cx, 100 + i * 25, 80, 24); fs('#fff', 0); }
  X.fillStyle = '#9aa0a8'; X.fillRect(0, 560, 1280, 160); line(0, 560, 1280, 560, 3); X.fillStyle = '#c9c4b8'; X.fillRect(0, 560, 1280, 44); line(0, 604, 1280, 604, 3);
  rr(300, 300, 760, 262, 8); fs('#d8c49a', 4); rr(280, 278, 800, 36, 6); fs('#b8452f', 4);
  for (let i = 0; i < 4; i++) { rr(330 + i * 120, 350, 100, 120, 4); fs('#9fd0ea', 3); line(340 + i * 120, 440, 380 + i * 120, 360, 3, 'rgba(255,255,255,.6)'); }
  rr(830, 360, 110, 200, 3); fs('#2c3e50', 4); X.save(); X.translate(830, 360); X.transform(1 - door * 0.7, -door * 0.15, 0, 1, 0, 0); rr(0, 0, 110, 200, 3); fs('#9fd0ea', 4); rr(80, 90, 10, 30, 3); fs('#888', 2); X.restore();
  line(170, 560, 170, 250, 10, '#555'); rr(70, 160, 200, 100, 18); fs('#f2c230', 5); txt(170, 210, "DENNY'S", 42, '#c0392b');
  rr(990, 470, 60, 90, 6); fs('#5e9e5a', 3);
}
// the booth: people = [[look, {x, ...}], ...] seated on the bench (y 500, s 1.45); o.mugs x list, o.extra() drawn on the table, p.lean leans a person
function t1_booth(t, ppl, o = {}) {
  BG.booth(t); const d = (p) => ({ y: 500, s: 1.45, t, elbow: 0.4, ...p, rise: 0 });
  for (const [k, p] of ppl) p.lean ? t1_leanP(k, d(p), p.lean) : t1_P(k, d(p));
  if (o.under) o.under(); boothTable(); (o.mugs || [470, 615, 760]).forEach(x => mug(x, 372, 1.1, t)); if (o.extra) o.extra();
  for (const [k, p] of ppl) p.lean ? t1_leanP(k, { ...d(p), only: 'arms' }, p.lean) : t1_P(k, { ...d(p), only: 'arms' });
}
const T1_HANDS = (x) => ({ L: [x - 34, 374], R: [x + 34, 374] });

// ---------- the NVIDIA office / lab ----------
function t1_board(x, y, s, draw) { X.save(); X.translate(x, y); X.scale(s, s); rr(-200, -130, 400, 260, 5); fs('#fdfdfb', 4); if (draw) draw(); rr(-200, 130, 400, 10, 2); fs('#aab', 2); rr(-70, 124, 40, 8, 3); fs('#c0392b', 1.5); rr(-20, 124, 40, 8, 3); fs('#2b6cb0', 1.5); X.restore(); }
function t1_board30(x, y, s = 1, fade = 1, write = 1) {
  const w = clamp(write);
  t1_board(x, y, s, () => {
    if (fade < 1) { X.save(); X.globalAlpha = 0.18 * (1 - clamp(fade)); ell(0, 6, 140, 74); X.fillStyle = '#c0392b'; X.fill(); X.restore(); }
    X.save(); X.globalAlpha = clamp(fade); X.beginPath(); X.rect(-200, -130, 50 + 300 * w, 260); X.clip(); txt(0, 14, '30', 210, '#c0392b'); X.restore();
  });
  return [x + (-150 + 300 * w) * s, y + (10 + Math.sin(w * 18) * 60) * s];
}
function t1_calendar30(x, y, s = 1, crossed = 0, year = null, circle = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-110, -125, 220, 250, 8); fs('#fbf7ee', 4); rr(-110, -125, 220, 56, 8); fs('#c0392b', 4);
  for (const k of [-60, 0, 60]) { rr(k - 5, -138, 10, 26, 4); fs('#8a8f97', 2.5); }
  txt(0, -96, year || 'PAYROLL', 36, '#fff');
  for (let i = 0; i < 30; i++) { const cx = -88 + (i % 6) * 35, cy = -44 + Math.floor(i / 6) * 34; txt(cx, cy, String(i + 1), 20, INK, 'center', 'Hand');
    if (i < crossed) { line(cx - 12, cy - 12, cx + 12, cy + 12, 4.5, '#c0392b'); line(cx + 12, cy - 12, cx - 12, cy + 12, 4.5, '#c0392b'); } }
  if (circle) { rr(-106, -66, 212, 186, 44); X.lineWidth = 5; X.strokeStyle = '#c0392b'; X.stroke(); rr(-102, -62, 206, 180, 48); X.lineWidth = 2.5; X.stroke(); }
  X.restore();
}
function t1_clock(x, y, r, secs) { circ(x, y, r); fs('#fff', 4); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(x + Math.sin(a) * r * 0.76, y - Math.cos(a) * r * 0.76, x + Math.sin(a) * r * 0.9, y - Math.cos(a) * r * 0.9, Math.max(2, r * 0.05)); }
  const hand = (a, l, w, col = INK) => line(x, y, x + Math.sin(a) * r * l, y - Math.cos(a) * r * l, w, col);
  hand(secs / 43200 * 2 * Math.PI + 1.2, 0.5, Math.max(4, r * 0.1)); hand(secs / 3600 * 2 * Math.PI, 0.74, Math.max(3, r * 0.07)); hand(Math.floor(secs) / 60 * 2 * Math.PI, 0.8, Math.max(1.5, r * 0.03), '#c0392b'); circ(x, y, r * 0.06); fs(INK, 0); }
function t1_contract(x, y, s = 1, t = 0, pinU = 1) {
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(Math.sin(t * 1.4) * 0.015 - 0.03);
  rr(-80, -100, 160, 210, 4); fs('#fbf7ee', 3); txt(0, -72, 'SEGA', 34, '#1f4fa0'); txt(0, -40, 'CONTRACT', 18, INK);
  for (let i = 0; i < 5; i++) line(-60, -14 + i * 18, 60 - (i % 2) * 24, -14 + i * 18, 3, '#9aa3ad');
  X.beginPath(); X.moveTo(-50, 86); X.bezierCurveTo(-30, 66, -20, 100, 0, 80); X.bezierCurveTo(14, 70, 24, 92, 50, 78); X.lineWidth = 3; X.strokeStyle = '#2b6cb0'; X.stroke();
  X.restore(); X.save(); X.translate(x, y - 98 * s - (1 - pinU) * 30 * s); circ(0, 0, 10 * s); fs('#c0392b', 2.5); X.restore();
}
function t1_scrTri(x, y, w, h, t, n = 1) {
  X.fillStyle = '#0d1626'; X.fillRect(x, y, w, h); const cols = ['#2f80ed', '#56ccf2', '#27ae60', '#6fcf97', '#9b51e0'];
  const N = 7, cw = w / N; for (let i = 0; i < N * 2 * n; i++) { const c = Math.floor(i / 2), up = i % 2, x0 = x + c * cw, yb = y + h, ht = h * (0.25 + 0.35 * rnd(c + 3 + Math.floor(t * 2) * 0)) ;
    if (up) poly([[x0, yb], [x0 + cw, yb], [x0 + cw / 2, yb - ht]]); else poly([[x0 + cw / 2, yb - ht], [x0 + cw * 1.5, yb - h * (0.25 + 0.35 * rnd(c + 4))], [x0 + cw, yb]]);
    X.fillStyle = cols[(i + c) % cols.length]; X.fill(); X.lineWidth = 1.5; X.strokeStyle = 'rgba(255,255,255,.5)'; X.stroke(); }
  const px = x + w * (0.3 + 0.4 * ((t * 0.3) % 1)); poly([[px, y + h * 0.18], [px + 16, y + h * 0.42], [px - 16, y + h * 0.42]]); X.fillStyle = '#f2c94c'; X.fill(); X.stroke();
}
function t1_desk(x0, x1, o = {}) {
  const ty = o.ty ?? 470; deskTable(x0, x1, ty, o.col || '#c79a6b');
  if (o.mon !== false) { const mx = o.monX ?? x0 + 24; monitor(mx, ty - 134, 150, 100, '#0d1626', (sx, sy, w, h) => (o.scr || t1_scrTri)(sx, sy, w, h, o.t || 0)); if (o.night) glow(mx + 75, ty - 84, 120, 'rgba(120,180,255,A)', 0.25); }
  if (o.lamp) { const lx = x1 - 40; line(lx, ty, lx + 10, ty - 80, 5); line(lx + 10, ty - 80, lx - 30, ty - 100, 5); poly([[lx - 50, ty - 112], [lx - 14, ty - 112], [lx - 20, ty - 90], [lx - 44, ty - 90]]); fs('#2f5545', 2.5); if (o.night) glow(lx - 32, ty - 60, 110, 'rgba(255,220,150,A)', 0.45); }
  if (o.pizza) { rr(x1 - 150, ty - 14, 100, 14, 2); fs('#e0c28a', 2.5); rr(x1 - 140, ty - 26, 100, 12, 2); fs('#e0c28a', 2.5); }
  if (o.plant) t1_plant(x1 - 60, ty, 0.9, o.t || 0, o.droop || 0);
  if (o.papers) { rr(x0 + 190, ty - 8, 70, 8, 2); fs('#fbf7ee', 2); rr(x0 + 186, ty - 15, 70, 7, 2); fs('#fbf7ee', 2); }
}
function t1_boxStack(x, y, cols, rows, label = '', col = '#c8a165', w = 84, h = 62) { for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const bx = x + c * w + (r % 2) * 6; rr(bx, y - (r + 1) * h, w - 4, h - 2, 3); fs(col, 3); if (label) txt(bx + w / 2 - 2, y - r * h - h / 2, label, Math.min(22, h * 0.36), '#fff'); else line(bx + 8, y - r * h - h + 14, bx + w - 12, y - r * h - h + 14, 2, 'rgba(0,0,0,.25)'); } }
// the lab wall: window, sign, whiteboard (o.board(x, y, s) draws it, default plain), calendar, wall clock, door. o.night darker.
function t1_lab(t, o = {}) {
  const n = o.night || 0;
  wallRoom(n ? '#7d7a86' : '#e8e1d4', n ? '#4f4a52' : '#9c8a73'); X.fillStyle = n ? '#625e6a' : '#d2c8b4'; X.fillRect(0, 584, 1280, 16); line(0, 584, 1280, 584, 2);
  windowCity(60, 140, 220, 200, t, n); if (n) for (let i = 0; i < 5; i++) { circ(80 + rnd(i) * 180, 160 + rnd(i + 5) * 60, 2); X.fillStyle = '#fff'; X.fill(); }
  rr(565, 168, 150, 40, 6); fs('#2b2f3a', 3); txt(640, 189, 'NVIDIA', 26, GREEN);
  if (o.contract) t1_contract(360, 300, 0.62, t, o.pinU ?? 1);
  const [bx, by, bs] = T1_BOARD; (o.board || ((x, y, s) => t1_board(x, y, s, () => { rr(-150, -90, 110, 80, 6); fs(null, 3); for (let i = 0; i < 3; i++) line(-20, -70 + i * 26, 140 - i * 30, -70 + i * 26, 3, '#2b6cb0'); line(-150, 40, 150, 40, 3, '#9aa3ad'); })))(bx, by, bs);
  t1_calendar30(T1_CAL[0], T1_CAL[1], T1_CAL[2], o.crossed || 0, o.year ?? (t < 122 ? '1993' : t < 153 ? '1995' : t < 214 ? '1996' : '1997'), o.circle ?? (t > 200));
  t1_clock(1195, 240, 34, o.secs ?? (t + 9.5 * 3600));
  rr(1140, 300, 110, 300, 3); fs(n ? '#5a4a3e' : '#8a6a4a', 3); circ(1232, 450, 6); fs('#c9a24a', 2);
  if (n) { X.fillStyle = 'rgba(20,24,60,.18)'; X.fillRect(0, 0, 1280, 720); }
}
// three standard desks of the lab wide (left, middle-front, right), drawn with people seated behind them by the caller
const T1_DESKS = [[40, 330], [880, 1120]];

// ---------- Sega's Tokyo office ----------
function t1_sega(t, o = {}) {
  wallRoom('#cfd6de', '#7e8ea0'); windowCity(140, 70, 1000, 330, t); for (const x of [390, 890]) line(x, 70, x, 400, 4);
  X.fillStyle = '#6f7f92'; X.fillRect(0, 600, 1280, 120); for (let i = 0; i < 8; i++) line(i * 180, 600, i * 180 - 120, 720, 2, '#62728a');
  t1_clock(1215, 250, 38, o.secs ?? t); t1_plant(70, 600, 1.4, t);
  rr(560, 410, 220, 120, 4); fs('#e9e4d8', 3); X.save(); X.beginPath(); X.rect(565, 415, 210, 110); X.clip(); for (let i = 0; i < 4; i++) { ell(620 + i * 40, 500 - (i % 2) * 20, 60, 30); fs('#9fb79a', 0); } X.restore();
}
function t1_iri(t, o = {}) { seated([['iri', { x: 940, y: 560, f: 0, look: -0.5, t, mouth: 'flat', L: [905, 470], R: [975, 470], elbow: 0.4, ...o }]], () => { deskTable(700, 1180, 470, '#7b5e47'); rr(870, 448, 140, 22, 3); fs('#2b2f3a', 2.5); txt(940, 459, 'PRESIDENT', 14, '#e9e4d8'); }); }

// ---------- the computer shop ----------
const T1_PBOX = { nv1: ['#d35400', 'NV1'], riva: ['#27ae60', 'RIVA 128'], a: ['#5b7db1', 'SOUND'], b: ['#8e44ad', 'GAME'], c: ['#b03a2e', 'MODEM'], d: ['#2c3e50', 'MOUSE'] };
function t1_pbox(x, y, w, h, kind, glint = 0) {
  const [col, lab] = T1_PBOX[kind]; rr(x - w / 2, y - h, w, h, 4); fs(col, 3); rr(x - w / 2 + 6, y - h + 6, w - 12, h * 0.5, 3); fs('rgba(255,255,255,.16)', 0);
  if (kind === 'nv1' || kind === 'riva') card(x, y - h * 0.68, w / 190); txt(x, y - h * 0.25, lab, Math.min(h * 0.24, w * 0.2), '#fff');
  if (glint) glint && glow(x + w * 0.3, y - h * 0.8, w * 0.5, 'rgba(255,255,255,A)', glint);
}
const T1_SHELF = [270, 400, 530];
function t1_shop(t, o = {}) {
  wallRoom('#f0e6d6', '#a68b6d'); rr(90, 50, 300, 76, 8); fs('#2e86ab', 3); txt(240, 88, 'PC STORE', 38, '#fff');
  rr(100, 150, 1080, 400, 6); fs('#d9c6a8', 4); for (const y of T1_SHELF) { rr(100, y, 1080, 14, 3); fs('#8a6a4a', 3); }
  for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const k = o.slot ? o.slot(r, i) : ['a', 'b', 'c', 'd'][(r * 3 + i) % 4]; if (k) t1_pbox(170 + i * 134, T1_SHELF[r], 112, 92, k); }
}

// ---------- graphics card close-up ----------
function t1_gcard(x, y, s = 1, label = 'NV1', rot = 0, col = '#1f6b45') {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-210, -110, 30, 240, 4); fs('#aab1bc', 3); rr(-190, -100, 400, 190, 10); fs(col, 4);
  for (let i = 0; i < 6; i++) line(-150, -70 + i * 26, 170, -70 + i * 26 + (i % 2) * 8, 2, 'rgba(255,255,255,.18)');
  rr(-60, -70, 120, 120, 10); fs('#2c2f36', 4); rr(-40, -50, 80, 80, 6); fs('#3c4048', 3); txt(0, -10, label, 34, '#fff');
  for (let i = 0; i < 4; i++) { rr(100 + (i % 2) * 40, -70 + Math.floor(i / 2) * 50, 30, 36, 3); fs('#111', 2); }
  for (let i = 0; i < 18; i++) { rr(-120 + i * 16, 90, 10, 24, 2); fs(GOLD, 1.5); }
  X.restore();
}

// ================= a1_card =================
def('a1_card:school_gate', c => {
  t1_hills(c.t); poly([[610, 450], [670, 450], [940, 720], [340, 720]]); fs('#d9c8a0', 3); t1_school(640, 452, 0.62, c.t);
  const u = ease(clamp(c.tc / 3.7)), y = lerp(700, 545, u), s = lerp(1.3, 0.75, u), S = s * 0.72, bob = Math.abs(Math.sin(twos(c.t) * 9)) * 6 * S;
  shadowAt(640, y, 110 * S);
  t1_back('jkid', { x: 640, y: y - bob, s, t: c.t, R: [640 + 34 * S, y - 100 * S], holdR: (hx, hy) => suitcase(hx, hy + 118 * 0.5, 0.5, "#6d8ea0") });
}, { push: [1.0, 1.05], focus: [640, 430] });

// ================= a1_kid =================
function t1_road() { X.fillStyle = '#8d8f94'; X.fillRect(0, 590, 1280, 60); line(0, 590, 1280, 590, 3); line(0, 650, 1280, 650, 3); for (let i = 0; i < 9; i++) line(i * 160 + 20, 620, i * 160 + 90, 620, 4, '#f3e6c4'); }
def('a1_kid:bus_stop', c => {
  t1_hills(c.t); t1_school(1060, 440, 0.38, c.t); t1_road();
  const bx = 860 + 760 * Math.pow(clamp(c.tc / 2.9), 2);
  for (let i = 0; i < 4; i++) { const p = (c.t * 1.6 + i / 4) % 1; circ(bx - 200 - p * 90, 590 - p * 30, 12 + p * 22); X.save(); X.globalAlpha = 0.5 * (1 - p); fs('#d5d7db', 0); X.restore(); }
  bus(bx, 622, 0.9, 1, '#e8b33a'); rr(bx + 60, 460, 100, 30, 4); fs('#2b2f3a', 2); txt(bx + 110, 476, 'SCHOOL', 18, '#fff');
  suitcase(300, 602, 0.5, '#6d8ea0'); suitcase(520, 602, 0.55, '#8e6e53');
  shadowAt(380, 600, 90); shadowAt(460, 600, 100);
  t1_P('bro', { x: 460, f: 1, t: c.t, look: 0.8, mouth: 'flat' });
  t1_P('jkid', { x: 380, f: 1, t: c.t, look: 1, eyes: c.tc > 1.5 ? 'wide' : 'dot', mouth: 'flat' });
  tag(380, 300, 'JENSEN HUANG', c.since('Jensen') / 0.35, 28);
}, { push: [1.0, 1.04], focus: [520, 450] });
def('a1_kid:kid_close', c => {
  t1_hills(c.t); t1_school(1010, 470, 0.95, c.t);
  t1_P('jkid', { x: 560, y: 300 + 240 * 2.0, s: 2.78, f: 0, look: 0.45, eyes: 'wide', mouth: c.since('old') > 0 ? 'flat' : 'o', t: c.t });
  tag(820, 200, 'AGE 9', c.since('nine') / 0.35, 44);
}, { push: [1.0, 1.06], focus: [560, 330] });
def('a1_kid:plane_map', c => {
  X.fillStyle = '#bfe3f2'; X.fillRect(-100, -100, 1480, 920); for (let i = 0; i < 12; i++) { const x = (i * 137 + c.t * 20) % 1400 - 60, y = 140 + (i * 97) % 480; line(x, y, x + 30, y, 3, '#a3d2e6'); }
  ell(110, 360, 230, 260); fs('#e9d8a6', 4); txt(120, 300, 'ASIA', 44, '#8a6a3a');
  ell(1180, 400, 250, 270); fs('#b8d8a8', 4); txt(1110, 420, 'AMERICA', 44, '#3c6e47');
  const S = [270, 430], C = [640, 120], E = [1000, 420], u = ease(clamp((c.tc - 0.1) / 2.5));
  const B = (v) => [(1 - v) * (1 - v) * S[0] + 2 * v * (1 - v) * C[0] + v * v * E[0], (1 - v) * (1 - v) * S[1] + 2 * v * (1 - v) * C[1] + v * v * E[1]];
  for (let k = 0; k < 40; k++) { const v = k / 40; if (v > u) break; const p = B(v); circ(p[0], p[1], 5); fs('#c0392b', 0); }
  circ(S[0], S[1], 10); fs('#c0392b', 3); circ(E[0], E[1], 10 * clamp((u - 0.95) * 20)); fs('#c0392b', 3);
  const p = B(u), q = B(Math.min(1, u + 0.01)); X.save(); X.translate(p[0], p[1]); X.rotate(Math.atan2(q[1] - p[1], q[0] - p[0]) * 0.8); plane(0, 0, 0.42, 1, c.t); X.restore();
}, { push: [1.0, 1.03] });
def('a1_kid:brothers', c => {
  t1_hills(c.t); t1_school(1060, 440, 0.5, c.t);
  const u = ease(clamp((c.tc - 0.2) / 0.6)), M = [662, 518], bS = 1.6 * 0.82;
  suitcase(470, 640, 0.6, '#8e6e53'); suitcase(840, 640, 0.52, '#6d8ea0'); shadowAt(590, 640, 130); shadowAt(740, 640, 110);
  t1_P('bro', { x: 590, y: 640, s: 1.6, f: 0, look: 0.6, t: c.t, mouth: 'smile', R: [lerp(632, M[0] + 4, u), lerp(530, M[1], u)] });
  t1_P('jkid', { x: 740, y: 640, s: 1.6, f: 0, look: -0.7, t: c.t, eyes: u > 0.8 ? 'dot' : 'down', mouth: u > 0.8 ? 'smile' : 'flat', L: [lerp(712, M[0], u), lerp(545, M[1] + 2, u)] });
}, { push: [1.0, 1.05], focus: [660, 420] });
function t1_schoolLow(t, bell) {
  sky('#7fbfe6', '#cfeaf7'); for (let i = 0; i < 3; i++) { const cx = ((i * 520 + t * 30) % 1600) - 160; ell(cx, 60 + i * 30, 90, 26); fs('#fff', 0); }
  const B = 720, T = 170, xl = y => lerp(-160, 250, (B - y) / (B - T)), xr = y => 1280 - xl(y);
  X.save(); X.translate(640, 120); X.rotate(Math.sin(t * 7) * 0.5 * bell); X.beginPath(); X.moveTo(-26, 50); X.quadraticCurveTo(-26, 0, 0, 0); X.quadraticCurveTo(26, 0, 26, 50); X.closePath(); fs(GOLD, 3); circ(Math.sin(t * 7 + 1) * 10 * bell, 54, 8); fs('#8a6a3a', 2); X.restore();
  poly([[590, 170], [600, 70], [680, 70], [690, 170]]); fs(null, 4); poly([[580, 74], [640, 20], [700, 74]]); fs('#6d3b2c', 4);
  if (bell) for (const k of [-1, 1]) for (let j = 0; j < 2; j++) { const r = 70 + j * 26 + ((t * 2) % 1) * 20; X.beginPath(); X.arc(640, 150, r, k > 0 ? -0.6 : Math.PI - 0.0, k > 0 ? 0.0 : Math.PI + 0.6); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.7)'; X.stroke(); }
  poly([[xl(T) - 40, T + 4], [xr(T) + 40, T + 4], [640, T - 50]]); fs('#6d3b2c', 4);
  poly([[xl(B), B], [xr(B), B], [xr(T), T], [xl(T), T]]); fs('#b5563c', 4);
  for (let r = 0; r < 4; r++) { const y0 = lerp(B, T, (r + 0.2) / 4.2), y1 = lerp(B, T, (r + 0.75) / 4.2);
    for (let k = 0; k < 6; k++) { const a0 = (k + 0.25) / 6, a1 = (k + 0.75) / 6; poly([[lerp(xl(y0), xr(y0), a0), y0], [lerp(xl(y0), xr(y0), a1), y0], [lerp(xl(y1), xr(y1), a1), y1], [lerp(xl(y1), xr(y1), a0), y1]]); fs('#f3e6c4', 3); } }
}
def('a1_kid:school_low', c => {
  t1_schoolLow(c.t, 1);
  t1_back('bro', { x: 560, y: 840, s: 1.7, t: c.t }); t1_back('jkid', { x: 730, y: 840, s: 1.7, t: c.t });
}, { push: [1.0, 1.06], focus: [640, 300] });
def('a1_kid:school_hills', c => {
  t1_hills(c.t); t1_school(640, 440, 0.48, c.t, 0.4);
  for (let i = 0; i < 3; i++) { const bx = 200 + ((c.t * 70 + i * 60) % 900), by = 180 + i * 22 + Math.sin(c.t * 3 + i) * 6, f = Math.sin(twos(c.t) * 12 + i) * 8; line(bx - 14, by - f, bx, by, 3); line(bx, by, bx + 14, by - f, 3); }
  tag(640, 220, 'KENTUCKY', c.since('Kentucky') / 0.35, 40);
}, { push: [1.0, 1.06], focus: [640, 380] });

// ================= a1_toilets =================
def('a1_toilets:bath_wide', c => { t1_bath(c.t); t1_scrub(c); }, { push: [1.0, 1.04], focus: [800, 420] });
def('a1_toilets:bath_days', c => {
  const i = Math.floor(c.tc / 0.3), f = (c.tc / 0.3) % 1, days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  t1_bath(c.t, i % 2 === 0);
  X.save(); X.translate(T1_TOILET, 330); rr(-70, -44, 140, 88, 8); fs('#fff', 4); rr(-70, -44, 140, 26, 8); fs('#c0392b', 4);
  X.save(); X.scale(1, f < 0.25 ? 1 - f * 4 * 0.9 : 1); txt(0, 14, days[i % 7], 44, INK); X.restore(); X.restore();
  t1_scrub(c, { eyes: i % 2 ? 'shut' : 'down' });
  if (f < 0.25) { X.fillStyle = `rgba(255,255,255,${0.25 * (1 - f * 4)})`; X.fillRect(0, 0, 1280, 720); }
}, { push: [1.55, 1.6], focus: [880, 460] });
def('a1_toilets:bath_low', c => {
  X.fillStyle = '#dfe9ee'; X.fillRect(-100, -100, 1480, 920);
  for (let i = -8; i <= 8; i++) line(640 + i * 150, 760, 640 + i * 95, -60, 1.5, '#c7d3d9'); for (let k = 0; k < 14; k++) { const y = 720 - k * k * 4.2; line(-100, y, 1380, y, 1.5, '#c7d3d9'); }
  X.save(); X.globalAlpha = 0.18; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i - 4.5) * 0.22 + Math.sin(c.t * 0.6) * 0.05; X.beginPath(); X.moveTo(640, 60); X.lineTo(640 + Math.cos(a - 0.06) * 1200, 60 + Math.sin(a - 0.06) * -1200); X.lineTo(640 + Math.cos(a + 0.06) * 1200, 60 + Math.sin(a + 0.06) * -1200); X.closePath(); X.fillStyle = '#fff6c8'; X.fill(); } X.restore();
  stripLight(640, 30, 360, c.t);
  const u = ease(clamp(c.since('billionaire') / 0.45)), S = 0.72 * 2.6, x = 640, y = 700;
  const hand = [lerp(x + 40 * S, x + 52 * S, u), lerp(y - 110 * S, y - 245 * S, u)];
  t1_P('jkid', { x, y, s: 2.6, f: 0, look: 0.15, t: c.t, eyes: 'dot', mouth: u > 0.5 ? 'smile' : 'flat', L: [x - 40 * S, y - 112 * S], R: hand, holdR: (hx, hy) => t1_brush(hx, hy, Math.PI, 1.1) });
  if (u > 0.6) { const g = 0.5 + 0.5 * Math.sin(c.t * 9); glow(hand[0], hand[1] - 115, 70, 'rgba(255,255,255,A)', 0.5 * g); X.save(); X.translate(hand[0], hand[1] - 120); X.rotate(c.t); for (let k = 0; k < 4; k++) { X.rotate(Math.PI / 2); line(0, 0, 0, 26 * g, 4, '#fff'); } X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 300] });
def('a1_toilets:bath_brush', c => {
  X.fillStyle = '#dfe9ee'; X.fillRect(-100, -100, 1480, 920); for (let y = -40; y < 760; y += 80) line(-100, y, 1380, y, 2.5, '#c7d3d9'); for (let x = -40; x < 1380; x += 80) line(x, -100, x, 820, 2.5, '#c7d3d9');
  const wob = Math.sin(twos(c.t) * 3) * 0.02;
  X.save(); X.translate(380, 640); X.rotate(0.9 + wob);
  rr(-24, -560, 48, 600, 20); fs('#8e6e53', 5); rr(-20, -560, 14, 560, 6); fs('rgba(255,255,255,.15)', 0);
  ell(0, -640, 90, 120); fs('#4fa3d1', 5); for (let i = -4; i <= 4; i++) line(i * 18, -540, i * 21, -755, 3, '#3a86b5');
  X.restore();
  rr(180, 600, 260, 160, 40); fs('#c0504d', 5); circ(380, 640, 64); fs(FIG.HEAD, 5);
  const tip = [380 + Math.sin(0.9) * 700, 640 - Math.cos(0.9) * 700 + 90], g = clamp(c.tc / 0.7), fall = Math.max(0, c.since('brush'));
  const dy = fall > 0 ? 500 * fall * fall : 0, r = 8 + 14 * g;
  X.beginPath(); X.moveTo(tip[0], tip[1] + dy - r * 1.6); X.quadraticCurveTo(tip[0] + r, tip[1] + dy, tip[0], tip[1] + dy + r); X.quadraticCurveTo(tip[0] - r, tip[1] + dy, tip[0], tip[1] + dy - r * 1.6); fs('#8fd3ff', 4);
}, { push: [1.0, 1.05], focus: [800, 300] });

// ================= a1_teen =================
def('a1_teen:dennys_day', c => {
  const arrive = 3.4, u = clamp(c.tc / arrive), door = ease(clamp((c.tc - arrive + 0.6) / 0.5)), x = lerp(120, 860, u);
  t1_dinerDay(c.t, door);
  if (c.tc < arrive + 0.5) { X.save(); if (c.tc > arrive) { X.globalAlpha = 1 - clamp((c.tc - arrive) / 0.5); } shadowAt(x, 590, 80); t1_P('jteen', { x, y: 590, f: 1, walk: c.tc < arrive, t: c.t, mouth: 'smile' }); X.restore(); }
  tag(x, 300, 'AGE 15', c.since('fifteen') / 0.35, 28);
  tag(640, 170, 'PORTLAND, OREGON', c.since('Portland') / 0.35, 34);
}, { push: [1.0, 1.04], focus: [640, 400] });
function t1_kitchen() { wallRoom('#f3ecdc', '#b9b2a4'); for (let y = 0; y < 600; y += 44) line(0, y, 1280, y, 1.5, '#e2d8c2'); for (let x = 0; x < 1280; x += 44) line(x, 0, x, 600, 1.5, '#e2d8c2');
  rr(140, 90, 360, 150, 6); fs('#c8b48c', 4); rr(160, 110, 320, 110, 4); fs('#6b5a44', 3); txt(320, 165, 'ORDER UP', 30, '#f3ecdc'); for (const x of [880, 990, 1100]) { line(x, 0, x, 140, 3); rr(x - 26, 140, 52, 26, 8); fs('#8a8f97', 3); } }
def('a1_teen:sink', c => {
  t1_kitchen(); const x = 560, q = twos(c.t), sc = Math.sin(q * 10) * 18;
  const n = 12 + (c.since('clears') > 0 ? Math.min(5, Math.floor(c.since('clears') * 8)) : 0), wob = Math.sin(c.t * 5) * 0.02 * n / 12;
  const body = (only) => t1_P('jteen', { x, y: 620, s: 1.3, f: 0, t: c.t, look: 0.3, mouth: 'flat', eyes: 'down', L: [x - 50 + sc, 512], R: [x + 50 - sc, 516], elbow: 0.5, only });
  body();
  rr(240, 470, 820, 160, 6); fs('#b8c0c8', 4); rr(400, 474, 320, 30, 10); fs('#7d8a96', 3);
  for (let i = 0; i < 5; i++) { const p = (c.t * 0.9 + i / 5) % 1; circ(440 + i * 60, 480 - p * 60, 7 + p * 8); X.save(); X.globalAlpha = 1 - p; fs('rgba(255,255,255,.85)', 1.5); X.restore(); }
  body('arms'); ell(x - 50 + sc + 20, 512, 34, 9); fs('#fff', 2.5);
  X.save(); X.translate(900, 474); X.rotate(wob); for (let i = 0; i < n; i++) { ell(Math.sin(i * 1.7) * 4, -i * 15, 70, 14); fs('#fff', 3); } X.restore();
  for (let i = 0; i < 3; i++) { const p = (c.t * 0.5 + i / 3) % 1; X.save(); X.globalAlpha = 0.5 * (1 - p); line(500 + i * 50, 450 - p * 120, 510 + i * 50 + Math.sin(p * 8) * 10, 420 - p * 120, 4, '#fff'); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a1_teen:pour', c => {
  const u = clamp(c.tc / 1.4), lvl = clamp((c.tc - 0.25) / 1.0);
  t1_booth(c.t, [['staff', { x: 500, look: 0.6, mouth: 'smile', L: [460, 374], R: [580, 372] }]], { mugs: [], extra: () => {
    X.save(); X.translate(680, 372); X.scale(1.6, 1.6); rr(-16, -30, 32, 30, 5); fs('#f4f1ea', 2.5); X.restore(); X.save(); X.translate(680, 372); X.scale(1.6, 1.6); X.beginPath(); X.arc(17, -15, 8, -Math.PI / 2, Math.PI / 2); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.restore();
    rr(657, 372 - 44 * lvl - 2, 46, 44 * lvl, 3); fs('#5a3a22', 0);
    if (c.tc > 0.2 && c.tc < 1.3) line(692, 300, 682, 372 - 44 * lvl, 7, '#5a3a22'); } });
  const pot = [738, 290];
  t1_P('jteen', { x: 850, y: 560, s: 1.58, f: -1, t: c.t, look: -1, eyes: 'down', mouth: 'smile', R: pot, holdR: (hx, hy) => { X.save(); X.translate(hx, hy); X.rotate(-0.55); rr(-30, -16, 56, 64, 14); fs('#3a3d44', 3); rr(-26, -24, 48, 12, 4); fs('#c0392b', 2.5); poly([[-30, -6], [-52, -12], [-30, 8]]); fs('#3a3d44', 2.5); X.restore(); } });
}, { push: [1.3, 1.36], focus: [650, 330] });
function t1_hall(t) { wallRoom('#e7dcc6', '#8d7a63'); rr(60, 70, 640, 280, 8); fs('#8a6a4a', 5); rr(76, 86, 608, 248, 4); fs('#2f5d46', 3);
  X.save(); X.translate(380, 210); const W = '#f2f2e8'; line(-240, -60, -120, -60, 4, W); for (let i = 0; i < 6; i++) line(-120 + i * 14, -60 + (i % 2 ? -14 : 14), -106 + i * 14, -60 + (i % 2 ? 14 : -14), 4, W);
  line(-36, -60, 80, -60, 4, W); poly([[80, -96], [80, -24], [150, -60]]); X.lineWidth = 4; X.strokeStyle = W; X.stroke(); line(150, -60, 240, -60, 4, W); line(240, -60, 240, 60, 4, W); line(-240, -60, -240, 60, 4, W);
  line(-240, 60, -40, 60, 4, W); line(-40, 40, -40, 80, 4, W); line(-24, 48, -24, 72, 4, W); line(-24, 60, 240, 60, 4, W); X.restore();
  for (let i = 0; i < 3; i++) { rr(820 + i * 140, 90, 110, 70, 4); fs('#f6f1e6', 3); } }
function t1_schoolDesk(x) { rr(x - 120, 470, 130, 14, 3); fs('#c79a6b', 3); line(x - 60, 484, x - 60, 600, 6); }
def('a1_teen:lecture', c => {
  t1_hall(c.t); const q = twos(c.t);
  t1_P('suit', { x: 760, f: -1, t: c.t, look: -1, mouth: 'flat', R: c.tc < 2.2 ? [662, 250 + Math.sin(q * 3) * 30] : [690, 380] });
  const st = [['j93', 900, 0.9], ['staff', 1060, 0], ['staff2', 1210, 0]];
  seated(st.map(([k, x, w]) => [k, { x, y: 600, f: -1, t: c.t, look: -1, eyes: k === 'j93' ? 'dot' : 'down', mouth: k === 'j93' ? 'smile' : 'flat', L: [x - 100, 466], R: [x - 82 + (w ? Math.sin(q * 11) * 10 : 0), 462] }]), () => { for (const [, x] of st) t1_schoolDesk(x); rr(800, 456, 50, 10, 2); fs('#fbf7ee', 2); });
  tag(380, 395, 'ELECTRICAL ENGINEERING', c.since('electrical') / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_teen:chip_desk', c => {
  wallRoom('#dfe6ee', '#7e8ea0'); windowCity(80, 90, 300, 220, c.t); rr(940, 120, 220, 150, 4); fs('#f7f9fb', 3); chip(1050, 195, 0.7, '#5b8def');
  const u = clamp(c.tc / 1.9), q = twos(c.t);
  const blocks = [[450, 420, 90, 70], [450, 500, 90, 90], [770, 420, 100, 170], [560, 420, 70, 40], [645, 420, 70, 40], [560, 470, 155, 30], [560, 510, 80, 30], [650, 510, 65, 30]];
  const shown = 3 + u * (blocks.length - 3); let tip = [700, 480];
  const board = () => { rr(420, 400, 470, 230, 6); fs('#f7f9fb', 5); rr(436, 410, 448, 210, 3); X.lineWidth = 4; X.strokeStyle = '#2b6cb0'; X.stroke();
    blocks.forEach(([x, y, w, h], i) => { const a = clamp(shown - i); if (a <= 0) return; X.save(); X.beginPath(); X.rect(x - 4, y - 4, (w + 8) * a, h + 8); X.clip(); rr(x, y, w, h, 3); fs(i % 2 ? '#cfe3f5' : '#e3f0d6', 3); for (let k = 1; k < 3; k++) line(x + 6, y + k * h / 3, x + w - 6, y + k * h / 3, 2, '#7a9cc0'); X.restore(); if (a > 0 && a < 1) tip = [x + w * a, y + h / 2]; }); };
  board(); const R = [tip[0] + Math.sin(q * 30) * 2, tip[1]];
  t1_P('j93', { x: 640, y: 560, s: 1.1, rise: 0, f: 0, t: c.t, look: 0.2, eyes: 'down', mouth: 'smile', R, L: [600, 470], elbow: 0.4 });
  board(); t1_P('j93', { x: 640, y: 560, s: 1.1, rise: 0, f: 0, t: c.t, look: 0.2, R, L: [600, 470], elbow: 0.4, only: 'arms' });
  X.save(); X.translate(R[0], R[1]); X.rotate(0.5); rr(-5, -50, 10, 50, 3); fs('#2b2f3a', 2); X.restore();
}, { push: [1.0, 1.05], focus: [640, 400] });

// ================= a1_meet =================
const t1_J = (o = {}) => ['j93', { x: T1_SEAT.j93, look: 0.5, ...T1_HANDS(T1_SEAT.j93), ...o }];
const t1_C = (o = {}) => ['chris', { x: T1_SEAT.chris, look: -0.3, ...T1_HANDS(T1_SEAT.chris), ...o }];
const t1_U = (o = {}) => ['curtis', { x: T1_SEAT.curtis, look: -0.5, ...T1_HANDS(T1_SEAT.curtis), ...o }];
def('a1_meet:booth_wide', c => {
  const u = ease(clamp(c.tc / 0.9)), x = lerp(120, T1_SEAT.j93, u);
  t1_booth(c.t, [t1_J({ x, ...T1_HANDS(x), look: u < 1 ? 1 : 0.4, mouth: 'smile' })], { mugs: [470, 615, 760] });
}, { push: [1.0, 1.04], focus: [615, 340] });
def('a1_meet:friends_in', c => {
  const a = ease(clamp(c.tc / 0.7)), b = ease(clamp(c.since('Curtis') / 0.6)), xc = lerp(1150, T1_SEAT.chris, a), xu = lerp(1180, T1_SEAT.curtis, b);
  const ppl = [t1_J({ look: lerp(0.2, 1, a) })]; ppl.push(t1_C({ x: xc, ...T1_HANDS(xc), look: a < 1 ? -1 : -0.4 })); if (c.since('Curtis') > -0.1) ppl.push(t1_U({ x: xu, ...T1_HANDS(xu), look: b < 1 ? -1 : -0.6 }));
  t1_booth(c.t, ppl);
  tag(T1_SEAT.chris, 96, 'CHRIS MALACHOWSKY', c.since('Chris') / 0.35, 24);
  tag(T1_SEAT.curtis + 40, 140, 'CURTIS PRIEM', c.since('Curtis') / 0.35, 24);
}, { push: [1.08, 1.12], focus: [640, 330] });
def('a1_meet:pc_game', c => {
  wallRoom('#d9cdb8', '#8d7a63'); deskTable(120, 1160, 540, '#b08a62');
  rr(260, 90, 640, 420, 30); fs('#e6dcc3', 5); rr(300, 120, 560, 340, 14); fs('#0d1626', 4);
  X.save(); rr(300, 120, 560, 340, 14); X.clip();
  X.fillStyle = '#3a5f8a'; X.fillRect(300, 120, 560, 170); for (let i = 0; i < 9; i++) { poly([[300 + i * 70, 460], [370 + i * 70, 460], [335 + i * 70, 300 + (i % 3) * 20]]); X.fillStyle = ['#2e7d4f', '#3b9a5f', '#276b43'][i % 3]; X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.4)'; X.stroke(); }
  const step = Math.floor(c.tc * 1.6) / 1.6, cx = 340 + ((step * 120) % 480);
  poly([[cx, 380], [cx + 60, 380], [cx + 30, 320]]); X.fillStyle = '#e74c3c'; X.fill(); X.stroke(); circ(cx + 30, 300, 14); X.fillStyle = '#f2c94c'; X.fill(); X.stroke();
  txt(320, 140, 'FPS: 3', 22, '#ff6b6b', 'left');
  if (c.since('processor') > -0.3) { X.save(); X.translate(700, 220); rr(-18, -26, 36, 52, 4); fs('#fff', 2.5); poly([[-12, -20], [12, -20], [0, 0]]); fs('#f2c94c', 2); poly([[-12, 20], [12, 20], [0, 0]]); fs('#f2c94c', 2); X.restore(); }
  X.restore(); txt(580, 488, 'PC', 20, '#a39880');
  rr(520, 510, 120, 30, 4); fs('#d6ccb2', 3); rr(380, 556, 400, 40, 6); fs('#e6dcc3', 3); for (let i = 0; i < 12; i++) rr(396 + i * 31, 564, 24, 10, 2), fs('#cfc5ab', 1.5);
  rr(940, 250, 170, 290, 10); fs('#e6dcc3', 4); rr(965, 290, 120, 14, 3); fs('#a39880', 2); rr(965, 320, 120, 14, 3); fs('#a39880', 2); circ(1080, 500, 7); fs(Math.sin(c.t * 20) > 0 ? '#e74c3c' : '#5a1f1f', 2);
  tag(640, 60, '3D GAMES', c.since('3D') / 0.35, 34);
}, { push: [1.0, 1.05], focus: [580, 300] });
def('a1_meet:cpu_sweat', c => {
  X.fillStyle = '#1d4d3a'; X.fillRect(-100, -100, 1480, 920); for (let i = 0; i < 14; i++) { const y = 40 + i * 50; line(-100, y, 200 + (i * 97) % 300, y, 4, '#2f6b52'); circ(200 + (i * 97) % 300, y, 7); fs('#2f6b52', 0); }
  const q = twos(c.t), shake = Math.sin(q * 40) * 3;
  X.save(); X.translate(420 + shake, 380); chip(0, 0, 2.6, '#8a8f97'); X.restore();
  const h = { x: 420 + shake, y: 360, s: 2, look: 0.5 }; t1_eyes(h, (x, y) => { circ(x, y, 14); fs('#fff', 3); circ(x + 6, y, 6); fs(INK, 0); }); t1_brows(h, 4, 1);
  X.beginPath(); for (let k = 0; k <= 8; k++) { const xx = 380 + k * 12 + shake, yy = 418 + (k % 2 ? -5 : 5); k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
  txt(420 + shake, 455, 'CPU', 36, '#fff');
  for (let i = 0; i < 4; i++) t1_sweat(300 + i * 80 + shake, 230 - (i % 2) * 20, 1.6, c.t * 1.3 + i * 0.27);
  rr(700, 160, 460, 360, 8); fs('#fbf7ee', 4);
  const per = 0.55, n = Math.floor(c.tc / per), f = (c.tc % per) / per;
  const T = (i) => { const cx = 770 + (i % 4) * 105, cy = 250 + Math.floor(i / 4) * 120; return [[cx, cy + 40], [cx + 70, cy + 40], [cx + 35, cy - 30]]; };
  for (let i = 0; i < n; i++) { poly(T(i)); fs('#5b8def', 3); }
  const tri = T(n), seg = Math.min(2, Math.floor(f * 3)), sf = (f * 3) % 1, a = tri[seg], b = tri[(seg + 1) % 3], tip = [lerp(a[0], b[0], sf), lerp(a[1], b[1], sf)];
  X.beginPath(); X.moveTo(tri[0][0], tri[0][1]); for (let k = 1; k <= seg; k++) X.lineTo(tri[k][0], tri[k][1]); X.lineTo(tip[0], tip[1]); X.lineWidth = 4; X.strokeStyle = '#2b6cb0'; X.stroke();
  line(560 + shake, 380, tip[0] - 8, tip[1] + 8, 6, INK); X.save(); X.translate(tip[0], tip[1]); X.rotate(-0.8); rr(-6, 0, 12, 60, 3); fs('#f2c94c', 2.5); X.restore(); circ(tip[0] - 10, tip[1] + 12, 12); fs('#8a8f97', 2.5);
  txt(930, 490, 'TRIANGLES: ' + n, 26, INK);
}, { push: [1.0, 1.05], focus: [640, 340] });
function t1_tableTop(t) { X.fillStyle = '#cfd8d4'; X.fillRect(-100, -100, 1480, 920); for (let i = 0; i < 40; i++) { circ(rnd(i) * 1280, rnd(i + 40) * 720, 2); X.fillStyle = '#b9c4bf'; X.fill(); }
  for (const [x, y] of [[160, 160], [1110, 560]]) { circ(x, y, 62); fs('#f4f1ea', 4); circ(x, y, 46); fs('#5a3a22', 3); X.beginPath(); X.arc(x + 62, y, 18, -1.2, 1.2); X.lineWidth = 8; X.strokeStyle = '#f4f1ea'; X.stroke(); } }
function t1_napkin(u, label) {
  X.save(); X.translate(640, 340); X.rotate(-0.05); rr(-230, -210, 460, 420, 6); fs('#fffdf6', 4); line(0, -210, 0, 210, 2, '#e6e1d3'); line(-230, 0, 230, 0, 2, '#e6e1d3');
  const sq = [[-110, -110], [110, -110], [110, 110], [-110, 110], [-110, -110]], a = clamp(u * 1.6) * 4; let tip = [-110, -110];
  X.beginPath(); X.moveTo(-110, -110); for (let k = 1; k <= 4; k++) { const v = clamp(a - (k - 1)); if (v <= 0) break; const p = [lerp(sq[k - 1][0], sq[k][0], v), lerp(sq[k - 1][1], sq[k][1], v)]; X.lineTo(p[0], p[1]); tip = p; } X.lineWidth = 6; X.strokeStyle = '#2b6cb0'; X.stroke();
  const pins = clamp((u - 0.62) / 0.3) * 16; for (let i = 0; i < Math.floor(pins); i++) { const s = i % 4, k = Math.floor(i / 4), o = -60 + s * 40; const P0 = [[o, -110, o, -150], [110, o, 150, o], [o, 110, o, 150], [-110, o, -150, o]][k]; line(P0[0], P0[1], P0[2], P0[3], 5, '#2b6cb0'); tip = [P0[2], P0[3]]; }
  if (label > 0) { X.save(); X.beginPath(); X.rect(-100, -60, 200 * clamp(label), 120); X.clip(); txt(0, 6, 'DRAW', 76, '#2b6cb0', 'center', 'Hand'); X.restore(); tip = [-90 + 180 * clamp(label), 20]; }
  X.restore(); const ca = Math.cos(-0.05), sa = Math.sin(-0.05); return [640 + tip[0] * ca - tip[1] * sa, 340 + tip[0] * sa + tip[1] * ca];
}
function t1_penHand(tip, col = '#34495e', from = [900, 820]) { const ang = Math.atan2(from[1] - tip[1], from[0] - tip[0]);
  X.save(); X.translate(tip[0], tip[1]); X.rotate(ang); rr(0, -7, 120, 14, 4); fs('#2b2f3a', 2.5); poly([[0, 0], [14, -7], [14, 7]]); fs('#f2c94c', 2); rr(80, -100, 400, 200, 60); fs(col, 4); circ(80, 0, 44); fs(FIG.HEAD, 4); X.restore(); }
def('a1_meet:napkin', c => {
  t1_tableTop(c.t); const u = clamp((c.tc - 0.1) / 1.8), lab = clamp(c.since('draw', c.start) / 0.5), tip = t1_napkin(u, lab);
  t1_penHand([tip[0] + Math.sin(twos(c.t) * 20) * 2, tip[1]]);
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a1_meet:dennys_ext', c => {
  A['cold_2:dennys_ext'].draw(c);
  const k = clamp(c.since('meet') / 0.4); if (k > 0) { X.save(); X.globalAlpha = k; for (let i = 0; i < 3; i++) { circ(605 + i * 30, 440, 13); fs(FIG.HEAD, 2); rr(593 + i * 30, 452, 24, 28, 8); fs(['#34495e', '#8a5a33', '#3f6e4a'][i], 2); } X.restore(); }
  tag(640, 120, 'SAN JOSE', c.since('San') / 0.35, 40);
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a1_meet:booth_clock', c => {
  const q = twos(c.t), g = (k, x) => ({ R: [x + 40 + Math.sin(q * 4 + k) * 22, 330 + Math.cos(q * 5 + k) * 18], L: [x - 34, 374] });
  const ppl = [t1_J({ ...g(0, T1_SEAT.j93), look: 0.6 }), t1_C({ ...g(2, T1_SEAT.chris), look: Math.sin(q * 2) > 0 ? -0.6 : 0.6 }), t1_U({ ...g(4, T1_SEAT.curtis), look: -0.6 })];
  const pour = c.tc < 1.6;
  t1_booth(c.t, ppl, { mugs: [470, 615, 860], extra: () => { if (pour) line(872, 316, 866, 346, 6, '#5a3a22'); } });
  t1_P('waitress', { x: 1035, y: 560, s: 1.45, f: -1, t: c.t, look: -1, eyes: 'down', pose: 'bow', k: 0.4, R: [905, 312], holdR: (hx, hy) => { X.save(); X.translate(hx, hy); X.rotate(-0.6); rr(-22, -12, 40, 46, 10); fs('#3a3d44', 2.5); poly([[-22, -4], [-38, -8], [-22, 8]]); fs('#3a3d44', 2); X.restore(); } });
  const sp = c.since('hours') > 0 ? 3600 * 3 * clamp(c.since('hours') / 1) : 0; t1_clock(1195, 250, 44, 20 * 3600 + c.tc * 60 + sp);
  if (c.since('hours') > 0) tag(1190, 328, '+3 HOURS', clamp(c.since('hours') / 0.35), 22);
}, { push: [1.0, 1.04], focus: [640, 330] });

// ================= a1_found =================
def('a1_found:booth_shake', c => {
  const u = ease(clamp((c.tc - 0.9) / 0.5)), sh = c.since('official') > 0 ? Math.sin(twos(c.t) * 14) * 8 * clamp(1 - c.since('official') / 1) : 0, M = [615, 330 + sh];
  const napkinOn = () => { X.save(); X.translate(560, 366); X.rotate(-0.1); rr(-40, -12, 80, 24, 2); fs('#fffdf6', 2); X.restore(); };
  const tap = Math.abs(Math.sin(twos(c.t) * 6)) * 6;
  const ppl = [
    t1_J({ lean: 0.2 * u, look: 0.5, mouth: 'smile', R: u > 0 ? [lerp(470, M[0] - 8, u), lerp(374, M[1] + 14, u)] : [560, 362 - tap] }),
    t1_C({ look: u > 0 ? 0 : -0.3, eyes: u > 0 ? 'dot' : 'down', mouth: 'smile', R: [lerp(650, M[0] + 6, u), lerp(374, M[1], u)] }),
    t1_U({ lean: -0.2 * u, look: -0.5, mouth: 'smile', L: [lerp(766, M[0] + 4, u), lerp(374, M[1] - 12, u)] })];
  t1_booth(c.t, ppl, { mugs: [470, 690, 760], extra: napkinOn });
  tag(640, 80, 'APRIL 1993', c.since('April') / 0.35, 34);
}, { push: [1.12, 1.16], focus: [615, 310] });
function t1_pile(x, y, s, kind) { X.save(); X.translate(x, y); X.scale(s, s);
  if (kind === 0) for (let i = 0; i < 4; i++) { X.save(); X.rotate(-0.3 + i * 0.2); rr(-70, -32, 140, 64, 4); fs('#7fb069', 3); circ(0, 0, 18); fs('#9cc78a', 2); X.restore(); }
  if (kind === 1) { for (let i = 0; i < 9; i++) { circ(-40 + (i % 3) * 40, -40 + Math.floor(i / 3) * 40, 22); fs('#e0b84a', 3); } }
  if (kind === 2) { rr(-60, -40, 120, 80, 6); fs('#f4efe2', 3); txt(0, -14, 'SAVINGS', 18, INK); for (let i = 0; i < 3; i++) line(-44, 6 + i * 12, 44, 6 + i * 12, 2, '#9aa3ad'); rr(30, -70, 80, 50, 4); fs('#7fb069', 3); }
  X.restore(); }
def('a1_found:booth_cash', c => {
  t1_tableTop(c.t); X.save(); X.translate(330, 520); X.rotate(0.2); rr(-90, -80, 180, 160, 4); fs('#fffdf6', 3); rr(-40, -40, 80, 80, 4); X.lineWidth = 4; X.strokeStyle = '#2b6cb0'; X.stroke(); X.restore();
  const S = [[[640, 820], [560, 380], '#34495e', 0], [[640, -120], [660, 300], '#8a5a33', 1], [[1420, 360], [740, 380], '#3f6e4a', 2]];
  S.forEach(([a, b, col, k], i) => { const u = ease(clamp((c.tc - 0.1 - i * 0.3) / 0.7)), back = ease(clamp((c.tc - 1.1 - i * 0.3) / 0.5)), p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
    t1_pile(p[0], p[1], 1, k); const dir = Math.atan2(a[1] - b[1], a[0] - b[0]), off = 90 + back * 600, hx = p[0] + Math.cos(dir) * off, hy = p[1] + Math.sin(dir) * off;
    X.save(); X.translate(hx, hy); X.rotate(dir); rr(30, -70, 500, 140, 50); fs(col, 4); circ(30, 0, 50); fs(FIG.HEAD, 4); X.restore(); });
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_found:booth_wide', c => {
  const dim = clamp(c.since('chip') / 0.6);
  t1_booth(c.t, [t1_J({ eyes: 'down', look: 0.6, mouth: dim > 0.5 ? 'flat' : 'smile' }), t1_C({ eyes: 'down', look: 0, mouth: dim > 0.5 ? 'flat' : 'smile' }), t1_U({ eyes: 'down', look: -0.6, mouth: dim > 0.5 ? 'flat' : 'smile' })],
    { mugs: [470, 760, 860], extra: () => { cash(615, 368, 2); circ(650, 368, 7); fs('#e0b84a', 2); } });
  tag(615, 78, '$40,000', c.tc / 0.3, 40);
}, { push: [1.0, 1.03], focus: [615, 330] });
def('a1_found:calc', c => {
  t1_tableTop(c.t); X.save(); X.translate(640, 380); X.rotate(-0.06);
  rr(-230, -300, 460, 620, 40); fs('#3d4250', 5); rr(-190, -260, 380, 130, 12); fs('#a8c48a', 4);
  const u = clamp((c.tc - 0.15) / 0.7), str = u < 0.15 ? '40,000' : u < 0.4 ? '40,00' : u < 0.6 ? '40,0' : u < 0.75 ? '40' : u < 0.9 ? '4' : '0';
  txt(170, -192, str, 92, '#1f2a14', 'right');
  if (u >= 1) txt(-170, -230, '≈', 40, '#1f2a14', 'left');
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { const press = r === 3 && k === 3 && c.tc > 0.05 && c.tc < 0.3; rr(-180 + k * 92, -90 + r * 92 + (press ? 6 : 0), 76, 72, 14); fs(k === 3 ? '#e67e22' : '#e9e4d8', 4); txt(-142 + k * 92, -54 + r * 92 + (press ? 6 : 0), [['7', '8', '9', '÷'], ['4', '5', '6', '×'], ['1', '2', '3', '−'], ['0', '.', 'C', '≈']][r][k], 34, INK); }
  X.restore();
  const press = c.tc > 0.05 && c.tc < 0.3; X.save(); X.translate(820 + (press ? 0 : 30), 540 + (press ? 0 : 30)); X.rotate(0.7); rr(-26, 0, 52, 300, 26); fs('#34495e', 4); circ(0, 0, 34); fs(FIG.HEAD, 4); X.restore();
}, { push: [1.0, 1.05], focus: [640, 300] });

// ================= a1_name =================
// typing at a lab desk: [look, x] seated behind a desk spanning x-140..x+140 (monitor on its left half)
function t1_typists(t, list, deskO = {}) {
  const q = twos(t), ppl = list.map(([k, x, o = {}], i) => [k, { x: x + 84, y: 560, f: 0, t, look: -0.5, eyes: 'down', mouth: 'flat', elbow: 0.4, L: [x + 54 + Math.sin(q * 13 + i) * 6, 468], R: [x + 114 + Math.cos(q * 11 + i) * 6, 468], ...o }]);
  seated(ppl, () => list.forEach(([, x, o = {}], i) => t1_desk(x - 150, x + 160, { t, monX: x - 140, ...deskO, ...(o.desk || {}) })));
}
def('a1_name:office_wide', c => {
  t1_lab(c.t); t1_boxStack(1010, 600, 3, 2); t1_boxStack(1046, 476, 2, 1);
  t1_typists(c.t, [['j93', 180], ['chris', 520], ['curtis', 860]], { papers: 1 });
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a1_name:screen_files', c => {
  X.fillStyle = '#e8e1d4'; X.fillRect(-100, -100, 1480, 920);
  rr(170, 40, 940, 600, 30); fs('#2b2f3a', 5); rr(210, 76, 860, 520, 10); fs('#1f3b66', 4);
  rr(210, 76, 860, 46, 10); fs('#c9d2dc', 3); txt(240, 100, 'FILES', 26, INK, 'left');
  const files = ['NV1_CHIP.DOC', 'NV2_PLAN.DOC', 'NV3_SPEC.DOC', 'NV4_IDEAS.TXT'], hi = c.since('NV') > 0, nv = c.since('next') > 0;
  files.forEach((f, i) => { const a = clamp((c.tc - i * 0.2) / 0.2); if (a <= 0) return; X.save(); X.globalAlpha = a; const y = 170 + i * 82; rr(260, y - 30, 56, 60, 4); fs('#f2c94c', 2.5);
    if (hi) { rr(332, y - 26, 62, 52, 6); fs(GREEN, 0); } txt(338, y, f, 44, '#fff', 'left'); X.restore(); });
  const cur = [lerp(900, 360, ease(clamp((c.tc - 0.5) / 0.5))), lerp(500, 175, ease(clamp((c.tc - 0.5) / 0.5)))]; poly([[cur[0], cur[1]], [cur[0], cur[1] + 36], [cur[0] + 10, cur[1] + 27], [cur[0] + 24, cur[1] + 30]]); fs('#fff', 2.5);
  tag(840, 560, 'NV = NEXT VERSION', c.since('next') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 330] });
function t1_nameBoard(cross, nv) { return (x, y, s) => t1_board(x, y, s, () => {
  const names = ['????? GRAPHICS', '??????']; names.forEach((n, i) => { txt(0, -80 + i * 70, n, 44, '#2b6cb0', 'center', 'Hand'); const u = clamp(cross[i]); if (u > 0) line(-150, -80 + i * 70, lerp(-150, 150, u), -86 + i * 70, 7, '#c0392b'); });
  if (nv > 0) { X.save(); X.beginPath(); X.rect(-200, 20, 400 * clamp(nv), 100); X.clip(); txt(0, 72, 'NV . . . ?', 64, GREEN, 'center', 'Hand'); X.restore(); } }); }
def('a1_name:name_board', c => {
  const cr = [1, clamp((c.tc - 0.2) / 0.4)], nv = clamp(c.since('letters') / 0.6);
  t1_lab(c.t, { board: t1_nameBoard(cr, nv) });
  const [bx, by, bs] = T1_BOARD, tip = nv > 0 && nv < 1 ? [bx - 140 * bs + 280 * bs * nv, by + 72 * bs] : cr[1] < 1 ? [bx + lerp(-150, 150, cr[1]) * bs, by - 10 * bs] : [bx - 60, by + 40];
  shadowAt(470, 600, 90); t1_P('j93', { x: 470, f: 1, t: c.t, look: 1, mouth: 'flat', R: tip, holdR: (hx, hy) => { rr(hx - 4, hy - 30, 8, 30, 3); fs(GREEN, 2); } });
  shadowAt(820, 600, 90); t1_P('curtis', { x: 820, f: -1, t: c.t, look: -1, pose: 'arms', mouth: 'flat' });
}, { push: [1.6, 1.66], focus: [640, 360] });
def('a1_name:latin_book', c => {
  X.fillStyle = '#c79a6b'; X.fillRect(-100, -100, 1480, 920); for (let i = 0; i < 12; i++) line(-100, 40 + i * 60, 1380, 30 + i * 60, 2, '#b8895a');
  const open = clamp((c.tc - 0.1) / 0.3), done = c.since('Invidia') > -0.1;
  if (open < 1) { rr(380, 170, 520, 400, 14); fs('#7a2e2e', 5); rr(400, 552, 480, 30, 6); fs('#f3ead6', 3); txt(640, 330, 'LATIN', 80, GOLD); txt(640, 410, 'DICTIONARY', 40, GOLD); }
  else {
    rr(150, 150, 980, 440, 14); fs('#7a2e2e', 5); rr(170, 160, 460, 410, 6); fs('#fbf5e6', 3); rr(650, 160, 460, 410, 6); fs('#fbf5e6', 3); line(640, 160, 640, 570, 5);
    for (let i = 0; i < 11; i++) { line(200, 200 + i * 34, 600 - (i % 3) * 40, 200 + i * 34, 4, '#b7ad98'); if (!(done && i >= 4 && i <= 6)) line(680, 200 + i * 34, 1080 - (i % 2) * 50, 200 + i * 34, 4, '#b7ad98'); }
    if (!done) { const p = (c.tc * 3.2) % 1; X.save(); X.translate(640, 160); X.scale(Math.cos(p * Math.PI), 1); rr(0, 0, 460, 410, 6); fs('#f3ead6', 3); X.restore(); }
    else { const g = clamp(c.since('Invidia') / 0.3); rr(680, 330, 400, 90, 8); fs(`rgba(255,216,74,${0.6 * g})`, 0); txt(700, 375, 'INVIDIA', 64, '#7a2e2e', 'left'); glow(880, 375, 220, 'rgba(255,216,74,A)', 0.3 * g); }
  }
  X.save(); X.translate(1050, 560); X.rotate(-0.5); rr(-24, 0, 48, 260, 24); fs('#34495e', 4); circ(0, 0, 36); fs(FIG.HEAD, 4); X.restore();
}, { push: [1.0, 1.06], focus: [760, 370] });
def('a1_name:name_envy', c => {
  const wipe = clamp((c.tc - 0.0) / 0.35), g = clamp(c.since('envy') / 0.15) * clamp((c.dur - 0.15 - c.tc) / 0.25);
  t1_lab(c.t, { board: (x, y, s) => t1_board(x, y, s, () => { X.save(); X.globalAlpha = 1 - wipe; txt(-118, 4, 'I', 92, GREEN); X.restore(); txt(-118 + 168 - 168 * (1 - wipe) * 0 + 6 * wipe, 4, 'NVIDIA', 92, GREEN); }) });
  const [bx, by, bs] = T1_BOARD; shadowAt(420, 600, 90);
  const J = { x: 430, f: 1, t: c.t, look: 1, mouth: 'smile', R: wipe < 1 ? [bx - 118 * bs, by + Math.sin(twos(c.t) * 30) * 12] : [bx - 150 * bs, by + 60], holdR: (hx, hy) => { rr(hx - 16, hy - 12, 32, 22, 4); fs('#444', 2); } };
  t1_P('j93', J);
  const C = { x: 900, f: -1, t: c.t, look: -1, mouth: 'smile' }, U = { x: 1040, f: -1, t: c.t, look: -1, mouth: 'smile' };
  shadowAt(900, 600, 90); shadowAt(1040, 600, 90); t1_P('chris', C); t1_P('curtis', U);
  t1_greenEyes(t1_hp('chris', C), g); t1_greenEyes(t1_hp('curtis', U), g); t1_greenEyes(t1_hp('j93', J), g);
}, { push: [1.3, 1.34], focus: [680, 400] });

// ================= a1_nv1 =================
def('a1_nv1:lab_wide', c => {
  t1_lab(c.t); t1_typists(c.t, [['chris', 190, { look: 0.6, eyes: 'dot' }]]);
  const lift = ease(clamp((c.tc - 0.3) / 0.7)), H = [lerp(660, 712, lift), lerp(470, 396, lift)];
  const cu = (only) => t1_P('curtis', { x: 620, y: 590, f: 0, t: c.t, look: 0.5, eyes: lift > 0.5 ? 'wide' : 'down', mouth: lift > 0.5 ? 'o' : 'smile', L: [585, 482], R: H, only });
  cu(); deskTable(500, 780, 482, '#c79a6b'); rr(560, 432, 110, 50, 3); fs('#c8a165', 3); poly([[560, 432], [536, 412], [590, 412], [598, 432]]); fs('#d9b77a', 3);
  if (lift < 0.5) card(H[0] - 4, H[1] + 10, 0.8, 0.2); cu('arms'); if (lift >= 0.5) { card(H[0] + 10, H[1] - 4, 0.8, -0.3); glow(H[0] + 10, H[1], 80, 'rgba(255,255,255,A)', 0.4 * lift); }
  shadowAt(960, 600, 90); t1_P('j93', { x: 960, f: -1, t: c.t, look: -1, mouth: 'smile', pose: lift > 0.8 ? 'clap' : 'stand' });
  tag(300, 110, '1995', c.since('1995') / 0.35, 40);
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a1_nv1:nv1_card', c => {
  X.fillStyle = '#2b2f3a'; X.fillRect(-100, -100, 1480, 920); rr(80, 120, 1120, 520, 30); fs('#7a1f2b', 0); for (let i = 0; i < 9; i++) line(80, 150 + i * 56, 1200, 160 + i * 56, 2, '#6a1a25');
  const sl = ease(clamp((c.since('first') + 0.2) / 0.9)); t1_gcard(lerp(560, 560, sl), lerp(-260, 360, sl), 1.25, 'NV1', -0.06);
  if (c.since('NV1') > 0) { const g = clamp(c.since('NV1') / 0.6); X.save(); X.beginPath(); X.rect(300, 200, 560, 330); X.clip(); const gx = lerp(250, 950, g); X.globalAlpha = 0.35 * (1 - g * 0.5); X.fillStyle = '#fff'; poly([[gx, 200], [gx + 60, 200], [gx - 40, 540], [gx - 100, 540]]); X.fill(); X.restore(); }
  const r = ease(clamp((c.since('bet') + 0.7) / 0.7)), dx = lerp(1250, 1000, r), dy = 470 - Math.abs(Math.sin(r * Math.PI * 2)) * 70 * (1 - r), face = r < 1 ? Math.floor(c.t * 12) % 6 : 5;
  X.save(); X.translate(dx, dy); X.rotate((1 - r) * 8); rr(-55, -55, 110, 110, 18); fs('#fbf7ee', 5);
  const pip = [[[0, 0]], [[-25, -25], [25, 25]], [[-25, -25], [0, 0], [25, 25]], [[-25, -25], [25, -25], [-25, 25], [25, 25]], [[-25, -25], [25, -25], [0, 0], [-25, 25], [25, 25]], [[-25, -25], [25, -25], [-25, 0], [25, 0], [-25, 25], [25, 25]]][face];
  for (const [px, py] of pip) { circ(px, py, 9); fs(INK, 0); } X.restore();
  tag(560, 140, 'NV1', c.since('NV1') / 0.35, 36);
}, { push: [1.0, 1.06], focus: [700, 380] });
function t1_triWorld(x, y, w, h, t, build) {
  X.fillStyle = '#0d1626'; X.fillRect(x, y, w, h); const n = Math.floor(build * 18);
  for (let i = 0; i < n; i++) { const c = i % 6, r = Math.floor(i / 6), cw = w / 6, x0 = x + c * cw, yb = y + h - r * 40, up = (i + r) % 2;
    if (up) poly([[x0, yb], [x0 + cw, yb], [x0 + cw / 2, yb - 60 - r * 10]]); else poly([[x0, yb - 50], [x0 + cw, yb - 50], [x0 + cw / 2, yb]]);
    X.fillStyle = ['#2f80ed', '#27ae60', '#9b51e0', '#56ccf2'][(i + r) % 4]; X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.6)'; X.stroke(); } }
def('a1_nv1:tri_screens', c => {
  wallRoom('#e8e1d4', '#9c8a73'); deskTable(40, 1240, 520, '#c79a6b');
  const flash = c.since('triangles') > 0 ? 0.5 + 0.5 * Math.sin(c.t * 14) : 0;
  [[90, 'RIVAL A'], [480, 'RIVAL B'], [870, 'RIVAL C']].forEach(([x, lab], i) => { monitor(x, 150, 320, 240, '#0d1626', (sx, sy, w, h) => t1_triWorld(sx, sy, w, h, c.t, clamp((c.tc - i * 0.25) / 2.6)));
    rr(x + 100, 470, 120, 30, 4); fs('#2b2f3a', 2); txt(x + 160, 485, lab, 18, '#fff'); if (flash) glow(x + 160, 270, 200, 'rgba(120,200,255,A)', 0.25 * flash); });
  tag(640, 92, 'EVERYONE ELSE: TRIANGLES', c.since('triangles') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 320] });
function t1_teapot(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s * (0.92 + 0.08 * Math.cos(t * 1.2)), s);
  const g = X.createRadialGradient(-30, -30, 10, 0, 0, 120); g.addColorStop(0, '#ffd9a0'); g.addColorStop(1, '#d35400');
  X.beginPath(); X.moveTo(110, -10); X.quadraticCurveTo(180, -40, 190, -90); X.quadraticCurveTo(170, -30, 120, 30); X.closePath(); X.fillStyle = '#e67e22'; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  X.beginPath(); X.moveTo(-110, -30); X.bezierCurveTo(-190, -50, -190, 60, -100, 40); X.lineWidth = 16; X.strokeStyle = '#d35400'; X.stroke();
  ell(0, 0, 120, 90); X.fillStyle = g; X.fill(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); ell(0, -86, 60, 16); fs('#e67e22', 3); circ(0, -108, 14); fs('#e67e22', 3);
  for (let k = -2; k <= 2; k++) { X.beginPath(); X.ellipse(0, 0, 120 * Math.abs(Math.cos(k * 0.5 + t * 0.6)), 90, 0, 0, Math.PI * 2); X.lineWidth = 1.5; X.strokeStyle = 'rgba(255,255,255,.35)'; X.stroke(); } X.restore(); }
def('a1_nv1:teapot', c => {
  wallRoom('#e8e1d4', '#9c8a73');
  monitor(110, 90, 620, 440, '#0d1626', (sx, sy, w, h) => { X.fillStyle = '#122340'; X.fillRect(sx, sy, w, h); t1_teapot(sx + w / 2, sy + h / 2 + 20, 1.3, c.t); });
  if (c.since('curved') > 0) tag(420, 120, 'CURVED SURFACES', c.since('curved') / 0.35, 30);
  const lean = ease(clamp((c.since('NV1', c.start) + 0.2) / 0.8));
  t1_P('j93', { x: 1000, y: 820, s: 1.75, f: -1, t: c.t, pose: 'bow', k: 0.35 * lean, look: -1, eyes: 'dot', mouth: 'smile', R: [860, 520], L: [900, 560] });
  const h = t1_hp('j93', { x: 1000, y: 820, s: 1.75, f: -1, pose: 'bow', k: 0.35 * lean, look: -1 }); if (lean > 0.6) t1_brows(h, 8, 0);
  t1_back('curtis', { x: 300, y: 960, s: 1.6, t: c.t });
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_nv1:ms_letter', c => {
  X.fillStyle = '#c79a6b'; X.fillRect(-100, -100, 1480, 920); for (let i = 0; i < 12; i++) line(-100, 40 + i * 60, 1380, 30 + i * 60, 2, '#b8895a');
  rr(60, 520, 380, 150, 10); fs('#e9e4d8', 4); for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) { rr(80 + k * 50, 535 + r * 42, 40, 32, 4); fs('#fff', 2); }
  circ(1110, 560, 62); fs('#f4f1ea', 4); circ(1110, 560, 46); fs('#5a3a22', 3);
  const u = easeOutBack(clamp((c.tc - 0.1) / 0.5)); X.save(); X.translate(lerp(640, 640, u), lerp(-400, 330, u)); X.rotate(lerp(-0.4, -0.03, u));
  rr(-300, -230, 600, 460, 6); fs('#fbf7ee', 4); txt(0, -180, 'MICROSOFT', 40, '#2b6cb0'); line(-250, -150, 250, -150, 3, '#9aa3ad');
  const r1 = clamp(c.since('one') / 0.3), r2 = clamp(c.since('every', c.start) / 0.3), r3 = clamp(c.since('Windows') / 0.3);
  X.save(); X.globalAlpha = r1; txt(0, -80, 'ONE STANDARD', 64, INK); X.restore(); X.save(); X.globalAlpha = r2; txt(0, 10, 'FOR EVERY', 64, INK); X.restore(); X.save(); X.globalAlpha = r3; txt(0, 100, 'WINDOWS GAME', 64, INK); X.restore();
  for (let i = 0; i < 2; i++) line(-200, 165 + i * 20, 200 - i * 80, 165 + i * 20, 3, '#9aa3ad'); X.restore();
}, { push: [1.0, 1.04], focus: [640, 340] });
def('a1_nv1:dx_sign', c => {
  wallRoom('#e8e1d4', '#9c8a73'); const rows = 5, n = rows * (rows + 1) / 2; let i = 0;
  for (let r = 0; r < rows; r++) for (let k = 0; k <= r; k++) { const idx = n - 1 - i++, land = clamp((c.tc - idx * 0.04) / 0.18), y = 600 - (rows - 1 - r) * 80, x = 640 + (k - r / 2) * 96, yy = lerp(y - 500, y, ease(land));
    if (land <= 0) continue; poly([[x - 48, yy], [x + 48, yy], [x, yy - 80]]); fs(['#2f80ed', '#56ccf2', '#27ae60', '#9b51e0'][(r + k) % 4], 3); }
  const s = easeOutBack(clamp(c.since('DirectX') / 0.4)); if (s > 0) { X.save(); X.translate(640, 150); X.scale(s, s); line(0, 40, 0, 80, 8); rr(-200, -50, 400, 100, 14); fs('#1b1c26', 5); txt(0, 4, 'DIRECTX', 72, GREEN); X.restore(); }
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a1_nv1:j_uneasy', c => {
  wallRoom('#e8e1d4', '#9c8a73'); monitor(840, 180, 360, 260, '#0d1626', (sx, sy, w, h) => t1_triWorld(sx, sy, w, h, c.t, 1));
  const d = c.since('triangles', c.start) > 0, o = { x: 520, y: 860, s: 2.2, f: 0, t: c.t, look: 0.4, eyes: d ? 'wide' : 'dot', mouth: d ? 'flat' : 'smile' };
  t1_P('j93', o); const h = t1_hp('j93', o); if (d) { t1_brows(h, 4, 1); t1_sweat(h.x - 90, h.y - 40, 1.6, c.since('triangles', c.start) * 0.8); }
}, { push: [1.0, 1.06], focus: [560, 300] });

// ================= a1_flop =================
const t1_nvSlot = (r, i) => r === 1 && i >= 2 && i <= 5 ? 'nv1' : ['a', 'b', 'c', 'd'][(r * 3 + i) % 4];
def('a1_flop:nv1_talk', c => {
  t1_shop(c.t, { slot: t1_nvSlot });
  const g = c.since('brilliant') > 0 ? clamp(c.since('brilliant') / 0.3) * clamp(1 - (c.since('brilliant') - 0.5) / 0.4) : 0; if (g > 0) glow(500, 340, 120, 'rgba(255,255,255,A)', 0.7 * g);
  const b = clamp(c.since('speaks') / 0.3); if (b > 0) { X.save(); X.translate(568, 236); X.scale(b, b); ell(0, 0, 150, 64); fs('#fff', 4); poly([[-30, 50], [-60, 110], [10, 58]]); fs('#fff', 0); line(-28, 58, -58, 108, 4); line(-58, 108, 8, 62, 4);
    X.beginPath(); for (let k = 0; k <= 60; k++) { const xx = -110 + k * 3.7, yy = Math.sin(k * 0.5 + c.t * 6) * 14 + Math.cos(k * 0.23) * 8; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 5; X.strokeStyle = '#d35400'; X.stroke(); X.restore(); }
  if (c.since('language') > 0) { txt(840, 260, '. . .', 40, '#8a8f97'); txt(300, 390, '. . .', 40, '#8a8f97'); }
}, { push: [1.6, 1.66], focus: [580, 320] });
def('a1_flop:shop_shelf', c => {
  t1_shop(c.t, { slot: t1_nvSlot }); for (let k = 0; k < 3; k++) { const x = 412 + k * 134 + (k > 1 ? 134 : 0); line(x, 320, x + 30, 300, 2, '#cfc7b8'); }
  const x = lerp(1350, -80, clamp(c.tc / 2.1)); shadowAt(x, 640, 90); t1_P('gamer', { x, y: 640, s: 1.1, f: -1, walk: true, t: c.t, look: -1, mouth: 'smile' });
}, { push: [1.0, 1.03], focus: [640, 360] });
def('a1_flop:boxes_stack', c => {
  t1_lab(c.t);
  for (let col = 0; col < 7; col++) { const h = 7 + (col % 2); for (let r = 0; r < h; r++) { const x = 260 + col * 112, y = 600 - r * 78; if (col === 3 && r === h - 1) continue; rr(x, y - 76, 108, 74, 3); fs('#d35400', 3); txt(x + 54, y - 39, 'NV1', 26, '#fff'); } }
  const f = clamp(c.since('sell') / 0.6); X.save(); X.translate(600 + f * 60, lerp(600 - 7 * 78 + 38, 560, f * f)); X.rotate(f * 2.2); rr(-54, -38, 108, 74, 3); fs('#d35400', 3); txt(0, 0, 'NV1', 26, '#fff'); X.restore();
  const sl = clamp(c.since('doesn') / 0.4); shadowAt(170, 600, 90); t1_P('j93', { x: 170, f: 1, t: c.t, look: 0.5, pose: sl > 0.5 ? 'slump' : 'stand', mouth: 'flat', eyes: sl > 0.5 ? 'down' : 'wide' });
}, { push: [1.0, 1.03], focus: [640, 360] });

// ================= a1_sega1 =================
def('a1_sega1:contract', c => {
  X.fillStyle = '#e8e1d4'; X.fillRect(-100, -100, 1480, 920);
  const pin = ease(clamp(c.tc / 0.35)); t1_contract(640, 360, 2.3, c.t, pin);
  if (c.tc < 0.6) { X.save(); X.translate(640 + 40, 360 - 230 - (1 - pin) * 70); X.rotate(0.4); rr(-30, 0, 60, 260, 30); fs('#34495e', 4); circ(0, 0, 40); fs(FIG.HEAD, 4); X.restore(); }
  tag(990, 520, 'STILL PAYING', c.since('paying') / 0.35, 34);
}, { push: [1.0, 1.05], focus: [640, 340] });
def('a1_sega1:console', c => {
  X.fillStyle = '#1d2333'; X.fillRect(-100, -100, 1480, 920); glow(640, 360, 420, 'rgba(90,140,255,A)', 0.25);
  const u = easeOutBack(clamp(c.tc / 0.45)), y = lerp(-300, 380, clamp(c.tc / 0.35)) + (c.tc > 0.35 ? (1 - u) * 0 : 0);
  X.save(); X.translate(640, y); X.scale(1, c.tc > 0.35 && c.tc < 0.5 ? 0.92 : 1); rr(-260, -200, 520, 400, 16); fs('#1f4fa0', 5); rr(-240, -180, 480, 90, 10); fs('#163a78', 3);
  txt(0, -135, 'SEGA', 54, '#fff'); const p = 1 + 0.08 * Math.sin(c.t * 8); X.save(); X.translate(0, 30); X.scale(p, p); txt(0, 0, '?', 170, GOLD); X.restore(); rr(-200, 130, 400, 50, 8); fs('#fff', 3); txt(0, 156, 'NEXT MACHINE', 38, INK); X.restore();
}, { push: [1.0, 1.05], focus: [640, 360] });
def('a1_sega1:lab_cheer', c => {
  t1_lab(c.t, { contract: 1 }); const go = c.since('hired') > 0; glow(360, 300, 140, 'rgba(255,216,74,A)', go ? 0.35 + 0.15 * Math.sin(c.t * 8) : 0);
  t1_desk(T1_DESKS[1][0], T1_DESKS[1][1], { t: c.t });
  const crew = [['staff', 230, 1], ['chris', 470, 1], ['j93', 640, 0], ['curtis', 810, -1], ['staff2', 990, -1]];
  crew.forEach(([k, x, f], i) => { const on = c.since('hired') > i * 0.12; shadowAt(x, 600, 90); t1_P(k, { x, f, t: c.t + i, look: f ? -f * 0.6 : 0, pose: on ? 'cheer' : 'stand', mouth: on ? 'o' : 'smile', eyes: on ? 'wide' : 'dot' }); });
}, { push: [1.0, 1.04], focus: [640, 380] });
function t1_curveBoard(problem, sign) { return (x, y, s) => t1_board(x, y, s, () => {
  for (let k = 0; k < 5; k++) { X.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, xx = -150 + u * 300, yy = -60 + k * 30 + Math.sin(u * Math.PI) * -50 + k * u * 10; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.lineWidth = 3; X.strokeStyle = '#2b6cb0'; X.stroke(); }
  for (let i = 0; i < 5; i++) { X.beginPath(); for (let k = 0; k <= 4; k++) { const u = i / 4, xx = -150 + u * 300, yy = -60 + k * 30 + Math.sin(u * Math.PI) * -50 + k * u * 10; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); }
  txt(0, 100, 'SEGA CHIP', 30, INK);
  if (problem > 0) { X.save(); X.beginPath(); X.ellipse(20, -30, 120, 70, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(problem)); X.lineWidth = 7; X.strokeStyle = '#c0392b'; X.stroke(); X.restore(); }
  if (sign > 0) { X.save(); X.translate(0, -10); X.scale(lerp(1.6, 1, ease(sign)), lerp(1.6, 1, ease(sign))); X.rotate(Math.PI / 4); rr(-90, -90, 180, 180, 14); fs(GOLD, 6); X.rotate(-Math.PI / 4); txt(0, -18, 'DEAD', 52, INK); txt(0, 34, 'END', 52, INK); X.restore(); circ(0, -140, 9); fs('#c0392b', 2); } }); }
def('a1_sega1:diagram', c => {
  t1_lab(c.t, { contract: 1, board: t1_curveBoard(clamp(c.since('problem') / 0.6), 0) });
  const q = twos(c.t); [['curtis', 520], ['chris', 640], ['staff', 760]].forEach(([k, x], i) => t1_back(k, { x, y: 760, s: 1.35, t: c.t + i, drop: i === 1 ? Math.abs(Math.sin(q * 3)) * 3 : 0 }));
}, { push: [1.55, 1.6], focus: [640, 380] });
def('a1_sega1:dead_end', c => {
  const sg = clamp(c.since('dead') / 0.25), turn = c.since('NV1') > -0.6;
  t1_lab(c.t, { contract: 1, board: t1_curveBoard(1, sg) });
  if (!turn) [['curtis', 530], ['chris', 650]].forEach(([k, x], i) => t1_back(k, { x, y: 700, s: 1.2, t: c.t + i }));
  else [['curtis', 530], ['chris', 650]].forEach(([k, x], i) => { shadowAt(x, 700, 100); t1_P(k, { x, y: 700, s: 1.2, f: 1, t: c.t + i, look: 1, mouth: 'flat', eyes: 'dot' }); });
  const J = { x: 860, y: 700, s: 1.2, f: -1, t: c.t, look: -0.6, mouth: 'flat', eyes: turn ? 'wide' : 'dot' }; shadowAt(860, 700, 100); t1_P('j93', J); if (turn) t1_sweat(t1_hp('j93', J).x + 60, t1_hp('j93', J).y - 30, 1.2, c.t);
}, { push: [1.5, 1.55], focus: [660, 380] });

// ================= a1_sega2 =================
def('a1_sega2:sega_tower', c => {
  sky('#f4c27a', '#fbe3c4'); circ(1000, 470, 90); X.fillStyle = 'rgba(255,240,200,.8)'; X.fill();
  for (let i = 0; i < 14; i++) { const x = i * 100 - 20, h = 140 + rnd(i * 7) * 220; rr(x, 600 - h, 92, h + 10, 2); fs(i % 2 ? '#8d8aa3' : '#a29fb6', 2.5); for (let r = 0; r < h / 40 - 1; r++) for (let k = 0; k < 3; k++) { X.fillStyle = 'rgba(255,240,190,.5)'; X.fillRect(x + 12 + k * 26, 600 - h + 16 + r * 40, 14, 18); } }
  rr(500, 70, 280, 540, 4); fs('#3d4a5c', 4); for (let r = 0; r < 12; r++) for (let k = 0; k < 5; k++) { rr(518 + k * 52, 96 + r * 40, 40, 26, 2); fs(Math.sin(r * 3 + k + Math.floor(c.t * 2)) > 0.6 ? '#ffe39a' : '#9fb6d0', 1.5); }
  rr(560, 40, 160, 40, 4); fs('#1f4fa0', 3); txt(640, 61, 'SEGA', 28, '#fff'); line(640, 40, 640, 0, 4);
  X.fillStyle = '#5f6166'; X.fillRect(-100, 600, 1480, 200); line(-100, 600, 1380, 600, 3);
  const x = lerp(260, 470, clamp(c.tc / 2.6)); t1_P('j93', { x, y: 640, s: 0.42, f: 1, walk: true, t: c.t, look: 1 });
  tag(260, 160, 'TOKYO', c.since('goes') / 0.35, 44);
}, { push: [1.0, 1.06], focus: [640, 330] });
def('a1_sega2:sega_wide', c => {
  t1_sega(c.t); t1_iri(c.t);
  const u = clamp(c.tc / 1.8), x = lerp(-40, 380, u); shadowAt(x, 600, 90); t1_P('j93', { x, f: 1, walk: u < 1, t: c.t, look: 1, mouth: 'flat' });
  tag(940, 250, 'SHOICHIRO IRIMAJIRI', c.tc / 0.35, 24);
  tag(940, 290, "SEGA'S PRESIDENT", (c.tc - 0.4) / 0.35, 20);
}, { push: [1.0, 1.03], focus: [640, 380] });
def('a1_sega2:bow', c => {
  t1_sega(c.t); t1_iri(c.t);
  const k = ease(clamp((c.tc - 0.1) / 0.5)); shadowAt(450, 600, 100); t1_P('j93', { x: 450, f: 1, t: c.t, pose: 'bow', k: k * 1.1, look: 1, eyes: k > 0.5 ? 'shut' : 'dot', mouth: 'flat' });
}, { push: [1.35, 1.4], focus: [600, 420] });
def('a1_sega2:iri_cu', c => {
  t1_sega(c.t); const o = { x: 940, y: 560, f: 0, rise: 0, look: -0.5 }; const up = ease(clamp(c.since('wrong') / 0.25)); t1_iri(c.t, { eyes: up > 0.5 ? 'wide' : 'dot', mouth: up > 0.5 ? 'o' : 'flat' });
  t1_brows(t1_hp('iri', o), -4 + up * 8, -0.4 * up);
}, { push: [2.3, 2.38], focus: [940, 370] });
def('a1_sega2:sega_ots', c => {
  wallRoom('#cfd6de', '#7e8ea0'); rr(240, 150, 140, 450, 3); fs('#8a96a6', 3); circ(360, 380, 7); fs('#c9a24a', 2); t1_plant(1100, 600, 1.4, c.t);
  for (let i = 0; i < 3; i++) { rr(520 + i * 180, 140, 140, 100, 3); fs('#e9e4d8', 3); ell(590 + i * 180, 200, 40, 20); fs(['#9fb79a', '#c9a27a', '#8fa8c0'][i], 0); }
  const k = 1 - ease(clamp((c.tc - 0.1) / 0.5)); shadowAt(760, 600, 90); t1_P('j93', { x: 760, f: 0, t: c.t, pose: 'bow', k: k * 0.8, look: 0, eyes: k > 0.5 ? 'shut' : 'dot', mouth: 'flat' });
  X.fillStyle = '#7b5e47'; X.fillRect(-100, 560, 1480, 200); line(-100, 560, 1380, 560, 4); X.fillStyle = '#6a503c'; X.fillRect(-100, 580, 1480, 200);
  t1_back('iri', { x: 300, y: 1000, s: 2.1, rise: 0, t: c.t });
}, { push: [1.0, 1.03], focus: [640, 380] });
def('a1_sega2:j_hand', c => {
  t1_sega(c.t); const o = { x: 520, y: 900, s: 2.1, f: 0, t: c.t, look: 0.3, eyes: 'dot', mouth: 'flat' };
  const u = ease(clamp(c.since('paid') / 0.3 + 0.5)), H = [lerp(700, 790, u), lerp(620, 520, u)];
  t1_P('j93', { ...o, R: H }); t1_brows(t1_hp('j93', o), 4, 1);
  X.save(); X.translate(H[0], H[1]); X.rotate(-0.2); ell(0, 0, 54, 42); fs(FIG.HEAD, 4); for (let i = 0; i < 4; i++) { rr(-44 + i * 26, -86, 20, 56, 10); fs(FIG.HEAD, 3.5); } rr(40, -30, 50, 20, 10); fs(FIG.HEAD, 3.5); ell(0, 6, 40, 26); fs(FIG.HEAD, 0); X.restore();
  const h = t1_hp('j93', o); t1_sweat(h.x - 100, h.y - 50, 2, c.t * 0.9);
}, { push: [1.0, 1.04], focus: [620, 340] });
def('a1_sega2:sinking', c => {
  sky('#cfe8f5', '#eaf5fb'); const wy = 400, sink = clamp(c.since('NVIDIA', c.start) / 1.2), y = lerp(370, 600, ease(sink));
  X.save(); X.translate(640, y); X.rotate(Math.sin(c.t * 3) * 0.12 + sink * 0.4); rr(-130, -40, 260, 80, 10); fs('#2b2f3a', 4); txt(0, 2, 'NVIDIA', 52, GREEN); X.restore();
  X.save(); X.globalAlpha = 0.82; X.beginPath(); X.moveTo(-100, wy); for (let x = -100; x <= 1380; x += 20) X.lineTo(x, wy + Math.sin(x * 0.02 + c.t * 3) * 10); X.lineTo(1380, 820); X.lineTo(-100, 820); X.closePath(); X.fillStyle = '#2e86ab'; X.fill(); X.restore();
  line(-100, wy, 1380, wy, 3, '#1f5f7a');
  for (let i = 0; i < 6; i++) { const p = (c.t * 0.8 + i / 6) % 1; if (sink > 0.2) { circ(620 + Math.sin(i * 2 + c.t * 4) * 40, lerp(y - 40, wy, p), 6 + p * 6); fs('rgba(255,255,255,.6)', 2); } }
  if (c.since('under') > 0) tag(640, 250, 'GOING UNDER', c.since('under') / 0.35, 36, '#c0392b');
}, { push: [1.0, 1.05], focus: [640, 380] });

// ================= a1_sega3 =================
def('a1_sega3:sega_wide', c => {
  t1_sega(c.t, { secs: 10 * 3600 + 7 * 60 + c.tc }); t1_iri(c.t, { eyes: 'dot', mouth: 'flat' });
  shadowAt(560, 600, 90); const J = { x: 560, f: 1, t: c.t, look: 1, mouth: 'flat' }; t1_P('j93', J); const h = t1_hp('j93', J); t1_sweat(h.x - 40, h.y - 40, 1, c.tc * 0.3);
  const k = c.tc % 1; if (k < 0.4) { X.save(); X.globalAlpha = 1 - k / 0.4; txt(1215, 315, 'TICK', 22, '#5a6475'); X.restore(); }
}, { push: [1.0, 1.02], focus: [760, 380] });
def('a1_sega3:iri_nod', c => {
  t1_sega(c.t); const n = Math.sin(clamp(c.tc / 0.7) * Math.PI * 2) * 12, d = Math.max(0, n);
  X.save(); X.translate(0, d); t1_iri(c.t, { eyes: n > 4 ? 'down' : 'dot', mouth: 'smile' }); X.restore();
}, { push: [2.3, 2.34], focus: [940, 380] });
def('a1_sega3:cheque', c => {
  X.fillStyle = '#7b5e47'; X.fillRect(-100, -100, 1480, 920); for (let i = 0; i < 12; i++) line(-100, 30 + i * 62, 1380, 40 + i * 62, 2, '#6a503c');
  rr(1000, 470, 180, 220, 6); fs('#2b2f3a', 3); const u = ease(clamp((c.tc - 0.05) / 0.9)), y = lerp(-180, 360, u);
  X.save(); X.translate(620, y); X.rotate(lerp(0.2, -0.04, u)); rr(-320, -130, 640, 260, 8); fs('#eef5e6', 4); rr(-320, -130, 640, 44, 8); fs('#1f4fa0', 0);
  txt(-300, -108, 'SEGA', 26, '#fff', 'left'); txt(-290, -40, 'PAY TO:', 26, '#5a6475', 'left'); txt(-170, -40, 'NVIDIA', 38, INK, 'left');
  rr(40, 0, 260, 64, 6); fs('#fff', 3); txt(170, 34, '$5,000,000', 46, '#1f6b45'); X.beginPath(); X.moveTo(-280, 80); X.bezierCurveTo(-240, 50, -220, 100, -180, 70); X.lineWidth = 3; X.strokeStyle = '#2b6cb0'; X.stroke(); X.restore();
  const back = ease(clamp((c.tc - 1.0) / 0.5)); X.save(); X.translate(620 + 200, y - 120 - back * 500); rr(-60, -600, 120, 560, 40); fs('#2b2d42', 4); circ(0, -30, 46); fs(FIG.HEAD, 4); X.restore();
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_sega3:hourglass', c => {
  X.fillStyle = '#1d2333'; X.fillRect(-100, -100, 1480, 920); glow(640, 360, 380, 'rgba(255,216,74,A)', 0.18);
  const flip = ease(clamp((c.tc - 0.05) / 0.5)), run = clamp((c.tc - 0.55) / 8);
  X.save(); X.translate(640, 350); X.rotate(Math.PI * (1 - flip));
  rr(-150, -230, 300, 30, 8); fs('#8a5a33', 4); rr(-150, 200, 300, 30, 8); fs('#8a5a33', 4); for (const k of [-1, 1]) line(k * 130, -200, k * 130, 200, 10, '#8a5a33');
  X.beginPath(); X.moveTo(-110, -200); X.lineTo(110, -200); X.quadraticCurveTo(110, -60, 12, 0); X.quadraticCurveTo(110, 60, 110, 200); X.lineTo(-110, 200); X.quadraticCurveTo(-110, 60, -12, 0); X.quadraticCurveTo(-110, -60, -110, -200); X.closePath(); fs('rgba(200,230,255,.25)', 4);
  const top = flip < 1 ? 0.95 : 0.95 - run, bot = flip < 1 ? 0 : run;
  if (flip >= 1) { X.save(); X.beginPath(); X.rect(-120, -200 + (1 - top) * 190, 240, 190 * top); X.clip(); X.beginPath(); X.moveTo(-110, -200); X.lineTo(110, -200); X.quadraticCurveTo(110, -60, 12, 0); X.lineTo(-12, 0); X.quadraticCurveTo(-110, -60, -110, -200); X.fillStyle = '#f2c94c'; X.fill(); X.restore(); line(0, 0, 0, 190, 4, '#f2c94c'); poly([[-90 * (0.3 + bot * 3), 200], [90 * (0.3 + bot * 3), 200], [0, 200 - 30 - bot * 200]]); X.fillStyle = '#f2c94c'; X.fill(); }
  else { X.beginPath(); X.moveTo(-110, 200); X.lineTo(110, 200); X.quadraticCurveTo(110, 60, 12, 0); X.lineTo(-12, 0); X.quadraticCurveTo(-110, 60, -110, 200); X.fillStyle = '#f2c94c'; X.fill(); }
  X.restore();
  tag(640, 620 - 40, '6 MONTHS', c.since('six') / 0.35, 40);
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a1_sega3:cheque_fly', c => {
  t1_sega(c.t); t1_iri(c.t, { mouth: 'smile' });
  const hit = c.w('counter') - c.start - 0.1, tt = c.tc, P0 = [530, 330], P1 = [1050, 128], P2 = [860, 560];
  let p, rot; if (tt < hit) { const u = ease(clamp(tt / hit)); p = [lerp(P0[0], P1[0], u) + Math.sin(tt * 9) * 20 * (1 - u), lerp(P0[1], P1[1], u)]; rot = Math.sin(tt * 7) * 0.4; }
  else { const u = clamp((tt - hit) / 1.2); p = [lerp(P1[0], P2[0], u), P1[1] + (P2[1] - P1[1]) * u * u + Math.sin(u * 12) * 10]; rot = u * 9; }
  const J = { x: 450, f: 1, t: c.t, look: 1, eyes: tt > hit ? 'wide' : 'dot', mouth: 'o', R: tt < 0.25 ? P0 : [530, 300] };
  shadowAt(450, 600, 90); t1_P('j93', J);
  X.save(); X.translate(p[0], p[1]); X.rotate(rot); rr(-80, -32, 160, 64, 6); fs('#eef5e6', 3); txt(0, 2, '$5,000,000', 26, '#1f6b45'); X.restore();
  if (tt > hit && tt < hit + 0.4) { const k = (tt - hit) / 0.4; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; line(P1[0] + Math.cos(a) * (30 + 40 * k), P1[1] + Math.sin(a) * (30 + 40 * k), P1[0] + Math.cos(a) * (50 + 50 * k), P1[1] + Math.sin(a) * (50 + 50 * k), 5, GOLD); } }
}, { push: [1.0, 1.0] });

// ================= a1_thirty =================
def('a1_thirty:lab_desks', c => {
  t1_lab(c.t, { year: '1996' });
  for (const x of [180, 520]) { t1_chair(x + 84, 600, 1); t1_desk(x - 150, x + 160, { t: c.t, monX: x - 140, scr: (sx, sy, w, h) => { X.fillStyle = '#1a1d24'; X.fillRect(sx, sy, w, h); } }); }
  [['staff', 760, 0], ['staff2', 900, 0.3]].forEach(([k, x0, d]) => { const x = x0 + Math.max(0, c.tc - d) * 150; shadowAt(x, 600, 80); t1_carry(k, { x, f: 1, walk: true, t: c.t, look: 1, eyes: 'down', mouth: 'flat' }); });
}, { push: [1.0, 1.03], focus: [640, 400] });
def('a1_thirty:empty_desks', c => {
  t1_lab(c.t, { year: '1996' }); const off = (i) => c.since('half') > i * 0.25;
  const D = [[150, 'chris'], [420, null], [690, 'curtis'], [960, null]];
  const ppl = D.filter(d => d[1]).map(([x, k], i) => [k, { x: x + 84, y: 560, f: 0, t: c.t, look: -0.4, eyes: 'down', mouth: 'flat', elbow: 0.4, L: [x + 54, 468], R: [x + 114, 468] }]);
  const chairRoll = lerp(60, 0, ease(clamp(c.tc / 1.6)));
  t1_chair(1044 + chairRoll, 600, 1); t1_chair(504, 600, 1);
  seated(ppl, () => D.forEach(([x, k], i) => t1_desk(x - 120, x + 130, { t: c.t, monX: x - 112, plant: x === 420, droop: clamp(c.tc / 3), scr: k ? undefined : (sx, sy, w, h) => { X.fillStyle = off(i) ? '#1a1d24' : '#0d1626'; X.fillRect(sx, sy, w, h); } })));
  tag(330, 120, 'HALF THE STAFF: GONE', c.since('go') / 0.35, 30);
}, { push: [1.22, 1.26], focus: [560, 420] });
def('a1_thirty:calendar', c => {
  X.fillStyle = '#e8e1d4'; X.fillRect(-100, -100, 1480, 920);
  const n = Math.min(30, Math.floor(c.tc * 16)), i = n, cx = 640 + (-88 + (i % 6) * 35) * 2.1, cy = 340 + (-44 + Math.floor(i / 6) * 34) * 2.1;
  t1_calendar30(640, 340, 2.1, n, 'PAYROLL');
  const q = twos(c.t), j = Math.sin(q * 40) * 8; X.save(); X.translate(cx + 20 + j, cy + 10); X.rotate(0.6); rr(-8, 0, 16, 120, 4); fs('#c0392b', 3); poly([[-8, 0], [8, 0], [0, -18]]); fs('#f2c94c', 2); rr(-40, 100, 80, 300, 30); fs('#34495e', 4); circ(0, 100, 38); fs(FIG.HEAD, 4); X.restore();
  tag(1020, 380, '1 MONTH LEFT', c.since('month') / 0.35, 32, '#c0392b');
}, { push: [1.0, 1.05], focus: [640, 340] });
def('a1_thirty:board_30', c => {
  const w = clamp((c.tc - 0.3) / 1.4), back = ease(clamp((c.tc - 1.8) / 0.5));
  let tip = [0, 0]; t1_lab(c.t, { year: '1996', board: (x, y, s) => { tip = t1_board30(x, y, s, 1, w); } });
  const jx = lerp(Math.max(440, tip[0] - 90), 400, back); shadowAt(jx, 600, 90);
  t1_P('j93', { x: jx, f: 1, t: c.t, look: 1, mouth: 'flat', eyes: 'dot', R: w > 0 && w < 1 ? tip : back > 0.5 ? [jx + 70, 380] : [jx + 50, 470], pose: back > 0.5 ? 'point' : 'stand', holdR: (hx, hy) => { rr(hx - 4, hy - 30, 8, 32, 3); fs('#c0392b', 2); } });
  [['chris', 860], ['staff2', 1000]].forEach(([k, x], i) => { shadowAt(x, 600, 90); t1_P(k, { x, f: -1, t: c.t + i, look: -1, mouth: 'flat', eyes: w > 0.5 ? 'wide' : 'dot' }); });
}, { push: [1.45, 1.5], focus: [700, 380] });
def('a1_thirty:years', c => {
  const yr = ['1997', '1998', '1999'][Math.min(2, Math.floor(c.tc / 0.45))], f = (c.tc / 0.45) % 1;
  t1_lab(c.t, { year: yr, circle: 1, board: (x, y, s) => t1_board30(x, y, s, 1, 1) });
  const sets = [['chris', 'staff'], ['staff2', 'curtis'], ['staff', 'chris', 'staff2']][Math.min(2, Math.floor(c.tc / 0.45))];
  t1_typists(c.t, sets.slice(0, 2).map((k, i) => [k, [180, 860][i]]));
  if (sets[2]) { shadowAt(560, 600, 80); t1_P(sets[2], { x: 560, f: 1, t: c.t, look: 0.5, mouth: 'flat' }); }
  if (f < 0.2) { X.save(); X.globalAlpha = 1 - f / 0.2; rr(T1_CAL[0] - 66, T1_CAL[1] - 75, 132, 40, 4); fs('#fff', 0); X.restore(); }
  tag(T1_CAL[0], 186, yr, 1, 30);
}, { push: [1.0, 1.02], focus: [640, 380] });
def('a1_thirty:team_cu', c => {
  wallRoom('#e8e1d4', '#9c8a73'); const g = clamp(c.since('thirty') / 0.3); t1_board30(140, 300, 1.25, 1, 1); if (g > 0) glow(140, 310, 260, 'rgba(255,80,60,A)', 0.25 * g * (0.7 + 0.3 * Math.sin(c.t * 6)));
  [['chris', 600], ['curtis', 840], ['staff2', 1080]].forEach(([k, x], i) => { const o = { x, y: 330 + 240 * 1.9, s: 1.9, f: 0, t: c.t + i, look: -0.6, eyes: c.since('business') > 0 && i === 1 ? 'down' : 'dot', mouth: 'flat' }; t1_P(k, o); t1_brows(t1_hp(k, o), 2, 0.8); });
}, { push: [1.0, 1.04], focus: [700, 340] });

// ================= a1_riva =================
def('a1_riva:lab_clock', c => {
  X.fillStyle = '#e8e1d4'; X.fillRect(-100, -100, 1480, 920); t1_clock(640, 340, 230, 9 * 3600 + c.tc * 4000);
  for (let i = 0; i < 3; i++) { const a = -0.6 + i * 0.6; X.beginPath(); X.arc(640, 340, 270 + i * 18, a, a + 0.3); X.lineWidth = 6; X.strokeStyle = 'rgba(27,28,38,.3)'; X.stroke(); }
}, { push: [1.0, 1.05], focus: [640, 340] });
def('a1_riva:lab_night', c => {
  t1_lab(c.t, { night: 1, year: '1997', board: (x, y, s) => t1_board30(x, y, s, 1, 1) });
  t1_typists(c.t, [['chris', 180, { eyes: 'dot' }], ['curtis', 520, { eyes: 'dot' }], ['staff', 860, { eyes: 'dot' }]], { night: 1, t: c.t });
  for (const x of [330, 1010]) { rr(x - 50, 456, 100, 14, 2); fs('#e0c28a', 2.5); rr(x - 46, 442, 100, 14, 2); fs('#e0c28a', 2.5); }
  shadowAt(1080, 600, 90); t1_P('j93', { x: 1080, f: -1, t: c.t, look: -1, mouth: 'flat', R: [1040, 450], holdR: (hx, hy) => mug(hx, hy + 20, 0.8, c.t) });
}, { push: [1.0, 1.04], focus: [640, 380] });
def('a1_riva:want_icons', c => {
  X.fillStyle = '#16202c'; X.fillRect(-100, -100, 1480, 920);
  const items = [['Triangles', 260], ['DirectX', 640], ['speed', 1020]];
  items.forEach(([w, x], i) => { const u = easeOutBack(clamp(c.since(w) / 0.35)); if (u <= 0) return; X.save(); X.translate(x, 360); X.scale(u, u); rr(-150, -150, 300, 300, 30); fs('#243244', 5);
    if (i === 0) { poly([[-90, 70], [90, 70], [0, -90]]); fs('#56ccf2', 5); }
    if (i === 1) txt(0, 0, 'DIRECTX', 64, GREEN);
    if (i === 2) { for (let k = 0; k < 3; k++) line(-110, -40 + k * 40, -40 - k * 10, -40 + k * 40, 8, '#f2c94c'); poly([[-20, -60], [60, -60], [110, 0], [60, 60], [-20, 60], [30, 0]]); fs('#f2c94c', 5); }
    X.restore(); circ(x + 120, 240, 28 * u); fs(GREEN, 3); if (u > 0.5) { line(x + 106, 240, x + 116, 252, 5, '#fff'); line(x + 116, 252, x + 136, 228, 5, '#fff'); } });
}, { push: [1.0, 1.04], focus: [640, 360] });
def('a1_riva:riva_box', c => {
  X.fillStyle = '#16202c'; X.fillRect(-100, -100, 1480, 920); glow(640, 380, 460, 'rgba(118,185,0,A)', 0.22); ell(640, 590, 300, 30); X.fillStyle = 'rgba(0,0,0,.4)'; X.fill();
  const d = clamp(c.since('RIVA') / 0.35), y = lerp(-100, 590, d * d), sq = d >= 1 ? 1 - 0.08 * Math.max(0, 1 - (c.since('RIVA') - 0.35) / 0.2) : 1;
  const grab = clamp(c.since('sells') / 0.4), wig = grab > 0 ? Math.sin(c.t * 30) * 0.03 : 0;
  X.save(); X.translate(640, y); X.rotate(wig); X.scale(1 / sq, sq); t1_pbox(0, 0, 420, 380, 'riva'); X.restore();
  if (d >= 1) { const k = clamp((c.since('RIVA') - 0.35) / 0.5); for (let i = 0; i < 6; i++) { circ(640 + (i - 2.5) * 80 * (1 + k), 590 - k * 20, 20 * (1 - k)); X.save(); X.globalAlpha = 1 - k; fs('#cfd6de', 0); X.restore(); } }
  const sw = ((c.t * 0.6) % 1.6); if (d >= 1) { X.save(); X.beginPath(); X.rect(430, 210, 420, 380); X.clip(); X.globalAlpha = 0.25; X.fillStyle = '#fff'; const gx = 360 + sw * 500; poly([[gx, 200], [gx + 60, 200], [gx - 60, 600], [gx - 120, 600]]); X.fill(); X.restore(); }
  if (grab > 0) for (const k of [-1, 1]) { X.save(); X.translate(640 + k * lerp(700, 260, grab), 420); X.rotate(k > 0 ? Math.PI : 0); rr(-460, -40, 440, 80, 36); fs(k > 0 ? '#2e86ab' : '#c0504d', 4); circ(-20, 0, 40); fs(FIG.HEAD, 4); X.restore(); }
  tag(1000, 220, '1997', c.since('1997') / 0.35, 44);
}, { push: [1.0, 1.05], focus: [640, 380] });
def('a1_riva:shop_empty', c => {
  const u = clamp(c.tc / 1.8), gone = Math.floor(u * 8) * 3;
  t1_shop(c.t, { slot: (r, i) => (r * 8 + i) * 7 % 24 < 24 - gone ? 'riva' : null });
  rr(450, 30, 380, 100, 10); fs('#1b1c26', 4); txt(640, 58, 'RIVA 128 SOLD', 22, '#9aa3ad');
  const v = Math.round(1000000 * ease(clamp(c.tc / 1.75))); txt(640, 98, v.toLocaleString('en-US'), 46, '#a6e35a');
  [['gamer', 0, -1], ['staff2', 0.5, 1]].forEach(([k, d, f]) => { const x = f > 0 ? lerp(300, 1400, clamp((c.tc - d) / 2.2)) : lerp(1000, -150, clamp((c.tc - d) / 2.2)); shadowAt(x, 640, 90); t1_carry(k, { x, y: 640, s: 1.05, f, walk: true, t: c.t, look: f, mouth: 'smile' }, '#27ae60', 'RIVA'); });
  tag(1040, 590, 'IN 4 MONTHS', c.since('four') / 0.35, 30);
}, { push: [1.0, 1.03], focus: [640, 360] });
def('a1_riva:lab_breath', c => {
  t1_lab(c.t, { year: '1997', board: (x, y, s) => t1_board30(x, y, s, 1, 1) });
  const sit = ease(clamp(c.since('survive') / 0.45)), rel = sit > 0.5;
  [['chris', 380, 1], ['curtis', 900, -1]].forEach(([k, x, f], i) => { shadowAt(x, 600, 90); t1_P(k, { x, f, t: c.t + i, look: -f * 0.3, pose: rel ? 'slump' : 'stand', eyes: rel ? 'shut' : 'dot', mouth: rel ? 'smile' : 'flat' }); });
  t1_chair(640, 600, 1.05); shadowAt(640, 600, 100);
  t1_P('j93', { x: 640, f: 0, rise: 1 - sit, t: c.t, look: 0, eyes: rel ? 'shut' : 'dot', mouth: rel ? 'smile' : 'flat', L: rel ? [590, 520] : null, R: rel ? [690, 520] : null });
  if (sit > 0.3) { const p = clamp((c.since('survive') - 0.15) / 0.8); X.save(); X.globalAlpha = 0.8 * (1 - p); for (let i = 0; i < 3; i++) { circ(700 + p * 90 + i * 22, 330 - p * 40 - i * 8, 12 + p * 18 - i * 3); fs('#fff', 2); } X.restore(); }
}, { push: [1.3, 1.34], focus: [640, 400] });
