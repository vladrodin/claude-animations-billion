// Part 6 block I: PROTEST (slide:protest_wide .. no_comment2), script shot a6_protest ({serious}, {aim: sympathy}, {payoff: brake3}), Kai's final voice v2.3.
// Edit ONLY this file for these views; every top-level name starts with pr. No host (@host: off), no gag, no comic poses.
// The street outside Anthropic's San Francisco offices (kit `officefront`, day, ANTHROPIC over the door as plain words), November 2026.
//   the crowd      four story protesters (generic, block-local pr1 pr2 pr4 pr5) on the pavement either side of the glass door, facing it,
//                  each holding a placard (prSign) up in the right hand, beside the head (no back row: see the crowd note below);
//                  in `protest` a foreground row of heads (kit PROPS.heads) adds depth. The door itself (780..1140, 600..760) stays clear.
//   the chant      every placard pumps on a beat (PR_BEATS): a bounce + an open mouth; in `placard` on "ban", "AI", "builds".
// Views:
//   protest_wide  wide, level rise: pr1 walks in from the left, pr5 from the right; on "celebrating" every placard goes up.
//   protest       closer wide (a clear size change), hand-held: the chant; SAN FRANCISCO tag on "San"; 100+ slaps on "hundred".
//   placard       pr2's bust + her big placard BAN AI THAT / BUILDS AI (the protesters' words), small jolts on the chanted words.
//   signers       a hall: two rows of seated academics (generic, prA0-9) behind two long tables; a long statement scroll runs along both;
//                 they sign in turn from "Over"; 90+ slaps on "ninety".
//   pledge_fade   Anthropic's office (day), close on THE pledge frame (Part 5's new, longer one, p5_rsp.js rpFrame 'new', copied), the brake
//                 upright beside it ({payoff: brake3}); THEY SAY on "quietly"; its words fade a little on "weakened"; on "pledges" the
//                 academics' quote card slides on over it: "NOT A SAFE / AI COMPANY" (their exact words), underlined in the pause = THE BIG
//                 BEAT (~0.45 s after "pledges."), then 90+ ACADEMICS AND AI-SAFETY EXPERTS and NOVEMBER 2026 write on; it holds to the cut.
//   no_comment2   close on the closed glass door (the crowd out of frame, their placards' reflections bob in the glass); tag ANTHROPIC:
//                 NO COMMENT on "declines"; a blind comes down behind the glass on "comment". End 239.38: the door shut, blind down.

// ---------- the voice: every time below comes from these words ----------
const prBut = wd('But', V0('protest_wide') - 0.3)[1], prCeleb = wd('celebrating', prBut);
const prOut = T('a6_protest', "Outside Anthropic's San Francisco"), prSan = wd('San', prOut)[1], prHund = wd('hundred', prOut)[1];
const prBan = wd('ban', T('a6_protest', 'ban AI that builds AI') - 0.05)[1], prAI1 = wd('AI', prBan + 0.05)[1], prBuilds = wd('builds', prAI1)[1];
const prOver = T('a6_protest', 'Over ninety'), prNinety = wd('ninety', prOver)[1];
const prQuiet = T('a6_protest', 'quietly weakened'), prWeak = wd('weakened', prQuiet)[1], prPledges = wd('pledges', prWeak);
const prDecl = T('a6_protest', 'declines to comment'), prComment = wd('comment', prDecl);
const PR_HIT = prPledges[2] + 0.45;                                              // THE BIG BEAT: the card's underline lands in the pause after "pledges."

// ---------- the people (generic, never likenesses) ----------
Object.assign(CAST, {
  pr1: { skin: '#C68A5E', hair: '#2B1E1A', top: '#8FD1B0', legs: '#3E3A52' }, pr2: { skin: '#F2CDB0', hair: '#8A3B22', top: '#F26B5B', legs: '#4A4A57' },
  pr4: { skin: '#8D5A3B', hair: '#1E1717', top: '#F7B32B', legs: '#3C4A6B', hat: '#2E8B8B' }, pr5: { skin: '#F5CBA7', hair: '#D8C08E', top: '#9B8BC4', legs: '#3E3A52' } });
Object.assign(CASTDEF, {
  pr1: { outfit: 'hoodie', hair: 'short' }, pr2: { outfit: 'tee', hair: 'long', build: 'petite' }, pr4: { outfit: 'hoodie', hair: 'cap' }, pr5: { outfit: 'sweater', hair: 'bun', build: 'petite' } });
Object.assign(SEED, { pr1: 6401, pr2: 6402, pr4: 6404, pr5: 6405 });
// the academics: [skin, hair, top, outfit, hair style, glasses, build]
const PR_ACL = [['#F2C7A5', '#A39A92', '#8A8F99', 'sweater', 'short', true], ['#8D5A3B', '#1E1717', '#9B8BC4', 'dress', 'bun', false, 'petite'],
  ['#E0A27E', '#6B4A2E', '#3C4A6B', 'suit', 'short', false], ['#F5CBA7', '#D8C08E', '#8FD1B0', 'sweater', 'long', true, 'petite'],
  ['#C68A5E', '#2B1E1A', '#D9B98A', 'sweater', 'none', true], ['#F0C6A8', '#8A3B22', '#2E8B8B', 'sweater', 'curly', false],
  ['#B87452', '#1E1717', '#5E7A9A', 'suit', 'bun', true, 'petite'], ['#F2CDB0', '#E8E4DE', '#9B8BC4', 'sweater', 'short', true],
  ['#8D5A3B', '#2B1E1A', '#F7B32B', 'sweater', 'short', false], ['#EBC1A0', '#4A3526', '#8A8F99', 'dress', 'long', true, 'petite']];
PR_ACL.forEach(([skin, hair, top, outfit, hs, gl, build], i) => { const k = 'prA' + i;
  CAST[k] = { skin, hair, top, legs: '#4A4A57', ...(outfit === 'suit' ? { tie: '#F26B5B' } : {}) };
  CASTDEF[k] = { outfit, hair: hs, ...(gl ? { glasses: true } : {}), ...(build ? { build } : {}), ...(hs === 'none' ? { beard: true } : {}) }; SEED[k] = 6420 + i; });

// ---------- the chant: placards pump on these beats (a bounce + an open mouth) ----------
const PR_BEATS = [prCeleb[2] + 0.45];
for (let b = V0('protest') + 0.12; b < V1('protest') - 0.1; b += 0.62) PR_BEATS.push(b);
PR_BEATS.push(prBan, prAI1, prBuilds, prBuilds + 0.72, prBuilds + 1.34);
for (let b = V0('no_comment2') + 0.12; b < V1('no_comment2') - 0.1; b += 0.62) PR_BEATS.push(b);
const prBump = tc => { let v = 0; for (const b of PR_BEATS) { const d = tc - b; if (d >= 0 && d < 0.3) v = Math.max(v, Math.sin(Math.PI * d / 0.3)); } return v; };

// ---------- the placard: (hx, hy) = the hand on its stick; a board on top; o.lines (words), o.icon 'x', else marker scribbles ----------
POSE.prMid = { l: [-0.03, 0.28, 'fist'], r: [0.14, -0.1, 'fist'] };            // the sign held at shoulder height
POSE.prUp = { l: [-0.03, 0.28, 'fist'], r: [0.12, -0.25, 'fist'] };            // held up high BESIDE the head (fix 1 Dec: straight up ran in front of the face)
// the drawn hand: castFig adds life()'s sway (rot) and breath (sy) on the on-twos time; handOf alone misses them (fix 1 Dec: pr2's fist sat off her stick)
const prHand = (k, o, tc, side = 'r') => { const L = life(SEED[k], tc, 0); return handOf(k, { ...o, rot: (o.rot || 0) + L.rot, syR: L.sy }, side); };
function prSign(c, hx, hy, o = {}) { const s = o.s || 1, w = (o.w || 170) * s, h = (o.h || 110) * s, L = 150 * s, sd = o.seed || 6450, cy = -L - h / 2;
  c.save(); c.translate(hx, hy); if (o.rot) c.rotate(o.rot);
  mshape(c, q => q.rect(-4 * s, -L, 8 * s, L + 36 * s), PT.woodDk, { seed: sd, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => q.rect(-w / 2, -L - h, w, h), o.col || '#FFFFFF', { seed: sd + 1, dx: 3, dy: 2, lw: 3 });
  if (o.lines) { const fs = (o.fs || 22) * s, n = o.lines.length; o.lines.forEach((ln, i) => mtext(c, ln, 0, cy + (i - (n - 1) / 2) * fs * 1.1 + fs * 0.36, fs, o.ink || PB.coral, { seed: sd + 2 + i })); }
  else if (o.icon === 'x') { const r = Math.min(w, h) * 0.34; mshape(c, q => q.arc(0, cy, r, 0, 7), null, { seed: sd + 4, lw: 5 * s });
    strokePart(c, [[-r * 0.6, cy - r * 0.6], [r * 0.6, cy + r * 0.6]], 1, PB.coral, 7 * s); strokePart(c, [[r * 0.6, cy - r * 0.6], [-r * 0.6, cy + r * 0.6]], 1, PB.coral, 7 * s); }
  else hair(c, q => { for (let i = 0; i < 3; i++) { const ly = -L - h + h * (0.3 + i * 0.22); q.moveTo(-w * 0.36, ly); q.lineTo(w * (i === 2 ? 0.1 : 0.36), ly); } }, sd + 6, { lw: 6 * s, ink: PB.coral });
  c.restore(); }
const PR_CHANT = ['BAN AI THAT', 'BUILDS AI'];
const PR_SG = { pr1: { w: 150, h: 104, lines: PR_CHANT, fs: 21, seed: 6451 }, pr2: { w: 240, h: 140, lines: PR_CHANT, fs: 34, seed: 6455 },
  pr4: { icon: 'x', seed: 6459 }, pr5: { w: 160, h: 104, lines: PR_CHANT, fs: 21, col: '#FFF6D8', seed: 6463 } };

// ---------- the front four (story people): marks, the two who walk in, when each raises the placard ----------
// (fix 1 Dec) spaced so no head meets a neighbour's head or raised fist, and every view frames each one wholly in or wholly out
const PR_P = { pr1: [365, 915, 440, 1], pr2: [620, 905, 430, 1], pr4: [1310, 915, 440, -1], pr5: [1550, 905, 425, -1] };
// (fix 1 Dec) pr1 (the nearer mark) walks in, not pr2: pr2's walk to 615 passed in front of pr1
const PR_W = { pr1: { x0: -60, x1: 365, t0: V0('protest_wide'), t1: V0('protest_wide') + 1.4, stride: 140 }, pr5: { x0: 1980, x1: 1550, t0: V0('protest_wide') + 0.1, t1: V0('protest_wide') + 1.25, stride: 140 } };
const PR_RAISE = { pr2: prCeleb[1] + 0.05, pr4: prCeleb[1] + 0.11, pr5: prCeleb[1] + 0.17, pr1: Math.max(PR_W.pr1.t1 + 0.06, prCeleb[1] + 0.23) };
// determined, not cartoon-angry: the kit's 'fedup' face without its steam puffs (fix 1 Dec: {serious}; the puffs also sat on the sticks)
EXPR.prSet = { ...EXPR.fedup, extra: undefined };
function prO(k, t) { const tc = twos(t), [x0, y, H, f] = PR_P[k], w = PR_W[k], b = prBump(tc); let x = x0, walk = null, hop = 0, rot = 0;
  if (w) { const a = walkAt(tc, { ...w, H }); x = a.x; if (a.moving) { walk = a.ph; hop = a.bob; rot = a.rot; } }
  const R = PR_RAISE[k];
  return { x, y, H, f, look: 0.5, expr: tc >= R ? 'prSet' : 'deadpan', pose: 'prMid', pose2: 'prUp', pb: snap(tc, R, 0.18), walk, hop: hop - 0.035 * H * b, rot,
    talk: 0.9 * b, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}), walking: !!(w && tc < w.t1) }; }
const PR_FRONT = ['pr1', 'pr2', 'pr4', 'pr5'];
function prFront(c, t) { for (const k of PR_FRONT) { if (!castOn(k)) continue; const o = prO(k, t), h = prHand(k, o, twos(t)); prSign(c, h[0] + o.f * 0.02 * o.H, h[1], { ...PR_SG[k], rot: -0.05 * o.f }); castFig(c, k, o, SEED[k], twos(t)); } }
const prPpl = t => PR_FRONT.map(k => { const o = prO(k, t); return [o.x, o.y, o.H, k, o.walking]; });
// (fix 1 Dec) no back row: wherever it stood, its heads met the front heads / raised fists, or the street's edge or a closer view's
// frame cut it down the side; the crowd's size comes from the walk-ins and, in `protest`, the foreground heads (PROPS.heads)
// (fix 2, 1 Dec) THE FAR CROWD (scenery, not story people: never in ppl / castOn): smaller (~0.65 of the front scale), hazed tones, standing
// back against the building front in two loose ranks, spilling past both frame sides; heads only in the gaps between the front four
// (never meeting their heads, fists or signs), none in front of the door (x 690..1230 stays clear: no_comment2's close). Some hold small
// placards (a coral X or scribbles, never words); they raise them with the front four on "celebrating" and pump on the chant.
const PR_HAZE = '#E6ECEF', prHz = (col, k = 0.38) => hexMix(col, PR_HAZE, k);
const PR_FL = [['#F2C7A5', '#2B1E1A', '#5E7A9A', 'hoodie', 'short'], ['#8D5A3B', '#1E1717', '#F26B5B', 'tee', 'curly'], ['#E0A27E', '#8A3B22', '#8FD1B0', 'sweater', 'long', 'petite'],
  ['#C68A5E', '#1E1717', '#9B8BC4', 'tee', 'cap'], ['#F5CBA7', '#6B4A2E', '#F7B32B', 'hoodie', 'bun', 'petite'], ['#B87452', '#2B1E1A', '#2E8B8B', 'sweater', 'short']];
PR_FL.forEach(([skin, hair, top, outfit, hs, build], i) => { const k = 'prc' + i;
  CAST[k] = { skin: prHz(skin, 0.3), hair: prHz(hair, 0.3), top: prHz(top, 0.45), legs: prHz('#3E3A52', 0.45), ...(hs === 'cap' ? { hat: prHz('#2E8B8B') } : {}) };
  CASTDEF[k] = { outfit, hair: hs, ...(build ? { build } : {}) }; SEED[k] = 6600 + i; });
// [x, feet y, H, look, sign (0 none, 1 scribbles, 2 X)]: one in each gap between the front pairs (its head half behind pr1 / pr4's head,
// clear of pr2 / pr5's), then the side groups: the back rank (y 776), the nearer rank (y 798) with the signs (signs only at the sides:
// in the middle they stacked behind the front four's). The two 'door' ones (half behind pr2 / pr4, beside the door) are left out of
// no_comment2's close, and the left side group (x < 260) out of `placard`'s: a scenery cheat, so a close's frame edge never cuts a
// stranger or a sign (the fault fixed earlier)
const PR_FAR = [[460, 786, 262, 1, 0], [1395, 786, 262, 3, 0], [712, 786, 260, 5, 0, 'door'], [1205, 786, 262, 0, 0, 'door'],
  [30, 776, 266, 0, 2], [118, 776, 270, 4, 0], [205, 776, 264, 2, 0], [1715, 776, 266, 5, 0], [1805, 776, 270, 1, 0], [1895, 776, 264, 0, 2],
  [75, 798, 280, 3, 0], [165, 798, 276, 5, 1], [1760, 798, 282, 4, 1], [1850, 798, 276, 2, 0]];
function prFar(c, t, close) { const tc = twos(t), b = prBump(tc);
  PR_FAR.forEach(([x, y, H, li, sg, dr], i) => { if (close && (dr || close === 'placard' && x < 260)) return; const k = 'prc' + li, f = x < 960 ? 1 : -1, R = prCeleb[1] + 0.06 * (i % 4), bb = i % 2 ? b : prBump(tc - 0.06);
    const o = { x, y, H, f, look: 0.5, expr: tc >= R ? 'prSet' : 'deadpan', pose: sg ? 'prMid' : 'hang', pose2: sg ? 'prUp' : 'hang', pb: sg ? snap(tc, R, 0.18) : 0,
      hop: -0.03 * H * bb, talk: 0.8 * bb, shadow: [H * 0.16, H * 0.024], ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}) };
    if (sg) { const h = prHand(k, o, tc); prSign(c, h[0] + f * 0.02 * H, h[1], { s: 0.6, w: 160, h: 104, icon: sg === 2 ? 'x' : undefined, col: prHz('#FFFFFF', 0.25), rot: -0.05 * f, seed: 6610 + i * 7 }); }
    castFig(c, k, o, SEED[k] + i, tc); }); }

// ---------- the glass door: a lobby desk behind it, the crowd's placards reflected (bobbing on the beats), the blind on "comment" ----------
const PR_BL = { t0: prComment[1] + 0.03, t1: prComment[1] + 0.36 };
function prDoor(c, t) { const tc = twos(t), b = prBump(tc), hb = 160 * snapOut(clamp((t - PR_BL.t0) / (PR_BL.t1 - PR_BL.t0)));
  c.save(); c.beginPath(); c.rect(780, 600, 360, 160); c.clip();
  mshape(c, q => q.rect(840, 708, 240, 56), hexMix(PT.glass, PB.ink, 0.22), { seed: 6520, dx: 0, dy: 0, lw: 2 });           // the reception desk inside
  c.save(); c.globalAlpha = 0.28; for (const [rx, sd] of [[850, 6521], [1062, 6523]]) { const ry = 618 - 12 * b;
    c.fillStyle = '#FFFFFF'; c.fillRect(rx - 42, ry, 84, 44); c.fillRect(rx - 3, ry + 44, 6, 60); } c.restore();
  if (hb > 0) { mshape(c, q => q.rect(780, 596, 360, hb + 4), '#ECE6D6', { seed: 6525, dx: 0, dy: 0, lw: 2 });
    hair(c, q => { for (let y = 612; y < 596 + hb; y += 14) { q.moveTo(782, y); q.lineTo(1138, y); } }, 6526, { lw: 1.6, ink: '#B9AE99' });
    mshape(c, q => q.rect(780, 592 + hb, 360, 8), PT.steelDk, { seed: 6527, dx: 0, dy: 0, lw: 1.6 }); }
  c.restore();
  mshape(c, q => { q.moveTo(960, 600); q.lineTo(960, 760); }, null, { seed: 2107, lw: 4 });                                 // the door's middle line + handles (the kit's), over the blind
  for (const hx of [944, 976]) mshape(c, q => q.rect(hx - 3, 660, 6, 50), PT.steelDk, { seed: 2108 + hx, dx: 0, dy: 0, lw: 1.6 }); }

// ---------- the street ----------
function prStreet(c, t, o = {}) {
  drawPlace(c, 'officefront', t, placeO({ name: 'ANTHROPIC', extras: false }, { name: '' }), { near: cc => { prDoor(cc, t);
    cc.save(); cc.beginPath(); cc.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); cc.clip();
    prFar(cc, t, o.close); prFront(cc, t); if (o.heads) PROPS.heads(cc, 150, 1800, 935, { t, seed: 6480 }); cc.restore(); } }); }

// ---------- the hall: two long tables, the academics seated behind them, the long statement along both ----------
const PR_AC = [];
// (fix 1 Dec) wider spacing, the back row higher and smaller, and the back row signs close in front of its own body: heads and arms
// of the two rows no longer meet (they did at 150 px apart with the reach between the front heads)
[240, 570, 900, 1230, 1560].forEach((x, i) => { PR_AC.push({ k: 'prA' + (2 * i), x, y: 905, H: 380, f: 1, row: 0 }); PR_AC.push({ k: 'prA' + (2 * i + 1), x: x + 165, y: 700, H: 300, f: -1, row: 1 }); });
PR_AC.forEach((a, i) => { a.ts = prOver + 0.12 + i * 0.29; a.sy = a.row ? 574 : 730; a.s0 = a.row ? 12 : 60; });
function prAcO(a, t) { const tc = twos(t), b = { x: a.x, y: a.y, H: a.H, f: a.f, look: 0.5, expr: 'deadpan', ...(CASTDEF[a.k].build ? { build: CASTDEF[a.k].build } : {}) };
  const d = tc - a.ts; if (d < 0 || d > 0.85) return b;
  const u = clamp((d - 0.12) / 0.33), nm = 'prR_' + a.k; reachPose(nm, b, 'r', [a.x + a.f * (a.s0 + 40 * u), a.sy], 'fist', 'hang');
  return { ...b, pose: 'hang', pose2: nm, pb: d < 0.6 ? E(d / 0.12) : 1 - E((d - 0.6) / 0.22), look: 0.8 }; }
function prSigPts(x0, y, f, sd) { const P = []; for (let i = 0; i <= 24; i++) P.push([x0 + f * 40 * i / 24, y + 3 - Math.abs(Math.sin(i * 0.9 + sd)) * 7]); return P; }
function prSig(c, a, tc) { const u = clamp((tc - a.ts - 0.12) / 0.33); if (u > 0) strokePart(c, prSigPts(a.x + a.f * a.s0, a.sy, a.f, a.x), u, PB.ink, 2.4); }
function prOldSigs(c, row) { const y = row ? 576 : 730, mine = PR_AC.filter(a => a.row === row);
  c.save(); c.globalAlpha = 0.55; for (let x = row ? 350 : 220; x < (row ? 1760 : 1720); x += 46) { if (mine.some(a => Math.abs(x - (a.x + a.f * (a.s0 + 20))) < 70)) continue;
    strokePart(c, prSigPts(x, y, 1, x * 0.37), 1, PB.ink, 2); } c.restore(); }
function prAcDraw(c, a, t) { if (!castOn(a.k)) return; const tc = twos(t), o = prAcO(a, t); castFig(c, a.k, o, SEED[a.k], tc);
  const h = prHand(a.k, o, tc); mshape(c, q => capsule(q, h[0] - a.f * 6, h[1] - 22, h[0] + a.f * 5, h[1] + 16, 4, 3), PB.coral, { seed: 6540 + a.x, dx: 1, dy: 1, lw: 2 }); }
function prHall(c, t) { const tc = twos(t);
  roomShell(c, { wall: PT.cream, floor: PT.lav, seed: 6530, floorPat: 'boards' });
  PROPS.shelf(c, 110, 250, 200, 480, { seed: 6531 }); PROPS.shelf(c, 1610, 250, 200, 480, { seed: 6532 });
  // the back table (on a riser): top + the statement + signatures, the people, then its front panel over their legs
  mshape(c, q => q.rect(300, 560, 1520, 30), PT.woodLt, { seed: 6533 }); mshape(c, q => q.rect(330, 564, 1460, 20), '#FFFFFF', { seed: 6534, dx: 1, dy: 1, lw: 2 });
  prOldSigs(c, 1); PR_AC.filter(a => a.row).forEach(a => prSig(c, a, tc)); PR_AC.filter(a => a.row).forEach(a => prAcDraw(c, a, t));
  mshape(c, q => q.rect(300, 590, 1520, 174), PT.wood, { seed: 6535 });
  // the front table: top + the statement (its first page with the text at the left), the people, the panel, the scroll's end hanging to the floor
  mshape(c, q => q.rect(150, 712, 1620, 34), PT.woodLt, { seed: 6536 }); mshape(c, q => q.rect(180, 717, 1560, 24), '#FFFFFF', { seed: 6537, dx: 1, dy: 1, lw: 2 });
  prOldSigs(c, 0); PR_AC.filter(a => !a.row).forEach(a => prSig(c, a, tc)); PR_AC.filter(a => !a.row).forEach(a => prAcDraw(c, a, t));
  mshape(c, q => q.rect(150, 746, 1620, 160), PT.wood, { seed: 6538 });
  mshape(c, q => { q.moveTo(180, 741); q.lineTo(250, 741); q.quadraticCurveTo(262, 840, 236, 926); q.lineTo(150, 926); q.quadraticCurveTo(178, 840, 180, 741); q.closePath(); }, '#FFFFFF', { seed: 6539, dx: 1, dy: 1, lw: 2.4 });
  hair(c, q => { for (let i = 0; i < 7; i++) { const y = 770 + i * 20; q.moveTo(186 + i * 0.5, y); q.lineTo(232 - i * 1.5, y); } }, 6541, { lw: 2, ink: PT.slate });
  cue(c, t, prNinety + 0.02, '90+', 960, 330, { size: 110, seed: 6490 }); }

// ---------- the office: THE pledge frame (Part 5's new, longer one: p5_rsp.js rpFrame 'new', copied), the brake upright beside it ----------
const PR_FR = [1170, 196, 280, 440], PR_NAIL = [1310, 172];
function prFrame(c, t) { const [x, y, w, h] = PR_FR, sd = 5060, fd = 1 - 0.5 * E((t - prWeak) / 0.9);
  mshape(c, q => { q.moveTo(x + 46, y - 14); q.lineTo(PR_NAIL[0], PR_NAIL[1]); q.lineTo(x + w - 46, y - 14); }, null, { seed: sd + 9, lw: 2.4 });
  mshape(c, q => q.rect(x - 14, y - 14, w + 28, h + 28), PT.woodDk, { seed: sd }); mshape(c, q => q.rect(x, y, w, h), PT.cream, { seed: sd + 1, dx: 3, dy: 2 });
  c.save(); c.globalAlpha = fd; mtext(c, 'OUR PLEDGE', x + w / 2, y + 50, 32, null, { seed: sd + 2 });
  hair(c, q => { for (let i = 0; i < 13; i++) { const ly = y + 86 + i * 22; q.moveTo(x + 26, ly); q.lineTo(x + w - 26 - (i === 12 ? 110 : (i * 29) % 46), ly); } }, sd + 5, { lw: 2.6, ink: PT.slate });
  const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([x + w * (0.5 + 0.38 * u), y + h - 34 - Math.abs(Math.sin(u * 17)) * 16]); } strokePart(c, P, 1, PB.ink, 3); c.restore(); }
// the academics' quote card (Part 5's dmCard style, page coordinates, sized for this close): slides on over the frame on "pledges"
const PR_CD = { in: prPledges[1] + 0.03 }; Object.assign(PR_CD, { land: PR_CD.in + 0.3, l1: PR_CD.in + 0.32, l2: PR_CD.in + 0.48, ul: PR_HIT - 0.2, src: PR_HIT + 0.42, date: PR_HIT + 1.1 });
const PR_CR = { x: 1165, y: 290, w: 420, h: 280 };          // (fix 1 Dec) x 1100 -> 1165: its corner sat on the wall clock
function prCard(c, t) { const d = t - PR_CD.in; if (d < 0) return; const { x, y, w, h } = PR_CR, off = (1 - snapOut(clamp(d / 0.3))) * 700, rot = 0.03 * (1 - clamp(d / 0.3));
  c.save(); c.translate(x + w / 2 + off, y + h / 2); c.rotate(rot); c.translate(-w / 2, -h / 2);
  mshape(c, q => q.rect(0, 0, w, h), '#FFFDF6', { seed: 6500, dx: 3, dy: 2, lw: 3 }); mshape(c, q => q.rect(0, 0, w, 40), PB.teal, { seed: 6501, dx: 2, dy: 1, lw: 2.6 });
  writeOn(c, t, PR_CD.date, 'NOVEMBER 2026', w / 2, 28, 20, '#FFFFFF', { rate: 34, seed: 6502 });
  writeOn(c, t, PR_CD.l1, '"NOT A SAFE', 30, 105, 44, null, { rate: 34, align: 'left', seed: 6503 });
  writeOn(c, t, PR_CD.l2, 'AI COMPANY"', 30, 175, 44, PB.coral, { rate: 34, align: 'left', seed: 6505 });
  if (t >= PR_CD.ul) underlineOn(c, t, PR_CD.ul, 26, 36 + textW(c, 'AI COMPANY"', 44), 192, { col: PB.coral, lw: 6, seed: 6507 });
  writeOn(c, t, PR_CD.src, '90+ ACADEMICS AND AI-SAFETY EXPERTS', w / 2, 248, 17, null, { rate: 40, seed: 6508 });
  c.restore();
  if (t >= PR_CD.land) { const k = pop(clamp((t - PR_CD.land) / 0.2)); c.save(); c.translate(x + w - 26, y + 8); c.scale(k, k); mshape(c, q => q.arc(0, 0, 9, 0, 7), PB.coral, { seed: 6509, dx: 1, dy: 1, lw: 2 }); c.restore(); } }
function prOffice(c, t) { drawPlace(c, 'office', t, placeO({ ...OFFO2, pledge: ' ' }, {}), { near: cc => lever(cc, BRK.lever[0], BRK.lever[1], 0, { L: BRK.L }) });
  prFrame(c, t); swipeLabel(c, t, prQuiet + 0.05, 930, 522, 'THEY SAY', { size: 26, seed: 6512 }); prCard(c, t); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // wide, a level rise: the street, the closed door; two protesters walk in, every placard goes up on "celebrating"
  protest_wide: { mv: LEVEL.low([1.0, 960, 540]), draw: (c, t) => prStreet(c, t), ppl: prPpl },
  // closer wide (1.0 -> 1.33), hand-held: the crowd chants (heads in front for depth); SAN FRANCISCO on "San", 100+ on "hundred"
  protest: { mv: MOVE.hand([1.9, 1340, 590]), draw: (c, t) => { prStreet(c, t, { heads: true });
    swipeLabel(c, t, prSan, 1010, 486, 'SAN FRANCISCO', { size: 30, seed: 6513 }); cue(c, t, prHund, '100+', 985, 388, { size: 70, seed: 6514 }); }, ppl: prPpl },
  // pr2's bust and her placard, small jolts on the chanted words
  placard: { mv: MOVE.shake([2.2, 675, 470], { hits: [[prBan + 0.02, 2.5], [prAI1 + 0.02, 2.5], [prBuilds + 0.02, 2.5]] }), draw: (c, t) => prStreet(c, t, { close: 'placard' }), ppl: prPpl },
  // the hall, a slow pan: the academics sign in turn
  signers: { mv: MOVE.pan([1.05, 960, 520], { d: 60 }), draw: prHall, ppl: () => PR_AC.map(a => P2(a.x, a.y, a.H, a.k)) },
  // the pledge close (the brake at the left), a slow push, a jolt on THE BIG BEAT
  pledge_fade: { mv: { a: [2.0, 1290, 420], b: [2.07, 1300, 418], hits: [[PR_HIT, 5]] }, draw: prOffice },
  // the closed glass door, a slow push; ANTHROPIC: NO COMMENT; the blind comes down
  no_comment2: { mv: MOVE.push([4.3, 960, 680]), draw: (c, t) => { prStreet(c, t, { close: true }); swipeLabel(c, t, prDecl + 0.05, 775, 782, 'ANTHROPIC: NO COMMENT', { size: 24, seed: 6515 }); }, ppl: prPpl } });

// ---------- sounds: every visible action, nothing else ----------
// Beds: the street's road-traffic + a low crowd (the chant) over the street views; none in the hall or the office (cut back to the street at no_comment2).
BEDS.push(['road-traffic', V0('protest_wide'), V1('placard')], ['crowd-talking', V0('protest_wide'), V1('placard'), bedGain('crowd-talking', -47)],
  ['road-traffic', V0('no_comment2'), V1('no_comment2'), bedGain('road-traffic', -35)], ['crowd-talking', V0('no_comment2'), V1('no_comment2'), bedGain('crowd-talking', -46)]); // main chat 1 Dec sound pass: short bed measured < -40 LUFS (barely heard), raised
// Big beat: PR_HIT (0.45 s after "pledges.", in the pause): the coral underline lands under AI COMPANY: 'drum-impact-subtle' + a soft 'stamp-thud', camera jolt.
EVENT_BLOCKS.push((add, ev, S) => {
  // protest_wide: the two walk in, the placards go up, the first pump
  ev.push(...stepEvents(PR_W.pr1.t0, PR_W.pr1.t1, PR_W.pr1.x1 - PR_W.pr1.x0, { stride: 140, gain: -24 }), ...stepEvents(PR_W.pr5.t0, PR_W.pr5.t1, PR_W.pr5.x0 - PR_W.pr5.x1, { stride: 140, gain: -24 }));
  add(PR_RAISE.pr2 + 0.04, 'sweep-small', -22); add(PR_RAISE.pr1 + 0.04, 'sweep-small', -26);
  // the chant: one soft swish per pump (quieter on the reflections)
  PR_BEATS.forEach(b => add(b + 0.04, 'sweep-small', b >= V0('no_comment2') ? -34 : -29));
  // protest: SAN FRANCISCO, 100+
  add(prSan + 0.02, S.badge, -16); ev.push(...cueEvents([{ t: prHund }]));
  // signers: 90+, a pen on paper for each signature
  ev.push(...cueEvents([{ t: prNinety + 0.02 }])); PR_AC.forEach((a, i) => add(a.ts + 0.12, 'pen-signing', -24 - (i % 3)));
  // pledge_fade: THEY SAY, the words fade, the card slides on + its pin, the key words, THE BIG BEAT, the source, the date
  add(prQuiet + 0.07, S.badge, -16); add(prWeak + 0.05, 'short-wind-swoosh', -30);
  add(PR_CD.in, 'paper-slide', -14); add(PR_CD.land, S.badge, -22); add(PR_CD.l1, S.write, -18); add(PR_CD.l2, S.write, -20);
  add(PR_HIT, 'drum-impact-subtle', -10); add(PR_HIT + 0.01, 'stamp-thud', -22); add(PR_CD.src, S.write, -22); add(PR_CD.date, S.write, -24);
  // no_comment2: the tag, the blind rolls down and stops
  add(prDecl + 0.07, S.badge, -16); add(PR_BL.t0, 'short-wind-swoosh', -24); add(PR_BL.t1, 'wood-hard-hit', -28); });
