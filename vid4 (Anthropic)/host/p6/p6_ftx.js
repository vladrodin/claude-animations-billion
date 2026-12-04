// Part 6 block L: FTX (slide:orange_tag .. two_tags_end), script shot a6_ftx ({aim: intrigue}, HOST deadpan, @host: off). Edit ONLY this file
// for these views; every top-level name starts with fx. No people, no host, no gag, no emotion sounds. No bed (the dark exchange is empty).
//   orange_tag    close, hand-held, Part 2-4's dark exchange (exchangeView state 'dark', door taped BANKRUPT): a small ORANGE tag (FTX's slice
//                 colour, with the slice drawn on it) drops in on a string on "FTX's"; $500M IN writes on "five", $1.3B OUT on "million?".
//   estate_cart   medium pan on the dark floor: Part 4's cash cart (p4_estate.js esCart look: deck, three stacks of bundles, the ~$1.3 BILLION card)
//                 stands on the floor; SOLD slaps on the floor on "Sold", a rope from off the right snaps taut and the cart rolls slowly out of
//                 frame right; 2024 tag on "2024".
//   value_now     close, hand-held on THE tower's board (towerView time 'grey', board '$82.78', the $83 sticker ripped at one corner (peel ~0.94 + K's glass patch), as K left it):
//                 the peeled corner flutters, a coral loop round $82.78 + LOW on "low", the corner flutters again on "Anthropic".
//   two_tags_end  wide, the dark exchange: the tiny $18 BILLION tag (p5_seriesG.js sgTag look) hangs left; the giant $1.5 TRILLION tag drops in on
//                 "over"; ×80+ writes between them on "eighty", an arrow draws small -> giant on "times"; a loop round the small tag on "price",
//                 2023 tag on "2023."; BIG BEAT: the giant tag jolts down on its string (camera hit) just after "2023." (see FX.beat).

// ---------- the voice: every time below comes from these words ----------
const fxV = { o: V0('orange_tag'), e: V0('estate_cart'), v: V0('value_now'), w: V0('two_tags_end') };
const fxFtx = wd("FTX's", fxV.o - 0.3), fxFive = wd('five', fxFtx[1]), fxMil = wd('million', fxFive[1]);
const fxSold = wd('Sold', fxV.e - 0.05), fxY24 = wd('2024', fxSold[1]);
const fxLow = wd('low', fxV.v - 0.05), fxAnt = wd('Anthropic', fxLow[1]);
const fxOver = wd('over', fxV.w - 0.05), fxEighty = wd('eighty', fxOver[1]), fxTimes = wd('times', fxEighty[1]), fxPrice = wd('price', fxTimes[1]), fxY23 = wd('2023', fxPrice[1]);
const FX = {
  tagIn: fxFtx[1] - 0.3, in500: fxFtx[1] - 0.14, out13: fxFtx[1] + 0.06,
  soldAt: fxSold[1] + 0.03, pull: fxSold[1] + 0.2, gone: V1('estate_cart') - 0.22, y24: fxY24[1] + 0.02,
  flap1: fxV.v + 0.08, lowAt: fxLow[1] + 0.03, flap2: fxAnt[1] + 0.05,
  bigIn: fxOver[1] + 0.08, x80: fxEighty[1] + 0.01, arrow: fxTimes[1] + 0.02, loop: fxPrice[1] + 0.02, y23: fxY23[1] + 0.02,
  // the big beat wants ~0.45 s after "2023." ends, but the view ends 0.15 s after it: capped inside the view (hand-back: a pause is needed)
  beat: Math.min(fxY23[2] + 0.45, V1('two_tags_end') - 0.12) };
const fxLv = (f, at) => voxGain(f, at);
const FX_OR = hexMix(PB.coral, PB.marigold, 0.42), FX_SLICE = hexMix(PB.coral, PB.ink, 0.12);
const FX_EX = { state: 'dark', taped: true };                                   // Part 2-4's dark floor (Part 4: no chair, door taped BANKRUPT)

// a faint light from the ceiling on a hanging thing (the only light in the dark room)
function fxCone(c, x, y0, xa, xb, y1, a = 0.08) { c.save(); c.globalAlpha = a; c.fillStyle = '#FFF6D8'; c.beginPath(); c.moveTo(x - 30, y0); c.lineTo(x + 30, y0); c.lineTo(xb, y1); c.lineTo(xa, y1); c.closePath(); c.fill(); c.restore(); }

// ---------- orange_tag: the FTX tag (priceTag / sgTag shape, FTX's orange, the slice drawn on it) ----------
const FX_OT = { x: 760, y: 250, s: 2.2, seed: 6500 };
function fxOrTag(c, t) { const d = t - FX.tagIn; if (d < 0) return; const T = FX_OT, s = T.s, drop = (1 - springIn(d * 1.15)) * (T.y + 150 * s + 60), hy = T.y + 30 * s - drop;
  const rot = 0.2 * Math.exp(-2.6 * d) * Math.sin(d * 8) + 0.02 * Math.sin(twos(t) * 1.4);
  mshape(c, p => { p.moveTo(T.x, ROOM.top - 10); p.lineTo(T.x, hy); }, null, { seed: T.seed, lw: 2.4 });
  c.save(); c.translate(T.x, hy); c.rotate(rot);
  mshape(c, p => { p.moveTo(-50 * s, 26 * s); p.lineTo(-26 * s, 2 * s); p.lineTo(26 * s, 2 * s); p.lineTo(50 * s, 26 * s); p.lineTo(50 * s, 120 * s); p.lineTo(-50 * s, 120 * s); p.closePath(); }, FX_OR, { seed: T.seed + 1, dx: 2, dy: 1, lw: 2.8 });
  mshape(c, p => p.arc(0, 14 * s, 5 * s, 0, 7), null, { seed: T.seed + 2, lw: 2 });
  // the slice (Part 2's FTX slice, small): a wedge pointing up-left
  mshape(c, p => { p.moveTo(-6 * s, 52 * s); p.arc(-6 * s, 52 * s, 17 * s, -2.2, -0.9); p.closePath(); }, FX_SLICE, { seed: T.seed + 3, dx: 1, dy: 1, lw: 2.2 });
  writeOn(c, t, FX.in500, '$500M IN', 0, 82 * s, 15 * s, '#FFFFFF', { rate: 70, seed: T.seed + 4 });
  writeOn(c, t, FX.out13, '$1.3B OUT', 0, 108 * s, 15 * s, '#FFFFFF', { rate: 70, seed: T.seed + 5 });
  c.restore(); }
function fxOrange(c, t) { exchangeView(c, t, { near: cc => { fxCone(cc, FX_OT.x, 150, 560, 960, 930, 0.07); shadowE(cc, FX_OT.x, 922, 90, 10, 0.18); fxOrTag(cc, t); } }, FX_EX); }

// ---------- estate_cart: Part 4's cash cart (p4_estate.js esCart / esBundle, copied) rolls out of frame on a rope ----------
const FX_CART = { x: 520, deck: 822, w: 230, x1: 1930 };                       // clear floor left of the round table; wheels (914) a step nearer than its foot (912), above the room's lower edge (~930)
function fxBundle(c, x, y, sd, w = 74) { mshape(c, q => q.rect(x - w / 2, y - 16, w, 16), '#BFE6CF', { seed: sd, dx: 2, dy: 1, lw: 2.2 }); mshape(c, q => q.rect(x - 8, y - 17, 16, 18), PB.marigold, { seed: sd + 1, dx: 0, dy: 0, lw: 1.8 }); }
const fxCartX = t => { if (t < FX.pull) return FX_CART.x; const u = clamp((t - FX.pull) / (FX.gone - FX.pull)); return FX_CART.x - 10 * Math.sin(Math.PI * clamp(u * 6)) * (u < 0.17 ? 1 : 0) + (FX_CART.x1 - FX_CART.x) * u * u; };
const FX_STK = [[-62, 5], [10, 5], [80, 4]];
const fxWob = t => t < FX.pull ? 0 : -0.06 * Math.exp(-6 * (t - FX.pull)) * Math.sin(26 * (t - FX.pull));
function fxCart(c, t) { const tc = twos(t), x = fxCartX(tc); const { deck, w } = FX_CART, x0 = x - w / 2, roll = (x - FX_CART.x) / 18;
  shadowE(c, x, deck + 94, 140, 10, 0.25);
  // the rope: slack on the floor until the pull, then taut to off the right edge
  const rx = x0 + w, ry = deck - 14;
  if (tc < FX.pull) mshape(c, q => { q.moveTo(rx, ry); q.quadraticCurveTo(rx + 60, deck + 100, rx + 200, deck + 92); q.lineTo(2100, deck + 90); }, null, { seed: 6531, lw: 4, ink: '#C9A26B' });
  else { const k = Math.exp(-9 * (tc - FX.pull)) * Math.sin(40 * (tc - FX.pull)) * 10; mshape(c, q => { q.moveTo(rx, ry); q.quadraticCurveTo(rx + 400, ry - 4 + k, 2200, ry - 10); }, null, { seed: 6531, lw: 4, ink: '#C9A26B' }); }
  for (const wx of [x0 + 24, x0 + w - 24]) { mshape(c, q => q.arc(wx, deck + 74, 18, 0, 7), PT.slate, { seed: 6510 + (wx > x ? 1 : 0), dx: 1, dy: 1, lw: 2.4 });
    mshape(c, q => { for (let i = 0; i < 3; i++) { const a = roll + i * Math.PI / 3; q.moveTo(wx - Math.cos(a) * 14, deck + 74 - Math.sin(a) * 14); q.lineTo(wx + Math.cos(a) * 14, deck + 74 + Math.sin(a) * 14); } }, null, { seed: 6512, lw: 2 }); }
  mshape(c, q => q.rect(x0, deck, w, 20), '#8E949E', { seed: 6513, dx: 2, dy: 1, lw: 2.6 }); mshape(c, q => { q.moveTo(x0 + 24, deck + 20); q.lineTo(x0 + 24, deck + 56); q.moveTo(x0 + w - 24, deck + 20); q.lineTo(x0 + w - 24, deck + 56); }, null, { seed: 6514, lw: 4 });
  mshape(c, q => { q.moveTo(x0 + 4, deck); q.lineTo(x0 - 6, deck - 120); q.lineTo(x0 - 26, deck - 124); }, null, { seed: 6515, lw: 7 });   // the push handle (left)
  const wb = fxWob(tc); FX_STK.forEach(([dx, n], i) => { c.save(); c.translate(x + dx, deck); c.rotate(wb * (i % 2 ? -1 : 1)); for (let j = 0; j < n; j++) fxBundle(c, 0, -j * 16, 5320 + i * 12 + j * 2, 64); c.restore(); });
  fxBundle(c, x + 10, deck - 5 * 16 - 1, 5360, 64);                             // Part 4's last bundle (slapped on top in cash_stack)
  at(c, x + 2, deck - 152, 1, q => { q.rotate(wb * 0.6); mshape(q, p => { p.moveTo(0, 30); p.lineTo(0, 64); }, null, { seed: 5361, lw: 3 });
    mshape(q, p => rrect(p, -78, -40, 156, 72, 10), '#FFF6D8', { seed: 5362, dx: 2, dy: 1, lw: 3 }); tildeMark(q, -56, -18, 22, 32, PB.coral, 1);
    mtext(q, '$1.3', 10, -6, 32, PB.coral, { seed: 5363 }); mtext(q, 'BILLION', 0, 24, 24, PB.coral, { seed: 5364 }); }); }
function fxEstate(c, t) { exchangeView(c, t, { near: cc => fxCart(cc, t) }, FX_EX);
  // on the sketchbook page under the room (the camera sits low enough to show a strip of it); both stay inside the frame all through the pan
  cue(c, t, FX.soldAt, 'SOLD', 560, 992, { size: 64, seed: 6540 });
  swipeLabel(c, t, FX.y24, 800, 996, '2024', { size: 40, seed: 6541 }); }

// ---------- value_now: THE tower's board in grey November light, '$82.78', the $83 sticker peeled at one corner (K's end) ----------
// K's end (p6_slide.js slPeel after the hit): peel ~0.94 with a slow flutter 0.90-0.98; on each gust the corner slaps down a little and lifts back
const FX_PEEL = 0.94;
const fxFlap = t => { let k = 0; for (const f of [FX.flap1, FX.flap2]) if (t >= f) k += 0.16 * Math.exp(-5 * (t - f)) * Math.abs(Math.sin(24 * (t - f))); return k; };
const fxPeel = t => clamp(FX_PEEL + 0.04 * Math.sin(ptw(t) * 5.3) - fxFlap(twos(t)));
// K's slRipGlass, copied: the kit fills the sticker 7,5 px off its outline, so coral still shows past the cut corner; paint the glass back there
function fxRipGlass(c, t) { const p = fxPeel(t); if (p < 0.2) return;
  at(c, 1150, 640, 1, q => { q.rotate(-0.12); mshape(q, r => { r.moveTo(90.5, 40 - 50 * p); r.lineTo(98, 40 - 50 * p + 5); r.lineTo(98, 46); r.lineTo(90 - 50 * p + 6, 46); r.lineTo(90 - 50 * p, 40.5); r.closePath(); }, '#AFC3D1', { seed: 1730, dx: 0, dy: 0, line: false }); }); }
function fxBoard(c, t) { towerView(c, t, { far: cc => fxRipGlass(cc, t) }, { time: 'grey', extras: false, board: '$82.78', sticker: '$83', peel: fxPeel(t) });
  circleOn(c, t, FX.lowAt, 960, 355, 290, 82, { seed: 6550, lw: 7 });
  cue(c, t, FX.lowAt + 0.12, 'LOW', 820, 580, { size: 52, seed: 6551 }); }

// ---------- two_tags_end: the tiny $18 BILLION tag (2023) and the giant $1.5 TRILLION tag (p5_seriesG.js sgTag, copied) ----------
const FX_TO = { x: 560, y: 520, s: 0.9, top: ['$18', 'BILLION'], seed: 6560 }, FX_TN = { x: 1180, y: 200, s: 3.3, top: ['$1.5', 'TRILLION'], seed: 6566 };
function fxTag(c, t, t0, T, jolt = 0) { const d = t - t0; if (d < 0) return; const s = T.s, drop = (1 - springIn(d * 1.15)) * (T.y + 150 * s + 60), hy = T.y + 30 * s - drop + jolt, rot = 0.2 * Math.exp(-2.6 * d) * Math.sin(d * 8);
  mshape(c, p => { p.moveTo(T.x, ROOM.top - 10); p.lineTo(T.x, hy); }, null, { seed: T.seed, lw: 2.4 });
  c.save(); c.translate(T.x, hy); c.rotate(rot);
  mshape(c, p => { p.moveTo(-50 * s, 26 * s); p.lineTo(-26 * s, 2 * s); p.lineTo(26 * s, 2 * s); p.lineTo(50 * s, 26 * s); p.lineTo(50 * s, 120 * s); p.lineTo(-50 * s, 120 * s); p.closePath(); }, '#FFF6D8', { seed: T.seed + 1, dx: 2, dy: 1, lw: 2.8 });
  mshape(c, p => p.arc(0, 14 * s, 5 * s, 0, 7), null, { seed: T.seed + 2, lw: 2 });
  mtext(c, T.top[0], 0, 72 * s, 36 * s, PB.coral, { seed: T.seed + 3 }); mtext(c, T.top[1], 0, 104 * s, 19 * s, PB.ink, { seed: T.seed + 4 }); c.restore(); }
// the beat: the giant tag drops a notch on its string and bounces
const fxJolt = t => t < FX.beat ? 0 : 30 * (1 - Math.exp(-14 * (t - FX.beat)) * Math.cos(18 * (t - FX.beat)));
function fxTwo(c, t) { exchangeView(c, t, { near: cc => { fxCone(cc, FX_TO.x, 150, 470, 650, 930, 0.05); fxCone(cc, FX_TN.x, 150, 920, 1440, 930, 0.07);
      fxTag(cc, t, fxV.w - 3, FX_TO); fxTag(cc, t, FX.bigIn, FX_TN, fxJolt(twos(t))); } }, FX_EX);
  cue(c, t, FX.x80, '×80+', 810, 650, { size: 80, style: 'write', seed: 6570 });
  if (t >= FX.beat) { const d = t - FX.beat; c.save(); c.globalAlpha = clamp(1 - d / 0.35); c.strokeStyle = PB.ink; c.lineWidth = 5; c.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3, r0 = 210 + 60 * E(d / 0.3); c.beginPath(); c.moveTo(1180 + Math.cos(a) * r0, 540 + Math.sin(a) * r0); c.lineTo(1180 + Math.cos(a) * (r0 + 26), 540 + Math.sin(a) * (r0 + 26)); c.stroke(); } c.restore(); }
  drawOn(c, t, FX.arrow, [[650, 716], [985, 716], [958, 700], [985, 716], [958, 732]], { dur: 0.3, col: PB.ink, lw: 5 });
  circleOn(c, t, FX.loop, FX_TO.x, 610, 72, 78, { seed: 6571, lw: 6 });
  swipeLabel(c, t, FX.y23, 500, 815, '2023', { size: 40, seed: 6572 }); }

// ---------- the views ----------
Object.assign(VIEWS, {
  orange_tag: { mv: { a: [2.0, 760, 430], b: [2.06, 760, 424], hand: 0.8 }, draw: fxOrange },
  estate_cart: { mv: { a: [1.5, 860, 700], b: [1.5, 1010, 700] }, draw: fxEstate },
  value_now: { mv: { a: [2.0, 960, 470], b: [2.05, 960, 474], hand: 1.0 }, draw: fxBoard },
  two_tags_end: { mv: { a: [1.0, 960, 540], b: [1.05, 930, 540], hits: [[FX.beat, 8]] }, draw: fxTwo } });

// ---------- sounds (one per visible action) ----------
EVENT_BLOCKS.push((add, ev, S) => {
  // orange_tag: the tag drops in on its string, the two lines write on
  add(FX.tagIn, 'whoosh-air', -24); add(FX.tagIn + 0.1, 'paper-flick', -18); add(FX.in500, S.write, -16); add(FX.out13, S.write, -16);
  // estate_cart: SOLD slaps, the rope snaps taut, the cart jolts and its wheel squeaks as it rolls off, the 2024 tag
  ev.push(...cueEvents([{ t: FX.soldAt, kind: 'slap' }])); add(FX.pull, 'whoosh-air', -26); add(FX.pull + 0.02, 'coins-clink', -24);
  for (const k of [0.45, 0.72, 0.9]) add(FX.pull + (FX.gone - FX.pull) * k, 'creak-door-wind', -32);
  add(FX.y24, S.pop, -12);
  // value_now: the peeled corner flutters in the wind (twice), the loop and LOW on "low"
  for (const f of [FX.flap1, FX.flap2]) { add(f, 'short-wind-swoosh', -30); add(f + 0.04, 'paper-flick', -26); }
  add(FX.lowAt, S.write, -16); ev.push(...cueEvents([{ t: FX.lowAt + 0.12, kind: 'slap' }]));
  // two_tags_end: the giant tag drops in, ×80+ writes, the arrow, the loop, 2023, THE BEAT
  add(FX.bigIn, 'quick-swoosh-accent', -18); add(FX.bigIn + 0.1, 'wood-hard-hit', -22); add(FX.x80, S.write, -14); add(FX.arrow, S.write, -18);
  add(FX.loop, S.write, -18); add(FX.y23, S.pop, -12);
  add(FX.beat, 'drum-impact-subtle', -8); add(FX.beat, 'wood-hard-hit', -16); add(FX.beat + 0.01, 'paper-flick', -18); });
