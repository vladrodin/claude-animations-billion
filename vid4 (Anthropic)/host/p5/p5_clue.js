// Part 5 block K: CLUE (p5_clue.js, prefix cl5). The host's clue page, continued from Part 4's p4_clue.js (NOT loaded in Part 5: what this
// block needs from it is copied here with the cl5 prefix and Part 4's constants hard-coded, exactly as p4_clue.js copied Part 3's). Edit ONLY this file.
//   OPEN_OLD       the page the opening page turn lifts away = Part 4's last frame (p4 box4_slice at 215.049, 1 ms before Part 4's END 215.05):
//                  camera MOVE.hand([1.68, 1252, 446], { hand: 1.2 }); the host at his mark (x 840, H 640), grin, look 0.15, pose hang; boxes 1-4
//                  as Part 4 left them (box 4: 4. THE CODER, the coder with his feet up, the laptop, the register with the CODE slice circled
//                  and the coin on it); box 5 empty below the frame
//   clue_page5     wide (the whole page): the turn lands on him at his mark, chin in hand; "Clue": he glances at box 5 and steps forward and
//                  down-left, a step clear of the boxes (box 5 is at his shins); "five.": his arm snaps straight out, marker aimed at box 5's corner,
//                  and the whole title 5. THE RED LINES writes itself on in his ink; he never walks along the box (fix round 2, 1 Dec)
//   fight_doodle   full x1.30 (boxes 1-5 clear of the counter, the host stepped down-left of the boxes): two coral red lines draw themselves in
//                  box 5 while he watches; "doesn't": deadpan face to us, right arm snaps straight out, marker in line, aimed at the arrow between the
//                  lines, held through "stop the price"; then he steps back up onto his mark (840, 930);
//                  "price": $380B writes on at the bottom; arms crossed, he watches the price arrow climb from it, break red line A, then red line B
//                  in the pause after "climbing." (the big beat, brkB), arrowhead; smirk to us; $965B writes on at the top on "By May,"; looks to us
//                  on "it". No date tag on the clue page (dates live on the trading floor).
//   fight_numbers  insert x4 (page 1440-1920 x 770-1040: the title and box 4 out; the host at his mark, out of frame): a coral loop round $965B on
//                  "more", MORE THAN DOUBLED slaps onto the paper under box 5 on "doubled.", a glint on $965B; settled from ~238 to the end
// No emotion sounds (he talks through the block). Every Part 5 time comes from the voice (T / wd / V0 / V1); the OPEN_OLD constants are Part 4's.
const CP = { x: 840, y: 930, H: 640 };   // the host's mark. Unprefixed on purpose: chk.js reads CP for views whose drawing calls *cluePage*

// ---------- copied from p4_clue.js (cl4 -> cl5; Part 4's clock cl4CK -> cl5P4K, hard-coded; Part 4's poses CL4* -> CL5P4*) ----------
const cl5BOX = [0, 1, 2, 3, 4].map(i => [1000, 280 + i * 124, 760, 104]);
const cl5TS = 54, cl5TX = 1060, cl5NIB_D = 195, cl5PEN_L = 0.075, cl5HR = 0.037;   // as Parts 1-3: the host walks cl5NIB_D px left of the nib
const cl5T1 = '1. THE RULE', cl5TY1 = 352, cl5T2 = '2. THE BRAKE', cl5TY2 = 476, cl5T3 = '3. THE RENT', cl5TY3 = 600, cl5T4 = '4. THE CODER', cl5TY4 = 724;
const cl5CIRC = [1612, 320, 112, 60];                                                // Part 1's coral loop round DATA / CHIPS

// prefix widths of a line in its font (measured once in the page; node has no canvas: an estimate there, nothing is drawn in node)
const cl5TW = {};
function cl5TxtW(c, s) { if (cl5TW[s]) return cl5TW[s]; const real = !!(c && c.measureText); if (real) { c.save(); c.font = `${cl5TS}px "Marker Felt"`; }
  const P = [...Array(s.length + 1)].map((_, i) => real ? c.measureText(s.slice(0, i)).width : i * cl5TS * 0.5); if (real) { c.restore(); cl5TW[s] = P; } return P; }

// ---------- the page as Parts 1-2 left it (p3_clue.js cl3Base: same seeds and order, everything settled) ----------
function cl5PriceTag(c, x, y) { const hx = x + 26, hy = y + 16;                                  // the $$$ tag at rest on RULE's E
  mshape(c, p => { p.moveTo(x + 2, y); p.quadraticCurveTo(x + 18, y + 12, hx, hy); }, null, { seed: 1730, lw: 2.4 });
  c.save(); c.translate(hx, hy);
  mshape(c, p => { p.moveTo(-20, 16); p.lineTo(-10, 2); p.lineTo(10, 2); p.lineTo(20, 16); p.lineTo(20, 62); p.lineTo(-20, 62); p.closePath(); }, '#FFF6D8', { seed: 1731, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, p => p.arc(0, 9, 3.5, 0, 7), null, { seed: 1732, lw: 2 }); mtext(c, '$$$', 0, 46, 20, PB.coral, { seed: 1733 }); c.restore(); }
function cl5Base(c) { paperB(c, 6); spiral(c); header(c, 1e3, 0, 'THE CLUES', { size: 56, x: 1030, y: 230, seed: 1701 });
  cl5BOX.forEach(([x, y, w, h], i) => clueBox(c, x, y, w, h, i + 1, { num: true }));
  mtext(c, cl5T1, cl5TX, cl5TY1, cl5TS, null, { seed: 1702, align: 'left' });                    // 1. THE RULE
  cl5PriceTag(c, cl5TX + cl5TxtW(c, cl5T1)[cl5T1.length] + 2, cl5TY1 - 34);
  strokePart(c, densify([[1510, 372], [1700, 372]], 10), 1, PB.ink, 4);                          // the bars' base line
  for (const [x, col, s, lab] of [[1530, PB.teal, 1710, 'DATA'], [1620, PB.coral, 1714, 'CHIPS']]) { mshape(c, q => q.rect(x, 300, 60, 70), col, { seed: s, dx: 2, dy: 1 });
    c.save(); c.translate(x + 30, 352); mtext(c, lab, 0, 0, 17, '#FFFFFF', { seed: s + 3 }); c.restore();
    c.save(); c.translate(x + 30, 323); mtext(c, '$', 0, 0, 25, '#FFFFFF', { seed: s + 2 }); c.restore(); }
  strokePart(c, circlePts(...cl5CIRC, 1720), 1, PB.coral, 9); }

// ---------- box 2 as Part 2 left it (p3_clue.js cl3Box2 with Part 2's clock cl3P2K: long past, settled) ----------
const cl5P2K = { w0: 91.92, w1: 93.0109090909091, lev: 95.7, in1: 95.79, hop1: 96.87, in2: 97.8, hop2: 97.92, land2: 98.5 };   // = p3_clue.js cl3P2K
const cl5LV = [1503, 496], cl5LVL = 34, cl5LVA = -0.75;
const cl5A0 = [1417, 502], cl5AC = [1487, 398], cl5A1 = [1605, 494], cl5A2 = [1655, 502], cl5A3 = [1713, 502], cl5BAG = 0.6, cl5HOP = 0.42, cl5SKIP = 0.16;
const cl5Arc = s => [(1 - s) * (1 - s) * cl5A0[0] + 2 * s * (1 - s) * cl5AC[0] + s * s * cl5A1[0], (1 - s) * (1 - s) * cl5A0[1] + 2 * s * (1 - s) * cl5AC[1] + s * s * cl5A1[1]];
const cl5ARC = [...Array(41)].map((_, i) => cl5Arc(i / 40));
function cl5Lever(c, tc, t0) { if (tc < t0) return; const [x, y] = cl5LV, g = E(since(tc, t0 + 0.08, 0.12)), L = cl5LVL * Math.max(0.05, g), tip = [x + Math.sin(cl5LVA) * L, y - Math.cos(cl5LVA) * L];
  popIn(c, tc, t0, x, y + 2, cc => mshape(cc, q => q.rect(-28, -4, 56, 8), PB.legs, { seed: 1761, dx: 2, dy: 1, lw: 2.6 }), { dur: 0.2 });
  if (g > 0) mshape(c, q => capsule(q, x, y, tip[0], tip[1], 5.5, 4.5), '#C9CED6', { seed: 1762, dx: 1, dy: 1, lw: 2.8 });
  popIn(c, tc, t0 + 0.2, x + Math.sin(cl5LVA) * cl5LVL, y - Math.cos(cl5LVA) * cl5LVL, cc => mshape(cc, q => q.arc(0, 0, 10, 0, 7), PB.coral, { seed: 1763, dx: 1, dy: 1, lw: 2.8 })); }
function cl5BagAt(tc, tIn, tHop, tShove) { if (tc < tIn) return null;
  if (tc < tHop) return { x: cl5A0[0], y: cl5A0[1], rot: 0, sx: 1, sy: 1, q: pop(since(tc, tIn, 0.3)) };
  const d = tc - tHop;
  if (d < cl5HOP) { const s = d / cl5HOP, [x, y] = cl5Arc(s); return { x, y, rot: -0.2 * Math.cos(s * Math.PI), sx: 0.94, sy: 1.08, q: 1 }; }
  if (d < cl5HOP + cl5SKIP) { const u = (d - cl5HOP) / cl5SKIP; return { x: lerp(cl5A1[0], cl5A2[0], u), y: lerp(cl5A1[1], cl5A2[1], u) - Math.sin(u * Math.PI) * 12, rot: 0.2 * (1 - u), sx: 0.96, sy: 1.05, q: 1 }; }
  const dl = d - cl5HOP - cl5SKIP, sy = 1 - 0.2 * Math.exp(-9 * dl) * Math.cos(16 * dl);
  if (tShove == null || tc < tShove) return { x: cl5A2[0], y: cl5A2[1], rot: 0, sx: 2 - sy, sy, q: 1 };
  const ds = tc - tShove; return { x: lerp(cl5A2[0], cl5A3[0], snapOut(clamp(ds / 0.22))), y: cl5A2[1], rot: 0.18 * Math.exp(-7 * ds) * Math.sin(20 * ds), sx: 2 - sy, sy, q: 1 }; }
function cl5MoneyBag(c, s, seed) { c.save(); c.scale(s, s);
  mshape(c, q => { q.moveTo(-8, -40); q.quadraticCurveTo(-24, -51, -11, -55); q.quadraticCurveTo(0, -50, 11, -55); q.quadraticCurveTo(24, -51, 8, -40); q.closePath(); }, '#D9B98A', { seed, dx: 1, dy: 1, lw: 2.6 / s });
  mshape(c, q => { q.moveTo(-24, 0); q.bezierCurveTo(-40, -10, -30, -34, -9, -40); q.lineTo(9, -40); q.bezierCurveTo(30, -34, 40, -10, 24, 0); q.closePath(); }, '#D9B98A', { seed: seed + 1, dx: 2, dy: 1, lw: 2.6 / s });
  mshape(c, q => q.rect(-12, -44, 24, 7), PB.coral, { seed: seed + 2, dx: 1, dy: 1, lw: 2.2 / s });
  mtext(c, '$', 0, -9, 24, null, { seed: seed + 3 }); c.restore(); }
function cl5DrawBag(c, b, seed) { if (!b || b.q <= 0) return; c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.scale(b.q * b.sx, b.q * b.sy); cl5MoneyBag(c, cl5BAG, seed); c.restore(); }
function cl5Box2(c, tc) { const k = cl5P2K;
  writeOn(c, tc, k.w0, cl5T2, cl5TX, cl5TY2, cl5TS, null, { rate: cl5T2.length / (k.w1 - k.w0), seed: 1752, align: 'left' });
  cl5Lever(c, tc, k.lev);
  if (tc >= k.hop1) { const s = clamp((tc - k.hop1) / cl5HOP); strokePart(c, cl5ARC, s, PB.teal, 5);
    if (s >= 1) { const a = Math.atan2(cl5A1[1] - cl5AC[1], cl5A1[0] - cl5AC[0]);
      for (const sg of [-1, 1]) drawOn(c, tc, k.hop1 + cl5HOP, [cl5A1, [cl5A1[0] - 18 * Math.cos(a + sg * 0.55), cl5A1[1] - 18 * Math.sin(a + sg * 0.55)]], { dur: 0.08, col: PB.teal, lw: 5 }); } }
  cl5DrawBag(c, cl5BagAt(tc, k.in1, k.hop1, k.land2), 1770); cl5DrawBag(c, cl5BagAt(tc, k.in2, k.hop2, null), 1775); }

// ---------- box 3 as Part 3 left it (p3_clue.js cl3Doodles3 with Part 3's clock: p3 cl3CK, read from p3 in node 30 Nov, Kai v2.3) ----------
const cl5P3K = { w0: 143.5983333333333, cloud: 144.465, fill: 144.76500000000001, pie: 145.115, sign: 145.445, text: 145.515, coin: 145.775, flip: 145.875,
  land: 146.075, reach: 146.665, grab: 146.815, tuck: 147.015, hop: 147.445, wink: 148.795 };
const cl5RATE3 = 15;                                                                  // Part 3's cl3RATE (box 3's title)
const cl5CS = 1.3, cl5CL = [1585, 584], cl5SG = [1428, 580], cl5PIE = [1716, 588, 30], cl5NS = 8, cl5SL = 6, cl5FOOT = 624;
const cl5CLOUD = (() => { const C = [[-31, 4, 16], [-12, -8, 20], [12, -10, 21], [32, 2, 17]], P = [];
  const inside = (x, y) => y <= 19 && (C.some(([a, b, r]) => (x - a) ** 2 + (y - b) ** 2 <= r * r) || (y >= -2 && Math.abs(x) <= 34));
  for (let i = 0; i <= 120; i++) { const a = Math.PI / 2 + i / 120 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); let d = 0; while (d < 90 && inside(ca * (d + 0.5), 4 + sa * (d + 0.5))) d += 0.5; P.push([ca * d * cl5CS, (4 + sa * d) * cl5CS]); }
  return P; })();
const cl5CloudPts = (x, y) => cl5CLOUD.map(([a, b]) => [x + a, y + b]);
function cl5Wedge(c, x, y, r, i, col, seed) { const a0 = -Math.PI / 2 + i / cl5NS * Math.PI * 2, a1 = a0 + Math.PI * 2 / cl5NS;
  mshape(c, q => { q.moveTo(x, y); q.arc(x, y, r, a0, a1); q.closePath(); }, col, { seed, dx: 2, dy: 1, lw: 2.6 }); }
function cl5Coin(c, sx, sy, seed) { c.save(); c.scale(sx, sy); mshape(c, q => q.arc(0, 0, 11, 0, 7), PB.marigold, { seed, dx: 1, dy: 1, lw: 2.4 }); mtext(c, '$', 0, 5.5, 15, null, { seed: seed + 1 }); c.restore(); }
function cl5Arm(c, s, h, bend, seed, o = {}) { const mx = (s[0] + h[0]) / 2 + bend[0], my = (s[1] + h[1]) / 2 + bend[1];
  mshape(c, q => { q.moveTo(...s); q.quadraticCurveTo(mx, my, ...h); }, null, { seed, lw: o.lw || 3.4 }); mshape(c, q => q.arc(h[0], h[1], o.r || 5.5, 0, 7), o.col || '#FFFFFF', { seed: seed + 1, dx: 1, dy: 1, lw: 2.4 }); }
const cl5QB = (p0, p1, p2, s) => [(1 - s) * (1 - s) * p0[0] + 2 * s * (1 - s) * p1[0] + s * s * p2[0], (1 - s) * (1 - s) * p0[1] + 2 * s * (1 - s) * p1[1] + s * s * p2[1]];
const cl5Lerp2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
function cl5DoodleState3(tc) { const K = cl5P3K, bob = 2 * Math.sin(tc * 2.6), hop = -5 * Math.sin(clamp((tc - K.hop) / 0.3) * Math.PI), dt = tc - K.tuck;
  const sy = dt >= 0 && dt < 0.5 ? 1 - 0.1 * Math.exp(-9 * dt) * Math.cos(15 * dt) : 1, cx = cl5CL[0], cy = cl5CL[1] + bob + hop;
  const SL = [cx - 59, cy + 12], SR = [cx + 59, cy + 12];
  const rL = [cx - 74, cy + 22], upL = [cx - 80, cy - 8], flL = [cx - 88, cy - 18];
  const hL = tc < K.coin ? rL : tc < K.flip ? cl5Lerp2(rL, upL, E((tc - K.coin) / 0.12)) : tc < K.land ? cl5Lerp2(upL, flL, E((tc - K.flip) / 0.08)) : cl5Lerp2(flL, rL, E((tc - K.land - 0.04) / 0.2));
  const land = [cl5SG[0], cl5SG[1] - 31]; let coin = null;
  if (tc >= K.coin && tc < K.flip) { const q = pop(since(tc, K.coin, 0.25)); coin = { x: hL[0], y: hL[1] - 13, sx: q, sy: q, rot: 0 }; }
  else if (tc >= K.flip && tc < K.land) { const s = (tc - K.flip) / (K.land - K.flip), p0 = [flL[0], flL[1] - 13], [x, y] = cl5QB(p0, [(p0[0] + land[0]) / 2, Math.min(p0[1], land[1]) - 10], land, s); coin = { x, y, sx: Math.abs(Math.cos(s * Math.PI * 1.5)) * 0.8 + 0.2, sy: 1, rot: 0 }; }
  else if (tc >= K.land && tc < K.land + 0.1) { const s = (tc - K.land) / 0.1; coin = { x: land[0], y: land[1] + 10 * s, sx: 1, sy: 1 - s, rot: 0 }; }
  const rR = [cx + 74, cy + 22], [px, py, pr] = cl5PIE, am = -Math.PI / 2 + (cl5SL + 0.5) / cl5NS * Math.PI * 2, grabPt = [px + Math.cos(am) * pr * 0.85, py + Math.sin(am) * pr * 0.85];
  const tuckTip = [cx + 66, cy + 16], tuckRot = Math.PI - am;
  let wedge = null, hR = rR;
  if (tc >= K.reach && tc < K.grab) hR = cl5Lerp2(rR, grabPt, E((tc - K.reach) / (K.grab - K.reach)));
  if (tc >= K.grab) { const s = E((tc - K.grab) / (K.tuck - K.grab)), tip = cl5QB([px, py], [(px + tuckTip[0]) / 2, Math.min(py, tuckTip[1]) - 22], tuckTip, s), rot = tuckRot * s;
    wedge = { tip, rot }; const crust = [tip[0] + Math.cos(am + rot) * pr * 0.85, tip[1] + Math.sin(am + rot) * pr * 0.85];
    hR = s < 1 ? crust : [cx + 44, cy + 32]; }
  const eye = tc < K.coin ? 0 : tc < K.land + 0.3 ? -3 : tc < K.tuck ? 3 : 0;
  const happy = tc >= K.tuck + 0.05 && tc < K.hop + 0.55, wink = tc >= K.wink && tc < K.wink + 0.28;
  const jig = tc >= K.land ? 0.12 * Math.exp(-7 * (tc - K.land)) * Math.sin(28 * (tc - K.land)) : 0;
  return { cx, cy, sy, SL, SR, hL, hR, coin, wedge, eye, happy, wink, jig }; }
function cl5Doodles3(c, tc) { const K = cl5P3K; if (tc < K.cloud) return; const D = cl5DoodleState3(tc), sw = textW(c, 'RENT DUE', 22);
  const qs = pop(since(tc, K.sign, 0.3));
  if (qs > 0) { const [x, y] = cl5SG, by = y - cl5FOOT; c.save(); c.translate(x, cl5FOOT); c.rotate(D.jig); c.scale(qs, qs);
    mshape(c, q => q.rect(-3.5, by + 18, 7, -by - 18), PB.legs, { seed: 1781, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-17, -4, 34, 7), PB.legs, { seed: 1782, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-58, by - 18, 116, 36), '#FFFFFF', { seed: 1783, dx: 2, dy: 1, lw: 2.6 });
    mshape(c, q => q.rect(-13, by - 21, 26, 6), PB.ink, { seed: 1784, dx: 0, dy: 0, lw: 1.6 });
    writeOn(c, tc, K.text, 'RENT DUE', -sw / 2, by + 8, 22, null, { rate: 28, seed: 1785, align: 'left' }); c.restore(); }
  const qp = pop(since(tc, K.pie, 0.3)), [px, py, pr] = cl5PIE;
  if (qp > 0) { c.save(); c.translate(px, py); c.scale(qp, qp); for (let i = 0; i < cl5NS; i++) if (!(i === cl5SL && tc >= K.grab)) cl5Wedge(c, 0, 0, pr, i, i === cl5SL ? PB.marigold : PT.cream, 1790 + i); c.restore(); }
  if (D.coin) { c.save(); c.translate(D.coin.x, D.coin.y); cl5Coin(c, D.coin.sx, D.coin.sy, 1786); c.restore(); }
  const pc = since(tc, K.cloud, K.fill - K.cloud);
  if (pc < 1) { strokePart(c, cl5CloudPts(D.cx, D.cy), E(pc), PB.ink, 3.4); return; }
  const qa = pop(since(tc, K.fill, 0.25));
  cl5Arm(c, D.SL, cl5Lerp2(D.SL, D.hL, qa), [-3, -6], 1800);
  if (!D.wedge) cl5Arm(c, D.SR, cl5Lerp2(D.SR, D.hR, qa), [3, -6], 1810);
  const fy = D.cy + 25; c.save(); c.translate(D.cx, fy); c.scale(1 / D.sy, D.sy); c.translate(-D.cx, -fy);
  mshape(c, q => { const P = cl5CloudPts(D.cx, D.cy); q.moveTo(...P[0]); for (const p of P) q.lineTo(...p); q.closePath(); }, PT.sky, { seed: 1802, dx: 2, dy: 1, lw: 3 });
  popIn(c, tc, K.fill, D.cx, D.cy + 2, cc => { for (const s of [-1, 1]) { const x0 = s * 13 + D.eye;
    if (D.happy) mshape(cc, q => { q.moveTo(x0 - 6.5, 2.5); q.quadraticCurveTo(x0, -7, x0 + 6.5, 2.5); }, null, { seed: 1804 + s, lw: 3 });
    else if (D.wink && s < 0) mshape(cc, q => { q.moveTo(x0 - 6.5, 0); q.lineTo(x0 + 6.5, 0); }, null, { seed: 1806, lw: 3 });
    else mshape(cc, q => q.arc(x0, 0, 4.2, 0, 7), PB.ink, { seed: 1807 + s, dx: 0, dy: 0, lw: 1.8 }); } }, { dur: 0.2 });
  c.restore();
  if (D.wedge) { c.save(); c.translate(...D.wedge.tip); c.rotate(D.wedge.rot); cl5Wedge(c, 0, 0, pr, cl5SL, PB.marigold, 1796); c.restore();
    cl5Arm(c, D.SR, D.hR, tc < K.tuck ? [0, -8] : [16, -2], 1810); } }
function cl5Box3(c, tc) { writeOn(c, tc, cl5P3K.w0, cl5T3, cl5TX, cl5TY3, cl5TS, null, { rate: cl5RATE3, seed: 1753, align: 'left' }); cl5Doodles3(c, tc); }

// ---------- the host and his marker (Parts 1-3's rig use: the marker drawn on the page so its nib is exactly where the ink is) ----------
// pen angles per pose: chin (thinking), CL5P4WRITE / CL5P4TAP (nib on the ink / on the register key: box 4 sits low, so the marker points
// down-right, nib below the fist, and he stays flat-footed with a little bend; Parts 1-3's boxes were high enough for nib-up on his toes), hang, CL5P4AIM (the grin point at the
// register's display: hanging from the pinky side of the fist, as Parts 2-3's points), CL5P4P3AIMC (Part 3's end point at the cloud).
const cl5PEN = { chin: -2.5, CL5P4WRITE: 0.35, CL5P4TAP: 0.35, hang: 1.0, crossed: -2.3, pointup: -1.3, CL5P4AIM: 1.72, CL5P4P3AIMC: 2.8 };
const cl5Turn = (a, b, p) => a + (((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * p;
const cl5RotAbout = (o, p, a) => { const dx = p[0] - o.x, dy = p[1] - o.y; return [o.x + dx * Math.cos(a) - dy * Math.sin(a), o.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
function cl5Marker(c, S) { const H = CP.H, h = handPos(S.full, 'r'), sh = cl5RotAbout(S.full, shoulderOf(S.full, 'r'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * cl5HR * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * cl5HR * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], L = cl5PEN_L * H, P = s => [cx + u[0] * L * s, cy + u[1] * L * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741); seg(0.78, 1.0, PB.coral, 0.018 * H, 1742); seg(1.0, 1.17, PB.ink, 0.008 * H, 1743); return P(1.17); }
function cl5DrawHost(c, S, tc) { const F = hostFig({ ...S.o, talk: S.talk || 0 }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, S.o.x, S.o.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); cl5Marker(c, S); }
// a fist pose that puts the marker's nib on N (page px) with the pen at angle pa (p3 cl3HostState's CL3WRITE, any target)
function cl5NibPose(name, full, N, pa) { const H = CP.H, pu = [Math.cos(pa), Math.sin(pa)], pl = cl5PEN_L * H * 1.17, cc = [N[0] - pu[0] * pl, N[1] - pu[1] * pl];
  const sh = cl5RotAbout(full, shoulderOf(full, 'r'), full.rot), dd = Math.hypot(cc[0] - sh[0], cc[1] - sh[1]) || 1;
  reachPose(name, full, 'r', [cc[0] - (cc[0] - sh[0]) / dd * cl5HR * H * 0.5, cc[1] - (cc[1] - sh[1]) / dd * cl5HR * H * 0.5], 'fist', 'hang'); }

const cl5KEY = [1427, 705], cl5TAPX = cl5KEY[0] - cl5NIB_D, cl5DISP = [1456, 676];   // the register key he taps (nib point), where he stands, its display
const cl5P4K = {glance:  204.365,  st0:  204.594118,  st1:  204.794118,  w0:  204.814118,  w1:  205.52,  b0:  205.56,  b1:  206.06,  turn:  206.09,  draw0:  206.105,  fill:  206.405,  type0:  206.485,  reg:  206.715,  lean:  207.005,  feet:  207.205,  ping:  207.405,  smile:  207.655,  tag:  207.995,  g0:  208.055,  g1:  208.655,  reach:  208.985,  tap:  209.435,  point:  210.165,  arrow:  210.265,  five:  211.085,  toUs:  207.805,  lookUs:  210.715,  r0:  211.245,  r1:  211.745,  cut:  211.795,  slide:  211.945,  code:  212.065,  loop:  212.725,  beam:  213.385,  coin:  214.15};   // Part 4's clock (read from p4 in node, 30 Nov: p4 cl5P4K)
const cl5RATE = 17;
function cl5P4NibAt(c, tc) { const P = cl5TxtW(c, cl5T4), n = cl5T4.length, k = cl5P4K, u = clamp((tc - k.w0) / (k.w1 - k.w0)) * n, i = Math.min(n - 1, Math.floor(u)), fr = u - Math.floor(u);
  if (u >= n) { const q = E((tc - k.w1) / 0.12); return [cl5TX + P[n] + 12 * q, cl5TY4 - 22 - 26 * q]; }
  return [cl5TX + lerp(P[i], P[i + 1], fr), cl5TY4 - 19 - 16 * Math.cos(fr * Math.PI * 2)]; }
// the nib on the register: hovers over the key, taps it (down 0.12 s), lifts
function cl5TapNib(tc) { const K = cl5P4K, up = [cl5KEY[0] + 6, cl5KEY[1] - 16];
  if (tc < K.tap) return up; if (tc < K.tap + 0.12) return cl5Lerp2(up, cl5KEY, E((tc - K.tap) / 0.05)); return cl5Lerp2(cl5KEY, up, E((tc - K.tap - 0.12) / 0.15)); }
const cl5P4XW0 = cl5TX - cl5NIB_D, cl5P4XW1 = c => cl5TX + cl5TxtW(c, cl5T4)[cl5T4.length] - cl5NIB_D;
function cl5P4HostX(c, tc) { const a = cl5P4K, x1 = cl5P4XW1(c);
  if (tc < a.st0) return CP.x; if (tc < a.st1) return lerp(CP.x, cl5P4XW0, E((tc - a.st0) / (a.st1 - a.st0))); if (tc < a.w0) return cl5P4XW0;
  if (tc < a.w1) return lerp(cl5P4XW0, x1, (tc - a.w0) / (a.w1 - a.w0)); if (tc < a.b0) return x1;
  if (tc < a.g0) return lerp(x1, CP.x, E((tc - a.b0) / (a.b1 - a.b0)));
  if (tc < a.r0) return lerp(CP.x, cl5TAPX, E((tc - a.g0) / (a.g1 - a.g0)));
  return lerp(cl5TAPX, CP.x, E((tc - a.r0) / (a.r1 - a.r0))); }
const cl5P4Moving = tc => { const K = cl5P4K; return [[K.st0, K.st1], [K.w0, K.w1], [K.b0, K.b1], [K.g0, K.g1], [K.r0, K.r1]].some(([a, b]) => tc > a && tc < b); };
const cl5Squash = (tc, ts) => tc >= ts && tc < ts + 0.1 ? 0.96 : 1;
function cl5P4HostState(c, tc) { const H = CP.H, K = cl5P4K, x = cl5P4HostX(c, tc), mv = cl5P4Moving(tc), ph = (x - CP.x) / (180 * H / 400) * Math.PI;
  // box 4 is low: a little bend (shoulders down 0.02H) while he writes it and taps the register; up on his toes for the grin point
  const bend = E((tc - (K.st1 - 0.12)) / 0.15) * (1 - E((tc - K.b0) / 0.2)) + E((tc - (K.reach - 0.1)) / 0.15) * (1 - E((tc - (K.point - 0.04)) / 0.15));
  const tip = E((tc - (K.point - 0.04)) / 0.15) * (1 - E((tc - K.r0) / 0.2));
  const sq = [K.glance, K.ping + 0.06, K.toUs, K.tap, K.point, K.lookUs, K.cut, K.beam].reduce((s, ts) => s * cl5Squash(tc, ts), 1), w = 0, L = life(1, tc, w);   // Part 4's voice had ended by 215.049 (talkW 0 there; Part 5's VOICED is another voice)
  const o = { x, y: CP.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) - 0.045 * H * tip + 0.02 * H * bend };
  const full = { ...o, rot: (o.rot || 0) + L.rot, syR: L.sy * sq };
  cl5NibPose('CL5P4WRITE', full, cl5P4NibAt(c, tc), cl5PEN.CL5P4WRITE); cl5NibPose('CL5P4TAP', full, cl5TapNib(tc), cl5PEN.CL5P4TAP);
  aimPose('CL5P4AIM', full, 'r', cl5DISP, 'point', 0.27);
  const k = act([[0, 'thinking', 'chin'], [K.st0 - 0.05, 'thinking', 'CL5P4WRITE'], [K.w1 + 0.04, 'thinking', 'hang'], [K.turn - 0.05, 'smirk', 'hang'],
    [K.ping + 0.06, 'raised', 'hang'], [K.smile, 'grin', 'hang'], [K.reach, 'smirk', 'CL5P4TAP'], [K.tap + 0.1, 'grin', 'CL5P4TAP'], [K.point, 'grin', 'CL5P4AIM'], [K.r0 - 0.05, 'grin', 'hang']], tc);
  if (tc >= K.point && tc < K.point + 0.35) k.pb = snap(tc, K.point, 0.2);              // the point snaps (a little overshoot), not the 0.35 s blend
  const look = tc < K.glance ? 0.15 : tc < K.toUs ? 0.85 : tc < K.g0 ? 0.15 : tc < K.lookUs ? 0.85 : tc < K.cut ? 0.15 : tc < K.beam ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: cl5Turn(cl5PEN[k.pose] ?? 0, cl5PEN[k.pose2] ?? 0, k.pb) }; }

// ---------- box 4's doodles: a programmer at a desk (laptop), who puts his feet up while the laptop codes; a cash register beside him ----------
// box 4 is 652-756 high and its title ends near x 1390, so the doodles fill 1404-1744: register | chair + programmer | desk + laptop.
// Nothing rises within 6 px of the box line (the register's display top is 662, the programmer's head top 662).
const cl5RG = { l: 1404, r: 1508, top: 700, bot: 736, keyY: 705, strip: 717 }, cl5DR = [1408, 737, 96, 11];   // register body; drawer x, y, w, h
const cl5BodyX = y => [1412 - (y - cl5RG.top) * 8 / 36, 1500 + (y - cl5RG.top) * 8 / 36];                    // the body's sloped sides
const cl5CH = [1606, 742], cl5DESK = [1628, 1744, 708];                                                      // chair base, desk x0 x1 top
const cl5LAP = [[1652, 707], [1692, 707], [1696, 677], [1656, 677]];                                         // laptop screen (on the desk)
function cl5CodeLines(tc) { const K = cl5P4K; if (tc < K.type0) return 0; const a = Math.min(tc, K.lean) - K.type0, b = Math.max(0, tc - K.lean); return Math.min(7, Math.floor(a / 0.13 + b / 0.2)); }
function cl5Desk(c, tc) { const [x0, x1, y] = cl5DESK;
  mshape(c, q => q.rect(x0, y, x1 - x0, 6), WOOD, { seed: 1820, dx: 1, dy: 1, lw: 2.4 });
  for (const x of [x0 + 8, x1 - 8]) mshape(c, q => { q.moveTo(x, y + 6); q.lineTo(x, 749); }, null, { seed: 1821 + (x > 1700), lw: 3 });
  mshape(c, q => { q.moveTo(1648, 707.5); q.lineTo(1700, 707.5); }, null, { seed: 1823, lw: 3.4 });            // the laptop's base
  mshape(c, q => { q.moveTo(...cl5LAP[0]); for (const p of cl5LAP.slice(1)) q.lineTo(...p); q.closePath(); }, PT.sky, { seed: 1824, dx: 1, dy: 1, lw: 2.4 });
  const n = cl5CodeLines(tc), R = rng(1825);                                                                  // code lines run up the screen
  const L = [...Array(7)].map(() => [R() < 0.4 ? 6 : 0, 10 + R() * 16]);
  for (let i = Math.max(0, n - 4), j = 0; i < n; i++, j++) { const [ind, len] = L[i], yy = 684 + j * 5.5, xx = 1660 + ind - (yy - 684) * 0.13;
    mshape(c, q => { q.moveTo(xx, yy); q.lineTo(xx + len, yy); }, null, { seed: 1826 + i, lw: 2, ink: i % 3 === 1 ? PB.teal : PB.ink }); } }
function cl5Chair(c, lean) { const [x, y] = cl5CH; c.save(); c.translate(x, y - 16); c.rotate(-0.28 * lean); c.translate(-x, -(y - 16));
  mshape(c, q => q.rect(x - 22, y - 18, 42, 5), PB.legs, { seed: 1830, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(x - 20, y - 16); q.lineTo(x - 25, y - 50); }, null, { seed: 1831, lw: 4.2 }); c.restore();
  mshape(c, q => { q.moveTo(x, y - 14); q.lineTo(x, y + 2); q.moveTo(x - 15, y + 3); q.lineTo(x + 15, y + 3); }, null, { seed: 1832, lw: 3 });
  for (const s of [-1, 1]) mshape(c, q => q.arc(x + s * 14, y + 6, 2.6, 0, 7), PB.ink, { seed: 1833 + s, dx: 0, dy: 0, lw: 1.4 }); }
// the programmer (a stick doodle like the cloud's arms): sits typing, then leans back, hands behind his head, feet up on the desk
function cl5CoderState(tc) { const K = cl5P4K, p = E(since(tc, K.lean, 0.2)), bob = tc < K.lean ? Math.abs(Math.sin(tc * 22)) * 1.5 : 0;
  const wig = [K.smile, K.beam].reduce((s, t0) => s + (tc >= t0 && tc < t0 + 0.36 ? 3 * Math.sin((tc - t0) / 0.36 * Math.PI * 3) : 0), 0);
  const hip = cl5Lerp2([1606, 722], [1602, 722], p), sh = cl5Lerp2([1606, 692], [1586, 696], p), head = cl5Lerp2([1608, 676], [1578, 682], p);
  const hands = tc < K.lean ? [[1655 + bob, 703 - bob], [1667 - bob, 703]] : [cl5Lerp2([1655, 703], [1564, 676], p), cl5Lerp2([1667, 703], [1572, 670], p)];
  const elbows = tc < K.lean ? [[1626, 706], [1634, 708]] : [cl5Lerp2([1626, 706], [1562, 694], p), cl5Lerp2([1634, 708], [1590, 680], p)];
  const knee = cl5Lerp2([1628, 724], [1622, 712], p), foot = cl5Lerp2([1630, 748], [1644, 703 + wig * 0.3], p);
  return { p, hip, sh, head, hands, elbows, knee, foot, wig, happy: tc >= K.smile }; }
function cl5Coder(c, tc) { const D = cl5CoderState(tc), lim = (a, b, s) => mshape(c, q => { q.moveTo(...a); q.lineTo(...b); }, null, { seed: s, lw: 3.4 });
  cl5Chair(c, D.p);
  lim(D.hip, D.knee, 1840); lim(D.knee, D.foot, 1841);                                                                    // the leg
  mshape(c, q => q.ellipse(D.foot[0] + 4, D.foot[1] - (D.p > 0.5 ? 2 : 0), 6, 3, D.p > 0.5 ? -1.2 : 0, 0, 7), PB.ink, { seed: 1842, dx: 0, dy: 0, lw: 1.4 });
  mshape(c, q => { q.moveTo(...D.sh); q.lineTo(...D.hip); }, null, { seed: 1843, lw: 9, ink: PB.teal });                  // the hoodie body
  for (let i = 0; i < 2; i++) { lim(D.sh, D.elbows[i], 1844 + i * 2); lim(D.elbows[i], D.hands[i], 1845 + i * 2); }
  mshape(c, q => q.arc(D.head[0], D.head[1], 12, 0, 7), '#E0A27E', { seed: 1850, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => { q.arc(D.head[0], D.head[1] - 2, 12.5, Math.PI * 1.05, Math.PI * 1.95); }, null, { seed: 1851, lw: 4.4 });   // hair
  const ex = D.p > 0.5 ? 3 : 5;                                                                                           // eyes: on the screen, then up to us
  for (const s of [-1, 1]) { const x0 = D.head[0] + ex + s * 4.5, y0 = D.head[1] + 1;
    if (D.happy) mshape(c, q => { q.moveTo(x0 - 2.5, y0 + 1); q.quadraticCurveTo(x0, y0 - 3, x0 + 2.5, y0 + 1); }, null, { seed: 1852 + s, lw: 1.8 });
    else mshape(c, q => q.arc(x0, y0, 1.6, 0, 7), PB.ink, { seed: 1854 + s, dx: 0, dy: 0, lw: 1 }); }
  mshape(c, q => { q.moveTo(D.head[0] + ex - 4, D.head[1] + 6); q.quadraticCurveTo(D.head[0] + ex, D.head[1] + (D.happy ? 10 : 8), D.head[0] + ex + 4, D.head[1] + 6); }, null, { seed: 1856, lw: 1.8 }); }
// the cash register: body (marigold, three keys), a thin strip under the keys (the CODE slice), a drawer, a display on a post
function cl5Register(c, tc) { const K = cl5P4K, { l, r, top, bot, strip } = cl5RG;
  const jig = [K.ping, K.tap].reduce((s, t0) => s + (tc >= t0 ? 0.05 * Math.exp(-8 * (tc - t0)) * Math.sin(30 * (tc - t0)) : 0), 0);
  const dOpen = tc < K.ping ? 0 : snapOut(clamp((tc - K.ping) / 0.14)) * 18 - (tc >= K.tap ? 7 * Math.sin(clamp((tc - K.tap) / 0.22) * Math.PI) : 0);
  const sl = tc < K.slide ? 0 : snapOut(clamp((tc - K.slide) / 0.2)), sx = 16 * sl, sy = -3 * Math.sin(clamp((tc - K.slide) / 0.2) * Math.PI);
  c.save(); c.translate((l + r) / 2, bot + 12); c.rotate(jig); c.translate(-(l + r) / 2, -(bot + 12));
  const [dx, dy, dw, dh] = cl5DR; mshape(c, q => q.rect(dx + dOpen, dy, dw, dh), '#D9B98A', { seed: 1860, dx: 1, dy: 1, lw: 2.4 });   // the drawer
  if (dOpen > 4) for (let i = 0; i < 3; i++) mshape(c, q => q.ellipse(dx + dw + dOpen - 14 - i * 11, dy + 1, 5, 2, 0, 0, 7), PB.marigold, { seed: 1861 + i, dx: 0, dy: 0, lw: 1.4 });
  mshape(c, q => q.rect(1452, 688, 8, top - 688), PB.legs, { seed: 1864, dx: 1, dy: 1, lw: 2 });                          // the display's post
  mshape(c, q => q.rect(l, 662, r - l, 27), '#FFFFFF', { seed: 1865, dx: 1, dy: 1, lw: 2.4 });                             // the display
  const cutY = tc >= K.slide ? strip : bot, [a0, a1] = cl5BodyX(cutY);
  mshape(c, q => { q.moveTo(1412, top); q.lineTo(1500, top); q.lineTo(a1, cutY); q.lineTo(a0, cutY); q.closePath(); }, PB.marigold, { seed: 1866, dx: 2, dy: 1, lw: 2.6 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.rect(1420 + i * 29, cl5RG.keyY, 14, 7), '#FFFFFF', { seed: 1867 + i, dx: 0, dy: 0, lw: 1.8 });
  if (tc >= K.slide) { const [b0, b1] = cl5BodyX(bot); c.save(); c.translate(sx, sy);                                     // the CODE slice, out on its own
    mshape(c, q => { q.moveTo(a0, strip); q.lineTo(a1, strip); q.lineTo(b1, bot); q.lineTo(b0, bot); q.closePath(); }, PB.marigold, { seed: 1870, dx: 1, dy: 1, lw: 2.6 });
    writeOn(c, tc, K.code, 'CODE', (l + r) / 2, bot - 3, 16, PB.ink, { rate: 22, seed: 1871 }); c.restore(); }
  else if (tc >= K.cut) { const p = since(tc, K.cut, 0.22), [x0, x1] = cl5BodyX(strip);                                    // the dashed cut line
    for (let i = 0; i < 8; i++) { const u0 = i / 8, u1 = u0 + 0.07; if (p < u1) break; mshape(c, q => { q.moveTo(lerp(x0 - 6, x1 + 6, u0), strip); q.lineTo(lerp(x0 - 6, x1 + 6, u1), strip); }, null, { seed: 1872 + i, lw: 2.4, ink: PB.coral }); } }
  // the display: $1B on the tap, an arrow on "more than", $5B on "fivefold"
  writeOn(c, tc, K.tap + 0.06, '$1B', 1427, 683, 18, null, { rate: 20, seed: 1880 });
  const pa = since(tc, K.arrow, 0.15); if (pa > 0) { strokePart(c, [[1443, 676], [1465, 676]], E(pa), PB.ink, 2.6);
    if (pa >= 1) strokePart(c, [[1458, 671], [1466, 676], [1458, 681]], 1, PB.ink, 2.6); }
  writeOn(c, tc, K.five, '$5B', 1487, 683, 18, PB.teal, { rate: 20, seed: 1881 });
  c.restore();
  // two coins hop out of the drawer on the ping and drop back in; on the last beat one hops onto the CODE slice and stays
  for (let i = 0; i < 2; i++) { const d = tc - K.ping - 0.04 - i * 0.08; if (d < 0 || d > 0.45) continue; const s = d / 0.45, x0 = dx + dw + 4 - i * 14;
    c.save(); c.translate(x0 + 10 * s, dy - 4 - 40 * Math.sin(s * Math.PI)); cl5Coin(c, Math.abs(Math.cos(s * 9)) * 0.55 + 0.15, 0.7, 1882 + i * 2); c.restore(); }
  if (tc >= K.coin) { const s = clamp((tc - K.coin) / 0.4), p0 = [dx + dw + dOpen - 10, dy - 2], p1 = [r + 8, strip - 8];   // onto the slice's end, where it sticks out past the body
    const [x, y] = cl5QB(p0, [lerp(p0[0], p1[0], 0.5), 672], p1, s), b = s >= 1 ? 1 - 0.15 * Math.exp(-9 * (tc - K.coin - 0.4)) * Math.cos(16 * (tc - K.coin - 0.4)) : 1;
    c.save(); c.translate(x, y); cl5Coin(c, (s < 1 ? Math.abs(Math.cos(s * 8)) * 0.55 + 0.15 : 0.7) * (2 - b), 0.7 * b, 1886); c.restore(); }
  if (tc >= K.loop) strokePart(c, circlePts((l + r) / 2 + 16, 727, 72, 19, 1890), E(since(tc, K.loop, 0.32)), PB.coral, 4.5); }
function cl5Box4(c, tc) { const K = cl5P4K;
  writeOn(c, tc, K.w0, cl5T4, cl5TX, cl5TY4, cl5TS, null, { rate: cl5RATE, seed: 1754, align: 'left' });   // on twos, like his hand
  if (tc < K.draw0) return;
  const pd = since(tc, K.draw0, K.fill - K.draw0);
  if (pd < 1) { const [x0, x1, y] = cl5DESK; strokePart(c, [[x0, y], [x1, y], [x1, y + 6], [x0, y + 6], [x0, y]], E(pd), PB.ink, 2.6);   // the desk + laptop draw on
    strokePart(c, [...cl5LAP, cl5LAP[0]], E(pd), PB.ink, 2.4); strokePart(c, [[cl5CH[0] - 22, cl5CH[1] - 16], [cl5CH[0] + 20, cl5CH[1] - 16], [cl5CH[0] + 20, cl5CH[1] - 12]], E(pd), PB.ink, 2.6); }
  else cl5Desk(c, tc);
  if (tc >= K.reg) popIn(c, tc, K.reg, 1456, 748, cc => { cc.translate(-1456, -748); cl5Register(cc, tc); });
  if (tc >= K.fill) popIn(c, tc, K.fill, 1606, 748, cc => { cc.translate(-1606, -748); cl5Coder(cc, tc); }, { dur: 0.25 }); }

// ---------- the page for all four views ----------
// ---------- the page as Part 4 left it (p4 cl4cluePage at Part 4's end, every box settled) ----------
function cl5OldPage(c, tc) { cl5Base(c); cl5Box2(c, tc); cl5Box3(c, tc); cl5Box4(c, tc); }

// ---------- OPEN_OLD: Part 4's last frame (p4/timeline.js: box4_slice 211.765-215.05 = Part 4's END; drawn 1 ms before the end, as a turn does) ----------
// p4 box4_slice's camera; the host from p4's cl4HostState at 215.049 (his line had ended: talk 0): at his mark, grin, look 0.15, pose hang.
const cl5P4 = { mv: MOVE.hand([1.68, 1252, 446], { hand: 1.2 }), sh: ['box4_slice', 211.765, 215.05], t: 215.049 };
OPEN_OLD = c => { const tc = twos(cl5P4.t); drawShot(c, cl5P4.mv, cl5P4.sh, cl5P4.t, q => { cl5OldPage(q, tc); const S = cl5P4HostState(q, tc); S.talk = 0; cl5DrawHost(q, S, tc); }); };

// ================= Part 5: clue five =================
// box 5 (1000-1760 x 776-880) is low, at his shins from his mark: he steps forward and down-left (feet y 930 -> 1000, CL5DY; x 840 -> XW) and bends a
// little (shoulders down 0.04H), a step clear of the boxes so his head, elbow and marker hand never cover their left ends (fix round 2, 1 Dec):
// from there he aims his marker at box 5's corner on "five." and the whole title writes itself on in his ink (his nib can't reach it from there).
const cl5T5 = '5. THE RED LINES', cl5TY5 = 848, cl5RATE5 = 21, cl5DY = 70, cl5XW = 660;   // XW: where he stands (left of the boxes: head 532-788)
// the doodle sits a little lower than first built (1 Dec): the $965B loop keeps clear of box 5's top line and of red line B
const cl5LA = [[1600, 852], [1708, 852]], cl5LB = [[1708, 830], [1600, 830]];                       // the two red lines (B is drawn back, right to left)
const cl5AR = [[1606, 868], [1626, 856], [1638, 862], [1654, 840], [1664, 846], [1676, 818], [1684, 824], [1694, 810]];   // the price arrow (a zigzag climb)
const cl5LO = [1518, 866, 28], cl5HI = [1586, 812, 26];                                          // $380B at the bottom (left of the tail), $965B at the top
const cl5TAP = [1654, 841];                                                              // where he points (from his mark, arm out): between the two red lines
const cl5V380 = '$380B', cl5V965 = '$965B', cl5RATEN = 14;
// where the arrow crosses each red line (x on the line) and how far along the arrow that is (0..1 of its length)
const cl5ArLen = (() => { const L = [0]; for (let i = 1; i < cl5AR.length; i++) L.push(L[i - 1] + Math.hypot(cl5AR[i][0] - cl5AR[i - 1][0], cl5AR[i][1] - cl5AR[i - 1][1])); return L; })();
const cl5Cross = y => { for (let i = 1; i < cl5AR.length; i++) { const [a, b] = [cl5AR[i - 1], cl5AR[i]]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1] && b[1] < a[1]) { const f = (a[1] - y) / (a[1] - b[1]);
  return { x: lerp(a[0], b[0], f), u: (cl5ArLen[i - 1] + f * (cl5ArLen[i] - cl5ArLen[i - 1])) / cl5ArLen[cl5ArLen.length - 1] }; } } return null; };
const cl5XA = cl5Cross(cl5LA[0][1]), cl5XB = cl5Cross(cl5LB[0][1]);
const cl5ArAt = u => { const s = clamp(u) * cl5ArLen[cl5ArLen.length - 1]; let i = 1; while (i < cl5AR.length - 1 && cl5ArLen[i] < s) i++; const f = (s - cl5ArLen[i - 1]) / ((cl5ArLen[i] - cl5ArLen[i - 1]) || 1);
  return [lerp(cl5AR[i - 1][0], cl5AR[i][0], f), lerp(cl5AR[i - 1][1], cl5AR[i][1], f)]; };
const cl5HEAD = (() => { const a = cl5AR[cl5AR.length - 2], b = cl5AR[cl5AR.length - 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], L = 16;
  const rot = (v, g) => [v[0] * Math.cos(g) - v[1] * Math.sin(g), v[0] * Math.sin(g) + v[1] * Math.cos(g)], l = rot(u, 0.55), r = rot(u, -0.55);
  return [[b[0] - l[0] * L, b[1] - l[1] * L], b, [b[0] - r[0] * L, b[1] - r[1] * L]]; })();
// a text's prefix widths at a size (measured once in the page; node: an estimate, nothing is drawn there)
const cl5MW = {};
function cl5MeasW(c, s, size) { const k = s + '|' + size; if (cl5MW[k]) return cl5MW[k]; const real = !!(c && c.measureText); if (real) { c.save(); c.font = `${size}px "Marker Felt"`; }
  const P = [...Array(s.length + 1)].map((_, i) => real ? c.measureText(s.slice(0, i)).width : i * size * 0.5); if (real) { c.restore(); cl5MW[k] = P; } return P; }

// ---------- the clock (seconds, all from Kai's voice) ----------
const cl5Clue = T('a5_clue', 'Clue five'), cl5Fight = T('a5_clue', 'The fight with the Pentagon'), cl5Stop = T('a5_clue', "doesn't stop the price");
const cl5More = T('a5_clue', 'more than doubled');
const cl5Five = wd('five.', cl5Clue), cl5PriceW = wd('price', cl5Stop), cl5Climb = wd('climbing.', cl5Stop), cl5By = wd('By', cl5Climb[1]), cl5May = wd('May,', cl5By[1]);
const cl5ItW = wd('it', cl5May[1]), cl5Doubled = wd('doubled.', cl5More);
const cl5K = (() => {
  // clue_page5: the turn lands on him at his mark, chin in hand; on "Clue" he glances at box 5 and steps forward and down-left (clear of the boxes);
  // w0 ("five."): his arm snaps out, marker aimed at box 5's corner, and the whole title writes itself on; b0: his hand drops to his side
  const glance = cl5Clue - 0.02, st0 = glance + 0.18, st1 = st0 + 0.22, w0 = st1 + 0.02, w1 = w0 + cl5T5.length / cl5RATE5, b0 = w1 + 0.02, b1 = V1('clue_page5') - 0.03;
  // fight_doodle ("The fight with the Pentagon"): two red lines, A then B (B drawn back), while he watches from his mark; "doesn't": deadpan
  // face to us, his arm out pointing at the lines, held through "stop the price"; then arms crossed
  const a1 = V0('fight_doodle') + 0.14, la1 = a1 + 0.2, lb0 = la1 + 0.08, lb1 = lb0 + 0.2, pt = cl5Stop + 0.04;
  // "price": $380B at the bottom; "from climbing.": the arrow climbs from the tail, through line A, then through line B in the pause after
  // "climbing." (the block's big beat), the arrowhead; "By May,": $965B at the top
  const n1 = cl5PriceW[1], n1e = n1 + cl5V380.length / cl5RATEN, ar0 = n1e + 0.08, ar1 = ar0 + (cl5Climb[2] + 0.45 - ar0) / Math.pow(cl5XB.u, 1 / 1.6);   // line B breaks 0.45 s after "climbing." (a clear run-up for the hit)
  const brkA = lerp(ar0, ar1, Math.pow(cl5XA.u, 1 / 1.6)), brkB = lerp(ar0, ar1, Math.pow(cl5XB.u, 1 / 1.6)), hd0 = ar1 + 0.04, hd1 = hd0 + 0.12;
  const m0 = cl5By[1] - 0.02, m1 = m0 + cl5V965.length / cl5RATEN;
  // fight_numbers ("more than doubled"): a coral loop round $965B on "more"; MORE THAN DOUBLED slaps on below on "doubled."; a glint on $965B
  const loop = cl5More + 0.04, dbl = cl5Doubled[1], glint = dbl + 0.85;
  return { glance, st0, st1, w0, w1, b0, b1, a1, la1, lb0, lb1, pt, ptEnd: n1e + 0.1, up0: n1e + 0.1, up1: n1e + 0.55, n1, n1e, ar0, ar1, brkA, brkB, hd0, hd1, m0, m1,
    toUs: brkB + 0.22, toBox: m0 - 0.15, itW: cl5ItW[1], loop, dbl, glint }; })();

// ---------- the host: where he stands (x, feet y), his walk, his poses ----------
// he never walks along box 5 (preview fix 1 Dec): one step forward and down-left (clear of the boxes), one step back up onto his mark after the point
const cl5Spans = K => [[K.st0, K.st1], [K.up0, K.up1]];
function cl5Place(c, tc) { const K = cl5K, pu = E(clamp((tc - K.up0) / (K.up1 - K.up0)));
  const y = 930 + cl5DY * E(clamp((tc - K.st0) / (K.st1 - K.st0))) * (1 - E(clamp((tc - K.up0) / (K.up1 - K.up0))));   // stays stepped down (beside box 5) for the point, steps up after it
  let x;
  if (tc < K.st0) x = CP.x; else if (tc < K.st1) x = lerp(CP.x, cl5XW, E((tc - K.st0) / (K.st1 - K.st0))); else x = lerp(cl5XW, CP.x, pu);
  return { x, y }; }
const cl5PEN5 = { chin: -2.5, CL5FL: 0.5, hang: 1.0, crossed: -2.3, CL5PT: 0.25 };
// an arm straight out (full reach) from the stepped-down spot, the marker in line with it, aimed at a page point: CL5FL at box 5's top-left corner
// (the title writes itself on), CL5PT at the climbing arrow between the red lines (the deadpan point). Fist and nib stay left of the boxes (x < 1000).
const cl5FLT = [1000, 790];
function cl5AimPose(name, full, tgt) { reachPose(name, full, 'r', tgt, 'fist', 'hang'); const h = handPos({ ...full, pose: name, pose2: null }, 'r');
  cl5PEN5[name] = Math.atan2(tgt[1] - h[1], tgt[0] - h[0]); }
function cl5HostState(c, tc) { const H = CP.H, K = cl5K, P = cl5Place(c, tc), mv = cl5Spans(K).some(([a, b]) => tc > a && tc < b), ph = (P.x - CP.x + (P.y - 930)) / (180 * H / 400) * Math.PI;
  // a little bend while his marker is on box 5 (shoulders down 0.04H), straight for the walk home
  const bend = E((tc - (K.st0 + 0.05)) / 0.2) * (1 - E((tc - K.up0) / 0.2));
  const sq = [K.glance, K.pt, K.brkB, K.toUs, K.itW].reduce((s, ts) => s * cl5Squash(tc, ts), 1), w = talkW(tc, VOICED), L = life(1, tc, w);
  const o = { x: P.x, y: P.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) + 0.04 * H * bend };
  const full = { ...o, rot: L.rot, syR: L.sy * sq };
  cl5AimPose('CL5FL', full, cl5FLT); cl5AimPose('CL5PT', full, cl5TAP);
  const k = act([[0, 'thinking', 'chin'], [K.w0 - 0.14, 'thinking', 'CL5FL'], [K.b0, 'thinking', 'hang'], [K.pt - 0.1, 'deadpan', 'CL5PT'],
    [K.ptEnd, 'deadpan', 'crossed'], [K.brkB + 0.02, 'smirk', 'crossed'], [K.itW, 'smirk', 'crossed']], tc);
  for (const t0 of [K.w0 - 0.14, K.pt - 0.1]) if (tc >= t0 && tc < t0 + 0.35) k.pb = snap(tc, t0, 0.2);   // the aim and the point snap out (a little overshoot)
  const look = tc < K.glance ? 0.15 : tc < K.pt - 0.05 ? 0.85 : tc < K.n1 ? 0.15 : tc < K.toUs ? 0.85 : tc < K.toBox ? 0.15 : tc < K.itW ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: cl5Turn(cl5PEN5[k.pose] ?? 0, cl5PEN5[k.pose2] ?? 0, k.pb) }; }

// ---------- box 5: title, two red lines, the price arrow through them, $380B -> $965B ----------
function cl5RedLine(c, P, p, tc, tBrk, xB, seed) { const D = densify(P, 14), q = clamp(p); if (q <= 0) return;
  if (tc < tBrk) { strokePart(c, D, q, PB.coral, 6); return; }
  // broken where the arrow went through: a gap opens (6 -> 9 px each side), two chips fly off and settle below the line
  const g = 6 + 3 * E(clamp((tc - tBrk) / 0.12)), y = P[0][1], lo = Math.min(P[0][0], P[1][0]), hi = Math.max(P[0][0], P[1][0]);
  strokePart(c, densify([[lo, y], [xB - g, y]], 10), 1, PB.coral, 6); strokePart(c, densify([[xB + g, y], [hi, y]], 10), 1, PB.coral, 6);
  const f = E(clamp((tc - tBrk) / 0.3)), R = rng(seed);
  for (const s of [-1, 1]) { const dx = s * (7 + 9 * f + R() * 2), dy = -10 * Math.sin(f * Math.PI) + 7 * f, x0 = xB + dx, y0 = y + dy;
    strokePart(c, [[x0 - 3, y0 - s * 1.5], [x0 + 3, y0 + s * 1.5]], 1, PB.coral, 4); } }
function cl5Box5(c, tc) { const K = cl5K;
  writeOn(c, tc, K.w0, cl5T5, cl5TX, cl5TY5, cl5TS, null, { rate: cl5RATE5, seed: 1755, align: 'left' });     // on twos, like his hand
  if (tc >= K.a1) cl5RedLine(c, cl5LA, (tc - K.a1) / (K.la1 - K.a1), tc, K.brkA, cl5XA.x, 1771);
  if (tc >= K.lb0) cl5RedLine(c, cl5LB, (tc - K.lb0) / (K.lb1 - K.lb0), tc, K.brkB, cl5XB.x, 1772);
  writeOn(c, tc, K.n1, cl5V380, cl5LO[0], cl5LO[1], cl5LO[2], null, { rate: cl5RATEN, seed: 1773, align: 'left' });
  if (tc >= K.ar0) { const p = Math.pow(clamp((tc - K.ar0) / (K.ar1 - K.ar0)), 1.6), D = []; for (let i = 0; i <= 60; i++) D.push(cl5ArAt(i / 60)); strokePart(c, D, p, PB.ink, 5); }
  if (tc >= K.hd0) strokePart(c, densify(cl5HEAD, 6), clamp((tc - K.hd0) / (K.hd1 - K.hd0)), PB.ink, 5);
  writeOn(c, tc, K.m0, cl5V965, cl5HI[0], cl5HI[1], cl5HI[2], null, { rate: cl5RATEN, seed: 1774, align: 'left' });
  if (tc >= K.loop) { const W5 = cl5MeasW(c, cl5V965, cl5HI[2])[cl5V965.length]; strokePart(c, circlePts(cl5HI[0] + W5 / 2, cl5HI[1] - 9, W5 / 2 + 11, 14, 1775), E(clamp((tc - K.loop) / 0.3)), PB.coral, 5); }
  if (tc >= K.glint && tc < K.glint + 0.45) { const W5 = cl5MeasW(c, cl5V965, cl5HI[2])[cl5V965.length], q = Math.sin(clamp((tc - K.glint) / 0.45) * Math.PI), gx = cl5HI[0] + W5 + 6, gy = cl5HI[1] - 22;
    c.save(); c.translate(gx, gy); c.scale(q, q); mshape(c, p => { p.moveTo(0, -9); p.lineTo(2.2, -2.2); p.lineTo(9, 0); p.lineTo(2.2, 2.2); p.lineTo(0, 9); p.lineTo(-2.2, 2.2); p.lineTo(-9, 0); p.lineTo(-2.2, -2.2); p.closePath(); }, PB.marigold, { seed: 1776, dx: 1, dy: 1, lw: 2 }); c.restore(); } }

// ---------- the page for all three views ----------
function cl5cluePage(c, t) { const tc = twos(t); cl5OldPage(c, tc); cl5Box5(c, tc);
  const S = cl5HostState(c, tc); S.talk = mouthAt(t, VOICED); cl5DrawHost(c, S, tc);
  cue(c, t, cl5K.dbl, 'MORE THAN DOUBLED', 1650, 952, { size: 34, seed: 1778 }); }  // fight_numbers: on the clear paper under box 5 (no date tag here: dates live on the trading floor)
const cl5Ppl = t => { const P = cl5Place(null, twos(t)); return [[P.x, P.y, CP.H, 'host']]; };
Object.assign(VIEWS, {
  // wide: the whole page (after the page turn), hand-held: the host at his mark (chin), boxes 1-4 as Part 4 left them, box 5 empty below
  clue_page5: { mv: MOVE.hand([1.04, 960, 540], { hand: 1.0 }), draw: (c, t) => cl5cluePage(c, t), ppl: cl5Ppl },
  // medium (x1.4 the size): boxes 1-5 and the host (cut at the thighs); the counter's corner sits over the empty paper above box 1
  fight_doodle: { mv: MOVE.hand([1.30, 1182, 495], { hand: 1.2 }), draw: (c, t) => cl5cluePage(c, t), ppl: cl5Ppl },
  // insert (page x 1440-1920, y 770-1040): box 5's doodle (the red lines, the arrow, the numbers), the title and box 4 (ends y 756) out; the host at his mark, out of frame
  fight_numbers: { mv: MOVE.hand([4.0, 1680, 905], { hand: 0.6 }), draw: (c, t) => cl5cluePage(c, t), ppl: cl5Ppl } });

EVENT_BLOCKS.push((add, ev, S) => { const k = cl5K;
  add(k.glance + 0.02, 'quick-swoosh-accent', -26);                                   // "Clue": he glances at box 5 (chin in hand)
  ev.push(...stepEvents(k.st0, k.st1, 180, { gain: -24 }));                            // steps forward and down to box 5
  add(k.w0 - 0.14, 'quick-swoosh-accent', -26);                                       // his arm snaps out, marker aimed at box 5
  add(k.w0, 'pen-writing', -11);                                                       // 5. THE RED LINES writes itself on in his ink
  ev.push(...stepEvents(k.up0, k.up1, 70, { gain: -26 }));                             // steps back up onto his mark after the point
  add(k.a1, S.write, -15); add(k.lb0, S.write, -15);                                   // red line A, red line B
  add(k.pt - 0.08, 'quick-swoosh-accent', -20);                                        // deadpan point (arm out) on "doesn't"
  add(k.n1, S.write, -16);                                                             // $380B writes on, on "price"
  add(k.ar0, S.write, -13); add(k.ar0 + 0.05, 'whoosh-fast', -26);                     // the arrow climbs (speeding up)
  add(k.brkA, 'paper-flick', -18); add(k.brkA + 0.01, 'pop-hard', -26);                // through red line A
  add(k.brkB, 'impact-blow', -16); add(k.brkB, 'paper-flick', -14); add(k.brkB + 0.01, 'pop-hard', -20);   // THROUGH red line B: the big beat (pause after "climbing.")
  add(k.hd0, S.write, -18);                                                            // the arrowhead
  add(k.toUs, 'quick-swoosh-accent', -28); add(k.itW, 'quick-swoosh-accent', -28);                                             // he smirks at us
  add(k.m0, S.write, -16);                                                             // $965B on "By May,"
  add(k.loop, S.write, -15); add(k.loop + 0.28, S.badge, -24);                         // fight_numbers: the coral loop round $965B on "more"
  add(k.dbl, S.pop, -14);                                                              // MORE THAN DOUBLED slaps on
  add(k.glint, 'sparkle-magic', -28);                                                  // a glint on $965B
});
