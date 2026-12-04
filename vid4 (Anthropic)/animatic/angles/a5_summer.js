// a5_summer.js (prefix su_): shots a4_mythos, a4_seriesH, a5_card, a5_filing, a5_summer, a5_breakout, a5_pentagon.
// Places: server hall = BG.servers (+ the Mythos cage and the glass test pen, both drawn here at the aisle's mid depth, floor y ~452-470);
// trading floor = BG.trading + tradeBoard; tower at dawn = BG.tower; office = BG.office (+ one big hanging screen SU_BIG);
// news desk = BG.newsdesk + su_newsDesk(); corridor = BG.corridor; Pentagon wall/table colours from BG.pentagon.
// a5_breakout and a5_pentagon are {serious}: calm faces, no gags.

// ---------- helpers ----------
// draw fn with world point (cx, cy) placed at screen point (sx, sy), zoomed z
function su_in(cx, cy, z, fn, sx = 640, sy = 360) { X.save(); X.translate(sx, sy); X.scale(z, z); X.translate(-cx, -cy); fn(); X.restore(); }
// a place, zoomed and blurred, as the background of an insert
function su_bgBlur(fn, cx, cy, z, blur = 6, dim = 0) { X.save(); X.filter = `blur(${blur}px)`; su_in(cx, cy, z, fn); X.restore(); if (dim) { X.fillStyle = `rgba(0,0,0,${dim})`; X.fillRect(-300, -300, 1880, 1320); } }
// a desk top slab across the lower frame (inserts). top = y of its front edge line
function su_desk(top = 470, col = '#4d4640', rim = '#b8943f') { rr(-60, top, 1400, 400, 0); fs(col, 0); rr(-60, top - 8, 1400, 14, 0); fs(rim, 0); line(-60, top - 8, 1340, top - 8, 3); X.save(); X.globalAlpha = 0.12; for (let i = 0; i < 6; i++) line(-60, top + 30 + i * 34, 1340, top + 30 + i * 34, 2, '#000'); X.restore(); }
// a code-drawn server rack (y = floor). o.red: red LEDs, o.off, o.glow
function su_rack(x, y, w, h, t, seed = 1, o = {}) {
  rr(x - w / 2, y - h, w, h, 4); fs('#1b2230', 3); rr(x - w / 2 + 8, y - h + 8, w - 16, h - 16, 2); fs('#121823', 2);
  const rows = Math.floor((h - 24) / 22);
  for (let r = 0; r < rows; r++) { const yy = y - h + 20 + r * 22; line(x - w / 2 + 12, yy + 9, x + w / 2 - 12, yy + 9, 1.5, 'rgba(255,255,255,.1)');
    for (let k = 0; k < 4; k++) { const on = Math.sin(twos(t) * 7 + r * 1.7 + k * 2.3 + seed) > 0.1; if (o.off || !on) continue; circ(x - w / 2 + 20 + k * 11, yy, 2.8); X.fillStyle = o.red ? '#ff5a4a' : (k % 2 ? '#5fd0ff' : '#3ee6b0'); X.fill(); } }
  if (o.glow) glow(x, y - h / 2, w * 1.2, o.red ? 'rgba(255,70,50,A)' : 'rgba(90,200,255,A)', o.glow); }
// a cream hand with a sleeve, arm coming from (ax, ay) to the hand at (hx, hy)
function su_hand(ax, ay, hx, hy, s = 1, sleeve = '#3d4a5c') { const a = Math.atan2(hy - ay, hx - ax), L = Math.hypot(hx - ax, hy - ay);
  X.save(); X.translate(ax, ay); X.rotate(a); rr(-30 * s, -30 * s, L - 6 * s, 60 * s, 20 * s); fs(sleeve, 3); rr(L - 40 * s, -32 * s, 14 * s, 64 * s, 5 * s); fs(shadeCol(sleeve), 2.5);
  for (let i = 0; i < 4; i++) { rr(L + 10 * s, (-24 + i * 14) * s, 38 * s, 12 * s, 6 * s); fs(FIG.HEAD, 2.5); }
  ell(L + 4 * s, 0, 30 * s, 30 * s); fs(FIG.HEAD, 3); rr(L - 6 * s, -40 * s, 30 * s, 14 * s, 7 * s); fs(FIG.HEAD, 2.5); X.restore(); }

// ---------- server hall: the Mythos cage ----------
const SU_CG = { x: 580, f: 452, x0: 480, x1: 790, top: 196, door: 708, lock: [712, 340], label: [560, 246] };
function su_mesh(x0, y0, x1, y1) { if (x1 - x0 < 2) return; X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip(); X.globalAlpha = 0.45; const h = y1 - y0;
  for (let i = -30; i < 30; i++) { line(x0 + i * 16, y0, x0 + i * 16 + h, y1, 1.5, '#a9bccf'); line(x0 + i * 16, y1, x0 + i * 16 + h, y0, 1.5, '#a9bccf'); } X.restore(); }
// o.open 0..1 (door swings open), o.shut padlock 0..1, o.labelY label slide offset, o.inside(): drawn between rack and mesh
function su_cage(t, o = {}) {
  const { x, f, x0, x1, top, door } = SU_CG, open = o.open || 0;
  shadowAt(x, f + 2, 270, 0.45);
  su_rack(x, f - 4, 116, 216, t, 3, { glow: 0.22 + 0.12 * Math.sin(t * 3.2) });
  if (o.inside) o.inside();
  su_mesh(x0, top, door, f);
  const dw = lerp(x1 - door, 14, ease(open));
  if (open > 0.02) { X.save(); X.globalAlpha = 0.35; X.fillStyle = '#0a0f18'; X.fillRect(door, top, x1 - door - dw, f - top); X.restore(); }
  su_mesh(x1 - dw, top, x1, f); line(x1 - dw, top, x1 - dw, f, 5, '#8a96a6');
  for (const [a, b, c2, d] of [[x0, top, x0, f], [x1, top, x1, f], [x0, top, x1, top], [x0, f, x1, f], [door, top, door, f]]) line(a, b, c2, d, 6, '#7b8797');
  for (const [a, b, c2, d] of [[x0, top, x0, f], [x1, top, x1, f], [x0, top, x1, top], [door, top, door, f]]) line(a, b, c2, d, 2, '#c4ced9');
  // label plate MYTHOS on the fixed panel
  const [lx, ly] = SU_CG.label, dy = o.labelY || 0; rr(lx - 50, ly - 18 + dy, 100, 36, 4); fs('#e9edf2', 2.5); txt(lx, ly + dy + 1, 'MYTHOS', 24, '#1b2230');
  // padlock on the latch (open door: hangs open on the post)
  const [px, py] = SU_CG.lock; padlock(px, py + (open > 0.5 ? 18 : 0), 0.32, o.shut ?? 1);
}

// ---------- server hall: the glass test pen + the real rack ----------
const SU_PEN = { x0: 470, x1: 790, top: 250, f: 462 }, SU_REAL = { x: 905, f: 470, w: 112, h: 250 };
function su_penBack(t, o = {}) { const { x0, x1, top, f } = SU_PEN; shadowAt(630, f + 4, 360, 0.4); rr(x0, f - 6, x1 - x0, 12, 2); fs('#5a6474', 2);
  su_rack(640, f - 4, 96, 170, t, 7, { glow: 0.3 + 0.1 * Math.sin(t * 2.6), red: o.red });
  X.save(); X.globalAlpha = 0.85; for (let i = 0; i < 3; i++) { X.beginPath(); X.ellipse(560, f - 10 - i * 5, 40 - i * 6, 8, 0, 0, Math.PI * 2); X.lineWidth = 4; X.strokeStyle = '#2d3a4c'; X.stroke(); } X.restore(); }
function su_penGlass() { const { x0, x1, top, f } = SU_PEN; X.save(); X.fillStyle = 'rgba(170,220,255,.13)'; X.fillRect(x0, top, x1 - x0, f - top); X.restore();
  for (const [a, b, c2, d] of [[x0, top, x0, f], [x1, top, x1, f], [x0, top, x1, top], [x0, f, x1, f]]) line(a, b, c2, d, 4, 'rgba(200,235,255,.85)');
  X.save(); X.globalAlpha = 0.35; line(x0 + 30, top + 20, x0 + 90, top + 80, 6, '#fff'); line(x0 + 50, top + 20, x0 + 140, top + 110, 3, '#fff'); X.restore(); }
function su_real(t, o = {}) { const { x, f, w, h } = SU_REAL; shadowAt(x, f + 2, w * 1.3, 0.45); su_rack(x, f, w, h, t, 11, { red: o.red, glow: o.red ? 0.35 : 0.15 }); }
function su_beacon(t, on) { const { x, f, h } = SU_REAL, by = f - h; rr(x - 22, by - 12, 44, 14, 3); fs('#3a3f4a', 2.5);
  X.beginPath(); X.arc(x, by - 12, 20, Math.PI, 0); X.closePath(); fs(on ? '#ff3b30' : '#7a2a24', 3);
  if (on) { const a = t * 7; X.save(); X.globalCompositeOperation = 'lighter'; for (const k of [0, Math.PI]) { X.save(); X.translate(x, by - 20); X.rotate(a + k); const g = X.createLinearGradient(0, 0, 520, 0); g.addColorStop(0, 'rgba(255,60,40,.55)'); g.addColorStop(1, 'rgba(255,60,40,0)'); X.fillStyle = g; poly([[0, 0], [520, -90], [520, 90]]); X.fill(); X.restore(); } X.restore(); glow(x, by - 20, 120, 'rgba(255,60,40,A)', 0.6); } }

// ---------- office: the big hanging screen + laptop screens on the plate ----------
const SU_BIG = [410, 118, 460, 190];
const SU_LAP = [[[118, 314], [208, 314], [204, 372], [114, 372]], [[318, 312], [358, 312], [356, 346], [316, 346]], [[882, 312], [922, 312], [924, 346], [884, 346]], [[1052, 314], [1172, 314], [1176, 376], [1056, 376]]];
function su_bigScreen(t, on, text = 'FABLE 5 · AVAILABLE', u = 1) { const [x, y, w, h] = SU_BIG; line(x + 50, -20, x + 50, y - 10, 3, '#555'); line(x + w - 50, -20, x + w - 50, y - 10, 3, '#555');
  tv(x, y, w, h, (sx, sy, sw, sh) => { if (on <= 0) return; X.save(); X.globalAlpha = on; X.fillStyle = '#16213a'; X.fillRect(sx, sy, sw, sh); glow(sx + sw / 2, sy + sh / 2, sw * 0.6, 'rgba(120,180,255,A)', 0.25);
    if (text) flipText(sx + sw / 2, sy + sh / 2, text, u, 34, '#ffffff', '#20304f'); X.restore(); });
  if (on > 0) glow(x + w / 2, y + h / 2, w * 0.8, 'rgba(120,180,255,A)', 0.15 * on); }
function su_laptops(on) { SU_LAP.forEach((q, i) => { const k = typeof on === 'function' ? on(i) : on; if (k <= 0) return; X.save(); X.globalAlpha = k; poly(q); X.fillStyle = '#bfe3ff'; X.fill(); poly(q); X.fillStyle = 'rgba(70,130,200,.55)'; X.fill();
  const [a, b] = q; for (let r = 0; r < 3; r++) line(a[0] + 8, a[1] + 10 + r * 9, lerp(a[0] + 8, b[0] - 8, 0.5 + 0.4 * rnd(i * 3 + r)), a[1] + 10 + r * 9, 2.5, 'rgba(255,255,255,.85)'); X.restore();
  glow((q[0][0] + q[1][0]) / 2, (q[0][1] + q[2][1]) / 2, 90, 'rgba(140,200,255,A)', 0.3 * k); }); }
// the desk calendar on an office desk, close (BG.office blurred behind)
function su_officeCal(t, pages, k, x = 640, s = 1.5) { su_bgBlur(() => BG.office(t), 420, 380, 2.0, 7); su_desk(515, '#c79a6b', '#d9a565');
  shadowAt(x, 516, 260 * s / 1.5, 0.3); deskCal(x, 515 - 100 * s, s, pages, k); mug(x + 260, 516, 1.7, t); }

// ---------- news desk ----------
function su_newsDesk() { deskTable(300, 980, 470, '#2f3b55'); rr(300, 500, 680, 8, 0); fs('#c9a24a', 0); }
function su_newsTVs(t, blank3 = 0) { newsTV(0, (x, y, w, h) => txt(x + w / 2, y + h / 2, 'FABLE 5', 28, '#fff')); newsTV(1, (x, y, w, h) => { txt(x + w / 2, y + h / 2, 'LIVE', 30, '#ff7b7b'); });
  newsTV(2, (x, y, w, h) => txt(x + w / 2, y + h / 2, 'DEBATE', 28, '#fff')); newsTV(3, (x, y, w, h) => { if (blank3) return; for (let i = 0; i < 5; i++) { rr(x + 20 + i * 26, y + h - 14 - (10 + i * 9 + Math.sin(t * 2 + i) * 4), 16, 10 + i * 9 + Math.sin(t * 2 + i) * 4, 2); X.fillStyle = '#5fd0ff'; X.fill(); } }); }
// eyes rolled up on a seated, front-facing figure (k 0..1 how far up)
function su_eyeRoll(x, y, s, k) { const hy = y - 198 * s; for (const d of [-1, 1]) { const ex = x + d * 18 * s, ey = hy - 2 * s; circ(ex, ey, 9 * s); fs('#fff', 2); circ(ex + Math.sin(k * 3) * 2 * s, ey - 5 * s * k, 4 * s); X.fillStyle = INK; X.fill(); } }

// ---------- trading floor ----------
function su_traders(t, k = 1) { const L = [['trader', 300, 1], ['trader2', 560, -1], ['analyst', 1010, -1]];
  L.forEach(([look, x0, f], i) => { const x = x0 + f * Math.sin(t * 0.6 + i) * 40; shadowAt(x, 612, 90); P(look, { x, y: 612, s: 0.8, t, f, walk: true, pose: i === 1 ? 'gesture' : 'stand' }); }); }

// =====================================================================
// a4_mythos (server hall, hushed)
def('a4_mythos:cage', c => {                 // one rack behind a locked cage, lights pulsing; tag APRIL 2026
  BG.servers(c.t); su_cage(c.t, {});
  glow(SU_CG.x, 330, 260, 'rgba(90,200,255,A)', 0.12 + 0.08 * Math.sin(c.t * 3.2));
  tag(470, 160, 'APRIL 2026', c.tc / 0.35, 28);
}, { push: [1.5, 1.6], focus: [635, 330] });
def('a4_mythos:cage_lock', c => {            // close on the heavy padlock; its shackle snaps shut on "dangerous"
  const shut = ease(clamp((c.since('dangerous') + 0.1) / 0.25)), sw = Math.sin(c.tc * 9) * Math.exp(-c.tc * 2.5) * 0.06 * shut;
  su_bgBlur(() => BG.servers(c.t), 712, 340, 3.0, 4);
  su_in(712, 330, 3.0, () => { su_mesh(600, 200, 708, 452); su_mesh(708, 200, 790, 452); line(708, 200, 708, 460, 6, '#7b8797'); line(708, 200, 708, 460, 2, '#c4ced9');
    X.save(); X.translate(712, 312); X.rotate(sw); X.translate(-712, -312); padlock(712, 340, 0.32, shut); X.restore(); }, 640, 330);
}, { push: [1, 1.05], focus: [640, 330] });
def('a4_mythos:mythos_label', c => {          // the label MYTHOS slides into its holder on the cage
  const d = -40 * (1 - easeOutBack(clamp((c.since('called') + 0.1) / 0.35)));
  su_bgBlur(() => BG.servers(c.t), 560, 260, 3.2, 4);
  su_in(560, 256, 3.2, () => { su_mesh(480, 196, 708, 452); line(480, 196, 708, 196, 6, '#7b8797'); rr(506, 224, 108, 44, 3); fs('#5a6474', 2);
    const [lx, ly] = SU_CG.label; rr(lx - 50, ly - 18 + d, 100, 36, 4); fs('#e9edf2', 2.5); txt(lx, ly + d + 1, 'MYTHOS', 24, '#1b2230'); }, 640, 330);
  glow(640, 330, 380, 'rgba(90,200,255,A)', 0.1 + 0.06 * Math.sin(c.t * 3.2));
}, { push: [1, 1.04], focus: [640, 330] });
def('a4_mythos:badges', c => {               // visitors with badges are let in one at a time; the guard nods each through
  BG.servers(c.t); const tc = c.tc, S = [0.3, 1.3, 2.3], who = ['researcher', 'staff2', 'analyst2'], IN = [[655, 452], [690, 452], [628, 452]];
  const vis = who.map((k, i) => { let x = 470 - 75 * i, y = 520; for (let j = 0; j < i; j++) x += 75 * ease(clamp((tc - S[j] - 0.6) / 0.5));
    const p = tc - S[i]; let inside = false, walk = false;
    if (p > 0) { const a = ease(clamp(p / 0.6)); x = lerp(470, 748, a); y = lerp(520, 462, a); walk = a > 0 && a < 1;
      if (p > 0.6) { const b = ease(clamp((p - 0.6) / 0.5)); x = lerp(748, IN[i][0], b); y = lerp(462, IN[i][1], b); inside = b > 0.2; walk = b < 1; } }
    return { k, x, y, inside, walk, f: inside ? -1 : 1 }; });
  const draw1 = v => { const s = 0.6 + (v.y - 452) * 0.0025; shadowAt(v.x, v.y, 70); P(v.k, { x: v.x, y: v.y, s, t: c.t, f: v.f, walk: v.walk }); const bx = v.x + v.f * 10 * s / 0.7, by = v.y - 140 * s; rr(bx - 8, by - 6, 16, 22, 3); fs('#ffffff', 2); rr(bx - 8, by - 6, 16, 6, 2); fs('#3e6a8a', 0); };
  su_cage(c.t, { open: 1, shut: 0, inside: () => vis.filter(v => v.inside).sort((a, b) => a.y - b.y).forEach(draw1) });
  vis.filter(v => !v.inside).sort((a, b) => a.y - b.y).forEach(draw1);
  shadowAt(835, 476, 70); P('worker', { x: 835, y: 476, s: 0.66, t: c.t, f: -1, pose: 'nod', holdR: (x, y) => { rr(x - 14, y - 22, 28, 40, 3); fs('#e9edf2', 2); } });
}, { push: [1.25, 1.3], focus: [640, 350] });
def('a4_mythos:holes', c => {                // a wall of code with small holes; each gets a patch
  su_bgBlur(() => BG.servers(c.t), 640, 360, 1.2, 8, 0.3);
  const H = [[260, 170], [520, 250], [860, 150], [380, 420], [700, 470], [980, 330], [180, 520]];
  tv(70, 50, 1140, 560, (x, y, w, h) => { X.fillStyle = '#0d1420'; X.fillRect(x, y, w, h);
    for (let r = 0; r < 21; r++) { let xx = x + 30 + (r % 4) * 24; for (let k = 0; k < 6; k++) { const ww = 30 + rnd(r * 13 + k) * 110; if (xx + ww > x + w - 30) break; rr(xx, y + 22 + r * 26, ww, 12, 6); X.fillStyle = ['#5fd0ff', '#7bed9f', '#e8e2d3', '#c792ea', '#f2c14e'][(r + k) % 5]; X.globalAlpha = 0.55; X.fill(); X.globalAlpha = 1; xx += ww + 14; } }
    H.forEach(([hx, hy], i) => { const p = easeOutBack(clamp((c.tc - 0.25 - i * 0.3) / 0.25));
      X.save(); X.translate(hx, hy); poly([[-26, -14], [-6, -24], [20, -18], [28, 4], [10, 22], [-18, 18], [-30, 4]]); X.fillStyle = '#000'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#ff6b4a'; X.stroke();
      if (p > 0) { X.scale(p, p); X.rotate(-0.12 + i * 0.05); rr(-38, -30, 76, 60, 6); fs('#f2c14e', 3); for (const d of [-22, 0, 22]) { line(d - 6, -22, d + 6, -14, 2.5, '#7a5a00'); line(d - 6, 14, d + 6, 22, 2.5, '#7a5a00'); } } X.restore();
      if (p <= 0) glow(hx, hy, 60, 'rgba(255,80,60,A)', 0.25); }); });
}, { push: [1, 1.04], focus: [640, 330] });

// =====================================================================
// a4_seriesH (trading floor, big)
def('a4_seriesH:board_h', c => {             // the trading floor, the board still on the last round; tag MAY 2026
  BG.trading(c.t); tradeBoard('$380B', 1, { t: c.t, label: 'ANTHROPIC' }); su_traders(c.t);
  tag(200, 300, 'MAY 2026', c.since('may') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 330] });
def('a4_seriesH:cheque_h', c => {            // a cheque for $65,000,000,000 slides onto the desk on "sixty-five"
  su_bgBlur(() => BG.trading(c.t), 700, 420, 2.0, 7); su_desk(470);
  const u = ease(clamp((c.since('sixty') + 0.25) / 0.4)), x = lerp(1500, 640, u), rot = lerp(0.25, -0.03, u);
  X.save(); X.globalAlpha = 0.35; ell(x + 10, 520, 330, 40); X.fillStyle = '#000'; X.fill(); X.restore();
  cheque(x, 360, 1.75, '$65,000,000,000', '', rot);
}, { push: [1, 1.05], focus: [640, 360] });
def('a4_seriesH:value_965', c => {           // close on the board: it flips to $965B, the digits barely fit; the board flexes
  const u = clamp((c.since('nine') + 0.05) / 0.8), b = u >= 1 ? Math.sin(c.since('nine') * 30) * Math.exp(-(c.since('nine') - 0.75) * 6) * 0.025 : 0;
  su_in(710, 144, 1.55, () => { BG.trading(c.t); X.save(); X.translate(710, 144); X.scale(1 + b, 1 - b); X.translate(-710, -144); tradeBoard(u > 0 ? '$965B' : '$380B', u > 0 ? u : 1, { ticker: false, size: 116 }); X.restore(); }, 640, 300);
}, { push: [1, 1.03], focus: [640, 300] });
def('a4_seriesH:press_h', c => {             // a press release ANTHROPIC SAYS slides up; a highlighter runs under the head
  su_bgBlur(() => BG.trading(c.t), 700, 420, 2.0, 7); su_desk(470);
  const u = ease(clamp((c.since('anthropic') + 0.2) / 0.4)), y = lerp(900, 330, u);
  pressRelease(640, y, 1.25, 'ANTHROPIC', 'ANTHROPIC SAYS', -0.03);
  const h = clamp((c.since('sales') + 0.1) / 0.5); if (h > 0) { X.save(); X.translate(640, y); X.rotate(-0.03); X.globalAlpha = 0.4; rr(-140, -142, 280 * h, 36, 4); X.fillStyle = '#ffe24a'; X.fill(); X.restore(); }
}, { push: [1, 1.04], focus: [640, 330] });
def('a4_seriesH:dial_47', c => {             // the PER YEAR dial swings from $5B to $47B; tag ANTHROPIC'S FIGURES
  su_bgBlur(() => BG.trading(c.t), 640, 300, 1.4, 7, 0.15);
  rr(360, 110, 560, 400, 16); fs('#efe7d6', 4); rr(380, 130, 520, 360, 10); fs(null, 2);
  const p = clamp((c.since('forty') + 0.15) / 0.7), k = easeOutBack(p), frac = lerp(0.45, 0.92, k), v = Math.round(lerp(5, 47, clamp(k)));
  dial(640, 390, 210, 'PER YEAR', frac, '$' + v + 'B');
  tag(640, 570, "ANTHROPIC'S FIGURES", (c.tc - 0.1) / 0.3, 28);
}, { push: [1, 1.05], focus: [640, 330] });
def('a4_seriesH:trillion_door', c => {       // down the floor, a door marked $1 TRILLION; a trader walks up, a few steps short
  BG.trading(c.t); tradeBoard('$965B', 1, { t: c.t, label: 'ANTHROPIC' });
  const dx = 960; shadowAt(dx, 612, 300, 0.4); glow(dx, 470, 260, 'rgba(255,220,120,A)', 0.3 + 0.08 * Math.sin(c.t * 4));
  officeDoor(dx, 612, 0.82, 1); X.save(); X.globalAlpha = 0.8; rr(dx - 80 + 157 * 0.82 * 0 , 612 - 6, 158, 6, 2); X.fillStyle = 'rgba(255,230,140,.9)'; X.fill(); X.restore();
  rr(dx - 120, 300, 240, 56, 8); fs(GOLD, 3.5); txt(dx, 329, '$1 TRILLION', 36, INK);
  const u = ease(clamp(c.tc / 1.5)), x = lerp(430, 700, u); shadowAt(x, 612, 90);
  P('trader', { x, y: 612, s: 0.8, t: c.t, f: 1, walk: u < 1, eyes: u >= 1 ? 'wide' : 'dot', mouth: 'smile' });
}, { push: [1.0, 1.05], focus: [800, 420] });

// =====================================================================
// a5_card: the act card over the tower at dawn (the card itself is drawn by the engine)
def('a5_card:tower_card', c => {
  BG.tower(c.t, { mood: 'dawn' }); glow(1120, 600, 520, 'rgba(255,190,120,A)', 0.25 + 0.1 * c.u);
  for (let i = 0; i < 4; i++) { const p = (((i * 245 + c.t * (i % 2 ? 40 : -34)) % 900) + 900) % 900, x = 190 + p, fa = clamp(Math.min(p, 900 - p) / 80);
    X.save(); X.globalAlpha = fa; P(['staff', 'staff3', 'banker', 'staff5'][i], { x, y: 636, s: 0.3, t: c.t, f: i % 2 ? 1 : -1, walk: true }); X.restore(); }
}, { push: [1.22, 1.27], focus: [640, 720] });

// =====================================================================
// a5_filing (trading floor, hushed)
function su_envelope(x, y, s = 1, rot = 0, flap = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-160, -95, 320, 190, 6); fs('#e6cf96', 3);
  line(-160, -95, 0, 10, 2.5, '#b89c5a'); line(160, -95, 0, 10, 2.5, '#b89c5a');
  X.save(); X.translate(0, 30); X.rotate(-0.1); X.font = '34px Anton'; const w = X.measureText('CONFIDENTIAL').width + 24; rr(-w / 2, -24, w, 48, 6); X.lineWidth = 4; X.strokeStyle = '#c0392b'; X.stroke(); txt(0, 2, 'CONFIDENTIAL', 34, '#c0392b'); X.restore(); X.restore(); }
def('a5_filing:mailbox', c => {              // an envelope marked CONFIDENTIAL slides into the mail slot; tag JUNE 1, 2026
  su_bgBlur(() => BG.trading(c.t), 560, 440, 2.2, 7); su_desk(520);
  rr(400, 300, 480, 230, 10); fs('#6b7280', 4); rr(400, 300, 480, 40, 10); fs('#7d848f', 3); rr(470, 360, 340, 30, 6); fs('#11141a', 3); txt(640, 460, 'MAIL', 40, '#d8dde4');
  const a = ease(clamp((c.tc - 0.3) / 1.0)), d = ease(clamp((c.since('confidential') + 0.1) / 0.6));
  const x = lerp(1000, 640, a), y = lerp(240, 220, a) + d * 260, rot = lerp(0.35, 0, a);
  X.save(); X.beginPath(); X.rect(-100, -100, 1480, 475); X.clip(); su_envelope(x, y, 0.9, rot); X.restore();
  if (d > 0 && d < 1) glow(640, 375, 140, 'rgba(0,0,0,A)', 0);
  tag(250, 180, 'JUNE 1, 2026', c.since('june') / 0.35, 30);
}, { push: [1, 1.05], focus: [640, 360] });
def('a5_filing:stock_paper', c => {          // inside the opened envelope: a blank share certificate rises out
  su_bgBlur(() => BG.trading(c.t), 560, 440, 2.6, 9, 0.25);
  const u = easeOutBack(clamp((c.since('sell') + 0.25) / 0.5)), cy = lerp(470, 300, u);
  X.save(); X.translate(640, 420); X.scale(1.6, 1.6); poly([[-160, -95], [160, -95], [0, -230]]); fs('#d9c085', 3); X.restore();   // the open flap
  X.save(); X.beginPath(); X.rect(-100, -100, 1480, 420 + 0); X.clip(); shareCert(640, cy, 2.6, 0, 0); X.restore();
  X.save(); X.translate(640, 420); X.scale(1.6, 1.6); rr(-160, -95, 320, 190, 6); fs('#e6cf96', 3); line(-160, -95, 0, 10, 2.5, '#b89c5a'); line(160, -95, 0, 10, 2.5, '#b89c5a'); X.restore();
}, { push: [1, 1.05], focus: [640, 340] });

// =====================================================================
// a5_summer (office, jolted)
const su_june = (a, b) => { const p = []; for (let d = a; d <= b; d++) p.push(['JUNE', String(d)]); return p; };
def('a5_summer:calendar_9jun', c => {        // the desk calendar flips from JUNE 1 to JUNE 9
  const P9 = su_june(1, 9); su_officeCal(c.t, P9, Math.min(8, ease(clamp((c.tc - 0.05) / 0.6)) * 8));
}, { push: [1, 1.04], focus: [640, 360] });
def('a5_summer:fable_launch', c => {         // the big screen flips to FABLE 5 · AVAILABLE; the team cheers without a sound
  BG.office(c.t); su_laptops(1);
  const u = clamp((c.since('fable') + 0.1) / 0.8); su_bigScreen(c.t, 1, u > 0 ? 'FABLE 5 · AVAILABLE' : '', u);
  const T = [['staff', 450], ['staff3', 565], ['staff4', 700], ['staff5', 815]];
  T.forEach(([k, x], i) => { const s = 0.8, y = 612, sh = y - 172 * s, a = ease(clamp((c.since('fable') - 0.3 - i * 0.12) / 0.3)), q = twos(c.t);
    const L = a > 0 ? [lerp(x - 40 * s, x - 110 * s, a), lerp(sh + 60 * s, y - 250 * s + Math.sin(q * 8 + i) * 10 * s, a)] : null, R = a > 0 ? [lerp(x + 40 * s, x + 110 * s, a), lerp(sh + 60 * s, y - 250 * s + Math.cos(q * 8 + i) * 10 * s, a)] : null;
    shadowAt(x, y, 90); P(k, { x, y, s, t: c.t, f: 0, L, R, eyes: a > 0.5 ? 'shut' : 'dot', mouth: 'smile', look: 0 }); });
}, { push: [1.18, 1.22], focus: [640, 300] });
def('a5_summer:calendar_12', c => {          // the same desk calendar flips on to JUNE 12
  su_officeCal(c.t, su_june(9, 12), Math.min(3, ease(clamp((c.tc - 0.1) / 0.6)) * 3), 560, 1.35);
}, { push: [1.05, 1.1], focus: [560, 360] });
def('a5_summer:stamp_export', c => {         // a customs stamp slams onto the models' papers: EXPORT CONTROLS
  const hit = c.since('export'), sk = hit > 0 && hit < 0.25 ? (1 - hit / 0.25) * 6 : 0;
  X.save(); X.translate(Math.sin(c.t * 80) * sk, Math.cos(c.t * 70) * sk);
  X.fillStyle = '#6b4a34'; X.fillRect(-300, -300, 1880, 1320); X.save(); X.globalAlpha = 0.15; for (let i = 0; i < 14; i++) line(-300, i * 60 + 10, 1580, i * 60 + 30, 3, '#000'); X.restore();
  X.save(); X.globalAlpha = 0.3; ell(650, 600, 300, 30); X.fillStyle = '#000'; X.fill(); X.restore();
  paperSheet(640, 380, 560, 400, -0.03, 8, 'NEWEST MODELS');
  stamp(640, 420, 'EXPORT CONTROLS', hit > 0 ? hit / 0.6 : 0, '#c0392b', 60);
  const hy = hit < 0 ? lerp(-260, 330, ease(clamp((hit + 0.35) / 0.35))) : lerp(330, -300, ease(clamp((hit - 0.15) / 0.5)));
  X.save(); X.translate(640, hy); rr(-110, 30, 220, 40, 6); fs('#3a2a20', 3); rr(-24, -120, 48, 150, 10); fs('#8a5a3a', 3); circ(0, -130, 44); fs('#6b4228', 3); X.restore();
  X.restore();
}, { push: [1, 1.03], focus: [640, 380] });
function su_passport(x, y, s, rot, col) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-75, -105, 150, 210, 8); fs(col, 3); circ(0, -10, 30); fs(null, 0); X.lineWidth = 3; X.strokeStyle = '#d9b75a'; X.stroke(); circ(0, -10, 16); X.stroke(); txt(0, 60, 'PASSPORT', 24, '#d9b75a'); X.restore(); }
def('a5_summer:passport', c => {             // a stack of passports, fanned; a question mark pops over each, one by one
  X.fillStyle = '#5b4636'; X.fillRect(-300, -300, 1880, 1320); X.save(); X.globalAlpha = 0.15; for (let i = 0; i < 14; i++) line(-300, i * 60 + 10, 1580, i * 60 + 30, 3, '#000'); X.restore();
  const C2 = ['#22335a', '#6a1f2b', '#1f4a3a', '#3a2a5a', '#1b2a3a', '#7a3b1b'];
  for (let i = 0; i < 6; i++) { su_passport(1000, 470 - i * 6, 1.05, 0.08 - i * 0.02, C2[(i + 3) % 6]); }   // the stack on the right
  const F = [[260, 400, -0.18], [420, 380, -0.08], [580, 372, 0.02], [740, 380, 0.1]];
  F.forEach(([x, y, r], i) => { su_passport(x, y, 1.1, r, C2[i]); const p = easeOutBack(clamp((c.since('check') - i * 0.35) / 0.3));
    if (p > 0) { X.save(); X.translate(x, y - 190); X.scale(p, p); circ(0, 0, 40); fs(GOLD, 3.5); txt(0, 3, '?', 56, INK); X.restore(); } });
  const p = easeOutBack(clamp((c.since('check') - 4 * 0.35) / 0.3)); if (p > 0) { X.save(); X.translate(1000, 245); X.scale(p, p); circ(0, 0, 40); fs(GOLD, 3.5); txt(0, 3, '?', 56, INK); X.restore(); }
}, { push: [1, 1.04], focus: [640, 380] });
function su_people(t, dark) { [['staff3', 560, 1], ['staff4', 730, -1]].forEach(([k, x, f]) => { shadowAt(x, 615, 90); P(k, { x, y: 615, s: 0.78, t, f, look: f * 0.3, eyes: dark ? 'wide' : 'dot', mouth: dark ? 'flat' : 'smile' }); }); }
def('a5_summer:screens_dark', c => {         // every screen in the office goes dark at once on "off"
  const off = c.since('off') > 0, k = off ? 1 - clamp(c.since('off') / 0.12) : 1;
  BG.office(c.t); su_laptops(k); su_bigScreen(c.t, k, 'FABLE 5 · AVAILABLE', 1);
  if (off) { X.fillStyle = `rgba(10,16,30,${0.18 * clamp(c.since('off') / 0.2)})`; X.fillRect(-300, -300, 1880, 1320); }
  su_people(c.t, off);
}, { push: [1.0, 1.03], focus: [640, 330] });
def('a5_summer:critics', c => {              // two commentators at the news desk; one rolls their eyes
  BG.newsdesk(c.t); su_newsTVs(c.t);
  const L = [['analyst', 500], ['analyst2', 780]];
  seated(L.map(([k, x], i) => [k, { x, y: 535, s: 0.95, t: c.t, f: 0, eyes: i === 1 ? 'wide' : 'dot', mouth: i === 1 ? 'flat' : 'smile', L: [x - 40, 482], R: [x + 40, 482], elbow: 0.4 }]), su_newsDesk);
  const r = clamp((c.tc - 0.7) / 0.4) * (1 - clamp((c.tc - 1.6) / 0.3)); su_eyeRoll(780, 535, 0.95, ease(r));
}, { push: [1.0, 1.03], focus: [640, 330] });
def('a5_summer:hype_card', c => {            // closer on the TV wall: a card slides in, CRITICS: "HYPE"
  BG.newsdesk(c.t); su_newsTVs(c.t, 1);
  seated([['analyst', { x: 500, y: 535, s: 0.95, t: c.t, f: 0, look: 0.4, L: [460, 482], R: [540, 482], elbow: 0.4 }], ['analyst2', { x: 780, y: 535, s: 0.95, t: c.t, f: 0, look: -0.3, mouth: 'flat', L: [740, 482], R: [820, 482], elbow: 0.4 }]], su_newsDesk);
  const u = easeOutBack(clamp((c.since('hype') + 0.05) / 0.35)), x = lerp(1500, 566, u);
  X.save(); X.translate(x, 214); X.rotate(-0.02); rr(-200, -40, 400, 80, 10); fs('#141a26', 4); rr(-200, -40, 14, 80, 4); X.fillStyle = '#c0392b'; X.fill(); txt(8, 2, 'CRITICS: "HYPE"', 46, '#fff'); X.restore();
}, { push: [1.28, 1.32], focus: [566, 150] });
def('a5_summer:screens_on', c => {           // a calendar flips 19 pages to JULY 1; the screens come back on, one by one
  const pages = su_june(12, 30).concat([['JULY', '1']]), k = Math.min(19, ease(clamp(c.tc / 1.2)) * 19);
  const on = i => clamp((c.tc - 1.25 - i * 0.2) / 0.1);
  BG.office(c.t); su_laptops(on); su_bigScreen(c.t, on(4), 'FABLE 5', 1);
  if (on(4) < 1) { X.fillStyle = `rgba(10,16,30,${0.18 * (1 - on(4))})`; X.fillRect(-300, -300, 1880, 1320); }
  shadowAt(255, 412, 130, 0.3); deskCal(255, 412 - 100 * 0.8, 0.8, pages, k);
  su_people(c.t, on(4) < 1);
}, { push: [1.0, 1.04], focus: [520, 360] });

// =====================================================================
// a5_breakout (server hall) {serious}
def('a5_breakout:test_pen', c => {           // a glass test pen inside the server hall; an engineer walks up and takes notes. tag SUMMER 2026
  BG.servers(c.t); su_penBack(c.t); su_penGlass(); su_real(c.t);
  const u = ease(clamp(c.tc / 1.6)), x = lerp(300, 410, u); shadowAt(x, 560, 90);
  P('worker', { x, y: 560, s: 0.85, t: c.t, f: 1, walk: u < 1, eyes: 'dot', mouth: 'flat', pose: u >= 1 ? 'hold' : 'stand', holdR: u >= 1 ? (hx, hy) => { rr(hx - 4, hy - 30, 34, 44, 3); fs('#e9edf2', 2); line(hx + 2, hy - 18, hx + 24, hy - 18, 2, '#9aa3ad'); line(hx + 2, hy - 8, hx + 20, hy - 8, 2, '#9aa3ad'); } : null });
  tag(640, 150, 'SUMMER 2026', c.since('summer') / 0.35, 30);
}, { push: [1.08, 1.14], focus: [640, 360] });
def('a5_breakout:two_releases', c => {       // two press releases slide in side by side; tags ANTHROPIC and OPENAI
  su_bgBlur(() => BG.servers(c.t), 640, 400, 1.6, 8, 0.35);
  const a = ease(clamp((c.tc - 0.05) / 0.4)), b = ease(clamp((c.tc - 0.4) / 0.4));
  pressRelease(lerp(-300, 430, a), 330, 1.0, 'ANTHROPIC', 'ANNOUNCEMENT', -0.03);
  pressRelease(lerp(1600, 850, b), 330, 1.0, 'OPENAI', 'ANNOUNCEMENT', 0.03);
  tag(430, 562, 'ANTHROPIC', (c.tc - 0.35) / 0.3, 28); tag(850, 562, 'OPENAI', (c.tc - 0.7) / 0.3, 28);
}, { push: [1, 1.03], focus: [640, 340] });
function su_cablePts() { return [[690, 452], [740, 456], [790, 462], [830, 466], [858, 462]]; }
function su_cable(p) { const P0 = su_cablePts(), n = P0.length - 1, m = p * n; let last = P0[0];
  X.beginPath(); X.moveTo(...P0[0]); for (let i = 1; i <= n; i++) { const k = clamp(m - (i - 1)); if (k <= 0) break; last = [lerp(P0[i - 1][0], P0[i][0], k), lerp(P0[i - 1][1], P0[i][1], k)]; X.lineTo(...last); }
  X.lineWidth = 5; X.lineCap = 'round'; X.strokeStyle = '#7fe8ff'; X.stroke(); X.lineWidth = 2; X.strokeStyle = '#ffffff'; X.stroke(); glow(last[0], last[1], 40, 'rgba(120,230,255,A)', 0.8); return last; }
def('a5_breakout:cable_creep', c => {        // close on the pen's corner: a glowing cable slides under the glass toward the real rack
  su_bgBlur(() => BG.servers(c.t), 820, 400, 2.4, 5);
  su_in(820, 400, 2.4, () => { su_penBack(c.t); su_real(c.t); su_cable(ease(clamp((c.since('broke') + 0.05) / 1.6))); su_penGlass(); }, 640, 330);
}, { push: [1, 1.04], focus: [640, 330] });
def('a5_breakout:alarm', c => {              // a red light spins on top of the real rack; the hall goes red
  const on = c.since('real') > -0.05;
  su_in(905, 330, 1.5, () => { BG.servers(c.t); su_penBack(c.t); su_cable(1); su_penGlass(); su_real(c.t, { red: on }); su_beacon(c.t, on); }, 640, 360);
  if (on) { X.fillStyle = `rgba(180,20,10,${0.1 + 0.08 * Math.sin(c.t * 14)})`; X.fillRect(-300, -300, 1880, 1320); }
}, { push: [1, 1.04], focus: [640, 300] });
def('a5_breakout:pause_sign', c => {         // a hand hangs a PAUSED sign on the glass pen; it swings and settles
  const h = clamp((c.since('pausing') + 0.1) / 0.4), sw = h >= 1 ? Math.sin((c.since('pausing') - 0.3) * 7) * Math.exp(-(c.since('pausing') - 0.3) * 2.2) * 0.12 : 0;
  su_bgBlur(() => BG.servers(c.t), 600, 330, 2.0, 5);
  su_in(600, 330, 2.0, () => { su_penBack(c.t); su_penGlass();
    const sy = lerp(170, 250, ease(h)); X.save(); X.translate(600, sy); X.rotate(sw); line(0, 0, -50, 26, 2, '#555'); line(0, 0, 50, 26, 2, '#555'); rr(-80, 26, 160, 64, 6); fs('#f4efe2', 3); txt(0, 59, 'PAUSED', 38, '#c0392b'); X.restore();
    circ(600, 250, 5); fs('#888', 2);
    const hx = 640, hy = lerp(200, 250, ease(h)) - ease(clamp((c.since('pausing') - 0.35) / 0.4)) * 160; su_hand(760, hy - 120, hx, hy + 30, 0.6, '#3e6a8a'); }, 640, 360);
}, { push: [1, 1.04], focus: [640, 360] });
// a wall with the office door, for Jacob Coxon's exit (the office plate has no door): o.shut 0..1
function su_doorWall(t, shut) { su_bgBlur(() => BG.office(t), 900, 380, 1.6, 6); rr(-100, -100, 620, 900, 0); fs('#d9d5cc', 0); line(520, -100, 520, 900, 4, '#a9a49a'); rr(-100, 740, 620, 30, 0); fs('#9a958b', 0);
  officeDoor(300, 760, 1.3, 1); const w = 192 * 1.3 * (1 - clamp(shut)); if (w > 1) { X.fillStyle = '#2a2520'; X.fillRect(300 + 96 * 1.3 - w, 760 - 300 * 1.3, w, 300 * 1.3); } }
def('a5_breakout:coxon', c => {              // a researcher at a desk closes his laptop; name tag JACOB COXON
  BG.office(c.t); const x = 640, y = 590, s = 0.92, top = 528;
  const cl = ease(clamp((c.tc - 1.5) / 0.6)), lidH = 120 * Math.cos(cl * Math.PI / 2);
  seated([['coxon', { x, y, s, t: c.t, f: 0, eyes: 'down', mouth: 'flat', look: 0, L: [x - 70, top + 4 - lidH * 0.9 * (cl > 0 ? 1 : 0.1)], R: [x + 70, top + 4 - lidH * 0.9 * (cl > 0 ? 1 : 0.1)], elbow: 0.4 }]], () => {
    deskTable(440, 840, top, '#c79a6b'); rr(560, top - 10, 160, 10, 3); fs('#9aa3ad', 2.5);
    if (lidH > 3) { rr(566, top - 10 - lidH, 148, lidH, 4); fs('#6f7782', 2.5); X.save(); X.globalAlpha = 0.6 * (1 - cl); circ(640, top - 10 - lidH / 2, 10); X.fillStyle = '#fff'; X.fill(); X.restore(); } else { rr(560, top - 14, 160, 6, 2); fs('#6f7782', 2); }
    boxCarry(780, top - 28, 0.9); });
  tag(640, 260, 'JACOB COXON', c.since('jacob') / 0.35, 32);
}, { push: [1.35, 1.4], focus: [640, 430] });
def('a5_breakout:coxon_door', c => {         // close: the box on his hip as he walks; the door closes behind him
  su_doorWall(c.t, ease(clamp((c.tc - 0.2) / 1.1)));
  const x = lerp(600, 760, c.u), s = 1.5;
  P('coxon', { x, y: 800, s, t: c.t, f: 1, walk: true, eyes: 'down', mouth: 'flat', pose: 'hold', holdR: (hx, hy) => boxCarry(hx + 10, hy + 4, 1.4) });
}, { push: [1, 1.03], focus: [640, 360] });
def('a5_breakout:race_track', c => {         // two runners on a track, neck and neck, toward a finish line that glows
  sky('#2b3550', '#d9a77a'); X.fillStyle = '#3a4a3a'; X.fillRect(-300, 470, 1880, 300);
  const v = 420, run = 360 + c.tc * v, cam = run - 470, fx = 1500;
  X.save(); X.translate(-cam, 0);
  rr(cam - 300, 330, 1880, 110, 0); fs('#4a5568', 0); for (let i = Math.floor((cam - 300) / 80); i < (cam + 1600) / 80; i++) { circ(i * 80, 350, 16); X.fillStyle = '#2b3243'; X.fill(); rr(i * 80 - 18, 364, 36, 40, 10); X.fill(); }
  rr(cam - 300, 440, 1880, 180, 0); fs('#b5533c', 0); for (const y of [440, 500, 560, 620]) line(cam - 300, y, cam + 1600, y, 3, '#f1e6d8');
  glow(fx, 500, 300, 'rgba(255,240,180,A)', 0.6 + 0.15 * Math.sin(c.t * 5));
  for (let r = 0; r < 7; r++) for (let k = 0; k < 2; k++) { rr(fx - 10 + k * 10, 440 + r * 25, 10, 25, 0); X.fillStyle = (r + k) % 2 ? '#111' : '#fff'; X.fill(); }
  line(fx - 6, 440, fx - 6, 250, 6, '#ddd'); line(fx + 14, 620, fx + 14, 250, 6, '#ddd'); line(fx - 6, 250, fx + 14, 250, 6, '#ddd');
  [['staff', run + 34, 520], ['staff5', run - 4, 596]].forEach(([k, x, y]) => { const s = 0.72, ph = x / (120 * s) * Math.PI * 2, sy = y - 160 * s;
    X.save(); X.globalAlpha = 0.35; for (let i = 0; i < 3; i++) line(x - 70 - i * 18, sy + 20 + i * 26, x - 150 - i * 30, sy + 20 + i * 26, 3, '#f1e6d8'); X.restore();
    shadowAt(x, y, 70); P(k, { x, y, s, t: c.t, f: 1, walk: true, lean: 0.22, eyes: 'dot', mouth: 'flat', L: [x + Math.sin(ph) * 34 * s, sy + 40 * s - Math.cos(ph) * 10 * s], R: [x - Math.sin(ph) * 34 * s, sy + 40 * s + Math.cos(ph) * 10 * s] }); });
  X.restore();
}, { push: [1, 1.03], focus: [640, 420] });
def('a5_breakout:quote_coxon', c => {        // close on Coxon's calm face by the closed door (the engine types the quote card below)
  su_doorWall(c.t, 1);
  P('coxon', { x: 700, y: 610, s: 1.6, t: c.t, f: 0, eyes: 'down', mouth: 'flat', look: 0.1 });
}, { push: [1, 1.04], focus: [700, 230] });

// =====================================================================
// a5_pentagon (Pentagon) {serious}
def('a5_pentagon:corridor', c => {           // the grey corridor; an official walks away down it; tag OCTOBER 2026
  BG.corridor(c.t); const y = 540, x = 640 + Math.sin(c.t) * 2; shadowAt(x, y, 60); P('official', { x, y, s: 0.45, t: c.t, f: 0, walk: false, eyes: 'dot', mouth: 'flat' });
  tag(300, 300, 'OCTOBER 2026', c.tc / 0.15, 32);
}, { push: [1, 1.04], focus: [640, 380] });
def('a5_pentagon:ruling_desk', c => {        // the BLOCKED ruling lies on the table and is pushed aside by a hand
  su_bgBlur(() => BG.pentagon(c.t), 640, 300, 1.6, 7); su_desk(430, '#5d4a3a', '#6e5844');
  const u = ease(clamp((c.tc - 0.55) / 0.9)), dx = -380 * u, rot = -0.04 - 0.18 * u;
  X.save(); X.globalAlpha = 0.3; ell(640 + dx, 560, 230, 26); X.fillStyle = '#000'; X.fill(); X.restore();
  X.save(); X.translate(640 + dx, 420); X.rotate(rot); courtFile(0, 0, 1.3, 'SUPPLY CHAIN RISK', 0); stamp(0, 30, 'BLOCKED', 1, '#c0392b', 64); X.restore();
  const hin = ease(clamp((c.tc - 0.2) / 0.35)), hout = ease(clamp((c.tc - 1.5) / 0.4)), hx = 640 + dx + 200 + 300 * hout + 400 * (1 - hin);
  su_hand(hx + 260, 600, hx, 440, 1.1, '#5d6470');
}, { push: [1, 1.03], focus: [640, 400] });
function su_wallCalPage(x, y, s, month) { wallCal(x, y, s, month, -1); }
def('a5_pentagon:oct_calendar', c => {       // a wall calendar page flips up from SEPTEMBER to OCTOBER
  su_bgBlur(() => BG.pentagon(c.t), 300, 240, 2.0, 6);
  const f = ease(clamp((c.since('october') + 0.05) / 0.5)), x = 640, y = 330, s = 1.25;
  wallCal(x, y, s, 'OCTOBER', -1);
  if (f < 1) { X.save(); X.translate(x, y - 150 * s); X.scale(1, 1 - f); X.translate(-x, -(y - 150 * s)); wallCal(x, y, s, 'SEPTEMBER', -1); X.restore(); }
  circ(x, y - 150 * s - 6, 8); fs('#888', 2.5);
}, { push: [1, 1.04], focus: [640, 330] });
def('a5_pentagon:unplug', c => {             // a hand pulls one plug; the screen showing CLAUDE goes dark, the others stay on
  X.fillStyle = '#aeb4bc'; X.fillRect(-300, -300, 1880, 1320); rr(-300, 580, 1880, 400, 0); fs('#6b7079', 0);
  const pull = ease(clamp((c.since('stopped') - 0.1) / 0.25)), dark = clamp((c.since('stopped') - 0.1) / 0.15);
  const G = []; for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) G.push([170 + k * 240, 90 + r * 160, 210, 120]);
  rr(210, 440, 610, 34, 6); fs('#e8e8e8', 3);
  G.forEach(([x, y, w, h], i) => { const isC = i === 4, px = x + w / 2 + (i < 3 ? -30 : 30), py = 457 + (isC ? pull * 90 : 0), ppx = px + (isC ? pull * 60 : 0);
    X.beginPath(); X.moveTo(x + w / 2, y + h + 10); X.bezierCurveTo(x + w / 2, y + h + 80, ppx, py - 80, ppx, py - 14); X.lineWidth = 5; X.strokeStyle = '#2b2f3a'; X.stroke();
    rr(ppx - 12, py - 16, 24, 26, 4); fs('#3a3f4a', 2.5);
    tv(x, y, w, h, (sx, sy, sw, sh) => { if (isC) { if (dark < 1) { X.save(); X.globalAlpha = 1; const k = 1 - dark; X.fillStyle = '#f4f1ea'; X.fillRect(sx, sy + sh / 2 - sh / 2 * k, sw, sh * k); if (k > 0.5) txt(sx + sw / 2, sy + sh / 2, 'CLAUDE', 40, INK); X.restore(); } }
      else { X.fillStyle = '#12202e'; X.fillRect(sx, sy, sw, sh); X.beginPath(); for (let j = 0; j <= 8; j++) { const yy = sy + sh * 0.7 - Math.sin(j * 0.9 + i + c.t * 0.8) * 20 - j * 4; j ? X.lineTo(sx + 10 + j * (sw - 20) / 8, yy) : X.moveTo(sx + 10, yy); } X.lineWidth = 3; X.strokeStyle = '#5fd0ff'; X.stroke(); } }); });
  const cx = G[4][0] + G[4][2] / 2 + 30; su_hand(cx + 340, 700, cx + 26 + pull * 60, 462 + pull * 90, 1.0, '#5d6470');
}, { push: [1.05, 1.1], focus: [560, 340] });
def('a5_pentagon:bbc_desk', c => {           // the news desk: a calm anchor; tag REPORTED BY THE BBC
  BG.newsdesk(c.t);
  newsTV(0, (x, y, w, h) => txt(x + w / 2, y + h / 2, 'BBC', 34, '#fff')); newsTV(1, (x, y, w, h) => txt(x + w / 2, y + h / 2, 'NEWS', 30, '#fff'));
  newsTV(2, (x, y, w, h) => txt(x + w / 2, y + h / 2, 'BBC', 34, '#fff')); newsTV(3, (x, y, w, h) => txt(x + w / 2, y + h / 2, 'NEWS', 30, '#fff'));
  seated([['anchor', { x: 640, y: 535, s: 0.95, t: c.t, f: 0, eyes: 'dot', mouth: 'flat', L: [600, 482], R: [680, 482], elbow: 0.4, pose: 'nod' }]], su_newsDesk);
  paperSheet(560, 476, 90, 30, 0.05, 0); paperSheet(720, 478, 90, 30, -0.04, 0);
  tag(640, 222, 'REPORTED BY THE BBC', (c.tc - 0.3) / 0.35, 30);
}, { push: [1.15, 1.2], focus: [640, 330] });
function su_planner(x, y, s, head, notes, col = '#fbf7ee') { X.save(); X.translate(x, y); X.scale(s, s); rr(-280, -170, 560, 340, 8); fs(col, 3); rr(-280, -170, 560, 56, 8); fs('#3a3f4a', 3); txt(0, -142, head, 30, '#fff');
  ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].forEach((d, i) => { const bx = -260 + i * 74; rr(bx, -100, 68, 250, 4); fs(null, 2); txt(bx + 34, -84, d, 16, '#555'); if (notes[i]) notes[i].split(' ').forEach((w, j, A2) => txt(bx + 34, 10 + (j - (A2.length - 1) / 2) * 30, w, w.length > 4 ? 17 : 26, notes[i] === 'STOPPED' ? '#c0392b' : '#2b3a6b', 'center', 'Hand')); }); X.restore(); }
def('a5_pentagon:calendar_back', c => {      // a weekly planner: the page flips back one week, to days marked IN USE
  su_bgBlur(() => BG.pentagon(c.t), 640, 300, 1.6, 7); su_desk(470, '#5d4a3a', '#6e5844');
  const f = ease(clamp((c.since('until') + 0.05) / 0.6)), x = 640, y = 330, s = 1.0;
  su_planner(x, y, s, 'THIS WEEK', ['', '', '', 'STOPPED', '', '', '']);
  if (f > 0) { const top = y - 170 * s; X.save(); X.translate(x, top); X.scale(1, f); X.translate(-x, -top); su_planner(x, y, s, 'THE WEEK BEFORE', ['IN USE', 'IN USE', 'IN USE', 'IN USE', 'IN USE', '', ''], '#f4efe2'); X.restore(); }
  for (const k of [-180, -60, 60, 180]) { circ(x + k, y - 170 * s, 9); fs('#888', 2.5); }
}, { push: [1, 1.04], focus: [640, 330] });
def('a5_pentagon:map_iran', c => {           // a plain map of the Gulf region; the coast of Iran is traced; tag REPORTED (no explosions)
  BG.maps('gulf', c.t);
  const pts = [[360, 40], [520, 60], [700, 150], [820, 230], [1000, 300], [1300, 260]], u = ease(clamp(c.tc / 1.6)), n = (pts.length - 1) * u;
  X.save(); X.setLineDash([12, 10]); X.beginPath(); X.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) { const k = clamp(n - (i - 1)); if (k <= 0) break; X.lineTo(lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)); } X.lineWidth = 4; X.strokeStyle = '#7a6a4a'; X.stroke(); X.restore();
  X.save(); X.globalAlpha = clamp((c.since('iran') + 0.6) / 0.4); txt(700, 90, 'IRAN', 40, '#4f6b3e'); X.restore();
  tag(300, 470, 'REPORTED', (c.tc - 0.2) / 0.35, 32);
}, { push: [1, 1.05], focus: [640, 300] });
