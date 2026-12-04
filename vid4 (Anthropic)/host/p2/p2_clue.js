// Part 2 block E: CLUE. The host's clue page, continued from Part 1's p1_clue.js (approved 27 Nov; NOT loaded in Part 2: what this
// block needs from it is copied here with the cl2 prefix). Edit ONLY this file for these views.
//   OPEN_OLD    the page the opening page turn lifts away = Part 1's last frame (p1 clue_host at its end): camera
//               MOVE.pan([1.35, 1085, 500], { d: 60 }) at its end, the host at x 840, H 640, facing us (look 0.15), smirk, right index
//               finger up holding the marker; box 1 = 1. THE RULE + $$$ tag + DATA/CHIPS bars with $ + coral circle; boxes 2-5 empty
//   clue_page2  the same page, static, the host as Part 1 left him. "Clue": he looks to box 2, marker to his chin (thinking, the @act);
//               steps over onto his toes and WRITES "2. THE BRAKE" walking along it (nib on the ink head; BRAKE starts as he says
//               "brake"), steps back to his mark and turns to us, chin in hand. The camera pans along with the writing.
//   brake_bag   closer (his head, his pointing hand and box 2 in frame; box 1 kept clear of the counter's corner). "The investors":
//               a pulled brake-lever doodle draws on in box 2 and a money bag pops in left of it; "come": he smirks and points, the bag
//               hops over the lever along an arc arrow that draws behind it and lands just after "anyway."; he looks to us, eyebrow up;
//               a 2nd bag follows and bumps the first along ("keeps coming"); he smirks. Its last frame (64.23) is the start of Part 3.
// No emotion sounds (he talks through the block). Every time comes from the voice (T / wd); the OPEN_OLD constants are Part 1's.
const CP = { x: 840, y: 930, H: 640 };   // the host's mark. Unprefixed on purpose: chk.js reads CP for views whose drawing calls *cluePage*
const cl2BOX = [0, 1, 2, 3, 4].map(i => [1000, 280 + i * 124, 760, 104]);
const cl2TS = 54, cl2TX = 1060, cl2NIB_D = 195, cl2PEN_L = 0.075, cl2HR = 0.037;   // as Part 1: the host walks cl2NIB_D px left of the nib
const cl2T1 = '1. THE RULE', cl2TY1 = 352, cl2T2 = '2. THE BRAKE', cl2TY2 = 476;     // box 1 (Part 1) / box 2 baselines (box top + 72)
const cl2CIRC = [1612, 320, 112, 60];                                               // Part 1's coral loop round DATA / CHIPS

// prefix widths of a line in its font (measured once in the page; node has no canvas: an estimate there, nothing is drawn in node)
const cl2TW = {};
function cl2TxtW(c, s) { if (cl2TW[s]) return cl2TW[s]; const real = !!(c && c.measureText); if (real) { c.save(); c.font = `${cl2TS}px "Marker Felt"`; }
  const P = [...Array(s.length + 1)].map((_, i) => real ? c.measureText(s.slice(0, i)).width : i * cl2TS * 0.5); if (real) { c.restore(); cl2TW[s] = P; } return P; }

// ---------- the page as Part 1 left it (same seeds and order as p1_clue.js cluePage, everything settled) ----------
function cl2PriceTag(c, x, y) { const hx = x + 26, hy = y + 16;                                  // the $$$ tag at rest on RULE's E
  mshape(c, p => { p.moveTo(x + 2, y); p.quadraticCurveTo(x + 18, y + 12, hx, hy); }, null, { seed: 1730, lw: 2.4 });
  c.save(); c.translate(hx, hy);
  mshape(c, p => { p.moveTo(-20, 16); p.lineTo(-10, 2); p.lineTo(10, 2); p.lineTo(20, 16); p.lineTo(20, 62); p.lineTo(-20, 62); p.closePath(); }, '#FFF6D8', { seed: 1731, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, p => p.arc(0, 9, 3.5, 0, 7), null, { seed: 1732, lw: 2 }); mtext(c, '$$$', 0, 46, 20, PB.coral, { seed: 1733 }); c.restore(); }
function cl2Base(c) { paperB(c, 6); spiral(c); header(c, 1e3, 0, 'THE CLUES', { size: 56, x: 1030, y: 230, seed: 1701 });
  cl2BOX.forEach(([x, y, w, h], i) => clueBox(c, x, y, w, h, i + 1, { num: true }));
  mtext(c, cl2T1, cl2TX, cl2TY1, cl2TS, null, { seed: 1702, align: 'left' });                    // 1. THE RULE
  cl2PriceTag(c, cl2TX + cl2TxtW(c, cl2T1)[cl2T1.length] + 2, cl2TY1 - 34);
  strokePart(c, densify([[1510, 372], [1700, 372]], 10), 1, PB.ink, 4);                          // the bars' base line
  for (const [x, col, s, lab] of [[1530, PB.teal, 1710, 'DATA'], [1620, PB.coral, 1714, 'CHIPS']]) { mshape(c, q => q.rect(x, 300, 60, 70), col, { seed: s, dx: 2, dy: 1 });
    c.save(); c.translate(x + 30, 352); mtext(c, lab, 0, 0, 17, '#FFFFFF', { seed: s + 3 }); c.restore();
    c.save(); c.translate(x + 30, 323); mtext(c, '$', 0, 0, 25, '#FFFFFF', { seed: s + 2 }); c.restore(); }
  strokePart(c, circlePts(...cl2CIRC, 1720), 1, PB.coral, 9); }

// ---------- the host and his marker (Part 1's rig use: the marker drawn on the page so its nib is exactly where the ink is) ----------
const cl2PEN = { chin: -2.5, CL2WRITE: -1.05, hang: 1.0, crossed: -2.3, pointup: -1.3, CL2AIM: 1.72 };   // the marker's angle per pose (CL2AIM: hanging
// from the pinky side of the pointing fist, so the finger reads clean and the marker sits in empty box 3)
const cl2Turn = (a, b, p) => a + (((b - a) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * p;   // the shorter way round between two pen angles
const cl2RotAbout = (o, p, a) => { const dx = p[0] - o.x, dy = p[1] - o.y; return [o.x + dx * Math.cos(a) - dy * Math.sin(a), o.y + dx * Math.sin(a) + dy * Math.cos(a)]; };
function cl2Marker(c, S) { const H = CP.H, h = handPos(S.full, 'r'), sh = cl2RotAbout(S.full, shoulderOf(S.full, 'r'), S.full.rot), d = Math.hypot(h[0] - sh[0], h[1] - sh[1]) || 1;
  const cx = h[0] + (h[0] - sh[0]) / d * cl2HR * H * 0.5, cy = h[1] + (h[1] - sh[1]) / d * cl2HR * H * 0.5, u = [Math.cos(S.pen), Math.sin(S.pen)], L = cl2PEN_L * H, P = s => [cx + u[0] * L * s, cy + u[1] * L * s];
  const seg = (a, b, col, lw, seed) => mshape(c, q => { q.moveTo(...P(a)); q.lineTo(...P(b)); }, null, { seed, lw, ink: col });
  seg(-0.3, 1.0, PB.ink, 0.016 * H, 1741); seg(0.78, 1.0, PB.coral, 0.018 * H, 1742); seg(1.0, 1.17, PB.ink, 0.008 * H, 1743); return P(1.17); }
function cl2DrawHost(c, S, tc) { const F = hostFig({ ...S.o, talk: S.talk || 0 }, tc, 1, S.w); F.T.sy *= S.sq;
  shadowE(c, S.o.x, S.o.y + 5, 150, 18, 0.12); drawFig(c, F, PB, 5); cl2Marker(c, S); }

// ---------- OPEN_OLD: Part 1's last frame (p1/timeline.js: clue_host 162.996-165.666 = Part 1's END on Kai v2.3, 30 Nov; was 134.94-137.295 (John); drawn 1 ms before the end, as a turn does) ----------
const cl2P1 = { mv: MOVE.pan([1.35, 1085, 500], { d: 60 }), sh: ['clue_host', 162.996, 165.666], t: 165.665 };
function cl2P1State() { const tc = twos(cl2P1.t), L = life(1, tc, 0), o = { x: CP.x, y: CP.y, H: CP.H, f: 1, walk: null, hop: 0 }, k = { expr: 'smirk', pose: 'pointup', pose2: 'pointup', pb: 1 };
  return { tc, o: { ...o, ...k, look: 0.15 }, full: { ...o, rot: L.rot, syR: L.sy, ...k }, sq: 1, w: 0, talk: 0, pen: cl2PEN.pointup }; }   // Kai: his line ends ~1.4 s before Part 1's END and his end bob is over by 164.67: mouth shut, settled
OPEN_OLD = c => { const S = cl2P1State(); drawShot(c, cl2P1.mv, cl2P1.sh, cl2P1.t, q => { cl2Base(q); cl2DrawHost(q, S, S.tc); }); };

// ---------- Part 2: the host's clock (seconds, all from John's voice) ----------
const cl2Two = T('a2_clue', 'Clue two'), cl2Any = T('a2_clue', 'The investors come anyway'), cl2Come = T('a2_clue', 'come anyway');
const cl2Brake = wd('brake', cl2Two)[1], cl2Inv = wd('investors', cl2Any)[1], cl2Anyway = wd('anyway', cl2Come);
const cl2Head = wd('head', cl2Brake)[1];   // "the head start": he lifts the marker off his chin, deadpan (Kai natural 27 Nov: a 2 s still hold after his turn)
const cl2HOP = 0.42, cl2SKIP = 0.16;                       // a bag's hop over the lever along the arc, then its little skip down to the floor
const cl2CK = (() => { const look = cl2Two, st0 = look + 0.2, st1 = st0 + 0.23, w0 = st1 + 0.02;
  const rate = Math.min(15, Math.max(11, 7 / (cl2Brake - w0))), w1 = w0 + cl2T2.length / rate;   // the B of BRAKE (letter 7) goes on as he says "brake"
  const b0 = w1 + 0.04, b1 = b0 + 0.6, hop1 = cl2Anyway[2] - 0.18, land1 = hop1 + cl2HOP + cl2SKIP, in2 = land1 + 0.35, hop2 = in2 + 0.12, land2 = hop2 + cl2HOP + cl2SKIP;   // main chat 27 Nov: the bag lands in the pause after "anyway." (its designed hit needs the silence)
  return { look, st0, st1, w0, w1, b0, b1, turn: b1 + 0.03, lev: cl2Any + 0.03, in1: cl2Inv, aim: cl2Come - 0.03, hop1, land1, in2, hop2, land2, cam: land1 + 0.25 }; })();   // he looks to us (eyebrow up) once the first bag lands; the second one follows behind his look
// the nib on the page while he writes box 2: it crosses each letter (the letter appears when it is finished, as writeOn shows it), up and down
function cl2NibAt(c, tc) { const P = cl2TxtW(c, cl2T2), n = cl2T2.length, k = cl2CK, u = clamp((tc - k.w0) / (k.w1 - k.w0)) * n, i = Math.min(n - 1, Math.floor(u)), fr = u - Math.floor(u);
  if (u >= n) { const q = E((tc - k.w1) / 0.12); return [cl2TX + P[n] + 12 * q, cl2TY2 - 22 - 26 * q]; }   // done: the nib lifts off with a flick
  return [cl2TX + lerp(P[i], P[i + 1], fr), cl2TY2 - 19 - 16 * Math.cos(fr * Math.PI * 2)]; }
const cl2XW0 = cl2TX - cl2NIB_D, cl2XW1 = c => cl2TX + cl2TxtW(c, cl2T2)[cl2T2.length] - cl2NIB_D;
function cl2HostX(c, tc) { const a = cl2CK, x1 = cl2XW1(c);
  if (tc < a.st0) return CP.x; if (tc < a.st1) return lerp(CP.x, cl2XW0, E((tc - a.st0) / (a.st1 - a.st0))); if (tc < a.w0) return cl2XW0;
  if (tc < a.w1) return lerp(cl2XW0, x1, (tc - a.w0) / (a.w1 - a.w0)); if (tc < a.b0) return x1; return lerp(x1, CP.x, E((tc - a.b0) / (a.b1 - a.b0))); }
const cl2Moving = tc => (tc > cl2CK.st0 && tc < cl2CK.st1) || (tc > cl2CK.w0 && tc < cl2CK.w1) || (tc > cl2CK.b0 && tc < cl2CK.b1);
const cl2Squash = (tc, ts) => tc >= ts && tc < ts + 0.1 ? 0.96 : 1;                // a 0.1 s squash sells a head snap
const cl2AIMAT = [1684, 480];                                                       // he points at the bags (between their two landing spots)
function cl2HostState(c, tc) { const H = CP.H, k0 = cl2CK, x = cl2HostX(c, tc), mv = cl2Moving(tc), ph = (x - CP.x) / (180 * H / 400) * Math.PI;
  const tip = E((tc - (k0.st1 - 0.12)) / 0.15) * (1 - E((tc - k0.b0) / 0.2));         // up on his toes while he writes (as box 1)
  const sq = cl2Squash(tc, k0.look) * cl2Squash(tc, k0.turn) * cl2Squash(tc, k0.aim) * cl2Squash(tc, k0.cam), w = talkW(tc, VOICED), L = life(1, tc, w);
  const o = { x, y: CP.y, H, f: 1, walk: mv ? ph : null, hop: (mv ? -Math.abs(Math.sin(ph)) * 0.022 * H : 0) - 0.045 * H * tip };
  const full = { ...o, rot: (o.rot || 0) + L.rot, syR: L.sy * sq };                     // what the rig will draw (hostFig adds life's sway and breath)
  // CL2WRITE: the fist placed so the marker's nib lands on the ink head
  const N = cl2NibAt(c, tc), pa = cl2PEN.CL2WRITE, pu = [Math.cos(pa), Math.sin(pa)], pl = cl2PEN_L * H * 1.17, cc = [N[0] - pu[0] * pl, N[1] - pu[1] * pl];
  const sh = cl2RotAbout(full, shoulderOf(full, 'r'), full.rot), dd = Math.hypot(cc[0] - sh[0], cc[1] - sh[1]) || 1;
  reachPose('CL2WRITE', full, 'r', [cc[0] - (cc[0] - sh[0]) / dd * cl2HR * H * 0.5, cc[1] - (cc[1] - sh[1]) / dd * cl2HR * H * 0.5], 'fist', 'hang');
  // CL2AIM: pointing at the bags in box 2 (his arm at shoulder height crosses the line between boxes 2 and 3: the finger points, the marker hangs down)
  aimPose('CL2AIM', full, 'r', cl2AIMAT, 'point', 0.27);
  const k = act([[0, 'smirk', 'pointup'], [k0.look - 0.02, 'thinking', 'chin'], [k0.st0 - 0.05, 'thinking', 'CL2WRITE'], [k0.w1 + 0.04, 'thinking', 'hang'], [k0.turn - 0.05, 'thinking', 'chin'], [Math.max(cl2Head - 0.08, k0.turn + 0.3), 'deadpan', 'pointup'],
    [k0.aim, 'smirk', 'CL2AIM'], [k0.cam, 'raised', 'CL2AIM'], [k0.cam + 0.45, 'smirk', 'CL2AIM']], tc);
  const look = tc < k0.look ? 0.15 : tc < k0.turn ? 0.85 : tc < k0.aim ? 0.15 : tc < k0.cam ? 0.85 : 0.15;
  return { o: { ...o, ...k, look }, full: { ...full, ...k }, sq, w, pen: cl2Turn(cl2PEN[k.pose] ?? 0, cl2PEN[k.pose2] ?? 0, k.pb) }; }

// ---------- box 2's doodles: a pulled brake lever, an arc arrow over it, money bags that come anyway ----------
// box 2 is 104 px tall, so the pieces are sized to fit one hop: lever 41 px (knob top 461), bag 33 px (top 415 at the arc's peak, 11 px under
// the box line; its bottom and the arrow clear the knob by 10 px)
const cl2LV = [1503, 496], cl2LVL = 34, cl2LVA = -0.75;                                 // the lever's pivot, length, angle (pulled back, as BRK.pulled)
const cl2A0 = [1417, 502], cl2AC = [1487, 398], cl2A1 = [1605, 494], cl2A2 = [1655, 502], cl2A3 = [1713, 502], cl2BAG = 0.6;
const cl2Arc = s => [(1 - s) * (1 - s) * cl2A0[0] + 2 * s * (1 - s) * cl2AC[0] + s * s * cl2A1[0], (1 - s) * (1 - s) * cl2A0[1] + 2 * s * (1 - s) * cl2AC[1] + s * s * cl2A1[1]];
const cl2ARC = [...Array(41)].map((_, i) => cl2Arc(i / 40));
function cl2Lever(c, tc, t0) { if (tc < t0) return; const [x, y] = cl2LV, g = E(since(tc, t0 + 0.08, 0.12)), L = cl2LVL * Math.max(0.05, g), tip = [x + Math.sin(cl2LVA) * L, y - Math.cos(cl2LVA) * L];
  popIn(c, tc, t0, x, y + 2, cc => mshape(cc, q => q.rect(-28, -4, 56, 8), PB.legs, { seed: 1761, dx: 2, dy: 1, lw: 2.6 }), { dur: 0.2 });   // the base
  if (g > 0) mshape(c, q => capsule(q, x, y, tip[0], tip[1], 5.5, 4.5), '#C9CED6', { seed: 1762, dx: 1, dy: 1, lw: 2.8 });                // the handle grows, pulled back
  popIn(c, tc, t0 + 0.2, x + Math.sin(cl2LVA) * cl2LVL, y - Math.cos(cl2LVA) * cl2LVL, cc => mshape(cc, q => q.arc(0, 0, 10, 0, 7), PB.coral, { seed: 1763, dx: 1, dy: 1, lw: 2.8 })); }   // the knob
// a bag's place at tc: popped in at A0 (tIn), hops along the arc (tHop), skips down to A2 and lands (squash), shoved on to A3 (tShove)
function cl2BagAt(tc, tIn, tHop, tShove) { if (tc < tIn) return null;
  if (tc < tHop) return { x: cl2A0[0], y: cl2A0[1], rot: 0, sx: 1, sy: 1, q: pop(since(tc, tIn, 0.3)) };
  const d = tc - tHop;
  if (d < cl2HOP) { const s = d / cl2HOP, [x, y] = cl2Arc(s); return { x, y, rot: -0.2 * Math.cos(s * Math.PI), sx: 0.94, sy: 1.08, q: 1 }; }
  if (d < cl2HOP + cl2SKIP) { const u = (d - cl2HOP) / cl2SKIP; return { x: lerp(cl2A1[0], cl2A2[0], u), y: lerp(cl2A1[1], cl2A2[1], u) - Math.sin(u * Math.PI) * 12, rot: 0.2 * (1 - u), sx: 0.96, sy: 1.05, q: 1 }; }
  const dl = d - cl2HOP - cl2SKIP, sy = 1 - 0.2 * Math.exp(-9 * dl) * Math.cos(16 * dl);   // lands: squashes, springs back
  if (tShove == null || tc < tShove) return { x: cl2A2[0], y: cl2A2[1], rot: 0, sx: 2 - sy, sy, q: 1 };
  const ds = tc - tShove; return { x: lerp(cl2A2[0], cl2A3[0], snapOut(clamp(ds / 0.22))), y: cl2A2[1], rot: 0.18 * Math.exp(-7 * ds) * Math.sin(20 * ds), sx: 2 - sy, sy, q: 1 }; }
// a money bag (bottom-centre at 0,0; 55 px tall at s 1): p2.js coinBag has no neck, and at this size it read as a loaf; this one is tied
function cl2MoneyBag(c, s, seed) { c.save(); c.scale(s, s);
  mshape(c, q => { q.moveTo(-8, -40); q.quadraticCurveTo(-24, -51, -11, -55); q.quadraticCurveTo(0, -50, 11, -55); q.quadraticCurveTo(24, -51, 8, -40); q.closePath(); }, '#D9B98A', { seed, dx: 1, dy: 1, lw: 2.6 / s });   // the tuft
  mshape(c, q => { q.moveTo(-24, 0); q.bezierCurveTo(-40, -10, -30, -34, -9, -40); q.lineTo(9, -40); q.bezierCurveTo(30, -34, 40, -10, 24, 0); q.closePath(); }, '#D9B98A', { seed: seed + 1, dx: 2, dy: 1, lw: 2.6 / s });   // the sack
  mshape(c, q => q.rect(-12, -44, 24, 7), PB.coral, { seed: seed + 2, dx: 1, dy: 1, lw: 2.2 / s });                // the tie
  mtext(c, '$', 0, -9, 24, null, { seed: seed + 3 }); c.restore(); }
function cl2DrawBag(c, b, seed) { if (!b || b.q <= 0) return; c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.scale(b.q * b.sx, b.q * b.sy); cl2MoneyBag(c, cl2BAG, seed); c.restore(); }
function cl2Doodles(c, tc) { const k = cl2CK; cl2Lever(c, tc, k.lev);
  if (tc >= k.hop1) { const s = clamp((tc - k.hop1) / cl2HOP); strokePart(c, cl2ARC, s, PB.teal, 5);   // the arrow draws on behind the first bag
    if (s >= 1) { const a = Math.atan2(cl2A1[1] - cl2AC[1], cl2A1[0] - cl2AC[0]);
      for (const sg of [-1, 1]) drawOn(c, tc, k.hop1 + cl2HOP, [cl2A1, [cl2A1[0] - 18 * Math.cos(a + sg * 0.55), cl2A1[1] - 18 * Math.sin(a + sg * 0.55)]], { dur: 0.08, col: PB.teal, lw: 5 }); } }
  cl2DrawBag(c, cl2BagAt(tc, k.in1, k.hop1, k.land2), 1770); cl2DrawBag(c, cl2BagAt(tc, k.in2, k.hop2, null), 1775); }

// ---------- the page for both views ----------
function cl2cluePage(c, t) { const tc = twos(t); cl2Base(c);
  writeOn(c, tc, cl2CK.w0, cl2T2, cl2TX, cl2TY2, cl2TS, null, { rate: cl2T2.length / (cl2CK.w1 - cl2CK.w0), seed: 1752, align: 'left' });   // on twos, like his hand
  cl2Doodles(c, tc);
  const S = cl2HostState(c, tc); S.talk = mouthAt(t, VOICED); cl2DrawHost(c, S, tc); }
Object.assign(VIEWS, {
  // the full page as Part 1's clue_page framed it (z 1.25 there), panning right with the writing
  clue_page2: { mv: MOVE.pan([1.2, 1090, 520], { d: 60 }), draw: (c, t) => cl2cluePage(c, t) },
  // closer (x1.34, full figure -> cut at the thighs): his head (x 712-968), his pointing hand and boxes 1-4 wholly in, box 5 wholly out (with the
  // hand-held push); the coral circle in box 1 stays ~55 px under the counter's corner
  brake_bag: { mv: MOVE.hand([1.64, 1235, 440], { hand: 1.2 }), draw: (c, t) => cl2cluePage(c, t) } });

EVENT_BLOCKS.push((add, ev, S) => { const k = cl2CK;
  add(k.look + 0.01, 'quick-swoosh-accent', -24);                                     // "Clue": he looks to box 2, marker to his chin
  add(k.st1, S.step, -26);                                                             // steps over onto his toes
  add(k.w0, 'pen-writing', -11); add((k.w0 + k.w1) / 2, S.step, -28);                  // writes 2. THE BRAKE, shuffling along
  add(k.b0 + 0.12, S.step, -22); add(k.b1, S.step, -22); add(k.turn, 'quick-swoosh-accent', -22);   // steps back to his mark (feet land), turns to us
  add(Math.max(cl2Head - 0.08, k.turn + 0.3), 'sweep-small', -26);                    // "head start": the marker comes off his chin, up
  add(k.lev, S.write, -14); add(k.lev + 0.2, S.pop, -16);                              // brake_bag: the lever doodle draws on, its knob pops
  add(k.in1, S.pop, -14);                                                              // a money bag pops in
  add(k.aim + 0.05, 'quick-swoosh-accent', -22);                                       // he points (smirk)
  add(k.hop1, 'whoosh-air', -20); add(k.hop1 + 0.03, S.write, -16);                    // the bag hops over the lever, the arrow draws behind it
  add(k.land1, PROP_SND.coinbag, -12);                                                 // lands in the pause after "anyway." (the block's big beat)
  add(k.in2, S.pop, -16); add(k.hop2, 'whoosh-air', -22);                              // a second bag pops in and hops
  add(k.land2, PROP_SND.coinbag, -15); add(k.land2 + 0.02, PROP_SND.coin, -18);        // lands and bumps the first one along
  add(k.cam, 'quick-swoosh-accent', -26);                                              // he looks to us, eyebrow up
});
