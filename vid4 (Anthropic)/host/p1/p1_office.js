// Part 1 block: OFFICE (slide:office_in .. tag_flip): the office, 2021, day. Edit ONLY this file for these views.
// Rework 27 Nov (REWORK_BRIEF.md, owner notes 1/6/7 + emotion sounds + one background gag): every view acts as cause -> effect
// (the cheque is pushed across the desk and lands under Dario's hand, he lifts it, gasps; Tallinn pulls out his notebook),
// props stay in hands across cuts, a sound on every visible action, wordless emotion sounds in the narration's gaps.
// Background gag (siblings .. scale_even, never framed): c4 lobs a paper plane at c2 behind desk 2; it nosedives into her mug.
// 27 Nov round 2: c2 leaves during the two rulebook close-ups (mission_pen, rulebook) and her mug, plane still in it, stays on the desk:
// level, the scale_even wide put her under the host's pop-in (which stays where it was). She sits 12 px further right (c4's hand touched her).
// 30 Nov (Kai's voice, script v2.3; John's version backed up as p1_office.john.js in the session scratchpad): two new close-ups,
// slice_hand (Tallinn's hand lifts the coral slice out of a paper pie of the company, ANTHROPIC on "company", carries it out on "But";
// he still holds it at the tag_close cut and tucks it into his jacket before the notebook comes out) and tag_flip (the wall screen up
// close: the slice's PRICE? tag flips face down on "price"). PRICE? is now that tag, hanging off the slice; it pops on "price". Every
// beat is keyed on Kai's words; emotion and gag sounds moved into Kai's gaps (notes at each).
const tJan = T('a1_found', 'Anthropic'), tCEO = T('a1_found', 'Dario becomes CEO'), tSis = T('a1_found', 'his sister Daniela'), tWrite = T('a1_found', 'write the mission into'), tPBC = T('a1_found', 'public benefit corporation'), tWeigh = T('a1_found', 'weigh the mission'), tProf = T('a1_found', 'not just profits');
const tTal = T('a1_seriesA', 'Jaan Tallinn'), t124 = T('a1_seriesA', 'one hundred twenty-four'), tOdd = T('a1_seriesA', "Here's the odd part"), tMath = T('a1_seriesA', 'value is simple math');
const tSlice = T('a1_seriesA', 'one slice'), tTimes = T('a1_seriesA', 'times the number');
// single words from the voice (timeline.js WORDS): [text, start, end] of the first match at or after `after`
const wd = (w, after) => { const e = WORDS.find(x => x[1] >= after - 0.02 && x[0].replace(/[^A-Za-z0-9$]/g, '') === w); if (!e) throw new Error('no word ' + w + ' after ' + after); return e; };
const wCEO = wd('CEO', tCEO)[1], wDan = wd('Daniela', tSis)[1], wPres = wd('president', tSis), wBy = wd('By', tPBC)[1], wBoard = wd('board', tPBC)[1], wProf = wd('profits', tProf);
const wMoney = wd('money', V0('cheque_in')), wMay = wd('May', V0('cheque_in'))[1], wMil = wd('million', t124), wWorth = wd('worth', LEDT), wMath = wd('math', tMath), wNum = wd('number', tTimes)[1], wSlices = wd('slices', tTimes);
const wJan = wd('January', V0('office_in'))[1], wSis = wd('sister', tSis), wFdr = wd('founder', wDan), wAnd = wd('And', wPres[2])[1], wDol = wd('dollars', t124);
const wSl = wd('slice', V0('slice_hand')), wCo = wd('company', wSl[1]), wBut = wd('But', wCo[1])[1], wPrice = wd('price', tMath)[1], wAnth2 = wd('Anthropic', V0('times'))[1], wPrice2 = wd('price', V0('tag_flip'))[1];
const globe = (c, x, y, s = 1) => { mshape(c, q => q.arc(x, y - 24 * s, 24 * s, 0, 7), PB.teal, { seed: 1135, dx: 2, dy: 1 }); mshape(c, q => { q.ellipse(x, y - 24 * s, 10 * s, 24 * s, 0, 0, 7); q.moveTo(x - 24 * s, y - 24 * s); q.lineTo(x + 24 * s, y - 24 * s); }, null, { seed: 1136, lw: 2.2 }); };
function pie(c, x, y, r, n, o = {}) { for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i / n * Math.PI * 2, a1 = a0 + Math.PI * 2 / n, hl = o.hl && o.hl(i), out = hl ? (o.out || 0) : 0, mx = Math.cos((a0 + a1) / 2) * out, my = Math.sin((a0 + a1) / 2) * out;
    mshape(c, q => { q.moveTo(x + mx, y + my); q.arc(x + mx, y + my, r, a0, a1); q.closePath(); }, hl ? (o.hlCol || PB.coral) : (o.col || PB.marigold), { seed: (o.seed || 1140) + i, dx: o.dx ?? 2, dy: o.dy ?? 1, lw: o.lw || 3 }); } }
function book(c, x, y, open, o = {}) {                                          // a rulebook seen from above: closed (open 0) -> spread (1); x, y = the spine centre
  const w = 380, h = 470; mshape(c, q => q.rect(x - w * (open > 0 ? 1 : 0) - 8, y - h / 2 - 8, w * (1 + (open > 0 ? 1 : 0)) + 16, h + 16), PB.teal, { seed: 1150 });
  if (open <= 0) { mshape(c, q => q.rect(x, y - h / 2, w, h), PB.teal, { seed: 1151 }); mtext(c, 'RULES', x + w / 2, y - 40, 76, '#FFFFFF', { seed: 1152 }); return; }
  mshape(c, q => q.rect(x, y - h / 2, w, h), '#FFFFFF', { seed: 1153 }); const lw = w * E(open);
  mshape(c, q => q.rect(x - lw, y - h / 2, lw, h), '#FFFFFF', { seed: 1154 });
  if (open > 0.6) { c.save(); c.globalAlpha = E((open - 0.6) / 0.4); mtext(c, 'PROFIT', x - w / 2, y - 120, 64, null, { seed: 1155 }); missionWord(c, o.t ?? 1e9, x + w / 2, y - 120);
    for (let i = 0; i < 5; i++) { mshape(c, q => { q.moveTo(x - w + 40, y - 40 + i * 44); q.lineTo(x - 40, y - 40 + i * 44); q.moveTo(x + 40, y - 40 + i * 44); q.lineTo(x + w - 40 - (i % 2) * 60, y - 40 + i * 44); }, null, { seed: 1157 + i, lw: 2.2, ink: '#B9AE99' }); } c.restore(); } }
// MISSION on the right page is Dario's handwriting: written letter by letter in the mission_pen close-up, then the same ink in the
// rulebook view (owner 27 Nov: the WORRY box read as a stray tag; the close-up now shows the line "write the mission into its rules")
const MW = { t0: tWrite + 0.3, dur: 0.95, n: 7 };   // tWrite is the cut (Kai: 101.88): hand in by +0.3, word done +1.25 (on "rules"), hand out by +1.85
let MW_P = null;
function mwPrefix(c) { if (MW_P) return MW_P; const ok = c && c.measureText; const m = ok ? (c.save(), c.font = '64px "Marker Felt"', s => c.measureText(s).width) : s => s.length * 34;
  const P = [...Array(MW.n + 1)].map((_, i) => m('MISSION'.slice(0, i))); if (ok) { c.restore(); MW_P = P; } return P; }
function missionWord(c, t, x, y) { const P = mwPrefix(c), x0 = x - P[MW.n] / 2;   // left-aligned from the centred spot: letters stay put as the word grows
  writeOn(c, t, MW.t0, 'MISSION', x0, y, 64, PB.teal, { rate: MW.n / MW.dur, seed: 1156, align: 'left' }); return mwNib(c, t, x, y); }
function mwNib(c, t, x, y) { const P = mwPrefix(c), x0 = x - P[MW.n] / 2;
  const u = clamp((t - MW.t0) / MW.dur) * MW.n, i = Math.min(MW.n - 1, Math.floor(u)), fr = u - Math.floor(u);   // the nib: crosses each letter, up and down
  if (t < MW.t0) return [x0 - 6, y - 30];
  if (u >= MW.n) { const k = E(clamp((t - MW.t0 - MW.dur) / 0.14)); return [x0 + P[MW.n] + 10 * k, y - 22 - 30 * k]; }   // done: a flick off the last N
  return [x0 + lerp(P[i], P[i + 1], fr), y - 22 - 20 * Math.cos(fr * Math.PI * 2)]; }
function notebook(c, x, y, rot, text) { c.save(); c.translate(x, y); c.rotate(rot); mshape(c, q => q.rect(-80, -56, 160, 112), '#FFFFFF', { seed: 1190 }); mshape(c, q => q.rect(-80, -56, 14, 112), PB.coral, { seed: 1191, dx: 1, dy: 1 });
  mtext(c, text, -54, 8, 30, null, { seed: 1192, align: 'left' }); mshape(c, q => { q.moveTo(28, 12); q.lineTo(70, 12); }, null, { seed: 1193, lw: 3 }); c.restore(); }

// ---------- the PRICE? tag (30 Nov): a paper price tag on a short string from the coral slice's crust ----------
// It pops onto the wall screen on "price" (slices), twitches on "Anthropic" (times) and flips face down on "price" in the tag_flip close-up.
// priceTag: hole at (hx, hy); s = size (1 on the wall screen); fy = its turn about the string's line (1 face up .. 0 edge on .. -1 face
// down: the blank back); rot = a twitch about the hole; lw = line width (kept marker-thin in the close-up, which is drawn at its own scale)
const TAG = { hole: [240, 92], at: -0.21 };                                    // on the screen: the hole from the screen's top-left (800, 297); the string leaves the crust at -12 deg
function priceTag(c, hx, hy, s, fy, rot, lw) { c.save(); c.translate(hx, hy); c.rotate(rot || 0);
  const P = q => { q.moveTo(-12 * s, 0); q.lineTo(6 * s, -31 * s * fy); q.lineTo(152 * s, -31 * s * fy); q.lineTo(152 * s, 31 * s * fy); q.lineTo(6 * s, 31 * s * fy); q.closePath(); };
  mshape(c, P, fy >= 0 ? '#FFFFFF' : '#E6DCC6', { seed: 1580, dx: 2 * s, dy: 1 * s, lw });
  if (Math.abs(fy) > 0.12) mshape(c, q => q.ellipse(4 * s, 0, 6 * s, 6 * s * Math.abs(fy), 0, 0, 7), PB.paper, { seed: 1581, dx: 0, dy: 0, lw: lw * 0.7 });   // the punched hole
  if (fy > 0.15) { c.save(); c.scale(1, fy); mtext(c, 'PRICE?', 80 * s, 11 * s, 32 * s, PB.coral, { seed: 1582 }); c.restore(); }
  c.restore(); }
const tagString = (c, cx, cy, hx, hy, lw) => mshape(c, q => { q.moveTo(cx, cy); q.quadraticCurveTo((cx + hx) / 2, Math.max(cy, hy) + 10, hx, hy); }, null, { seed: 1583, lw });
// the string is drawn AFTER the tag and ends in its punched hole (2nd helper, 30 Nov: drawn under it, it stopped at the tag's tip, 60 px
// short of the hole in the tag_flip close-up): over the tag's point and into the hole, the way a threaded tag looks from the front
const tagHole = (hx, hy, s, rot) => [hx + 4 * s * Math.cos(rot || 0), hy + 4 * s * Math.sin(rot || 0)];
// the string's end on the slice's crust (page coords of the wall screen; the slice stands out 10 px once it is picked, on "one slice")
function tagCrust(t, px, py) { const am = -Math.PI / 8, o = t >= tSlice ? 10 : 0; return [px + Math.cos(TAG.at) * PIE[2] + Math.cos(am) * o, py + Math.sin(TAG.at) * PIE[2] + Math.sin(am) * o]; }
const tagTwitch = t => t < wAnth2 || t > wAnth2 + 0.7 ? 0 : 0.16 * Math.sin((t - wAnth2) * 20) * Math.exp(-5 * (t - wAnth2));   // on "Anthropic": it wants to hide

const PIE = [120, 120, 80];                                                    // the pie on the wall screen: centre (screen x + 120, y + 120), radius
function officeScreen(t) { return (c, x, y, w, h) => {                       // the office's wall screen: the two-pan scale, then the price-of-a-slice sum
  if (t >= tWeigh + 0.05 && t < V0('cheque_in')) { const q = pop(since(t, tWeigh + 0.05, 0.35)); c.save(); c.translate(x + w / 2, y + h - 30); c.scale(q * 0.8, q * 0.8); c.translate(-(x + w / 2), -(y + h - 30));
    scale(c, x + w / 2, y + h - 20, 0.02 * Math.sin(t * 2.4), (cc, px, py) => coinBag(cc, px, py + 6, 0.9), (cc, px, py) => globe(cc, px, py + 4, 0.9), { bw: 120 }); c.restore();
    writeOn(c, t, tWeigh + 0.45, 'PROFIT = MISSION', x + w / 2, y + 46, 34, PB.teal, { rate: 34, seed: 1501 }); }
  if (t >= tMath - 0.2) { const q = pop(since(t, tMath - 0.2, 0.35)), px = x + PIE[0], py = y + PIE[1]; c.save(); c.translate(px, py); c.scale(q, q); c.translate(-px, -py);
    pie(c, px, py, PIE[2], 8, { hl: i => i === 1 && t >= tSlice, hlCol: PB.coral, out: 10, seed: 1510 }); c.restore();
    circleOn(c, t, tSlice + 0.1, x + 160, y + 80, 52, 46, { seed: 1520 });
    // "times the number of slices": every slice gets a tick, one after the other (counting them)
    for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i + 0.5) / 8 * Math.PI * 2, o = i === 1 ? 10 : 0; tick(c, t, wNum + i * 0.06, px + Math.cos(a) * (48 + o), py + Math.sin(a) * (48 + o), 26, { lw: 5 }); }
    if (t >= wPrice) { const k = pop(since(t, wPrice, 0.3)), [hx, hy] = [x + TAG.hole[0], y + TAG.hole[1]], [cx, cy] = tagCrust(t, px, py), rt = tagTwitch(t);   // PRICE? pops on "price"
      priceTag(c, hx, hy, k, 1, rt, 2.8); tagString(c, cx, cy, ...tagHole(hx, hy, k, rt), 2.4); }
    if (t >= tTimes) writeOn(c, t, tTimes, '× ALL SLICES = $ ???', x + w / 2, y + 236, 36, null, { rate: 30, seed: 1522 });
    circleOn(c, t, wSlices[2] + 0.1, x + w / 2 + 132, y + 226, 62, 34, { seed: 1523 });   // ... and the unknown total is circled
  } }; }
const OFFO = t => ({ plants: true, view: 'city', draw: officeScreen(t), lifeOff: 6, extras: false });
function officeView(c, t, cast, o = {}) { drawPlace(c, 'office', t, placeO({ ...OFFO(t), ...o }, {}), { far: cc => cast.far && cast.far(cc), near: cc => cast.near && cast.near(cc) });
  if (t >= tJan - 0.05) writeOn(c, t, tJan, 'ANTHROPIC', 1680, 302, 50, PB.teal, { rate: 22, seed: 1540, lw: 4 }); }
const tIn = V0('office_in'), inX = (i, t) => -170 - i * 175 + 400 * (t - tIn + 0.4);
function walkIn(c, t) { panelClip(c, () => SEVEN.forEach((k, i) => { const x = inX(i, t), H0 = SEV_H[k], ph = x / (H0 * 0.42) * Math.PI; if (x < -150) return;
  who(c, k, { x, y: 915 - Math.abs(Math.sin(ph)) * 0.022 * H0, H: H0, f: 1, expr: k === 'dario' || k === 'daniela' ? 'grin' : 'smirk', pose: 'carry', box: true, walk: ph, rot: 0.035 * Math.sin(ph) }, t); })); }
const D_MID = [590, 910, 440], DAN_R = [1050, 912, 410], D_DESKFRONT = [1150, 912, 440], DAN_L = [420, 915, 410], TAL = [1640, 915, 440], D_TAL = [1050, 912, 440];
// a story person with reactions (acting.js perform / actFig), drawn only when the cover / contact checks ask for them; returns the performed options
function whoR(c, k, o, t, list = []) { const tc = twos(t), oo = { look: 0.5, ...o }; if (castOn(k)) actFig(c, k, oo, SEED[k], tc, list); return perform(oo, list, tc); }

// ---------- January: the siblings (dario_ceo, siblings) ----------
// Dario presents his sister with an open hand on "another co-founder"; she nods proudly on "president" and giggles in the pause after it
// (Kai: 100.83-101.40; the giggle 100.93-101.43, its tail just under "And").
const darSibR = [['nod', wCEO + 0.2, { expr: 'proud' }]], danSibR = [['nod', wPres[1] + 0.05, { expr: 'proud', vox: false }], ['laugh', wPres[2] + 0.02, { voice: 'f' }]];   // no voice on the key word: the giggle sits in the pause after it
const tPresent = wd('another', tSis)[1] + 0.05;
const sibs = t => ({ far: c => gagFar(c, t), near: c => { gagNear(c, t); const tc = twos(t);
  whoR(c, 'dario', { x: D_MID[0], y: D_MID[1], H: D_MID[2], f: 1, ...act([[0, 'grin', 'hang'], [V0('dario_ceo') + 0.2, 'grin', 'hips'], [tPresent, 'grin', 'present'], [wPres[2] + 0.1, 'grin', 'hips']], tc) }, t, darSibR);
  whoR(c, 'daniela', { x: DAN_R[0], y: DAN_R[1], H: DAN_R[2], f: -1, ...act([[0, 'smirk', 'hang'], [wDan, 'grin', 'hips']], tc) }, t, danSibR); } });

// ---------- the background gag (siblings .. scale_even; owner 27 Nov: background only, never framed, sounds ~8 dB under) ----------
// c4 (cap, teal hoodie) behind desk 2 is already aiming a paper plane at c2 (coral tee) at the desk's end when the siblings view opens;
// he lobs it in the gap after "sister", it hangs, stalls and nosedives into her mug in the gap after "co-founder" (plop). She flinches
// and stares at him ("?"); caught, he cringes and ducks behind the desk (peeking over it) in the gap after "president"; she crosses her
// arms with a "hmph" after Daniela's giggle (over "And they"). The plane stays in the mug (mission_pen: she and the mug are out of
// frame; scale_even: she has left, he is back up typing).
// 30 Nov, Kai: his nervous chuckle is gone. Kai's siblings view has three gaps (0.35, 0.24, 0.57 s) and the last one holds Daniela's
// giggle, so the chuckle could only land on "president"; he cringes and ducks instead (a visible reaction with its own swoosh).
const GG = { c4: [1430, 880, SEV_H.c4], c4hide: 1490, c2: [1687, 880, SEV_H.c2], mug: [1600, 716], a: V0('siblings'), b: V0('cheque_in') }, gB = -8;
const gT = Math.max(GG.a + 0.25, wSis[2] + 0.17), gL = wFdr[2] + 0.01, tDuck = wPres[2] + 0.01, tHmph = wAnd - 0.04;   // throw, landing, duck, hmph
const PLANE_IN = [-9, -61];                                                   // the plane's centre, stuck nose-down in the mug (from the mug's base)
// 2nd helper, 30 Nov (full-size look at 99.7/99.8): with the mug at 1650, right under c2's chin, the plane's nosedive crossed her cheek
// (drawn over her face). The mug now stands 50 px left on the desk (just right of c4's laptop) and the lob is a little lower (arc 140):
// the plane passes ~20 px clear of her face and its tail rests clear of her chin.
function gagC4(tc) { const [x, y, H] = GG.c4, o = { x, y, H, f: 1, look: 0.6 };
  if (tc >= V0('scale_even')) return { ...o, ...busy('type', tc, 7, H), expr: 'cringe' };   // back up, typing (he rose during the rulebook insert)
  if (tc >= tDuck) { const k = E(clamp((tc - tDuck) / 0.4)); return { ...o, x: lerp(x, GG.c4hide, k), pose: 'hang', expr: 'cringe', hop: 0.38 * H * k, ...busy('glance', tc, 7) }; }   // ducks behind the desk and scoots along it, peeks over
  return { ...o, ...act([[-9, 'smirk', 'pointup'], [gT, 'grin', 'flick'], [gT + 0.45, 'grin', 'hang'], [gL + 0.02, 'cringe', 'hang']], tc) }; }
const c4R = [];
function gagC2(tc) { const [x, y, H] = GG.c2, o = { x, y, H, f: -1, look: 0.6 };
  if (tc < gL) return { ...o, ...busy('type', tc, 11, H), expr: 'deadpan' };
  return { ...o, ...act([[gL, 'cringe', 'hang'], [gL + 0.4, 'confused', 'hang']], tc) }; }
const c2R = [['flinch', gL, { vox: false }], ['hmph', tHmph, { voice: 'f' }]];
function gagFar(c, t) { if (t < GG.a || t >= GG.b) return; const tc = twos(t), p4 = whoR(c, 'c4', gagC4(tc), t, c4R); if (t < V0('mission_pen')) whoR(c, 'c2', gagC2(tc), t, c2R);
  if (tc < gT && castOn('c4')) { const h = handOf('c4', p4, 'r'); paperPlane(c, h[0] + 4, h[1] - 14, -0.5, 0.75); } }
function gagNear(c, t) { if (t < GG.a || t >= GG.b) return; const tc = twos(t), [mx, my] = GG.mug, end = [mx + PLANE_IN[0], my + PLANE_IN[1]];
  if (tc >= gT && tc < gL) { const h = handOf('c4', perform({ look: 0.5, ...gagC4(gT) }, c4R, gT), 'r'), pl = thrown(tc, gT, gL - gT, [h[0] + 4, h[1] - 14], end, 900, { arc: 140 }); paperPlane(c, pl.x, pl.y, pl.rot, 0.75); }
  if (tc >= gL) { const d = tc - gL, wob = d < 0.4 ? 0.12 * Math.sin(d * 40) * (1 - d / 0.4) : 0; paperPlane(c, end[0], end[1], 1.3 + wob, 0.75); }
  PROPS.mug(c, mx, my, { seed: 1980, col: PB.lavender }); }
const GAG_PPL = () => [[...GG.c4, 'c4'], [...GG.c2, 'c2']], GAG_PPL2 = () => [[...GG.c4, 'c4']];   // c2 has left by scale_even

// ---------- January: MISSION written into the rulebook, the scale ----------
const tTurnS = tWeigh + 0.25;                                                 // scale_even: Dario turns to the wall screen as the scale pops up
// Daniela's nod + "mm-hmm" starts right after "profits." (Kai's gap before "Now" is 0.69 s; the mm-hmm is ~0.9 s, so its tail runs
// 0.2 s under "Now", never under a key word)
const danNodR = [['nod', wProf[2] - 0.04, { voice: 'f', vox: 'vox-mmhmm' }]];
function janCast(t, wide) { return { far: c => gagFar(c, t), near: c => { gagNear(c, t); const tc = twos(t);
  whoR(c, 'dario', { x: D_DESKFRONT[0], y: D_DESKFRONT[1], H: D_DESKFRONT[2], f: 1, ...(wide ? turnAt(tc, tTurnS, 1, -1) : {}), ...act([[0, 'thinking', 'hold'], [tWrite + 0.25, 'smirk', 'present'], [tWeigh - 0.2, 'thinking', 'chin'], [wProf[2] + 0.05, 'grin', 'chin']], tc) }, t, wide ? [['nod', wProf[2] + 0.1]] : []);
  if (wide) whoR(c, 'daniela', { x: DAN_L[0], y: DAN_L[1], H: DAN_L[2], f: 1, look: 0.7, ...act([[0, 'smirk', 'hips'], [tWeigh + 0.3, 'thinking', 'hips']], tc) }, t, danNodR); } }; }
// mission_pen: top-down on the open rulebook (the same book, desk and spot as the rulebook view). Dario's hand (his navy sleeve) comes
// in from the bottom with a pen, writes MISSION on the right page, flicks off the last letter and pulls back out before the cut.
const MP = { in0: V0('mission_pen'), in1: MW.t0 - 0.02, out0: MW.t0 + MW.dur + 0.25 };
function darioPenHand(c, t) { const tc = twos(t), nib = mwNib(c, tc, 1150, 440), off = [1520, 1180];   // nib point only (nothing drawn: no canvas)
  const kin = E(clamp((tc - MP.in0) / (MP.in1 - MP.in0))), kout = E(clamp((tc - MP.out0) / 0.3));
  if (kout >= 1) return; const nx = lerp(lerp(off[0], nib[0], kin), off[0] + 120, kout), ny = lerp(lerp(off[1], nib[1], kin), off[1], kout);
  const hx = nx + 52, hy = ny + 74, ux = 0.55, uy = 0.83;                       // the pen leans up-right from the nib to his fingers; the forearm runs on to the bottom right
  mshape(c, q => { q.moveTo(hx + 10, hy - 18); q.lineTo(hx + 62 + 520 * ux, hy - 4 + 520 * uy); q.lineTo(hx - 56 + 520 * ux, hy + 72 + 520 * uy); q.lineTo(hx - 30, hy + 20); q.closePath(); }, CAST.dario.top, { seed: 1961, dx: 2, dy: 1, lw: 3 });   // sleeve
  mshape(c, q => { q.moveTo(hx - 24, hy + 16); q.lineTo(hx + 18, hy - 22); }, null, { seed: 1962, lw: 3 });                                   // cuff line
  mshape(c, q => { q.moveTo(nx, ny); q.lineTo(nx + 66, ny + 96); }, PB.ink, { seed: 1963, lw: 9 });                                         // the pen
  mshape(c, q => q.ellipse(hx, hy, 34, 28, 0.6, 0, 7), CAST.dario.skin, { seed: 1964, dx: 1, dy: 1, lw: 3 });                               // his fist round it
  mshape(c, q => q.ellipse(hx - 24, hy - 20, 13, 10, 0.6, 0, 7), CAST.dario.skin, { seed: 1965, dx: 1, dy: 1, lw: 2.6 }); }               // index finger on the barrel

// ---------- May: the cheque (cheque_in .. tag_flip) ----------
// Tallinn puts his hand on the cheque on the desk and pushes it; it slides across and stops under Dario's hand. Dario lifts it to his
// chest (it stays in his hands to the end of the block), the sum writes on, he gasps right after "dollars." (Kai leaves no room between
// "million" and "dollars"). In slice_hand Tallinn takes his slice; on the tag_close cut he still holds it, tucks it into his jacket and
// pulls the notebook out of it. After "Here's the odd part" Dario steps aside with the cheque (in the pause before "Nobody announces");
// Tallinn shows its blank VALUE line and shakes his head; Dario raises his brows and goes "hmm" after "worth." In the pie view Dario
// turns to the screen and raises his brows again after "simple math" (silent: Kai's pause there is 0.64 s and the hmm is 1.2 s).
// x1 1265, not 1240, and a 4% overshoot, not slideTo's 10% (watch fix, 30 Nov evening): at 1240 + 10% its left end went ~20 px behind
// Dario's hanging arm (111.3) before his hand came up onto it. Now its left end stops >= 15 px clear of his hanging fist (right edge
// ~1133; nearest 1147 at the overshoot, 1155 at rest), wholly on desk 1, and his hand comes up onto it as before (tLand - 0.3).
// (Tried and dropped: his hand held out first for the cheque to slide under; the only path up runs between his chin and desk 1's mug
// and touched one or the other.)
const CQ = { w: 220, h: 96, x0: 1450, x1: 1265, y: 716, tReach: V0('cheque_in') + 0.3, tPush: V0('cheque_in') + 1.0, tLift: t124 - 0.75, dLift: 0.4 };
// the lift waits for the cheque close-up: the Tallinn close-up before it shows the cheque's end on the desk but not Dario's hand, so a lift
// there would slide it off by itself (27 Nov, John's voice); the $124,000,000 is written once the cheque is in his hands
CQ.tLift = Math.max(CQ.tLift, V0('cheque_cu') + 0.05); const tW124 = Math.max(t124 + 0.1, CQ.tLift + CQ.dLift);
CQ.tLand = CQ.tPush + 0.6;
const snap4 = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.05 * Math.pow(p - 1, 3) + 1.05 * Math.pow(p - 1, 2);   // slideTo's snapOut with a 4% overshoot (its own: 10%)
const chqDeskX = t => t < CQ.tPush ? CQ.x0 : lerp(CQ.x0, CQ.x1, snap4(clamp((t - CQ.tPush) / 0.6)));
const tStep = V0('tag_close') + 0.85;                                            // Dario steps aside in the pause after "part." (Kai 122.14-122.66), clear of the wall screen;
// 265 px, not 270 (2nd helper, 30 Nov): at 270 his cheque's corner and fist touched Tallinn's VALUE notebook as it was shown; 265 with
// the notebook 26 px further right (off_book) leaves a ~50 px gap. Not less: at 250 his curls peeked into the times close-up's right edge
// (precheck CONTACT), at 240 chk called him CUT there
const DSTEP = 265, dTal = t => DSTEP * E(clamp((t - tStep) / 0.9));
const tBook = V0('tag_close') + 0.75, tShow = wd('what', LEDT)[1] + 0.05, tShake = wWorth[1] - 0.4, tTurnD = V0('slices') + 0.25;
const tSlHold = V0('slice_hand') + 1.2, tTuck = V0('tag_close') + 0.3, tGasp = wDol[2] - 0.08;   // Tallinn holds his slice up / tucks it away; Dario's gasp (+0.1) lands as "dollars." ends
POSE.off_book = { l: POSE.hang.l, r: [-0.10, 0.04, 'fist'] };                     // Tallinn holds the notebook up in front of his chest (fist at its right edge;
// -0.10, not -0.04: 26 px nearer his middle, so it clears Dario's cheque by ~50 px when shown, 2nd helper 30 Nov)
POSE.off_hold = { l: [-0.14, 0.16, 'fist'], r: [0.14, 0.16, 'fist'] };          // Dario holds the cheque by its two short edges
POSE.off_slice = { l: POSE.hang.l, r: [0.15, 0.08, 'fist'] };                    // Tallinn holds his paper slice up in front of him by its crust
EXPR.offGasp = { ...EXPR.shocked, extra: null };   // shocked face without the '!': the cheque close-up's top edge cut it (main chat watch, 27 Nov)
const darMayR = [['raise', wMoney[1] + 0.1], ['raise', CQ.tLift + 0.45], ['surprise', tGasp, { pose: 'off_hold', expr: 'offGasp' }], ['raise', wWorth[2] + 0.02, { vox: 'vox-hmm' }], ['raise', wMath[2] + 0.0, { vox: false }]];
const talMayR = [['nod', tTal + 0.1, { expr: 'proud' }], ['shake', tShake]];
function darO(t) { const tc = twos(t), dx = dTal(tc), mv = dx > 0 && dx < DSTEP - 1, ph = dx / 70 * Math.PI;
  const base = { x: D_TAL[0] + dx, y: D_TAL[1] - (mv ? Math.abs(Math.sin(ph)) * 9 : 0), H: D_TAL[2], walk: mv ? ph : null, look: 0.5, ...turnAt(tc, tTurnD, 1, -1) };
  reachPose('off_take', { ...base, f: 1 }, 'r', [CQ.x1 - 80, CQ.y - 46], 'open');
  return { ...base, ...act([[0, 'smirk', 'hang'], [CQ.tLand - 0.3, 'excited', 'off_take'], [CQ.tLift, 'excited', 'off_hold'], [t124 + 0.3, 'grin', 'off_hold'], [tStep + 1.0, 'smirk', 'off_hold'], [tTurnD, 'thinking', 'off_hold']], tc) }; }
function talO(t) { const tc = twos(t), base = { x: TAL[0], y: TAL[1], H: TAL[2], f: -1, look: 0.5 };
  reachPose('off_push', base, 'r', [chqDeskX(Math.min(tc, CQ.tPush)) + 90, CQ.y - 50], 'open');
  return { ...base, ...act([[0, 'grin', 'hang'], [CQ.tReach, 'grin', 'off_push'], [CQ.tPush + 0.05, 'grin', 'give'], [CQ.tLand + 0.2, 'smirk', 'hang'], [tSlHold, 'grin', 'off_slice'], [tTuck, 'smirk', 'chest'], [tBook, 'smirk', 'off_book']], tc) }; }
// the cheque's centre: on the desk, then lifted to Dario's hands (carry: between his fists), then held
function chqHeld(p) { const l = handOf('dario', p, 'l'), r = handOf('dario', p, 'r'); return [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2]; }
function chqAt(t, pD) { const tc = twos(t); if (tc < CQ.tLift) return { desk: true, x: chqDeskX(tc), y: CQ.y - CQ.h / 2 };
  const held = chqHeld(pD); if (tc >= CQ.tLift + CQ.dLift) return { x: held[0], y: held[1], rot: 0 };
  // the lift: the cheque rides on his right hand (which slides from its left part to its right edge) while his arms swing to the hold
  const r = handOf('dario', pD, 'r'), k = E(clamp((tc - CQ.tLift) / 0.35)), o0 = [CQ.x1 - (CQ.x1 - 80), CQ.y - CQ.h / 2 - (CQ.y - 46)];
  return { x: r[0] + lerp(o0[0], held[0] - r[0], k), y: r[1] + lerp(o0[1], held[1] - r[1], k), rot: -0.08 * Math.sin(k * Math.PI) }; }
const chqDraw = (c, q, t) => { c.save(); c.translate(q.x, q.y); c.rotate((q.rot || 0) - 0.02); cheque(c, -CQ.w / 2, -CQ.h / 2, CQ.w, CQ.h, '$124,000,000', { t, at: tW124, seed: 1970 }); c.restore(); };
// main chat 30 Nov (full-size look at 124.4): his fist sat behind the notebook's right edge (~6 px showed), so the notebook read as floating
// against his chest for 4 s; his thumb now lies over the front of the cover at that edge (book-local units: the fist's centre is (80, 0))
function bookThumb(c, rot) { c.save(); c.rotate(rot); mshape(c, q => q.ellipse(66, -6, 17, 8, -0.12, 0, 7), CAST.tallinn.skin, { seed: 1194, dx: 1, dy: 1, lw: 2.6 }); c.restore(); }
// the notebook in Tallinn's right hand (pulled out of his jacket at tBook, shown off at tShow); null before
function bookAt(t, pT) { const tc = twos(t); if (tc < tBook) return null; const h = handOf('tallinn', pT, 'r'), s = 0.85 * (0.4 + 0.6 * E(clamp((tc - tBook) / 0.25))) * (1 + 0.08 * Math.sin(clamp((tc - tShow) / 0.3) * Math.PI));
  const rot = -0.05 + (tc >= tShow && tc < tShow + 0.4 ? 0.1 * Math.sin((tc - tShow) * 16) * (1 - (tc - tShow) / 0.4) : 0); return { x: h[0] - 80 * s, y: h[1], s, rot }; }
// his paper slice (from slice_hand) in his right fist, held by the crust, tip up and forward: until the hand reaches his chest (tucked in).
// 2nd helper, 30 Nov (full-size look at 121.2): at r 40, tip forward, it hid behind his fist (a coral sliver on the coral door); now r 84
// (about his head's width), standing up 30 deg off vertical over the plant, and it shrinks into his jacket as his hand goes to his chest
const SLICE_GONE = tTuck + 0.22;
function slicePiece(c, fx, fy, f, k = 0) { const d = f > 0 ? Math.PI - 1.05 : 1.05, r = 84 * (1 - 0.8 * k), ax = fx - Math.cos(d) * r * 0.86, ay = fy - Math.sin(d) * r * 0.86;   // d: tip -> crust
  mshape(c, q => { q.moveTo(ax, ay); q.arc(ax, ay, r, d - Math.PI / 8, d + Math.PI / 8); q.closePath(); }, PB.coral, { seed: 1946, dx: 2, dy: 1, lw: 2.6 }); }
function talCast(t) { const tc = twos(t), pD = perform(darO(t), darMayR, tc), pT = perform(talO(t), talMayR, tc), q = chqAt(t, pD), b = bookAt(t, pT);
  return { near: c => {
    if (q.desk) chqDraw(c, q, t);                                               // on the desk: under the hands that push and take it
    if (tc >= tSlHold && tc < SLICE_GONE && castOn('tallinn')) { const h = handOf('tallinn', pT, 'r'); slicePiece(c, h[0], h[1], pT.f, E(clamp((tc - tTuck) / (SLICE_GONE - tTuck)))); }   // behind him (his fist on its crust)
    whoR(c, 'tallinn', talO(t), t, talMayR);
    if (b && castOn('tallinn')) { c.save(); c.translate(b.x, b.y); c.scale(b.s, b.s); notebook(c, 0, 0, b.rot, 'VALUE'); bookThumb(c, b.rot); c.restore(); }   // in front of his chest, his fist at its edge, his thumb over the cover
    whoR(c, 'dario', darO(t), t, darMayR);
    if (!q.desk && castOn('dario')) chqDraw(c, q, t); } }; }
const darX = t => D_TAL[0] + dTal(twos(t));

// ---------- slice_hand (30 Nov, NEW): "In return, the investors get a slice of the company." ----------
// Top-down on the same desk as mission_pen (marigold, seed 1950). A paper pie of the company lies on it, cut on a paper plate: seven
// pale slices and the investors' slice in coral (the colour the wall screen picks the slice in later). Tallinn's hand (grey suit
// sleeve, white cuff: the investor from cheque_in / tallinn, a generic hand) comes in from the right on "get", pinches the coral
// slice's crust, lifts it on "slice" (it grows, its shadow drops onto the plate), turns it to look at it in the pause after "company."
// and carries it back out to the right on "But" (he holds it in front of him at the tag_close cut). ANTHROPIC slaps on under the pie
// on "company" (the pie reads as the company). The camera pans with the slice.
const PP = { x: 880, y: 500, r: 210, n: 8, k: 1 };                            // the paper pie: centre, radius, slices, the investors' slice (upper right, nearest his hand)
const SLH = { a: V0('slice_hand'), grip: wSl[1] - 0.1, lift: wSl[1], turn: wCo[2] + 0.04, out: wBut, dOut: 0.38, arm: 0.43 };
const slA = i => [-Math.PI / 2 + i / PP.n * Math.PI * 2, -Math.PI / 2 + (i + 1) / PP.n * Math.PI * 2];
const wedge = (c, x, y, r, a0, a1, fill, seed) => mshape(c, q => { q.moveTo(x, y); q.arc(x, y, r, a0, a1); q.closePath(); }, fill, { seed, dx: 4, dy: 3, lw: 3 });
function sliceAt(tc) { const [a0, a1] = slA(PP.k), am = (a0 + a1) / 2, g = [PP.x + Math.cos(am) * PP.r, PP.y + Math.sin(am) * PP.r];   // g: the crust's middle (his pinch)
  const h = E(clamp((tc - SLH.lift) / 0.28)), up = E(clamp((tc - SLH.lift - 0.12) / 0.5)), out = E(clamp((tc - SLH.out) / SLH.dOut));
  return { g, h, dx: 70 * up + 820 * out, dy: -36 * up + 50 * out, rot: -0.32 * snap(tc, SLH.turn, 0.22), s: 1 + 0.12 * h }; }
// Tallinn's right hand pinching at (0, 0), his arm running off along +x (rotated by ang): grey sleeve, white cuff. A pinch from above
// (2nd helper, 30 Nov, after a full-size look: two finger blobs both on top read as two thumbs): the back of his hand sits just outside
// the crust, the thumb lies ON the slice pointing in, the index finger curls UNDER the crust (part 'under', drawn before the slice, so
// only its knuckle shows past the edge). 2.32 rad = the slice's inward direction in this rotated frame (ang 0.43).
function talHand(c, gx, gy, ang, part) { const C = CAST.tallinn; c.save(); c.translate(gx, gy); c.rotate(ang);
  if (part === 'under') { mshape(c, q => q.ellipse(-4, -20, 17, 8, 2.32, 0, 7), C.skin, { seed: 1945, dx: 1, dy: 1, lw: 2.6 }); c.restore(); return; }   // index finger under the crust
  mshape(c, q => { q.moveTo(60, -38); q.lineTo(900, -70); q.lineTo(900, 80); q.lineTo(54, 42); q.closePath(); }, C.top, { seed: 1941, dx: 2, dy: 1, lw: 3 });   // suit sleeve
  mshape(c, q => { q.moveTo(42, -34); q.lineTo(64, -37); q.lineTo(58, 42); q.lineTo(36, 38); q.closePath(); }, '#FFFFFF', { seed: 1942, dx: 1, dy: 1, lw: 2.6 });   // shirt cuff
  mshape(c, q => q.ellipse(18, -4, 30, 26, 0, 0, 7), C.skin, { seed: 1943, dx: 1, dy: 1, lw: 3 });                                // the back of his hand, outside the crust
  mshape(c, q => q.ellipse(-4, 13, 21, 9, 2.32, 0, 7), C.skin, { seed: 1944, dx: 1, dy: 1, lw: 2.6 });                          // thumb on top of the slice
  c.restore(); }
function sliceHand(c, t) { const tc = twos(t), S = sliceAt(tc), [a0, a1] = slA(PP.k), [gx, gy] = S.g;
  mshape(c, q => q.arc(PP.x, PP.y, PP.r + 14, 0, 7), '#FFFFFF', { seed: 1931, dx: 4, dy: 3 });                                     // the paper plate it is cut on
  for (let i = 0; i < PP.n; i++) if (i !== PP.k) { const [b0, b1] = slA(i); wedge(c, PP.x, PP.y, PP.r, b0, b1, PT.sun, 1932 + i); }
  const held = (sh) => { c.save(); c.translate(gx + S.dx + (sh ? 16 * S.h : 0), gy + S.dy + (sh ? 22 * S.h : 0)); c.rotate(S.rot); if (!sh) c.scale(S.s, S.s); c.translate(-gx, -gy); };
  if (S.h > 0) { held(true); c.globalAlpha = 0.16 * S.h; c.fillStyle = PB.ink; c.beginPath(); c.moveTo(PP.x, PP.y); c.arc(PP.x, PP.y, PP.r, a0, a1); c.closePath(); c.fill(); c.restore(); }   // its shadow
  const kin = E(clamp((tc - SLH.a) / (SLH.grip - SLH.a)));                         // his hand comes in from the right edge to the crust
  const hx = gx + (1 - kin) * 900, hy = gy + (1 - kin) * 330;
  held(false); talHand(c, hx, hy, SLH.arm, 'under'); wedge(c, PP.x, PP.y, PP.r, a0, a1, PB.coral, 1940); talHand(c, hx, hy, SLH.arm); c.restore(); }

// ---------- tag_flip (30 Nov, NEW): "And Anthropic doesn't share the price of its slices." ----------
// The wall screen up close, drawn at its own scale (5x the screen around (835, 266); lines stay marker-thin instead of growing 5x): the
// top right of the pie with the coral slice standing out, circled and ticked (as times left it), and its PRICE? tag. On "price" the
// tag lifts a little (anticipation), turns over about its string and lands face down (its blank back), with a settle. Its last frame
// is what the page slide carries out. The sum and its circle sit below this frame; the clock sits outside it (the room's top edge would
// fall at y 10 -> -8 across the push; only wall is drawn there).
// f y 256, not 266 (watch fix, 30 Nov evening): everything 50 px lower, so the screen's top frame bar (y 215 -> 204 after the push)
// clears the money counter's tape (y 132-176, top right) instead of running under it
const CU = { s: 5, f: [835, 256] }, cuP = (x, y) => [(x - CU.f[0]) * CU.s + 960, (y - CU.f[1]) * CU.s + 540];
const SF = { ant: wPrice2 - 0.22, flip: wPrice2, dur: 0.26 };
function tagFlipState(t) { const a = E(clamp((t - SF.ant) / 0.2)), k = clamp((t - SF.flip) / SF.dur), d = t - SF.flip - SF.dur;
  if (t < SF.flip) return { fy: 1 + 0.06 * a, rot: -0.03 * a };
  if (k < 1) return { fy: Math.cos(Math.PI * E(k)) * (1 + 0.06 * (1 - k)), rot: -0.03 * (1 - k) + 0.05 * Math.sin(k * Math.PI) };
  return { fy: -(1 + 0.07 * Math.exp(-7 * d) * Math.cos(18 * d)), rot: 0.04 * Math.exp(-6 * d) * Math.sin(16 * d) }; }
function screenCU(c, t) { const S = CU.s, [sx0, sy0] = cuP(560, 205), [sx1] = cuP(1000, 205), [px, py] = cuP(680, 325);
  mshape(c, q => q.rect(-60, -60, W + 120, H + 120), PT.mint, { seed: 1990, dx: 0, dy: 0, line: false });                                      // the office wall
  mshape(c, q => q.rect(sx0 - 14 * S, sy0 - 14 * S, sx1 - sx0 + 28 * S, 2400), PT.slate, { seed: 1991, dx: 0, dy: 0, lw: 4 });                // the screen's frame
  mshape(c, q => q.rect(sx0, sy0, sx1 - sx0, 2400), '#FFFFFF', { seed: 1992, dx: 0, dy: 0, lw: 3 });
  pie(c, px, py, PIE[2] * S, 8, { hl: i => i === 1, hlCol: PB.coral, out: 10 * S, seed: 1510, lw: 6, dx: 7, dy: 4 });
  strokePart(c, circlePts(720, 285, 52, 46, 1520).map(p => cuP(...p)), 1, PB.coral, 18);                                                       // the same loop as on the screen
  for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i + 0.5) / 8 * Math.PI * 2, o = i === 1 ? 10 : 0, [tx, ty] = cuP(680 + Math.cos(a) * (48 + o), 325 + Math.sin(a) * (48 + o)); tick(c, 1e9, 0, tx, ty, 26 * S, { lw: 12 }); }
  const [cx, cy] = cuP(...tagCrust(1e9, 680, 325)), [hx, hy] = cuP(560 + TAG.hole[0], 205 + TAG.hole[1]), st = tagFlipState(t);
  priceTag(c, hx, hy, S, st.fy, st.rot, 6); tagString(c, cx, cy, ...tagHole(hx, hy, S, st.rot), 6); }

Object.assign(HOSTS, {
  scale_even: { kind: 'B', x: 1640, H: 900, f: -1, tIn: 0.1, tOut: V1('scale_even') - V0('scale_even') - 0.5, aim: [780, 340], keys: [[0, 'thinking', 'chin'], [0.9, 'thinking', 'AIM']], keep: [[560, 205, 1000, 475, 'the screen']] },
  // tag_close is 5.2 s with Kai: the shrug on "the odd part" settles to hands on hips, he looks up at the counter on "Nobody announces",
  // points at Tallinn's blank VALUE line as it is shown ("what Anthropic is worth") and shrugs again after "worth"
  tag_close: { kind: 'B', x: 330, H: 900, f: 1, tIn: 0.12, tOut: V1('tag_close') - V0('tag_close') - 0.55, aim: [1530, 650], look: LEDT,
    keys: [[0, 'confused', 'hang'], [tOdd - V0('tag_close') + 0.05, 'confused', 'shrug'], [tOdd - V0('tag_close') + 1.0, 'confused', 'hips'], [tShow - V0('tag_close') + 0.05, 'smirk', 'AIM'], [wWorth[2] - V0('tag_close') + 0.05, 'confused', 'shrug']], keep: [] },
  slices: { kind: 'A', x: 290, H: 1100, f: 1, y: 1560, aim: [700, 330], keys: [[0, 'smirk', 'present'], [0.5, 'smirk', 'AIM']], keep: [[560, 205, 1000, 475, 'the screen']] } });
Object.assign(B_FOCUS, { sign: [1400, 220, 1840, 330, 'the sign'] });
const mayPpl = t => [P2(darX(t), D_TAL[1], D_TAL[2], 'dario'), P2(...TAL, 'tallinn')];
Object.assign(VIEWS, {
  office_in: { mv: MOVE.pan([1.0, 960, 540], { d: 70 }), draw: (c, t) => { officeView(c, t, { near: cc => walkIn(cc, t) }, { lifeOff: 9 }); swipeLabel(c, t, wJan, 140, 118, 'JANUARY 2021', { size: 52, seed: 1901 }); }, ppl: t => SEVEN.map((k, i) => [inX(i, t), 915, SEV_H[k], k, true]).filter(p => p[0] > -150) },
  // sign: [2.82, 1491.6, 352], not [2.74, 1640, 290] (watch fix, 30 Nov evening): that focus was clamped to the page, so the frame ran
  // past the room's top (150) and right (1840) edges onto blank page. Now the frame stays inside the room (x 1151-1832, y 160-544 at
  // the start), clear of the clock (its right edge 1142) on the left; ANTHROPIC (x 1565-1795) sits upper right, >= 70 px inside
  sign: { mv: MOVE.push([2.82, 1491.6, 352]), draw: (c, t) => officeView(c, t, {}) },
  dario_ceo: { mv: MOVE.hand(F('office', 'close', D_MID), { hand: 1.5 }), draw: (c, t) => { officeView(c, t, sibs(t)); swipeLabel(c, t, V0('dario_ceo') + 0.25, D_MID[0] + 140, 600, 'DARIO · CEO', { size: 32, seed: 1902 }); }, ppl: t => [P2(...D_MID, 'dario'), P2(...DAN_R, 'daniela')] },   // +140 (was +115): main chat 30 Nov, the tag's left end covered his curls
  // siblings (watch fix, 30 Nov evening): a push held on the right edge (x 1830 at both ends, the focus drifts 24 px right as it zooms
  // 1.36 -> 1.41), not the centred [1.41, 1130, 625] push, whose right edge crept from 1811 to 1788 and cut ANTHROPIC (ends at 1795);
  // now ANTHROPIC stays ~35 px inside, the room's edge (1840) stays out, Dario's left side (484) stays in, and the frame sits 33 px higher
  // (the clock whole, less page under the floor). DANIELA + PRESIDENT moved off the whiteboard's frame (they sat across it at x 966) onto
  // the clear wall between the frame (fill to 1021) and the bookcase (1188), above Daniela's head; DANIELA 34 -> 31 so the label's pop
  // (12% overshoot, from its left end) stays off the bookcase too
  siblings: { mv: { a: [1.36, 1830 - 960 / 1.36, 592], b: [1.36 * 1.035, 1830 - 960 / (1.36 * 1.035), 592] }, draw: (c, t) => { officeView(c, t, sibs(t)); swipeLabel(c, t, V0('dario_ceo') + 0.25, D_MID[0], 410, 'DARIO · CEO', { size: 42, seed: 1902 }); swipeLabel(c, t, wDan + 0.05, 1047, 380, 'DANIELA', { size: 31, col: PB.mint, seed: 1903 }); swipeLabel(c, t, wPres[1], 1047, 440, 'PRESIDENT', { size: 24, col: PB.mint, seed: 1908 }); }, ppl: t => [P2(...D_MID, 'dario'), P2(...DAN_R, 'daniela'), ...GAG_PPL()] },
  mission_pen: { mv: MOVE.push([1.75, 1150, 520]), draw: (c, t) => { deskTop(c, PB.marigold, 1950); book(c, 960, 560, 1, { t: twos(t) }); darioPenHand(c, t); } },
  rulebook: { mv: MOVE.push([1.1, 960, 540]), draw: (c, t) => { deskTop(c, PB.marigold, 1950); book(c, 960, 560, 1, { t: twos(t) }); swipeLabel(c, t, tPBC + 0.3, 960, 250, 'PUBLIC BENEFIT CORPORATION', { size: 50, seed: 1904 });
    cue(c, t, wBy, 'BY LAW', 1590, 430, { size: 84, rot: -0.06, seed: 1910 }); drawOn(c, t, wBoard, densify([[1040, 462], [1262, 456]], 12), { dur: 0.3, col: PB.teal, lw: 7 }); } },
  scale_even: { mv: LEVEL.low([1.0, 960, 540]), draw: (c, t) => officeView(c, t, janCast(t, true)), host: true, ppl: t => [P2(...D_DESKFRONT, 'dario'), P2(...DAN_L, 'daniela'), ...GAG_PPL2()] },
  // cheque_in: MAY 2021 sits on the flat desk front, lower-third style, until Tallinn's name + role replace it at his side of it (owner 27 Nov
  // round 2: tags on clear space only; at x 1180 over the wall they read as Dario's name, on his chest they covered him)
  // focus x 1320, not the two-shot's 1345 (watch fix, 30 Nov evening): at 1345 its first second showed the room's right edge (1840) and
  // a strip of blank page past it (frame right edge 1853 -> 1836); now 1828 -> 1811, both people as well inside
  cheque_in: { mv: MOVE.push([F('office', 'two', [D_TAL, TAL])[0], 1320, F('office', 'two', [D_TAL, TAL])[2]]), draw: (c, t) => { officeView(c, t, talCast(t)); swipeLabel(c, t, wMay + 0.02, 1238, 800, 'MAY 2021', { size: 50, seed: 1905, until: tTal });
    swipeLabel(c, t, tTal + 0.05, 1308, 790, 'JAAN TALLINN', { size: 34, seed: 1906 }); swipeLabel(c, t, tTal + 0.4, 1308, 836, 'CO-FOUNDER OF SKYPE', { size: 22, col: PB.mint, seed: 1907 }); }, ppl: mayPpl },
  // tallinn: the script's "investor smiles" close-up, folded away under the faster scratch voice, back with John's (27 Nov). Close (z 2.8, a
  // clear size change from the two-shot; the room's right wall holds the frame at x 1234-1920); his name + role on the flat desk front to
  // his left, lower-third style like MAY 2021 in the two-shot (the bookshelf above is busy), same on-screen size
  tallinn: { mv: MOVE.push(F('office', 'close', TAL)), draw: (c, t) => { officeView(c, t, talCast(t));
    swipeLabel(c, t, tTal + 0.05, 1390, 772, 'JAAN TALLINN', { size: 23, seed: 1906 }); swipeLabel(c, t, tTal + 0.4, 1390, 802, 'CO-FOUNDER OF SKYPE', { size: 15, col: PB.mint, seed: 1907 }); }, ppl: mayPpl },
  cheque_cu: { mv: MOVE.push(F('office', 'close', D_TAL)), draw: (c, t) => officeView(c, t, talCast(t)), ppl: mayPpl },
  // slice_hand: a slow pan right with the slice (an active camera: cheque_in, tallinn and cheque_cu before it are plain pushes)
  slice_hand: { mv: MOVE.pan([1.45, 960, 540], { d: 50 }), draw: (c, t) => { deskTop(c, PB.marigold, 1950); sliceHand(c, t); cue(c, t, wCo[1], 'ANTHROPIC', 880, 800, { size: 64, rot: -0.04, swipe: '#FFFFFF', seed: 1930 }); } },
  tag_close: { mv: LEVEL.high([1.0, 960, 540]), draw: (c, t) => officeView(c, t, talCast(t)), host: true, ppl: mayPpl },
  slices: { mv: LEVEL.low([1.0, 960, 540]), draw: (c, t) => officeView(c, t, talCast(t)), host: true, ppl: mayPpl },
  times: { mv: MOVE.pan([2.1, 720, 350], { d: 40, dir: -1 }), draw: (c, t) => officeView(c, t, talCast(t)), ppl: mayPpl },
  tag_flip: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => screenCU(c, t) } });

EVENT_BLOCKS.push((add, ev, S) => {
  // January: the walk-in, the sign, the siblings
  ev.push(...stepEvents(tIn - 0.4, V1('office_in'), 700, { stride: 140, gain: -20 })); add(wJan, S.badge, -14); add(tJan, S.write, -10);
  add(V0('dario_ceo') + 0.25, S.badge, -14); add(wCEO + 0.2, 'quick-swoosh-accent', -26);                       // tag; Dario's proud nod
  add(wDan + 0.05, S.badge, -14); add(tPresent, 'quick-swoosh-accent', -22); add(wPres[1], S.badge, -16); add(wPres[1] + 0.05, 'sweep-small', -26);   // tag; he presents her; PRESIDENT on its word (2nd helper, 30 Nov: it came 1.2 s early); her nod
  ev.push(...voxEvents(danSibR, 'f'));                                                                          // her giggle after "president"
  // Dario writes MISSION, the rulebook ("BY LAW" slaps on, MISSION underlined on "board"), the scale
  add(MP.in0 + 0.05, 'quick-swoosh-accent', -24); add(MW.t0, 'pen-writing', -11); add(MW.t0 + MW.dur + 0.02, 'paper-flick', -22); add(MP.out0, 'sweep-small', -26);   // hand in, writes MISSION, flick, hand out
  add(tPBC + 0.3, S.badge, -14);
  ev.push(...cueEvents([{ t: wBy }])); add(wBoard, S.write, -14);
  add(V0('scale_even') + 0.12, 'whoosh-air', -12); add(tWeigh + 0.05, S.pop, -14); add(tTurnS, 'quick-swoosh-accent', -24); add(tWeigh + 0.45, S.write, -16);
  ev.push(...voxEvents(danNodR, 'f')); add(wProf[2] + 0.1, 'sweep-small', -28);
  // the gag, ~8 dB under the story's sounds; each one in a gap of Kai's (throw after "sister", plop after "co-founder", duck after
  // "president"; her hmph after Daniela's giggle, over "And they")
  add(gT, PROP_SND.throw, -14 + gB); add(gL, 'pop-bubble', -14 + gB); add(gL + 0.03, 'quick-swoosh-accent', -24 + gB); add(tDuck, 'quick-swoosh-accent', -22 + gB);
  ev.push(...voxEvents(c2R, 'f', -24 + gB));
  ev.push(...busyEvents('type', GG.a, gL - 0.2, 11, { gain: -30 }), ...busyEvents('type', V0('scale_even'), V1('scale_even'), 7, { gain: -30 }));
  // May: the cheque pushed, taken, lifted; the gasp right after "dollars."
  add(CQ.tReach + 0.2, PROP_SND.grab, -22); add(CQ.tPush, S.slide, -12); add(wMay + 0.02, S.badge, -14); add(CQ.tLand, PROP_SND.paper, -18);
  add(tTal + 0.05, S.badge, -14); add(tTal + 0.1, 'quick-swoosh-accent', -26); add(tTal + 0.4, S.badge, -16);
  add(CQ.tLift, PROP_SND.paper, -16); add(CQ.tLift + 0.45, 'sweep-small', -26); add(tW124, S.write, -12); add(tW124 + 0.4, 'gold-coin-prize', -16);
  ev.push(...reactEvents([['surprise', tGasp]]), ...voxEvents([['surprise', tGasp]], 'm'));
  // slice_hand: his hand comes in, the slice slides out of the pie on "slice", ANTHROPIC slaps on on "company", he turns it, carries it out on "But"
  add(SLH.a + 0.03, 'quick-swoosh-accent', -26); add(SLH.lift, 'paper-slide', -14); ev.push(...cueEvents([{ t: wCo[1] }])); add(SLH.turn, 'paper-flick', -22); add(SLH.out, 'quick-swoosh-accent', -22);
  // the odd part: Tallinn tucks his slice away and pulls out the notebook, Dario steps aside, the notebook shown, the head shake,
  // Dario's raised brows + "hmm" after "worth."
  add(V0('tag_close') + 0.12, 'whoosh-air', -12); add(SLICE_GONE, 'sweep-small', -26); ev.push(...stepEvents(tStep, tStep + 0.9, DSTEP, { stride: 120, gain: -22 }));
  add(tBook, PROP_SND.paper, -18); add(tShow, PROP_SND.paper, -20); add(tShake, 'quick-swoosh-accent', -26); add(wWorth[2] + 0.02, 'sweep-small', -26);
  ev.push(...voxEvents([['raise', wWorth[2] + 0.02, { vox: 'vox-hmm' }]], 'm'));
  add(tMath - 0.2, S.pop, -12);
  // the pie: Dario turns to it and raises his brows; PRICE? pops on "price", the slice is picked and circled on "one slice"; the sum, the
  // count, the total circled; the tag twitches on "Anthropic"
  add(tTurnD, 'quick-swoosh-accent', -24); add(wMath[2] + 0.06, 'sweep-small', -26);
  add(wPrice, S.badge, -14); add(tSlice + 0.1, S.write, -14); add(tTimes, S.write, -14); add(wNum, S.write, -18); add(wNum + 0.24, S.write, -20); add(wSlices[2] + 0.1, S.write, -14);
  add(wAnth2, 'paper-flick', -24);
  // tag_flip: the tag turns over on "price"
  add(SF.flip - 0.03, 'quick-swoosh-accent', -26); add(SF.flip, 'paper-flick', -10);
});
