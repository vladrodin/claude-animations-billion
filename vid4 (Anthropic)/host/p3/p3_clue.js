// Part 3 block G: CLUE (p3_clue.js, prefix cl3). The host's clue page, continued from Part 2's p2_clue.js (approved 27 Nov; NOT loaded in
// Part 3: what this block needs from it is copied here with the cl3 prefix, exactly as p2_clue.js copied Part 1's). Edit ONLY this file.
//   OPEN_OLD      the page the opening page turn lifts away = Part 2's last frame (p2 brake_bag at 98.789, 1 ms before Part 2's END
//                 98.79): camera MOVE.hand([1.64, 1235, 440], { hand: 1.2 }); the host at x 840, H 640, facing us (look 0.15), smirk,
//                 right arm pointing at box 2's bags, the marker hanging from that fist; box 1 = 1. THE RULE + $$$ tag + DATA/CHIPS bars +
//                 coral loop; box 2 = 2. THE BRAKE + pulled lever + teal arc arrow + 2 money bags; boxes 3-5 empty
//   clue_page3    the full page (as Part 2's clue_page2 framed it, panning right with the writing), the host in Part 2's end pose. "Clue":
//                 finger up, then he jabs a point at empty box 3 and holds it, smirking at it, through "three."; steps over onto his toes
//                 and WRITES "3. THE RENT" walking along it (nib on the ink head; "3." in the pause after "three.", THE on "The", RENT on
//                 "companies that")
//   cloud_doodle  closer (Part 2's brake_bag framing: his head, his pointing hand and boxes 1-4). He steps back to his mark and turns to
//                 us while, in box 3, a cloud doodle draws on ("sell"), the company pie pops in ("Anthropic"), a RENT DUE sign pops up
//                 ("computing"); the cloud holds up a coin and flips it into the sign's slot: coin-ding in the pause after "computing"
//                 (the block's big beat), the sign jiggles, he glances at it, eyebrows up. "buy": he rises onto his toes and grin-points at
//                 the cloud, which reaches over, takes the pie's marigold slice and tucks it under its arm ("slice"); happy hop on
//                 "company"; he looks to us, eyebrow up, then grins; the cloud winks. Its last frame (100.12) is the start of Part 4.
// No emotion sounds (he talks through the block). Every time comes from the voice (T / wd / V0 / V1); the OPEN_OLD constants are Part 2's.
const CP = { x: 840, y: 930, H: 640 };   // the host's mark. Unprefixed on purpose: chk.js reads CP for views whose drawing calls *cluePage*
const cl3BOX = [0, 1, 2, 3, 4].map(i => [1000, 280 + i * 124, 760, 104]);
const cl3TS = 54, cl3TX = 1060, cl3NIB_D = 195, cl3PEN_L = 0.075, cl3HR = 0.037;   // as Parts 1-2: the host walks cl3NIB_D px left of the nib
const cl3T1 = '1. THE RULE', cl3TY1 = 352, cl3T2 = '2. THE BRAKE', cl3TY2 = 476, cl3T3 = '3. THE RENT', cl3TY3 = 600;   // box baselines (box top + 72)
const cl3CIRC = [1612, 320, 112, 60];                                                // Part 1's coral loop round DATA / CHIPS

// prefix widths of a line in its font (measured once in the page; node has no canvas: an estimate there, nothing is drawn in node)
const cl3TW = {};
function cl3TxtW(c, s) { if (cl3TW[s]) return cl3TW[s]; const real = !!(c && c.measureText); if (real) { c.save(); c.font = `${cl3TS}px "Marker Felt"`; }
  const P = [...Array(s.length + 1)].map((_, i) => real ? c.measureText(s.slice(0, i)).width : i * cl3TS * 0.5); if (real) { c.restore(); cl3TW[s] = P; } return P; }

// ---------- the page as Parts 1-2 left it (same seeds and order as p2_clue.js cl2Base, everything settled) ----------
function cl3PriceTag(c, x, y) { const hx = x + 26, hy = y + 16;                                  // the $$$ tag at rest on RULE's E
  mshape(c, p => { p.moveTo(x + 2, y); p.quadraticCurveTo(x + 18, y + 12, hx, hy); }, null, { seed: 1730, lw: 2.4 });
  c.save(); c.translate(hx, hy);
  mshape(c, p => { p.moveTo(-20, 16); p.lineTo(-10, 2); p.lineTo(10, 2); p.lineTo(20, 16); p.lineTo(20, 62); p.lineTo(-20, 62); p.closePath(); }, '#FFF6D8', { seed: 1731, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, p => p.arc(0, 9, 3.5, 0, 7), null, { seed: 1732, lw: 2 }); mtext(c, '$$$', 0, 46, 20, PB.coral, { seed: 1733 }); c.restore(); }
function cl3Base(c) { paperB(c, 6); spiral(c); header(c, 1e3, 0, 'THE CLUES', { size: 56, x: 1030, y: 230, seed: 1701 });
  cl3BOX.forEach(([x, y, w, h], i) => clueBox(c, x, y, w, h, i + 1, { num: true }));
  mtext(c, cl3T1, cl3TX, cl3TY1, cl3TS, null, { seed: 1702, align: 'left' });                    // 1. THE RULE
  cl3PriceTag(c, cl3TX + cl3TxtW(c, cl3T1)[cl3T1.length] + 2, cl3TY1 - 34);
  strokePart(c, densify([[1510, 372], [1700, 372]], 10), 1, PB.ink, 4);                          // the bars' base line
  for (const [x, col, s, lab] of [[1530, PB.teal, 1710, 'DATA'], [1620, PB.coral, 1714, 'CHIPS']]) { mshape(c, q => q.rect(x, 300, 60, 70), col, { seed: s, dx: 2, dy: 1 });
    c.save(); c.translate(x + 30, 352); mtext(c, lab, 0, 0, 17, '#FFFFFF', { seed: s + 3 }); c.restore();
    c.save(); c.translate(x + 30, 323); mtext(c, '$', 0, 0, 25, '#FFFFFF', { seed: s + 2 }); c.restore(); }
  strokePart(c, circlePts(...cl3CIRC, 1720), 1, PB.coral, 9); }

// ---------- box 2 as Part 2 left it: 2. THE BRAKE, a pulled brake-lever doodle, an arc arrow over it, two money bags (p2_clue.js) ----------
// Part 2's clock (its timeline.js, Kai v2.3 30 Nov), as constants: Part 2 is not loaded here. Long past in Part 3, so box 2 is settled.
const cl3P2K = { w0: 91.92, w1: 93.0109090909091, lev: 95.7, in1: 95.79, hop1: 96.87, in2: 97.8, hop2: 97.92, land2: 98.5 };   // 30 Nov: Part 2 on the v2.3 voice (its cl2CK, read from p2 in node; each +20.981 s, same takes)
const cl3LV = [1503, 496], cl3LVL = 34, cl3LVA = -0.75;                                 // the lever's pivot, length, angle (pulled back)
const cl3A0 = [1417, 502], cl3AC = [1487, 398], cl3A1 = [1605, 494], cl3A2 = [1655, 502], cl3A3 = [1713, 502], cl3BAG = 0.6, cl3HOP = 0.42, cl3SKIP = 0.16;
const cl3Arc = s => [(1 - s) * (1 - s) * cl3A0[0] + 2 * s * (1 - s) * cl3AC[0] + s * s * cl3A1[0], (1 - s) * (1 - s) * cl3A0[1] + 2 * s * (1 - s) * cl3AC[1] + s * s * cl3A1[1]];
const cl3ARC = [...Array(41)].map((_, i) => cl3Arc(i / 40));
function cl3Lever(c, tc, t0) { if (tc < t0) return; const [x, y] = cl3LV, g = E(since(tc, t0 + 0.08, 0.12)), L = cl3LVL * Math.max(0.05, g), tip = [x + Math.sin(cl3LVA) * L, y - Math.cos(cl3LVA) * L];
  popIn(c, tc, t0, x, y + 2, cc => mshape(cc, q => q.rect(-28, -4, 56, 8), PB.legs, { seed: 1761, dx: 2, dy: 1, lw: 2.6 }), { dur: 0.2 });
  if (g > 0) mshape(c, q => capsule(q, x, y, tip[0], tip[1], 5.5, 4.5), '#C9CED6', { seed: 1762, dx: 1, dy: 1, lw: 2.8 });
  popIn(c, tc, t0 + 0.2, x + Math.sin(cl3LVA) * cl3LVL, y - Math.cos(cl3LVA) * cl3LVL, cc => mshape(cc, q => q.arc(0, 0, 10, 0, 7), PB.coral, { seed: 1763, dx: 1, dy: 1, lw: 2.8 })); }
function cl3BagAt(tc, tIn, tHop, tShove) { if (tc < tIn) return null;
  if (tc < tHop) return { x: cl3A0[0], y: cl3A0[1], rot: 0, sx: 1, sy: 1, q: pop(since(tc, tIn, 0.3)) };
  const d = tc - tHop;
  if (d < cl3HOP) { const s = d / cl3HOP, [x, y] = cl3Arc(s); return { x, y, rot: -0.2 * Math.cos(s * Math.PI), sx: 0.94, sy: 1.08, q: 1 }; }
  if (d < cl3HOP + cl3SKIP) { const u = (d - cl3HOP) / cl3SKIP; return { x: lerp(cl3A1[0], cl3A2[0], u), y: lerp(cl3A1[1], cl3A2[1], u) - Math.sin(u * Math.PI) * 12, rot: 0.2 * (1 - u), sx: 0.96, sy: 1.05, q: 1 }; }
  const dl = d - cl3HOP - cl3SKIP, sy = 1 - 0.2 * Math.exp(-9 * dl) * Math.cos(16 * dl);
  if (tShove == null || tc < tShove) return { x: cl3A2[0], y: cl3A2[1], rot: 0, sx: 2 - sy, sy, q: 1 };
  const ds = tc - tShove; return { x: lerp(cl3A2[0], cl3A3[0], snapOut(clamp(ds / 0.22))), y: cl3A2[1], rot: 0.18 * Math.exp(-7 * ds) * Math.sin(20 * ds), sx: 2 - sy, sy, q: 1 }; }
function cl3MoneyBag(c, s, seed) { c.save(); c.scale(s, s);
  mshape(c, q => { q.moveTo(-8, -40); q.quadraticCurveTo(-24, -51, -11, -55); q.quadraticCurveTo(0, -50, 11, -55); q.quadraticCurveTo(24, -51, 8, -40); q.closePath(); }, '#D9B98A', { seed, dx: 1, dy: 1, lw: 2.6 / s });
  mshape(c, q => { q.moveTo(-24, 0); q.bezierCurveTo(-40, -10, -30, -34, -9, -40); q.lineTo(9, -40); q.bezierCurveTo(30, -34, 40, -10, 24, 0); q.closePath(); }, '#D9B98A', { seed: seed + 1, dx: 2, dy: 1, lw: 2.6 / s });
  mshape(c, q => q.rect(-12, -44, 24, 7), PB.coral, { seed: seed + 2, dx: 1, dy: 1, lw: 2.2 / s });
  mtext(c, '$', 0, -9, 24, null, { seed: seed + 3 }); c.restore(); }
function cl3DrawBag(c, b, seed) { if (!b || b.q <= 0) return; c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.scale(b.q * b.sx, b.q * b.sy); cl3MoneyBag(c, cl3BAG, seed); c.restore(); }
function cl3Box2(c, tc) { const k = cl3P2K;
  writeOn(c, tc, k.w0, cl3T2, cl3TX, cl3TY2, cl3TS, null, { rate: cl3T2.length / (k.w1 - k.w0), seed: 1752, align: 'left' });
  cl3Lever(c, tc, k.lev);
  if (tc >= k.hop1) { const s = clamp((tc - k.hop1) / cl3HOP); strokePart(c, cl3ARC, s, PB.teal, 5);
    if (s >= 1) { const a = Math.atan2(cl3A1[1] - cl3AC[1], cl3A1[0] - cl3AC[0]);
      for (const sg of [-1, 1]) drawOn(c, tc, k.hop1 + cl3HOP, [cl3A1, [cl3A1[0] - 18 * Math.cos(a + sg * 0.55), cl3A1[1] - 18 * Math.sin(a + sg * 0.55)]], { dur: 0.08, col: PB.teal, lw: 5 }); } }
  cl3DrawBag(c, cl3BagAt(tc, k.in1, k.hop1, k.land2), 1770); cl3DrawBag(c, cl3BagAt(tc, k.in2, k.hop2, null), 1775); }

// ---------- the host and his marker (Parts 1-2's rig use: the marker drawn on the page so its nib is exactly where the ink is) ----------
// the marker's angle per pose. CL3AIM2 (Part 2's end point at the bags) and CL3AIM3 (the jab at empty box 3): hanging from the pinky side of
// the pointing fist, as Part 2. CL3AIMC (the grin point at the cloud, on his toes): the fist rides the box 2 / box 3 line over "3.", so the
// marker pokes out back along his forearm (cap end left of the 3), clear of the title.
const cl3PEN = { chin: -2.5, CL3WRITE: -1.05, hang: 1.0, crossed: -2.3, pointup: -1.3, CL3AIM2: 1.72, CL3AIM3: 1.72, CL3AIMC: 2.8 };
const cl3Turn = (a, b, p) => a + (((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * p;   // the shorter way round between two pen angles
const cl3RotAbout = (o, p, a) => { const dx = p[0] - o.x, dy = p[1] - o.y; return [o.x + dx * Math.cos(a) - dy * Math.sin(a), o.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
function cl3Marker(c, S) { const H = CP.H, h = handPos(S.full, 'r'), sh = cl3RotAbout(S.full, shoulderOf(S.full, 'r'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * cl3HR * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * cl3HR * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], L = cl3PEN_L * H, P = s => [cx + u[0] * L * s, cy + u[1] * L * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741); seg(0.78, 1.0, PB.coral, 0.018 * H, 1742); seg(1.0, 1.17, PB.ink, 0.008 * H, 1743); return P(1.17); }
function cl3DrawHost(c, S, tc) { const F = hostFig({ ...S.o, talk: S.talk || 0 }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, S.o.x, S.o.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); cl3Marker(c, S); }
const cl3AIM2 = [1684, 480], cl3AIM3 = [1300, 585];                                  // Part 2's point at the bags; the jab at empty box 3

// ---------- OPEN_OLD: Part 2's last frame (p2/timeline.js: brake_bag 95.67-98.79 = Part 2's END on the v2.3 voice, 30 Nov; was 74.689-77.809; drawn 1 ms before the end, as a turn does) ----------
const cl3P2 = { mv: MOVE.hand([1.64, 1235, 440], { hand: 1.2 }), sh: ['brake_bag', 95.67, 98.79], t: 98.789 };
function cl3P2State() { const tc = twos(cl3P2.t), L = life(1, tc, 0), o = { x: CP.x, y: CP.y, H: CP.H, f: 1, walk: null, hop: 0 }, full = { ...o, rot: L.rot, syR: L.sy };
  aimPose('CL3AIM2', full, 'r', cl3AIM2, 'point', 0.27); const k = { expr: 'smirk', pose: 'CL3AIM2', pose2: 'CL3AIM2', pb: 1 };   // Part 2: smirk + CL2AIM since 77.17
  return { tc, o: { ...o, ...k, look: 0.15 }, full: { ...full, ...k }, sq: 1, w: 0, talk: 0, pen: cl3PEN.CL3AIM2 }; }    // his line ended at 76.07: mouth shut, no nod
OPEN_OLD = c => { const S = cl3P2State(); drawShot(c, cl3P2.mv, cl3P2.sh, cl3P2.t, q => { cl3Base(q); cl3Box2(q, S.tc); cl3DrawHost(q, S, S.tc); }); };

// ---------- Part 3: the clock (seconds, all from Kai's voice) ----------
const cl3Clue = T('a3_clue', 'Clue three'), cl3Sell = T('a3_clue', 'sell Anthropic its computing'), cl3Buy = T('a3_clue', 'buy a slice');
const cl3Three = wd('three', cl3Clue), cl3The = wd('The', cl3Three[2]), cl3Anth = wd('Anthropic', cl3Sell), cl3Comp = wd('computing', cl3Sell);
const cl3Slice = wd('slice', cl3Buy), cl3Co = wd('company', cl3Buy), cl3RATE = 15;   // Part 2's top writing speed (letters a second)
const cl3CK = (() => {
  // Kai's take (measured 27 Nov): "Clue" rings 93.33-93.62 (0.22 s after its word time), "three." to 94.03, a pause to 94.38, "The" 94.41;
  // "computing" runs to 96.62, a pause 96.66-96.86 (the coin lands in it), "also" 96.88; "company." ends 98.55.
  const up = cl3Clue - 0.1, jab = cl3Clue + 0.25;                                 // finger up just before "Clue", the point lands on it
  const w0 = cl3The[1] - 4 / cl3RATE - 0.02, st1 = w0 - 0.02, st0 = st1 - 0.2, w1 = w0 + cl3T3.length / cl3RATE;   // the T of THE goes on as he says "The"
  const b0 = w1 + 0.04, b1 = b0 + 0.6, turn = b1 + 0.03;                          // steps back to his mark (across the cut), turns to us
  const cloud = V0('cloud_doodle') + 0.02, fill = cloud + 0.3, pie = cl3Anth[1] + 0.41, sign = cl3Comp[1], text = cl3Comp[1] + 0.07;
  const coin = cl3Comp[1] + 0.33, flip = coin + 0.1, land = cl3Comp[2] + 0.25;    // the coin lands in the pause after "computing" (the big beat)
  const point = cl3Buy - 0.02, reach = cl3Buy + 0.1, grab = cl3Buy + 0.25, tuck = cl3Slice[1] + 0.07;
  return { up, jab, st0, st1, w0, w1, b0, b1, turn, cloud, fill, pie, sign, text, coin, flip, land, glance: land + 0.06, point, reach, grab, tuck,
    hop: cl3Co[1] - 0.02, look: cl3Co[2] + 0.3, grin: cl3Co[2] + 0.7, wink: V1('cloud_doodle') - 0.72 }; })();

// the nib on the page while he writes box 3: it crosses each letter (the letter appears when it is finished, as writeOn shows it), up and down
function cl3NibAt(c, tc) { const P = cl3TxtW(c, cl3T3), n = cl3T3.length, k = cl3CK, u = clamp((tc - k.w0) / (k.w1 - k.w0)) * n, i = Math.min(n - 1, Math.floor(u)), fr = u - Math.floor(u);
  if (u >= n) { const q = E((tc - k.w1) / 0.12); return [cl3TX + P[n] + 12 * q, cl3TY3 - 22 - 26 * q]; }   // done: the nib lifts off with a flick
  return [cl3TX + lerp(P[i], P[i + 1], fr), cl3TY3 - 19 - 16 * Math.cos(fr * Math.PI * 2)]; }
const cl3XW0 = cl3TX - cl3NIB_D, cl3XW1 = c => cl3TX + cl3TxtW(c, cl3T3)[cl3T3.length] - cl3NIB_D;
function cl3HostX(c, tc) { const a = cl3CK, x1 = cl3XW1(c);
  if (tc < a.st0) return CP.x; if (tc < a.st1) return lerp(CP.x, cl3XW0, E((tc - a.st0) / (a.st1 - a.st0))); if (tc < a.w0) return cl3XW0;
  if (tc < a.w1) return lerp(cl3XW0, x1, (tc - a.w0) / (a.w1 - a.w0)); if (tc < a.b0) return x1; return lerp(x1, CP.x, E((tc - a.b0) / (a.b1 - a.b0))); }
const cl3Moving = tc => (tc > cl3CK.st0 && tc < cl3CK.st1) || (tc > cl3CK.w0 && tc < cl3CK.w1) || (tc > cl3CK.b0 && tc < cl3CK.b1);
const cl3Squash = (tc, ts) => tc >= ts && tc < ts + 0.1 ? 0.96 : 1;                // a 0.1 s squash sells a head snap
const cl3AIMC = [1585, 560], cl3REACHC = 0.27;                                      // the grin point: at the cloud (a touch above its middle), arm straight
function cl3HostState(c, tc) { const H = CP.H, K = cl3CK, x = cl3HostX(c, tc), mv = cl3Moving(tc), ph = (x - CP.x) / (180 * H / 400) * Math.PI;
  // up on his toes while he writes (as boxes 1-2), and again as he leans in to point at the cloud (the fist then rides on the box 2 / 3 line)
  const tip = E((tc - (K.st1 - 0.12)) / 0.15) * (1 - E((tc - K.b0) / 0.2)) + E((tc - (K.point - 0.04)) / 0.15);
  const sq = [K.jab, K.turn, K.glance, K.point, K.look].reduce((s, ts) => s * cl3Squash(tc, ts), 1), w = talkW(tc, VOICED), L = life(1, tc, w);
  const o = { x, y: CP.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) - 0.045 * H * tip };
  const full = { ...o, rot: (o.rot || 0) + L.rot, syR: L.sy * sq };                     // what the rig will draw (hostFig adds life's sway and breath)
  // CL3WRITE: the fist placed so the marker's nib lands on the ink head
  const N = cl3NibAt(c, tc), pa = cl3PEN.CL3WRITE, pu = [Math.cos(pa), Math.sin(pa)], pl = cl3PEN_L * H * 1.17, cc = [N[0] - pu[0] * pl, N[1] - pu[1] * pl];
  const sh = cl3RotAbout(full, shoulderOf(full, 'r'), full.rot), dd = Math.hypot(cc[0] - sh[0], cc[1] - sh[1]) || 1;
  reachPose('CL3WRITE', full, 'r', [cc[0] - (cc[0] - sh[0]) / dd * cl3HR * H * 0.5, cc[1] - (cc[1] - sh[1]) / dd * cl3HR * H * 0.5], 'fist', 'hang');
  aimPose('CL3AIM2', full, 'r', cl3AIM2, 'point', 0.27); aimPose('CL3AIM3', full, 'r', cl3AIM3, 'point', 0.27); aimPose('CL3AIMC', full, 'r', cl3AIMC, 'point', cl3REACHC);
  const k = act([[0, 'smirk', 'CL3AIM2'], [K.up, 'smirk', 'pointup'], [K.jab, 'smirk', 'CL3AIM3'], [K.st0 - 0.05, 'thinking', 'CL3WRITE'], [K.w1 + 0.04, 'thinking', 'hang'],
    [K.turn - 0.05, 'smirk', 'hang'], [K.glance, 'raised', 'hang'], [K.point, 'grin', 'CL3AIMC'], [K.look, 'raised', 'CL3AIMC'], [K.grin, 'grin', 'CL3AIMC']], tc);
  for (const ts of [K.jab, K.point]) if (tc >= ts && tc < ts + 0.35) k.pb = snap(tc, ts, 0.2);   // the jabs snap (a little overshoot), not the 0.35 s blend
  const look = tc < K.jab ? 0.15 : tc < K.turn ? 0.85 : tc < K.glance ? 0.15 : tc < K.look ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: cl3Turn(cl3PEN[k.pose] ?? 0, cl3PEN[k.pose2] ?? 0, k.pb) }; }

// ---------- box 3's doodles: a cloud pays the RENT DUE sign a coin, then takes a slice of the company pie and tucks it under its arm ----------
// box 3 is 528-632 high and the title ends near x 1330, so the doodles fill 1370-1746: sign | cloud | pie, as big as the box allows (the
// close-up must read: the cloud is 125 px wide, the sign's words 22 px). Nothing rises within 6 px of the box line, even the coin's arc.
const cl3CS = 1.3, cl3CL = [1585, 584], cl3SG = [1428, 580], cl3PIE = [1716, 588, 30], cl3NS = 8, cl3SL = 6, cl3FOOT = 624;   // cloud scale + centre, sign board centre, pie, its slices, the one taken
// the cloud's outline: the edge of 4 overlapping bumps over a flat bottom, sampled round its middle from the bottom centre, anticlockwise on screen
const cl3CLOUD = (() => { const C = [[-31, 4, 16], [-12, -8, 20], [12, -10, 21], [32, 2, 17]], P = [];
  const inside = (x, y) => y <= 19 && (C.some(([a, b, r]) => (x - a) ** 2 + (y - b) ** 2 <= r * r) || (y >= -2 && Math.abs(x) <= 34));
  for (let i = 0; i <= 120; i++) { const a = Math.PI / 2 + i / 120 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); let d = 0; while (d < 90 && inside(ca * (d + 0.5), 4 + sa * (d + 0.5))) d += 0.5; P.push([ca * d * cl3CS, (4 + sa * d) * cl3CS]); }
  return P; })();
const cl3CloudPts = (x, y) => cl3CLOUD.map(([a, b]) => [x + a, y + b]);
function cl3Wedge(c, x, y, r, i, col, seed) { const a0 = -Math.PI / 2 + i / cl3NS * Math.PI * 2, a1 = a0 + Math.PI * 2 / cl3NS;
  mshape(c, q => { q.moveTo(x, y); q.arc(x, y, r, a0, a1); q.closePath(); }, col, { seed, dx: 2, dy: 1, lw: 2.6 }); }
function cl3Coin(c, sx, sy, seed) { c.save(); c.scale(sx, sy); mshape(c, q => q.arc(0, 0, 11, 0, 7), PB.marigold, { seed, dx: 1, dy: 1, lw: 2.4 }); mtext(c, '$', 0, 5.5, 15, null, { seed: seed + 1 }); c.restore(); }
// a stick arm with a round hand (shoulder s, hand h, bent by `bend` at its middle)
function cl3Arm(c, s, h, bend, seed) { const mx = (s[0] + h[0]) / 2 + bend[0], my = (s[1] + h[1]) / 2 + bend[1];
  mshape(c, q => { q.moveTo(...s); q.quadraticCurveTo(mx, my, ...h); }, null, { seed, lw: 3.4 }); mshape(c, q => q.arc(h[0], h[1], 5.5, 0, 7), '#FFFFFF', { seed: seed + 1, dx: 1, dy: 1, lw: 2.4 }); }
const cl3QB = (p0, p1, p2, s) => [(1 - s) * (1 - s) * p0[0] + 2 * s * (1 - s) * p1[0] + s * s * p2[0], (1 - s) * (1 - s) * p0[1] + 2 * s * (1 - s) * p1[1] + s * s * p2[1]];
const cl3Lerp2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
// where everything is at tc (page px)
function cl3DoodleState(tc) { const K = cl3CK, bob = 2 * Math.sin(tc * 2.6), hop = -5 * Math.sin(clamp((tc - K.hop) / 0.3) * Math.PI), dt = tc - K.tuck;
  const sy = dt >= 0 && dt < 0.5 ? 1 - 0.1 * Math.exp(-9 * dt) * Math.cos(15 * dt) : 1, cx = cl3CL[0], cy = cl3CL[1] + bob + hop;
  const SL = [cx - 59, cy + 12], SR = [cx + 59, cy + 12];                          // the shoulders, on its edge
  // the left hand: a stubby arm out to the side; holds the coin up (coin), flicks it (flip), back to rest after it lands
  const rL = [cx - 74, cy + 22], upL = [cx - 80, cy - 8], flL = [cx - 88, cy - 18];
  const hL = tc < K.coin ? rL : tc < K.flip ? cl3Lerp2(rL, upL, E((tc - K.coin) / 0.12)) : tc < K.land ? cl3Lerp2(upL, flL, E((tc - K.flip) / 0.08)) : cl3Lerp2(flL, rL, E((tc - K.land - 0.04) / 0.2));
  // the coin: in the hand, then along a low arc into the sign's slot, then down through it
  const land = [cl3SG[0], cl3SG[1] - 31]; let coin = null;
  if (tc >= K.coin && tc < K.flip) { const q = pop(since(tc, K.coin, 0.25)); coin = { x: hL[0], y: hL[1] - 13, sx: q, sy: q, rot: 0 }; }
  else if (tc >= K.flip && tc < K.land) { const s = (tc - K.flip) / (K.land - K.flip), p0 = [flL[0], flL[1] - 13], [x, y] = cl3QB(p0, [(p0[0] + land[0]) / 2, Math.min(p0[1], land[1]) - 10], land, s); coin = { x, y, sx: Math.abs(Math.cos(s * Math.PI * 1.5)) * 0.8 + 0.2, sy: 1, rot: 0 }; }   // it spins as it flies
  else if (tc >= K.land && tc < K.land + 0.1) { const s = (tc - K.land) / 0.1; coin = { x: land[0], y: land[1] + 10 * s, sx: 1, sy: 1 - s, rot: 0 }; }
  // the right hand: rests; reaches to the pie's marigold slice (reach -> grab), carries it home (grab -> tuck), hugs it under the arm
  const rR = [cx + 74, cy + 22], [px, py, pr] = cl3PIE, am = -Math.PI / 2 + (cl3SL + 0.5) / cl3NS * Math.PI * 2, grabPt = [px + Math.cos(am) * pr * 0.85, py + Math.sin(am) * pr * 0.85];
  const tuckTip = [cx + 66, cy + 16], tuckRot = Math.PI - am;                        // tucked: tip out to the right, crust over its lower right side
  let wedge = null, hR = rR;
  if (tc >= K.reach && tc < K.grab) hR = cl3Lerp2(rR, grabPt, E((tc - K.reach) / (K.grab - K.reach)));
  if (tc >= K.grab) { const s = E((tc - K.grab) / (K.tuck - K.grab)), tip = cl3QB([px, py], [(px + tuckTip[0]) / 2, Math.min(py, tuckTip[1]) - 22], tuckTip, s), rot = tuckRot * s;
    wedge = { tip, rot }; const crust = [tip[0] + Math.cos(am + rot) * pr * 0.85, tip[1] + Math.sin(am + rot) * pr * 0.85];
    hR = s < 1 ? crust : [cx + 44, cy + 32]; }                                        // carried by its crust; then the arm hugs it, hand under it
  const eye = tc < K.coin ? 0 : tc < K.land + 0.3 ? -3 : tc < K.tuck ? 3 : 0;      // the cloud looks at the sign, then the pie, then at us
  const happy = tc >= K.tuck + 0.05 && tc < K.hop + 0.55, wink = tc >= K.wink && tc < K.wink + 0.28;
  const jig = tc >= K.land ? 0.12 * Math.exp(-7 * (tc - K.land)) * Math.sin(28 * (tc - K.land)) : 0;   // the sign jiggles as the coin goes in
  return { cx, cy, sy, SL, SR, hL, hR, coin, wedge, eye, happy, wink, jig }; }
function cl3Doodles3(c, tc) { const K = cl3CK; if (tc < K.cloud) return; const D = cl3DoodleState(tc), sw = textW(c, 'RENT DUE', 22);
  // the RENT DUE sign (the server hall's sign, block B): pops up from its foot, RENT DUE writes on; a coin slot on its top edge
  const qs = pop(since(tc, K.sign, 0.3));
  if (qs > 0) { const [x, y] = cl3SG, by = y - cl3FOOT; c.save(); c.translate(x, cl3FOOT); c.rotate(D.jig); c.scale(qs, qs);
    mshape(c, q => q.rect(-3.5, by + 18, 7, -by - 18), PB.legs, { seed: 1781, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-17, -4, 34, 7), PB.legs, { seed: 1782, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-58, by - 18, 116, 36), '#FFFFFF', { seed: 1783, dx: 2, dy: 1, lw: 2.6 });
    mshape(c, q => q.rect(-13, by - 21, 26, 6), PB.ink, { seed: 1784, dx: 0, dy: 0, lw: 1.6 });
    writeOn(c, tc, K.text, 'RENT DUE', -sw / 2, by + 8, 22, null, { rate: 28, seed: 1785, align: 'left' }); c.restore(); }
  // the company pie (8 slices, cream; the marigold one is the slice the cloud buys): pops in; once taken, its place stays empty
  const qp = pop(since(tc, K.pie, 0.3)), [px, py, pr] = cl3PIE;
  if (qp > 0) { c.save(); c.translate(px, py); c.scale(qp, qp); for (let i = 0; i < cl3NS; i++) if (!(i === cl3SL && tc >= K.grab)) cl3Wedge(c, 0, 0, pr, i, i === cl3SL ? PB.marigold : PT.cream, 1790 + i); c.restore(); }
  // the coin (over the sign)
  if (D.coin) { c.save(); c.translate(D.coin.x, D.coin.y); cl3Coin(c, D.coin.sx, D.coin.sy, 1786); c.restore(); }
  // the cloud: its outline draws on, then it fills and its face and arms pop on; it bobs; squashes as it tucks the slice; hops for joy
  const pc = since(tc, K.cloud, K.fill - K.cloud);
  if (pc < 1) { strokePart(c, cl3CloudPts(D.cx, D.cy), E(pc), PB.ink, 3.4); return; }
  const qa = pop(since(tc, K.fill, 0.25));
  cl3Arm(c, D.SL, cl3Lerp2(D.SL, D.hL, qa), [-3, -6], 1800);                                       // the arms come from behind it
  if (!D.wedge) cl3Arm(c, D.SR, cl3Lerp2(D.SR, D.hR, qa), [3, -6], 1810);
  const fy = D.cy + 25; c.save(); c.translate(D.cx, fy); c.scale(1 / D.sy, D.sy); c.translate(-D.cx, -fy);   // squash about its flat bottom
  mshape(c, q => { const P = cl3CloudPts(D.cx, D.cy); q.moveTo(...P[0]); for (const p of P) q.lineTo(...p); q.closePath(); }, PT.sky, { seed: 1802, dx: 2, dy: 1, lw: 3 });
  popIn(c, tc, K.fill, D.cx, D.cy + 2, cc => { for (const s of [-1, 1]) { const x0 = s * 13 + D.eye;
    if (D.happy) mshape(cc, q => { q.moveTo(x0 - 6.5, 2.5); q.quadraticCurveTo(x0, -7, x0 + 6.5, 2.5); }, null, { seed: 1804 + s, lw: 3 });
    else if (D.wink && s < 0) mshape(cc, q => { q.moveTo(x0 - 6.5, 0); q.lineTo(x0 + 6.5, 0); }, null, { seed: 1806, lw: 3 });
    else mshape(cc, q => q.arc(x0, 0, 4.2, 0, 7), PB.ink, { seed: 1807 + s, dx: 0, dy: 0, lw: 1.8 }); } }, { dur: 0.2 });
  c.restore();
  if (D.wedge) { c.save(); c.translate(...D.wedge.tip); c.rotate(D.wedge.rot); cl3Wedge(c, 0, 0, pr, cl3SL, PB.marigold, 1796); c.restore();   // the slice, then the arm over it
    cl3Arm(c, D.SR, D.hR, tc < K.tuck ? [0, -8] : [16, -2], 1810); } }

// ---------- the page for both views ----------
function cl3cluePage(c, t) { const tc = twos(t); cl3Base(c); cl3Box2(c, tc);
  writeOn(c, tc, cl3CK.w0, cl3T3, cl3TX, cl3TY3, cl3TS, null, { rate: cl3RATE, seed: 1753, align: 'left' });   // on twos, like his hand
  cl3Doodles3(c, tc);
  const S = cl3HostState(c, tc); S.talk = mouthAt(t, VOICED); cl3DrawHost(c, S, tc); }
Object.assign(VIEWS, {
  // the full page as Part 2's clue_page2 framed it, panning right with the writing
  clue_page3: { mv: MOVE.pan([1.2, 1090, 520], { d: 60 }), draw: (c, t) => cl3cluePage(c, t) },
  // closer, as Part 2's brake_bag (x1.34 the size, full figure -> cut at the thighs): his head, his pointing hand and boxes 1-4 wholly in, box 5
  // wholly out; box 3's doodles at the right, the coral loop in box 1 kept clear of the counter's corner
  cloud_doodle: { mv: MOVE.hand([1.64, 1240, 440], { hand: 1.2 }), draw: (c, t) => cl3cluePage(c, t) } });

EVENT_BLOCKS.push((add, ev, S) => { const k = cl3CK;
  add(k.up + 0.02, 'sweep-small', -28);                                              // "Clue": finger up
  add(k.jab + 0.03, 'quick-swoosh-accent', -20);                                     // jabs a point at box 3
  add(k.st1, S.step, -26);                                                            // steps over onto his toes
  add(k.w0, 'pen-writing', -11); add((k.w0 + k.w1) / 2, S.step, -28);                 // writes 3. THE RENT, shuffling along
  add(k.b0 + 0.12, S.step, -22); add(k.b1, S.step, -22); add(k.turn, 'quick-swoosh-accent', -22);   // steps back to his mark (feet land), turns to us
  add(k.cloud, S.write, -14); add(k.fill, S.pop, -16);                                // cloud_doodle: the cloud draws on, fills, face + arms pop
  add(k.pie, S.pop, -15);                                                             // the pie pops in
  add(k.sign, S.pop, -14); add(k.text, S.write, -18);                                 // the RENT DUE sign pops up, its words write on
  add(k.coin, S.badge, -20);                                                          // the cloud holds up a coin
  add(k.flip, 'quick-swoosh-accent', -26);                                            // flips it
  add(k.land, 'coin-ding', -11); add(k.land + 0.01, PROP_SND.coin, -17);              // into the sign's slot: the block's big beat (pause after "computing")
  add(k.glance, 'quick-swoosh-accent', -26);                                          // he glances at it, eyebrows up
  add(k.point, 'quick-swoosh-accent', -20);                                           // "buy": up on his toes, grin point
  add(k.reach + 0.02, 'sweep-small', -28); add(k.grab, 'paper-flick', -20);           // the cloud reaches over, takes the slice
  add(k.tuck, S.badge, -15);                                                          // tucks it under its arm (squash)
  add(k.hop, S.badge, -22);                                                           // a happy hop
  add(k.look, 'quick-swoosh-accent', -26);                                            // he looks to us, eyebrow up
  add(k.wink, S.badge, -26);                                                          // the cloud winks
});
