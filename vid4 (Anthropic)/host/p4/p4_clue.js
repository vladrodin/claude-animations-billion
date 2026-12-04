// Part 4 block K: CLUE (p4_clue.js, prefix cl4). The host's clue page, continued from Part 3's p3_clue.js (NOT loaded in Part 4: what this
// block needs from it is copied here with the cl4 prefix and Part 3's constants, exactly as p3_clue.js copied Part 2's). Edit ONLY this file.
//   OPEN_OLD      the page the opening page turn lifts away = Part 3's last frame (p3 cloud_doodle at 149.514, 1 ms before Part 3's END
//                 149.515): camera MOVE.hand([1.64, 1240, 440], { hand: 1.2 }); the host at x 840, H 640, on his toes, grin, facing us (look
//                 0.15), right arm straight grin-pointing at the cloud, the marker lying back along the forearm; box 1 = 1. THE RULE + $$$ tag +
//                 DATA/CHIPS bars + coral loop; box 2 = 2. THE BRAKE + pulled lever + arc arrow + 2 bags; box 3 = 3. THE RENT + RENT DUE sign +
//                 the cloud hugging the marigold slice + the pie with that slice gone; boxes 4-5 empty
//   clue_page4    the full page (as clue_page3 framed it, panning right with the writing). The page turns in on him at his mark in a thinking
//                 chin pose ("Clue four": he glances at box 4 on "Clue"), steps over onto his toes and WRITES "4. THE CODER" walking along it
//                 (nib on the ink head: "4." as "Clue" rings out, THE on "four."), then steps back to his mark before the cut
//   coder_doodle  closer (Part 3's cloud_doodle size; he watches from his mark, cut at the thighs): a desk, a chair and a laptop draw on in
//                 box 4; a programmer pops in and
//                 types ("Claude learns to code"; code lines run up the laptop screen); on "code." he leans back, hands behind his head, and
//                 swings his feet up on the desk while the laptop keeps typing by itself; a cash register pops in beside him and PINGS in the
//                 pause after "code." (drawer out, two coins hop: the block's big beat), the host's eyebrows go up; the coder smiles, feet
//                 wiggle, the host grins and looks to us
//   box4_host     medium (the whole page): AUG 2025 tag; he walks over to the register and taps its key with the marker on
//                 "sales" (register jiggles, drawer bounces, display writes $1B); grin-points at the display on "more than" (on his toes):
//                 an arrow draws on and $5B writes on, on "fivefold"; he steps back to his mark
//   box4_slice    closer again (as coder_doodle, the host at his mark glances at the register, then grins at us): on "Claude" a dashed cut line runs across the register body; the thin strip under its keys slides out;
//                 CODE writes on it on "Code"; a coral loop goes round it on "part"; the programmer beams, feet wiggle; a coin hops out of the
//                 drawer onto the CODE slice. Its last frame (214.55) is the start of Part 5.
// No emotion sounds (he talks through the block). Every time comes from the voice (T / wd / V0 / V1); the OPEN_OLD constants are Part 3's.
const CP = { x: 840, y: 930, H: 640 };   // the host's mark. Unprefixed on purpose: chk.js reads CP for views whose drawing calls *cluePage*
const cl4BOX = [0, 1, 2, 3, 4].map(i => [1000, 280 + i * 124, 760, 104]);
const cl4TS = 54, cl4TX = 1060, cl4NIB_D = 195, cl4PEN_L = 0.075, cl4HR = 0.037;   // as Parts 1-3: the host walks cl4NIB_D px left of the nib
const cl4T1 = '1. THE RULE', cl4TY1 = 352, cl4T2 = '2. THE BRAKE', cl4TY2 = 476, cl4T3 = '3. THE RENT', cl4TY3 = 600, cl4T4 = '4. THE CODER', cl4TY4 = 724;
const cl4CIRC = [1612, 320, 112, 60];                                                // Part 1's coral loop round DATA / CHIPS

// prefix widths of a line in its font (measured once in the page; node has no canvas: an estimate there, nothing is drawn in node)
const cl4TW = {};
function cl4TxtW(c, s) { if (cl4TW[s]) return cl4TW[s]; const real = !!(c && c.measureText); if (real) { c.save(); c.font = `${cl4TS}px "Marker Felt"`; }
  const P = [...Array(s.length + 1)].map((_, i) => real ? c.measureText(s.slice(0, i)).width : i * cl4TS * 0.5); if (real) { c.restore(); cl4TW[s] = P; } return P; }

// ---------- the page as Parts 1-2 left it (p3_clue.js cl3Base: same seeds and order, everything settled) ----------
function cl4PriceTag(c, x, y) { const hx = x + 26, hy = y + 16;                                  // the $$$ tag at rest on RULE's E
  mshape(c, p => { p.moveTo(x + 2, y); p.quadraticCurveTo(x + 18, y + 12, hx, hy); }, null, { seed: 1730, lw: 2.4 });
  c.save(); c.translate(hx, hy);
  mshape(c, p => { p.moveTo(-20, 16); p.lineTo(-10, 2); p.lineTo(10, 2); p.lineTo(20, 16); p.lineTo(20, 62); p.lineTo(-20, 62); p.closePath(); }, '#FFF6D8', { seed: 1731, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, p => p.arc(0, 9, 3.5, 0, 7), null, { seed: 1732, lw: 2 }); mtext(c, '$$$', 0, 46, 20, PB.coral, { seed: 1733 }); c.restore(); }
function cl4Base(c) { paperB(c, 6); spiral(c); header(c, 1e3, 0, 'THE CLUES', { size: 56, x: 1030, y: 230, seed: 1701 });
  cl4BOX.forEach(([x, y, w, h], i) => clueBox(c, x, y, w, h, i + 1, { num: true }));
  mtext(c, cl4T1, cl4TX, cl4TY1, cl4TS, null, { seed: 1702, align: 'left' });                    // 1. THE RULE
  cl4PriceTag(c, cl4TX + cl4TxtW(c, cl4T1)[cl4T1.length] + 2, cl4TY1 - 34);
  strokePart(c, densify([[1510, 372], [1700, 372]], 10), 1, PB.ink, 4);                          // the bars' base line
  for (const [x, col, s, lab] of [[1530, PB.teal, 1710, 'DATA'], [1620, PB.coral, 1714, 'CHIPS']]) { mshape(c, q => q.rect(x, 300, 60, 70), col, { seed: s, dx: 2, dy: 1 });
    c.save(); c.translate(x + 30, 352); mtext(c, lab, 0, 0, 17, '#FFFFFF', { seed: s + 3 }); c.restore();
    c.save(); c.translate(x + 30, 323); mtext(c, '$', 0, 0, 25, '#FFFFFF', { seed: s + 2 }); c.restore(); }
  strokePart(c, circlePts(...cl4CIRC, 1720), 1, PB.coral, 9); }

// ---------- box 2 as Part 2 left it (p3_clue.js cl3Box2 with Part 2's clock cl3P2K: long past, settled) ----------
const cl4P2K = { w0: 91.92, w1: 93.0109090909091, lev: 95.7, in1: 95.79, hop1: 96.87, in2: 97.8, hop2: 97.92, land2: 98.5 };   // = p3_clue.js cl3P2K
const cl4LV = [1503, 496], cl4LVL = 34, cl4LVA = -0.75;
const cl4A0 = [1417, 502], cl4AC = [1487, 398], cl4A1 = [1605, 494], cl4A2 = [1655, 502], cl4A3 = [1713, 502], cl4BAG = 0.6, cl4HOP = 0.42, cl4SKIP = 0.16;
const cl4Arc = s => [(1 - s) * (1 - s) * cl4A0[0] + 2 * s * (1 - s) * cl4AC[0] + s * s * cl4A1[0], (1 - s) * (1 - s) * cl4A0[1] + 2 * s * (1 - s) * cl4AC[1] + s * s * cl4A1[1]];
const cl4ARC = [...Array(41)].map((_, i) => cl4Arc(i / 40));
function cl4Lever(c, tc, t0) { if (tc < t0) return; const [x, y] = cl4LV, g = E(since(tc, t0 + 0.08, 0.12)), L = cl4LVL * Math.max(0.05, g), tip = [x + Math.sin(cl4LVA) * L, y - Math.cos(cl4LVA) * L];
  popIn(c, tc, t0, x, y + 2, cc => mshape(cc, q => q.rect(-28, -4, 56, 8), PB.legs, { seed: 1761, dx: 2, dy: 1, lw: 2.6 }), { dur: 0.2 });
  if (g > 0) mshape(c, q => capsule(q, x, y, tip[0], tip[1], 5.5, 4.5), '#C9CED6', { seed: 1762, dx: 1, dy: 1, lw: 2.8 });
  popIn(c, tc, t0 + 0.2, x + Math.sin(cl4LVA) * cl4LVL, y - Math.cos(cl4LVA) * cl4LVL, cc => mshape(cc, q => q.arc(0, 0, 10, 0, 7), PB.coral, { seed: 1763, dx: 1, dy: 1, lw: 2.8 })); }
function cl4BagAt(tc, tIn, tHop, tShove) { if (tc < tIn) return null;
  if (tc < tHop) return { x: cl4A0[0], y: cl4A0[1], rot: 0, sx: 1, sy: 1, q: pop(since(tc, tIn, 0.3)) };
  const d = tc - tHop;
  if (d < cl4HOP) { const s = d / cl4HOP, [x, y] = cl4Arc(s); return { x, y, rot: -0.2 * Math.cos(s * Math.PI), sx: 0.94, sy: 1.08, q: 1 }; }
  if (d < cl4HOP + cl4SKIP) { const u = (d - cl4HOP) / cl4SKIP; return { x: lerp(cl4A1[0], cl4A2[0], u), y: lerp(cl4A1[1], cl4A2[1], u) - Math.sin(u * Math.PI) * 12, rot: 0.2 * (1 - u), sx: 0.96, sy: 1.05, q: 1 }; }
  const dl = d - cl4HOP - cl4SKIP, sy = 1 - 0.2 * Math.exp(-9 * dl) * Math.cos(16 * dl);
  if (tShove == null || tc < tShove) return { x: cl4A2[0], y: cl4A2[1], rot: 0, sx: 2 - sy, sy, q: 1 };
  const ds = tc - tShove; return { x: lerp(cl4A2[0], cl4A3[0], snapOut(clamp(ds / 0.22))), y: cl4A2[1], rot: 0.18 * Math.exp(-7 * ds) * Math.sin(20 * ds), sx: 2 - sy, sy, q: 1 }; }
function cl4MoneyBag(c, s, seed) { c.save(); c.scale(s, s);
  mshape(c, q => { q.moveTo(-8, -40); q.quadraticCurveTo(-24, -51, -11, -55); q.quadraticCurveTo(0, -50, 11, -55); q.quadraticCurveTo(24, -51, 8, -40); q.closePath(); }, '#D9B98A', { seed, dx: 1, dy: 1, lw: 2.6 / s });
  mshape(c, q => { q.moveTo(-24, 0); q.bezierCurveTo(-40, -10, -30, -34, -9, -40); q.lineTo(9, -40); q.bezierCurveTo(30, -34, 40, -10, 24, 0); q.closePath(); }, '#D9B98A', { seed: seed + 1, dx: 2, dy: 1, lw: 2.6 / s });
  mshape(c, q => q.rect(-12, -44, 24, 7), PB.coral, { seed: seed + 2, dx: 1, dy: 1, lw: 2.2 / s });
  mtext(c, '$', 0, -9, 24, null, { seed: seed + 3 }); c.restore(); }
function cl4DrawBag(c, b, seed) { if (!b || b.q <= 0) return; c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.scale(b.q * b.sx, b.q * b.sy); cl4MoneyBag(c, cl4BAG, seed); c.restore(); }
function cl4Box2(c, tc) { const k = cl4P2K;
  writeOn(c, tc, k.w0, cl4T2, cl4TX, cl4TY2, cl4TS, null, { rate: cl4T2.length / (k.w1 - k.w0), seed: 1752, align: 'left' });
  cl4Lever(c, tc, k.lev);
  if (tc >= k.hop1) { const s = clamp((tc - k.hop1) / cl4HOP); strokePart(c, cl4ARC, s, PB.teal, 5);
    if (s >= 1) { const a = Math.atan2(cl4A1[1] - cl4AC[1], cl4A1[0] - cl4AC[0]);
      for (const sg of [-1, 1]) drawOn(c, tc, k.hop1 + cl4HOP, [cl4A1, [cl4A1[0] - 18 * Math.cos(a + sg * 0.55), cl4A1[1] - 18 * Math.sin(a + sg * 0.55)]], { dur: 0.08, col: PB.teal, lw: 5 }); } }
  cl4DrawBag(c, cl4BagAt(tc, k.in1, k.hop1, k.land2), 1770); cl4DrawBag(c, cl4BagAt(tc, k.in2, k.hop2, null), 1775); }

// ---------- box 3 as Part 3 left it (p3_clue.js cl3Doodles3 with Part 3's clock: p3 cl3CK, read from p3 in node 30 Nov, Kai v2.3) ----------
const cl4P3K = { w0: 143.5983333333333, cloud: 144.465, fill: 144.76500000000001, pie: 145.115, sign: 145.445, text: 145.515, coin: 145.775, flip: 145.875,
  land: 146.075, reach: 146.665, grab: 146.815, tuck: 147.015, hop: 147.445, wink: 148.795 };
const cl4RATE3 = 15;                                                                  // Part 3's cl3RATE (box 3's title)
const cl4CS = 1.3, cl4CL = [1585, 584], cl4SG = [1428, 580], cl4PIE = [1716, 588, 30], cl4NS = 8, cl4SL = 6, cl4FOOT = 624;
const cl4CLOUD = (() => { const C = [[-31, 4, 16], [-12, -8, 20], [12, -10, 21], [32, 2, 17]], P = [];
  const inside = (x, y) => y <= 19 && (C.some(([a, b, r]) => (x - a) ** 2 + (y - b) ** 2 <= r * r) || (y >= -2 && Math.abs(x) <= 34));
  for (let i = 0; i <= 120; i++) { const a = Math.PI / 2 + i / 120 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); let d = 0; while (d < 90 && inside(ca * (d + 0.5), 4 + sa * (d + 0.5))) d += 0.5; P.push([ca * d * cl4CS, (4 + sa * d) * cl4CS]); }
  return P; })();
const cl4CloudPts = (x, y) => cl4CLOUD.map(([a, b]) => [x + a, y + b]);
function cl4Wedge(c, x, y, r, i, col, seed) { const a0 = -Math.PI / 2 + i / cl4NS * Math.PI * 2, a1 = a0 + Math.PI * 2 / cl4NS;
  mshape(c, q => { q.moveTo(x, y); q.arc(x, y, r, a0, a1); q.closePath(); }, col, { seed, dx: 2, dy: 1, lw: 2.6 }); }
function cl4Coin(c, sx, sy, seed) { c.save(); c.scale(sx, sy); mshape(c, q => q.arc(0, 0, 11, 0, 7), PB.marigold, { seed, dx: 1, dy: 1, lw: 2.4 }); mtext(c, '$', 0, 5.5, 15, null, { seed: seed + 1 }); c.restore(); }
function cl4Arm(c, s, h, bend, seed, o = {}) { const mx = (s[0] + h[0]) / 2 + bend[0], my = (s[1] + h[1]) / 2 + bend[1];
  mshape(c, q => { q.moveTo(...s); q.quadraticCurveTo(mx, my, ...h); }, null, { seed, lw: o.lw || 3.4 }); mshape(c, q => q.arc(h[0], h[1], o.r || 5.5, 0, 7), o.col || '#FFFFFF', { seed: seed + 1, dx: 1, dy: 1, lw: 2.4 }); }
const cl4QB = (p0, p1, p2, s) => [(1 - s) * (1 - s) * p0[0] + 2 * s * (1 - s) * p1[0] + s * s * p2[0], (1 - s) * (1 - s) * p0[1] + 2 * s * (1 - s) * p1[1] + s * s * p2[1]];
const cl4Lerp2 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
function cl4DoodleState3(tc) { const K = cl4P3K, bob = 2 * Math.sin(tc * 2.6), hop = -5 * Math.sin(clamp((tc - K.hop) / 0.3) * Math.PI), dt = tc - K.tuck;
  const sy = dt >= 0 && dt < 0.5 ? 1 - 0.1 * Math.exp(-9 * dt) * Math.cos(15 * dt) : 1, cx = cl4CL[0], cy = cl4CL[1] + bob + hop;
  const SL = [cx - 59, cy + 12], SR = [cx + 59, cy + 12];
  const rL = [cx - 74, cy + 22], upL = [cx - 80, cy - 8], flL = [cx - 88, cy - 18];
  const hL = tc < K.coin ? rL : tc < K.flip ? cl4Lerp2(rL, upL, E((tc - K.coin) / 0.12)) : tc < K.land ? cl4Lerp2(upL, flL, E((tc - K.flip) / 0.08)) : cl4Lerp2(flL, rL, E((tc - K.land - 0.04) / 0.2));
  const land = [cl4SG[0], cl4SG[1] - 31]; let coin = null;
  if (tc >= K.coin && tc < K.flip) { const q = pop(since(tc, K.coin, 0.25)); coin = { x: hL[0], y: hL[1] - 13, sx: q, sy: q, rot: 0 }; }
  else if (tc >= K.flip && tc < K.land) { const s = (tc - K.flip) / (K.land - K.flip), p0 = [flL[0], flL[1] - 13], [x, y] = cl4QB(p0, [(p0[0] + land[0]) / 2, Math.min(p0[1], land[1]) - 10], land, s); coin = { x, y, sx: Math.abs(Math.cos(s * Math.PI * 1.5)) * 0.8 + 0.2, sy: 1, rot: 0 }; }
  else if (tc >= K.land && tc < K.land + 0.1) { const s = (tc - K.land) / 0.1; coin = { x: land[0], y: land[1] + 10 * s, sx: 1, sy: 1 - s, rot: 0 }; }
  const rR = [cx + 74, cy + 22], [px, py, pr] = cl4PIE, am = -Math.PI / 2 + (cl4SL + 0.5) / cl4NS * Math.PI * 2, grabPt = [px + Math.cos(am) * pr * 0.85, py + Math.sin(am) * pr * 0.85];
  const tuckTip = [cx + 66, cy + 16], tuckRot = Math.PI - am;
  let wedge = null, hR = rR;
  if (tc >= K.reach && tc < K.grab) hR = cl4Lerp2(rR, grabPt, E((tc - K.reach) / (K.grab - K.reach)));
  if (tc >= K.grab) { const s = E((tc - K.grab) / (K.tuck - K.grab)), tip = cl4QB([px, py], [(px + tuckTip[0]) / 2, Math.min(py, tuckTip[1]) - 22], tuckTip, s), rot = tuckRot * s;
    wedge = { tip, rot }; const crust = [tip[0] + Math.cos(am + rot) * pr * 0.85, tip[1] + Math.sin(am + rot) * pr * 0.85];
    hR = s < 1 ? crust : [cx + 44, cy + 32]; }
  const eye = tc < K.coin ? 0 : tc < K.land + 0.3 ? -3 : tc < K.tuck ? 3 : 0;
  const happy = tc >= K.tuck + 0.05 && tc < K.hop + 0.55, wink = tc >= K.wink && tc < K.wink + 0.28;
  const jig = tc >= K.land ? 0.12 * Math.exp(-7 * (tc - K.land)) * Math.sin(28 * (tc - K.land)) : 0;
  return { cx, cy, sy, SL, SR, hL, hR, coin, wedge, eye, happy, wink, jig }; }
function cl4Doodles3(c, tc) { const K = cl4P3K; if (tc < K.cloud) return; const D = cl4DoodleState3(tc), sw = textW(c, 'RENT DUE', 22);
  const qs = pop(since(tc, K.sign, 0.3));
  if (qs > 0) { const [x, y] = cl4SG, by = y - cl4FOOT; c.save(); c.translate(x, cl4FOOT); c.rotate(D.jig); c.scale(qs, qs);
    mshape(c, q => q.rect(-3.5, by + 18, 7, -by - 18), PB.legs, { seed: 1781, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-17, -4, 34, 7), PB.legs, { seed: 1782, dx: 1, dy: 1, lw: 2.2 });
    mshape(c, q => q.rect(-58, by - 18, 116, 36), '#FFFFFF', { seed: 1783, dx: 2, dy: 1, lw: 2.6 });
    mshape(c, q => q.rect(-13, by - 21, 26, 6), PB.ink, { seed: 1784, dx: 0, dy: 0, lw: 1.6 });
    writeOn(c, tc, K.text, 'RENT DUE', -sw / 2, by + 8, 22, null, { rate: 28, seed: 1785, align: 'left' }); c.restore(); }
  const qp = pop(since(tc, K.pie, 0.3)), [px, py, pr] = cl4PIE;
  if (qp > 0) { c.save(); c.translate(px, py); c.scale(qp, qp); for (let i = 0; i < cl4NS; i++) if (!(i === cl4SL && tc >= K.grab)) cl4Wedge(c, 0, 0, pr, i, i === cl4SL ? PB.marigold : PT.cream, 1790 + i); c.restore(); }
  if (D.coin) { c.save(); c.translate(D.coin.x, D.coin.y); cl4Coin(c, D.coin.sx, D.coin.sy, 1786); c.restore(); }
  const pc = since(tc, K.cloud, K.fill - K.cloud);
  if (pc < 1) { strokePart(c, cl4CloudPts(D.cx, D.cy), E(pc), PB.ink, 3.4); return; }
  const qa = pop(since(tc, K.fill, 0.25));
  cl4Arm(c, D.SL, cl4Lerp2(D.SL, D.hL, qa), [-3, -6], 1800);
  if (!D.wedge) cl4Arm(c, D.SR, cl4Lerp2(D.SR, D.hR, qa), [3, -6], 1810);
  const fy = D.cy + 25; c.save(); c.translate(D.cx, fy); c.scale(1 / D.sy, D.sy); c.translate(-D.cx, -fy);
  mshape(c, q => { const P = cl4CloudPts(D.cx, D.cy); q.moveTo(...P[0]); for (const p of P) q.lineTo(...p); q.closePath(); }, PT.sky, { seed: 1802, dx: 2, dy: 1, lw: 3 });
  popIn(c, tc, K.fill, D.cx, D.cy + 2, cc => { for (const s of [-1, 1]) { const x0 = s * 13 + D.eye;
    if (D.happy) mshape(cc, q => { q.moveTo(x0 - 6.5, 2.5); q.quadraticCurveTo(x0, -7, x0 + 6.5, 2.5); }, null, { seed: 1804 + s, lw: 3 });
    else if (D.wink && s < 0) mshape(cc, q => { q.moveTo(x0 - 6.5, 0); q.lineTo(x0 + 6.5, 0); }, null, { seed: 1806, lw: 3 });
    else mshape(cc, q => q.arc(x0, 0, 4.2, 0, 7), PB.ink, { seed: 1807 + s, dx: 0, dy: 0, lw: 1.8 }); } }, { dur: 0.2 });
  c.restore();
  if (D.wedge) { c.save(); c.translate(...D.wedge.tip); c.rotate(D.wedge.rot); cl4Wedge(c, 0, 0, pr, cl4SL, PB.marigold, 1796); c.restore();
    cl4Arm(c, D.SR, D.hR, tc < K.tuck ? [0, -8] : [16, -2], 1810); } }
function cl4Box3(c, tc) { writeOn(c, tc, cl4P3K.w0, cl4T3, cl4TX, cl4TY3, cl4TS, null, { rate: cl4RATE3, seed: 1753, align: 'left' }); cl4Doodles3(c, tc); }

// ---------- the host and his marker (Parts 1-3's rig use: the marker drawn on the page so its nib is exactly where the ink is) ----------
// pen angles per pose: chin (thinking), CL4WRITE / CL4TAP (nib on the ink / on the register key: box 4 sits low, so the marker points
// down-right, nib below the fist, and he stays flat-footed with a little bend; Parts 1-3's boxes were high enough for nib-up on his toes), hang, CL4AIM (the grin point at the
// register's display: hanging from the pinky side of the fist, as Parts 2-3's points), CL4P3AIMC (Part 3's end point at the cloud).
const cl4PEN = { chin: -2.5, CL4WRITE: 0.35, CL4TAP: 0.35, hang: 1.0, crossed: -2.3, pointup: -1.3, CL4AIM: 1.72, CL4P3AIMC: 2.8 };
const cl4Turn = (a, b, p) => a + (((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * p;
const cl4RotAbout = (o, p, a) => { const dx = p[0] - o.x, dy = p[1] - o.y; return [o.x + dx * Math.cos(a) - dy * Math.sin(a), o.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
function cl4Marker(c, S) { const H = CP.H, h = handPos(S.full, 'r'), sh = cl4RotAbout(S.full, shoulderOf(S.full, 'r'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * cl4HR * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * cl4HR * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], L = cl4PEN_L * H, P = s => [cx + u[0] * L * s, cy + u[1] * L * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741); seg(0.78, 1.0, PB.coral, 0.018 * H, 1742); seg(1.0, 1.17, PB.ink, 0.008 * H, 1743); return P(1.17); }
function cl4DrawHost(c, S, tc) { const F = hostFig({ ...S.o, talk: S.talk || 0 }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, S.o.x, S.o.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); cl4Marker(c, S); }
// a fist pose that puts the marker's nib on N (page px) with the pen at angle pa (p3 cl3HostState's CL3WRITE, any target)
function cl4NibPose(name, full, N, pa) { const H = CP.H, pu = [Math.cos(pa), Math.sin(pa)], pl = cl4PEN_L * H * 1.17, cc = [N[0] - pu[0] * pl, N[1] - pu[1] * pl];
  const sh = cl4RotAbout(full, shoulderOf(full, 'r'), full.rot), dd = Math.hypot(cc[0] - sh[0], cc[1] - sh[1]) || 1;
  reachPose(name, full, 'r', [cc[0] - (cc[0] - sh[0]) / dd * cl4HR * H * 0.5, cc[1] - (cc[1] - sh[1]) / dd * cl4HR * H * 0.5], 'fist', 'hang'); }

// ---------- OPEN_OLD: Part 3's last frame (p3/timeline.js: cloud_doodle 144.445-149.515 = Part 3's END on the v2.3 voice; drawn 1 ms before the end, as a turn does) ----------
// Part 3's host there (read from p3's cl3HostState in node, 30 Nov): x 840, hop -0.045H (on his toes), grin, pose CL3AIMC (aim 1585,560,
// reach 0.27), look 0.15, no squash, no talk (his line ended), pen 2.8.
const cl4P3 = { mv: MOVE.hand([1.64, 1240, 440], { hand: 1.2 }), sh: ['cloud_doodle', 144.445, 149.515], t: 149.514 };
function cl4P3State() { const tc = twos(cl4P3.t), L = life(1, tc, 0), o = { x: CP.x, y: CP.y, H: CP.H, f: 1, walk: null, hop: -0.045 * CP.H }, full = { ...o, rot: L.rot, syR: L.sy };
  aimPose('CL4P3AIMC', full, 'r', [1585, 560], 'point', 0.27); const k = { expr: 'grin', pose: 'CL4P3AIMC', pose2: 'CL4P3AIMC', pb: 1 };
  return { tc, o: { ...o, ...k, look: 0.15 }, full: { ...full, ...k }, sq: 1, w: 0, talk: 0, pen: cl4PEN.CL4P3AIMC }; }
OPEN_OLD = c => { const S = cl4P3State(); drawShot(c, cl4P3.mv, cl4P3.sh, cl4P3.t, q => { cl4Base(q); cl4Box2(q, S.tc); cl4Box3(q, S.tc); cl4DrawHost(q, S, S.tc); }); };

// ---------- Part 4: the clock (seconds, all from Kai's voice) ----------
const cl4Clue = T('a4_clue', 'Clue four'), cl4Learn = T('a4_clue', 'Claude learns to code'), cl4Aug = T('a4_clue', 'By August 2025');
const cl4More = T('a4_clue', 'more than fivefold'), cl4Part = T('a4_clue', 'Claude Code is part');
const cl4Four = wd('four.', cl4Clue), cl4CodeW = wd('code.', cl4Learn), cl4Sales = wd('sales', cl4Aug), cl4Five = wd('fivefold,', cl4More);
const cl4CodeW2 = wd('Code', cl4Part), cl4PartW = wd('part', cl4Part), cl4It = wd('it.', cl4Part), cl4RATE = 17;
const cl4KEY = [1427, 705], cl4TAPX = cl4KEY[0] - cl4NIB_D, cl4DISP = [1456, 676];   // the register key he taps (nib point), where he stands, its display
const cl4CK = (() => {
  // Kai's take: "Clue" 203.885 rings to 204.705, "four." 204.705-204.945, a pause to 205.905 (the cut to coder_doodle at 205.585 is in it).
  // He writes and steps back to his mark inside clue_page4, so coder_doodle opens on him standing at his mark.
  const glance = cl4Clue - 0.02, b1 = V1('clue_page4') - 0.025, b0 = b1 - 0.5, w1 = b0 - 0.04, w0 = w1 - cl4T4.length / cl4RATE, st1 = w0 - 0.02, st0 = st1 - 0.2;
  // coder_doodle: the desk + chair + laptop draw on, the programmer pops in on "Claude", types, leans back with his feet up on "code.";
  // the register pops in on "to" and pings in the pause after "code." (206.625-207.365): the block's big beat
  const draw0 = V0('coder_doodle') + 0.02, fill = cl4Learn, type0 = cl4Learn + 0.08, reg = wd('to', cl4Learn)[1] + 0.03, lean = cl4CodeW[1] + 0.06, feet = lean + 0.2;
  const ping = cl4CodeW[2] + 0.28, smile = ping + 0.25;
  // box4_host: the date tag, he walks over to the register, taps its key on "sales", grin-points at the display on "more", $5B on "fivefold", steps back
  const tag = V0('box4_host') + 0.06, g0 = V0('box4_host') + 0.12, g1 = g0 + 0.6, reach = cl4Sales[1] - 0.4, tap = cl4Sales[1] + 0.05;
  const point = cl4More - 0.02, arrow = cl4More + 0.08, five = cl4Five[1], r1 = V1('box4_host') - 0.02, r0 = r1 - 0.5;
  // box4_slice: the cut line on "Claude", the strip slides out, CODE on "Code", the loop on "part", the coder beams, a coin hops onto the slice
  const cut = cl4Part + 0.03, slide = cl4CodeW2[1] - 0.12, code = cl4CodeW2[1], loop = cl4PartW[1], beam = cl4It[2] + 0.1, coin = V1('box4_slice') - 0.9;
  return { glance, st0, st1, w0, w1, b0, b1, turn: b1 + 0.03, draw0, fill, type0, reg, lean, feet, ping, smile, tag, g0, g1, reach, tap, point, arrow, five,
    toUs: smile + 0.15, lookUs: arrow + 0.45, r0, r1, cut, slide, code, loop, beam, coin }; })();

// the nib on the page while he writes box 4 (p3 cl3NibAt): it crosses each letter, up and down; done: it lifts off with a flick
function cl4NibAt(c, tc) { const P = cl4TxtW(c, cl4T4), n = cl4T4.length, k = cl4CK, u = clamp((tc - k.w0) / (k.w1 - k.w0)) * n, i = Math.min(n - 1, Math.floor(u)), fr = u - Math.floor(u);
  if (u >= n) { const q = E((tc - k.w1) / 0.12); return [cl4TX + P[n] + 12 * q, cl4TY4 - 22 - 26 * q]; }
  return [cl4TX + lerp(P[i], P[i + 1], fr), cl4TY4 - 19 - 16 * Math.cos(fr * Math.PI * 2)]; }
// the nib on the register: hovers over the key, taps it (down 0.12 s), lifts
function cl4TapNib(tc) { const K = cl4CK, up = [cl4KEY[0] + 6, cl4KEY[1] - 16];
  if (tc < K.tap) return up; if (tc < K.tap + 0.12) return cl4Lerp2(up, cl4KEY, E((tc - K.tap) / 0.05)); return cl4Lerp2(cl4KEY, up, E((tc - K.tap - 0.12) / 0.15)); }
const cl4XW0 = cl4TX - cl4NIB_D, cl4XW1 = c => cl4TX + cl4TxtW(c, cl4T4)[cl4T4.length] - cl4NIB_D;
function cl4HostX(c, tc) { const a = cl4CK, x1 = cl4XW1(c);
  if (tc < a.st0) return CP.x; if (tc < a.st1) return lerp(CP.x, cl4XW0, E((tc - a.st0) / (a.st1 - a.st0))); if (tc < a.w0) return cl4XW0;
  if (tc < a.w1) return lerp(cl4XW0, x1, (tc - a.w0) / (a.w1 - a.w0)); if (tc < a.b0) return x1;
  if (tc < a.g0) return lerp(x1, CP.x, E((tc - a.b0) / (a.b1 - a.b0)));
  if (tc < a.r0) return lerp(CP.x, cl4TAPX, E((tc - a.g0) / (a.g1 - a.g0)));
  return lerp(cl4TAPX, CP.x, E((tc - a.r0) / (a.r1 - a.r0))); }
const cl4Moving = tc => { const K = cl4CK; return [[K.st0, K.st1], [K.w0, K.w1], [K.b0, K.b1], [K.g0, K.g1], [K.r0, K.r1]].some(([a, b]) => tc > a && tc < b); };
const cl4Squash = (tc, ts) => tc >= ts && tc < ts + 0.1 ? 0.96 : 1;
function cl4HostState(c, tc) { const H = CP.H, K = cl4CK, x = cl4HostX(c, tc), mv = cl4Moving(tc), ph = (x - CP.x) / (180 * H / 400) * Math.PI;
  // box 4 is low: a little bend (shoulders down 0.02H) while he writes it and taps the register; up on his toes for the grin point
  const bend = E((tc - (K.st1 - 0.12)) / 0.15) * (1 - E((tc - K.b0) / 0.2)) + E((tc - (K.reach - 0.1)) / 0.15) * (1 - E((tc - (K.point - 0.04)) / 0.15));
  const tip = E((tc - (K.point - 0.04)) / 0.15) * (1 - E((tc - K.r0) / 0.2));
  const sq = [K.glance, K.ping + 0.06, K.toUs, K.tap, K.point, K.lookUs, K.cut, K.beam].reduce((s, ts) => s * cl4Squash(tc, ts), 1), w = talkW(tc, VOICED), L = life(1, tc, w);
  const o = { x, y: CP.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) - 0.045 * H * tip + 0.02 * H * bend };
  const full = { ...o, rot: (o.rot || 0) + L.rot, syR: L.sy * sq };
  cl4NibPose('CL4WRITE', full, cl4NibAt(c, tc), cl4PEN.CL4WRITE); cl4NibPose('CL4TAP', full, cl4TapNib(tc), cl4PEN.CL4TAP);
  aimPose('CL4AIM', full, 'r', cl4DISP, 'point', 0.27);
  const k = act([[0, 'thinking', 'chin'], [K.st0 - 0.05, 'thinking', 'CL4WRITE'], [K.w1 + 0.04, 'thinking', 'hang'], [K.turn - 0.05, 'smirk', 'hang'],
    [K.ping + 0.06, 'raised', 'hang'], [K.smile, 'grin', 'hang'], [K.reach, 'smirk', 'CL4TAP'], [K.tap + 0.1, 'grin', 'CL4TAP'], [K.point, 'grin', 'CL4AIM'], [K.r0 - 0.05, 'grin', 'hang']], tc);
  if (tc >= K.point && tc < K.point + 0.35) k.pb = snap(tc, K.point, 0.2);              // the point snaps (a little overshoot), not the 0.35 s blend
  const look = tc < K.glance ? 0.15 : tc < K.toUs ? 0.85 : tc < K.g0 ? 0.15 : tc < K.lookUs ? 0.85 : tc < K.cut ? 0.15 : tc < K.beam ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: cl4Turn(cl4PEN[k.pose] ?? 0, cl4PEN[k.pose2] ?? 0, k.pb) }; }

// ---------- box 4's doodles: a programmer at a desk (laptop), who puts his feet up while the laptop codes; a cash register beside him ----------
// box 4 is 652-756 high and its title ends near x 1390, so the doodles fill 1404-1744: register | chair + programmer | desk + laptop.
// Nothing rises within 6 px of the box line (the register's display top is 662, the programmer's head top 662).
const cl4RG = { l: 1404, r: 1508, top: 700, bot: 736, keyY: 705, strip: 717 }, cl4DR = [1408, 737, 96, 11];   // register body; drawer x, y, w, h
const cl4BodyX = y => [1412 - (y - cl4RG.top) * 8 / 36, 1500 + (y - cl4RG.top) * 8 / 36];                    // the body's sloped sides
const cl4CH = [1606, 742], cl4DESK = [1628, 1744, 708];                                                      // chair base, desk x0 x1 top
const cl4LAP = [[1652, 707], [1692, 707], [1696, 677], [1656, 677]];                                         // laptop screen (on the desk)
function cl4CodeLines(tc) { const K = cl4CK; if (tc < K.type0) return 0; const a = Math.min(tc, K.lean) - K.type0, b = Math.max(0, tc - K.lean); return Math.min(7, Math.floor(a / 0.13 + b / 0.2)); }
function cl4Desk(c, tc) { const [x0, x1, y] = cl4DESK;
  mshape(c, q => q.rect(x0, y, x1 - x0, 6), WOOD, { seed: 1820, dx: 1, dy: 1, lw: 2.4 });
  for (const x of [x0 + 8, x1 - 8]) mshape(c, q => { q.moveTo(x, y + 6); q.lineTo(x, 749); }, null, { seed: 1821 + (x > 1700), lw: 3 });
  mshape(c, q => { q.moveTo(1648, 707.5); q.lineTo(1700, 707.5); }, null, { seed: 1823, lw: 3.4 });            // the laptop's base
  mshape(c, q => { q.moveTo(...cl4LAP[0]); for (const p of cl4LAP.slice(1)) q.lineTo(...p); q.closePath(); }, PT.sky, { seed: 1824, dx: 1, dy: 1, lw: 2.4 });
  const n = cl4CodeLines(tc), R = rng(1825);                                                                  // code lines run up the screen
  const L = [...Array(7)].map(() => [R() < 0.4 ? 6 : 0, 10 + R() * 16]);
  for (let i = Math.max(0, n - 4), j = 0; i < n; i++, j++) { const [ind, len] = L[i], yy = 684 + j * 5.5, xx = 1660 + ind - (yy - 684) * 0.13;
    mshape(c, q => { q.moveTo(xx, yy); q.lineTo(xx + len, yy); }, null, { seed: 1826 + i, lw: 2, ink: i % 3 === 1 ? PB.teal : PB.ink }); } }
function cl4Chair(c, lean) { const [x, y] = cl4CH; c.save(); c.translate(x, y - 16); c.rotate(-0.28 * lean); c.translate(-x, -(y - 16));
  mshape(c, q => q.rect(x - 22, y - 18, 42, 5), PB.legs, { seed: 1830, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(x - 20, y - 16); q.lineTo(x - 25, y - 50); }, null, { seed: 1831, lw: 4.2 }); c.restore();
  mshape(c, q => { q.moveTo(x, y - 14); q.lineTo(x, y + 2); q.moveTo(x - 15, y + 3); q.lineTo(x + 15, y + 3); }, null, { seed: 1832, lw: 3 });
  for (const s of [-1, 1]) mshape(c, q => q.arc(x + s * 14, y + 6, 2.6, 0, 7), PB.ink, { seed: 1833 + s, dx: 0, dy: 0, lw: 1.4 }); }
// the programmer (a stick doodle like the cloud's arms): sits typing, then leans back, hands behind his head, feet up on the desk
function cl4CoderState(tc) { const K = cl4CK, p = E(since(tc, K.lean, 0.2)), bob = tc < K.lean ? Math.abs(Math.sin(tc * 22)) * 1.5 : 0;
  const wig = [K.smile, K.beam].reduce((s, t0) => s + (tc >= t0 && tc < t0 + 0.36 ? 3 * Math.sin((tc - t0) / 0.36 * Math.PI * 3) : 0), 0);
  const hip = cl4Lerp2([1606, 722], [1602, 722], p), sh = cl4Lerp2([1606, 692], [1586, 696], p), head = cl4Lerp2([1608, 676], [1578, 682], p);
  const hands = tc < K.lean ? [[1655 + bob, 703 - bob], [1667 - bob, 703]] : [cl4Lerp2([1655, 703], [1564, 676], p), cl4Lerp2([1667, 703], [1572, 670], p)];
  const elbows = tc < K.lean ? [[1626, 706], [1634, 708]] : [cl4Lerp2([1626, 706], [1562, 694], p), cl4Lerp2([1634, 708], [1590, 680], p)];
  const knee = cl4Lerp2([1628, 724], [1622, 712], p), foot = cl4Lerp2([1630, 748], [1644, 703 + wig * 0.3], p);
  return { p, hip, sh, head, hands, elbows, knee, foot, wig, happy: tc >= K.smile }; }
function cl4Coder(c, tc) { const D = cl4CoderState(tc), lim = (a, b, s) => mshape(c, q => { q.moveTo(...a); q.lineTo(...b); }, null, { seed: s, lw: 3.4 });
  cl4Chair(c, D.p);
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
function cl4Register(c, tc) { const K = cl4CK, { l, r, top, bot, strip } = cl4RG;
  const jig = [K.ping, K.tap].reduce((s, t0) => s + (tc >= t0 ? 0.05 * Math.exp(-8 * (tc - t0)) * Math.sin(30 * (tc - t0)) : 0), 0);
  const dOpen = tc < K.ping ? 0 : snapOut(clamp((tc - K.ping) / 0.14)) * 18 - (tc >= K.tap ? 7 * Math.sin(clamp((tc - K.tap) / 0.22) * Math.PI) : 0);
  const sl = tc < K.slide ? 0 : snapOut(clamp((tc - K.slide) / 0.2)), sx = 16 * sl, sy = -3 * Math.sin(clamp((tc - K.slide) / 0.2) * Math.PI);
  c.save(); c.translate((l + r) / 2, bot + 12); c.rotate(jig); c.translate(-(l + r) / 2, -(bot + 12));
  const [dx, dy, dw, dh] = cl4DR; mshape(c, q => q.rect(dx + dOpen, dy, dw, dh), '#D9B98A', { seed: 1860, dx: 1, dy: 1, lw: 2.4 });   // the drawer
  if (dOpen > 4) for (let i = 0; i < 3; i++) mshape(c, q => q.ellipse(dx + dw + dOpen - 14 - i * 11, dy + 1, 5, 2, 0, 0, 7), PB.marigold, { seed: 1861 + i, dx: 0, dy: 0, lw: 1.4 });
  mshape(c, q => q.rect(1452, 688, 8, top - 688), PB.legs, { seed: 1864, dx: 1, dy: 1, lw: 2 });                          // the display's post
  mshape(c, q => q.rect(l, 662, r - l, 27), '#FFFFFF', { seed: 1865, dx: 1, dy: 1, lw: 2.4 });                             // the display
  const cutY = tc >= K.slide ? strip : bot, [a0, a1] = cl4BodyX(cutY);
  mshape(c, q => { q.moveTo(1412, top); q.lineTo(1500, top); q.lineTo(a1, cutY); q.lineTo(a0, cutY); q.closePath(); }, PB.marigold, { seed: 1866, dx: 2, dy: 1, lw: 2.6 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.rect(1420 + i * 29, cl4RG.keyY, 14, 7), '#FFFFFF', { seed: 1867 + i, dx: 0, dy: 0, lw: 1.8 });
  if (tc >= K.slide) { const [b0, b1] = cl4BodyX(bot); c.save(); c.translate(sx, sy);                                     // the CODE slice, out on its own
    mshape(c, q => { q.moveTo(a0, strip); q.lineTo(a1, strip); q.lineTo(b1, bot); q.lineTo(b0, bot); q.closePath(); }, PB.marigold, { seed: 1870, dx: 1, dy: 1, lw: 2.6 });
    writeOn(c, tc, K.code, 'CODE', (l + r) / 2, bot - 3, 16, PB.ink, { rate: 22, seed: 1871 }); c.restore(); }
  else if (tc >= K.cut) { const p = since(tc, K.cut, 0.22), [x0, x1] = cl4BodyX(strip);                                    // the dashed cut line
    for (let i = 0; i < 8; i++) { const u0 = i / 8, u1 = u0 + 0.07; if (p < u1) break; mshape(c, q => { q.moveTo(lerp(x0 - 6, x1 + 6, u0), strip); q.lineTo(lerp(x0 - 6, x1 + 6, u1), strip); }, null, { seed: 1872 + i, lw: 2.4, ink: PB.coral }); } }
  // the display: $1B on the tap, an arrow on "more than", $5B on "fivefold"
  writeOn(c, tc, K.tap + 0.06, '$1B', 1427, 683, 18, null, { rate: 20, seed: 1880 });
  const pa = since(tc, K.arrow, 0.15); if (pa > 0) { strokePart(c, [[1443, 676], [1465, 676]], E(pa), PB.ink, 2.6);
    if (pa >= 1) strokePart(c, [[1458, 671], [1466, 676], [1458, 681]], 1, PB.ink, 2.6); }
  writeOn(c, tc, K.five, '$5B', 1487, 683, 18, PB.teal, { rate: 20, seed: 1881 });
  c.restore();
  // two coins hop out of the drawer on the ping and drop back in; on the last beat one hops onto the CODE slice and stays
  for (let i = 0; i < 2; i++) { const d = tc - K.ping - 0.04 - i * 0.08; if (d < 0 || d > 0.45) continue; const s = d / 0.45, x0 = dx + dw + 4 - i * 14;
    c.save(); c.translate(x0 + 10 * s, dy - 4 - 40 * Math.sin(s * Math.PI)); cl4Coin(c, Math.abs(Math.cos(s * 9)) * 0.55 + 0.15, 0.7, 1882 + i * 2); c.restore(); }
  if (tc >= K.coin) { const s = clamp((tc - K.coin) / 0.4), p0 = [dx + dw + dOpen - 10, dy - 2], p1 = [r + 8, strip - 8];   // onto the slice's end, where it sticks out past the body
    const [x, y] = cl4QB(p0, [lerp(p0[0], p1[0], 0.5), 672], p1, s), b = s >= 1 ? 1 - 0.15 * Math.exp(-9 * (tc - K.coin - 0.4)) * Math.cos(16 * (tc - K.coin - 0.4)) : 1;
    c.save(); c.translate(x, y); cl4Coin(c, (s < 1 ? Math.abs(Math.cos(s * 8)) * 0.55 + 0.15 : 0.7) * (2 - b), 0.7 * b, 1886); c.restore(); }
  if (tc >= K.loop) strokePart(c, circlePts((l + r) / 2 + 16, 727, 72, 19, 1890), E(since(tc, K.loop, 0.32)), PB.coral, 4.5); }
function cl4Box4(c, tc) { const K = cl4CK;
  writeOn(c, tc, K.w0, cl4T4, cl4TX, cl4TY4, cl4TS, null, { rate: cl4RATE, seed: 1754, align: 'left' });   // on twos, like his hand
  if (tc < K.draw0) return;
  const pd = since(tc, K.draw0, K.fill - K.draw0);
  if (pd < 1) { const [x0, x1, y] = cl4DESK; strokePart(c, [[x0, y], [x1, y], [x1, y + 6], [x0, y + 6], [x0, y]], E(pd), PB.ink, 2.6);   // the desk + laptop draw on
    strokePart(c, [...cl4LAP, cl4LAP[0]], E(pd), PB.ink, 2.4); strokePart(c, [[cl4CH[0] - 22, cl4CH[1] - 16], [cl4CH[0] + 20, cl4CH[1] - 16], [cl4CH[0] + 20, cl4CH[1] - 12]], E(pd), PB.ink, 2.6); }
  else cl4Desk(c, tc);
  if (tc >= K.reg) popIn(c, tc, K.reg, 1456, 748, cc => { cc.translate(-1456, -748); cl4Register(cc, tc); });
  if (tc >= K.fill) popIn(c, tc, K.fill, 1606, 748, cc => { cc.translate(-1606, -748); cl4Coder(cc, tc); }, { dur: 0.25 }); }

// ---------- the page for all four views ----------
function cl4cluePage(c, t) { const tc = twos(t); cl4Base(c); cl4Box2(c, tc); cl4Box3(c, tc); cl4Box4(c, tc);
  const S = cl4HostState(c, tc); S.talk = mouthAt(t, VOICED); cl4DrawHost(c, S, tc);
  swipeLabel(c, t, cl4CK.tag, 400, 200, 'AUG 2025', { size: 40, seed: 1895, until: V1('box4_host') }); }
Object.assign(VIEWS, {
  // the full page as Part 3's clue_page3 framed it, panning right with the writing
  clue_page4: { mv: MOVE.pan([1.2, 1090, 520], { d: 60 }), draw: (c, t) => cl4cluePage(c, t) },
  // closer (Part 3's cloud_doodle size: x1.68 at 1245,446 -> page x 674-1816, y 125-767): his head, boxes 1-4 wholly in, box 5 out, the
  // counter's corner over the empty page above box 1; he watches box 4 from his mark (cut at the thighs)
  // (a tighter view would put boxes 2-3's doodles under the counter's corner, or cut a box: owner rule, page elements wholly in or out)
  coder_doodle: { mv: MOVE.hand([1.68, 1245, 446], { hand: 1.2 }), draw: (c, t) => cl4cluePage(c, t) },
  // medium: the whole page (x1.24 at 1100,520 -> page x 326-1874, y 84-956), the date tag top left; he walks over to the register and back
  box4_host: { mv: MOVE.hand([1.24, 1100, 520], { hand: 1.2 }), draw: (c, t) => cl4cluePage(c, t) },
  // closer again (a clear size change from box4_host), a touch right of coder_doodle: he watches the slice from his mark
  box4_slice: { mv: MOVE.hand([1.68, 1252, 446], { hand: 1.2 }), draw: (c, t) => cl4cluePage(c, t) } });

EVENT_BLOCKS.push((add, ev, S) => { const k = cl4CK;
  add(k.glance + 0.02, 'quick-swoosh-accent', -26);                                  // "Clue": he glances at box 4 (chin)
  add(k.st1, S.step, -26);                                                            // steps over onto his toes
  add(k.w0, 'pen-writing', -11); add((k.w0 + k.w1) / 2, S.step, -28);                 // writes 4. THE CODER, shuffling along
  add(k.b0 + 0.12, S.step, -22); add(k.b1, S.step, -22);                              // steps back to his mark (feet land)
  add(k.draw0, S.write, -14); add(k.fill, S.pop, -16);                                // coder_doodle: desk + laptop draw on, the programmer pops in
  add(k.type0, S.typing, -24);                                                        // he types (the laptop keeps typing after he leans back)
  add(k.reg, S.pop, -15);                                                             // the register pops in
  add(k.lean, 'quick-swoosh-accent', -22); add(k.feet, 'drum-impact-subtle', -24);    // leans back, feet up on the desk
  add(k.ping, 'service-bell', -9); add(k.ping + 0.01, 'coin-slide', -16); add(k.ping + 0.05, PROP_SND.coin, -15);   // KA-CHING: the block's big beat (pause after "code.")
  add(k.ping + 0.06, 'quick-swoosh-accent', -26);                                    // the host: eyebrows up at the ping
  add(k.smile, S.badge, -24);                                                         // the coder smiles, feet wiggle (the host grins)
  add(k.smile + 0.15, 'quick-swoosh-accent', -28);                                    // the host looks to us
  add(k.tag, 'sweep-small', -24);                                                     // box4_host: AUG 2025
  ev.push(...stepEvents(k.g0, k.g1, cl4TAPX - CP.x, { gain: -22 }));                  // walks over to the register
  add(k.reach, 'sweep-small', -28); add(k.tap, PROP_SND.tap, -16); add(k.tap + 0.02, 'service-bell', -22); add(k.tap + 0.04, PROP_SND.coin, -22);   // taps its key: ping, the drawer bounces
  add(k.tap + 0.06, S.write, -20);                                                    // $1B writes on the display
  add(k.point, 'quick-swoosh-accent', -20); add(k.arrow, S.write, -20);               // grin point on "more than", the arrow
  add(k.five, S.write, -16); add(k.five + 0.02, S.badge, -20);                        // $5B on "fivefold"
  add(k.lookUs, 'quick-swoosh-accent', -28);                                          // he looks to us
  ev.push(...stepEvents(k.r0, k.r1, cl4TAPX - CP.x, { gain: -22 }));                  // steps back to his mark
  add(k.cut, 'paper-flick', -18); add(k.cut + 0.02, S.write, -24);                    // box4_slice: the dashed cut line
  add(k.slide, S.slide, -18);                                                         // the strip slides out
  add(k.code, S.write, -16);                                                          // CODE writes on
  add(k.loop, S.write, -18);                                                          // the coral loop round it
  add(k.cut + 0.02, 'quick-swoosh-accent', -30);                                     // the host glances at the register
  add(k.beam, S.badge, -24); add(k.beam + 0.01, 'quick-swoosh-accent', -28);         // the programmer beams, feet wiggle; the host looks to us
  add(k.coin + 0.1, 'quick-swoosh-accent', -28); add(k.coin + 0.4, 'coin-ding', -20); // a coin hops onto the CODE slice
});
