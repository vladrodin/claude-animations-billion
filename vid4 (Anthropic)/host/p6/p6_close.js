// Part 6 block J: CLOSE (slide:close_board .. worry_card), script shot a6_close ({aim: awe}, {joke: callback}), Kai's final voice v2.3.
// Edit ONLY this file for these views; every top-level name starts with cz.
// THE tower at dusk (towerView, time 'night'), the closing bell of Nov 19, 2026. The world of the block (page coordinates):
//   the board        kit tower wrap board (700, 300, 520 x 110, 8 cells): the kit board is passed BLANK and every tile is drawn here
//                    (czBoard): '$111.50' (H's end) -> '$97.17' (cells 1-6: exactly what the kit draws for K's '$97.17').
//   the balcony      a stone viewing balcony on the square in front of the tower, x 420..1060, floor y 690, rail 650..690 (left of
//                    the $83 sticker, which stays on the glass, uncovered, in close_board). The SEVEN step out onto it while the
//                    camera is on the scale (they are there from `seven` on, at 465 + 95 i, small: far, by the tower).
//   the scale        a platform scale on the pavement at the right (platform 1720..1835, dial (1775, 600)); a generic worker (czw,
//                    block-local, never a likeness) stands at 1440 with a wheelbarrow of share certificates and option slips. He
//                    tips it onto the scale on "Counting every share"; the dial reads ~$1.8T on "one point eight".
// Views:
//   close_board  medium on the board, hand-held: the closing bell rings + CLOSE on "closing bell"; the tiles flip '$111.50' -> '$97.1?'
//                on "ninety"; the last tile spins and lands '7' ~0.12 s after "seventeen." (THE BIG BEAT: a dry low hit + a jolt).
//   share_pile   medium on the scale, a level rise: the worker lifts the barrow on "Counting", the certificates slide onto the
//                platform, the needle swings up; the option slips flutter after them on "option"; he sets the barrow down.
//   value_18t    close on the dial (a jolt as it settles): the needle swings to ~1.8T, ~$1.8T writes on its face on "one point
//                eight"; the counter lifts at T18T (p6.js LED, host none) and gets J's coral circle (faded at T15T). The worker's
//                eyebrows go up.
//   seven        the balcony, a slow pan: the seven at the rail; a gold tag pops onto each chest in turn on "Each co-founder
//                now", each looks down at it (eyebrows up).
//   gold_tags    a closer push on the balcony: ~$23 BILLION slaps onto the balcony's stone face on "twenty", its arrow draws to
//                Dario's tag; in the gap after "shares." Dario and Daniela cheer (quiet ooh + giggle), the others nod.
//   blank_flash  a whip into a white flash: 2020, the night lab (Part 1's look: door, boxes), sepia memory tint; tag 2020 on "Six";
//                the seven hold their boxes; on "quit" they walk out to the right (p1_lab.js walk_out).
//   worry_card   the empty 2021 office (Part 1's), same memory tint: the blank $ ??? tag (p6.js priceTag, Part 1's look) drops in on
//                its string on "no product", swings, twitches on "price"; tag 2021; the host A corner LEFT (bottom-left, chest up), sympathetic, hand on
//                chest; he sinks out before the hard cut to K's grey tower. End 257.02: the $ ??? tag hanging still-ish in the office.

// ---------- the voice: every time below comes from these words ----------
const czClosing = wd('closing', V0('close_board'))[1], czNinety = wd('ninety', czClosing)[1], czSeventeen = wd('seventeen', czNinety);
const czHit = czSeventeen[2] + 0.12;                                              // THE BIG BEAT: the last tile lands in the pause after "seventeen."
const czCount = T('a6_close', 'Counting every share'), czOption = wd('option', czCount)[1];
const czTril = wd('trillion', T18T)[2];
const czEach = T('a6_close', 'Each co-founder now'), czTwenty = wd('twenty', czEach)[1], czShares = wd('shares', czTwenty)[2];
const czSix = T('a6_close', 'Six years earlier'), czQuit = wd('quit', czSix)[1];
const czNo = T('a6_close', 'no product and no price'), czPrice = wd('price', czNo + 0.5)[1];

// ---------- the worker (generic, block-local) ----------
Object.assign(CAST, { czw: { skin: '#B87452', hair: '#1E1717', top: '#F7B32B', legs: '#3E3A52', hat: '#2E8B8B' } });
Object.assign(CASTDEF, { czw: { outfit: 'tee', hair: 'cap' } });
Object.assign(SEED, { czw: 691 });

// ---------- the board: '$111.50' -> '$97.17', tile by tile; the last tile spins and lands on the hit ----------
const CZ_OLD = '$111.50 ', CZ_NEW = ' $97.17 ', CZ_SPIN = 6, CZ_STEP = 0.07;
const CZ_B = { x: 700, y: 300, w: 520, h: 110, n: 8 };
// The spin tile: ONE run of flips, built back from the hit, slowing down (0.09 s apart, then 0.11 / 0.14 / 0.18 / 0.24); no 7 until the
// last flip, whose flap falls in the frame before czHit so the 7 sits whole ON the hit (then pops: bigger + white, settling to marigold).
const CZ_LAND = czHit - 0.067;
const CZ_RUN = (() => { const s0 = czNinety + CZ_SPIN * CZ_STEP, iv = [0.24, 0.18, 0.14, 0.11], dg = '6543', pre = '2908152913'; const out = [{ t: CZ_LAND, ch: '7' }];
  let t = CZ_LAND; for (let j = 0; ; j++) { t -= j < iv.length ? iv[j] : 0.09; if (t < s0 + 0.03) break; out.unshift({ t, ch: j < dg.length ? dg[j] : pre[(j - dg.length) % pre.length] }); }
  return out; })();
function czBoard(c, t) { const B = CZ_B, tw = (B.w - 24) / B.n, th = B.h - 24, ty = B.y + 12, tt = ptw(t);
  for (let i = 0; i < B.n; i++) { const tx = B.x + 12 + i * tw, s0 = czNinety + i * CZ_STEP; let ch, flap = -1, under = false, pop = 0;
    if (i === CZ_SPIN && tt >= CZ_RUN[0].t) { let f = CZ_RUN[0]; for (const r of CZ_RUN) if (tt >= r.t) f = r;
      ch = f.ch; const d = tt - f.t; if (d < 0.06) { flap = d / 0.06; under = true; }   // the flap falls over the NEW digit (never a blank tile mid-run)
      if (tt >= czHit) pop = 1 - clamp((tt - czHit) / 0.3); }
    else if (i === CZ_SPIN) { ch = CZ_OLD[i]; }
    else { const d = tt - s0; ch = d < 0 ? CZ_OLD[i] : CZ_NEW[i]; if (d >= 0 && d < 0.2 && (CZ_OLD[i] !== ' ' || CZ_NEW[i] !== ' ')) flap = d / 0.2; }
    c.save();
    if (ch !== ' ' && (flap < 0 || under)) { const fs = th * 0.78 * (1 + 0.3 * pop * pop); c.font = `${fs}px "Marker Felt"`; c.textAlign = 'center';
      if (pop > 0) { c.fillStyle = `rgba(255,246,216,${0.55 * pop})`; c.fillRect(tx + 1, ty - 2, tw - 2, th + 4); }   // the tile lights as the 7 lands
      c.fillStyle = pop > 0.5 ? '#FFFFFF' : PB.marigold; c.fillText(ch, tx + tw / 2, ty + th * 0.8 + (fs - th * 0.78) * 0.3); }
    if (flap >= 0) { c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * flap * 0.5, tw - 6, th * 0.5 * (1 - flap)); }   // the flap falling (the kit's)
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); } }
// the closing bell (the cold open's RECORD bell doodle, small) rings over the left of the tower on "closing bell"
function czBell(c, t) { const d = t - czClosing, ring = d < 0 ? 0 : 0.38 * Math.exp(-2.6 * d) * Math.sin(d * 15);
  c.save(); c.translate(578, 352); c.scale(0.5, 0.5); recBell(c, 0, 0, ring); recWob(c, 0, 0, since(t, czClosing, 0.7), 6201); if (d > 0.9) recWob(c, 0, 0, since(t, czClosing + 0.9, 0.7), 6202); c.restore(); }

// ---------- the balcony and the seven on it ----------
const CZ_BAL = { x0: 420, x1: 1060, rail: 650, fl: 690, face: 762 };
const CZ_SX = SEVEN.map((k, i) => 465 + 95 * i), czSH = k => Math.round(SEV_H[k] * 0.38);
const CZ_F = { dario: 1, daniela: 1, c1: 1, c2: 1, c3: -1, c4: -1, c5: -1 };
const CZ_EX = { dario: 'grin', daniela: 'excited', c1: 'grin', c2: 'smirk', c3: 'grin', c4: 'smirk', c5: 'grin' };
const czTagT = i => czEach + 0.05 + i * 0.14;
const czSevenR = (k, i) => [['raise', czTagT(i) + 0.08, { D: 0.9 }], ...(k === 'dario' ? [['raise', czTwenty + 0.1, { D: 1.0 }]] : []),
  k === 'dario' || k === 'daniela' ? ['cheer', czShares + 0.06, { D: 1.0 }] : ['nod', czShares + 0.12, { D: 0.6 }]];
function czBalconyBack(c) { const B = CZ_BAL;
  mshape(c, q => q.rect(B.x0, B.fl, B.x1 - B.x0, B.face - B.fl), '#D8CFC0', { seed: 6210, dx: 3, dy: 2 });   // the stone face (a raised viewing deck)
  mshape(c, q => q.rect(B.x0 - 8, B.fl - 6, B.x1 - B.x0 + 16, 10), '#BDB2A2', { seed: 6212, dx: 1, dy: 1, lw: 2.4 }); }
function czRail(c) { const B = CZ_BAL;
  for (let x = B.x0 + 12; x < B.x1; x += 26) mshape(c, q => q.rect(x - 4, B.rail + 6, 8, B.fl - B.rail - 8), '#EDE6DA', { seed: 6220 + x, dx: 0, dy: 0, lw: 1.8 });
  mshape(c, q => q.rect(B.x0, B.rail, B.x1 - B.x0, 9), '#C9BFAF', { seed: 6219, dx: 1, dy: 1, lw: 2.4 }); }
// a small gold tag on a ribbon round the neck: (x, cy) = the tag's centre, w its width
function czGold(c, x, cy, w, sd, s = 1) { if (s <= 0.01) return; const h = w * 1.05;
  c.save(); c.translate(x, cy); c.scale(s, s);
  mshape(c, q => { q.moveTo(-w * 0.34, -h * 0.85); q.lineTo(0, -h * 0.5); q.lineTo(w * 0.34, -h * 0.85); }, null, { seed: sd, lw: 1.8, ink: '#B07A45' });
  mshape(c, q => { q.moveTo(0, -h * 0.55); q.lineTo(w / 2, -h * 0.2); q.lineTo(w / 2, h / 2); q.lineTo(-w / 2, h / 2); q.lineTo(-w / 2, -h * 0.2); q.closePath(); }, PB.marigold, { seed: sd + 1, dx: 1, dy: 1, lw: 1.8 });
  mtext(c, '$', 0, h * 0.34, h * 0.62, PB.ink, { seed: sd + 2, passes: 1, lw: 1.2 }); c.restore(); }
function czSeven(c, t) { SEVEN.forEach((k, i) => { const H0 = czSH(k);
  const o = whoR(c, k, { x: CZ_SX[i], y: CZ_BAL.fl, H: H0, f: CZ_F[k], expr: CZ_EX[k], shadow: [H0 * 0.16, 4] }, t, czSevenR(k, i));
  if (castOn(k)) czGold(c, o.x + (o.f || 1) * 0.01 * H0, o.y + (o.hop || 0) - 0.5 * H0 * (o.syR || 1), 0.15 * H0, 6230 + i * 5, pop(since(t, czTagT(i), 0.3))); }); }
const czSevenPpl = () => SEVEN.map((k, i) => P2(CZ_SX[i], CZ_BAL.fl, czSH(k), k));

// ---------- the scale, the wheelbarrow, the worker ----------
const CZ_WH = [1690, 888], CZ_DIAL = { x: 1760, y: 590, r: 80 }, CZ_PLAT = { x0: 1718, x1: 1836, top: 868 };
const czTip = czCount + 0.02, czJig = czOption - 0.04, czDown = czOption + 0.5;
function czTilt(t) { let a = 0.35 * E((t - czTip) / 0.28) - 0.35 * E((t - czDown) / 0.3); const d = t - czJig; if (d > 0 && d < 0.45) a += 0.05 * Math.sin(d * 30) * (1 - d / 0.45); return a; }
const czRot = (p, a) => [CZ_WH[0] + p[0] * Math.cos(a) - p[1] * Math.sin(a), CZ_WH[1] + p[0] * Math.sin(a) + p[1] * Math.cos(a)];
const CZ_GRIP = [-175, -130], CZ_LIP = [20, -92];
// the load: 10 certificates + 5 option slips; each leaves the tray's front lip at its own time and lands on the platform pile
const CZ_LOAD = [...Array(15)].map((_, j) => { const slip = j >= 10, r = rng(6240 + j), n = slip ? j - 10 : j;
  return { slip, t0: slip ? czOption + 0.02 + n * 0.06 : czTip + 0.16 + n * 0.035, dur: slip ? 0.5 : 0.3, inTray: [-128 + (n % 5) * 30 + r() * 8, -98 - Math.floor(n / 5) * 9 - (slip ? 18 : 0)],
    pile: [1740 + (n % 5) * 20 + r() * 6, (slip ? 846 : 862) - Math.floor(n / 5) * 9], rot: (r() - 0.5) * 0.5, sd: 6250 + j * 7 }; });
const czLipAt = czRot(CZ_LIP, 0.35);
function czItem(c, it, x, y, rot) { shareCert(c, x, y, 0.2, it.slip ? { rot, seed: it.sd, word: 'OPTION', col: '#E3DAF2', ink: PB.lavender, seal: PB.lavender } : { rot, seed: it.sd }); }
function czBarrow(c, t) { const a = czTilt(t);
  c.save(); c.translate(CZ_WH[0], CZ_WH[1]); c.rotate(a);
  mshape(c, q => { q.moveTo(-150, -60); q.lineTo(CZ_GRIP[0], CZ_GRIP[1]); }, null, { seed: 6260, lw: 6, ink: '#6B4A2E' });            // the handle
  mshape(c, q => { q.moveTo(-110, -44); q.lineTo(-114, -6); }, null, { seed: 6261, lw: 5 });                                          // the rear leg
  CZ_LOAD.forEach(it => { if (t < it.t0) czItem(c, it, it.inTray[0], it.inTray[1], it.rot * 0.4); });                                // the load in the tray
  mshape(c, q => { q.moveTo(-150, -92); q.lineTo(20, -92); q.lineTo(0, -40); q.lineTo(-126, -40); q.closePath(); }, PB.teal, { seed: 6262, dx: 2, dy: 1 });
  mshape(c, q => { q.moveTo(-6, -40); q.lineTo(0, 0); }, null, { seed: 6263, lw: 5 }); mshape(c, q => q.arc(0, 0, 24, 0, 7), PT.slate, { seed: 6264, dx: 1, dy: 1 });
  mshape(c, q => q.arc(0, 0, 7, 0, 7), PT.steel, { seed: 6265, dx: 0, dy: 0, lw: 2 }); c.restore(); }
function czFlying(c, t) { CZ_LOAD.forEach(it => { if (t < it.t0) return; const p = handOver(t, it.t0, it.dur, czLipAt, it.pile, it.slip ? 70 : 34);
  const flut = it.slip && t < it.t0 + it.dur ? Math.sin((t - it.t0) * 18) * 0.5 : 0; czItem(c, it, p[0], p[1], it.rot + p[2] + flut); }); }
// the dial: v in trillions; the needle from 0 (left, low) to 2.4 (right, low)
function czVal(t) { const d = t - (T18T + 0.04);
  return 1.1 * E((t - czTip - 0.36) / 0.5) + 0.4 * E((t - czOption - 0.3) / 0.4) + (d > 0 ? 0.3 * (1 - Math.exp(-6 * d) * Math.cos(14 * d)) : 0); }
const czAng = v => Math.PI * (-1.1 + v / 2.4 * 1.2);
function czScale(c, t) { const D = CZ_DIAL, P = CZ_PLAT;
  mshape(c, q => q.rect(1812, D.y + D.r - 6, 14, P.top - D.y - D.r + 8), PT.steelDk, { seed: 6270, dx: 1, dy: 1, lw: 2.4 });          // the column
  mshape(c, q => q.rect(P.x0, P.top, P.x1 - P.x0, 22), PT.steel, { seed: 6271, dx: 2, dy: 1 });                                        // the platform
  for (const x of [P.x0 + 10, P.x1 - 18]) mshape(c, q => q.rect(x, P.top + 22, 10, 14), PT.slate, { seed: 6272 + x, dx: 0, dy: 0, lw: 2 });
  mshape(c, q => q.arc(D.x, D.y, D.r + 8, 0, 7), PT.steelDk, { seed: 6274, dx: 2, dy: 1 }); mshape(c, q => q.arc(D.x, D.y, D.r, 0, 7), '#FFFFFF', { seed: 6275, dx: 1, dy: 1, lw: 2.4 });
  for (let k = 0; k <= 12; k++) { const v = k * 0.2, a = czAng(v), r0 = D.r - (k % 5 === 0 ? 14 : 8);
    mshape(c, q => { q.moveTo(D.x + Math.cos(a) * r0, D.y + Math.sin(a) * r0); q.lineTo(D.x + Math.cos(a) * (D.r - 3), D.y + Math.sin(a) * (D.r - 3)); }, null, { seed: 6276 + k, lw: k % 5 === 0 ? 2.6 : 1.6 }); }
  [[0, '0'], [1, '1T'], [2, '2T']].forEach(([v, s], k) => { const a = czAng(v); mtext(c, s, D.x + Math.cos(a) * (D.r - 32), D.y + Math.sin(a) * (D.r - 32) + 7, 20, null, { seed: 6290 + k, passes: 1, lw: 1.4 }); });
  approxWrite(c, t, T18T + 0.04, '$1.8T', D.x, D.y + 50, 25, PB.coral, { seed: 6293, rate: 34 });
  const a = czAng(czVal(t)); mshape(c, q => { q.moveTo(D.x - Math.cos(a) * 10, D.y - Math.sin(a) * 10); q.lineTo(D.x + Math.cos(a) * (D.r - 10), D.y + Math.sin(a) * (D.r - 10)); }, null, { seed: 6294, lw: 4, ink: PB.coral });
  mshape(c, q => q.arc(D.x, D.y, 6, 0, 7), PB.ink, { seed: 6295, dx: 0, dy: 0, lw: 1.5 }); }
const czWX = t => lerp(1488, 1515, E((t - czTip + 0.05) / 0.3)) - 27 * E((t - czDown) / 0.35);
const czWorkR = [['raise', T18T + 0.55, { D: 1.1 }]];
function czWorker(c, t) { const tc = twos(t), x = czWX(tc), a = czTilt(tc), g = czRot(CZ_GRIP, a), base = { x, y: 912, H: 400, f: 1 };
  const holding = tc < czDown + 0.32;
  if (holding) { reachPose('czwR', base, 'r', [g[0] + 4, g[1] + 2], 'fist', 'hang'); reachPose('czwB', base, 'l', [g[0] - 6, g[1] + 4], 'fist', 'czwR'); }
  const lean = holding ? 0.05 * E((tc - czTip) / 0.25) * (1 - E((tc - czDown) / 0.3)) : 0;
  whoR(c, 'czw', { ...base, expr: tc < czTip ? 'deadpan' : tc < czDown + 0.4 ? 'cringe' : 'grin', pose: holding ? 'czwB' : 'hang', rot: lean, look: 0.75 }, t, czWorkR); }
const czWorkPpl = t => [P2(czWX(t), 912, 400, 'czw')];
// the whole square at dusk: the board's tiles, the balcony (+ the seven from `seven` on), the scale, the barrow and the worker
function czSquare(c, t, o = {}) { towerView(c, t, { far: cc => { czBoard(cc, t); czBalconyBack(cc); if (o.seven) czSeven(cc, t); czRail(cc); czScale(cc, t); czWorker(cc, t); czBarrow(cc, t); czFlying(cc, t); if (o.bell) czBell(cc, t); } },   // the barrow over him: its near handle runs into his fists
  { time: 'night', board: '        ', sticker: '$83', extras: false }); }

// ---------- gold_tags: ~$23 BILLION on the balcony's face, an arrow to Dario's tag ----------
const czCueAt = [745, 722], czDTag = () => [CZ_SX[0], CZ_BAL.fl - 0.5 * czSH('dario')];
function czGoldCue(c, t) { approxCue(c, t, czTwenty, '$23 BILLION', czCueAt[0], czCueAt[1], { size: 38, seed: 6300, rot: -0.03 });
  const [dx, dy] = czDTag(); drawOn(c, t, czTwenty + 0.25, [[czCueAt[0] - 120, czCueAt[1] - 26], [dx + 48, dy + 30], [dx + 17, dy + 6]], { col: PB.coral, lw: 3.2, dur: 0.22 });
  if (t > czTwenty + 0.47) mshape(c, q => { q.moveTo(dx + 30, dy + 1); q.lineTo(dx + 17, dy + 6); q.lineTo(dx + 27, dy + 17); }, null, { seed: 6301, lw: 3.2, ink: PB.coral }); }

// ---------- blank_flash: 2020, the night lab (Part 1's look), the seven with their boxes; they walk out on "quit" ----------
const CZL_X = SEVEN.map((k, i) => 190 + i * 250), czWalk = czQuit + 0.04, czHitch = czSix + 0.6, czGlance = czSix + 1.15;
POSE.czCarry = { l: [-0.04, 0.27, 'fist'], r: [0.04, 0.27, 'fist'] };             // both hands on the box's sides at the hips (p1_lab.js carryL)
const CZ_ITEM = { dario: 'papers', daniela: 'plant', c1: 'mug', c2: 'books', c3: 'plant', c4: 'mug', c5: 'papers' };
function czLabAt(t, k, i) { const H0 = SEV_H[k], tc = twos(t), ex = k === 'dario' ? 'sympathetic' : 'deadpan';
  if (tc >= czWalk) { const d = tc - czWalk, x = CZL_X[i] + 330 * d, ph = x / (H0 * 0.42) * Math.PI;
    return { o: { x, y: 915, H: H0, f: 1, expr: ex, pose: 'czCarry', hop: -Math.abs(Math.sin(ph)) * 0.022 * H0, walk: ph, rot: 0.035 * Math.sin(ph) }, walking: true }; }
  const o = { x: CZL_X[i], y: 915, H: H0, f: 1, expr: ex, pose: 'czCarry' };
  if (k === 'c2') o.hop = -0.03 * H0 * Math.sin(Math.PI * clamp((tc - czHitch) / 0.25));
  if (k === 'daniela' && tc > czGlance && tc < czGlance + 0.8) o.look = -0.7;
  return { o, walking: false }; }
function czPackItem(c, kind, x, y, s = 1, seed = 1500) { c.save(); c.translate(x, y); c.scale(s, s);
  if (kind === 'papers') { mshape(c, q => q.rect(-26, -66, 52, 66), '#FFFFFF', { seed, dx: 2, dy: 1, lw: 2.2 }); for (let k = 0; k < 3; k++) mshape(c, q => { q.moveTo(-16, -52 + k * 12); q.lineTo(14, -52 + k * 12); }, null, { seed: seed + 1 + k, lw: 1.8 }); }
  else if (kind === 'plant') { for (const [a, l] of [[-0.5, 52], [0.1, 66], [0.6, 50]]) { c.save(); c.translate(0, -30); c.rotate(a); mshape(c, q => q.ellipse(0, -l / 2, 11, l / 2, 0, 0, 7), '#6CBF84', { seed: seed + 5 + l, dx: 1, dy: 1, lw: 2.2 }); c.restore(); }
    mshape(c, q => { q.moveTo(-20, -34); q.lineTo(20, -34); q.lineTo(15, 0); q.lineTo(-15, 0); q.closePath(); }, '#D9774B', { seed: seed + 9, dx: 1, dy: 1, lw: 2.2 }); }
  else if (kind === 'mug') PROPS.mug(c, 0, 0, { seed, col: PB.lavender });
  else if (kind === 'books') { mshape(c, q => q.rect(-24, -62, 20, 62), PB.teal, { seed, dx: 1, dy: 1, lw: 2.2 }); mshape(c, q => q.rect(-2, -56, 22, 56), PB.coral, { seed: seed + 1, dx: 1, dy: 1, lw: 2.2 }); }
  c.restore(); }
function czOpenBox(c, cx, by, HH, seed, inside) { const w = HH * 0.3, h = HH * 0.2, x0 = cx - w / 2, x1 = cx + w / 2, y0 = by - h;
  mshape(c, q => { q.moveTo(x0, y0); q.lineTo(x0 - w * 0.16, y0 - h * 0.32); q.lineTo(x0 + w * 0.3, y0 - h * 0.26); q.lineTo(x0 + w * 0.36, y0); q.closePath(); }, '#C9A774', { seed: seed + 1, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(x1, y0); q.lineTo(x1 + w * 0.16, y0 - h * 0.32); q.lineTo(x1 - w * 0.3, y0 - h * 0.26); q.lineTo(x1 - w * 0.36, y0); q.closePath(); }, '#C9A774', { seed: seed + 2, dx: 1, dy: 1, lw: 2.2 });
  if (inside) inside(c, by - 0.1 * HH); mshape(c, q => q.rect(x0, y0, w, h), PT.box, { seed, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(cx - w * 0.1, y0 + 4); q.lineTo(cx + w * 0.1, y0 + 4); }, null, { seed: seed + 3, lw: 2, ink: '#A88A5A' }); }
function czLabSeven(c, t) { panelClip(c, () => SEVEN.forEach((k, i) => { if (!castOn(k)) return; const s = czLabAt(t, k, i), tc = twos(t), H0 = SEV_H[k];
  const p = actFig(c, k, { look: 0.5, ...s.o }, SEED[k], tc, []), l = handOf(k, p, 'l'), r = handOf(k, p, 'r'), bx = (l[0] + r[0]) / 2, by = Math.max(l[1], r[1]) + 0.045 * H0;
  czOpenBox(c, bx, by, H0, 1520 + i * 20, (cc, yb) => czPackItem(cc, CZ_ITEM[k], bx, yb, H0 / 440 * 0.65, 1530 + i * 20)); })); }
const czLabPpl = t => SEVEN.map((k, i) => { const s = czLabAt(t, k, i); return [s.o.x, 915, s.o.H, k, s.walking]; });
// the memory look (flash-back and the 2021 tag): the frame drained toward sepia; the host and the counter stay in colour (drawn after it)
function czPast(c, k = 1) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'saturation'; c.globalAlpha = 0.62 * k; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'multiply'; c.globalAlpha = 0.45 * k; c.fillStyle = '#F1D9A8'; c.fillRect(0, 0, W, H); c.restore(); }
function czFlash(c, t) { const p = 1 - clamp((t - czSix) / 0.28); if (p <= 0) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 0.85 * p * p; c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H); c.restore(); }
function czLab(c, t) { drawPlace(c, 'lab', t, placeO({ night: true, door: '', extras: false, lifeOff: 8 }, {}), { near: cc => czLabSeven(cc, t) });
  swipeLabel(c, t, czSix + 0.05, 190, 118, '2020', { size: 52, seed: 6310 }); czPast(c); czFlash(c, t); }

// ---------- worry_card: the empty 2021 office; the blank $ ??? tag drops in on its string, swings, twitches on "price" ----------
const CZ_TAG = { px: 1000, py: 150, L: 300, s: 2.2 };
function czTagSwing(t) { const d = t - czNo, d2 = t - czPrice; let a = d > 0 ? 0.2 * Math.exp(-1.6 * d) * Math.sin(5.5 * d + 0.3) : 0; if (d2 > 0) a += 0.12 * Math.exp(-3 * d2) * Math.sin(16 * d2); return a; }
function czTagDraw(c, t) { const d = t - czNo; if (d < 0) return; const T0 = CZ_TAG, drop = -560 * (1 - E(d / 0.26)) + (d > 0.26 ? 14 * Math.exp(-9 * (d - 0.26)) * Math.sin((d - 0.26) * 26) : 0);
  c.save(); c.translate(T0.px, T0.py + drop); c.rotate(-czTagSwing(t)); mshape(c, q => { q.moveTo(0, 0); q.lineTo(0, T0.L); }, null, { seed: 6320, lw: 2.6 });
  priceTag(c, 0, T0.L, { s: T0.s, text: '$ ???', seed: 6321, size: 30 }); c.restore(); }
function czOffice(c, t) { officeView(c, t, {}, {}); czTagDraw(c, t); swipeLabel(c, t, czNo + 0.12, 190, 118, '2021', { size: 52, seed: 6330 }); czPast(c, 0.8); }

// ---------- the host: A corner LEFT over the office (a B pop-up showed only his head: the hand on his chest sat under the frame), sympathetic, hand on chest on "no product and no price"; he sinks out before the cut ----------
Object.assign(HOSTS, {
  worry_card: { kind: 'A', x: 300, y: 1290, H: 880, f: 1, tOut: V1('worry_card') - V0('worry_card') - 0.62, aim: [CZ_TAG.px, CZ_TAG.py + CZ_TAG.L + 120],
    keys: [[0, 'sympathetic', 'hang'], [0.28, 'sympathetic', 'chest']], keep: [[CZ_TAG.px - 130, CZ_TAG.py + CZ_TAG.L, CZ_TAG.px + 130, CZ_TAG.py + CZ_TAG.L + 300, 'the $ ??? tag']] } });

// ---------- the views ----------
Object.assign(VIEWS, {
  // the board, hand-held; a jolt as the last tile lands (the worker and the barrow stay out of frame at the right, the balcony below)
  close_board: { mv: { a: [2.0, 890, 474], b: [2.04, 890, 478], hand: 1.2, hits: [[czHit, 12]] }, draw: (c, t) => { czSquare(c, t, { bell: true }); swipeLabel(c, t, czClosing + 0.1, 471, 436, 'CLOSE', { size: 28, seed: 6340, col: PB.marigold }); }, ppl: czWorkPpl },
  // the scale and the worker, a level rise (the empty balcony at the left)
  share_pile: { mv: LEVEL.low([1.7, 1355, 690]), draw: czSquare, ppl: czWorkPpl },
  // the dial close; a jolt as the needle overshoots ~1.8T
  value_18t: { mv: MOVE.shake([2.6, 1551, 620], { hits: [[T18T + 0.27, 5]] }), draw: czSquare, ppl: czWorkPpl },
  // the balcony, a slow pan along the seven
  seven: { mv: MOVE.pan([1.6, 760, 512], { d: 30 }), draw: (c, t) => czSquare(c, t, { seven: true }), ppl: czSevenPpl },
  // closer on the balcony (a clear size change), a push; ~$23 BILLION + the arrow to Dario's tag
  gold_tags: { mv: MOVE.push([2.55, 750, 600]), draw: (c, t) => { czSquare(c, t, { seven: true }); czGoldCue(c, t); }, ppl: czSevenPpl },
  // the flash-back: a whip in from the right into a white flash, the wide lab
  blank_flash: { mv: MOVE.whip([1.0, 960, 540], { whip: 1 }), draw: czLab, ppl: czLabPpl },
  // the empty office, a slow push; the host outside it (B pop-up left)
  worry_card: { mv: MOVE.push([1.08, 1000, 520]), draw: czOffice, host: true } });

// ---------- the counter: J's coral circle round $1,800,000,000,000 once it has written on; faded when K's value lifts the column (T15T) ----------
const czCirc = T18T + 0.3 + 18 / 28 + 0.1;
LEDGER_FX.push((c, t) => { const f = 1 - clamp((t - T15T) / 0.25); if (f <= 0 || t < czCirc) return; c.save(); c.globalAlpha = f; circleOn(c, t, czCirc, LEDX_18, 146, 204, 44, { seed: 6181, lw: 7 }); c.restore(); });

// ---------- sounds: every visible action, nothing else ----------
// Bed: road-traffic (the kit tower's) from the slide's end through gold_tags (the square), at the part's level; none in the flash-back.
BEDS.push(['road-traffic', V0('close_board'), V1('gold_tags')]);
// Big beat: the last tile of $97.17 lands at czHit (0.12 s after "seventeen.", in the pause before "Counting"): 'key-single' + a dry low
// 'drum-impact-subtle' + 'coin-ding', with the camera jolt.
EVENT_BLOCKS.push((add, ev, S) => {
  // close_board: the bell rings (and again), CLOSE, every tile flaps, the spin, THE HIT
  add(czClosing, 'service-bell', -14); add(czClosing + 0.9, 'service-bell', -22); add(czClosing + 0.1, S.badge, -14);
  for (let i = 0; i < CZ_B.n; i++) if (i !== CZ_SPIN && (CZ_OLD[i] !== ' ' || CZ_NEW[i] !== ' ')) add(czNinety + i * CZ_STEP, 'key-single', -21 - (i % 3));
  add(czNinety + CZ_SPIN * CZ_STEP, 'slot-machine-wheel', -25); add(czNinety + CZ_SPIN * CZ_STEP + 0.8, 'key-single', -26);
  add(czHit, 'key-single', -14); add(czHit, 'drum-impact-subtle', -10); add(czHit + 0.03, 'coin-ding', -18);
  // share_pile: the barrow lifts, the load slides off and lands, the needle swings, the jiggle, the slips flutter down, the barrow set down
  add(czTip, 'sweep-small', -24); add(czTip + 0.12, 'papers-moving', -16); add(czTip + 0.46, 'paper-flick', -18); add(czTip + 0.5, 'dial-knob-spin', -22);
  add(czJig, 'rattle-shaker', -28); add(czOption + 0.1, 'paper-flick', -22); add(czOption + 0.5, 'paper-flick', -26);
  add(czDown + 0.3, 'wood-hard-hit', -26);
  // value_18t: the needle swings, ~$1.8T writes on the dial, the jolt, the settle ding, the worker's eyebrows, J's circle on the counter
  add(T18T + 0.04, 'dial-knob-spin', -20); add(T18T + 0.06, S.write, -16); add(T18T + 0.27, 'drum-impact-subtle', -22); add(T18T + 0.62, 'correct-ding', -20);
  add(T18T + 0.6, 'sweep-small', -32); add(czCirc, S.write, -18);
  // seven: a gold tag pops onto each chest (the eyebrows go up with each)
  SEVEN.forEach((k, i) => add(czTagT(i), 'coin-ding', -22 - i * 0.6));
  // gold_tags: the cue slaps, its arrow draws, Dario looks down at his tag, then in the gap after "shares.": the quiet cheer + nods
  ev.push(...cueEvents([{ t: czTwenty }])); add(czTwenty + 0.25, S.write, -20); add(czTwenty + 0.12, 'sweep-small', -32);
  add(czShares + 0.06, 'sweep-small', -28); ev.push(...voxEvents([['cheer', czShares + 0.08]], 'm', -30), ...voxEvents([['laugh', czShares + 0.16]], 'f', -32));
  // blank_flash: the whip + flash, 2020, c2 hitches her box, Daniela glances back at Dario, the line walks out
  add(czSix - 0.02, 'whoosh-transition', -14); add(czSix + 0.05, S.badge, -14); add(czHitch + 0.04, 'sweep-small', -30); add(czHitch + 0.2, 'papers-moving', -32);
  add(czGlance + 0.02, 'sweep-small', -32); ev.push(...stepEvents(czWalk, V1('blank_flash'), 330 * (V1('blank_flash') - czWalk), { stride: 140, gain: -22 }));
  // worry_card: the host settles in his corner, the tag drops in and its string snaps taut, the host's hand to his chest, the twitch on "price", the host sinks
  const v0 = V0('worry_card'), h = HOSTS.worry_card; add(v0 + 0.06, 'sweep-small', -26); add(czNo, 'whoosh-air', -20); add(czNo + 0.27, 'paper-flick', -22);
  add(czNo + 0.12, S.badge, -16); add(v0 + h.keys[1][0] + 0.02, 'sweep-small', -32); add(czPrice + 0.03, 'paper-flick', -22); add(v0 + h.tOut, 'sweep-small', -28); });
