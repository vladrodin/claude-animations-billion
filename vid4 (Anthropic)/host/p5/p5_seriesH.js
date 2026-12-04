// Part 5 block J: Series H (slide:board_h .. trillion_door), script shot a5_seriesH ({aim: awe}, {persona: dry aside}), script v2.3 / Kai's final voice.
// Edit ONLY this file for these views; every top-level name starts with sh. The trading floor exactly as block A left it (p5_seriesG.js copied
// under sh: kit_b `trading`, label ANTHROPIC, desk screens green, tf1-4 behind the far desk at TF_M (clipped above y 738, the far desk redrawn
// over them), tfN on the floor, the grey bin + A's paper ball on the floor left of it (KEPT); no ticker machine). MAY 2026.
//   board_h       the whole floor, hand-held: board $380B (no ~); tfN looks up on "Through"; on "investors" tf1 looks up, tf2 nods; on "lining up"
//                 the left TV's line leaps a step and tf4 looks up. MAY 2026 on "In May". Background gag (A's paid off): tf3 takes another paper
//                 ball off his desk and lobs it at the bin; this time it drops IN (the bin wobbles), a quiet fist-pump "mm-hmm".
//   cheque_h      top-down on a trader's desk (A's cheque look, PAY ANTHROPIC), the cheque bigger than A's: it slides in and shoves the mug
//                 aside (the coffee slops); $65,000,000,000 writes on "new round"; a coral ring after "round"; on "Anthropic" it lifts off, up.
//   value_965     the whole floor again (a/b rise, hand-held, a jolt on the hit): from "nine" every tile flaps once, the three value tiles spin
//                 3->9, 8->6, 0->5 one after another, the last lands in the gap after "billion." (THE BIG BEAT): $965B, a coral ring + sparkle
//                 round the counter's new $965,000,000,000 (kept to the part's end); the traders look up and react on the hit.
//                 The host (outside the scene, RIGHT): springs up from the bottom edge onto the low step of a step-stool, climbs to the top
//                 step, and writes the counter's new value with his marker on tiptoe, pen arm straight up (writes-it: the digits barely fit), at the
//                 new value, holds it up excited, a hop on the hit; he sinks out into the cut ("Anthropic says").
//   press_h       top-down on a desk: a press release slides up, ANTHROPIC SAYS writes on "Anthropic says", its lines type in, a marigold
//                 highlighter swipes a line on "sales", a coral up-arrow draws in the margin on "run".
//   dial_47       Part 4's PER YEAR dial (p4_code.js cdDial look), its scale now 0..$60B: the needle sits at Part 4's $5B, swings up on
//                 "forty-seven" and slams to $47B (a jolt); $47B slaps on on "billion"; ANTHROPIC'S FIGURES on "a year".
//   trillion_door down the floor (a one-point aisle between the desk rows, a slow push; traders typing at the desks, green screens): the sign
//                 $1 TRILLION hangs over the far door from the first frame and swings (a glint) on "trillion", the two near traders look up; three pairs of footprints stamp onto the floor toward it on "is now within" (a few steps away);
//                 the lamp over the door clicks on on "sight." and the door's glow brightens. The page turns to the clue page (block K).
// Word times: timeline.js WORDS (Kai's v2.3 stamps).

// ---------- the voice: every time below comes from these words ----------
const shThrough = wd('Through', V0('board_h') - 0.3), shInv = wd('investors', shThrough[2]), shLining = wd('lining', shInv[2]), shUp = wd('up.', shLining[2]);
const shIn = wd('In', shUp[2]), shMay = wd('May,', shIn[1]);
const shGiant = wd('giant', V0('cheque_h') - 0.05), shNew = wd('new', shGiant[2]), shRound = wd('round', shNew[2]), shValues = wd('values', shRound[2]), shAnt = wd('Anthropic', shValues[2]);
const shNine = wd('nine', V0('value_965') - 0.05), shBil = wd('billion.', shNine[1]);
const shAnt2 = wd('Anthropic', V0('press_h') - 0.05), shSales = wd('sales', shAnt2[2]), shRun = wd('run', shSales[2]), shMore = wd('more', shRun[2]);
const shForty = wd('forty', V0('dial_47') - 0.05), shBil2 = wd('billion', shForty[1]), shYear = wd('a', shBil2[2]);
const shTril = wd('trillion', V0('trillion_door') - 0.05), shIs = wd('is', shTril[2]), shWithin = wd('within', shIs[2]), shSight = wd('sight.', shWithin[2]);
const shK = {
  // board_h: tfN looks up on "Through"; tf1 up + tf2 nod on "investors"; the TV line + tf4 on "lining"; the gag after the TV beat; MAY 2026 on "In"
  nUp: shThrough[1] + 0.05, i1: shInv[1] + 0.02, i2: shInv[1] + 0.25, tv: shLining[1] + 0.05, f4: shLining[1] + 0.15,
  gGrab: shInv[1] + 0.55, gThrow: shUp[1] + 0.1, may: shIn[1] + 0.02,
  // cheque_h: in, land (the mug shoved), the amount on "new", the ring after "round", the lift on "Anthropic"
  cIn: V0('cheque_h') + 0.02, amt: shNew[1] + 0.02, ring: shRound[2] - 0.05, cUp: shAnt[1] + 0.1,
  // value_965: the traders look up; every tile flaps from "nine"; the three value tiles land one after another, the last in the gap after "billion."
  look: V0('value_965') + 0.12, fs: shNine[1] + 0.25, l4: shNine[1] + 0.95, l5: shBil[1] + 0.2, hit: shBil[2] + 0.45,
  // press_h: the sheet slides up, the header on "Anthropic", the lines, the highlighter on "sales", the arrow on "run"
  pIn: V0('press_h') + 0.02, pHead: shAnt2[1] + 0.12, pLines: shAnt2[2] + 0.25, pHi: shSales[1] + 0.02, pArr: shRun[1] + 0.02,
  // dial_47: the swing on "forty", the slam, $47B on "billion", the tag on "a year"
  dSwing: shForty[1] + 0.1, c47: shBil2[1] + 0.02, dTag: shYear[1] + 0.02,
  // trillion_door: the sign on "trillion", the footprints on "is" / "now" / "within", the lamp on "sight."
  sign: shTril[1] + 0.02, fp: shIs[1] + 0.02, lamp: shSight[1] + 0.06 };
// board_h early life (preview fix 1 Dec: the wide read still before "investors"): tf1 picks up his desk phone just after "Through" and is still on it
// when he looks up at the board, hangs up before the TV beat; tf4 glances up at the board on "all of it" and nods.
shK.ph0 = shThrough[1] + 0.2; shK.phD = shInv[2] - 0.05; shK.g4 = shThrough[2] - 0.06; shK.g4n = shK.g4 + 0.25;
shK.gIn = shK.gThrow + 0.45; shK.gYes = shK.gIn + 0.1; shK.cLand = shK.cIn + 0.32; shK.dSlam = shK.dSwing + 0.38;
shK.fpT = [0, 1, 2].map(i => shK.fp + i * (shWithin[1] + 0.02 - shK.fp) / 2);

// ---------- the floor's people (p5.js tf1-4 / tfN, Part 4's looks and marks; block A's facings) ----------
const SH_F = { tf1: 1, tf2: -1, tf3: 1, tf4: -1, tfN: -1 };
const shP = k => P2(...TF_M[k], k);
const SH_BALL0 = [1290, 596], SH_BIN = [1390, 905], SH_OLDBALL = [1324, 893, -2.21];   // A's ball came to rest 40 px left of its rim hit, on the floor
const shUpO = (b, ex = 'raised') => ({ ...b, look: 0.8, expr: ex, pose: 'hang' });
const SH_V = V0('value_965') - 0.01;
function shTO(k, tc) { const K = shK, b = tfBase(k, SH_F[k]), typing = sd => ({ ...b, ...busy('type', tc, sd, TF_FH), look: 0.5 });
  if (tc >= SH_V) {   // value_965
    if (k === 'tf1') { if (tc >= K.hit) return { ...b, look: 0.8, ...act([[0, 'raised', 'hang'], [0.15, 'excited', 'thumbs']], tc - K.hit) }; return tc >= K.fs + 0.02 ? shUpO(b) : typing(51); }
    if (k === 'tf2') { if (tc >= K.hit) return { ...b, look: 0.3, expr: 'excited', pose: 'hang' }; return tc >= K.look ? shUpO(b) : typing(52); }
    if (k === 'tf3') { if (tc >= K.hit) return { ...b, look: 0.3, expr: 'shocked', pose: 'hang' }; return tc >= K.fs + 0.06 ? shUpO(b) : typing(53); }
    if (k === 'tf4') { if (tc >= K.hit) return { ...b, look: 0.6, expr: 'excited', pose: 'hang' }; return tc >= K.fs + 0.1 ? { ...shUpO(b), look: 0.6 } : typing(54); }   // look 0.6 as after the hit: 0.8 puts her hair under the host's raised arm (cover)
    const n = { ...b, look: 0.8, expr: 'raised' };
    if (tc >= K.hit) return { ...n, ...act([[0, 'excited', 'hang'], [1.0, 'excited', 'thumbs']], tc - K.hit) };
    return tc >= K.look ? n : { ...b, look: 0.6, expr: 'thinking' }; }
  // board_h
  if (k === 'tf1') { const o = tc >= K.i1 && tc < K.i1 + 1.7 ? shUpO(b) : typing(51), ph = shPhone(b, tc); return ph ? { ...o, ...ph, expr: tc >= K.i1 ? o.expr : ph.expr, look: tc >= K.i1 ? o.look : 0.3 } : o; }
  if (k === 'tf2') return tc >= K.i2 && tc < K.i2 + 1.3 ? { ...b, look: 0.6, expr: 'grin', pose: 'hang' } : typing(52);
  if (k === 'tf3') { if (tc >= K.gGrab - 0.25 && tc < K.gYes + 1.3) { if (tc >= K.gThrow + 0.1) return { ...b, look: 0.9, expr: tc >= K.gYes ? 'excited' : 'raised', pose: 'hang' };
      reachPose('shGrab', b, 'r', SH_BALL0, 'fist');
      return { ...b, look: 0.9, ...act([[0, 'smirk', 'shGrab'], [K.gGrab + 0.15 - (K.gGrab - 0.25), 'smirk', 'hold'], [K.gThrow - 0.06 - (K.gGrab - 0.25), 'grin', 'flick']], tc - (K.gGrab - 0.25)) }; }
    return typing(53); }
  if (k === 'tf4' && tc >= K.g4 && tc < K.g4 + 1.0) return { ...shUpO(b), look: 0.6 };
  if (k === 'tf4') return tc >= K.f4 && tc < K.f4 + 1.5 ? { ...shUpO(b), ...act([[0, 'raised', 'hang'], [0.2, 'excited', 'thumbs'], [1.1, 'grin', 'hang']], tc - K.f4) } : typing(54);
  const n = { ...b, look: 0.6, expr: 'thinking' };
  if (tc >= K.nUp - 0.1) return { ...n, look: 0.8, ...act([[0, 'raised', 'hang'], [1.2, 'grin', 'hang']], tc - K.nUp + 0.1) };
  return n; }
// tf1's phone: his back (left) hand brings the handset from below the desk ledge up to his ear and back down (drawn in shFar)
const SH_EAR = [TF_M.tf1[0] - 62, 492], SH_CRADLE = [TF_M.tf1[0] - 70, 650];
function shPhone(b, tc) { const K = shK, d = tc - K.ph0; if (d < 0 || tc >= K.phD + 0.4) return null;
  reachPose('shPhEar', b, 'l', SH_EAR, 'fist', 'type'); reachPose('shPhDown', b, 'l', SH_CRADLE, 'fist', 'type');
  return act([[0, 'thinking', 'type'], [0.02, 'thinking', 'shPhEar'], [K.phD - K.ph0, 'deadpan', 'shPhDown']], d); }
const SH_R = { tf1: [['raise', shK.i1], ['raise', shK.fs + 0.02]], tf2: [['nod', shK.i2], ['raise', shK.look], ['cheer', shK.hit + 0.04, { vox: false }]],
  tf3: [['cheer', shK.gYes, { vox: false }], ['raise', shK.fs + 0.06], ['surprise', shK.hit + 0.08]],
  tf4: [['raise', shK.g4], ['nod', shK.g4n], ['raise', shK.f4], ['raise', shK.fs + 0.1], ['cheer', shK.hit + 0.12, { vox: false }]],
  tfN: [['raise', shK.nUp], ['raise', shK.look + 0.02], ['cheer', shK.hit + 0.3, { vox: 'vox-ooh' }]] };
function shFar(c, t) { const tc = twos(t); shBoard(c, t);
  c.save(); c.beginPath(); c.rect(-2000, -2000, 6000, 2000 + 738); c.clip(); TF_FAR.forEach(k => whoR(c, k, shTO(k, tc), t, SH_R[k])); shHandset(c, tc); c.restore();
  PROPS.tradeDesk(c, 150, 1650, 600, 740, { tone: 'green', seed: 1310, s: 0.55 }); }

function shHandset(c, tc) { const K = shK; if (tc < K.ph0 || tc >= K.phD + 0.4) return; const h = handOf('tf1', perform(shTO('tf1', tc), SH_R.tf1, tc), 'l');
  at(c, h[0] + 4, h[1] - 6, 1, q => { q.rotate(0.22); mshape(q, p => rrect(p, -11, -48, 22, 96, 10), '#2E2E36', { seed: 5185, dx: 1, dy: 1, lw: 2.4 });
    mshape(q, p => p.ellipse(0, -44, 15, 10, 0, 0, 7), '#2E2E36', { seed: 5186, dx: 1, dy: 1, lw: 2.2 }); mshape(q, p => p.ellipse(0, 44, 15, 10, 0, 0, 7), '#2E2E36', { seed: 5187, dx: 1, dy: 1, lw: 2.2 }); }); }
// ---------- the gag: A's bin + A's ball on the floor (kept), a new ball lobbed IN (drawn in front of the far desk) ----------
function shBin(c, t) { const [x, y] = SH_BIN, d = twos(t) - shK.gIn, r = d >= 0 ? 0.07 * Math.exp(-5 * d) * Math.sin(d * 22) : 0;
  c.save(); c.translate(x, y); c.rotate(r); c.translate(-x, -y);
  mshape(c, q => { q.moveTo(x - 30, y - 62); q.lineTo(x + 30, y - 62); q.lineTo(x + 24, y); q.lineTo(x - 24, y); q.closePath(); }, '#8A8F99', { seed: 5040, dx: 2, dy: 1 });
  mshape(c, q => q.ellipse(x, y - 62, 30, 7, 0, 0, 7), '#5C616B', { seed: 5041, dx: 1, dy: 1, lw: 2.6 }); c.restore(); }
const shBallDraw = (c, x, y, rot, sd = 5182) => at(c, x, y, 1, q => { q.rotate(rot || 0); mshape(q, p => { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = 13 + (i % 2 ? -3 : 2); p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } p.closePath(); }, '#FFFFFF', { seed: sd, dx: 1, dy: 1, lw: 2.4 });
  mshape(q, p => { p.moveTo(-6, -4); p.lineTo(3, 2); p.moveTo(2, -7); p.lineTo(-2, 6); }, null, { seed: sd + 1, lw: 1.6, col: '#B9AE99' }); });
const shHand3 = tc => handOf('tf3', perform(shTO('tf3', tc), SH_R.tf3, tc), 'r');
function shBall(c, t) { const tc = twos(t), K = shK;
  if (tc >= V0('value_965')) return;                                     // (the new ball is in the bin by then)
  if (tc < K.gGrab) return shBallDraw(c, ...SH_BALL0, 0.4);
  if (tc < K.gThrow) { const h = shHand3(tc); return shBallDraw(c, h[0], h[1] - 4, 0.4); }
  if (tc >= K.gIn) return;
  const p0 = shHand3(K.gThrow), p = (tc - K.gThrow) / (K.gIn - K.gThrow), x = lerp(p0[0], SH_BIN[0], p), y = lerp(p0[1] - 4, SH_BIN[1] - 64, p) - Math.sin(p * Math.PI) * 130;
  shBallDraw(c, x, y, p * 5); }
function shNear(c, t) { const tc = twos(t); shBallDraw(c, SH_OLDBALL[0], SH_OLDBALL[1], SH_OLDBALL[2], 5042); shBin(c, t); shBall(c, t); whoR(c, 'tfN', shTO('tfN', tc), t, SH_R.tfN); }

// ---------- the split-flap board: $380B (as A left it) -> $965B in value_965; every tile drawn here (the kit's board passed blank) ----------
// 10 cells at x 572 + i * 77.6, y 232..378; '$380B' in cells 3..7. From fs each tile flaps once (0.06 s apart); cells 4, 5, 6 keep spinning
// (a flap every 0.15 s) and land one after another: '9' at l4, '6' at l5, '5' at the hit.
const SH_CELL = (800 - 24) / 10, SH_OLD = '   $380B  ', SH_NEW = '   $965B  ', SH_LAND = { 4: shK.l4, 5: shK.l5, 6: shK.hit };
function shCell(i, tt) { const K = shK, s0 = K.fs + i * 0.06;
  if (tt < s0) return { ch: SH_OLD[i], flap: -1 };
  const L = SH_LAND[i];
  if (L == null) { const d = tt - s0; return { ch: d < 0.2 ? SH_OLD[i] : SH_NEW[i], flap: d < 0.2 ? d / 0.2 : -1 }; }
  if (tt >= L) return { ch: SH_NEW[i], flap: -1 };
  if (tt >= L - 0.15) return { ch: SH_NEW[i], flap: (tt - (L - 0.15)) / 0.15 };
  const P = 0.15, k = Math.floor((tt - s0) / P), ph = ((tt - s0) % P) / P;
  return { ch: String((+SH_OLD[i] + k + 1) % 10), flap: ph < 0.5 ? ph / 0.5 : -1 }; }
function shBoard(c, t) { const tt = ptw(t);
  for (let i = 0; i < 10; i++) { const { ch, flap } = shCell(i, tt), tx = 572 + i * SH_CELL, ty = 232, th = 146;
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, SH_CELL - 6, th);
    if (flap >= 0) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * flap * 0.5, SH_CELL - 6, th * 0.5 * (1 - flap)); }
    else if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + SH_CELL / 2, ty + th * 0.8); }
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + SH_CELL - 3, ty + th / 2); c.stroke(); c.restore(); } }
// the two TVs as A left them; the left one's line leaps one more step on "lining" (and stays up)
const shTV1 = t => (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); const up = snap(twos(t), shK.tv, 0.25);
  const Q = [0, 1, 2, 3, 4, 5, 6].map(i => [x + 24 + i * (w - 48) / 7, y + h * (0.78 - 0.1 * i) + (i % 2 ? -8 : 8)]), last = Q[6], nx = [x + w - 24, lerp(last[1], y + h * 0.1, up)];
  const R = up > 0.02 ? [...Q, [lerp(last[0], nx[0], clamp(up)), nx[1]]] : Q, e = R[R.length - 1];
  strokePart(c, R, 1, '#2F9E5B', 6); strokePart(c, [[e[0] - 20, e[1] + 4], e, [e[0] - 4, e[1] + 22]], 1, '#2F9E5B', 6); };
const shTV2 = (c, x, y, w, h) => { c.save(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, w, h); c.restore(); [0.35, 0.5, 0.45, 0.68, 0.82].forEach((v, i) => mshape(c, q => q.rect(x + 22 + i * (w - 44) / 5, y + h - 16 - v * (h - 34), (w - 44) / 5 - 10, v * (h - 34)), '#7CC59A', { seed: 4850 + i, dx: 1, dy: 1, lw: 2 })); };
function shFloor(c, t) { drawPlace(c, 'trading', t, { traders: [], mail: false, tone: 'green', extras: false, label: 'ANTHROPIC', board: '', tvDraw: shTV1(t), tv2Draw: shTV2 },
  { far: cc => shFar(cc, t), near: cc => shNear(cc, t) }); }
const SH_PPL = () => ['tf1', 'tf2', 'tfN', 'tf3', 'tf4'].map(shP);

// ---------- cheque_h: top-down on a trader's desk (A's cheque_g2 look), the cheque bigger; it shoves the mug ----------
const shMonTop = (c, x, sd) => { mshape(c, q => q.arc(x, 232, 30, 0, 7), PT.steelDk, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); mshape(c, q => rrect(q, x - 150, 150, 300, 46, 10), PT.slate, { seed: sd + 1, dx: 2, dy: 1, lw: 3 }); };
const shMugTop = (c, x, y, rot) => at(c, x, y, 1, q => { q.rotate(rot); mshape(q, p => p.rect(36, -11, 30, 22), '#FFFFFF', { seed: 5191, dx: 1, dy: 1, lw: 2.6 }); mshape(q, p => p.arc(0, 0, 44, 0, 7), '#FFFFFF', { seed: 5192, dx: 2, dy: 1, lw: 3 }); mshape(q, p => p.arc(0, 0, 32, 0, 7), '#7A5236', { seed: 5193, dx: 1, dy: 1, lw: 2 }); });
const SH_CQ = { x: 330, y: 360, w: 1080, h: 450 }, SH_MUG0 = 1380, SH_MUGY = 610;
function shDesk(c, t) { const K = shK, { x: X1, y: Y1, w, h } = SH_CQ, tc = twos(t); deskTop(c, PT.steel, 5194); shMonTop(c, 420, 5195); shMonTop(c, 1180, 5197);
  const x = slideTo(t, K.cIn, K.cLand - K.cIn, -1300, X1), up = 0, hold = clamp((t - K.ring) / 1.6), y = Y1 - 6 * Math.sin(hold * Math.PI * 1.5), rot = -0.02 + 0.012 * Math.sin(hold * Math.PI * 2);   // the cheque STAYS to the cut (p5 film fix 2 Dec): a slow settle + push-in through "values Anthropic at"
  // the mug: shoved right by the cheque's right edge as it lands (it skids, wobbles, two drops slop out onto the desk)
  const push = Math.max(0, x + w + 48 - SH_MUG0), dm = tc - K.cLand, mx = SH_MUG0 + push + (dm > 0 ? 34 * E(clamp(dm / 0.3)) : 0), mr = dm > 0 ? 0.16 * Math.exp(-4 * dm) * Math.sin(dm * 18) : 0;
  if (dm > 0.05) [[mx + 70, SH_MUGY + 30, 9], [mx + 92, SH_MUGY - 18, 6]].forEach(([dx, dy, r], i) => { const s = pop(clamp((dm - 0.05 - i * 0.06) / 0.2)); if (s > 0.02) mshape(c, q => q.ellipse(dx, dy, r * 1.4 * s, r * s, 0.3, 0, 7), '#7A5236', { seed: 5196 + i * 3, dx: 1, dy: 1, lw: 1.6 }); });
  shMugTop(c, mx, SH_MUGY, mr);
  if (up >= 1) return;
  shadowE(c, x + w / 2 + 14, Y1 + h + 6 + up * 60, w * 0.5 * (1 - up * 0.4), 14, 0.12 * (1 - up));
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot); c.scale(1 + 0.03 * hold, 1 + 0.03 * hold); c.translate(-w / 2, -h / 2);
  cheque(c, 0, 0, w, h, '$65,000,000,000', { t, at: K.amt, seed: 5200 });
  mtext(c, 'ANTHROPIC', w * 0.42, h * 0.36, h * 0.12, PB.ink, { seed: 5206 });
  circleOn(c, t, K.ring, w / 2, h * 0.56, w * 0.44, h * 0.17, { seed: 5207, lw: 7 }); c.restore(); }

// ---------- value_965: the host outside the scene on a step-stool (RIGHT, the room's bare right side; the far row ends at tf4, x 1500) ----------
// The kit's B pop-up only springs from the bottom edge, so the climb is coded as an 'A' entry whose x / y follow shHT (the view's time, set by
// the view's drawing just before hostOutside draws him): he springs up with the stool onto its LOW step, climbs to the TOP step, rises on
// tiptoe while he writes (the digits barely fit), a cheer-hop on the hit; hostOutside's A sink (tOut, 0.5 s) takes him and the stool out.
let shHT = 0;
const SH_ST = { x0: 1676, x1: 1846, top: 864, low: 984 }, SH_LOWX = 1822, SH_TOPX = 1764, SH_HH = 600;
const SH_HO = { tIn: 0.04, climb: 0.4, cDur: 0.28, wr: shK.look + 0.45 - V0('value_965'), out: shK.hit + 0.21 - V0('value_965') };
const shRise = d => (1 - springIn(d - SH_HO.tIn)) * 760 + (d > SH_HO.out ? E((d - SH_HO.out) / 0.5) * 800 : 0);   // the stool's own offset (pop + sink)
function shHostFeet(d) { const H = SH_HO, p = E(clamp((d - H.climb) / H.cDur)), hd = shK.hit - V0('value_965');
  const x = lerp(SH_LOWX, SH_TOPX, p), base = lerp(SH_ST.low, SH_ST.top, p) - Math.sin(p * Math.PI) * 46,
    toe = 12 * clamp((d - H.wr - 0.15) / 0.15) * (1 - clamp((d - H.wr - 1.25) / 0.2)), hop = 34 * Math.max(0, Math.sin(clamp((d - hd) / 0.34) * Math.PI));
  return [x, base - toe - hop + (1 - springIn(d - H.tIn)) * 760]; }
function shStool(c, t) { if (!R_().host) return; const d = t - V0('value_965'), off = shRise(d); if (off > 900) return;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(0, off); const S = SH_ST, W = '#C9A27A';
  mshape(c, q => { q.moveTo(S.x0 + 14, S.top); q.lineTo(S.x0 + 40, S.top); q.lineTo(S.x0 + 40, 1110); q.lineTo(S.x0 + 14, 1110); q.closePath(); }, W, { seed: 5210, dx: 1, dy: 1, lw: 2.8 });
  mshape(c, q => { q.moveTo(S.x1 - 40, S.top); q.lineTo(S.x1 - 14, S.top); q.lineTo(S.x1 + 74, 1110); q.lineTo(S.x1 + 46, 1110); q.closePath(); }, W, { seed: 5211, dx: 1, dy: 1, lw: 2.8 });
  mshape(c, q => rrect(q, S.x0, S.top, S.x1 - S.x0, 22, 5), '#B5885E', { seed: 5212, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => rrect(q, S.x0 + 40, S.low, S.x1 + 44 - S.x0 - 40, 20, 5), '#B5885E', { seed: 5213, dx: 2, dy: 1, lw: 3 }); c.restore(); }
function shValueView(c, t) { shHT = t; shFloor(c, t); shStool(c, t); }
Object.assign(HOSTS, {
  value_965: { kind: 'A', get x() { return shHostFeet(shHT - V0('value_965'))[0]; }, get y() { return shHostFeet(shHT - V0('value_965'))[1]; }, H: SH_HH, f: -1,
    // his pen arm reaches straight up at the counter (screen point under the new value): he writes it, then holds it up, excited, through the hit
    tOut: SH_HO.out, aim: [1580, 200], aimScreen: () => [1580, 200], look: shK.look + 0.45, lookKind: 'writes-it',
    keys: [[0, 'grin', 'hang'], [SH_HO.climb + SH_HO.cDur, 'excited', 'hang'], [SH_HO.wr - 0.12, 'excited', 'AIM'], [shK.hit - V0('value_965'), 'excited', 'AIM']],
    lookAt: tc => tc < shK.l5 + 0.2 ? 0.55 : 0.85, keep: [[560, 196, 1360, 392, 'the board']] } });

// ---------- press_h: a press release on a desk ----------
const SH_PR = { x: 600, y: 270, w: 720, h: 720 };
function shPress(c, t) { const K = shK, P = SH_PR, tc = twos(t); deskTop(c, PT.steel, 5220); shMonTop(c, 300, 5221); shMonTop(c, 1180, 5223);   // the 2nd monitor left of the counter (preview fix: at 1620 it sat behind $965B)
  mshape(c, q => rrect(q, 1460, 640, 320, 120, 12), PT.slate, { seed: 5225, dx: 2, dy: 1, lw: 2.6 });   // a keyboard, top-down
  for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) { c.save(); c.fillStyle = '#5D6577'; c.fillRect(1478 + k * 42, 658 + r * 32, 34, 24); c.restore(); }
  const y = slideTo(t, K.pIn, 0.3, 1200, P.y), rot = 0.015;
  shadowE(c, P.x + P.w / 2 + 12, y + P.h + 8, P.w * 0.48, 14, 0.12);
  c.save(); c.translate(P.x + P.w / 2, y + P.h / 2); c.rotate(rot); c.translate(-P.w / 2, -P.h / 2);
  mshape(c, q => q.rect(0, 0, P.w, P.h), '#FFFDF6', { seed: 5226, dx: 2, dy: 1, lw: 3 });
  mtext(c, 'PRESS RELEASE', P.w / 2, 70, 30, '#8A8F99', { seed: 5227 });
  writeOn(c, t, K.pHead, 'ANTHROPIC SAYS', P.w / 2, 150, 66, PB.ink, { seed: 5228 });
  // the body: blurred scribble lines that type in line by line; the highlighter on line 2 ("sales"); the arrow in the margin ("run")
  for (let i = 0; i < 7; i++) { const ly = 250 + i * 62, n = clamp((tc - K.pLines - i * 0.1) / 0.18), len = (i === 6 ? 0.55 : 0.92 - (i % 3) * 0.06) * (P.w - 150);
    if (i === 1) { const hp = clamp((tc - K.pHi) / 0.3); if (hp > 0) { c.save(); c.globalAlpha = 0.6; c.fillStyle = PB.marigold; c.fillRect(64, ly - 20, (P.w - 150) * 0.86 * hp + 12, 38); c.restore(); } }
    if (n > 0) { const pts = []; for (let k = 0; k <= 14; k++) pts.push([70 + len * k / 14, ly + Math.sin(k * 2.1 + i) * 5]); strokePart(c, pts, n, '#9A968C', 5); } }
  const ap = clamp((tc - K.pArr) / 0.3);
  if (ap > 0) { const x0 = P.w - 54; strokePart(c, [[x0, 360], [x0, 252]], ap, PB.coral, 7); if (ap >= 1) strokePart(c, [[x0 - 20, 276], [x0, 250], [x0 + 20, 276]], 1, PB.coral, 7); }
  c.restore(); }

// ---------- dial_47: Part 4's PER YEAR dial (p4_code.js cdDial: the panel, band, ticks, needle), its scale now 0..$60B ----------
const SH_WALL = nightCol(PT.mint, true);
const shA = v => Math.PI + clamp(v / 60, -0.02, 1.02) * Math.PI;
function shNeedle(t) { const K = shK; if (t < K.dSwing) return 5 + 0.15 * Math.sin(t * 23);
  if (t < K.dSlam) { const u = clamp((t - K.dSwing) / (K.dSlam - K.dSwing)); return lerp(5, 47, u * u * (3 - 2 * u)); }
  const d = t - K.dSlam; return 47 + 3.5 * Math.exp(-6 * d) * Math.cos(22 * d) + 0.25 * Math.sin(t * 29); }
function shDial(c, t) { const tc = twos(t), words = R_().words, v = shNeedle(tc), cx = 820, cy = 800, R = 400;
  mshape(c, q => q.rect(-90, -90, 2100, 1260), SH_WALL, { seed: 5230, dx: 9 });
  mshape(c, q => rrect(q, cx - R - 70, cy - R - 70, 2 * R + 140, R + 70 + R * 0.42, 40), '#F4EFE4', { seed: 5231, dx: 4, dy: 3, lw: 4 });
  c.save(); c.globalAlpha = 0.55; c.fillStyle = PB.marigold; c.beginPath(); c.arc(cx, cy, R * 0.98, shA(0), shA(Math.min(v, 60))); c.arc(cx, cy, R * 0.74, shA(Math.min(v, 60)), shA(0), true); c.closePath(); c.fill(); c.restore();
  mshape(c, q => { q.arc(cx, cy, R, Math.PI, 0); }, null, { seed: 5232, lw: 6 }); mshape(c, q => { q.arc(cx, cy, R * 0.74, Math.PI, 0); }, null, { seed: 5233, lw: 3 });
  for (let k = 0; k <= 12; k++) { const a = shA(k * 5), r0 = k % 2 ? R * 0.9 : R * 0.84; mshape(c, q => { q.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); q.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); }, null, { seed: 5234 + k, lw: k % 2 ? 2.4 : 4.4 }); }
  if (words) for (let k = 0; k <= 6; k++) { const a = shA(k * 10), r1 = R * 0.6; mtext(c, k ? '$' + k * 10 + 'B' : '0', cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 + R * 0.04, R * 0.09, null, { seed: 5250 + k }); }
  if (words) mtext(c, 'PER YEAR', cx, cy + R * 0.3, R * 0.12, PB.teal, { seed: 5258 });
  const a = shA(v), nx = cx + Math.cos(a) * R * 0.9, ny = cy + Math.sin(a) * R * 0.9, px = -Math.sin(a), py = Math.cos(a);
  mshape(c, q => { q.moveTo(cx + px * R * 0.035, cy + py * R * 0.035); q.lineTo(nx, ny); q.lineTo(cx - px * R * 0.035, cy - py * R * 0.035); q.closePath(); }, PB.coral, { seed: 5260, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => q.arc(cx, cy, R * 0.08, 0, 7), '#4A4A57', { seed: 5261, dx: 2, dy: 1 });
  cue(c, t, shK.c47, '$47B', 1530, 560, { size: 120, seed: 5262 });
  swipeLabel(c, t, shK.dTag, 150, 232, "ANTHROPIC'S FIGURES", { size: 40, seed: 5263 }); }

// ---------- trillion_door: down the floor, a one-point aisle between the desk rows to a door marked $1 TRILLION ----------
const SH_BW = { x0: 700, x1: 1220, y0: 250, y1: 640 }, SH_DR = { x0: 870, x1: 1050, y0: 400, y1: 640 };
function shDeskRow(c, side, i, sd) {   // a desk block on one side of the aisle, smaller with depth (i = 0 near .. 2 far)
  const s = [1, 0.62, 0.4][i], xn = side < 0 ? lerp(ROOM.x0 + 40, SH_BW.x0 - 10, 1 - s) : lerp(ROOM.x1 - 40, SH_BW.x1 + 10, 1 - s), w = 300 * s, top = lerp(SH_BW.y1, 860, s) - 150 * s;
  const x0 = side < 0 ? xn : xn - w; mshape(c, q => q.rect(x0, top, w, 150 * s), PT.steelDk, { seed: sd, dx: 2, dy: 1, lw: 3 * Math.max(0.6, s) });
  mshape(c, q => rrect(q, x0 + w * 0.2, top - 110 * s, w * 0.6, 90 * s, 6 * s), '#7CC59A', { seed: sd + 1, dx: 1, dy: 1, lw: 2.6 * Math.max(0.6, s) });   // the floor's green screens
  [0.3, 0.5, 0.7].forEach((v, j) => strokePart(c, [[x0 + w * 0.28, top - 110 * s + v * 90 * s], [x0 + w * (j === 1 ? 0.6 : 0.7), top - 110 * s + v * 90 * s]], 1, '#F4FBF8', Math.max(2, 5 * s))); }
// traders down the floor (generic extras, Part 5's trading floor): standing behind the near and mid desk rows, head and shoulders over their screens
// (as tf1-4 over the far desk in board_h), typing; the two near ones look up at the sign as it swings on "trillion".
const SH_AT = [['ex4', -1, 0, 5350], ['ex6', 1, 0, 5352], ['ex2', -1, 1, 5354], ['ex1', 1, 1, 5356]];
const shAisleP = ([k, side, i]) => { const s = [1, 0.62, 0.4][i], xn = side < 0 ? lerp(ROOM.x0 + 40, SH_BW.x0 - 10, 1 - s) : lerp(ROOM.x1 - 40, SH_BW.x1 + 10, 1 - s), w = 300 * s,
  x0 = side < 0 ? xn : xn - w, top = lerp(SH_BW.y1, 860, s) - 150 * s; return { x: x0 + w * (i === 1 ? 0.5 - 0.25 * side : 0.5), y: top + 150 * s - 6 * s, H: Math.round(430 * s), f: side < 0 ? 1 : -1 }; };
function shAisleTrader(c, t, a) { const [k, side, i, sd] = a, P = shAisleP(a), tc = twos(t), up = i === 0 && tc >= shK.sign + 0.1 && tc < shK.sign + 1.6;
  const o = { ...P, ...busy('type', tc, sd, P.H), look: 0.4 }, list = i === 0 ? [['raise', shK.sign + 0.1 + (side > 0 ? 0.12 : 0)]] : [];
  actFig(c, k, up ? { ...o, pose: 'hang', pose2: null, pb: 0, look: 0.6, expr: 'raised' } : o, sd, tc, list); }
function shFoot(c, x, y, s, l, sd) { mshape(c, q => { q.ellipse(x, y, 13 * s, 26 * s, 0, 0, 7); }, '#6B5E52', { seed: sd, dx: 1, dy: 1, lw: 2 * s });
  mshape(c, q => q.ellipse(x + (l ? -2 : 2) * s, y + 36 * s, 11 * s, 11 * s, 0, 0, 7), '#6B5E52', { seed: sd + 1, dx: 1, dy: 1, lw: 2 * s }); }
function shDoor(c, t) { const K = shK, tc = twos(t), B = SH_BW, D = SH_DR, X0 = ROOM.x0, X1 = ROOM.x1, Y0 = ROOM.top, YF = ROOM.fl + 150;
  paperB(c, 5270); spiral(c);
  mshape(c, q => { q.moveTo(X0, Y0); q.lineTo(X1, Y0); q.lineTo(B.x1, B.y0); q.lineTo(B.x0, B.y0); q.closePath(); }, '#EDE6D6', { seed: 5271, dx: 6 });            // ceiling
  mshape(c, q => { q.moveTo(X0, Y0); q.lineTo(B.x0, B.y0); q.lineTo(B.x0, B.y1); q.lineTo(X0, YF); q.closePath(); }, '#CFE3D6', { seed: 5272, dx: 6 });             // left wall
  mshape(c, q => { q.moveTo(X1, Y0); q.lineTo(B.x1, B.y0); q.lineTo(B.x1, B.y1); q.lineTo(X1, YF); q.closePath(); }, '#CFE3D6', { seed: 5273, dx: 6 });             // right wall
  mshape(c, q => { q.moveTo(X0, YF); q.lineTo(X1, YF); q.lineTo(B.x1, B.y1); q.lineTo(B.x0, B.y1); q.closePath(); }, '#C9B79A', { seed: 5274, dx: 6 });             // the floor
  mshape(c, q => q.rect(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0), '#E4EFE7', { seed: 5275, dx: 4 });                                                                // the far wall
  [[0.25], [0.5], [0.75]].forEach(([u], i) => mshape(c, q => { q.moveTo(lerp(X0, X1, u), YF); q.lineTo(lerp(B.x0, B.x1, u), B.y1); }, null, { seed: 5276 + i, lw: 2, col: '#A8967A' }));   // floor boards
  // the door: its glow under the frame, brighter when the lamp clicks on; the door itself; the lamp over it
  const lamp = clamp((tc - K.lamp) / 0.08), glow = 0.25 + 0.15 * Math.sin(tc * 6) * 0.3 + 0.45 * lamp;
  c.save(); c.globalAlpha = glow; c.fillStyle = '#FFE39A'; c.beginPath(); c.ellipse((D.x0 + D.x1) / 2, D.y1 + 4, 190, 26, 0, 0, 7); c.fill(); c.restore();
  mshape(c, q => q.rect(D.x0, D.y0, D.x1 - D.x0, D.y1 - D.y0), '#9C6B45', { seed: 5280, dx: 2, dy: 1, lw: 3.4 });
  mshape(c, q => q.rect(D.x0 + 18, D.y0 + 20, D.x1 - D.x0 - 36, 90), '#8A5C3B', { seed: 5281, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => q.rect(D.x0 + 18, D.y0 + 130, D.x1 - D.x0 - 36, 90), '#8A5C3B', { seed: 5282, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => q.arc(D.x1 - 26, D.y0 + 128, 8, 0, 7), PB.marigold, { seed: 5283, dx: 1, dy: 1, lw: 2 });
  if (lamp > 0) { c.save(); c.globalAlpha = 0.35 * lamp; c.fillStyle = '#FFF2C2'; c.beginPath(); c.moveTo(930, 300); c.lineTo(990, 300); c.lineTo(1090, 400); c.lineTo(830, 400); c.closePath(); c.fill(); c.restore(); }
  mshape(c, q => { q.moveTo(925, 282); q.lineTo(995, 282); q.lineTo(985, 302); q.lineTo(935, 302); q.closePath(); }, lamp > 0 ? '#FFE39A' : '#8A8F99', { seed: 5284, dx: 1, dy: 1, lw: 2.4 });
  // the desk rows on both sides (far first)
  for (let i = 2; i >= 0; i--) { SH_AT.filter(a => a[2] === i).forEach(a => shAisleTrader(c, t, a)); shDeskRow(c, -1, i, 5290 + i * 4); shDeskRow(c, 1, i, 5302 + i * 4); }
  // the footprints: three pairs stamp onto the floor toward the door, a few steps (smaller with depth)
  const FP = [[925, 1000, 1.0], [985, 860, 0.78], [935, 750, 0.6], [975, 690, 0.48], [945, 655, 0.38], [968, 630, 0.3]];
  FP.forEach(([x, y, s], j) => { const t0 = K.fpT[Math.floor(j / 2)] + (j % 2) * 0.12, p = pop(clamp((tc - t0) / 0.18)); if (p > 0.02) shFoot(c, x, y - 40 * s, s * p, j % 2 === 0, 5320 + j * 2); });
  // the sign hangs on its two chains over the door from the first frame (preview fix: the view read as an empty new room); on "trillion" it
  // swings and a glint runs across it
  const d = tc - K.sign, rot = d >= 0 ? 0.1 * Math.exp(-2.4 * d) * Math.sin(d * 7.5) : 0, cy = 340, g = d >= 0 && d < 0.5 ? d / 0.5 : -1;
  mshape(c, q => { q.moveTo(870, B.y0); q.lineTo(870, cy - 30); q.moveTo(1050, B.y0); q.lineTo(1050, cy - 30); }, null, { seed: 5340, lw: 2.4 });
  c.save(); c.translate(960, cy); c.rotate(rot); mshape(c, q => rrect(q, -130, -32, 260, 64, 8), '#FFF6D8', { seed: 5341, dx: 2, dy: 1, lw: 3 });
  mtext(c, '$1 TRILLION', 0, 16, 40, PB.coral, { seed: 5342 });
  if (g >= 0) { c.save(); c.beginPath(); c.rect(-128, -30, 256, 60); c.clip(); c.globalAlpha = 0.55 * Math.sin(g * Math.PI); c.fillStyle = '#FFFFFF';
    const gx = -170 + g * 340; c.beginPath(); c.moveTo(gx, -34); c.lineTo(gx + 34, -34); c.lineTo(gx + 8, 34); c.lineTo(gx - 26, 34); c.closePath(); c.fill(); c.restore(); }
  c.restore(); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // the whole floor, hand-held (A's board_g framing: all five traders wholly in); MAY 2026 on the top margin
  board_h: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.4 }), draw: (c, t) => { shFloor(c, t); swipeLabel(c, t, shK.may, 190, 118, 'MAY 2026', { size: 52, seed: 5180 }); }, ppl: SH_PPL },
  // top-down on a desk; a jolt as the giant cheque lands
  cheque_h: { mv: MOVE.shake([1.05, 960, 540], { hits: [[shK.cLand, 5]] }), draw: shDesk },
  // the whole floor again, a slow rise, hand-held, a jolt on the hit; the host on his stool outside the scene, right
  value_965: { mv: { a: [1.0, 960, 540], b: [1.03, 960, 528], hand: 1.4, hits: [[shK.hit + 0.02, 6]] }, draw: shValueView, host: true, ppl: SH_PPL },
  // the release on a desk, a slow push
  press_h: { mv: MOVE.push([1.13, 960, 603]), draw: shPress },   // final-watch fix 1 Dec: a touch tighter so the desk's top edge is out of frame (it ran behind the counter)
  // the dial on the wall, a jolt as the needle slams in
  dial_47: { mv: MOVE.shake([1.0, 960, 540], { hits: [[shK.dSlam, 7]] }), draw: shDial },
  // down the aisle, a slow push toward the door
  trillion_door: { mv: { a: [1.0, 960, 560], b: [1.1, 960, 500] }, draw: shDoor, ppl: () => SH_AT.map(a => { const P = shAisleP(a); return P2(P.x, P.y, P.H, a[0]); }) } });

// ---------- the counter: a coral ring + sparkle round the new $965,000,000,000 on the hit, KEPT to the part's end (K and Part 6 open with it) ----------
const shStar = (c, x, y, r, sd) => mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, PB.marigold, { seed: sd, dx: 1, dy: 1, lw: 2.4 });
function shSpark(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.7) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) shStar(c, x, y, r * s, 5360 + i); }); }
LEDGER_FX.push((c, t) => { circleOn(c, t, shK.hit, LEDX_18, 146, 204, 44, { seed: 5181, lw: 7 });
  shSpark(c, t, shK.hit + 0.08, [[LEDX_18 - 212, 106, 22], [LEDX_18 + 186, 100, 14], [LEDX_18, 214, 18]]); });

// ---------- sounds: every visible action, nothing else ----------
// Bed: the trading floor's crowd at -38 (A's level), ONE bed from the slide in through trillion_door (the cheque, the release and the dial are on
// the same floor; the aisle is the floor); it ends at the page turn to the clue page.
BEDS.push(['crowd-talking', V0('slide:board_h'), V1('trillion_door'), bedGain('crowd-talking', -38)]);
// Big beat: $965B at shK.hit (219.38, in the gap after "billion." 219.32 -> 219.85): the last tile lands, 'service-bell' + 'coin-bag-touch'
// with a dry low 'drum-impact-subtle', the camera jolt, the ring's marker squeak, a 'coins-clink' and a sparkle tail.
EVENT_BLOCKS.push((add, ev, S) => { const K = shK, v9 = V0('value_965');
  // board_h: tfN looks up, tf1 up, tf2 nods, the TV line leaps, tf4 up; typing; the gag 8 dB under (grab, lob, into the bin, the wobble,
  // tf3's fist-pump + a quiet mm-hmm); MAY 2026
  add(K.nUp + 0.02, 'sweep-small', -28); add(K.i1 + 0.04, 'sweep-small', -30); ev.push(...reactEvents([SH_R.tf2[0]]));
  add(K.tv, 'pop-explainer', -24); add(K.f4 + 0.04, 'sweep-small', -30);
  ev.push(...busyEvents('type', V0('board_h'), K.i1, 51, { gain: -33 }), ...busyEvents('type', K.i1 + 1.7, V1('board_h'), 51, { gain: -34 }), ...busyEvents('type', V0('board_h'), K.f4, 54, { gain: -34 }));
  add(K.gGrab, 'paper-flick', -32); add(K.gThrow, 'quick-swoosh-accent', -32); add(K.gIn, 'paper-slide', -32); add(K.gIn + 0.02, 'metal-tap-pin', -34);
  add(K.gYes + 0.08, 'sweep-small', -32); ev.push(...voxEvents([['nod', K.gYes + 0.15]], 'm', -32));
  add(K.ph0 + 0.05, 'lock-tap', -30); add(K.ph0 + 0.1, 'quick-swoosh-accent', -36); add(K.phD + 0.32, 'lock-tap', -30);   // tf1's handset up / back on its cradle
  add(K.g4 + 0.02, 'sweep-small', -32); add(K.g4n + 0.04, 'sweep-small', -36);   // tf4's glance up + her nod (no vox: no narration gap here)
  add(K.may, S.badge, -14);
  // cheque_h: the slide in, the landing, the mug shoved + the slop, the amount writes, the ring, the lift off
  add(K.cIn, 'paper-slide', -12); add(K.cLand, 'drum-impact-subtle', -26); add(K.cLand + 0.02, 'paper-flick', -18);
  add(K.cLand - 0.04, 'coin-slide', -26); add(K.cLand + 0.06, 'splash-small', -30);
  add(K.amt, S.write, -14); add(K.amt + 0.06, 'coins-clink', -22); add(K.ring, S.write, -18);   // lift cues removed (cheque stays on the desk)
  // value_965: the host + stool spring up, the stool steps, his marker; the traders look up; every tile flaps, the slot spin under the spinning
  // tiles, each landing; THE HIT; the reactions; the host's cheer-hop and his sink
  add(v9 + 0.04, 'whoosh-air', -12); add(v9 + 0.22, 'wood-porch-step', -24); add(v9 + SH_HO.climb + SH_HO.cDur, 'wood-porch-step', -20);
  add(v9 + SH_HO.wr, S.write, -14); add(v9 + SH_HO.wr + 0.7, S.write, -18);
  add(K.look + 0.02, 'sweep-small', -28); add(K.fs + 0.06, 'sweep-small', -30);
  for (let i = 0; i < 10; i++) if (!SH_LAND[i]) add(K.fs + i * 0.06, 'key-single', -22 - (i % 3));
  add(K.fs + 0.3, 'slot-machine-wheel', -24); add(K.l4 + 0.1, 'slot-machine-wheel', -26); add(K.l4, 'key-single', -18); add(K.l5, 'key-single', -18);
  add(K.hit, 'service-bell', -12); add(K.hit, 'coin-bag-touch', -14); add(K.hit, 'drum-impact-subtle', -12); add(K.hit, 'key-single', -18);
  add(K.hit + 0.02, S.write, -18); add(K.hit + 0.15, 'coins-clink', -22); add(K.hit + 0.3, 'sparkle-magic', -24);
  ev.push(...reactEvents([SH_R.tf3[2]]), ...voxEvents([SH_R.tf3[2]], 'm'), ...reactEvents([SH_R.tf2[2], SH_R.tf4[2]]), ...reactEvents([SH_R.tfN[2]]), ...voxEvents([SH_R.tfN[2]], 'm'));
  add(K.hit + 0.04, 'sweep-small', -26); add(v9 + SH_HO.out, 'sweep-small', -26);
  // press_h: the sheet slides up, the header writes, the lines type in, the highlighter, the arrow
  add(K.pIn, 'paper-slide', -14); add(K.pIn + 0.3, 'paper-flick', -22); add(K.pHead, S.write, -14);
  for (let i = 0; i < 7; i += 2) add(K.pLines + i * 0.1, 'typewriter-soft', -24); add(K.pHi, 'marker-line', -18); add(K.pArr, 'marker-line', -18);
  // dial_47: the needle revs + swings, the slam (a dry lock), $47B, the tag
  add(K.dSwing, 'dial-knob-spin', -22); add(K.dSlam, 'gear-metal-lock', -16); add(K.dSlam, 'drum-impact-subtle', -22);
  ev.push(...cueEvents([{ t: K.c47 }])); add(K.dTag, S.badge, -14);
  // trillion_door: the sign drops + swings on its chains, each footprint, the lamp clicks on, the door's glow
  add(K.sign, 'keys-moving', -24); add(K.sign + 0.05, 'magic-glitter', -32); add(K.sign + 0.12, 'sweep-small', -32);   // the sign swings on its chains + its glint; the near traders look up
  SH_AT.forEach(([, , , sd]) => ev.push(...busyEvents('type', V0('trillion_door'), V1('trillion_door'), sd, { gain: -38 })));
  K.fpT.forEach(t0 => { add(t0, 'wood-porch-step', -24); add(t0 + 0.12, 'wood-porch-step', -27); });
  add(K.lamp, 'light-switch', -18); add(K.lamp + 0.05, 'sparkle-magic', -30); });
