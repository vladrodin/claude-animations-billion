// Billion Counter kit B TEST (26 Nov 2026): the host OUTSIDE the scene. Owner's idea after the place-kit demo: "the billion
// counter [host] not be in the scene, but outside of it and explain outside of it, like if the scene was a whole board ... he is
// made way bigger and different animation that shows him explaining outside."
// A place (places.js drawPlace) is drawn as a BOARD: a card taped on the sketchbook page (paper border, marker outline, soft
// shadow, two strips of tape). The host stands outside it, much bigger (waist-up), and presents it. The board's cast and life keep
// playing inside. Four test shots:
//   1  host big on the left, points into a smaller board on the right (bank, the vault opens, a tag writes on)
//   2  host behind the board, leaning over its top edge, hands on the edge, looking down at the trading floor (the board flips)
//   3  host in front of a board that fills the frame, presents it, then the camera pushes into the board (host slides out, nearer
//      to the lens: parallax)
//   4  host on the right, summons the board (it flies in from the left and lands), then draws a marker circle round someone in it
// Not a channel video: a test page (no voice; the host's mouth moves on his lines as a stand-in). Shared kit files are not edited;
// helpers that may become kit features are marked PROPOSAL.
const VO = {};
const T1 = 5.6, T2 = 11.2, S3A = T2 + 0.24, T3 = 17.4, S4A = T3 + 0.24, END = 23.5;
// shift a list of [local time, ...] keys or [start, end] windows to page time
const atT = (a, L) => L.map(k => k.length === 2 && typeof k[1] === 'number' ? [k[0] + a, k[1] + a] : [k[0] + a, ...k.slice(1)]);
const SHOTS = [['s1', 0, T1], ['s2', T1, T2], ['slide1', T2, S3A], ['s3', S3A, T3], ['slide2', T3, S4A], ['s4', S4A, END]];

// ---------- PROPOSAL: the board (a place drawn as a card on the page) ----------
// CROP: the part of a place's page that goes on the board (the room panel, without the spiral and the page margins)
const CROP = [60, 140, 1800, 800];
// a board B = { x, y, w, rot, k }: top-left (x, y) and width w of the picture on the page, a slight tilt, a scale kick k about its centre
const bS = B => B.w / CROP[2], bH = B => CROP[3] * bS(B);
// a point of the place's own page -> the page the board sits on
function bmap(B, px, py) { const s = bS(B), w = B.w, h = bH(B), k = B.k || 1, r = B.rot || 0, lx = ((px - CROP[0]) * s - w / 2) * k, ly = ((py - CROP[1]) * s - h / 2) * k;
  return [B.x + w / 2 + lx * Math.cos(r) - ly * Math.sin(r), B.y + h / 2 + lx * Math.sin(r) + ly * Math.cos(r)]; }
// draw the board: shadow, paper border, the place (paint(q) draws in the place's own page coordinates, clipped to the picture),
// a marker outline round the card and a fine line round the picture, two strips of tape at the top corners
function drawBoard(c, B, paint) { const s = bS(B), w = B.w, h = bH(B), m = Math.max(10, 18 * s / 0.7);
  c.save(); c.translate(B.x + w / 2, B.y + h / 2); c.rotate(B.rot || 0); if (B.k) c.scale(B.k, B.k); c.translate(-w / 2, -h / 2);
  c.save(); c.shadowColor = 'rgba(70,50,30,0.32)'; c.shadowBlur = 40; c.shadowOffsetX = 14; c.shadowOffsetY = 20; c.fillStyle = '#FFFDF7'; c.fillRect(-m, -m, w + 2 * m, h + 2 * m); c.restore();
  c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.scale(s, s); c.translate(-CROP[0], -CROP[1]); paint(c); c.restore();
  mshape(c, q => q.rect(-m, -m, w + 2 * m, h + 2 * m), null, { seed: 501, lw: 5 });
  mshape(c, q => q.rect(0, 0, w, h), null, { seed: 502, lw: 2.4 });
  for (const [tx, ang, sd] of [[8, -0.62, 503], [w - 8, 0.62, 504]]) { c.save(); c.translate(tx, -m + 4); c.rotate(ang); c.globalAlpha = 0.78;
    mshape(c, q => q.rect(-62, -22, 124, 44), PB.marigold, { seed: sd, lw: 2, dx: 0, dy: 0 }); c.restore(); }
  c.restore(); }

// ---------- PROPOSAL: big-host helpers ----------
// the host's mouth on a stand-in line (no voice in this test): open/close on twos inside each [start, end] window
function talkAt(t, wins) { for (const [a, b] of wins) if (t >= a && t < b) { const tt = twos(t); return 0.2 + 0.55 * Math.abs(Math.sin(tt * 13.1) * Math.sin(tt * 4.7 + 1.3)); } return 0; }
function talkWt(t, wins) { let w = 0; for (const [a, b] of wins) w = Math.max(w, Math.min(clamp((t - a + 0.1) / 0.25), clamp((b + 0.15 - t) / 0.25))); return ease(w); }
// a shoulder of the host on the page (side 'l' | 'r'; the rig's slim build, sy = breathing scale)
const shoulderOf = (o, side, sy = 1) => [o.x + (o.f || 1) * (side === 'r' ? 1 : -1) * 0.112 * o.H, o.y + (-0.596 * o.H + (o.hop || 0)) * sy];
// one arm's pose target reaching toward a page point (tx, ty), as far as `reach` (units of H; the arm is 0.29 long)
function aimAt(o, side, tx, ty, reach = 0.27) { const f = o.f || 1, [sx, sy] = shoulderOf(o, side), dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1, L = Math.min(reach * o.H, d);
  return [f * dx / d * L / o.H, dy / d * L / o.H]; }
// the exact pose target that puts one hand on a page point (for tracing), with breathing (sy) taken out
function handTo(o, side, hx, hy, sy) { const f = o.f || 1, k = side === 'r' ? 1 : -1; return [(f * (hx - o.x) - k * 0.112 * o.H) / o.H, ((hy - o.y) / sy - (-0.596 * o.H + (o.hop || 0))) / o.H]; }
// the big host: lean (body tilt about the feet, toward where he faces), arms-only redraw for arms that come in front of the board
function bigHost(c, o, t, wins, opt = {}) { const tc = twos(t), w = talkWt(t, wins), F = hostFig({ ...o, talk: talkAt(t, wins) }, tc, 1, w);
  if (opt.armsOnly) { F.parts = F.parts.slice(F.armStart).filter(p => !opt.side || p.g === 'arm' + opt.side || p.g === 'hand' + opt.side); F.armStart = 0; F.feats = F.feats.filter(ft => ft.prop); }
  const a0 = BOIL_AMP; BOIL_AMP = a0 * Math.min(1, 440 / o.H); drawFig(c, F, PB, 5); BOIL_AMP = a0; }   // the big host boils no more than a host at scene size
// new poses for presenting from outside (bigger than inside a place): both hands on a board's top edge; a wide "look at THIS"
POSE.ledge = { l: [-0.22, 0.0, 'open'], r: [0.22, 0.0, 'open'] };
POSE.bigshow = { l: [-0.1, -0.24, 'open'], r: [0.26, -0.1, 'open'] };
POSE.summon = { l: [-0.03, 0.28, 'fist'], r: [0.27, -0.06, 'open'] };

// ---------- shot 1: host big on the left, a smaller board on the right ----------
const B1 = { x: 800, y: 250, w: 1060, rot: -0.012 };
const HO1 = { x: 400, y: 1520, H: 1300, f: 1 };
const VAULT1 = bmap(B1, 1590, 430);
POSE.s1aim = { l: POSE.hang.l, r: [...aimAt(HO1, 'r', ...VAULT1, 0.24), 'point'] };   // the finger stops at the board's edge, pointing in
const K1 = [[0, 'smirk', 'present'], [2.1, 'excited', 's1aim'], [3.9, 'grin', 'pointup']], W1 = [[0.2, 2.0], [4.0, 5.3]];
function shot1(c, t) { const d = t, tc = twos(t); paperB(c, 11); spiral(c);
  drawBoard(c, B1, q => { drawPlace(q, 'bank', t, { name: 'FIRST BANK', vault: E((d - 2.4) / 0.8) }, {
      far: cc => castFig(cc, 'banker', { x: 780, y: 860, H: 430, f: 1, expr: 'smirk', pose: 'hips', look: 0.5 }, 61, tc),
      near: cc => castFig(cc, 'intern', { x: 1150, y: 915, H: 440, f: 1, ...act([[0, 'thinking', 'chin'], [2.8, 'shocked', 'whoa']], tc), look: 0.6 }, 62, tc) });
    arrowTag(q, t, 3.0, [1180, 250], [1520, 400], 'the vault', { size: 70 }); });
  const lean = 0.05 * E((d - 2.1) / 0.4) * (1 - E((d - 3.9) / 0.4));
  bigHost(c, { ...HO1, ...act(K1, tc), rot: lean, look: d < 3.9 ? 0.6 : 0.1 }, t, W1); }

// ---------- shot 2: host behind the board, leaning over its top edge ----------
const B2 = { x: 235, y: 430, w: 1451, rot: 0.006 };
const HO2 = { x: 1010, y: 941, H: 860, f: 1 }, FLIP2 = T1 + 2.6;
POSE.s2pt = { l: POSE.ledge.l, r: [...aimAt(HO2, 'r', ...bmap(B2, 960, 400), 0.26), 'point'] };
const K2 = atT(T1, [[0, 'grin', 'ledge'], [2.65, 'excited', 'ledge'], [3.5, 'laughing', 's2pt']]), W2 = atT(T1, [[0.3, 2.3], [3.7, 5.2]]);
function shot2(c, t) { const d = t - T1, tc = twos(t); paperB(c, 12); spiral(c);
  const hop = -46 * Math.max(0, Math.sin(clamp((d - 2.62) / 0.42) * Math.PI)), tilt = 0.05 * Math.sin(d * 1.3) * (d < 2.6 ? 1 : 0.4);
  const ho = { ...HO2, ...act(K2, tc), hop, rot: tilt, look: d < 2.6 ? -0.35 : (d < 3.5 ? 0 : -0.2) };
  bigHost(c, ho, t, W2);                                                               // behind the board
  exclaim(c, t, FLIP2 + 0.05, HO2.x + 250, 215, '!', { until: FLIP2 + 1.3, size: 90 });   // he jumps at the flip (the face's own ! would leave the frame)
  drawBoard(c, B2, q => drawPlace(q, 'trading', t, { label: 'VALUE', tv: 'NEWS', door: 'EXIT', board: d < 2.6 ? '$18B' : '$61.5B', flipAt: FLIP2, tone: d < 2.6 ? 'red' : 'green' }, {
    near: cc => { castFig(cc, 'banker', { x: 1040, y: 912, H: 440, f: -1, ...act([[0, 'cringe', 'cringe'], [FLIP2 + 0.2, 'excited', 'cheer']], tc), look: 0.4 }, 71, tc);
      castFig(cc, 'engineer', { x: 1330, y: 912, H: 440, f: -1, ...act([[0, 'thinking', 'chin'], [FLIP2 + 0.35, 'excited', 'cheer']], tc), look: 0.4 }, 72, tc); } }));
  c.save(); c.beginPath(); c.rect(-W, -H, 3 * W, H + B2.y + 30); c.clip(); bigHost(c, ho, t, W2, { armsOnly: true }); c.restore();   // his hands rest over the edge
  if (d >= 3.55) bigHost(c, ho, t, W2, { armsOnly: true, side: 'r' }); }             // the pointing arm reaches over the board, in front

// ---------- shot 3: host in front of a full-frame board, then the camera pushes into the board ----------
const B3 = { x: 80, y: 110, w: 1760, rot: -0.004 };
const HO3 = { x: 330, y: 1330, H: 1000, f: 1 };
const POD3 = bmap(B3, 1380, 480);
POSE.s3aim = { l: POSE.hang.l, r: [...aimAt(HO3, 'r', ...POD3), 'point'] };
const K3 = atT(S3A, [[0, 'excited', 'bigshow'], [1.7, 'grin', 's3aim'], [2.9, 'smirk', 'summon']]), W3 = atT(S3A, [[0.2, 1.5], [1.8, 2.8], [3.0, 3.8]]);
// the push: wide (slow drift) -> into the podium at the 'medium' framing of the place (page zoom / board scale)
const FM3 = frameOf('stage', 'medium', 'podium'), IN3 = [FM3[0] / bS(B3), ...bmap(B3, FM3[1], FM3[2])];
function cam3(d) { const k = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p), lerp(a[2], b[2], p)], A = [1.0, 960, 540], A2 = [1.03, 940, 545], B = IN3, B2 = [IN3[0] * 1.03, IN3[1] + 10, IN3[2]];
  let z, fx, fy; if (d < 3.0) [z, fx, fy] = k(A, A2, E(d / 3.0)); else if (d < 4.7) [z, fx, fy] = k(A2, B, E((d - 3.0) / 1.7)); else [z, fx, fy] = k(B, B2, E((d - 4.7) / (T3 - S3A - 4.7)));
  const hw = W / 2 / z, hh = H / 2 / z; return [z, clamp(fx, hw, W - hw), clamp(fy, hh, H - hh)]; }
function shot3(c, t) { const d = t - S3A, tc = twos(t), [z, fx, fy] = cam3(d);
  const a0 = BOIL_AMP; BOIL_AMP = a0 / z;                                              // a closer camera boils no more on screen
  withCam(c, [z, fx, fy], q => { paperB(q, 13); spiral(q);
    drawBoard(q, B3, p => drawPlace(p, 'stage', t, { screen: 'DEMO DAY', logo: 'KEYNOTE', crowd: true }, {
      far: cc => castFig(cc, 'founder', { x: 1380, y: 880, H: 450, f: -1, ...act([[0, 'excited', 'present'], [S3A + 2.2, 'grin', 'wave']], tc), look: 0.5 }, 81, tc) })); });
  const zh = 1 + (z - 1) * 1.7;                                                       // the host is nearer the lens: he grows and slides out faster
  withCam(c, [zh, fx, fy], q => bigHost(q, { ...HO3, ...act(K3, tc), rot: 0.045 * E((d - 1.7) / 0.4) * (1 - E((d - 2.9) / 0.4)), look: d < 1.7 ? 0.2 : 0.6 }, t, W3)); BOIL_AMP = a0; }

// ---------- shot 4: the board flies in, the host circles someone on it ----------
const B4 = { x: 120, y: 330, w: 1180, rot: -0.015 }, HO4 = { x: 1640, y: 1510, H: 1250, f: -1 };
const FOUND4 = [1660, 895, 410], LAND4 = 0.75;
function board4(d) { const p = clamp((d - 0.3) / (LAND4 - 0.3)), e = 1 - Math.pow(1 - p, 3);
  return { ...B4, x: lerp(-1450, B4.x, e), rot: lerp(-0.09, B4.rot, d < LAND4 ? e : springIn(d - LAND4) ), k: d < LAND4 ? 1 : kick(d - LAND4) }; }
const C4 = (() => { const B = B4, [cx, cy] = bmap(B, FOUND4[0], FOUND4[1] - FOUND4[2] * 0.5), s = bS(B); return { cx, cy, rx: 0.34 * FOUND4[2] * s, ry: 0.6 * FOUND4[2] * s, t0: 1.6, dur: 1.1 }; })();
// the ring starts on its right side (nearest the host) and runs round clockwise, so his hand crosses the body, not the face
const RING4 = (() => { const r = rng(23), P = []; for (let i = 0; i <= 80; i++) { const a = -0.7 + i / 80 * Math.PI * 2.15; P.push([C4.cx + Math.cos(a) * (C4.rx + r() * 8), C4.cy + Math.sin(a) * (C4.ry + r() * 6)]); } return P; })();
const K4 = atT(S4A, [[0, 'smirk', 'hips'], [0.15, 'excited', 'summon'], [1.15, 'grin', 'trace'], [2.9, 'excited', 's4aim'], [3.9, 'grin', 'chest']]), W4 = atT(S4A, [[0.0, 0.9], [4.0, 5.6]]);
POSE.s4aim = { l: POSE.hang.l, r: [...aimAt(HO4, 'r', C4.cx + C4.rx + 75, C4.cy + 10, 0.29), 'point'] };   // points from just outside the ring, never over the face
function shot4(c, t, mv) { const d = t - S4A, tc = twos(t), B = board4(d);
  paperB(c, 14); spiral(c);
  const paintB = (q, Bq) => drawBoard(q, Bq, p => drawPlace(p, 'street', t, { signs: ['CAFE', 'BANK', 'BOOKS'] }, {
    near: cc => { castFig(cc, 'intern', { x: 760, y: 905, H: 430, f: 1, ...act([[0, 'excited', 'present']], tc), look: 0.5, talk: 0 }, 91, tc);
      castFig(cc, 'founder', { x: FOUND4[0], y: FOUND4[1], H: FOUND4[2], f: -1, ...act([[0, 'thinking', 'chin'], [S4A + 2.9, 'shocked', 'whoa']], tc), look: 0.5 }, 92, tc); } }));
  // PROPOSAL: while the board flies (up to ~6,000 px/s) it smears itself along its path (10 copies over 1/120 s), like pageSlide,
  // so the 4 motion-blur subframes do not strobe into separate ghosts
  const vx = (board4(d + 1 / 240).x - B.x) * 240;
  if (Math.abs(vx) > 600) { const L = layer(), q = L.getContext('2d'); q.setTransform(c.getTransform()); paintB(q, B); const sc = c.getTransform().a; c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < 10; i++) { c.globalAlpha = 1 / (i + 1); c.drawImage(L, -vx * sc * i / 1200, 0); } c.restore(); }
  else paintB(c, B);
  // the marker circle on the board, drawn by the host's pen
  const p = since(t, S4A + C4.t0, C4.dur), n = Math.max(1, Math.floor(RING4.length * E(p))), tip = RING4[Math.min(RING4.length - 1, n - 1)];
  if (p > 0) strokePart(c, RING4, E(p), PB.coral, 10);
  swipeLabel(c, t, S4A + 3.0, C4.cx - 150, C4.cy - C4.ry - 40, 'THE FOUNDER', { size: 46, rot: -0.04 });
  // the tracing hand: it holds the pen 0.065 H back from the tip, along the line from the shoulder
  const L = life(1, tc, talkWt(t, W4)), [sx, sy] = shoulderOf(HO4, 'r', L.sy), ux = tip[0] - sx, uy = tip[1] - sy, ul = Math.hypot(ux, uy) || 1, back = Math.min(0.065 * HO4.H, ul * 0.5);
  POSE.trace = { l: POSE.hang.l, r: [...handTo(HO4, 'r', tip[0] - ux / ul * back, tip[1] - uy / ul * back, L.sy), 'fist'] };
  const tracing = d >= 1.15 && d < 2.9, o = { ...HO4, ...act(K4, tc), look: d < 3.9 ? 0.7 : -0.1 };
  if (tracing) o.rot = -L.rot;                                                       // hold still while drawing so the hand stays on the ring
  else o.rot = -0.05 * E((d - 2.9) / 0.4) * (1 - E((d - 3.9) / 0.4));
  bigHost(c, o, t, W4);
  // the marker in his fist, drawn on top of the hand: a dark barrel from the fist to a coral tip on the ring (fades in/out with the trace pose)
  const pen = E((d - 1.2) / 0.3) * (1 - E((d - 2.9) / 0.25));
  if (pen > 0) { const hx = tip[0] - ux / ul * back, hy = tip[1] - uy / ul * back, nx = ux / ul, ny = uy / ul, a0 = [hx - nx * 34, hy - ny * 34], a1 = [lerp(hx, tip[0], 0.78), lerp(hy, tip[1], 0.78)];
    c.save(); c.globalAlpha = pen; mshape(c, q => { q.moveTo(...a0); q.lineTo(...a1); }, null, { seed: 610, lw: 24, ink: PB.ink }); mshape(c, q => { q.moveTo(...a0); q.lineTo(...a1); }, null, { seed: 611, lw: 15, ink: PB.lavender });
    mshape(c, q => { q.moveTo(...a1); q.lineTo(...tip); }, null, { seed: 612, lw: 16, ink: PB.coral }); c.restore(); } }

// ---------- cameras ----------
const MV = {
  s1: { a: [1.0, 940, 540], b: [1.045, 1000, 528] },                                       // slow push + pan toward the board
  s2: { a: [1.1, 1010, 420], b: [1.03, 960, 560], whip: 1, hand: 1.5 },                    // whip in on his face, tilt down to the board
  s4: { a: [1.0, 960, 540], b: [1.05, 1050, 560], hand: 1.5, hits: [[S4A + LAND4, 10]] },  // handheld, shake as the board lands
};
const SHOT1 = SHOTS[0], SHOT2 = SHOTS[1], SHOT3 = SHOTS[3], SHOT4 = SHOTS[5];
const view1 = (c, t) => drawShot(c, MV.s1, SHOT1, t, q => shot1(q, t));
const view2 = (c, t) => drawShot(c, MV.s2, SHOT2, t, q => shot2(q, t));
const view3 = (c, t) => shot3(c, t);
const view4 = (c, t) => drawShot(c, MV.s4, SHOT4, t, q => shot4(q, t));
function frame(c, t) { const sh = shotAt(SHOTS, t)[0];
  if (sh === 's1') view1(c, t); else if (sh === 's2') view2(c, t); else if (sh === 's3') view3(c, t); else if (sh === 's4') view4(c, t);
  else if (sh === 'slide1') pageSlide(c, (t - T2) / 0.24, a => view2(a, T2 - 0.001), b => view3(b, S3A));
  else if (sh === 'slide2') pageSlide(c, (t - T3) / 0.24, a => view3(a, T3 - 0.001), b => view4(b, S4A)); }
// a small test label top-left for the first 2.4 s of each shot (overlay, sharp)
const LABELS = [[0, 'TEST 1 · HOST OUTSIDE, POINTING IN'], [T1, 'TEST 2 · LEANING OVER THE BOARD'], [S3A, 'TEST 3 · IN FRONT, THEN PUSH IN'], [S4A, 'TEST 4 · BOARD FLIES IN, HE CIRCLES']];
function overlay(c, t) { for (const [a, s] of LABELS) if (t >= a && t < a + 2.4) { c.save(); c.globalAlpha = Math.min(1, (a + 2.4 - t) / 0.25);
  swipeLabel(c, t, a + 0.1, 70, 92, s, { size: 34, col: PB.mint, rot: -0.02, seed: 300 }); c.restore(); } }
function draw(t) { drawVideo(X, t, { shots: SHOTS, frame, overlay, sharp: ['slide1', 'slide2'], boil: BOIL_CALM }); }
function events() { return { events: [
  [3.0, SND.write, -10], [3.12, SND.badge, -10],                                                        // shot 1: the tag
  [T1 - 0.02, SND.swoosh, -8], [FLIP2, 'coin-slide', -10], [FLIP2 + 0.05, SND.pop, -10],                 // shot 2: whip, the board flips, he jumps
  [T2 - 0.02, SND.slide, -8], [S3A + 3.0, 'whoosh-air', -10],                                            // shot 3: the push in
  [T3 - 0.02, SND.slide, -8], [S4A + 0.3, 'whoosh-fast', -8], [S4A + LAND4, SND.stamp, -12],             // shot 4: the board flies in and lands
  [S4A + C4.t0, SND.write, -6], [S4A + 3.0, SND.badge, -10]],
  beds: [['office-ambience', 0, T1, -24], ['crowd-talking', T1, T2, -24], ['crowd-talking', T2, T3, -26], ['road-traffic', T3, END, -24]] }; }
