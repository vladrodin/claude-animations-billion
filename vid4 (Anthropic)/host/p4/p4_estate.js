// Part 4 block A: ESTATE (turn:tag_18 .. protest_sign), script shot a4_estate ({aim: sympathy}), script v2.3 / Kai's final voice.
// Edit ONLY this file for these views; every top-level name starts with es. FTX's dark exchange floor a year on (2024): Part 2-3's
// exchange (p4.js exchangeView, state 'dark', the door taped BANKRUPT, no chair), the one lit screen (Part 3's pie screen) now showing
// the whole company as a pie with FTX's thin coral slice. Two unnamed estate staff (es1, es2: lanyards) and three unnamed FTX
// customers (esC1-3) behind a rope. No host (@host: off), no background gag (sympathy), one wordless sigh in the gap after "place.".
// The coral FTX slice is a physical thing here: two coral halves packed in two open boxes on the round table; a balance scale stands
// on the table between them, empty and level, until scale_ftx.
//   tag_18      the page turn lands on a hand-held medium of the floor's left half: CLUE 4 · THE CODER writes on the top margin; es1
//               holds her clipboard up (a big $18 BILLION tag clipped to it) and taps the tag twice on "FTX?"; es2 hugs his box; the
//               customers wait behind the rope (one looks over at the tap); the company pie glows on the one lit screen.
//   clipboards  close on es1's clipboard (hand-held): she pulls the pen from the clip, underlines FTX STAKE on "holds", points the pen at
//               the coral half poking out of box A on "stake", then clips it back.
//   eight       close on the lit screen: the company pie; FTX's thin coral wedge slides out on "eight" (a small jolt), ~8% writes on
//               beside it; on "cash" a coin pops up next to the wedge.
//   crowd_rope  the wide (level, rising): the customers lean in on "pay customers back"; es1 drops her clipboard into box A; es2 lifts
//               box B; 2024 on "2024"; es1 lifts box A; a customer's face falls.
//   two_boxes   medium, panning right: es1 hitches box A up and walks right; es2 turns and follows, out of frame at the cut.
//   cash_stack  insert on the left of the table: a sleeve pushes a cash cart in (it stops with a jolt, the stacks wobble); the
//               ~$1.3 BILLION card pops onto the stacks on "two and a half times"; on "paid" the hand slaps one more bundle on top.
//   scale_ftx   close on the scale on the table: a $ bag drops into the left pan on "Five hundred million in" ($500M IN → writes on
//               the table top), three bundles drop into the right pan on "One point three billion" ($1.3B OUT writes on) and the beam
//               comes level and trembles; in the pause after "out." a strapped block lands and the right pan SLAMS onto the table (the
//               block's designed hit), the bag jumps.
//   protest_sign medium on the customers (hand-held): on "argue" C2 grabs the sign leaning on the rope post and hoists it, flipping it
//               round: OUR MONEY; she pumps it on "money", C3 nods, C1 points at the cash cart on "theirs", C3 folds his arms, C1 sighs
//               in the gap after "place.".

// ---------- the voice: every time below comes from these words ----------
const esV0 = V0('tag_18'), esRem = wd('Remember', esV0 - 0.3)[1], esFtx = wd('FTX?', esRem), esIts = wd('Its', esFtx[2])[1], esEst = wd('estate', esIts);
const esHolds = wd('holds', esEst[2])[1], esStk = wd('stake,', esHolds), esEight = wd('eight', esStk[2]), esPct = wd('percent,', esEight[2]);
const esNeeds = wd('needs', esPct[2])[1], esCash = wd('cash', esNeeds)[1], esPay = wd('pay', esCash)[1], esCust = wd('customers', esPay)[1], esBack = wd('back.', esCust);
const esIn = wd('In', esBack[2])[1], esY24 = wd('2024,', esIn)[1], esSells = wd('sells', esY24)[1], esHalfW = wd('half', esSells)[1], esTimes = wd('times', esHalfW);
const esFtxP = wd('FTX', esTimes[2])[1], esPaid = wd('paid.', esFtxP);
const esFive = T('a4_estate', 'Five hundred million in'), esIn2 = wd('in.', esFive), esOne = wd('One', esIn2[2])[1], esThree = wd('three', esOne)[1], esBil = wd('billion', esThree), esOut = wd('out.', esBil[2]);
const esSome = wd('Some', esOut[2])[1], esArgue = wd('argue', esSome)[1], esMoney = wd('money', esArgue)[1], esTheirs = wd('theirs', esMoney)[1], esFirst = wd('first', esTheirs)[1], esPlace = wd('place.', esFirst);
const esLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                          // a sound levelled by its measured loudness (p3_launch laLv)

// ---------- the people (unnamed, generic; never likenesses) ----------
Object.assign(CAST, {
  es1: { skin: '#B87452', hair: '#2B1E1A', top: '#46607A', legs: '#3E3A52' }, es2: { skin: '#F0C6A8', hair: '#8A6A4A', top: '#5E6B52', legs: '#4A4A57' },
  esC1: { skin: '#E0A27E', hair: '#3B2A22', top: '#7FA7C9', legs: '#3E3A52' }, esC2: { skin: '#8D5A3B', hair: '#1E1717', top: '#B5C99A', legs: '#4A4A57' },
  esC3: { skin: '#F2CDB0', hair: '#A0522D', top: '#C9A27A', legs: '#3E3A52' } });
Object.assign(CASTDEF, { es1: { outfit: 'sweater', hair: 'bun', build: 'petite' }, es2: { outfit: 'sweater', hair: 'short', glasses: true },
  esC1: { outfit: 'hoodie', hair: 'short' }, esC2: { outfit: 'tee', hair: 'long', build: 'petite' }, esC3: { outfit: 'sweater', hair: 'curly', beard: true } });
Object.assign(SEED, { es1: 5101, es2: 5102, esC1: 5111, esC2: 5112, esC3: 5113 });
// marks: the customers stand behind the rope on the left; es1 at the round table's left end, es2 right of its right end (both in front)
const ES_M = { es1: [680, 905, 410], es2: [1340, 905, 430], esC1: [170, 828, 272], esC2: [300, 830, 270], esC3: [442, 828, 262] };
const ES_EX = { state: 'dark', taped: true, sign: 'BANKRUPT' };              // Part 2-3's dark floor (the chair is gone a year on)

// ---------- helpers (p3_launch's, copied with this block's prefix) ----------
function esPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
const esArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function esPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const L = life(SEED[k], tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => esArmP(q, S)), armStart: 0, feats: [] }, pal, SEED[k]); return; }
  shadowE(c, p.x, p.y + 4, 70, 10, 0.1); drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !esArmP(q, S)) } : F, pal, SEED[k]); }
// a lanyard: a teal strap from the collar to a white ID card on the chest (drawn over the body, under the arms)
function esLanyard(c, k, p, sd) { if (!castOn(k)) return; const H = p.H, f = p.f || 1, x = p.x, y = p.y + (p.hop || 0), ny = y - 0.585 * H, bx = x + f * 0.015 * H, by = y - 0.45 * H;
  mshape(c, q => { q.moveTo(x - 0.05 * H, ny); q.lineTo(bx, by - 0.035 * H); q.lineTo(x + 0.05 * H, ny); }, null, { seed: sd, lw: 3.2, ink: PB.teal });
  mshape(c, q => q.rect(bx - 0.032 * H, by - 0.035 * H, 0.064 * H, 0.08 * H), '#FFFFFF', { seed: sd + 1, dx: 1, dy: 1, lw: 2 });
  mshape(c, q => q.rect(bx - 0.032 * H, by - 0.035 * H, 0.064 * H, 0.022 * H), PB.teal, { seed: sd + 2, dx: 0, dy: 0, lw: 1.6 }); }

// ---------- props: the clipboard, the boxes with the coral halves, the scale, the cash ----------
const ES_BW = 132, ES_BH = 152;
// es1's clipboard, centre (cx, cy): the big $18 BILLION tag clipped under the clip, FTX STAKE on the sheet; o.ul 0..1 its underline,
// o.tagS the tag's kick on a tap, o.pen (true: the pen lies in the clip), o.rot
function esBoard(c, cx, cy, o = {}) { const w = ES_BW, h = ES_BH; c.save(); c.translate(cx, cy); if (o.rot) c.rotate(o.rot);
  mshape(c, q => rrect(q, -w / 2, -h / 2, w, h, 10), PT.woodDk, { seed: 5200, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => q.rect(-w / 2 + 10, -h / 2 + 14, w - 20, h - 24), '#FFFFFF', { seed: 5201, dx: 2, dy: 1, lw: 2.2 });
  mtext(c, 'FTX STAKE', 0, 14, 22, null, { seed: 5202 });
  if (o.ul > 0) strokePart(c, [[-54, 23], [-18, 25], [18, 23], [54, 24]], o.ul, PB.coral, 4.5);
  hair(c, q => { for (const [yy, ww] of [[42, 88], [56, 74], [68, 84]]) { q.moveTo(-ww / 2, yy); q.lineTo(ww / 2, yy); } }, 5203, { ink: '#B9AE99', lw: 2.4 });
  const s = o.tagS || 1; c.save(); c.translate(0, -h / 2 + 28); c.rotate(-0.04); c.scale(s, s);
  mshape(c, q => rrect(q, -98, -24, 196, 50, 10), '#FFF6D8', { seed: 5204, dx: 2, dy: 1, lw: 3 }); mtext(c, '$18 BILLION', 0, 12, 30, PB.coral, { seed: 5205 }); c.restore();
  mshape(c, q => rrect(q, -28, -h / 2 - 8, 56, 22, 5), '#A7ABB3', { seed: 5206, dx: 1, dy: 1, lw: 2.4 });
  if (o.pen) esPen(c, 22, -h / 2 + 2, -1.45);
  c.restore(); }
// a pen (coral body, ink tip): tip at (x, y), body running back along ang
function esPen(c, x, y, ang = -2.2) { const ux = Math.cos(ang), uy = Math.sin(ang);
  mshape(c, q => capsule(q, x + ux * 10, y + uy * 10, x + ux * 62, y + uy * 62, 6, 6), PB.coral, { seed: 5210, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(x, y); q.lineTo(x + ux * 12 - uy * 5, y + uy * 12 + ux * 5); q.lineTo(x + ux * 12 + uy * 5, y + uy * 12 - ux * 5); q.closePath(); }, PB.ink, { seed: 5211, dx: 0, dy: 0, lw: 1.6 }); }
// one coral half of FTX's slice: a wedge lying on its side, tip left, crust right; (x, y) = bottom centre
function esHalf(c, x, y, sd, rot = 0, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => { q.moveTo(-34, 0); q.lineTo(26, -30); q.lineTo(34, -30); q.lineTo(34, 0); q.closePath(); }, PB.coral, { seed: sd, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => { q.moveTo(26, -30); q.lineTo(34, -30); q.lineTo(34, 0); q.lineTo(26, 0); q.closePath(); }, PB.marigold, { seed: sd + 1, dx: 1, dy: 1, lw: 2 });
  c.restore(); }
// an open cardboard box, (x, y) = bottom centre; inner(c) draws what pokes out of it (between its back rim and its front)
const ES_BX = { w: 104, h: 66 };
function esBox(c, x, y, sd, inner) { const { w, h } = ES_BX;
  mshape(c, q => { q.moveTo(x - w / 2, y - h); q.lineTo(x - w / 2 + 10, y - h - 12); q.lineTo(x + w / 2 - 10, y - h - 12); q.lineTo(x + w / 2, y - h); q.closePath(); }, hexMix(PT.box, PB.ink, 0.35), { seed: sd, dx: 1, dy: 1, lw: 2.4 });
  if (inner) inner(c);
  mshape(c, q => q.rect(x - w / 2, y - h, w, h), PT.box, { seed: sd + 1, dx: 2, dy: 1, lw: 2.8 });
  mshape(c, q => { q.moveTo(x - w / 2 + 6, y - h + 18); q.lineTo(x + w / 2 - 6, y - h + 18); }, null, { seed: sd + 2, lw: 2, ink: hexMix(PT.box, PB.ink, 0.5) }); }
// the coral half (and anything else) inside a box held/standing at (x, y)
const esBoxA = (c, x, y, withBoard) => esBox(c, x, y, 5220, cc => { if (withBoard) esBoard(cc, x - 18, y - ES_BX.h + 62, { rot: -0.25 }); esHalf(cc, x + 16, y - ES_BX.h + 18, 5230, -0.5, 0.9); });
const esBoxB = (c, x, y) => esBox(c, x, y, 5225, cc => esHalf(cc, x - 6, y - ES_BX.h + 18, 5232, -0.55, 0.9));
// the balance scale on the round table: base on the table's back half, pivot above it; ang > 0 = left pan down
const ESC = { x: 970, base: 748, piv: 640, L: 100, str: 50, rx: 48 };
const esEnd = (ang, side) => [ESC.x + side * ESC.L * Math.cos(ang), ESC.piv - side * ESC.L * Math.sin(ang)];
const esPan = (ang, side) => { const e = esEnd(ang, side); return [e[0], e[1] + ESC.str]; };   // the pan's rim centre (things sit on it)
function esScaleDraw(c, ang, loadL, loadR) { const steel = '#B8BCC4', brass = '#D9B45A';
  mshape(c, q => q.ellipse(ESC.x, ESC.base, 46, 9, 0, 0, 7), steel, { seed: 5240, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => q.rect(ESC.x - 7, ESC.piv, 14, ESC.base - ESC.piv - 4), steel, { seed: 5241, dx: 1, dy: 1, lw: 2.4 });
  for (const side of [-1, 1]) { const e = esEnd(ang, side), p = esPan(ang, side);
    mshape(c, q => { q.moveTo(e[0], e[1]); q.lineTo(p[0] - ESC.rx + 6, p[1]); q.moveTo(e[0], e[1]); q.lineTo(p[0] + ESC.rx - 6, p[1]); }, null, { seed: 5242 + side, lw: 1.8 });
    mshape(c, q => { q.moveTo(p[0] - ESC.rx, p[1]); q.quadraticCurveTo(p[0], p[1] + 38, p[0] + ESC.rx, p[1]); q.closePath(); }, brass, { seed: 5245 + side, dx: 1, dy: 1, lw: 2.4 });
    (side < 0 ? loadL : loadR)?.(c, p[0], p[1]); }
  const a = esEnd(ang, -1), b = esEnd(ang, 1); mshape(c, q => capsule(q, a[0], a[1], b[0], b[1], 6, 6), brass, { seed: 5248, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => q.arc(ESC.x, ESC.piv, 10, 0, 7), steel, { seed: 5249, dx: 1, dy: 1, lw: 2.4 }); }
// a bundle of notes seen from the side (w x 16), (x, y) = bottom centre
function esBundle(c, x, y, sd, w = 74) { mshape(c, q => q.rect(x - w / 2, y - 16, w, 16), '#BFE6CF', { seed: sd, dx: 2, dy: 1, lw: 2.2 }); mshape(c, q => q.rect(x - 8, y - 17, 16, 18), PB.marigold, { seed: sd + 1, dx: 0, dy: 0, lw: 1.8 }); }
function esBlock(c, x, y, sd) { for (let i = 0; i < 3; i++) esBundle(c, x, y - i * 15, sd + i * 2, 84); mshape(c, q => q.rect(x - 44, y - 30, 88, 8), PB.coral, { seed: sd + 9, dx: 1, dy: 0, lw: 1.8 }); }

// ---------- the lit screen: the whole company as a pie, FTX's thin coral slice (Part 3's pie screen, x 650-870, y 200-360) ----------
const ESP = { x: 650, y: 200, w: 220, h: 160, cx: 715, cy: 284, r: 56 }, ESW0 = -0.42, ESW1 = ESW0 + Math.PI * 2 * 0.08, ESWM = (ESW0 + ESW1) / 2;
const esK8 = { out: esEight[1] - 0.04, write: esEight[1] + 0.1, coin: esCash + 0.02 };
const esGlow = t => 0.5 + 0.5 * Math.exp(-((t * 0.9) % 1.1) * 4);           // a slow heartbeat
function esScreen(c, t) { const { x, y, w, h, cx, cy, r } = ESP, g = esGlow(t);
  c.save(); for (let k = 5; k >= 1; k--) { c.globalAlpha = (0.22 + 0.12 * g) * 0.2; c.fillStyle = k > 2 ? '#FFF6D8' : '#FFD9A8'; c.beginPath(); rrect(c, x - k * 9, y - k * 9, w + k * 18, h + k * 18, 14 + k * 6); c.fill(); } c.restore();
  mshape(c, p => p.rect(x, y, w, h), PT.slate, { seed: 5260 });
  c.save(); c.fillStyle = '#FFFFFF'; c.fillRect(x + 8, y + 8, w - 16, h - 16); c.restore();
  mshape(c, p => { p.moveTo(cx, cy); p.arc(cx, cy, r, ESW1, ESW0 + Math.PI * 2); p.closePath(); }, PB.marigold, { seed: 5261, dx: 2, dy: 1, lw: 3 });
  const o = 14 * snap(t, esK8.out, 0.2), mx = Math.cos(ESWM) * o, my = Math.sin(ESWM) * o;
  mshape(c, p => { p.moveTo(cx + mx, cy + my); p.arc(cx + mx, cy + my, r, ESW0, ESW1); p.closePath(); }, PB.coral, { seed: 5262, dx: 1, dy: 1, lw: 3 });
  mtext(c, 'FTX', x + 170, y + 62, 26, PB.coral, { seed: 5263 });
  approxWrite(c, t, esK8.write, '8%', x + 170, y + 104, 32, PB.coral, { rate: 14, seed: 5264, tildeCol: PB.coral });
  popIn(c, t, esK8.coin, cx + 70, cy - 52, q => { mshape(q, p => p.arc(0, 0, 15, 0, 7), PB.marigold, { seed: 5265, dx: 1, dy: 1, lw: 2.4 }); mtext(q, '$', 0, 8, 22, null, { seed: 5266 }); }); }

// ---------- es1: clipboard (tag_18, clipboards), then the boxes (crowd_rope), then she walks off (two_boxes) ----------
const esK = { tap0: esFtx[1] - 0.02, tap1: esFtx[1] + 0.06, tap2: esFtx[1] + 0.3, tapE: esFtx[2] + 0.1,
  pen0: V0('clipboards') + 0.1, penG: V0('clipboards') + 0.3, ul0: esHolds - 0.02, ul1: esHolds + 0.36, pt: esStk[1] - 0.06, back: esStk[2] + 0.12, clip: esStk[2] + 0.3,
  drop0: esBack[2] + 0.05, drop1: esBack[2] + 0.38, liftB: esIn + 0.1, liftA: esY24 + 0.18, sad: esY24 + 0.36,
  hitch: V0('two_boxes') + 0.06, walk1: V0('two_boxes') + 0.25, turn2: V0('two_boxes') + 0.4, walk2: V0('two_boxes') + 0.9, SPD: 340 };
const ES_A = [765, 760];                                                       // box A on the table's left end (bottom centre); es2 hugs box B from the start
const esX1 = tc => tc < esK.walk1 ? ES_M.es1[0] : ES_M.es1[0] + esK.SPD * (tc - esK.walk1);
const esX2 = tc => tc < esK.walk2 ? ES_M.es2[0] : ES_M.es2[0] + esK.SPD * (tc - esK.walk2);
const esWalk = (tc, k, x0, t0) => tc < t0 ? {} : (w => ({ hop: w.bob, rot: w.rot, walk: w.ph }))(walkAt(tc, { x0, x1: x0 + esK.SPD * 20, t0, t1: t0 + 20, H: ES_M[k][2], stride: ES_M[k][2] * 0.42 }));
// es1's board: held at her chest; slides into box A after "back."
const esBoardHeld = () => [ES_M.es1[0] + 0.04 * ES_M.es1[2], ES_M.es1[1] - 0.36 * ES_M.es1[2]];
const esBoardIn = [ES_A[0] - 18, ES_A[1] - ES_BX.h + 62];
function esBoardAt(tc) { if (tc < esK.drop0) return [...esBoardHeld(), 0]; if (tc >= esK.drop1) return null; const q = handOver(tc, esK.drop0, esK.drop1 - esK.drop0, esBoardHeld(), esBoardIn, 40); return [q[0], q[1], -0.25 * E(clamp((tc - esK.drop0) / (esK.drop1 - esK.drop0)))]; }
// box A: on the table until she lifts it on "2024", then carried at her chest (bottom centre)
const esBoxAAt = (tc, x) => { const car = [x + 0.12 * ES_M.es1[2], ES_M.es1[1] - 0.3 * ES_M.es1[2]]; if (tc < esK.liftA) return ES_A; const u = E(clamp((tc - esK.liftA) / 0.3)); return [lerp(ES_A[0], car[0], u), lerp(ES_A[1], car[1], u) - Math.sin(u * Math.PI) * 14]; };
function es1O(t) { const tc = twos(t), x = esX1(tc), [M0, M1, H] = ES_M.es1, b = { x, y: M1, H, f: 1, look: 0.55, build: 'petite' }, [bx, by] = esBoardHeld();
  const hold = { l: [bx - ES_BW / 2 + 2, by + 8], r: [bx + ES_BW / 2 - 2, by + 8] }, tag = [bx + 44, by - ES_BH / 2 + 30], clip = [bx + 22, by - ES_BH / 2 - 2], PO = [16, 38];   // PO: the fist sits this far below-right of the pen's tip
  let L = hold.l, R = hold.r, rs = 'fist', ls = 'fist', look = 0.55, expr = 'thinking';
  if (tc >= esK.tap0 && tc < esK.tapE + 0.2) { const dip = 9 * (Math.max(0, Math.sin(clamp((tc - esK.tap1) / 0.16) * Math.PI)) + Math.max(0, Math.sin(clamp((tc - esK.tap2) / 0.16) * Math.PI)));
    R = esPath(tc, [[0, hold.r], [esK.tap0, [tag[0], tag[1] + dip], 0.1], [esK.tapE, hold.r, 0.2]]); if (tc < esK.tapE) R = [tag[0], tag[1] + dip]; rs = 'point'; look = 0.75; expr = 'deadpan'; }
  else if (tc >= esK.pen0 && tc < esK.clip + 0.3) { const tip = (px, py) => [px + PO[0], py + PO[1]], ul = tip(bx - 54 + 108 * E(clamp((tc - esK.ul0) / (esK.ul1 - esK.ul0))), by + 24);
    R = esPath(tc, [[0, hold.r], [esK.pen0, clip, 0.16], [esK.penG, tip(bx - 54, by + 24), 0.2], [esK.ul0, ul, 0.01], [esK.ul1 + 0.05, tip(bx + 54, by + 24), 0.01], [esK.pt, tip(ES_A[0] + 16, ES_A[1] - ES_BX.h + 4), 0.2], [esK.back, clip, 0.18], [esK.clip, hold.r, 0.2]]);
    if (tc >= esK.ul0 && tc < esK.ul1 + 0.05) R = ul; rs = 'fist'; look = tc >= esK.pt && tc < esK.back ? 0.85 : 0.75; }
  if (tc >= esK.drop0) { const B = esBoardAt(tc); if (B) { L = [B[0] - ES_BW / 2 + 2, B[1] + 8]; R = [B[0] + ES_BW / 2 - 2, B[1] + 8]; } else { const A = esBoxAAt(tc, x), top = A[1] - ES_BX.h;
      if (tc < esK.liftA - 0.22) { L = [x - 0.08 * H, M1 - 0.38 * H]; R = [x + 0.12 * H, M1 - 0.4 * H]; ls = 'fist'; rs = 'fist'; }
      else { L = [A[0] - ES_BX.w / 2 + 6, top + 26]; R = [A[0] + ES_BX.w / 2 - 6, top + 26]; } } look = 0.75; }
  const o = { ...b, ...esWalk(tc, 'es1', M0, esK.walk1) }; reachPose('esR1', o, 'r', R, rs, 'hang'); reachPose('es1P', o, 'l', L, ls, 'esR1');
  return { ...o, pose: 'es1P', look, expr }; }
const es1R = [['nod', esK.hitch, { vox: false }]];
function es1Draw(c, t) { const tc = twos(t), p = perform(es1O(t), es1R, tc), B = esBoardAt(tc), x = p.x;
  const penIn = tc < esK.penG || tc >= esK.back + 0.18;
  if (tc < esK.liftA) esBoxA(c, ES_A[0], ES_A[1], tc >= esK.drop1);           // on the table (her board drops in on "back.")
  esPaint(c, 'es1', p, tc, 'all', ['l', 'r']); esLanyard(c, 'es1', p, 5270);
  if (B) esBoard(c, B[0], B[1], { rot: B[2], tagS: kick(tc - esK.tap1) * kick(tc - esK.tap2), ul: since(tc, esK.ul0, esK.ul1 - esK.ul0), pen: penIn });
  if (tc >= esK.liftA) { const A = esBoxAAt(tc, x); esBoxA(c, A[0], A[1], true); }
  if (!penIn) { const h = handOf('es1', p, 'r'); esPen(c, h[0] - 16, h[1] - 38, 1.17); }
  esPaint(c, 'es1', p, tc, 'arms', ['l', 'r']); }
// es2: hugs box B (the second coral half) at his chest; lifts it on "In"; in two_boxes turns and follows her out
function es2O(t) { const tc = twos(t), x = esX2(tc), [M0, M1, H] = ES_M.es2, f = tc < esK.turn2 ? -1 : 1, B = es2BoxAt(tc, x, f), top = B[1] - ES_BX.h;
  const o = { x, y: M1, H, f, look: tc < esFtx[2] ? 0.5 : tc < esK.liftB ? -0.6 : 0.55, ...esWalk(tc, 'es2', M0, esK.walk2), ...(tc >= esK.turn2 ? turnAt(tc, esK.turn2, -1, 1, 0.55) : {}) };
  const L = [B[0] - f * (ES_BX.w / 2 - 6), top + 26], R = [B[0] + f * (ES_BX.w / 2 - 6), top + 26];
  reachPose('esR2', o, 'r', R, 'fist', 'hang'); reachPose('es2P', o, 'l', L, 'fist', 'esR2'); return { ...o, pose: 'es2P', expr: 'deadpan' }; }
const es2BoxAt = (tc, x, f) => [x + f * 0.13 * ES_M.es2[2], ES_M.es2[1] - 0.3 * ES_M.es2[2] - 16 * Math.sin(clamp((tc - esK.liftB) / 0.3) * Math.PI)];   // hugged; hitched up on "In"
const es2R = [['nod', esFtx[2] + 0.5, { vox: false }], ['nod', esK.liftB + 0.3, { vox: false }]];
function es2Draw(c, t) { const tc = twos(t), p = perform(es2O(t), es2R, tc), f = p.f, B = es2BoxAt(tc, p.x, f);
  esPaint(c, 'es2', p, tc, 'all', ['l', 'r']); esLanyard(c, 'es2', p, 5275); esBoxB(c, B[0], B[1]);
  esPaint(c, 'es2', p, tc, 'arms', ['l', 'r']); }

// ---------- the customers behind the rope (and C2's sign leaning on the middle post until "argue") ----------
const esCK = { look: esFtx[1] + 0.25, lean: esPay + 0.04, nod: esBack[1], worry: esY24 + 0.5,
  grab: esArgue - 0.16, up: esArgue + 0.2, pump: esMoney - 0.02, nod1: esMoney + 0.3, point: esTheirs - 0.04, cross: esFirst - 0.02, sigh: esPlace[2] + 0.04 };
const ES_POST = [[130, 905], [310, 905], [490, 905]];
function esRope(c) { for (const [x, y] of ES_POST) { mshape(c, q => q.rect(x - 7, y - 120, 14, 120), '#B8BCC4', { seed: 5280 + x, dx: 1, dy: 1, lw: 2.4 }); mshape(c, q => q.ellipse(x, y - 1, 26, 7, 0, 0, 7), '#8E949E', { seed: 5281 + x, dx: 1, dy: 0, lw: 2.2 }); mshape(c, q => q.arc(x, y - 124, 9, 0, 7), '#B8BCC4', { seed: 5282 + x, dx: 1, dy: 1, lw: 2.2 }); }
  for (let i = 0; i < 2; i++) { const [a, b] = [ES_POST[i], ES_POST[i + 1]]; mshape(c, q => { q.moveTo(a[0] + 6, a[1] - 112); q.quadraticCurveTo((a[0] + b[0]) / 2, a[1] - 72, b[0] - 6, b[1] - 112); }, null, { seed: 5290 + i, lw: 9, ink: '#9B2D3A' }); } }
// the sign: OUR MONEY on a board on a stick; leaning on the middle post (back showing) until she hoists it and turns it round
const ES_SW = 200, ES_SH = 104;
function esSignAt(tc, p) { if (tc < esCK.grab + 0.12) return { x: ES_POST[1][0] - 26, y: 905, rot: -0.2, face: -1 };   // (x, y) = the stick's foot
  const hl = handOf('esC2', p, 'l'), hx = hl[0], hy = hl[1];
  const u = clamp((tc - esCK.grab - 0.12) / 0.3); return { x: hx, y: hy + 14, rot: 0, face: Math.cos(Math.PI * (1 - u)) }; }
function esSign(c, s) { c.save(); c.translate(s.x, s.y); c.rotate(s.rot);
  mshape(c, q => q.rect(-5, -122, 10, 122), PT.woodDk, { seed: 5300, dx: 1, dy: 1, lw: 2.2 });
  c.save(); c.translate(0, -122 - ES_SH / 2); c.scale(Math.max(0.04, Math.abs(s.face)), 1);
  mshape(c, q => q.rect(-ES_SW / 2, -ES_SH / 2, ES_SW, ES_SH), s.face > 0 ? '#FFFFFF' : PT.box, { seed: 5301, dx: 2, dy: 1, lw: 3 });
  if (s.face > 0) { mtext(c, 'OUR', 0, -6, 38, PB.coral, { seed: 5302 }); mtext(c, 'MONEY', 0, 36, 38, PB.coral, { seed: 5303 }); } c.restore(); c.restore(); }
POSE.esUp = { l: [0.0, -0.46, 'fist'], r: [0.03, 0.28, 'fist'] };            // both fists up on the stick, over her head
reachPose('esC2g', { x: ES_M.esC2[0], y: ES_M.esC2[1], H: ES_M.esC2[2], f: 1, build: 'petite' }, 'l', [ES_POST[1][0] - 46, 905 - 132], 'fist', 'hang');   // the grab (fixed: she stands still)
function esC2O(t) { const tc = twos(t), [x, y, H] = ES_M.esC2, b = { x, y, H, f: 1, look: 0.5, build: 'petite' };
  if (tc < esCK.grab) return { ...b, expr: 'worried', ...(tc >= esCK.worry ? { look: 0.85 } : {}) };
  if (tc < esCK.grab + 0.14) return { ...b, pose: 'hang', pose2: 'esC2g', pb: E(clamp((tc - esCK.grab) / 0.12)), look: 0.7, expr: 'deadpan' };
  const pump = tc >= esCK.pump ? -0.03 * Math.sin(clamp((tc - esCK.pump) / 0.4) * Math.PI) * H : 0, u = E(clamp((tc - esCK.grab - 0.14) / 0.28));
  return { ...b, pose: 'esC2g', pose2: 'esUp', pb: u, hop: pump, look: 0.3, expr: 'deadpan' }; }
const esC1O = t => { const tc = twos(t), [x, y, H] = ES_M.esC1; return { x, y, H, f: 1, look: tc < esCK.look ? 0.3 : 0.8, expr: 'worried', ...(tc >= esCK.cross ? act([[0, 'worried', 'hang'], [esCK.cross, 'deadpan', 'crossed']], tc) : {}) }; };
const esC1R = [['nod', esCK.nod, { vox: false }], ['nod', esCK.nod1, { vox: false }], ['slump', esCK.sigh, { vox: 'vox-sigh' }]];
// C3: leans in on "pay", his face falls when the boxes go, turns to the cash cart and points at it on "theirs"
function esC3O(t) { const tc = twos(t), [x, y, H] = ES_M.esC3, b = { x, y, H, f: tc < esCK.point - 0.1 ? -1 : 1, look: tc < esCK.lean ? 0.4 : 0.7, expr: 'worried' };
  if (tc < esCK.point - 0.1) return b; reachPose('esC3p', b, 'r', [x + 0.36 * H, y - 0.52 * H], 'point', 'hang');
  return { ...b, ...turnAt(tc, esCK.point - 0.1, -1, 1, 0.8), pose: 'hang', pose2: 'esC3p', pb: E(clamp((tc - esCK.point + 0.04) / 0.2)), expr: 'deadpan' }; }
const esC3R = [['raise', esCK.lean, { vox: false }], ['worry', esCK.worry, { vox: false }]];
function esCrowd(c, t) { const tc = twos(t), p = esC2O(t), s = esSignAt(tc, p); if (s.y >= 900) esSign(c, s);   // leaning on the post, behind them
  whoR(c, 'esC1', esC1O(t), t, esC1R); whoR(c, 'esC3', esC3O(t), t, esC3R); if (castOn('esC2')) castFig(c, 'esC2', p, SEED.esC2, tc); if (s.y < 900) { esSign(c, s); if (castOn('esC2')) esPaint(c, 'esC2', p, tc, 'arms', ['l']); } }

// ---------- the cash cart (cash_stack): pushed in from the left by a sleeve, stops left of the table; stays there to the end ----------
const ES_CART = { x: 690, deck: 812, w: 230 }, esCT = { push: V0('cash_stack') + 0.02, stop: V0('cash_stack') + 0.45, card: esHalfW - 0.02, slap: esPaid[1] + 0.04 };
esCT.armOut = esCT.stop + 0.3; esCT.armIn = esPaid[1] - 0.42; esCT.armGone = esCT.slap + 0.4;
const esCartX = t => t < esCT.push ? -400 : lerp(-260, ES_CART.x, snapOut(clamp((t - esCT.push) / (esCT.stop - esCT.push))));
const ES_STK = [[-62, 5], [10, 5], [80, 4]];                                    // stacks: x offset from the cart's centre, bundles
const esWob = t => t < esCT.stop ? 0 : 0.05 * Math.exp(-6 * (t - esCT.stop)) * Math.sin(26 * (t - esCT.stop)) + (t > esCT.slap ? 0.04 * Math.exp(-7 * (t - esCT.slap)) * Math.sin(24 * (t - esCT.slap)) : 0);
function esCart(c, t) { const tc = twos(t), x = esCartX(tc); if (x < -300) return; const { deck, w } = ES_CART, x0 = x - w / 2;
  for (const wx of [x0 + 24, x0 + w - 24]) { mshape(c, q => q.arc(wx, 886, 18, 0, 7), PT.slate, { seed: 5310 + (wx > x ? 1 : 0), dx: 1, dy: 1, lw: 2.4 }); }
  mshape(c, q => q.rect(x0, deck, w, 20), '#8E949E', { seed: 5312, dx: 2, dy: 1, lw: 2.6 }); mshape(c, q => { q.moveTo(x0 + 24, deck + 20); q.lineTo(x0 + 24, 868); q.moveTo(x0 + w - 24, deck + 20); q.lineTo(x0 + w - 24, 868); }, null, { seed: 5313, lw: 4 });
  mshape(c, q => { q.moveTo(x0 + 4, deck); q.lineTo(x0 - 6, deck - 120); q.lineTo(x0 - 26, deck - 124); }, null, { seed: 5314, lw: 7 });   // the push handle (left)
  const wb = esWob(tc); ES_STK.forEach(([dx, n], i) => { c.save(); c.translate(x + dx, deck); c.rotate(wb * (i % 2 ? -1 : 1)); for (let j = 0; j < n; j++) esBundle(c, 0, -j * 16, 5320 + i * 12 + j * 2, 64); c.restore(); });
  if (tc >= esCT.slap) esBundle(c, x + 10, deck - 5 * 16 - 1, 5360, 64);
  popIn(c, tc, esCT.card, x + 2, deck - 152, q => { mshape(q, p => { p.moveTo(0, 30); p.lineTo(0, 64); }, null, { seed: 5361, lw: 3 });
    mshape(q, p => rrect(p, -78, -40, 156, 72, 10), '#FFF6D8', { seed: 5362, dx: 2, dy: 1, lw: 3 }); tildeMark(q, -56, -18, 22, 32, PB.coral, 1);
    mtext(q, '$1.3', 10, -6, 32, PB.coral, { seed: 5363 }); mtext(q, 'BILLION', 0, 24, 24, PB.coral, { seed: 5364 }); }, { dur: 0.3 }); }
// a generic sleeve (an estate worker's arm, no face) from the left frame edge to its hand
function esArm(c, hx, hy, shape, sd) { const sx = hx - 260, sy = hy + 50;
  mshape(c, q => capsule(q, sx, sy, hx - 20, hy + 4, 24, 20), '#6E7480', { seed: sd, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => capsule(q, hx - 34, hy + 2, hx - 18, hy + 3, 20, 20), '#FFFFFF', { seed: sd + 1, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => q.ellipse(hx, hy, 22, 18, -0.2, 0, 7), '#E3B48E', { seed: sd + 2, dx: 1, dy: 1, lw: 2.4 });
  if (shape === 'grip') mshape(c, q => q.ellipse(hx + 6, hy - 12, 9, 7, 0.3, 0, 7), '#E3B48E', { seed: sd + 3, dx: 1, dy: 1, lw: 2 }); }
function esCartArm(c, t) { const tc = twos(t), x = esCartX(tc), grip = [x - ES_CART.w / 2 - 8, ES_CART.deck - 112];
  if (tc >= esCT.push - 0.05 && tc < esCT.armOut + 0.25) { const h = tc < esCT.armOut ? grip : [grip[0] - 220 * E((tc - esCT.armOut) / 0.25), grip[1] + 30 * E((tc - esCT.armOut) / 0.25)]; esArm(c, h[0], h[1], 'grip', 5370); }
  if (tc >= esCT.armIn && tc < esCT.armGone) { const top = [x + 10, ES_CART.deck - 5 * 16 - 10], h = esPath(tc, [[0, [ES_CART.x - 330, 690]], [esCT.armIn, [top[0] - 30, top[1] - 70], 0.3], [esCT.slap - 0.08, top, 0.08], [esCT.slap + 0.12, [ES_CART.x - 360, 700], 0.28]]);
    if (tc < esCT.slap) esBundle(c, h[0] + 30, h[1] + 10, 5360, 64); esArm(c, h[0], h[1], tc < esCT.slap ? 'grip' : 'flat', 5376); } }

// ---------- the scale (scale_ftx): things drop into the pans from above; the beam answers each, then the tip ----------
const esSK = { bag: esFive + 0.32, w1: esFive + 0.04, b1: esOne + 0.1, b2: esThree + 0.12, b3: esBil[1] + 0.1, w2: esOne, trem: esBil[1] + 0.3, tip: esOut[2] + 0.1 };
const ES_DROP = 0.24;                                                            // a fall from above the frame takes 0.24 s
const ES_ANG = [[0, 0], [esSK.bag, 0.22], [esSK.b1, 0.13], [esSK.b2, 0.06], [esSK.b3, 0]];
function esAng(t) { if (t >= esSK.tip) { const d = t - esSK.tip; return d < 0.07 ? lerp(0, -0.43, (d / 0.07) ** 2) : -0.43 + 0.035 * Math.exp(-11 * (d - 0.07)) * Math.abs(Math.sin(26 * (d - 0.07))); }
  let a = 0; for (let i = 1; i < ES_ANG.length; i++) { const [t0, to] = ES_ANG[i]; if (t < t0) break; const from = ES_ANG[i - 1][1], d = t - t0; a = to + (from - to) * Math.exp(-6 * d) * Math.cos(11 * d); }
  return a + (t > esSK.trem ? 0.012 * Math.sin(t * 47) * clamp((t - esSK.trem) / 0.3) : 0); }
const esFall = (t, t1, y1) => { const u = clamp((t - (t1 - ES_DROP)) / ES_DROP); return lerp(y1 - 300, y1, u * u); };
function esScale(c, t) { const tc = twos(t), a = esAng(tc), bagJump = tc > esSK.tip ? -46 * Math.sin(clamp((tc - esSK.tip) / 0.32) * Math.PI) : 0;
  const L = (cc, px, py) => { if (tc >= esSK.bag - ES_DROP) coinBag(cc, px, tc < esSK.bag ? esFall(tc, esSK.bag, py) : py + bagJump, 0.9); };
  const R = (cc, px, py) => { [esSK.b1, esSK.b2, esSK.b3].forEach((tb, i) => { if (tc >= tb - ES_DROP) esBundle(cc, px + [0, -4, 5][i], tc < tb ? esFall(tc, tb, py - i * 15) : py - i * 15, 5380 + i * 2, 70); });
    if (tc >= esSK.tip - ES_DROP) esBlock(cc, px, tc < esSK.tip ? esFall(tc, esSK.tip, py - 45) : py - 45, 5390); };
  esScaleDraw(c, a, L, R); }
// "$500M IN → $1.3B OUT", written on the table top in front of the scale (a flat surface), in two parts on the two lines
function esLedgerLine(c, t) { const y = 784, sz = 24, x0 = 1000; writeOn(c, t, esSK.w1, '$500M IN', x0 - 28, y, sz, PB.ink, { rate: 12, align: 'right', seed: 5395 });
  const ap = since(t, esSK.w1 + 0.72, 0.18); if (ap > 0) { strokePart(c, [[x0 - 18, y - 9], [x0 + 18, y - 9]], ap, PB.ink, 3); if (ap >= 1) strokePart(c, [[x0 + 8, y - 16], [x0 + 18, y - 9], [x0 + 8, y - 2]], 1, PB.ink, 3); }
  writeOn(c, t, esSK.w2, '$1.3B OUT', x0 + 28, y, sz, PB.coral, { rate: 10, align: 'left', seed: 5396 }); }

// ---------- the floor ----------
const esHead = (c, t) => { header(c, t, esV0 + 0.1, 'CLUE 4 · THE CODER', { size: 44, x: 168, y: 118, seed: 5001 }); swipeLabel(c, t, esY24, 640, 114, '2024', { size: 44, seed: 5002 }); };
const esFar = (c, t) => { esScreen(c, t); esCrowd(c, t); };
const esNear = (c, t) => { esScale(c, t); esLedgerLine(c, t); esRope(c); esCart(c, t); es2Draw(c, t); es1Draw(c, t); esCartArm(c, t); };
const esFloor = (c, t) => { exchangeView(c, t, { far: cc => esFar(cc, t), near: cc => esNear(cc, t) }, ES_EX); esHead(c, t); };
const esP = (k, x) => P2(x ?? ES_M[k][0], ES_M[k][1], ES_M[k][2], k);
const esPplAll = t => [esP('esC1'), esP('esC2'), esP('esC3'), esP('es1', esX1(twos(t))), esP('es2', esX2(twos(t)))];
const esPplCrowd = () => [esP('esC1'), esP('esC2'), esP('esC3')];

Object.assign(VIEWS, {
  // the page turn lands on a hand-held medium of the floor's left half: the top margin (header), the customers, es1, es2, the lit screen
  tag_18: { mv: MOVE.hand([1.4, 780, 430], { hand: 1.4 }), draw: esFloor, ppl: esPplAll },
  // close on es1's clipboard (a clear size change from 1.4), hand-held; es2 and the customers just out of frame
  clipboards: { mv: MOVE.hand([2.7, 872, 660], { hand: 1.2 }), draw: esFloor, ppl: esPplAll },
  // close on the lit screen (the heads stay under the frame); a small jolt as the wedge slides out
  eight: { mv: { a: [3.5, 760, 300], b: [3.62, 760, 300], hits: [[esK8.out + 0.12, 3]] }, draw: esFloor, ppl: esPplAll },
  crowd_rope: { mv: LEVEL.low([1.0, 960, 540]), draw: esFloor, ppl: esPplAll },
  // medium, panning right after them; the customers stay out on the left
  two_boxes: { mv: { a: [2.0, 990, 640], b: [2.0, 1020, 640] }, draw: esFloor, ppl: esPplAll },
  // insert left of the table: the cart rolls in (jolt on its stop) and the last bundle slaps on (jolt)
  cash_stack: { mv: { a: [3.4, 795, 750], b: [3.46, 795, 748], hits: [[esCT.stop, 4], [esCT.slap, 4]] }, draw: esFloor, ppl: esPplAll },
  // close on the scale on the table; the frame jolts when the right pan slams down
  scale_ftx: { mv: { a: [2.6, 960, 640], b: [2.72, 964, 646], hits: [[esSK.tip + 0.07, 9]] }, draw: esFloor, ppl: esPplAll },
  // medium on the customers, hand-held; the cash cart and the tipped scale beside them
  protest_sign: { mv: { a: [2.0, 560, 560], b: [2.06, 562, 560] }, draw: esFloor, ppl: esPplAll } });
BEDS.push(['crowd-talking', esV0, V1('protest_sign'), bedGain('crowd-talking', -40)]);                  // the customers' faint murmur (one bed for the whole floor)

EVENT_BLOCKS.push((add, ev, S) => {
  // tag_18: the header writes, es1 taps the $18 BILLION tag twice on "FTX?", C1 looks over, es2 nods
  add(esV0 + 0.1, S.write, -12); add(esK.tap0, 'quick-swoosh-accent', -26); add(esK.tap1 + 0.05, 'lock-tap', esLv('lock-tap', -30)); add(esK.tap2 + 0.05, 'lock-tap', esLv('lock-tap', -31));
  add(esCK.look, 'quick-swoosh-accent', -30); add(esFtx[2] + 0.5, 'sweep-small', -30); add(esK.tapE, 'quick-swoosh-accent', -30);
  // clipboards: the pen comes out of the clip, the underline on "holds", the point on "stake", back into the clip
  add(esK.pen0 + 0.14, 'key-single', esLv('key-single', -34)); add(esK.ul0, 'pen-writing', esLv('pen-writing', -30)); add(esK.pt, 'quick-swoosh-accent', -26); add(esK.back + 0.16, 'key-single', esLv('key-single', -34));
  // eight: the wedge slides out on "eight", ~8% writes on, the coin pops on "cash"
  add(esK8.out, 'quick-swoosh-accent', -20); add(esK8.out + 0.12, S.pop, -16); add(esK8.write, S.write, -16); add(esK8.coin, 'coin-ding', esLv('coin-ding', -27));
  // crowd_rope: the customers lean in, C1 nods, the board into box A, es2 lifts box B, 2024, es1 lifts box A, C3's face falls
  add(esCK.lean, 'sweep-small', -26); add(esCK.lean + 0.05, 'creak-ship-hull', esLv('creak-ship-hull', -36)); add(esCK.nod, 'sweep-small', -30);
  add(esK.drop0, 'quick-swoosh-accent', -26); add(esK.drop1 - 0.02, PROP_SND.paper, -18); add(esK.drop1, 'body-fall-sand', esLv('body-fall-sand', -32));
  add(esK.liftB, 'body-fall-sand', esLv('body-fall-sand', -34)); add(esY24, S.badge, -14); add(esK.liftA, 'wood-plank-pile', esLv('wood-plank-pile', -32)); add(esCK.worry, 'sweep-small', -32);
  // two_boxes: es1 hitches her box (nod), walks; es2 turns, walks out
  add(esK.hitch, 'body-fall-sand', esLv('body-fall-sand', -34)); ev.push(...stepEvents(esK.walk1, esK.walk1 + 1.6, esK.SPD * 1.6, { stride: 0.42 * ES_M.es1[2], gain: -24 }));
  add(esK.turn2, 'quick-swoosh-accent', -26); ev.push(...stepEvents(esK.walk2, V1('two_boxes'), esK.SPD * (V1('two_boxes') - esK.walk2), { stride: 0.42 * ES_M.es2[2], gain: -24 }));
  // cash_stack: the cart rolls in and stops (the stacks jostle), the card pops on "half", the arm brings the last bundle and slaps it on "paid"
  add(esCT.push, 'paper-slide', esLv('paper-slide', -24)); add(esCT.stop, 'metal-tool-drop', esLv('metal-tool-drop', -34)); add(esCT.stop + 0.03, 'coins-handling', esLv('coins-handling', -30));
  add(esCT.armOut, 'quick-swoosh-accent', -30); add(esCT.card, 'pop-hard', -16); add(esCT.card + 0.02, 'paper-flick', -22);
  add(esCT.armIn, 'quick-swoosh-accent', -26); add(esCT.slap, 'money-bag-drop', esLv('money-bag-drop', -28)); add(esCT.slap + 0.01, PROP_SND.paper, -20);
  // scale_ftx: the bag drops in (left pan dips), the writes, three bundles land, the beam creaks level and trembles, THE TIP (designed:
  // the block lands with a dry metal slam on the table + a low body, then the bag's jump clinks)
  add(esSK.bag - 0.06, 'quick-swoosh-accent', -28); add(esSK.bag, 'money-bag-drop', esLv('money-bag-drop', -26)); add(esSK.w1, S.write, -16); add(esSK.w1 + 0.72, S.write, -22); add(esSK.w2, S.write, -16);
  [esSK.b1, esSK.b2, esSK.b3].forEach((tb, i) => add(tb, 'coin-bag-touch', esLv('coin-bag-touch', -27 + i)));
  add(esSK.trem, 'creak-ship-hull', esLv('creak-ship-hull', -32));
  add(esSK.tip - 0.05, 'quick-swoosh-accent', -20); add(esSK.tip + 0.07, 'metal-plate-drop', esLv('metal-plate-drop', -22)); add(esSK.tip + 0.075, 'drum-impact-subtle', -12); add(esSK.tip + 0.3, 'coins-clink', esLv('coins-clink', -30));
  // protest_sign: she grabs the sign and hoists it (it flips round), pumps it on "money", C3 nods, C1 points at the cart, C3 folds his arms, C1 sighs (the gap after "place.")
  add(esCK.grab, PROP_SND.grab, -24); add(esCK.grab + 0.14, 'quick-swoosh-accent', -20); add(esCK.grab + 0.42, 'paper-flick', -20); add(esCK.pump, 'quick-swoosh-accent', -26);
  add(esCK.nod1, 'sweep-small', -30); add(esCK.point - 0.1, 'quick-swoosh-accent', -24); add(esCK.cross, 'sweep-small', -28);
  ev.push(...voxEvents(esC1R.slice(2), 'm')); });
