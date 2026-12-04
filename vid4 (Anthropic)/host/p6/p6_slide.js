// Part 6 block K: SLIDE (tower_grey .. analyst_signs), script shot a6_slide ({aim: sting}, {persona: even-handed}, {joke: understatement}),
// Kai's final voice v2.3. Edit ONLY this file for these views; every top-level name starts with sl.
// THE tower in grey daylight (towerView, time 'grey'), NOVEMBER 24, 2026, five days after the debut. The world of the block (page coordinates):
//   the board     the kit's wrap board (700, 300, 520 x 110, 8 cells) passed BLANK; every tile is drawn here (slBoard, J's czBoard approach:
//                 the kit's flipBoard shows the NEW text before its tiles flip): ' $97.17 ' (J's end) -> ' $82.78 ' (cells 1-6 = what the kit draws
//                 for L's '$82.78'), tiles in the kit's unlit grey-day colour #E9D9A8.
//   the sticker   the $83 sticker stays on the glass (kit spot 1150, 640); its corner lifts a hair on "debut" and RIPS up (peel 0.94) on the hit,
//                 then flutters in the wind (peel ~0.94, kept to the part's end: L's value_now shows it).
//   the square    the party is over: confetti left on the pavement, a coral balloon tied to a bollard (560, 885) that sags and drops on
//                 "last."; a street sweeper (slSw, generic, block-local) at 1700, 905 facing left sweeps confetti (seen in the wides only).
// Views:
//   tower_grey    wide, hand-held (HARD CUT from J's office): board $97.17, the sticker on; a gust tumbles confetti across, the sweeper sweeps,
//                 the balloon deflates and sinks to the pavement on "last.".
//   calendar_5    a desk calendar (p6.js deskCal) tears off five pages 19 -> 24 (NOV 2026); the torn pages fly off; NOVEMBER 24, 2026 on "November".
//   board_82      close on the board, hand-held: tiles flip from "under", the last spins; the sticker corner twitches on "debut"; ~0.45 s after
//                 "price." the last tile lands '8' and the sticker rips up at one corner (THE BIG BEAT: a flat flap + a rip, with a jolt).
//   value_15t     the tower wide again (a clear size change); host B pop-up LEFT, cringe/wince as the counter lifts to $1,500,000,000,000
//                 (p6.js LED, host: wince); K circles it (kept to the part's end); he sinks before "Reports say".
//   sell_slip     insert on a desk: a stack of seven SELL slips fans out like cards on "Reports say"; 3,378,378 SHARES EACH on "each".
//   slip_value    closer on the fan (hand-held): $280 MILLION (with the drawn ~) on "two"; a ~$280M sticker pops onto each slip on "million
//                 dollars' worth"; the slips flutter after "shares.".
//   banks         medium, a panelled office: three bankers (generic, block-local) behind a long desk sign one slip each, in turn, from
//                 "planned"; PLANNED tag on "planned"; slB3 coughs into his fist after "debut." (quiet), the others glance; slB1 slides his slip in.
//   analyst_signs medium on the square (the board $82.78 and the peeled sticker behind): an1 an2 an3 (p6.js); an2 lifts a BUY card on
//                 "rates it a buy"; CANACCORD GENUITY · BROKER on "Canaccord"; an3's eyebrows go up at the board; an1 a deadpan nod.
// Bed: road-traffic over the tower views (one bed V0('tower_grey') .. V1('value_15t'), across the calendar insert; again over analyst_signs).

// ---------- the voice: every time below comes from these words ----------
const slBut = wd('But', V0('tower_grey') - 0.3), slLast = wd('last', slBut[1]);
const slOn = wd('On', V0('calendar_5') - 0.1), slNov = wd('November', slOn[1]), sl24 = wd('24th', slNov[1]);
const slUnder = wd('under', V0('board_82') - 0.5), slDebut = wd('debut', slUnder[1]), slPrice = wd('price', slDebut[1]);
const slHit = slPrice[2] + 0.45;                                                     // THE BIG BEAT: in the pause after "price." (before "That's")
const slReports = wd('Reports', V0('sell_slip') - 0.1), slEach = wd('each', slReports[1]);
const slTwo = wd('two', V0('slip_value') - 0.1), slMillion = wd('million', slTwo[1]), slShares = wd('shares', slMillion[1]);
const slPlanned = wd('planned', V0('banks') - 0.1), slDebut2 = wd('debut', slPlanned[1]);
const slCan = wd('Canaccord', V0('analyst_signs') - 0.3), slStill = wd('still', slCan[1]), slRates = wd('rates', slStill[1]), slBuy = wd('buy', slRates[1]);

// ---------- the square's people (generic, block-local) ----------
Object.assign(CAST, {
  slSw: { skin: '#C68A5E', hair: '#2B1E1A', top: '#8FD1B0', legs: '#3E3A52', hat: '#F26B5B' },
  slB1: { skin: '#F2C7A5', hair: '#3B2A22', top: '#3C4A6B', tie: '#F7B32B', legs: '#3C4A6B' },
  slB2: { skin: '#8D5A3B', hair: '#1E1717', top: '#2B2B33', tie: '#8FD1B0', legs: '#2B2B33' },
  slB3: { skin: '#E0A27E', hair: '#A39A92', top: '#5E7A9A', tie: '#F26B5B', legs: '#4A4A57' } });
Object.assign(CASTDEF, { slSw: { outfit: 'tee', hair: 'cap' }, slB1: { outfit: 'suit', hair: 'short', glasses: true },
  slB2: { outfit: 'suit', hair: 'bun', build: 'petite' }, slB3: { outfit: 'suit', hair: 'none', beard: true } });
Object.assign(SEED, { slSw: 6701, slB1: 6702, slB2: 6703, slB3: 6704 });
const slB = k => (CASTDEF[k].build ? { build: CASTDEF[k].build } : {});

// ---------- the board: ' $97.17 ' -> ' $82.78 ', tile by tile; the last tile spins and lands on the hit ----------
const SL_OLD = ' $97.17 ', SL_NEW = ' $82.78 ', SL_SPIN = 6, SL_STEP = 0.09, SL_FL = [2, 3, 5];
const SL_BD = { x: 700, y: 300, w: 520, h: 110, n: 8 }, SL_INK = '#E9D9A8';
function slBoard(c, t) { const B = SL_BD, tw = (B.w - 24) / B.n, th = B.h - 24, ty = B.y + 12, tt = ptw(t), s0 = slUnder[1];
  for (let i = 0; i < B.n; i++) { const tx = B.x + 12 + i * tw; let ch = SL_OLD[i], flap = -1;
    if (i === SL_SPIN) {
      if (tt >= s0 && tt < slHit) { const k = Math.floor((tt - s0) / 0.1), dd = tt - s0 - k * 0.1; ch = '3615920947'[k % 10]; if (dd < 0.05) flap = dd / 0.05; }
      else if (tt >= slHit) { const d = tt - slHit; ch = SL_NEW[i]; if (d < 0.1) flap = d / 0.1; } }      // the landing flap is quick: the 8 reads at once
    else { const j = SL_FL.indexOf(i); if (j >= 0) { const d = tt - (s0 + j * SL_STEP); ch = d < 0 ? SL_OLD[i] : SL_NEW[i]; if (d >= 0 && d < 0.2) flap = d / 0.2; } }
    c.save();
    if (flap >= 0) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * flap * 0.5, tw - 6, th * 0.5 * (1 - flap)); }
    else if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = SL_INK; c.fillText(ch, tx + tw / 2, ty + th * 0.8); }
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); } }
// the sticker's corner: a twitch on "debut", the rip on the hit, then it flutters in the wind (kept)
function slPeel(t) { if (t < slDebut[1]) return 0; let p = 0.08 * E((t - slDebut[1]) / 0.12);
  if (t >= slHit) { const d = t - slHit; p = 0.08 + 0.86 * clamp(d / 0.08) + 0.06 * Math.exp(-4 * d) * Math.sin(d * 22); if (d > 0.5) p += 0.04 * Math.sin(ptw(t) * 5.3); }
  return clamp(p); }
// the kit fills the sticker 7,5 px off its outline, so coral still shows past the cut corner: paint the glass back there (the rip reads)
function slRipGlass(c, t) { const p = slPeel(t); if (p < 0.2) return;
  at(c, 1150, 640, 1, q => { q.rotate(-0.12); mshape(q, r => { r.moveTo(90.5, 40 - 50 * p); r.lineTo(98, 40 - 50 * p + 5); r.lineTo(98, 46); r.lineTo(90 - 50 * p + 6, 46); r.lineTo(90 - 50 * p, 40.5); r.closePath(); }, '#AFC3D1', { seed: 1730, dx: 0, dy: 0, line: false }); }); }

// ---------- the square: confetti, the balloon, the sweeper ----------
const SL_CF = (() => { const r = rng(6720), a = []; for (let i = 0; i < 46; i++) { const x = 300 + r() * 1180; a.push([x, 795 + r() * 125, r() * 6, [PB.coral, PB.teal, PB.marigold, PB.lavender, PB.mint][i % 5]]); } return a; })();
const slBit = (c, x, y, a, col, s = 1) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.fillRect(-7 * s, -4 * s, 14 * s, 8 * s); c.restore(); };
function slConfetti(c, t) { for (const [x, y, a, col] of SL_CF) slBit(c, x, y, a, col);
  // tower_grey: a gust tumbles a few pieces across the pavement
  const g0 = V0('tower_grey') + 0.05; for (let k = 0; k < 7; k++) { const d = t - g0 - k * 0.07; if (d < 0 || d > 1.7) continue;
    slBit(c, 180 + 760 * d + k * 46, 868 - 60 * Math.abs(Math.sin(d * 4 + k)) - k * 6, d * 9 + k, [PB.coral, PB.teal, PB.marigold, PB.lavender][k % 4], 1.1); } }
const SL_BL = { x: 560, y: 885 }, slDefl = slLast[1] + 0.08;
function slBalloon(c, t) { const { x, y } = SL_BL, tt = ptw(t), d = t - slDefl, u = E(clamp((d - 0.15) / 0.6));
  mshape(c, q => q.rect(x - 16, y - 70, 32, 70), '#8A8F99', { seed: 6710, dx: 2, dy: 1 }); mshape(c, q => q.ellipse(x, y - 70, 18, 7, 0, 0, 7), '#A8ADB6', { seed: 6711, dx: 1, dy: 1, lw: 2 });
  const jit = d > 0 && d < 0.4 ? Math.sin(d * 60) * 10 * (1 - d / 0.4) : 0, r = lerp(46, 30, E(clamp(d / 0.5)));
  const bx = lerp(x + 30 + 8 * Math.sin(tt * 1.6), x + 100, u) + jit, by = lerp(570 + 6 * Math.sin(tt * 2.1), 842, u);
  const rx = r * lerp(1, 1.3, u), ry = r * lerp(1.15, 0.68, u), kx = bx - 4 * u, ky = by + ry, sx = x, sy = y - 72;
  mshape(c, q => { q.moveTo(sx, sy); q.quadraticCurveTo(lerp(sx + 12, sx + 130, u), lerp((sy + ky) / 2, sy + 34, u), kx, ky); }, null, { seed: 6712, lw: 2.4 });
  mshape(c, q => q.ellipse(bx, by, rx, ry, 0, 0, 7), PB.coral, { seed: 6713, dx: 2, dy: 1 });
  if (u < 0.5) { c.save(); c.globalAlpha = 0.7 * (1 - u * 2); c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(bx - rx * 0.4, by - ry * 0.4, rx * 0.16, ry * 0.24, -0.5, 0, 7); c.fill(); c.restore(); }
  if (u > 0.3) hair(c, q => { q.moveTo(bx - rx * 0.5, by - ry * 0.1); q.lineTo(bx - rx * 0.1, by + ry * 0.2); q.moveTo(bx + rx * 0.1, by - ry * 0.4); q.lineTo(bx + rx * 0.45, by); }, 6714, { lw: 2 }); }
const SL_SW = { x: 1700, y: 905, H: 420, f: -1 };
const slSwPh = t => (twos(t) - V0('tower_grey') - 0.2) / 0.8;                         // one sweep a 0.8 s, forward push at phase .25
const slSwT = (a, b) => { const out = []; for (let k = 0; ; k++) { const s = V0('tower_grey') + 0.2 + (k + 0.25) * 0.8; if (s > b) break; if (s >= a) out.push(s); } return out; };
function slSwO(t) { const s = Math.sin(slSwPh(t) * Math.PI * 2), { x, y, H, f } = SL_SW;
  const bot = [x + f * (165 + 45 * s), y - 4], top = [x + f * 34, y - 0.62 * H], P = u => [lerp(top[0], bot[0], u), lerp(top[1], bot[1], u)];
  const o = { x, y, H, f, expr: 'deadpan', look: 0.4, rot: 0.015 * s * f };
  reachPose('slSwL', o, 'l', P(0.4), 'fist', 'hang'); reachPose('slSwR', o, 'r', P(0.18), 'fist', 'slSwL'); return { o: { ...o, pose: 'slSwR' }, top, bot }; }
function slSweeper(c, t) { if (!castOn('slSw')) return; const { o, top, bot } = slSwO(t);
  for (let k = 0; k < 6; k++) slBit(c, bot[0] - 40 - k * 9, bot[1] - 4 - (k % 2) * 6, k * 1.3, [PB.coral, PB.teal, PB.marigold][k % 3]);   // the little heap he pushes
  who(c, 'slSw', o, t);                                                                 // the handle runs in front of him, through both fists
  mshape(c, q => capsule(q, top[0], top[1] - 12, bot[0], bot[1] - 22, 5, 5), PT.woodDk, { seed: 6730, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(bot[0] - 44, bot[1]); q.lineTo(bot[0] - 30, bot[1] - 26); q.lineTo(bot[0] + 30, bot[1] - 26); q.lineTo(bot[0] + 44, bot[1]); q.closePath(); }, PT.box, { seed: 6731, dx: 2, dy: 1, lw: 2.4 }); }
const slSwPpl = () => [P2(SL_SW.x, SL_SW.y, SL_SW.H, 'slSw')];
const SL_O = { time: 'grey', board: '        ', sticker: '$83', extras: false };
function slSquare(c, t, near) { towerView(c, t, { far: cc => { slBoard(cc, t); slRipGlass(cc, t); }, near: cc => { slConfetti(cc, t); slBalloon(cc, t); slSweeper(cc, t); if (near) near(cc); } }, { ...SL_O, peel: slPeel(t) }); }

// ---------- calendar_5: the desk calendar tears off five pages, 19 -> 24 ----------
const SL_CAL = { x: 696, y: 262, s: 2.4 }, SL_DAYS = ['19', '20', '21', '22', '23', '24'];
const slFlipT = k => V0('calendar_5') + 0.1 + k * 0.1, SL_FD = 0.16, slCalLand = slFlipT(4) + SL_FD;
function slDesk(c, seed) { deskTop(c, '#D6CDBD', seed);
  mshape(c, q => q.arc(330, 760, 62, 0, 7), '#FFFFFF', { seed: seed + 5, dx: 2, dy: 1 }); mshape(c, q => q.arc(330, 760, 44, 0, 7), '#7A5236', { seed: seed + 6, dx: 0, dy: 0, lw: 2 });
  mshape(c, q => capsule(q, 1500, 840, 1660, 800, 8, 8), PB.teal, { seed: seed + 7, dx: 1, dy: 1, lw: 2.4 }); }
function slCal(c, t) { const { x, y, s } = SL_CAL, w = 220 * s, h = 210 * s, sd = 6750, ph = h - 52 * s; let i = 0, fr = 0;
  for (let k = 0; k < 5; k++) { const p = (t - slFlipT(k)) / SL_FD; if (p >= 1) i = k + 1; else if (p > 0) { fr = p; break; } }
  deskCal(c, x, y, s, 'NOV 2026', SL_DAYS[fr > 0 ? i + 1 : i], { seed: sd, size: 80 });
  if (fr > 0) { const hg = ph * Math.cos(fr * Math.PI);                                 // the old page lifting up over the binding (p6_pentagon.js pnCal)
    if (hg > 0) { mshape(c, q => q.rect(x, y + 52 * s, w, hg), '#FFFFFF', { seed: sd + 9, dx: 1, dy: 1, lw: 2.6 });
      if (hg > 30) { c.save(); c.translate(0, y + 52 * s); c.scale(1, hg / ph); mtext(c, SL_DAYS[i], x + w / 2, 98 * s, 80 * s, null, { seed: sd + 8 }); c.restore(); } }
    else mshape(c, q => q.rect(x, y + 52 * s + hg, w, -hg), '#F4EEDD', { seed: sd + 9, dx: 1, dy: 1, lw: 2.6 }); }
  // the torn pages fly off to the right and down (below the counter's corner), tumbling, and fall out of frame
  for (let k = 0; k < 5; k++) { const d = t - slFlipT(k) - SL_FD; if (d < 0 || d > 1.4) continue;
    const px = x + w / 2 + 40 + 760 * d + k * 30, py = y + 52 * s + ph / 2 - 120 * d + 800 * d * d, rot = 0.4 + d * (3 + k * 0.4);
    at(c, px, py, 0.9, q => { q.rotate(rot); mshape(q, p => p.rect(-w / 2, -ph / 2, w, ph), '#FFFFFF', { seed: sd + 20 + k, dx: 1, dy: 1, lw: 2.6 });
      mtext(q, SL_DAYS[k], 0, 30 * s, 80 * s, '#B9AE99', { seed: sd + 30 + k }); }); } }
function slCalView(c, t) { slDesk(c, 6740); slCal(c, t); swipeLabel(c, t, slNov[1], 150, 210, 'NOVEMBER 24, 2026', { size: 52, seed: 6741 }); }

// ---------- sell_slip / slip_value: seven SELL slips fan out like cards on a desk ----------
const SL_PV = [960, 1280], SL_R = 700, SL_ANG = i => (i - 3) * 0.24;   // each slip's left part shows past the next: its number and sticker sit there
const slFanT = i => slReports[1] + 0.1 + i * 0.14, slTagT = i => slMillion[1] + 0.03 + i * 0.15, slFlutT = slShares[2] + 0.1;
function slSlip(c, t, cx, cy, rot, i, tags) { const sd = 6800 + i * 10; at(c, cx, cy, 1, q => { q.rotate(rot);
    mshape(q, p => p.rect(-110, -150, 220, 300), '#FFFFFF', { seed: sd, dx: 3, dy: 2, lw: 2.6 });
    mshape(q, p => p.rect(-110, -150, 220, 56), PB.coral, { seed: sd + 1, dx: 2, dy: 1, lw: 2.4 });
    mtext(q, 'SELL', 0, -108, 38, '#FFFFFF', { seed: sd + 2 });
    mtext(q, '3,378,378', -22, -40, 32, null, { seed: sd + 3 }); mtext(q, 'SHARES', -22, -4, 26, PB.teal, { seed: sd + 4 });
    [40, 66].forEach((ly, j) => mshape(q, p => { p.moveTo(-90, ly); p.lineTo(j ? 20 : 50, ly); }, null, { seed: sd + 5 + j, lw: 2.2, ink: '#B9AE99' }));
    mshape(q, p => { p.moveTo(-10, 122); p.lineTo(90, 122); }, null, { seed: sd + 7, lw: 2.4 });
    if (tags) popIn(q, t, slTagT(i), -22, 84, cc => { mshape(cc, p => rrect(p, -78, -28, 150, 52, 12), PB.marigold, { seed: sd + 8, dx: 2, dy: 1, lw: 2.4 });
      tildeMark(cc, -66, 0, 22, 30, PB.ink, 1); mtext(cc, '$280M', 10, 11, 31, null, { seed: sd + 9 }); }, { rot: -0.04 }); }); }
function slFan(c, t, tags) { for (let i = 0; i < 7; i++) { const d = t - slFlutT, fl = d > 0 ? 0.035 * Math.exp(-3.5 * d) * Math.sin(d * 17 + i * 0.9) : 0;
    const a = SL_ANG(i) * snap(t, slFanT(i), 0.24) + fl + (tags ? 0.022 * Math.sin((t - slTwo[1]) * 1.5 + i * 0.35) * (i - 3) / 3 : 0); slSlip(c, t, SL_PV[0] + SL_R * Math.sin(a), SL_PV[1] - SL_R * Math.cos(a), a, i, tags); } }
function slSellView(c, t) { slDesk(c, 6790); slFan(c, t, false); cue(c, t, slEach[1], '3,378,378 SHARES EACH', 960, 270, { size: 64, seed: 6851 }); }
function slValueView(c, t) { slDesk(c, 6790); slFan(c, t, true); approxCue(c, t, slTwo[1], '$280 MILLION', 960, 330, { size: 64, seed: 6850 }); }

// ---------- banks: three bankers behind a long desk sign one slip each ----------
const SL_TB = { x0: 260, x1: 1660, back: 715, front: 765, bot: 900 };
const SL_BK = { slB1: [540, 1], slB2: [940, 1], slB3: [1380, -1] }, SL_BKO = ['slB1', 'slB2', 'slB3'];
const slSignT = i => slPlanned[1] + 0.02 + i * 0.33, slCough = slDebut2[2] + 0.05, slPush = slDebut2[2] + 0.75;
POSE.slCough = { l: [0.03, -0.17, 'fist'], r: [-0.03, 0.28, 'fist'] };              // the far hand up at the mouth (a cough into the fist)
const slSigPts = (sx, sy) => [...Array(13)].map((_, j) => [sx - 40 + j * 6.7, sy + 4 - Math.abs(Math.sin(j * 1.9)) * 9]);
function slBkSlip(k, t) { const [x, f] = SL_BK[k], sx0 = x + f * 100; return [k === 'slB1' ? slideTo(t, slPush, 0.3, sx0, sx0 + 90) : sx0, 741]; }
function slBkO(k, t) { const [x, f] = SL_BK[k], tc = twos(t), i = SL_BKO.indexOf(k), p = clamp((tc - slSignT(i)) / 0.5), [sx, sy] = slBkSlip(k, tc), P = slSigPts(sx, sy);
  const tip = P[Math.round(p * (P.length - 1))], cgh = k === 'slB3' ? clamp((tc - slCough) / 0.12) * (1 - clamp((tc - slCough - 0.6) / 0.15)) : 0;
  const gl = k !== 'slB3' && tc > slCough + 0.15 && tc < slCough + 0.95, o = { x, y: 910, H: 460, f, expr: k === 'slB2' ? 'thinking' : 'deadpan', look: gl ? 0.95 : 0.3, prop: penProp, ...slB(k) };
  const pt = k === 'slB1' && tc >= slPush ? [sx + 36, sy - 6] : [tip[0], tip[1] - 6];
  o.pose = reachPose('slBkA_' + k, o, 'r', pt, 'fist', 'hang'); if (cgh > 0) { o.pose2 = reachPose('slBkC_' + k, o, 'r', pt, 'fist', 'slCough'); o.pb = cgh; if (cgh > 0.5) o.expr = 'cringe'; }
  return { o, sx, sy, p, P }; }
function slBkSlipDraw(c, k, t) { const { sx, sy, p, P } = slBkO(k, t);
  mshape(c, q => { q.moveTo(sx - 58, sy - 14); q.lineTo(sx + 52, sy - 14); q.lineTo(sx + 60, sy + 16); q.lineTo(sx - 50, sy + 16); q.closePath(); }, '#FFFFFF', { seed: 6870 + SL_BKO.indexOf(k), dx: 2, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(sx - 58, sy - 14); q.lineTo(sx + 52, sy - 14); q.lineTo(sx + 54, sy - 6); q.lineTo(sx - 56, sy - 6); q.closePath(); }, PB.coral, { seed: 6874 + SL_BKO.indexOf(k), dx: 1, dy: 0, lw: 1.6 });
  if (p > 0) strokePart(c, P, p, PB.ink, 2.6); }
function slBanker(c, k, t) { const { o } = slBkO(k, t), h = handOf(k, o, 'r');                 // behind the desk: clipped above its back edge, but the writing hand
  c.save(); c.beginPath(); c.rect(0, 0, W, SL_TB.back); c.rect(h[0] - 36, SL_TB.back - 40, 72, 90); c.clip(); who(c, k, o, t); c.restore(); }   // reaches over the top
function slBanks(c, t) { roomShell(c, { wall: '#DDE3EA', floor: PT.lav, wallPat: 'panels', seed: 6860 });
  PROPS.frame(c, 790, 236, 260, 180, { chart: 'up', seed: 6861 }); PROPS.window(c, 1300, 300, 300, 260, { view: 'sky', seed: 6862 });
  const T = SL_TB; mshape(c, q => q.rect(T.x0 + 20, T.front, T.x1 - T.x0 - 40, T.bot - T.front), '#8A5A3B', { seed: 6863, dx: 4, dy: 2 });
  mshape(c, q => { q.moveTo(T.x0 + 40, T.back); q.lineTo(T.x1 - 40, T.back); q.lineTo(T.x1, T.front); q.lineTo(T.x0, T.front); q.closePath(); }, PT.wood, { seed: 6864, dx: 3, dy: 1 });
  for (const k of SL_BKO) slBkSlipDraw(c, k, t);
  for (const k of SL_BKO) slBanker(c, k, t);
  swipeLabel(c, t, slPlanned[1], 220, 265, 'PLANNED', { size: 52, seed: 6865 }); }
const slBkPpl = () => SL_BKO.map(k => P2(SL_BK[k][0], 910, 460, k));

// ---------- analyst_signs: an1 an2 an3 on the square; an2 lifts a BUY card ----------
const SL_AN = { an1: [190, 908, 440, 1], an2: [440, 905, 410, 1], an3: [1360, 910, 430, -1] }, SL_ANO = ['an1', 'an2', 'an3'];
const slRaise = slRates[1] + 0.03, SL_UP = [588, 520];
const SL_ANR = { an1: [['nod', slBuy[2] + 0.04, { expr: 'deadpan' }]], an2: [], an3: [['raise', slStill[1] - 0.05, { D: 1.3 }]] };
function slAnO(k, t) { const [x, y, H, f] = SL_AN[k]; return { x, y, H, f, expr: 'deadpan', look: 0.5, ...slB(k) }; }
function slCard(c, t, hx, hy, u) { const d = t - slBuy[1], kk = d > 0 && d < 0.6 ? 1 + 0.08 * Math.exp(-8 * d) * Math.cos(20 * d) : 1;
  at(c, hx, hy, kk, q => { q.rotate(lerp(1.5, -0.04, clamp(u))); q.scale(1, lerp(0.16, 1, clamp(u * 1.6)));   // edge-on at her side, it opens as it rises
    mshape(q, p => p.rect(-14, -104, 176, 112), '#FFFFFF', { seed: 6880, dx: 3, dy: 2 });
    if (u > 0.55) mtext(q, 'BUY', 74, -26, 60, PB.teal, { seed: 6881 }); }); }
function slAnalysts(c, t) { const tc = twos(t);
  for (const k of SL_ANO) { const o = slAnO(k, t);
    if (k === 'an2') { const u = Math.min(1.05, snap(tc, slRaise, 0.22)); o.pose2 = reachPose('slAnUp', o, 'r', SL_UP, 'fist', 'hang'); o.pb = u;
      if (castOn(k)) { const [hx, hy] = handOf(k, o, 'r'); slCard(c, t, hx, hy, u); } whoR(c, k, o, t, SL_ANR[k]); }   // card first: her fist holds its corner
    else whoR(c, k, o, t, SL_ANR[k]); }
  swipeLabel(c, t, slCan[1] + 0.02, 100, 215, 'CANACCORD GENUITY · BROKER', { size: 40, seed: 6890 }); }
const slAnPpl = () => SL_ANO.map(k => P2(SL_AN[k][0], SL_AN[k][1], SL_AN[k][2], k));

// ---------- the host: value_15t, B pop-up LEFT, cringe as the counter lifts (p6.js LED: host wince) ----------
Object.assign(HOSTS, {
  value_15t: { kind: 'B', x: 230, H: 1050, f: 1, tIn: 0.02, tOut: V1('value_15t') - V0('value_15t') - 0.62, aim: [1600, 150], aimScreen: () => [1600, 150],
    look: T15T, lookKind: 'wince', lookAt: () => 0.85,
    keys: [[0, 'sympathetic', 'hang'], [T15T + 0.3 - V0('value_15t'), 'cringe', 'cringe']],
    keep: [[700, 300, 1220, 410, 'the board'], [1060, 590, 1240, 690, 'the sticker']] } });

// ---------- the views ----------
Object.assign(VIEWS, {
  // the square in grey daylight, hand-held (G's tower_eve framing): the party's leftovers; the balloon drops on "last."
  tower_grey: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.2 }), draw: (c, t) => slSquare(c, t), ppl: slSwPpl },
  // the desk calendar, a jolt as the last page lands on 24
  calendar_5: { mv: MOVE.shake([1.0, 960, 540], { hits: [[slCalLand, 4]] }), draw: slCalView },
  // close on the board (and the sticker below it), hand-held; the jolt on the hit
  board_82: { mv: { a: [2.0, 975, 434], b: [2.04, 975, 431], hand: 1.2, hits: [[slHit, 6]] }, draw: (c, t) => slSquare(c, t) },
  // the square wide again (a clear size change from the board close); the host outside it
  value_15t: { mv: { a: [1.0, 960, 540], b: [1.04, 990, 530] }, draw: (c, t) => slSquare(c, t), host: true, ppl: slSwPpl },
  // the slips on a desk
  sell_slip: { mv: MOVE.push([1.0, 960, 540]), draw: slSellView },
  // closer on the fan, hand-held
  slip_value: { mv: { a: [1.3, 960, 560], b: [1.38, 960, 560], hand: 1.0 }, draw: slValueView },
  // the bankers' desk, a slow pan
  banks: { mv: MOVE.pan([1.15, 960, 560], { d: 40 }), draw: slBanks, ppl: slBkPpl },
  // the analysts on the square, the board behind them; a slow push
  analyst_signs: { mv: MOVE.push([1.28, 750, 560]), draw: (c, t) => slSquare(c, t, cc => slAnalysts(cc, t)), ppl: slAnPpl } });

// ---------- the counter: K's coral circle round $1,500,000,000,000 once it has written on, kept to the part's end ----------
const slCirc = T15T + 0.3 + 18 / 28 + 0.1;
LEDGER_FX.push((c, t) => { if (t < slCirc) return; circleOn(c, t, slCirc, LEDX_18, 146, 204, 44, { seed: 6781, lw: 7 }); });

// ---------- sounds: every visible action, nothing else ----------
BEDS.push(['road-traffic', V0('tower_grey'), V1('value_15t')]); BEDS.push(['road-traffic', V0('analyst_signs'), V1('analyst_signs'), bedGain('road-traffic', -35)]); // main chat 1 Dec sound pass: short bed measured < -40 LUFS (barely heard), raised
// Big beat: slHit (0.45 s after "price."): the last tile's flat flap 'key-single' + the sticker rip 'paper-page-big' + a dry low 'drum-impact-subtle', with the jolt.
EVENT_BLOCKS.push((add, ev, S) => {
  // tower_grey: the gust, the sweeps, the balloon's pfff and its drop
  add(V0('tower_grey') + 0.06, 'short-wind-swoosh', -26);
  for (const s of [...slSwT(V0('tower_grey'), V1('tower_grey')), ...slSwT(V0('value_15t'), V1('value_15t'))]) add(s, 'sweep-small', -31);
  add(slDefl, 'whoosh-air', -22); add(slDefl + 0.75, 'paper-flick', -30);
  // calendar_5: five pages tear off, the last lands (jolt), the date tag
  for (let k = 0; k < 5; k++) add(slFlipT(k) + 0.04, 'paper-flick', -20 - k * 0.6);
  add(slCalLand, 'drum-impact-subtle', -26); add(slNov[1], S.badge, -14);
  // board_82: the tiles flap from "under", the spin, the twitch, THE HIT, the loose corner flaps
  SL_FL.forEach((i, j) => add(slUnder[1] + j * SL_STEP, 'key-single', -21 - j)); add(slUnder[1] + 0.02, 'slot-machine-wheel', -25);
  add(slDebut[1], 'paper-flick', -30);
  add(slHit, 'key-single', -14); add(slHit, 'drum-impact-subtle', -10); add(slHit + 0.02, 'paper-page-big', -16);
  add(slHit + 0.6, 'paper-flick', -28);
  // value_15t: the host pops in, winces, K's circle, he sinks
  add(V0('value_15t') + 0.03, 'sweep-small', -26); add(T15T + 0.3, 'sweep-small', -30); add(slCirc, S.write, -18);
  add(V0('value_15t') + HOSTS.value_15t.tOut, 'sweep-small', -28);
  // sell_slip: the stack shifts, each slip fans out, the cue
  add(slReports[1] + 0.02, 'papers-moving', -24); for (let i = 0; i < 7; i++) add(slFanT(i) + 0.05, 'paper-flick', -24 - (i % 2) * 2);
  ev.push(...cueEvents([{ t: slEach[1] }]));
  // slip_value: the cue, a sticker onto each slip, the flutter
  ev.push(...cueEvents([{ t: slTwo[1] }])); for (let i = 0; i < 7; i++) add(slTagT(i), S.badge, -22 - i * 0.4); add(slFlutT, 'paper-flick', -26);
  // banks: the tag, three signatures, the cough (quiet, in the gap after "debut."), the glances, the slip slid in
  add(slPlanned[1] + 0.02, S.badge, -14); for (let i = 0; i < 3; i++) add(slSignT(i), 'pen-signing', -22);
  add(slCough + 0.05, 'throat-clear', -30); add(slCough + 0.15, 'sweep-small', -32); add(slPush, 'paper-slide', -26);
  // analyst_signs: the tag, an3's eyebrows, the card up, its kick on "buy", an1's nod
  add(slCan[1] + 0.02, S.badge, -14); add(slStill[1] - 0.05, 'sweep-small', -30);
  add(slRaise, 'quick-swoosh-accent', -22); add(slRaise + 0.05, 'paper-flick', -24); add(slBuy[1], 'paper-flick', -28); add(slBuy[2] + 0.04, 'sweep-small', -32); });
