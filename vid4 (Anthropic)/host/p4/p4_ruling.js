// p4_ruling.js · Part 4 block F "Ruling" (script shot a4_ruling, script.txt 639-660): court_wide, judge, fair_use, copy_ok, mountain,
// value_books, two_stacks. The courtroom, JUNE 2025: Judge William Alsup (real, named: p4.js `alsup`, never speaks) on a raised bench;
// LEFT table = Anthropic's lawyer `alw`, RIGHT table = the authors' lawyer `aul`, the three authors au1-3 standing right of it; the neat
// bought stack (boughtStack) stands on the right end of alw's table. The grey mountain of pirated copies (greyMountain seed 4300, block C's
// call shape) rises in the well in front of the bench on "pirated copies". Big beat: Alsup's gavel comes down on "trial" and a TRIAL stamp
// slams onto the mountain (RU_TRIAL, ~115.16 s; anchor 'wood-hard-hit' + 'stamp-thud').
// The script's law_host view was folded into fair_use (timeline): fair_use is staged as a WIDE of the court with the open law book big in
// the page's front margin, so the host can pop up (B, over the book's right page, thinking present) over it on "the part of copyright law".
// Every name here starts with `ru` (one global scope with the other blocks). Timing only from the voice (T / wd / V0 / V1).

// ---------- times (all from the voice) ----------
const ruA = V0('court_wide'), ruB = V0('judge'), ruC = V0('fair_use'), ruD = V0('copy_ok'), ruE = V0('mountain'), ruF = V0('value_books'), ruG = V0('two_stacks');
const ruWJune = wd('June', ruA - 0.2), ruWJudge1 = wd('judge', ruA), ruWRules1 = wd('rules', ruA), ruWHalf = wd('half', ruA), ruWAnth = wd('Anthropic', ruA);
const ruWWill = wd('William', ruB - 0.1), ruWRules2 = wd('rules', ruB), ruWBooks = wd('books', ruB);
const ruWFair = wd('fair', ruB), ruWUse = wd('use', ruWFair[1]), ruWThats = wd("That's", ruWFair[1]), ruWCopyr = wd('copyright', ruWFair[1]), ruWLaw = wd('law', ruWCopyr[1]);
const ruWAllows = wd('allows', ruD - 0.1), ruWCopying = wd('copying', ruD - 0.1), ruWBut = wd('But', ruWCopying[2]), ruWPir = wd('pirated', ruWBut[1]), ruWCopies = wd('copies', ruWPir[1]);
const ruWSeven = wd('seven', ruWPir[1]), ruWMillion = wd('million', ruWSeven[1]), ruWStory = wd('story', ruWSeven[1]), ruWGoes = wd('goes', ruWStory[1]), ruWTrial = wd('trial', ruWStory[1]);
// court_wide: Alsup looks up from the ruling on "judge", one knock of the gavel on "rules", HALF GOOD NEWS on "half"; alw's brows go up on
// "Anthropic", aul's hmph in the gap after "Anthropic."
const RU_UP1 = ruWJudge1[1], RU_KNOCK1 = ruWRules1[1] + 0.1, RU_HALF = ruWHalf[1], RU_RAISE = ruWAnth[1], RU_HMPH = ruWAnth[2] + 0.03;
// judge: a page turned at the cut, WILLIAM ALSUP on "William", eyes up over the glasses on "rules", the sheaf tapped square on "books"
const RU_FLIP = ruB + 0.08, RU_TAG = ruWWill[1] + 0.02, RU_UP2 = ruWRules2[1], RU_TAP = ruWBooks[1];
// fair_use: the law book slides up into the front margin and lands, FAIR USE highlights on "fair", COPYRIGHT LAW writes on "copyright";
// alw nods on "use."; the host pops up (B, over the book's right page) on "That's" and presents on "the part of copyright law"; the book slides away before the cut
const RU_BK0 = ruC + 0.02, RU_BKLAND = ruC + 0.2, RU_HL = ruWFair[1] + 0.03, RU_CL = ruWCopyr[1] + 0.02, RU_NOD1 = ruWUse[2] + 0.02, RU_SLUMP = ruWUse[2] + 0.3, RU_BKOUT = ruWLaw[2] - 0.02;
// copy_ok: the green tick on "allows", alw's thumbs-up nod in the gap after "copying."
const RU_TICK = ruWAllows[1] + 0.02, RU_THUMB = ruWCopying[2] + 0.05;
// mountain: the grey pile rises on "pirated copies" (three heavy landings), the room reacts; alw's worried sigh in the gap after "copies,"
const RU_RISE0 = ruWPir[1] + 0.02, RU_RISE1 = ruWCopies[2] - 0.04, RU_LANDS = [0.12, 0.42, 0.95].map(u => lerp(RU_RISE0, RU_RISE1, u) + 0.04), RU_GASP = RU_RISE0 + 0.2, RU_PRES1 = ruWCopies[1], RU_WORRY = ruWCopies[2] + 0.03;
// value_books: the tally spins up to 7,000,000 as "seven million" is said, dings past it, then keeps creeping ("more than")
const RU_SPIN0 = ruF + 0.04, RU_7M = ruWMillion[2], RU_SLIDE = ruF + 1.3;
// two_stacks: aul nods on "another story", au2's mm-hmm in the gap after "story.", alw droops; the gavel up on "goes", DOWN on "trial":
// the TRIAL stamp slams onto the mountain (the block's big beat); the authors cheer after it
const RU_NOD2 = ruG + 0.12, RU_MMH = ruWStory[2] + 0.06, RU_DROOP = ruWStory[2] + 0.3, RU_LIFT = ruWGoes[1], RU_TRIAL = ruWTrial[1] + 0.06, RU_CHEER = RU_TRIAL + 0.22;

// ---------- the room (the kit's courtroom, composed here: a plain upper wall for tags, wood wainscot, no witness box, my own bench height) ----------
const RU_BENCH = { x0: 560, x1: 1080, top: 500, bot: 780 };
const RU_JG = [820, 700, 380];                                                      // Alsup behind the raised bench (chest up shows)
const RU_ALW = [300, 915, 440], RU_AUL = [1300, 915, 440];                          // the lawyers behind their tables
const RU_AU = { au1: [1476, 800, 335], au2: [1638, 802, 320], au3: [1800, 804, 335] };   // the authors, standing right of their lawyer's table
const RU_TBL = { alw: [330, 960, 340, 170], aul: [1300, 960, 300, 170] };   // [x, bottom, w, h] (desk tops 790 / 800)
const RU_STK = [440, 790], RU_MT = [810, 900, 480, 330];                            // the bought stack on alw's table; the mountain (x, base, w, h)
const RU_GAV = [960, 500];                                                         // the gavel's sound block on the bench top
const ruWords = () => R_().words;                                                   // world words switch off for the host's cover check
function ruBack(c, t) { paperB(c, 7400); spiral(c); const { x0, x1, top, hz, fl } = ROOM;
  mshape(c, q => q.rect(x0, top, x1 - x0, hz - top), '#F2DDB8', { seed: 7401, dx: 9 });                                   // a plain upper wall
  mshape(c, q => { q.moveTo(x0, hz); q.lineTo(x1, hz); q.lineTo(x1 + 60, fl); q.lineTo(x0 - 60, fl); q.closePath(); }, PT.blush, { seed: 7402 });
  c.save(); c.beginPath(); c.moveTo(x0, hz); c.lineTo(x1, hz); c.lineTo(x1 + 60, fl); c.lineTo(x0 - 60, fl); c.closePath(); c.clip();
  hair(c, q => { for (let i = -9; i <= 9; i++) { q.moveTo(960 + i * 100, hz); q.lineTo(960 + i * 128, fl); } }, 7403); c.restore();
  mshape(c, q => q.rect(x0, 520, x1 - x0, hz - 520), PT.woodDk, { seed: 7404, dx: 6 });                                    // wood panels, lower wall
  hair(c, q => { for (let x = x0 + 30; x < x1 - 100; x += 140) q.rect(x, 548, 104, hz - 576); }, 7405, { ink: '#8A5A2E', lw: 2.6 });
  mshape(c, q => { q.moveTo(x0, 520); q.lineTo(x1, 520); }, null, { seed: 7406, lw: 4 });
  PROPS.seal(c, 820, 238, 70, { seed: 7407 });                                                                              // scales, no words
  PROPS.flag(c, 470, 700, 400, { t, col: PB.teal, seed: 7408 }); PROPS.flag(c, 1170, 700, 400, { t, col: PB.coral, seed: 7409, f: -1 });
  PROPS.door(c, 1680, 330, 150, 410, { col: PT.woodDk, glass: false, seed: 7410 }); }
// the raised bench + the gavel's block (the mallet is drawn in Alsup's hand)
function ruMid(c) { PROPS.judgeBench(c, RU_BENCH.x0, RU_BENCH.x1, RU_BENCH.top, RU_BENCH.bot, { seed: 7420 });
  mshape(c, q => q.ellipse(RU_GAV[0], RU_GAV[1] - 12, 34, 10, 0, 0, 7), PT.woodDk, { seed: 7421, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => q.rect(RU_GAV[0] - 34, RU_GAV[1] - 12, 68, 12), PT.woodDk, { seed: 7422, dx: 2, dy: 1, lw: 2.4 }); }
function ruTables(c) { for (const k of ['alw', 'aul']) { const [x, y, w, h] = RU_TBL[k]; PROPS.desk(c, x, y, { w, h, col: PT.woodLt, seed: 7430 + (k === 'alw' ? 0 : 3) }); }
  PROPS.papers(c, RU_TBL.alw[0] - 90, RU_TBL.alw[1] - RU_TBL.alw[3], { n: 2, seed: 7440 }); PROPS.papers(c, RU_TBL.aul[0] - 70, RU_TBL.aul[1] - RU_TBL.aul[3], { n: 3, seed: 7443 }); }

// ---------- people ----------
// a person drawn in passes (Part 3's muPaint): 'all' minus the arms in S, or 'arms' = only those arms (the judge's arms go over the bench)
const ruArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function ruPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const sd = SEED[k], L = life(sd, tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => ruArmP(q, S)), armStart: 0, feats: [] }, pal, sd); return; }
  if (p.shadow !== false) shadowE(c, p.x, p.y + 4, 70, 10, 0.1);
  drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !ruArmP(q, S)) } : F, pal, sd); }

// Alsup: the ruling (a sheaf) in his left hand, the gavel in his right, its head resting on the block. Reads (eyes down to the sheaf);
// looks up on "judge"; knocks on "rules"; turns a page as the medium opens; eyes up over the glasses on "rules"; taps the sheaf square on
// "books"; looks at the mountain as it rises; lifts the gavel on "goes" and brings it down on "trial".
const RU_SH = [742, 524];                                                           // where his left fist holds the sheaf (on the bench top)
const RU_GREST = [926, 496], RU_GHIGH = [910, 404];                               // his right fist: the gavel at rest (head on the block) / raised
function ruStrike(tc, tLift, tHit) { if (tc < tLift || tc > tHit + 0.4) return null; if (tc < tHit - 0.1) return { u: E((tc - tLift) / Math.max(0.12, tHit - 0.1 - tLift)), hit: 0 };
  if (tc < tHit) return { u: 1 - (tc - (tHit - 0.1)) / 0.1, hit: 0 }; return { u: 0, hit: Math.exp(-14 * (tc - tHit)) }; }
function ruGavelU(tc) { const s1 = ruStrike(tc, RU_KNOCK1 - 0.24, RU_KNOCK1), s2 = ruStrike(tc, RU_LIFT, RU_TRIAL); return s1 || s2 || { u: 0, hit: 0 }; }
function ruJudgeO(tc) { const [x, y, H] = RU_JG, o = { x, y, H, f: 1, look: 0.3, expr: 'deadpan', shadow: false, pose: 'hang', pose2: 'hang', pb: 1 };
  const up = (a, d) => tc >= a && tc < a + d;
  if (up(RU_UP1, 1.3) || up(RU_UP2, 1.25)) { o.look = 0.5; o.expr = 'raised'; const d = tc - (up(RU_UP1, 1.3) ? RU_UP1 : RU_UP2); o.hop = -0.01 * H * snap(d, 0.04) * (1 - E((d - 1.0) / 0.25)); }
  if (tc >= RU_GASP - 0.1 && tc < ruF) { o.look = 0.42; o.expr = tc < RU_GASP + 0.9 ? 'raised' : 'deadpan'; }
  if (tc >= RU_LIFT) { o.look = 0.5; o.expr = 'deadpan'; }
  // right hand: the gavel (or the page turn at the start of `judge`)
  const g = ruGavelU(tc); let rh = [lerp(RU_GREST[0], RU_GHIGH[0], g.u), lerp(RU_GREST[1], RU_GHIGH[1], g.u) + 3 * g.hit];
  const pf = tc - RU_FLIP; if (pf > -0.06 && pf < 0.62) { const go = E((pf + 0.06) / 0.14), back = E((pf - 0.42) / 0.2), tgt = [RU_SH[0] + 30 - 70 * E(clamp((pf - 0.1) / 0.3)), RU_SH[1] - 52];
    rh = [lerp(lerp(RU_GREST[0], tgt[0], go), RU_GREST[0], back), lerp(lerp(RU_GREST[1], tgt[1], go), RU_GREST[1], back)]; }
  // left hand: the sheaf, two little taps down on "books"
  let lh = [...RU_SH]; for (const tt of [RU_TAP, RU_TAP + 0.16]) { const d = tc - tt; if (d >= 0 && d < 0.14) lh[1] -= 14 * Math.sin(Math.PI * d / 0.14); }
  if (tc >= RU_TAP && tc < RU_TAP + 0.4) o.hop = (o.hop || 0) + 0.008 * H * Math.sin(Math.PI * (tc - RU_TAP) / 0.4);   // a small nod with it
  if (tc >= RU_TRIAL && tc < RU_TRIAL + 0.3) o.hop = (o.hop || 0) + 0.01 * H * Math.exp(-10 * (tc - RU_TRIAL));
  reachPose('ruJgL', o, 'l', lh, 'fist'); reachPose('ruJg', o, 'r', rh, 'fist', 'ruJgL'); return { ...o, pose: 'ruJg', pose2: 'ruJg', pb: 1, g }; }
// the ruling held in his left fist, standing on the bench top; a page turns over (pf 0..1) when his right hand flips it
function ruSheaf(c, tc, hx, hy) { const w = 62, h = 52; c.save(); c.translate(hx - 22, hy + 4); c.rotate(-0.06);
  mshape(c, q => q.rect(-w / 2, -h, w, h), '#FFFFFF', { seed: 7450, dx: 2, dy: 1, lw: 2.4 });
  hair(c, q => { for (let i = 0; i < 3; i++) { q.moveTo(-w / 2 + 9, -h + 14 + i * 12); q.lineTo(w / 2 - 9 - (i % 2) * 12, -h + 16 + i * 13); } }, 7451, { lw: 1.8 });
  const pf = clamp((tc - RU_FLIP - 0.1) / 0.3); if (pf > 0 && pf < 1) { const sx = Math.cos(Math.PI * pf);   // the page swings over its left edge
    c.save(); c.translate(-w / 2, 0); c.scale(sx, 1); mshape(c, q => q.rect(0, -h + 2, w, h - 2), pf < 0.5 ? '#FFFFFF' : '#F1E8D6', { seed: 7452, dx: 1, dy: 1, lw: 2.2 }); c.restore(); }
  c.restore(); }
// the gavel in his right fist: handle out to the right, the head at its end (down on the block at rest, up-tilted when lifted)
function ruMallet(c, hx, hy, u) { const a = lerp(0.05, -0.95, u); c.save(); c.translate(hx, hy); c.rotate(a);
  mshape(c, q => q.rect(-6, -5, 56, 10), PT.wood, { seed: 7455, dx: 1, dy: 1, lw: 2.2 }); mshape(c, q => rrect(q, 44, -17, 26, 34, 5), PT.woodDk, { seed: 7456, dx: 1, dy: 1, lw: 2.4 }); c.restore(); }
function ruJudgeFar(c, t) { const tc = t >= RU_TRIAL && twos(t) < RU_TRIAL ? RU_TRIAL : twos(t); ruPaint(c, 'alsup', ruJudgeO(tc), tc, 'all', ['l', 'r']); }
function ruJudgeNear(c, t) { if (!castOn('alsup')) return; const tc = t >= RU_TRIAL && twos(t) < RU_TRIAL ? RU_TRIAL : twos(t), o = ruJudgeO(tc), [lx, ly] = handOf('alsup', o, 'l'), [rx, ry] = handOf('alsup', o, 'r');
  const flip = tc - RU_FLIP > -0.06 && tc - RU_FLIP < 0.62; ruSheaf(c, tc, lx, ly); if (flip) ruMallet(c, RU_GREST[0], RU_GREST[1], 0); else ruMallet(c, rx, ry, o.g.u); ruPaint(c, 'alsup', o, tc, 'arms', ['l', 'r']); }

// the two lawyers and the authors: each view's reactions in one list per person (the same list drives the picture and the sounds)
POSE.ruThumb = { l: [-0.03, 0.28, 'fist'], r: [0.2, -0.02, 'thumb'] };              // a thumbs-up toward the bought stack (he faces left)
const RU_R = {
  alw: [['raise', RU_RAISE, {}], ['nod', RU_NOD1, { expr: 'proud' }], ['nod', RU_THUMB, { pose: 'present', expr: 'grin', D: 1.0 }], ['worry', RU_WORRY, {}], ['slump', RU_DROOP, { vox: false }]],
  aul: [['hmph', RU_HMPH, {}], ['slump', RU_SLUMP, { vox: false, D: 1.2 }], ['nod', RU_NOD2, { expr: 'grin', vox: false }]],
  au1: [['surprise', RU_GASP, { vox: false, pose: 'hang' }], ['cheer', RU_CHEER, { vox: false, D: 1.0 }]],
  au2: [['nod', RU_MMH, { expr: 'grin' }]],
  au3: [['cheer', RU_CHEER + 0.06, { vox: false, D: 1.0 }]] };
// base options per person over the block: where they look and stand
function ruAlwO(tc) { const [x, y, H] = RU_ALW, f = 1;   // looks at the bought stack (her table's right end) in copy_ok
  return { x, y, H, f, look: tc >= ruD && tc < ruE ? 0.8 : tc >= RU_RISE0 && tc < ruF ? 0.75 : 0.35, expr: tc >= RU_WORRY && tc < ruF ? 'worried' : tc >= RU_DROOP ? 'worried' : 'deadpan' }; }
function ruAulO(tc) { const [x, y, H] = RU_AUL, pres = tc >= RU_PRES1 && tc < ruF;   // presents the mountain to the bench on "copies"
  const o = { x, y, H, f: -1, look: 0.4, expr: tc >= RU_PRES1 ? 'smirk' : 'deadpan', pose: 'hang', pose2: pres ? 'present' : 'hang', pb: pres ? snap(tc, RU_PRES1, 0.18) : 0 };
  return o; }
function ruAuO(k, tc) { const [x, y, H] = RU_AU[k]; const o = { x, y, H, f: -1, look: tc >= RU_RISE0 && tc < ruF ? 0.8 : 0.45, expr: 'deadpan' };
  if (k === 'au3') { o.pose = 'crossed'; o.pose2 = 'crossed'; o.pb = 1; }
  if (k === 'au1' && tc >= RU_GASP + 0.5 && tc < ruF) o.expr = 'shocked';
  if (k === 'au2') Object.assign(o, busy('glance', tc, 7, H), { look: tc >= RU_RISE0 && tc < ruF ? 0.8 : busy('glance', tc, 7, H).look * 0.6 });
  if (tc >= RU_TRIAL) { o.look = 0.6; o.expr = 'excited'; }
  return o; }
// the room's people: who.far = the judge; who.near = the mountain (behind them), the lawyers, the authors, the judge's arms
function ruPeople(c, t, o = {}) { const tc = twos(t);
  if (o.mountain) greyMountain(c, RU_MT[0], RU_MT[1], RU_MT[2], RU_MT[3], { seed: 4300, rise: o.mountain(t) });
  ruJudgeNear(c, t);
  whoR(c, 'alw', ruAlwO(tc), t, RU_R.alw); whoR(c, 'aul', ruAulO(tc), t, RU_R.aul);
  for (const k of ['au1', 'au2', 'au3']) whoR(c, k, ruAuO(k, tc), t, RU_R[k]); }
// the mountain's rise: rows come up from the floor between RU_RISE0 and RU_RISE1 (a little bounce as the last row lands)
const ruRise = t => t < RU_RISE0 ? 0 : clamp((t - RU_RISE0) / (RU_RISE1 - RU_RISE0));
function ruRoom(c, t, o = {}) { ruBack(c, t); ruJudgeFar(c, t); ruMid(c); ruPeople(c, t, o); ruTables(c);
  boughtStack(c, RU_STK[0], RU_STK[1], 7, { s: 0.62 }); }
const RU_PPL = t => [P2(...RU_JG, 'alsup'), P2(...RU_ALW, 'alw'), P2(...RU_AUL, 'aul'), ...['au1', 'au2', 'au3'].map(k => P2(...RU_AU[k], k))];

// ---------- fair_use: the open law book in the page's front margin ----------
const RU_BK = { x: 850, y: 1052, w: 700, h: 250 };                                  // bottom centre of the open book (page coords)
function ruBookY(t) { if (t < RU_BK0) return 420; if (t < RU_BKOUT) return 420 * (1 - snapOut(clamp((t - RU_BK0) / (RU_BKLAND - RU_BK0)))); return 420 * E((t - RU_BKOUT) / 0.2); }
function ruLawBook(c, t) { const dy = ruBookY(t); if (dy >= 419) return; const { x, y, w, h } = RU_BK; c.save(); c.translate(x, y + dy);
  mshape(c, q => { q.moveTo(-w / 2 - 14, 0); q.lineTo(-w / 2 - 6, -h - 8); q.lineTo(w / 2 + 6, -h - 8); q.lineTo(w / 2 + 14, 0); q.closePath(); }, '#7A2E2A', { seed: 7460, dx: 2, dy: 1, lw: 3 });   // the cover under the pages
  for (const s of [-1, 1]) mshape(c, q => { q.moveTo(0, -8); q.quadraticCurveTo(s * w * 0.25, -h * 0.02, s * w / 2, 0); q.lineTo(s * w / 2, -h); q.quadraticCurveTo(s * w * 0.25, -h - 14, 0, -h + 4); q.closePath(); }, '#FFFBF0', { seed: 7461 + (s > 0 ? 1 : 0), dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => { q.moveTo(0, -h + 4); q.lineTo(0, -8); }, null, { seed: 7463, lw: 2.4 });
  // the left page: COPYRIGHT LAW writes on (on "copyright"), FAIR USE in its heading line (it highlights on "fair"), then body lines
  const L0 = -w / 2 + 40, hlY = -h + 118;
  if (ruWords()) { writeOn(c, t, RU_CL, 'COPYRIGHT LAW', -w / 4, -h + 54, 30, null, { rate: 34, seed: 7464 });
    const p = since(t, RU_HL, 0.32); if (p > 0) { c.save(); c.globalAlpha = 0.8; c.fillStyle = '#FFE14D'; c.beginPath(); wobble(c, [[L0 - 6, hlY - 34], [L0 - 6 + 250 * E(p), hlY - 38], [L0 - 2 + 250 * E(p), hlY + 12], [L0 - 10, hlY + 14], [L0 - 6, hlY - 34]], 7465, 2); c.fill(); c.restore(); }
    mtext(c, 'FAIR USE', L0 + 118, hlY, 40, null, { seed: 7466 }); }
  hair(c, q => { for (let i = 0; i < 4; i++) { q.moveTo(L0, hlY + 40 + i * 22); q.lineTo(-30 - (i % 2) * 50, hlY + 40 + i * 22); } for (let i = 0; i < 8; i++) { q.moveTo(36, -h + 44 + i * 22); q.lineTo(w / 2 - 40 - (i % 3) * 40, -h + 44 + i * 22); } }, 7467, { lw: 2 });
  c.restore(); }

// ---------- value_books: the tally (its own insert page: a close-up of the grey pile with a mechanical counter on it) ----------
const ruTallyV = t => t < RU_SPIN0 ? 0 : t < RU_7M ? 7000000 * Math.pow(E((t - RU_SPIN0) / (RU_7M - RU_SPIN0)), 0.7) : 7000000 + 38 * (t - RU_7M);
function ruTally(c, t) { paperB(c, 7470); spiral(c);
  at(c, 960, 1130, 2.7, q => greyMountain(q, 0, 0, 760, 330, { seed: 4300 }));                                          // the same grey pile, close
  // one copy slides down the heap's right flank in the gap after "them,"
  const sp = clamp((t - RU_SLIDE) / 0.45); if (sp > 0) book(c, lerp(1420, 1640, sp), lerp(700, 1000, sp * sp), 230, 64, BOOK_GREY[1], { grey: true, rot: 0.5 + 0.3 * sp, seed: 7471, lw: 3 });
  const n = 7, cw = 78, ch = 120, bw = 140 + n * cw + 2 * 26, bx = 960 - bw / 2, by = 300, bh = 280, gx0 = bx + 70;
  mshape(c, q => rrect(q, bx, by, bw, bh, 26), '#C9CED6', { seed: 7472, dx: 3, dy: 2, lw: 4 });                                // the counter's body
  mshape(c, q => rrect(q, bx + 30, by + 110, bw - 60, ch + 30, 14), PB.ink, { seed: 7473, dx: 2, dy: 1, lw: 3 });
  if (ruWords()) mtext(c, 'COPIES', bx + bw / 2, by + 78, 46, null, { seed: 7474 });
  const v = ruTallyV(t), r0 = v - Math.floor(v), iv = Math.floor(v), cy = by + 125;
  let gi = 0; for (let k = n - 1; k >= 0; k--) { const x = gx0 + gi * cw + (Math.floor((n - 1) / 3) - Math.floor(k / 3)) * 26; gi++;
    const d = Math.floor(iv / Math.pow(10, k)) % 10, carry = k === 0 ? r0 : (iv % Math.pow(10, k) === Math.pow(10, k) - 1 ? r0 : 0), lead = iv < Math.pow(10, k) && k > 0;
    mshape(c, q => q.rect(x, cy, cw - 12, ch), '#FFFFFF', { seed: 7480 + k, dx: 1, dy: 1, lw: 2.4 });
    if (lead || !ruWords()) continue; c.save(); c.beginPath(); c.rect(x, cy, cw - 12, ch); c.clip();
    for (const [dd, off] of [[d, -carry], [(d + 1) % 10, 1 - carry]]) mtext(c, String(dd), x + (cw - 12) / 2, cy + ch * 0.74 + off * ch, 88, null, { seed: 7490 + k });
    c.restore(); if (k % 3 === 0 && k > 0) mtext(c, ',', x + cw + 2, cy + ch - 6, 64, '#FFFFFF', { seed: 7500 + k }); }
  if (t >= RU_7M) popIn(c, t, RU_7M + 0.05, bx + bw + 80, by + 200, cc => mtext(cc, '+', 0, 30, 110, PB.coral, { seed: 7505 }));   // "more than"
  // the crank on the side turns while it counts
  const ang = (t - RU_SPIN0) * (t < RU_7M ? 14 : 2); mshape(c, q => { q.moveTo(bx - 4, by + 150); q.lineTo(bx - 4 - 60 * Math.cos(ang), by + 150 - 60 * Math.sin(ang)); }, null, { seed: 7506, lw: 8 });
  mshape(c, q => q.arc(bx - 4 - 60 * Math.cos(ang), by + 150 - 60 * Math.sin(ang), 14, 0, 7), PB.coral, { seed: 7507, dx: 1, dy: 1, lw: 2.4 }); }

// ---------- the host over fair_use's wide (B pop-up over the book's right page, facing left; arm toward FAIR USE on the left page) ----------
Object.assign(HOSTS, {
  fair_use: { kind: 'B', x: 1080, H: 900, f: -1, tIn: ruWThats[1] - ruC - 0.05, tOut: V1('fair_use') - ruC - 0.5, aim: [RU_BK.x - 170, RU_BK.y - 22],   // low and level: the finger points along the page under FAIR USE, never over it
    keys: [[0, 'thinking', 'chin'], [ruWCopyr[1] - 0.34 - ruC, 'thinking', 'present'], [ruWCopyr[1] - ruC, 'thinking', 'AIM']], lookAt: tc => tc < ruWCopyr[1] ? 0.3 : 0.7,
    keep: [[RU_BK.x - RU_BK.w / 2 + 30, RU_BK.y - RU_BK.h + 70, RU_BK.x - RU_BK.w / 2 + 300, RU_BK.y - RU_BK.h + 130, 'FAIR USE']] } });

// ---------- the views ----------
Object.assign(VIEWS, {
  // the whole courtroom, a low view kept level, rising a little; JUNE 2025 on the plain wall right of the coral flag; HALF GOOD NEWS on the left wall
  court_wide: { mv: LEVEL.low([1.0, 960, 540]), ppl: RU_PPL,
    draw: (c, t) => { ruRoom(c, t); swipeLabel(c, t, ruWJune[1] + 0.02, 1210, 300, 'JUNE 2025', { size: 46, seed: 7510 });
      cue(c, t, RU_HALF, 'HALF GOOD NEWS', 262, 330, { size: 40, seed: 7512 }); } },
  // medium on the bench (a clear size change), a low view kept level: Alsup with both lawyers' heads below him; WILLIAM ALSUP on the wall
  judge: { mv: LEVEL.low([2.6, 820, 470]), ppl: RU_PPL,
    draw: (c, t) => { ruRoom(c, t); swipeLabel(c, t, RU_TAG, 486, 446, 'WILLIAM ALSUP', { size: 26, seed: 7514 }); } },
  // the wide again with the law book big in the front margin; the frame bumps as it lands; the host pops up over its right page
  fair_use: { mv: { a: [1.0, 960, 540], b: [1.0, 960, 540], hits: [[RU_BKLAND, 5]] }, ppl: RU_PPL, host: true,
    draw: (c, t) => { ruRoom(c, t); ruLawBook(c, t); } },
  // medium on Anthropic's table: her and the bought stack she presents; the green tick on "allows"
  copy_ok: { mv: MOVE.hand([2.8, 343, 640], { hand: 1.3 }), ppl: RU_PPL,
    draw: (c, t) => { ruRoom(c, t); tick(c, t, RU_TICK, RU_STK[0] + 30, RU_STK[1] - 170, 90, { col: '#3FA45B' }); } },
  // the wide: the grey mountain rises in front of the bench, the frame jolting on each heavy landing
  mountain: { mv: { a: [1.0, 960, 540], b: [1.02, 960, 545], hits: RU_LANDS.map((x, i) => [x, [4, 5, 8][i]]) }, ppl: RU_PPL,
    draw: (c, t) => ruRoom(c, t, { mountain: ruRise }) },
  // the tally insert, panning along the digits as they roll
  value_books: { mv: MOVE.pan([1.08, 960, 470], { d: 60 }), draw: ruTally },
  // the wide: the bought stack on the left, the mountain in the middle; the gavel comes down on "trial", the TRIAL stamp slams on the mountain
  two_stacks: { mv: { a: [1.0, 960, 540], b: [1.03, 960, 548], hits: [[RU_TRIAL, 12]] }, ppl: RU_PPL,
    draw: (c, t) => { ruRoom(c, t, { mountain: () => 1 }); stamp(c, t, RU_TRIAL - 0.12, RU_MT[0], RU_MT[1] - 130, 'TRIAL', { size: 92, rot: -0.12, col: '#D8352A', seed: 7520 }); } } });



// ---------- sounds ----------
// BIG BEAT: RU_TRIAL (~115.16 s, on "trial"): the gavel's crack 'wood-hard-hit' (anchor, the contact) + 'gavel-wood', the stamp's body
// 'stamp-thud' + 'impact-blow' (weight), a 'quick-swoosh-accent' as the gavel comes down 0.1 s before; the camera jolts.
BEDS.push(['crowd-talking', ruA, V1('two_stacks'), bedGain('crowd-talking', -40)]);   // the courtroom's hushed murmur, one bed across the block's hard cuts
EVENT_BLOCKS.push((add, ev, S) => {
  // court_wide: JUNE 2025, eyes up, the gavel's knock, HALF GOOD NEWS, alw's brows, aul's hmph (the gap after "Anthropic.")
  add(ruWJune[1] + 0.04, S.badge, -14); add(RU_UP1 + 0.02, 'sweep-small', -30); add(RU_KNOCK1 - 0.12, 'quick-swoosh-accent', -26); add(RU_KNOCK1, 'gavel-wood', -12);
  ev.push(...cueEvents([{ t: RU_HALF }])); add(RU_RAISE + 0.06, 'sweep-small', -30);
  ev.push(...voxEvents([['hmph', RU_HMPH, {}]], 'm')); add(RU_HMPH + 0.06, 'sweep-small', -30);
  // judge: the page turn, the name tag, eyes up, the sheaf tapped square twice
  add(RU_FLIP + 0.12, 'paper-flick', -20); add(RU_TAG, S.badge, -14); add(RU_UP2 + 0.02, 'sweep-small', -30); add(RU_TAP + 0.07, 'paper-flick', -24); add(RU_TAP + 0.23, 'paper-flick', -26);
  // fair_use: the book slides up and lands (the frame bumps), FAIR USE highlights, alw's nod, aul slumps, the host pops up, COPYRIGHT LAW, the book slides away
  add(RU_BK0, 'paper-slide', -18); add(RU_BKLAND, 'paper-page-big', -14); add(RU_BKLAND + 0.01, 'drum-impact-subtle', -24); add(RU_HL, S.write, -16);
  add(RU_NOD1 + 0.05, 'sweep-small', -30); add(RU_SLUMP + 0.1, 'sweep-small', -32); add(ruC + HOSTS.fair_use.tIn + 0.05, 'sweep-small', -24); add(RU_CL, S.write, -16); add(RU_BKOUT, 'paper-slide', -20);
  // copy_ok: the green tick, alw's thumbs-up nod + mm-hmm (the gap after "copying.")
  add(RU_TICK, S.write, -14); add(RU_TICK + 0.12, 'pop-bubble', -18); add(RU_THUMB + 0.05, 'sweep-small', -28); ev.push(...voxEvents([['nod', RU_THUMB, {}]], 'm'));
  // mountain: three heavy landings as the pile rises, au1's start, aul presents it, alw's worried sigh (the gap after "copies,")
  RU_LANDS.forEach((x, i) => { add(x, 'wood-plank-pile', [-20, -17, -14][i]); add(x + 0.01, 'drum-impact-subtle', [-26, -22, -16][i]); });
  add(RU_GASP + 0.1, 'sweep-small', -16); add(RU_PRES1 + 0.02, 'sweep-small', -28); ev.push(...voxEvents([['worry', RU_WORRY, {}]], 'm'));
  // value_books: the crank spins, the digits click past, the ding past 7,000,000, the "+", one copy slides down, slow clicks after
  add(RU_SPIN0, 'dial-knob-spin', -18); for (let x = RU_SPIN0 + 0.12; x < RU_7M - 0.05; x += 0.13) add(x, 'typewriter-click', -27);
  add(RU_7M, 'correct-ding', -16); add(RU_7M + 0.05, S.pop, -16); add(RU_SLIDE, 'paper-slide', -24); add(RU_SLIDE + 0.45, 'paper-flick', -26);
  for (const x of [RU_7M + 0.9, RU_7M + 1.6]) if (x < V1('value_books') - 0.05) add(x, 'typewriter-click', -30);
  // two_stacks: aul's nod, au2's mm-hmm (the gap after "story."), alw droops, the gavel up on "goes", THE GAVEL + TRIAL STAMP, the authors cheer
  add(RU_NOD2 + 0.05, 'sweep-small', -30); ev.push(...voxEvents([['nod', RU_MMH, {}]], 'f')); add(RU_DROOP + 0.1, 'sweep-small', -32);
  add(RU_LIFT + 0.05, 'quick-swoosh-accent', -24);
  add(RU_TRIAL - 0.1, 'quick-swoosh-accent', -16); add(RU_TRIAL, 'wood-hard-hit', -3); add(RU_TRIAL, 'gavel-wood', -8); add(RU_TRIAL + 0.005, 'stamp-thud', -6); add(RU_TRIAL + 0.01, 'impact-blow', -10);
  ev.push(...reactEvents([['cheer', RU_CHEER]]));
});
