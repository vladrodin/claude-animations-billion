// Part 6 block M: ANSWER (p6_answer.js, prefix an). The host's clue page, as Part 5's p5_clue.js left it (p5_clue.js is NOT loaded in Part 6: what
// this block needs from it is copied here with the an5 prefix and Part 5's clock hard-coded, read from p5 in node 1 Dec, as p5_clue.js copied Part 4's).
// Edit ONLY this file.
//   OPEN_OLD      Part 5's last frame (p5 fight_numbers at 239.944, 1 ms before Part 5's END 239.945): insert x4 on box 5's doodle, MORE THAN DOUBLED
//                 under it, the host at Part 5's mark (840) out of frame. Block A's opening page turn lifts it.
//   clue_all      wide: the page, boxes 1-5 as Part 5 left them; the host walks left to his Part 6 mark (440, clearing the paper between him and the
//                 boxes); "solve": excited hips; then thinking chin, looking at the boxes
//   box1..box5    closes on each box: on "Clue N" a marigold wash glows over it and a marigold knot pops at its left edge (under the number); on its
//                 key word (costs / anyway / buy / code) the knot fills teal with a white tick. box5 pulls out: on "not" ONE teal line draws down
//                 through the five knots, leaves box 5 by its left edge and climbs a zigzag up the free paper to the RECORD bell (pops in on "Pentagon")
//   host_verdict  medium: the line lands on the bell 0.45 s after "climb." (THE BIG BEAT: the bell rings, ringing lines, a small shake); the host
//                 looks up (raised), turns to the lens on "answer" (smirk, arms crossed) and caps his marker
//   all_lines     wide (level high): ALL 5 slaps on; a marigold pulse runs the whole line, each knot and box flashes as it passes, a small ring at the bell
//   brake_box     close on box 2: "cost": a coral brake bar slams across the line under box 2; "billions": the line strains (never breaks);
//                 "investors": a pulse runs down from box 1, knocks the bar off and goes on, unbroken; "coming": knot 2 flashes
//   money_line    close on boxes 1-4: "money": a $ coin slides down the line from box 1 into knot 3; "keeps": a second into knot 4
//   fight_line    close, panning up the climb: LAWSUIT, FTX, PENTAGON stamp beside it on their words; "none of it stops the climb": a pulse climbs
//                 past them to the bell (a small ring)
//   market_turn   medium: deadpan shrug on "the stock market"; "market": the line creeps on past the bell; "turn.": it dips (coral)
// No emotion sounds (he talks through the block). Every Part 6 time comes from the voice (T / wd / V0 / V1). a6_answer_2's whisper ghost words
// after "climb." are never used: every wd() anchor here is a real word before them.
const CP = { x: 440, y: 930, H: 640 };   // Part 6's mark on the clue page. Unprefixed on purpose: chk.js reads CP for views whose drawing calls *cluePage*

// ---------- copied from p5_clue.js (an5 -> an5, an5CP -> an5CP = Part 5's mark; Part 5's clock an5K hard-coded as an5K) ----------
const an5CP = { x: 840, y: 930, H: 640 };   // Part 5's mark (the page as Part 5 left it)

// ---------- copied from p4_clue.js (cl4 -> an5; Part 4's clock cl4CK -> an5P4K, hard-coded; Part 4's poses CL4* -> AN5P4*) ----------
const an5BOX = [0, 1, 2, 3, 4].map(i => [1000, 280 + i * 124, 760, 104]);
const an5TS = 54, an5TX = 1060, an5NIB_D = 195, an5PEN_L = 0.075, an5HR = 0.037;   // as Parts 1-3: the host walks an5NIB_D px left of the nib
const an5T1 = '1. THE RULE', an5TY1 = 352, an5T2 = '2. THE BRAKE', an5TY2 = 476, an5T3 = '3. THE RENT', an5TY3 = 600, an5T4 = '4. THE CODER', an5TY4 = 724;
const an5CIRC = [1612, 320, 112, 60];                                                // Part 1's coral loop round DATA / CHIPS

// prefix widths of a line in its font (measured once in the page; node has no canvas: an estimate there, nothing is drawn in node)
const an5TW = {};
function an5TxtW(c, s) { if (an5TW[s]) return an5TW[s]; const real = !!(c && c.measureText); if (real) { c.save(); c.font = `${an5TS}px "Marker Felt"`; }
  const P = [...Array(s.length + 1)].map((_, i) => real ? c.measureText(s.slice(0, i)).width : i * an5TS * 0.5); if (real) { c.restore(); an5TW[s] = P; } return P; }

// ---------- the page as Parts 1-2 left it (p3_clue.js cl3Base: same seeds and order, everything settled) ----------
function an5PriceTag(c, x, y) { const hx = x + 26, hy = y + 16;                                  // the $$$ tag at rest on RULE's E
  mshape(c, p => { p.moveTo(x + 2, y); p.quadraticCurveTo(x + 18, y + 12, hx, hy); }, null, { seed: 1730, lw: 2.4 });
  c.save(); c.translate(hx, hy);
  mshape(c, p => { p.moveTo(-20, 16); p.lineTo(-10, 2); p.lineTo(10, 2); p.lineTo(20, 16); p.lineTo(20, 62); p.lineTo(-20, 62); p.closePath(); }, '#FFF6D8', { seed: 1731, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, p => p.arc(0, 9, 3.5, 0, 7), null, { seed: 1732, lw: 2 }); mtext(c, '$$$', 0, 46, 20, PB.coral, { seed: 1733 }); c.restore(); }
function an5Base(c) { paperB(c, 6); spiral(c); header(c, 1e3, 0, 'THE CLUES', { size: 56, x: 1030, y: 230, seed: 1701 });
  an5BOX.forEach(([x, y, w, h], i) => clueBox(c, x, y, w, h, i + 1, { num: true }));
  mtext(c, an5T1, an5TX, an5TY1, an5TS, null, { seed: 1702, align: 'left' });                    // 1. THE RULE
  an5PriceTag(c, an5TX + an5TxtW(c, an5T1)[an5T1.length] + 2, an5TY1 - 34);
  strokePart(c, densify([[1510, 372], [1700, 372]], 10), 1, PB.ink, 4);                          // the bars' base line
  for (const [x, col, s, lab] of [[1530, PB.teal, 1710, 'DATA'], [1620, PB.coral, 1714, 'CHIPS']]) { mshape(c, q => q.rect(x, 300, 60, 70), col, { seed: s, dx: 2, dy: 1 });
    c.save(); c.translate(x + 30, 352); mtext(c, lab, 0, 0, 17, '#FFFFFF', { seed: s + 3 }); c.restore();
    c.save(); c.translate(x + 30, 323); mtext(c, '$', 0, 0, 25, '#FFFFFF', { seed: s + 2 }); c.restore(); }
  strokePart(c, circlePts(...an5CIRC, 1720), 1, PB.coral, 9); }

// ---------- box 2 as Part 2 left it (p3_clue.js cl3Box2 with Part 2's clock cl3P2K: long past, settled) ----------
const an5P2K = { w0: 91.92, w1: 93.0109090909091, lev: 95.7, in1: 95.79, hop1: 96.87, in2: 97.8, hop2: 97.92, land2: 98.5 };   // = p3_clue.js cl3P2K
const an5LV = [1503, 496], an5LVL = 34, an5LVA = -0.75;
const an5A0 = [1417, 502], an5AC = [1487, 398], an5A1 = [1605, 494], an5A2 = [1655, 502], an5A3 = [1713, 502], an5BAG = 0.6, an5HOP = 0.42, an5SKIP = 0.16;
const an5Arc = s => [(1 - s) * (1 - s) * an5A0[0] + 2 * s * (1 - s) * an5AC[0] + s * s * an5A1[0], (1 - s) * (1 - s) * an5A0[1] + 2 * s * (1 - s) * an5AC[1] + s * s * an5A1[1]];
const an5ARC = [...Array(41)].map((_, i) => an5Arc(i / 40));
function an5Lever(c, tc, t0) { if (tc < t0) return; const [x, y] = an5LV, g = E(since(tc, t0 + 0.08, 0.12)), L = an5LVL * Math.max(0.05, g), tip = [x + Math.sin(an5LVA) * L, y - Math.cos(an5LVA) * L];
  popIn(c, tc, t0, x, y + 2, cc => mshape(cc, q => q.rect(-28, -4, 56, 8), PB.legs, { seed: 1761, dx: 2, dy: 1, lw: 2.6 }), { dur: 0.2 });
  if (g > 0) mshape(c, q => capsule(q, x, y, tip[0], tip[1], 5.5, 4.5), '#C9CED6', { seed: 1762, dx: 1, dy: 1, lw: 2.8 });
  popIn(c, tc, t0 + 0.2, x + Math.sin(an5LVA) * an5LVL, y - Math.cos(an5LVA) * an5LVL, cc => mshape(cc, q => q.arc(0, 0, 10, 0, 7), PB.coral, { seed: 1763, dx: 1, dy: 1, lw: 2.8 })); }
function an5BagAt(tc, tIn, tHop, tShove) { if (tc < tIn) return null;
  if (tc < tHop) return { x: an5A0[0], y: an5A0[1], rot: 0, sx: 1, sy: 1, q: pop(since(tc, tIn, 0.3)) };
  const d = tc - tHop;
  if (d < an5HOP) { const s = d / an5HOP, [x, y] = an5Arc(s); return { x, y, rot: -0.2 * Math.cos(s * Math.PI), sx: 0.94, sy: 1.08, q: 1 }; }
  if (d < an5HOP + an5SKIP) { const u = (d - an5HOP) / an5SKIP; return { x: lerp(an5A1[0], an5A2[0], u), y: lerp(an5A1[1], an5A2[1], u) - Math.sin(u * Math.PI) * 12, rot: 0.2 * (1 - u), sx: 0.96, sy: 1.05, q: 1 }; }
  const dl = d - an5HOP - an5SKIP, sy = 1 - 0.2 * Math.exp(-9 * dl) * Math.cos(16 * dl);
  if (tShove == null || tc < tShove) return { x: an5A2[0], y: an5A2[1], rot: 0, sx: 2 - sy, sy, q: 1 };
  const ds = tc - tShove; return { x: lerp(an5A2[0], an5A3[0], snapOut(clamp(ds / 0.22))), y: an5A2[1], rot: 0.18 * Math.exp(-7 * ds) * Math.sin(20 * ds), sx: 2 - sy, sy, q: 1 }; }
function an5MoneyBag(c, s, seed) { c.save(); c.scale(s, s);
  mshape(c, q => { q.moveTo(-8, -40); q.quadraticCurveTo(-24, -51, -11, -55); q.quadraticCurveTo(0, -50, 11, -55); q.quadraticCurveTo(24, -51, 8, -40); q.closePath(); }, '#D9B98A', { seed, dx: 1, dy: 1, lw: 2.6 / s });
  mshape(c, q => { q.moveTo(-24, 0); q.bezierCurveTo(-40, -10, -30, -34, -9, -40); q.lineTo(9, -40); q.bezierCurveTo(30, -34, 40, -10, 24, 0); q.closePath(); }, '#D9B98A', { seed: seed + 1, dx: 2, dy: 1, lw: 2.6 / s });
  mshape(c, q => q.rect(-12, -44, 24, 7), PB.coral, { seed: seed + 2, dx: 1, dy: 1, lw: 2.2 / s });
  mtext(c, '$', 0, -9, 24, null, { seed: seed + 3 }); c.restore(); }
function an5DrawBag(c, b, seed) { if (!b || b.q <= 0) return; c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.scale(b.q * b.sx, b.q * b.sy); an5MoneyBag(c, an5BAG, seed); c.restore(); }
function an5Box2(c, tc) { const k = an5P2K;
  writeOn(c, tc, k.w0, an5T2, an5TX, an5TY2, an5TS, null, { rate: an5T2.length / (k.w1 - k.w0), seed: 1752, align: 'left' });
  an5Lever(c, tc, k.lev);
  if (tc >= k.hop1) { const s = clamp((tc - k.hop1) / an5HOP); strokePart(c, an5ARC, s, PB.teal, 5);
    if (s >= 1) { const a = Math.atan2(an5A1[1] - an5AC[1], an5A1[0] - an5AC[0]);
      for (const sg of [-1, 1]) drawOn(c, tc, k.hop1 + an5HOP, [an5A1, [an5A1[0] - 18 * Math.cos(a + sg * 0.55), an5A1[1] - 18 * Math.sin(a + sg * 0.55)]], { dur: 0.08, col: PB.teal, lw: 5 }); } }
  an5DrawBag(c, an5BagAt(tc, k.in1, k.hop1, k.land2), 1770); an5DrawBag(c, an5BagAt(tc, k.in2, k.hop2, null), 1775); }

// ---------- box 3 as Part 3 left it (p3_clue.js cl3Doodles3 with Part 3's clock: p3 cl3CK, read from p3 in node 30 Nov, Kai v2.3) ----------
const an5P3K = { w0: 143.5983333333333, cloud: 144.465, fill: 144.76500000000001, pie: 145.115, sign: 145.445, text: 145.515, coin: 145.775, flip: 145.875,
  land: 146.075, reach: 146.665, grab: 146.815, tuck: 147.015, hop: 147.445, wink: 148.795 };
const an5RATE3 = 15;                                                                  // Part 3's cl3RATE (box 3's title)
const an5CS = 1.3, an5CL = [1585, 584], an5SG = [1428, 580], an5PIE = [1716, 588, 30], an5NS = 8, an5SL = 6, an5FOOT = 624;
const an5CLOUD = (() => { const C = [[-31, 4, 16], [-12, -8, 20], [12, -10, 21], [32, 2, 17]], P = [];
  const inside = (x, y) => y <= 19 && (C.some(([a, b, r]) => (x - a) ** 2 + (y - b) ** 2 <= r * r) || (y >= -2 && Math.abs(x) <= 34));
  for (let i = 0; i <= 120; i++) { const a = Math.PI / 2 + i / 120 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); let d = 0; while (d < 90 && inside(ca * (d + 0.5), 4 + sa * (d + 0.5))) d += 0.5; P.push([ca * d * an5CS, (4 + sa * d) * an5CS]); }
  return P; })();
const an5CloudPts = (x, y) => an5CLOUD.map(([a, b]) => [x + a, y + b]);
function an5Wedge(c, x, y, r, i, col, seed) { const a0 = -Math.PI / 2 + i / an5NS * Math.PI * 2, a1 = a0 + Math.PI * 2 / an5NS;
  mshape(c, q => { q.moveTo(x, y); q.arc(x, y, r, a0, a1); q.closePath(); }, col, { seed, dx: 2, dy: 1, lw: 2.6 }); }
function an5Coin(c, sx, sy, seed) { c.save(); c.scale(sx, sy); mshape(c, q => q.arc(0, 0, 11, 0, 7), PB.marigold, { seed, dx: 1, dy: 1, lw: 2.4 }); mtext(c, '$', 0, 5.5, 15, null, { seed: seed + 1 }); c.restore(); }
function an5Arm(c, s, h, bend, seed, o = {}) { const mx = (s[0] + h[0]) / 2 + bend[0], my = (s[1] + h[1]) / 2 + bend[1];
  mshape(c, q => { q.moveTo(...s); q.quadraticCurveTo(mx, my, ...h); }, null, { seed, lw: o.lw || 3.4 }); mshape(c, q => q.arc(h[0], h[1], o.r || 5.5, 0, 7), o.col || '#FFFFFF', { seed: seed + 1, dx: 1, dy: 1, lw: 2.4 }); }
const an5QB = (p0, p1, p2, s) => [(1 - s) * (1 - s) * p0[0] + 2 * s * (1 - s) * p1[0] + s * s * p2[0], (1 - s) * (1 - s) * p0[1] + 2 * s * (1 - s) * p1[1] + s * s * p2[1]];
const an5Lerp2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
function an5DoodleState3(tc) { const K = an5P3K, bob = 2 * Math.sin(tc * 2.6), hop = -5 * Math.sin(clamp((tc - K.hop) / 0.3) * Math.PI), dt = tc - K.tuck;
  const sy = dt >= 0 && dt < 0.5 ? 1 - 0.1 * Math.exp(-9 * dt) * Math.cos(15 * dt) : 1, cx = an5CL[0], cy = an5CL[1] + bob + hop;
  const SL = [cx - 59, cy + 12], SR = [cx + 59, cy + 12];
  const rL = [cx - 74, cy + 22], upL = [cx - 80, cy - 8], flL = [cx - 88, cy - 18];
  const hL = tc < K.coin ? rL : tc < K.flip ? an5Lerp2(rL, upL, E((tc - K.coin) / 0.12)) : tc < K.land ? an5Lerp2(upL, flL, E((tc - K.flip) / 0.08)) : an5Lerp2(flL, rL, E((tc - K.land - 0.04) / 0.2));
  const land = [an5SG[0], an5SG[1] - 31]; let coin = null;
  if (tc >= K.coin && tc < K.flip) { const q = pop(since(tc, K.coin, 0.25)); coin = { x: hL[0], y: hL[1] - 13, sx: q, sy: q, rot: 0 }; }
  else if (tc >= K.flip && tc < K.land) { const s = (tc - K.flip) / (K.land - K.flip), p0 = [flL[0], flL[1] - 13], [x, y] = an5QB(p0, [(p0[0] + land[0]) / 2, Math.min(p0[1], land[1]) - 10], land, s); coin = { x, y, sx: Math.abs(Math.cos(s * Math.PI * 1.5)) * 0.8 + 0.2, sy: 1, rot: 0 }; }
  else if (tc >= K.land && tc < K.land + 0.1) { const s = (tc - K.land) / 0.1; coin = { x: land[0], y: land[1] + 10 * s, sx: 1, sy: 1 - s, rot: 0 }; }
  const rR = [cx + 74, cy + 22], [px, py, pr] = an5PIE, am = -Math.PI / 2 + (an5SL + 0.5) / an5NS * Math.PI * 2, grabPt = [px + Math.cos(am) * pr * 0.85, py + Math.sin(am) * pr * 0.85];
  const tuckTip = [cx + 66, cy + 16], tuckRot = Math.PI - am;
  let wedge = null, hR = rR;
  if (tc >= K.reach && tc < K.grab) hR = an5Lerp2(rR, grabPt, E((tc - K.reach) / (K.grab - K.reach)));
  if (tc >= K.grab) { const s = E((tc - K.grab) / (K.tuck - K.grab)), tip = an5QB([px, py], [(px + tuckTip[0]) / 2, Math.min(py, tuckTip[1]) - 22], tuckTip, s), rot = tuckRot * s;
    wedge = { tip, rot }; const crust = [tip[0] + Math.cos(am + rot) * pr * 0.85, tip[1] + Math.sin(am + rot) * pr * 0.85];
    hR = s < 1 ? crust : [cx + 44, cy + 32]; }
  const eye = tc < K.coin ? 0 : tc < K.land + 0.3 ? -3 : tc < K.tuck ? 3 : 0;
  const happy = tc >= K.tuck + 0.05 && tc < K.hop + 0.55, wink = tc >= K.wink && tc < K.wink + 0.28;
  const jig = tc >= K.land ? 0.12 * Math.exp(-7 * (tc - K.land)) * Math.sin(28 * (tc - K.land)) : 0;
  return { cx, cy, sy, SL, SR, hL, hR, coin, wedge, eye, happy, wink, jig }; }
function an5Doodles3(c, tc) { const K = an5P3K; if (tc < K.cloud) return; const D = an5DoodleState3(tc), sw = textW(c, 'RENT DUE', 22);
  const qs = pop(since(tc, K.sign, 0.3));
  if (qs > 0) { const [x, y] = an5SG, by = y - an5FOOT; c.save(); c.translate(x, an5FOOT); c.rotate(D.jig); c.scale(qs, qs);
    mshape(c, q => q.rect(-3.5, by + 18, 7, -by - 18), PB.legs, { seed: 1781, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-17, -4, 34, 7), PB.legs, { seed: 1782, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-58, by - 18, 116, 36), '#FFFFFF', { seed: 1783, dx: 2, dy: 1, lw: 2.6 });
    mshape(c, q => q.rect(-13, by - 21, 26, 6), PB.ink, { seed: 1784, dx: 0, dy: 0, lw: 1.6 });
    writeOn(c, tc, K.text, 'RENT DUE', -sw / 2, by + 8, 22, null, { rate: 28, seed: 1785, align: 'left' }); c.restore(); }
  const qp = pop(since(tc, K.pie, 0.3)), [px, py, pr] = an5PIE;
  if (qp > 0) { c.save(); c.translate(px, py); c.scale(qp, qp); for (let i = 0; i < an5NS; i++) if (!(i === an5SL && tc >= K.grab)) an5Wedge(c, 0, 0, pr, i, i === an5SL ? PB.marigold : PT.cream, 1790 + i); c.restore(); }
  if (D.coin) { c.save(); c.translate(D.coin.x, D.coin.y); an5Coin(c, D.coin.sx, D.coin.sy, 1786); c.restore(); }
  const pc = since(tc, K.cloud, K.fill - K.cloud);
  if (pc < 1) { strokePart(c, an5CloudPts(D.cx, D.cy), E(pc), PB.ink, 3.4); return; }
  const qa = pop(since(tc, K.fill, 0.25));
  an5Arm(c, D.SL, an5Lerp2(D.SL, D.hL, qa), [-3, -6], 1800);
  if (!D.wedge) an5Arm(c, D.SR, an5Lerp2(D.SR, D.hR, qa), [3, -6], 1810);
  const fy = D.cy + 25; c.save(); c.translate(D.cx, fy); c.scale(1 / D.sy, D.sy); c.translate(-D.cx, -fy);
  mshape(c, q => { const P = an5CloudPts(D.cx, D.cy); q.moveTo(...P[0]); for (const p of P) q.lineTo(...p); q.closePath(); }, PT.sky, { seed: 1802, dx: 2, dy: 1, lw: 3 });
  popIn(c, tc, K.fill, D.cx, D.cy + 2, cc => { for (const s of [-1, 1]) { const x0 = s * 13 + D.eye;
    if (D.happy) mshape(cc, q => { q.moveTo(x0 - 6.5, 2.5); q.quadraticCurveTo(x0, -7, x0 + 6.5, 2.5); }, null, { seed: 1804 + s, lw: 3 });
    else if (D.wink && s < 0) mshape(cc, q => { q.moveTo(x0 - 6.5, 0); q.lineTo(x0 + 6.5, 0); }, null, { seed: 1806, lw: 3 });
    else mshape(cc, q => q.arc(x0, 0, 4.2, 0, 7), PB.ink, { seed: 1807 + s, dx: 0, dy: 0, lw: 1.8 }); } }, { dur: 0.2 });
  c.restore();
  if (D.wedge) { c.save(); c.translate(...D.wedge.tip); c.rotate(D.wedge.rot); an5Wedge(c, 0, 0, pr, an5SL, PB.marigold, 1796); c.restore();
    an5Arm(c, D.SR, D.hR, tc < K.tuck ? [0, -8] : [16, -2], 1810); } }
function an5Box3(c, tc) { writeOn(c, tc, an5P3K.w0, an5T3, an5TX, an5TY3, an5TS, null, { rate: an5RATE3, seed: 1753, align: 'left' }); an5Doodles3(c, tc); }

// ---------- the host and his marker (Parts 1-3's rig use: the marker drawn on the page so its nib is exactly where the ink is) ----------
// pen angles per pose: chin (thinking), AN5P4WRITE / AN5P4TAP (nib on the ink / on the register key: box 4 sits low, so the marker points
// down-right, nib below the fist, and he stays flat-footed with a little bend; Parts 1-3's boxes were high enough for nib-up on his toes), hang, AN5P4AIM (the grin point at the
// register's display: hanging from the pinky side of the fist, as Parts 2-3's points), AN5P4P3AIMC (Part 3's end point at the cloud).
const an5PEN = { chin: -2.5, AN5P4WRITE: 0.35, AN5P4TAP: 0.35, hang: 1.0, crossed: -2.3, pointup: -1.3, AN5P4AIM: 1.72, AN5P4P3AIMC: 2.8 };
const an5Turn = (a, b, p) => a + (((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * p;
const an5RotAbout = (o, p, a) => { const dx = p[0] - o.x, dy = p[1] - o.y; return [o.x + dx * Math.cos(a) - dy * Math.sin(a), o.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
function an5Marker(c, S) { const H = an5CP.H, h = handPos(S.full, 'r'), sh = an5RotAbout(S.full, shoulderOf(S.full, 'r'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * an5HR * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * an5HR * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], L = an5PEN_L * H, P = s => [cx + u[0] * L * s, cy + u[1] * L * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741); seg(0.78, 1.0, PB.coral, 0.018 * H, 1742); seg(1.0, 1.17, PB.ink, 0.008 * H, 1743); return P(1.17); }
function an5DrawHost(c, S, tc) { const F = hostFig({ ...S.o, talk: S.talk || 0 }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, S.o.x, S.o.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); an5Marker(c, S); }
// a fist pose that puts the marker's nib on N (page px) with the pen at angle pa (p3 cl3HostState's CL3WRITE, any target)
function an5NibPose(name, full, N, pa) { const H = an5CP.H, pu = [Math.cos(pa), Math.sin(pa)], pl = an5PEN_L * H * 1.17, cc = [N[0] - pu[0] * pl, N[1] - pu[1] * pl];
  const sh = an5RotAbout(full, shoulderOf(full, 'r'), full.rot), dd = Math.hypot(cc[0] - sh[0], cc[1] - sh[1]) || 1;
  reachPose(name, full, 'r', [cc[0] - (cc[0] - sh[0]) / dd * an5HR * H * 0.5, cc[1] - (cc[1] - sh[1]) / dd * an5HR * H * 0.5], 'fist', 'hang'); }

const an5KEY = [1427, 705], an5TAPX = an5KEY[0] - an5NIB_D, an5DISP = [1456, 676];   // the register key he taps (nib point), where he stands, its display
const an5P4K = {glance:  204.365,  st0:  204.594118,  st1:  204.794118,  w0:  204.814118,  w1:  205.52,  b0:  205.56,  b1:  206.06,  turn:  206.09,  draw0:  206.105,  fill:  206.405,  type0:  206.485,  reg:  206.715,  lean:  207.005,  feet:  207.205,  ping:  207.405,  smile:  207.655,  tag:  207.995,  g0:  208.055,  g1:  208.655,  reach:  208.985,  tap:  209.435,  point:  210.165,  arrow:  210.265,  five:  211.085,  toUs:  207.805,  lookUs:  210.715,  r0:  211.245,  r1:  211.745,  cut:  211.795,  slide:  211.945,  code:  212.065,  loop:  212.725,  beam:  213.385,  coin:  214.15};   // Part 4's clock (read from p4 in node, 30 Nov: p4 an5P4K)
const an5RATE = 17;
function an5P4NibAt(c, tc) { const P = an5TxtW(c, an5T4), n = an5T4.length, k = an5P4K, u = clamp((tc - k.w0) / (k.w1 - k.w0)) * n, i = Math.min(n - 1, Math.floor(u)), fr = u - Math.floor(u);
  if (u >= n) { const q = E((tc - k.w1) / 0.12); return [an5TX + P[n] + 12 * q, an5TY4 - 22 - 26 * q]; }
  return [an5TX + lerp(P[i], P[i + 1], fr), an5TY4 - 19 - 16 * Math.cos(fr * Math.PI * 2)]; }
// the nib on the register: hovers over the key, taps it (down 0.12 s), lifts
function an5TapNib(tc) { const K = an5P4K, up = [an5KEY[0] + 6, an5KEY[1] - 16];
  if (tc < K.tap) return up; if (tc < K.tap + 0.12) return an5Lerp2(up, an5KEY, E((tc - K.tap) / 0.05)); return an5Lerp2(an5KEY, up, E((tc - K.tap - 0.12) / 0.15)); }
const an5P4XW0 = an5TX - an5NIB_D, an5P4XW1 = c => an5TX + an5TxtW(c, an5T4)[an5T4.length] - an5NIB_D;
function an5P4HostX(c, tc) { const a = an5P4K, x1 = an5P4XW1(c);
  if (tc < a.st0) return an5CP.x; if (tc < a.st1) return lerp(an5CP.x, an5P4XW0, E((tc - a.st0) / (a.st1 - a.st0))); if (tc < a.w0) return an5P4XW0;
  if (tc < a.w1) return lerp(an5P4XW0, x1, (tc - a.w0) / (a.w1 - a.w0)); if (tc < a.b0) return x1;
  if (tc < a.g0) return lerp(x1, an5CP.x, E((tc - a.b0) / (a.b1 - a.b0)));
  if (tc < a.r0) return lerp(an5CP.x, an5TAPX, E((tc - a.g0) / (a.g1 - a.g0)));
  return lerp(an5TAPX, an5CP.x, E((tc - a.r0) / (a.r1 - a.r0))); }
const an5P4Moving = tc => { const K = an5P4K; return [[K.st0, K.st1], [K.w0, K.w1], [K.b0, K.b1], [K.g0, K.g1], [K.r0, K.r1]].some(([a, b]) => tc > a && tc < b); };
const an5Squash = (tc, ts) => tc >= ts && tc < ts + 0.1 ? 0.96 : 1;
function an5P4HostState(c, tc) { const H = an5CP.H, K = an5P4K, x = an5P4HostX(c, tc), mv = an5P4Moving(tc), ph = (x - an5CP.x) / (180 * H / 400) * Math.PI;
  // box 4 is low: a little bend (shoulders down 0.02H) while he writes it and taps the register; up on his toes for the grin point
  const bend = E((tc - (K.st1 - 0.12)) / 0.15) * (1 - E((tc - K.b0) / 0.2)) + E((tc - (K.reach - 0.1)) / 0.15) * (1 - E((tc - (K.point - 0.04)) / 0.15));
  const tip = E((tc - (K.point - 0.04)) / 0.15) * (1 - E((tc - K.r0) / 0.2));
  const sq = [K.glance, K.ping + 0.06, K.toUs, K.tap, K.point, K.lookUs, K.cut, K.beam].reduce((s, ts) => s * an5Squash(tc, ts), 1), w = 0, L = life(1, tc, w);   // Part 4's voice had ended by 215.049 (talkW 0 there; Part 5's VOICED is another voice)
  const o = { x, y: an5CP.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) - 0.045 * H * tip + 0.02 * H * bend };
  const full = { ...o, rot: (o.rot || 0) + L.rot, syR: L.sy * sq };
  an5NibPose('AN5P4WRITE', full, an5P4NibAt(c, tc), an5PEN.AN5P4WRITE); an5NibPose('AN5P4TAP', full, an5TapNib(tc), an5PEN.AN5P4TAP);
  aimPose('AN5P4AIM', full, 'r', an5DISP, 'point', 0.27);
  const k = act([[0, 'thinking', 'chin'], [K.st0 - 0.05, 'thinking', 'AN5P4WRITE'], [K.w1 + 0.04, 'thinking', 'hang'], [K.turn - 0.05, 'smirk', 'hang'],
    [K.ping + 0.06, 'raised', 'hang'], [K.smile, 'grin', 'hang'], [K.reach, 'smirk', 'AN5P4TAP'], [K.tap + 0.1, 'grin', 'AN5P4TAP'], [K.point, 'grin', 'AN5P4AIM'], [K.r0 - 0.05, 'grin', 'hang']], tc);
  if (tc >= K.point && tc < K.point + 0.35) k.pb = snap(tc, K.point, 0.2);              // the point snaps (a little overshoot), not the 0.35 s blend
  const look = tc < K.glance ? 0.15 : tc < K.toUs ? 0.85 : tc < K.g0 ? 0.15 : tc < K.lookUs ? 0.85 : tc < K.cut ? 0.15 : tc < K.beam ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: an5Turn(an5PEN[k.pose] ?? 0, an5PEN[k.pose2] ?? 0, k.pb) }; }

// ---------- box 4's doodles: a programmer at a desk (laptop), who puts his feet up while the laptop codes; a cash register beside him ----------
// box 4 is 652-756 high and its title ends near x 1390, so the doodles fill 1404-1744: register | chair + programmer | desk + laptop.
// Nothing rises within 6 px of the box line (the register's display top is 662, the programmer's head top 662).
const an5RG = { l: 1404, r: 1508, top: 700, bot: 736, keyY: 705, strip: 717 }, an5DR = [1408, 737, 96, 11];   // register body; drawer x, y, w, h
const an5BodyX = y => [1412 - (y - an5RG.top) * 8 / 36, 1500 + (y - an5RG.top) * 8 / 36];                    // the body's sloped sides
const an5CH = [1606, 742], an5DESK = [1628, 1744, 708];                                                      // chair base, desk x0 x1 top
const an5LAP = [[1652, 707], [1692, 707], [1696, 677], [1656, 677]];                                         // laptop screen (on the desk)
function an5CodeLines(tc) { const K = an5P4K; if (tc < K.type0) return 0; const a = Math.min(tc, K.lean) - K.type0, b = Math.max(0, tc - K.lean); return Math.min(7, Math.floor(a / 0.13 + b / 0.2)); }
function an5Desk(c, tc) { const [x0, x1, y] = an5DESK;
  mshape(c, q => q.rect(x0, y, x1 - x0, 6), WOOD, { seed: 1820, dx: 1, dy: 1, lw: 2.4 });
  for (const x of [x0 + 8, x1 - 8]) mshape(c, q => { q.moveTo(x, y + 6); q.lineTo(x, 749); }, null, { seed: 1821 + (x > 1700), lw: 3 });
  mshape(c, q => { q.moveTo(1648, 707.5); q.lineTo(1700, 707.5); }, null, { seed: 1823, lw: 3.4 });            // the laptop's base
  mshape(c, q => { q.moveTo(...an5LAP[0]); for (const p of an5LAP.slice(1)) q.lineTo(...p); q.closePath(); }, PT.sky, { seed: 1824, dx: 1, dy: 1, lw: 2.4 });
  const n = an5CodeLines(tc), R = rng(1825);                                                                  // code lines run up the screen
  const L = [...Array(7)].map(() => [R() < 0.4 ? 6 : 0, 10 + R() * 16]);
  for (let i = Math.max(0, n - 4), j = 0; i < n; i++, j++) { const [ind, len] = L[i], yy = 684 + j * 5.5, xx = 1660 + ind - (yy - 684) * 0.13;
    mshape(c, q => { q.moveTo(xx, yy); q.lineTo(xx + len, yy); }, null, { seed: 1826 + i, lw: 2, ink: i % 3 === 1 ? PB.teal : PB.ink }); } }
function an5Chair(c, lean) { const [x, y] = an5CH; c.save(); c.translate(x, y - 16); c.rotate(-0.28 * lean); c.translate(-x, -(y - 16));
  mshape(c, q => q.rect(x - 22, y - 18, 42, 5), PB.legs, { seed: 1830, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(x - 20, y - 16); q.lineTo(x - 25, y - 50); }, null, { seed: 1831, lw: 4.2 }); c.restore();
  mshape(c, q => { q.moveTo(x, y - 14); q.lineTo(x, y + 2); q.moveTo(x - 15, y + 3); q.lineTo(x + 15, y + 3); }, null, { seed: 1832, lw: 3 });
  for (const s of [-1, 1]) mshape(c, q => q.arc(x + s * 14, y + 6, 2.6, 0, 7), PB.ink, { seed: 1833 + s, dx: 0, dy: 0, lw: 1.4 }); }
// the programmer (a stick doodle like the cloud's arms): sits typing, then leans back, hands behind his head, feet up on the desk
function an5CoderState(tc) { const K = an5P4K, p = E(since(tc, K.lean, 0.2)), bob = tc < K.lean ? Math.abs(Math.sin(tc * 22)) * 1.5 : 0;
  const wig = [K.smile, K.beam].reduce((s, t0) => s + (tc >= t0 && tc < t0 + 0.36 ? 3 * Math.sin((tc - t0) / 0.36 * Math.PI * 3) : 0), 0);
  const hip = an5Lerp2([1606, 722], [1602, 722], p), sh = an5Lerp2([1606, 692], [1586, 696], p), head = an5Lerp2([1608, 676], [1578, 682], p);
  const hands = tc < K.lean ? [[1655 + bob, 703 - bob], [1667 - bob, 703]] : [an5Lerp2([1655, 703], [1564, 676], p), an5Lerp2([1667, 703], [1572, 670], p)];
  const elbows = tc < K.lean ? [[1626, 706], [1634, 708]] : [an5Lerp2([1626, 706], [1562, 694], p), an5Lerp2([1634, 708], [1590, 680], p)];
  const knee = an5Lerp2([1628, 724], [1622, 712], p), foot = an5Lerp2([1630, 748], [1644, 703 + wig * 0.3], p);
  return { p, hip, sh, head, hands, elbows, knee, foot, wig, happy: tc >= K.smile }; }
function an5Coder(c, tc) { const D = an5CoderState(tc), lim = (a, b, s) => mshape(c, q => { q.moveTo(...a); q.lineTo(...b); }, null, { seed: s, lw: 3.4 });
  an5Chair(c, D.p);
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
function an5Register(c, tc) { const K = an5P4K, { l, r, top, bot, strip } = an5RG;
  const jig = [K.ping, K.tap].reduce((s, t0) => s + (tc >= t0 ? 0.05 * Math.exp(-8 * (tc - t0)) * Math.sin(30 * (tc - t0)) : 0), 0);
  const dOpen = tc < K.ping ? 0 : snapOut(clamp((tc - K.ping) / 0.14)) * 18 - (tc >= K.tap ? 7 * Math.sin(clamp((tc - K.tap) / 0.22) * Math.PI) : 0);
  const sl = tc < K.slide ? 0 : snapOut(clamp((tc - K.slide) / 0.2)), sx = 16 * sl, sy = -3 * Math.sin(clamp((tc - K.slide) / 0.2) * Math.PI);
  c.save(); c.translate((l + r) / 2, bot + 12); c.rotate(jig); c.translate(-(l + r) / 2, -(bot + 12));
  const [dx, dy, dw, dh] = an5DR; mshape(c, q => q.rect(dx + dOpen, dy, dw, dh), '#D9B98A', { seed: 1860, dx: 1, dy: 1, lw: 2.4 });   // the drawer
  if (dOpen > 4) for (let i = 0; i < 3; i++) mshape(c, q => q.ellipse(dx + dw + dOpen - 14 - i * 11, dy + 1, 5, 2, 0, 0, 7), PB.marigold, { seed: 1861 + i, dx: 0, dy: 0, lw: 1.4 });
  mshape(c, q => q.rect(1452, 688, 8, top - 688), PB.legs, { seed: 1864, dx: 1, dy: 1, lw: 2 });                          // the display's post
  mshape(c, q => q.rect(l, 662, r - l, 27), '#FFFFFF', { seed: 1865, dx: 1, dy: 1, lw: 2.4 });                             // the display
  const cutY = tc >= K.slide ? strip : bot, [a0, a1] = an5BodyX(cutY);
  mshape(c, q => { q.moveTo(1412, top); q.lineTo(1500, top); q.lineTo(a1, cutY); q.lineTo(a0, cutY); q.closePath(); }, PB.marigold, { seed: 1866, dx: 2, dy: 1, lw: 2.6 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.rect(1420 + i * 29, an5RG.keyY, 14, 7), '#FFFFFF', { seed: 1867 + i, dx: 0, dy: 0, lw: 1.8 });
  if (tc >= K.slide) { const [b0, b1] = an5BodyX(bot); c.save(); c.translate(sx, sy);                                     // the CODE slice, out on its own
    mshape(c, q => { q.moveTo(a0, strip); q.lineTo(a1, strip); q.lineTo(b1, bot); q.lineTo(b0, bot); q.closePath(); }, PB.marigold, { seed: 1870, dx: 1, dy: 1, lw: 2.6 });
    writeOn(c, tc, K.code, 'CODE', (l + r) / 2, bot - 3, 16, PB.ink, { rate: 22, seed: 1871 }); c.restore(); }
  else if (tc >= K.cut) { const p = since(tc, K.cut, 0.22), [x0, x1] = an5BodyX(strip);                                    // the dashed cut line
    for (let i = 0; i < 8; i++) { const u0 = i / 8, u1 = u0 + 0.07; if (p < u1) break; mshape(c, q => { q.moveTo(lerp(x0 - 6, x1 + 6, u0), strip); q.lineTo(lerp(x0 - 6, x1 + 6, u1), strip); }, null, { seed: 1872 + i, lw: 2.4, ink: PB.coral }); } }
  // the display: $1B on the tap, an arrow on "more than", $5B on "fivefold"
  writeOn(c, tc, K.tap + 0.06, '$1B', 1427, 683, 18, null, { rate: 20, seed: 1880 });
  const pa = since(tc, K.arrow, 0.15); if (pa > 0) { strokePart(c, [[1443, 676], [1465, 676]], E(pa), PB.ink, 2.6);
    if (pa >= 1) strokePart(c, [[1458, 671], [1466, 676], [1458, 681]], 1, PB.ink, 2.6); }
  writeOn(c, tc, K.five, '$5B', 1487, 683, 18, PB.teal, { rate: 20, seed: 1881 });
  c.restore();
  // two coins hop out of the drawer on the ping and drop back in; on the last beat one hops onto the CODE slice and stays
  for (let i = 0; i < 2; i++) { const d = tc - K.ping - 0.04 - i * 0.08; if (d < 0 || d > 0.45) continue; const s = d / 0.45, x0 = dx + dw + 4 - i * 14;
    c.save(); c.translate(x0 + 10 * s, dy - 4 - 40 * Math.sin(s * Math.PI)); an5Coin(c, Math.abs(Math.cos(s * 9)) * 0.55 + 0.15, 0.7, 1882 + i * 2); c.restore(); }
  if (tc >= K.coin) { const s = clamp((tc - K.coin) / 0.4), p0 = [dx + dw + dOpen - 10, dy - 2], p1 = [r + 8, strip - 8];   // onto the slice's end, where it sticks out past the body
    const [x, y] = an5QB(p0, [lerp(p0[0], p1[0], 0.5), 672], p1, s), b = s >= 1 ? 1 - 0.15 * Math.exp(-9 * (tc - K.coin - 0.4)) * Math.cos(16 * (tc - K.coin - 0.4)) : 1;
    c.save(); c.translate(x, y); an5Coin(c, (s < 1 ? Math.abs(Math.cos(s * 8)) * 0.55 + 0.15 : 0.7) * (2 - b), 0.7 * b, 1886); c.restore(); }
  if (tc >= K.loop) strokePart(c, circlePts((l + r) / 2 + 16, 727, 72, 19, 1890), E(since(tc, K.loop, 0.32)), PB.coral, 4.5); }
function an5Box4(c, tc) { const K = an5P4K;
  writeOn(c, tc, K.w0, an5T4, an5TX, an5TY4, an5TS, null, { rate: an5RATE, seed: 1754, align: 'left' });   // on twos, like his hand
  if (tc < K.draw0) return;
  const pd = since(tc, K.draw0, K.fill - K.draw0);
  if (pd < 1) { const [x0, x1, y] = an5DESK; strokePart(c, [[x0, y], [x1, y], [x1, y + 6], [x0, y + 6], [x0, y]], E(pd), PB.ink, 2.6);   // the desk + laptop draw on
    strokePart(c, [...an5LAP, an5LAP[0]], E(pd), PB.ink, 2.4); strokePart(c, [[an5CH[0] - 22, an5CH[1] - 16], [an5CH[0] + 20, an5CH[1] - 16], [an5CH[0] + 20, an5CH[1] - 12]], E(pd), PB.ink, 2.6); }
  else an5Desk(c, tc);
  if (tc >= K.reg) popIn(c, tc, K.reg, 1456, 748, cc => { cc.translate(-1456, -748); an5Register(cc, tc); });
  if (tc >= K.fill) popIn(c, tc, K.fill, 1606, 748, cc => { cc.translate(-1606, -748); an5Coder(cc, tc); }, { dur: 0.25 }); }

// ---------- the page for all four views ----------
// ---------- the page as Part 4 left it (p4 cl4cluePage at Part 4's end, every box settled) ----------
function an5OldPage(c, tc) { an5Base(c); an5Box2(c, tc); an5Box3(c, tc); an5Box4(c, tc); }

// ================= Part 5: clue five =================
// box 5 (1000-1760 x 776-880) is low, at his shins from his mark: he steps forward and down-left (feet y 930 -> 1000, AN5DY; x 840 -> XW) and bends a
// little (shoulders down 0.04H), a step clear of the boxes so his head, elbow and marker hand never cover their left ends (fix round 2, 1 Dec):
// from there he aims his marker at box 5's corner on "five." and the whole title writes itself on in his ink (his nib can't reach it from there).
const an5T5 = '5. THE RED LINES', an5TY5 = 848, an5RATE5 = 21, an5DY = 70, an5XW = 660;   // XW: where he stands (left of the boxes: head 532-788)
// the doodle sits a little lower than first built (1 Dec): the $965B loop keeps clear of box 5's top line and of red line B
const an5LA = [[1600, 852], [1708, 852]], an5LB = [[1708, 830], [1600, 830]];                       // the two red lines (B is drawn back, right to left)
const an5AR = [[1606, 868], [1626, 856], [1638, 862], [1654, 840], [1664, 846], [1676, 818], [1684, 824], [1694, 810]];   // the price arrow (a zigzag climb)
const an5LO = [1518, 866, 28], an5HI = [1586, 812, 26];                                          // $380B at the bottom (left of the tail), $965B at the top
const an5TAP = [1654, 841];                                                              // where he points (from his mark, arm out): between the two red lines
const an5V380 = '$380B', an5V965 = '$965B', an5RATEN = 14;
// where the arrow crosses each red line (x on the line) and how far along the arrow that is (0..1 of its length)
const an5ArLen = (() => { const L = [0]; for (let i = 1; i < an5AR.length; i++) L.push(L[i - 1] + Math.hypot(an5AR[i][0] - an5AR[i - 1][0], an5AR[i][1] - an5AR[i - 1][1])); return L; })();
const an5Cross = y => { for (let i = 1; i < an5AR.length; i++) { const [a, b] = [an5AR[i - 1], an5AR[i]]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1] && b[1] < a[1]) { const f = (a[1] - y) / (a[1] - b[1]);
  return { x: lerp(a[0], b[0], f), u: (an5ArLen[i - 1] + f * (an5ArLen[i] - an5ArLen[i - 1])) / an5ArLen[an5ArLen.length - 1] }; } } return null; };
const an5XA = an5Cross(an5LA[0][1]), an5XB = an5Cross(an5LB[0][1]);
const an5ArAt = u => { const s = clamp(u) * an5ArLen[an5ArLen.length - 1]; let i = 1; while (i < an5AR.length - 1 && an5ArLen[i] < s) i++; const f = (s - an5ArLen[i - 1]) / ((an5ArLen[i] - an5ArLen[i - 1]) || 1);
  return [lerp(an5AR[i - 1][0], an5AR[i][0], f), lerp(an5AR[i - 1][1], an5AR[i][1], f)]; };
const an5HEAD = (() => { const a = an5AR[an5AR.length - 2], b = an5AR[an5AR.length - 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], L = 16;
  const rot = (v, g) => [v[0] * Math.cos(g) - v[1] * Math.sin(g), v[0] * Math.sin(g) + v[1] * Math.cos(g)], l = rot(u, 0.55), r = rot(u, -0.55);
  return [[b[0] - l[0] * L, b[1] - l[1] * L], b, [b[0] - r[0] * L, b[1] - r[1] * L]]; })();
// a text's prefix widths at a size (measured once in the page; node: an estimate, nothing is drawn there)
const an5MW = {};
function an5MeasW(c, s, size) { const k = s + '|' + size; if (an5MW[k]) return an5MW[k]; const real = !!(c && c.measureText); if (real) { c.save(); c.font = `${size}px "Marker Felt"`; }
  const P = [...Array(s.length + 1)].map((_, i) => real ? c.measureText(s.slice(0, i)).width : i * size * 0.5); if (real) { c.restore(); an5MW[k] = P; } return P; }

// ---------- Part 5's clock (p5 an5K, read from p5 in node 1 Dec: Kai v2.3) ----------
const an5K = {"glance":  230.61999999999998, "st0":  230.79999999999998, "st1":  231.01999999999998, "w0":  231.04, "w1":  231.80190476190475, "b0":  231.82190476190476, "b1":  232.31, "a1":  232.48, "la1":  232.67999999999998, "lb0":  232.76, "lb1":  232.95999999999998, "pt":  233.1, "ptEnd":  234.81714285714287, "up0":  234.81714285714287, "up1":  235.2671428571429, "n1":  234.36, "n1e":  234.71714285714287, "ar0":  234.7971428571429, "ar1":  235.96513562635963, "brkA":  235.42293673639884, "brkB":  235.73, "hd0":  236.00513562635962, "hd1":  236.12513562635962, "m0":  235.98, "m1":  236.33714285714285, "toUs":  235.95, "toBox":  235.82999999999998, "itW":  236.92, "loop":  237.22, "dbl":  237.78, "glint":  238.63};
// ---------- the host: where he stands (x, feet y), his walk, his poses ----------
// he never walks along box 5 (preview fix 1 Dec): one step forward and down-left (clear of the boxes), one step back up onto his mark after the point
const an5Spans = K => [[K.st0, K.st1], [K.up0, K.up1]];
function an5Place(c, tc) { const K = an5K, pu = E(clamp((tc - K.up0) / (K.up1 - K.up0)));
  const y = 930 + an5DY * E(clamp((tc - K.st0) / (K.st1 - K.st0))) * (1 - E(clamp((tc - K.up0) / (K.up1 - K.up0))));   // stays stepped down (beside box 5) for the point, steps up after it
  let x;
  if (tc < K.st0) x = an5CP.x; else if (tc < K.st1) x = lerp(an5CP.x, an5XW, E((tc - K.st0) / (K.st1 - K.st0))); else x = lerp(an5XW, an5CP.x, pu);
  return { x, y }; }
const an5PEN5 = { chin: -2.5, AN5FL: 0.5, hang: 1.0, crossed: -2.3, AN5PT: 0.25 };
// an arm straight out (full reach) from the stepped-down spot, the marker in line with it, aimed at a page point: AN5FL at box 5's top-left corner
// (the title writes itself on), AN5PT at the climbing arrow between the red lines (the deadpan point). Fist and nib stay left of the boxes (x < 1000).
const an5FLT = [1000, 790];
function an5AimPose(name, full, tgt) { reachPose(name, full, 'r', tgt, 'fist', 'hang'); const h = handPos({ ...full, pose: name, pose2: null }, 'r');
  an5PEN5[name] = Math.atan2(tgt[1] - h[1], tgt[0] - h[0]); }
function an5HostState(c, tc) { const H = an5CP.H, K = an5K, P = an5Place(c, tc), mv = an5Spans(K).some(([a, b]) => tc > a && tc < b), ph = (P.x - an5CP.x + (P.y - 930)) / (180 * H / 400) * Math.PI;
  // a little bend while his marker is on box 5 (shoulders down 0.04H), straight for the walk home
  const bend = E((tc - (K.st0 + 0.05)) / 0.2) * (1 - E((tc - K.up0) / 0.2));
  const sq = [K.glance, K.pt, K.brkB, K.toUs, K.itW].reduce((s, ts) => s * an5Squash(tc, ts), 1), w = 0   /* Part 5's voice had ended by 239.944 (talkW 0 there) */, L = life(1, tc, w);
  const o = { x: P.x, y: P.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) + 0.04 * H * bend };
  const full = { ...o, rot: L.rot, syR: L.sy * sq };
  an5AimPose('AN5FL', full, an5FLT); an5AimPose('AN5PT', full, an5TAP);
  const k = act([[0, 'thinking', 'chin'], [K.w0 - 0.14, 'thinking', 'AN5FL'], [K.b0, 'thinking', 'hang'], [K.pt - 0.1, 'deadpan', 'AN5PT'],
    [K.ptEnd, 'deadpan', 'crossed'], [K.brkB + 0.02, 'smirk', 'crossed'], [K.itW, 'smirk', 'crossed']], tc);
  for (const t0 of [K.w0 - 0.14, K.pt - 0.1]) if (tc >= t0 && tc < t0 + 0.35) k.pb = snap(tc, t0, 0.2);   // the aim and the point snap out (a little overshoot)
  const look = tc < K.glance ? 0.15 : tc < K.pt - 0.05 ? 0.85 : tc < K.n1 ? 0.15 : tc < K.toUs ? 0.85 : tc < K.toBox ? 0.15 : tc < K.itW ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: an5Turn(an5PEN5[k.pose] ?? 0, an5PEN5[k.pose2] ?? 0, k.pb) }; }

// ---------- box 5: title, two red lines, the price arrow through them, $380B -> $965B ----------
function an5RedLine(c, P, p, tc, tBrk, xB, seed) { const D = densify(P, 14), q = clamp(p); if (q <= 0) return;
  if (tc < tBrk) { strokePart(c, D, q, PB.coral, 6); return; }
  // broken where the arrow went through: a gap opens (6 -> 9 px each side), two chips fly off and settle below the line
  const g = 6 + 3 * E(clamp((tc - tBrk) / 0.12)), y = P[0][1], lo = Math.min(P[0][0], P[1][0]), hi = Math.max(P[0][0], P[1][0]);
  strokePart(c, densify([[lo, y], [xB - g, y]], 10), 1, PB.coral, 6); strokePart(c, densify([[xB + g, y], [hi, y]], 10), 1, PB.coral, 6);
  const f = E(clamp((tc - tBrk) / 0.3)), R = rng(seed);
  for (const s of [-1, 1]) { const dx = s * (7 + 9 * f + R() * 2), dy = -10 * Math.sin(f * Math.PI) + 7 * f, x0 = xB + dx, y0 = y + dy;
    strokePart(c, [[x0 - 3, y0 - s * 1.5], [x0 + 3, y0 + s * 1.5]], 1, PB.coral, 4); } }
function an5Box5(c, tc) { const K = an5K;
  writeOn(c, tc, K.w0, an5T5, an5TX, an5TY5, an5TS, null, { rate: an5RATE5, seed: 1755, align: 'left' });     // on twos, like his hand
  if (tc >= K.a1) an5RedLine(c, an5LA, (tc - K.a1) / (K.la1 - K.a1), tc, K.brkA, an5XA.x, 1771);
  if (tc >= K.lb0) an5RedLine(c, an5LB, (tc - K.lb0) / (K.lb1 - K.lb0), tc, K.brkB, an5XB.x, 1772);
  writeOn(c, tc, K.n1, an5V380, an5LO[0], an5LO[1], an5LO[2], null, { rate: an5RATEN, seed: 1773, align: 'left' });
  if (tc >= K.ar0) { const p = Math.pow(clamp((tc - K.ar0) / (K.ar1 - K.ar0)), 1.6), D = []; for (let i = 0; i <= 60; i++) D.push(an5ArAt(i / 60)); strokePart(c, D, p, PB.ink, 5); }
  if (tc >= K.hd0) strokePart(c, densify(an5HEAD, 6), clamp((tc - K.hd0) / (K.hd1 - K.hd0)), PB.ink, 5);
  writeOn(c, tc, K.m0, an5V965, an5HI[0], an5HI[1], an5HI[2], null, { rate: an5RATEN, seed: 1774, align: 'left' });
  if (tc >= K.loop) { const W5 = an5MeasW(c, an5V965, an5HI[2])[an5V965.length]; strokePart(c, circlePts(an5HI[0] + W5 / 2, an5HI[1] - 9, W5 / 2 + 11, 14, 1775), E(clamp((tc - K.loop) / 0.3)), PB.coral, 5); }
  if (tc >= K.glint && tc < K.glint + 0.45) { const W5 = an5MeasW(c, an5V965, an5HI[2])[an5V965.length], q = Math.sin(clamp((tc - K.glint) / 0.45) * Math.PI), gx = an5HI[0] + W5 + 6, gy = an5HI[1] - 22;
    c.save(); c.translate(gx, gy); c.scale(q, q); mshape(c, p => { p.moveTo(0, -9); p.lineTo(2.2, -2.2); p.lineTo(9, 0); p.lineTo(2.2, 2.2); p.lineTo(0, 9); p.lineTo(-2.2, 2.2); p.lineTo(-9, 0); p.lineTo(-2.2, -2.2); p.closePath(); }, PB.marigold, { seed: 1776, dx: 1, dy: 1, lw: 2 }); c.restore(); } }


// ================= OPEN_OLD: Part 5's last frame (p5/timeline.js fight_numbers 237.18-239.945 = Part 5's END; drawn 1 ms before the end) =================
// p5 fight_numbers' camera; the page and host from p5's cl5cluePage at 239.944 (his line had ended: talk 0, talkW 0, read from p5 in node 1 Dec)
const an5Last = { mv: MOVE.hand([4.0, 1680, 905], { hand: 0.6 }), sh: ['fight_numbers', 237.18, 239.945], t: 239.944 };
const anTC5 = twos(an5Last.t);                                                      // the page exactly as Part 5 left it (every mark settled)
OPEN_OLD = c => { const tc = anTC5; drawShot(c, an5Last.mv, an5Last.sh, an5Last.t, q => { an5OldPage(q, tc); an5Box5(q, tc);
  const S = an5HostState(q, tc); S.talk = 0; an5DrawHost(q, S, tc); cue(q, an5Last.t, an5K.dbl, 'MORE THAN DOUBLED', 1650, 952, { size: 34, seed: 1778 }); }); };

// ================= Part 6: the answer =================
// THE line: down the left edge of the five boxes through a knot in each (under its grey number, clear of the titles), out under box 5, then a
// zigzag climb up the free paper between the host (x 440) and the boxes, to the RECORD bell. The stamps sit left of the climb, clear of it.
const anKN = [0, 1, 2, 3, 4].map(i => [1030, 360 + i * 124]);
const anLP = [[1030, 360], [1034, 422], [1030, 484], [1026, 546], [1030, 608], [1034, 670], [1030, 732], [1026, 794], [1030, 856], [1018, 868], [995, 873], [970, 868],
  [930, 830], [968, 808], [912, 700], [950, 678], [896, 570], [934, 548], [884, 438], [885, 376]];
const anBELL = [885, 312], anBS = 0.7;                                               // the bell (recBell at 0.7): top 245, clapper bottom 369
const anBAR = [1030, 517];                                                           // the brake bar: across the line in the gap under box 2
const anSTAMPS = [['LAWSUIT', 805, 650, -0.08], ['FTX', 800, 565, 0.06], ['PENTAGON', 780, 478, -0.05]];   // up the climb's top half (fight_line frames y 160-710)
const anD = densify(anLP, 12);
const anCum = (() => { const L = [0]; for (let i = 1; i < anD.length; i++) L.push(L[i - 1] + Math.hypot(anD[i][0] - anD[i - 1][0], anD[i][1] - anD[i - 1][1])); return L; })();
const anTot = anCum[anCum.length - 1];
const anAt = u => { const s = clamp(u) * anTot; let i = 1; while (i < anD.length - 1 && anCum[i] < s) i++; const f = (s - anCum[i - 1]) / ((anCum[i] - anCum[i - 1]) || 1);
  return [lerp(anD[i - 1][0], anD[i][0], f), lerp(anD[i - 1][1], anD[i][1], f)]; };
const anUof = p => { let b = 0, bd = 1e9; anD.forEach((q, i) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; b = i; } }); return anCum[b] / anTot; };
const anUK = anKN.map(anUof), anUBOT = anUof([970, 868]), anUBAR = anUof(anBAR);
function anSeg(ua, ub) { const sa = clamp(ua) * anTot, sb = clamp(ub) * anTot, P = [anAt(ua)]; for (let i = 0; i < anD.length; i++) if (anCum[i] > sa && anCum[i] < sb) P.push(anD[i]); P.push(anAt(ub)); return P; }
// E inverted (bisection): when an eased move from ua to ub over [t0, t1] reaches u
const anInvE = y => { let a = 0, b = 1; for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (E(m) < y) a = m; else b = m; } return (a + b) / 2; };
const anPassE = (t0, t1, ua, ub, u) => t0 + anInvE((u - ua) / (ub - ua)) * (t1 - t0);

// ---------- the clock (seconds, all from Kai's voice) ----------
const anK = (() => { const a = 'a6_answer', clue = ['Clue one', 'Clue two', 'Clue three', 'Clue four', 'Clue five'].map(p => T(a, p));
  // clue_all: he walks left to his Part 6 mark, turns back to the page; "solve": excited hips; then thinking chin, eyes on the boxes
  const w0 = V0('clue_all') + 0.02, w1 = w0 + 0.55, hips = wd('solve', T(a, 'Time to solve'))[1], chin = V0('box1') - 0.25;
  // box1..box4: the knot fills on the clue's key word
  const fill = [wd('costs', clue[0])[1], wd('anyway.', clue[1])[1], wd('buy', clue[2])[1], wd('code.', clue[3])[1]];
  // box5: the line draws from "not" and lands on the bell 0.45 s after "climb." (the big beat; "climb." is the line's last REAL word)
  const L0 = wd('not', clue[4])[1], climbW = wd('climb.', clue[4]), L1 = climbW[2] + 0.45, bell = wd('Pentagon', clue[4])[2];
  const pass = u => L0 + Math.pow(u, 0.8) * (L1 - L0);                                // when the drawing line reaches u (it draws as p^1.25)
  fill.push(pass(anUK[4]));
  const lpass = anUK.map(pass), climb0 = pass(anUBOT);
  // host_verdict: he looks up at the ringing bell, turns to the lens on "answer", caps his marker after it
  const ans = wd('answer?', T(a, 'My answer')), flinch = L1 + 0.04, toLens = ans[1] - 0.1, cap = ans[2] + 0.08;
  // all_lines: ALL 5 on "All five"; a pulse runs the whole line; he watches it, then looks back to us
  const va = V0('all_lines'), all5 = va + 0.03, pA = [va + 0.1, va + 1.25], apass = anUK.map(u => anPassE(pA[0], pA[1], 0, 1, u));
  // brake_box: the bar on "cost", the strain on "billions", the investors' pulse from box 1 through box 2 knocks it off, knot 2 flashes on "coming."
  const bt = T(a, 'The brake may have cost'), bFlash = bt + 0.03, bar = wd('cost', bt)[1], strain = wd('billions,', bt)[1];
  const inv = wd('investors', bt)[1], pB = [inv, inv + 0.6], barOff = anPassE(pB[0], pB[1], anUK[0], anUK[2], anUBAR), k2B = anPassE(pB[0], pB[1], anUK[0], anUK[2], anUK[1]), tickB = wd('coming.', bt)[1];
  // money_line: box 1 flashes on "Better AI"; a coin slides from knot 1 into knot 3 on "money", a second into knot 4 on "keeps ... Anthropic."
  const mt = T(a, 'Better AI needs money'), mFlash = mt + 0.03, mon = wd('money,', mt)[1], coinA = [mon, mon + 0.94], coinB = [wd('keeps', mt)[1], wd('Anthropic.', mt)[1] + 0.1];
  // fight_line: the three stamps on their words; the climb pulse on "none of it stops the climb" reaches the bell
  const ft = T(a, 'Lawsuits, a crypto collapse'), st = [ft + 0.04, wd('crypto', ft)[1], wd('Pentagon:', ft)[1]], pF = [wd('none', ft)[1], wd('climb,', ft)[2] - 0.12];
  // market_turn: deadpan shrug; "market": the line creeps on past the bell; "turn.": it dips; he glances at the dip, then back to us
  const mk = T(a, 'the stock market gets its turn'), shrug = mk + 0.04, ext = wd('market', mk)[1], dip = wd('turn.', mk)[1], lookDip = dip - 0.05, backUs = dip + 0.4;
  const rings = [[L1, 0.38, 1311], [pA[1], 0.15, 1312], [pF[1], 0.15, 1313], [dip + 0.2, 0.07, 1314]];
  // flashes: each knot (kfl) and box wash (bfl) brightens when something reaches it
  const kfl = [0, 1, 2, 3, 4].map(i => [lpass[i], apass[i]]), bfl = [0, 1, 2, 3, 4].map(i => [apass[i]]);
  kfl[1].push(k2B, tickB); bfl[1].push(bFlash, tickB); kfl[0].push(mFlash, anPassE(pB[0], pB[1], anUK[0], anUK[2], anUK[0] + 1e-4)); bfl[0].push(mFlash);
  kfl[2].push(coinA[1]); bfl[2].push(coinA[1]); kfl[3].push(coinB[1]); bfl[3].push(coinB[1]);
  return { clue, w0, w1, hips, chin, fill, L0, L1, beat: L1, bell, lpass, climb0, flinch, toLens, cap, all5, pA, apass, bFlash, bar, strain, pB, barOff, tickB,
    mFlash, coinA, coinB, st, pF, shrug, ext, dip, lookDip, backUs, rings, kfl, bfl, lookAll0: pA[0], lookAll1: pA[1] + 0.12 }; })();

// ---------- the host on his page (Part 5's marker and figure; his own clock) ----------
const anPEN = { hang: 1.0, chin: -2.5, crossed: -2.3, hips: 1.5, shrug: -1.25 };
function anPlace(tc) { const K = anK; return lerp(an5CP.x, CP.x, E(clamp((tc - K.w0) / (K.w1 - K.w0)))); }
function anHostState(tc) { const H = CP.H, K = anK, x = anPlace(tc), mv = tc > K.w0 && tc < K.w1, ph = (x - an5CP.x) / (180 * H / 400) * Math.PI;
  const sq = [K.w1, K.hips, K.chin, K.flinch, K.toLens, K.lookAll1, K.shrug, K.backUs].reduce((s, ts) => s * an5Squash(tc, ts), 1), w = talkW(tc, VOICED), L = life(1, tc, w);
  const f = mv ? -1 : 1;                                                              // walks left facing left, turns back to the page at w1
  const o = { x, y: CP.y, H, f, walk: mv ? ph : null, hop: mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0 };
  const full = { ...o, rot: L.rot, syR: L.sy * sq };
  const k = act([[0, 'smirk', 'hang'], [K.hips - 0.12, 'excited', 'hips'], [K.chin, 'thinking', 'chin'], [K.flinch, 'raised', 'hang'], [K.toLens, 'smirk', 'crossed'],
    [K.shrug, 'deadpan', 'shrug']], tc);
  for (const t0 of [K.hips - 0.12, K.shrug]) if (tc >= t0 && tc < t0 + 0.35) k.pb = snap(tc, t0, 0.2);   // hips and the shrug snap (a little overshoot)
  const look = tc < K.chin ? 0.15 : tc < K.toLens ? 0.85 : tc < K.lookAll0 ? 0.15 : tc < K.lookAll1 ? 0.85 : tc < K.lookDip ? 0.15 : tc < K.backUs ? 0.85 : 0.15;
  let pen = an5Turn(anPEN[k.pose] ?? 0, anPEN[k.pose2] ?? 0, k.pb); if (f < 0) pen = Math.PI - pen;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen, cap: tc >= K.cap }; }
// Part 5's marker (an5Marker), plus its cap: from "answer" on the coral cap covers the nib
function anMarker(c, S) { const H = CP.H, h = handPos(S.full, 'r'), sh = an5RotAbout(S.full, shoulderOf(S.full, 'r'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * an5HR * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * an5HR * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], L = an5PEN_L * H, P = s => [cx + u[0] * L * s, cy + u[1] * L * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741);
  if (S.cap) seg(0.66, 1.22, PB.coral, 0.021 * H, 1744); else { seg(0.78, 1.0, PB.coral, 0.018 * H, 1742); seg(1.0, 1.17, PB.ink, 0.008 * H, 1743); } }
function anDrawHost(c, S, tc) { const F = hostFig({ ...S.o, talk: S.talk || 0 }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, S.o.x, S.o.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); anMarker(c, S); }

// ---------- the marks ----------
const anFlash = (tc, L) => L.reduce((m, tf) => tc >= tf && tc < tf + 0.8 ? Math.max(m, Math.exp(-(tc - tf) * 6)) : m, 0);
// the marigold wash over box i: glows in on its "Clue", settles to a light tint that stays (solved), brightens on each flash
function anWash(c, tc, i) { const K = anK, t0 = K.clue[i]; if (tc < t0) return; const [x, y, w, h] = an5BOX[i];
  const a = E(clamp((tc - t0) / 0.15)) * (0.16 + 0.3 * Math.exp(-(tc - t0) * 2.5)) + 0.28 * anFlash(tc, K.bfl[i]);
  c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = Math.min(0.6, a); c.fillStyle = PB.marigold; c.fillRect(x + 4, y + 4, w - 8, h - 8); c.restore(); }
// the knot at box i's left edge: a marigold ring pops on its "Clue"; it fills teal with a white tick on the key word (box 5: when the line reaches it)
function anKnot(c, tc, i) { const K = anK, t0 = K.clue[i] + 0.08; if (tc < t0) return; const [x, y] = anKN[i], s = pop(clamp((tc - t0) / 0.3)) * (1 + 0.35 * anFlash(tc, K.kfl[i])), on = tc >= K.fill[i];
  c.save(); c.translate(x, y); c.scale(s, s); mshape(c, q => q.arc(0, 0, 15, 0, 7), on ? PB.teal : PB.marigold, { seed: 6400 + i, dx: 2, dy: 1, lw: 3 });
  if (on) strokePart(c, densify([[-7, 0], [-2, 6], [8, -7]], 6), clamp((tc - K.fill[i]) / 0.16), '#FFFFFF', 4); c.restore(); }
const anLineU = tc => tc < anK.L0 ? 0 : Math.pow(clamp((tc - anK.L0) / (anK.L1 - anK.L0)), 1.25);
function anLine(c, tc) { const K = anK, u = anLineU(tc); if (u <= 0) return; let P = anSeg(0, u);
  // "billions": the line strains under the brake bar (a shiver beside box 2), but never breaks
  if (tc >= K.strain && tc < K.barOff) P = P.map(([x, y]) => y > 430 && y < 580 && x > 1000 ? [x + 3 * Math.sin(tc * 47 + y * 0.2), y] : [x, y]);
  strokePart(c, P, 1, PB.teal, 7); }
function anDipDraw(c, tc) { const K = anK; if (tc >= K.ext) strokePart(c, densify([[885, 376], [915, 366]], 8), clamp((tc - K.ext) / 0.2), PB.teal, 7);
  if (tc >= K.dip) strokePart(c, densify([[915, 366], [930, 384], [944, 400]], 8), clamp((tc - K.dip) / 0.25), PB.coral, 7); }
function anPulse(c, tc, t0, t1, ua, ub) { if (tc < t0 || tc > t1 + 0.12) return; const u = lerp(ua, ub, E(clamp((tc - t0) / (t1 - t0)))), a = tc > t1 ? 1 - (tc - t1) / 0.12 : 1;
  c.save(); c.globalAlpha = 0.8 * a; strokePart(c, anSeg(Math.max(ua, u - 0.04), u), 1, PB.marigold, 13); c.restore();
  const [x, y] = anAt(u); c.save(); c.globalAlpha = a; mshape(c, q => q.arc(x, y, 11, 0, 7), '#FFFFFF', { seed: 6440, dx: 0, dy: 0, lw: 3, ink: PB.marigold }); c.restore(); }
function anBar(c, tc) { const K = anK; if (tc < K.bar || tc > K.barOff + 0.4) return;
  const drop = tc < K.bar + 0.12 ? -40 * (1 - E((tc - K.bar) / 0.12)) : 0, off = tc > K.barOff ? E((tc - K.barOff) / 0.4) : 0;
  c.save(); c.translate(anBAR[0] + 70 * off, anBAR[1] + drop - 60 * off); c.rotate(1.2 * off); c.globalAlpha = 1 - off;
  mshape(c, q => capsule(q, -34, 0, 34, 0, 8, 8), PB.coral, { seed: 6420, dx: 2, dy: 1, lw: 3 }); c.restore(); }
function anCoin(c, tc, [t0, t1], ub) { if (tc < t0 || tc > t1 + 0.18) return; const [x, y] = anAt(lerp(anUK[0], ub, E(clamp((tc - t0) / (t1 - t0))))), s = tc > t1 ? 1 - (tc - t1) / 0.18 : pop(clamp((tc - t0) / 0.2));
  c.save(); c.translate(x, y); c.scale(s, s); mshape(c, q => q.arc(0, 0, 14, 0, 7), PB.marigold, { seed: 6430, dx: 1, dy: 1, lw: 2.6 }); mtext(c, '$', 0, 7, 20, null, { seed: 6431 }); c.restore(); }
function anBell(c, tc) { const K = anK; if (tc < K.bell) return; const s = anBS * pop(clamp((tc - K.bell) / 0.3));
  let ring = 0; for (const [t0, A] of K.rings) { const d = tc - t0; if (d >= 0 && d < 1.6) ring += A * Math.sin(d * 17) * Math.exp(-d * 3.2); }
  c.save(); c.translate(anBELL[0], anBELL[1]); c.scale(s, s); recBell(c, 0, 0, ring); for (const [t0, A, sd] of K.rings) if (A > 0.1) recWob(c, 0, 0, clamp((tc - t0) / 0.7), sd); c.restore(); }

// ---------- the page for every view ----------
function ancluePage(c, t) { const tc = twos(t), K = anK;
  an5OldPage(c, anTC5); an5Box5(c, anTC5);                                           // boxes 1-5 exactly as Part 5 left them
  for (let i = 0; i < 5; i++) anWash(c, tc, i);
  anSTAMPS.forEach(([w, x, y, r], i) => stamp(c, tc, K.st[i], x, y, w, { size: 36, col: PB.coral, rot: r, seed: 6450 + i }));
  anLine(c, tc); anDipDraw(c, tc); anBar(c, tc);
  anPulse(c, tc, K.pA[0], K.pA[1], 0, 1); anPulse(c, tc, K.pB[0], K.pB[1], anUK[0], anUK[2]); anPulse(c, tc, K.pF[0], K.pF[1], anUBOT, 1);
  anCoin(c, tc, K.coinA, anUK[2]); anCoin(c, tc, K.coinB, anUK[3]);
  for (let i = 0; i < 5; i++) anKnot(c, tc, i);
  anBell(c, tc);
  const S = anHostState(tc); S.talk = mouthAt(t, VOICED); anDrawHost(c, S, tc);
  swipeLabel(c, t, K.bell + 0.12, 700, 420, 'RECORD', { size: 34, col: PB.marigold, seed: 1304 });   // the cold open's RECORD tag, left of the climb
  cue(c, t, K.all5, 'ALL 5', 745, 800, { size: 72, seed: 6460, until: V1('all_lines') - 0.25 }); }   // all_lines: on the clear paper between the host and the climb (stamps come later)
const anPpl = t => [[anPlace(twos(t)), CP.y, CP.H, 'host']];
const anV = mv => ({ mv, draw: (c, t) => ancluePage(c, t), ppl: anPpl });
Object.assign(VIEWS, {
  clue_all: anV(MOVE.hand([1.0, 960, 540], { hand: 1.0 })),                          // wide: the whole page
  box1: anV(MOVE.hand([2.4, 1380, 332], { hand: 0.8 })),                              // closes alternate x2.4 / x1.9 (no same-size cuts between boxes)
  box2: anV({ a: [1.46, 1262, 474], b: [1.5, 1262, 478] }),                              // main chat 2 Dec: ends on box3's exact framing (was MOVE.push 1.9: box2 -> box3 was a 1.27x near-jump); box1 -> box2 now a clear size change
  box3: anV({ a: [1.5, 1262, 478], b: [1.52, 1262, 480] }),                              // the counter over the clear band between boxes 1 and 2 (page y 373-467)
  box4: anV({ a: [1.52, 1262, 482], b: [1.5, 1262, 488] }),                                  // the same clear band (page y 375-465 under the counter)
  box5: anV({ a: [1.48, 1262, 488], b: [1.47, 1262, 492] }),                          // the column + the climb + the bell; the host out at left, the counter over the top margin
  host_verdict: anV({ ...MOVE.hand([2.0, 510, 395], { hand: 1.0 }), hits: [[anK.beat, 9]] }),   // medium: the host (cut at the hips) + the bell, under the counter; THE CLUES out
  all_lines: anV(LEVEL.high([1.06, 960, 540])),                                       // wide: the whole line
  brake_box: anV(MOVE.push([2.0, 1440, 425])),                                        // close: box 2 and the gap under it (the bell and the climb out at left)
  money_line: anV({ a: [1.5, 1260, 450], b: [1.5, 1260, 452] }),                             // boxes 1-4 + the bell (the host out at left)
  fight_line: anV({ a: [1.5, 1260, 452], b: [1.55, 1260, 450] }),                   // the climb's top half, the stamps, the bell (the host out at left, THE CLUES in, clear of the counter)
  market_turn: anV({ a: [1.95, 505, 390], b: [2.05, 505, 386] }) });                   // medium: the host (cut at the hips) + the bell below the counter (as host_verdict)

// ---------- sounds: one per visible action (no emotion sounds: he talks) ----------
EVENT_BLOCKS.push((add, ev, S) => { const K = anK;
  ev.push(...stepEvents(K.w0, K.w1, 400, { gain: -24 })); add(K.w1, 'quick-swoosh-accent', -30);   // walks left to his mark, turns back to the page
  add(K.hips - 0.12, 'quick-swoosh-accent', -26); add(K.chin, 'quick-swoosh-accent', -30);         // excited hips; thinking chin
  K.clue.forEach(t0 => { add(t0 + 0.02, 'pop-explainer', -22); add(t0 + 0.08, S.badge, -24); });  // each box glows, its knot pops
  K.fill.slice(0, 4).forEach(t0 => add(t0, S.write, -20));                                          // the knot fills, tick
  add(K.L0, S.write, -12); K.lpass.forEach(t0 => add(t0, S.badge, -27));                           // THE line draws down through the knots
  add(K.climb0, 'whoosh-air', -24);                                                                 // ... and climbs
  add(K.bell, S.pop, -22); add(K.bell + 0.12, S.badge, -26);                                        // the bell pops in, RECORD
  add(K.beat, 'service-bell', -9); add(K.beat, 'drum-impact-subtle', -14);                          // BIG BEAT: the line lands, the bell rings
  add(K.toLens, 'quick-swoosh-accent', -28); add(K.cap, 'lock-tap', -22);                           // turns to the lens; caps the marker
  add(K.all5, S.pop, -16); add(K.pA[0], 'whoosh-air', -24); K.apass.forEach(t0 => add(t0, S.badge, -28)); add(K.pA[1], 'service-bell', -20);
  add(K.bFlash, 'pop-explainer', -22); add(K.bar + 0.1, 'drum-impact-subtle', -18); add(K.strain, 'creak-ship-hull', -30);
  add(K.pB[0], 'whoosh-air', -24); add(K.barOff, 'paper-flick', -18); add(K.tickB, S.badge, -22);
  add(K.mFlash, 'pop-explainer', -22); add(K.coinA[0], 'coin-slide', -22); add(K.coinA[1], 'coins-clink', -18); add(K.coinB[0], 'coin-slide', -22); add(K.coinB[1], 'coin-ding', -20);
  K.st.forEach(t0 => add(t0 + 0.12, S.stamp, -14)); add(K.pF[0], 'whoosh-air', -24); add(K.pF[1], 'service-bell', -20);
  add(K.shrug, 'quick-swoosh-accent', -28); add(K.ext, S.write, -20); add(K.dip, S.write, -16); add(K.backUs, 'quick-swoosh-accent', -30);
});
