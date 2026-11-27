// Part 1 block: OFFICE (slide:office_in .. times): the office, 2021, day. Edit ONLY this file for these views.
// Rework 27 Nov (REWORK_BRIEF.md, owner notes 1/6/7 + emotion sounds + one background gag): every view acts as cause -> effect
// (the cheque is pushed across the desk and lands under Dario's hand, he lifts it, gasps; Tallinn pulls out his notebook),
// props stay in hands across cuts, a sound on every visible action, wordless emotion sounds in the narration's gaps.
// Background gag (siblings .. scale_even, never framed): c4 lobs a paper plane at c2 behind desk 2; it nosedives into her mug.
// 27 Nov round 2: c2 leaves during the two rulebook close-ups (mission_pen, rulebook) and her mug, plane still in it, stays on the desk:
// level, the scale_even wide put her under the host's pop-in (which stays where it was). She sits 12 px further right (c4's hand touched her).
const tJan = T('a1_found', 'Anthropic'), tCEO = T('a1_found', 'Dario becomes CEO'), tSis = T('a1_found', 'his sister Daniela'), tWrite = T('a1_found', 'write the mission into'), tPBC = T('a1_found', 'public benefit corporation'), tWeigh = T('a1_found', 'weigh the mission'), tProf = T('a1_found', 'not just profits');
const tTal = T('a1_seriesA', 'Jaan Tallinn'), t124 = T('a1_seriesA', 'one hundred twenty-four'), tOdd = T('a1_seriesA', "Here's the odd part"), tMath = T('a1_seriesA', 'value is simple math');
const tSlice = T('a1_seriesA', 'one slice'), tTimes = T('a1_seriesA', 'times the number');
// single words from the voice (timeline.js WORDS): [text, start, end] of the first match at or after `after`
const wd = (w, after) => { const e = WORDS.find(x => x[1] >= after - 0.02 && x[0].replace(/[^A-Za-z0-9$]/g, '') === w); if (!e) throw new Error('no word ' + w + ' after ' + after); return e; };
const wCEO = wd('CEO', tCEO)[1], wDan = wd('Daniela', tSis)[1], wPres = wd('president', tSis), wBy = wd('By', tPBC)[1], wBoard = wd('board', tPBC)[1], wProf = wd('profits', tProf);
const wMoney = wd('money', V0('cheque_in')), wMay = wd('May', V0('cheque_in'))[1], wMil = wd('million', t124), wWorth = wd('worth', LEDT), wMath = wd('math', tMath), wNum = wd('number', tTimes)[1], wSlices = wd('slices', tTimes);
const globe = (c, x, y, s = 1) => { mshape(c, q => q.arc(x, y - 24 * s, 24 * s, 0, 7), PB.teal, { seed: 1135, dx: 2, dy: 1 }); mshape(c, q => { q.ellipse(x, y - 24 * s, 10 * s, 24 * s, 0, 0, 7); q.moveTo(x - 24 * s, y - 24 * s); q.lineTo(x + 24 * s, y - 24 * s); }, null, { seed: 1136, lw: 2.2 }); };
function pie(c, x, y, r, n, o = {}) { for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i / n * Math.PI * 2, a1 = a0 + Math.PI * 2 / n, hl = o.hl && o.hl(i), out = hl ? (o.out || 0) : 0, mx = Math.cos((a0 + a1) / 2) * out, my = Math.sin((a0 + a1) / 2) * out;
    mshape(c, q => { q.moveTo(x + mx, y + my); q.arc(x + mx, y + my, r, a0, a1); q.closePath(); }, hl ? (o.hlCol || PB.coral) : (o.col || PB.marigold), { seed: (o.seed || 1140) + i, dx: 2, dy: 1, lw: 3 }); } }
function book(c, x, y, open, o = {}) {                                          // a rulebook seen from above: closed (open 0) -> spread (1); x, y = the spine centre
  const w = 380, h = 470; mshape(c, q => q.rect(x - w * (open > 0 ? 1 : 0) - 8, y - h / 2 - 8, w * (1 + (open > 0 ? 1 : 0)) + 16, h + 16), PB.teal, { seed: 1150 });
  if (open <= 0) { mshape(c, q => q.rect(x, y - h / 2, w, h), PB.teal, { seed: 1151 }); mtext(c, 'RULES', x + w / 2, y - 40, 76, '#FFFFFF', { seed: 1152 }); return; }
  mshape(c, q => q.rect(x, y - h / 2, w, h), '#FFFFFF', { seed: 1153 }); const lw = w * E(open);
  mshape(c, q => q.rect(x - lw, y - h / 2, lw, h), '#FFFFFF', { seed: 1154 });
  if (open > 0.6) { c.save(); c.globalAlpha = E((open - 0.6) / 0.4); mtext(c, 'PROFIT', x - w / 2, y - 120, 64, null, { seed: 1155 }); missionWord(c, o.t ?? 1e9, x + w / 2, y - 120);
    for (let i = 0; i < 5; i++) { mshape(c, q => { q.moveTo(x - w + 40, y - 40 + i * 44); q.lineTo(x - 40, y - 40 + i * 44); q.moveTo(x + 40, y - 40 + i * 44); q.lineTo(x + w - 40 - (i % 2) * 60, y - 40 + i * 44); }, null, { seed: 1157 + i, lw: 2.2, ink: '#B9AE99' }); } c.restore(); } }
// MISSION on the right page is Dario's handwriting: written letter by letter in the mission_pen close-up, then the same ink in the
// rulebook view (owner 27 Nov: the WORRY box read as a stray tag; the close-up now shows the line "write the mission into its rules")
const MW = { t0: tWrite + 0.3, dur: 0.95, n: 7 };   // tWrite is the cut (87.61): hand in by +0.3, word done +1.25, hand out by +1.85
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
const PIE = [120, 120, 80];                                                    // the pie on the wall screen: centre (screen x + 120, y + 120), radius
function officeScreen(t) { return (c, x, y, w, h) => {                       // the office's wall screen: the two-pan scale, then the price-of-a-slice sum
  if (t >= tWeigh + 0.05 && t < V0('cheque_in')) { const q = pop(since(t, tWeigh + 0.05, 0.35)); c.save(); c.translate(x + w / 2, y + h - 30); c.scale(q * 0.8, q * 0.8); c.translate(-(x + w / 2), -(y + h - 30));
    scale(c, x + w / 2, y + h - 20, 0.02 * Math.sin(t * 2.4), (cc, px, py) => coinBag(cc, px, py + 6, 0.9), (cc, px, py) => globe(cc, px, py + 4, 0.9), { bw: 120 }); c.restore();
    writeOn(c, t, tWeigh + 0.45, 'PROFIT = MISSION', x + w / 2, y + 46, 34, PB.teal, { rate: 34, seed: 1501 }); }
  if (t >= tMath - 0.2) { const q = pop(since(t, tMath - 0.2, 0.35)), px = x + PIE[0], py = y + PIE[1]; c.save(); c.translate(px, py); c.scale(q, q); c.translate(-px, -py);
    pie(c, px, py, PIE[2], 8, { hl: i => i === 1 && t >= tSlice, hlCol: PB.coral, out: 10, seed: 1510 }); c.restore();
    circleOn(c, t, tSlice + 0.1, x + 160, y + 80, 52, 46, { seed: 1520 }); if (t >= tSlice + 0.3) writeOn(c, t, tSlice + 0.3, 'PRICE?', x + 290, y + 70, 40, PB.coral, { rate: 34, seed: 1521 });
    // "times the number of slices": every slice gets a tick, one after the other (counting them)
    for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i + 0.5) / 8 * Math.PI * 2, o = i === 1 ? 10 : 0; tick(c, t, wNum + i * 0.06, px + Math.cos(a) * (48 + o), py + Math.sin(a) * (48 + o), 26, { lw: 5 }); }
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
// Dario presents his sister with an open hand on "another co-founder"; she nods proudly on "president" and giggles in the pause after it.
const darSibR = [['nod', wCEO + 0.2, { expr: 'proud' }]], danSibR = [['nod', wPres[1] + 0.05, { expr: 'proud', vox: false }], ['laugh', wPres[2] + 0.02, { voice: 'f' }]];   // no voice on the key word: the giggle sits in the pause after it
const tPresent = wd('another', tSis)[1] + 0.05;
const sibs = t => ({ far: c => gagFar(c, t), near: c => { gagNear(c, t); const tc = twos(t);
  whoR(c, 'dario', { x: D_MID[0], y: D_MID[1], H: D_MID[2], f: 1, ...act([[0, 'grin', 'hang'], [V0('dario_ceo') + 0.2, 'grin', 'hips'], [tPresent, 'grin', 'present'], [wPres[2] + 0.1, 'grin', 'hips']], tc) }, t, darSibR);
  whoR(c, 'daniela', { x: DAN_R[0], y: DAN_R[1], H: DAN_R[2], f: -1, ...act([[0, 'smirk', 'hang'], [wDan, 'grin', 'hips']], tc) }, t, danSibR); } });

// ---------- the background gag (siblings .. scale_even; owner 27 Nov: background only, never framed, sounds ~8 dB under) ----------
// c4 (cap, teal hoodie) behind desk 2 aims a paper plane at c2 (coral tee) at the desk's end and lobs it; it nosedives into her mug
// (plop). She flinches, stares at it, crosses her arms ("hmph"); he chuckles and types fast. It stays in the mug after (mission_pen: she
// and the mug are just out of frame; scale_even: she is still glaring, he is still typing). Its big moment lands after the DANIELA tag.
const GG = { c4: [1430, 880, SEV_H.c4], c4hide: 1490, c2: [1687, 880, SEV_H.c2], mug: [1650, 716], a: V0('siblings'), b: V0('cheque_in') }, gT = GG.a + 0.62, gL = gT + 0.5, gB = -8;
const PLANE_IN = [-9, -61];                                                   // the plane's centre, stuck nose-down in the mug (from the mug's base)
function gagC4(tc) { const g = tc - GG.a, [x, y, H] = GG.c4, o = { x, y, H, f: 1, look: 0.6 };
  if (tc >= V0('scale_even')) return { ...o, ...busy('type', tc, 7, H), expr: 'cringe' };   // back up, typing (he rose during the rulebook insert)
  if (g >= 3.3) { const k = E(clamp((g - 3.3) / 0.4)); return { ...o, x: lerp(x, GG.c4hide, k), pose: 'hang', expr: 'cringe', hop: 0.38 * H * k, ...busy('glance', tc, 7) }; }   // sinks behind the desk and scoots along it, peeks over
  if (g >= 3.05) return { ...o, ...busy('type', tc, 7, H), expr: 'cringe' };
  return { ...o, ...act([[-9, 'smirk', 'hold'], [0.3, 'smirk', 'pointup'], [0.62, 'grin', 'flick'], [1.15, 'cringe', 'hang'], [2.0, 'cringe', 'hang'], [2.7, 'cringe', 'type']], g) }; }
const c4R = [['laugh', GG.a + 2.0, { D: 0.9, vox: 'vox-nervous-chuckle' }]];
function gagC2(tc) { const [x, y, H] = GG.c2, o = { x, y, H, f: -1, look: 0.6 };
  if (tc < gL) return { ...o, ...busy('type', tc, 11, H), expr: 'deadpan' };
  return { ...o, ...act([[0, 'cringe', 'hang'], [0.4, 'confused', 'hang'], [1.6, 'fedup', 'crossed']], tc - gL) }; }
const c2R = [['flinch', gL, { vox: false }], ['hmph', gL + 0.8, { voice: 'f' }]];
function gagFar(c, t) { if (t < GG.a || t >= GG.b) return; const tc = twos(t), p4 = whoR(c, 'c4', gagC4(tc), t, c4R); if (t < V0('mission_pen')) whoR(c, 'c2', gagC2(tc), t, c2R);
  if (tc < gT && castOn('c4')) { const h = handOf('c4', p4, 'r'); paperPlane(c, h[0] + 4, h[1] - 14, -0.5, 0.75); } }
function gagNear(c, t) { if (t < GG.a || t >= GG.b) return; const tc = twos(t), [mx, my] = GG.mug, end = [mx + PLANE_IN[0], my + PLANE_IN[1]];
  if (tc >= gT && tc < gL) { const h = handOf('c4', perform({ look: 0.5, ...gagC4(gT) }, c4R, gT), 'r'), pl = thrown(tc, gT, gL - gT, [h[0] + 4, h[1] - 14], end, 900, { arc: 110 }); paperPlane(c, pl.x, pl.y, pl.rot, 0.75); }
  if (tc >= gL) { const d = tc - gL, wob = d < 0.4 ? 0.12 * Math.sin(d * 40) * (1 - d / 0.4) : 0; paperPlane(c, end[0], end[1], 1.3 + wob, 0.75); }
  PROPS.mug(c, mx, my, { seed: 1980, col: PB.lavender }); }
const GAG_PPL = () => [[...GG.c4, 'c4'], [...GG.c2, 'c2']], GAG_PPL2 = () => [[...GG.c4, 'c4']];   // c2 has left by scale_even

// ---------- January: MISSION written into the rulebook, the scale ----------
const tTurnS = tWeigh + 0.25;                                                 // scale_even: Dario turns to the wall screen as the scale pops up
function janCast(t, wide) { return { far: c => gagFar(c, t), near: c => { gagNear(c, t); const tc = twos(t);
  whoR(c, 'dario', { x: D_DESKFRONT[0], y: D_DESKFRONT[1], H: D_DESKFRONT[2], f: 1, ...(wide ? turnAt(tc, tTurnS, 1, -1) : {}), ...act([[0, 'thinking', 'hold'], [tWrite + 0.25, 'smirk', 'present'], [tWeigh - 0.2, 'thinking', 'chin'], [wProf[2] + 0.05, 'grin', 'chin']], tc) }, t, wide ? [['nod', wProf[2] + 0.1]] : []);
  if (wide) whoR(c, 'daniela', { x: DAN_L[0], y: DAN_L[1], H: DAN_L[2], f: 1, look: 0.7, ...act([[0, 'smirk', 'hips'], [tWeigh + 0.3, 'thinking', 'hips']], tc) }, t, [['nod', wProf[2] + 0.05, { voice: 'f', vox: 'vox-mmhmm' }]]); } }; }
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

// ---------- May: the cheque (cheque_in .. times) ----------
// Tallinn puts his hand on the cheque on the desk and pushes it; it slides across and stops under Dario's hand. Dario lifts it to his
// chest (it stays in his hands to the end of the block), the sum writes on, he gasps between "million" and "dollars". On "Here's the odd
// part" he steps aside with it; Tallinn pulls a notebook out of his jacket and shows its blank VALUE line, shaking his head. In the
// pie view Dario turns to the screen and goes "hmm" in the pause after "simple math".
const CQ = { w: 220, h: 96, x0: 1450, x1: 1240, y: 716, tReach: V0('cheque_in') + 0.3, tPush: V0('cheque_in') + 1.0, tLift: t124 - 0.75, dLift: 0.4 };
// the lift waits for the cheque close-up: the Tallinn close-up before it shows the cheque's end on the desk but not Dario's hand, so a lift
// there would slide it off by itself (27 Nov, John's voice); the $124,000,000 is written once the cheque is in his hands
CQ.tLift = Math.max(CQ.tLift, V0('cheque_cu') + 0.05); const tW124 = Math.max(t124 + 0.1, CQ.tLift + CQ.dLift);
CQ.tLand = CQ.tPush + 0.6;
const chqDeskX = t => t < CQ.tPush ? CQ.x0 : slideTo(t, CQ.tPush, 0.6, CQ.x0, CQ.x1);
const DSTEP = 270, dTal = t => DSTEP * E(clamp((t - V0('tag_close') - 0.2) / 0.9));   // Dario steps aside after the cheque (clear of the wall screen)
const tBook = V0('tag_close') + 0.75, tShow = wd('what', LEDT)[1] + 0.05, tShake = wWorth[1] - 0.4, tTurnD = V0('slices') + 0.25;
POSE.off_book = { l: POSE.hang.l, r: [-0.04, 0.04, 'fist'] };                     // Tallinn holds the notebook up in front of his chest (fist at its right edge)
POSE.off_hold = { l: [-0.14, 0.16, 'fist'], r: [0.14, 0.16, 'fist'] };          // Dario holds the cheque by its two short edges
EXPR.offGasp = { ...EXPR.shocked, extra: null };   // shocked face without the '!': the cheque close-up's top edge cut it (main chat watch, 27 Nov)
const darMayR = [['raise', wMoney[1] + 0.1], ['raise', CQ.tLift + 0.45], ['surprise', wMil[2] + 0.04, { pose: 'off_hold', expr: 'offGasp' }], ['raise', wWorth[2] + 0.02, { vox: false }], ['raise', wMath[2] + 0.0, { vox: 'vox-hmm' }]];
const talMayR = [['nod', tTal + 0.1, { expr: 'proud' }], ['shake', tShake]];
function darO(t) { const tc = twos(t), dx = dTal(tc), mv = dx > 0 && dx < DSTEP - 1, ph = dx / 70 * Math.PI;
  const base = { x: D_TAL[0] + dx, y: D_TAL[1] - (mv ? Math.abs(Math.sin(ph)) * 9 : 0), H: D_TAL[2], walk: mv ? ph : null, look: 0.5, ...turnAt(tc, tTurnD, 1, -1) };
  reachPose('off_take', { ...base, f: 1 }, 'r', [CQ.x1 - 80, CQ.y - 46], 'open');
  return { ...base, ...act([[0, 'smirk', 'hang'], [CQ.tLand - 0.3, 'excited', 'off_take'], [CQ.tLift, 'excited', 'off_hold'], [t124 + 0.3, 'grin', 'off_hold'], [V0('tag_close') + 1.2, 'smirk', 'off_hold'], [tTurnD, 'thinking', 'off_hold']], tc) }; }
function talO(t) { const tc = twos(t), base = { x: TAL[0], y: TAL[1], H: TAL[2], f: -1, look: 0.5 };
  reachPose('off_push', base, 'r', [chqDeskX(Math.min(tc, CQ.tPush)) + 90, CQ.y - 50], 'open');
  return { ...base, ...act([[0, 'grin', 'hang'], [CQ.tReach, 'grin', 'off_push'], [CQ.tPush + 0.05, 'grin', 'give'], [CQ.tLand + 0.2, 'smirk', 'hang'], [tBook - 0.35, 'smirk', 'chest'], [tBook, 'smirk', 'off_book']], tc) }; }
// the cheque's centre: on the desk, then lifted to Dario's hands (carry: between his fists), then held
function chqHeld(p) { const l = handOf('dario', p, 'l'), r = handOf('dario', p, 'r'); return [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2]; }
function chqAt(t, pD) { const tc = twos(t); if (tc < CQ.tLift) return { desk: true, x: chqDeskX(tc), y: CQ.y - CQ.h / 2 };
  const held = chqHeld(pD); if (tc >= CQ.tLift + CQ.dLift) return { x: held[0], y: held[1], rot: 0 };
  // the lift: the cheque rides on his right hand (which slides from its left part to its right edge) while his arms swing to the hold
  const r = handOf('dario', pD, 'r'), k = E(clamp((tc - CQ.tLift) / 0.35)), o0 = [CQ.x1 - (CQ.x1 - 80), CQ.y - CQ.h / 2 - (CQ.y - 46)];
  return { x: r[0] + lerp(o0[0], held[0] - r[0], k), y: r[1] + lerp(o0[1], held[1] - r[1], k), rot: -0.08 * Math.sin(k * Math.PI) }; }
const chqDraw = (c, q, t) => { c.save(); c.translate(q.x, q.y); c.rotate((q.rot || 0) - 0.02); cheque(c, -CQ.w / 2, -CQ.h / 2, CQ.w, CQ.h, '$124,000,000', { t, at: tW124, seed: 1970 }); c.restore(); };
// the notebook in Tallinn's right hand (pulled out of his jacket at tBook, shown off at tShow); null before
function bookAt(t, pT) { const tc = twos(t); if (tc < tBook) return null; const h = handOf('tallinn', pT, 'r'), s = 0.85 * (0.4 + 0.6 * E(clamp((tc - tBook) / 0.25))) * (1 + 0.08 * Math.sin(clamp((tc - tShow) / 0.3) * Math.PI));
  const rot = -0.05 + (tc >= tShow && tc < tShow + 0.4 ? 0.1 * Math.sin((tc - tShow) * 16) * (1 - (tc - tShow) / 0.4) : 0); return { x: h[0] - 80 * s, y: h[1], s, rot }; }
function talCast(t) { const tc = twos(t), pD = perform(darO(t), darMayR, tc), pT = perform(talO(t), talMayR, tc), q = chqAt(t, pD), b = bookAt(t, pT);
  return { near: c => {
    if (q.desk) chqDraw(c, q, t);                                               // on the desk: under the hands that push and take it
    whoR(c, 'tallinn', talO(t), t, talMayR);
    if (b && castOn('tallinn')) { c.save(); c.translate(b.x, b.y); c.scale(b.s, b.s); notebook(c, 0, 0, b.rot, 'VALUE'); c.restore(); }   // in front of his chest, his fist at its edge
    whoR(c, 'dario', darO(t), t, darMayR);
    if (!q.desk && castOn('dario')) chqDraw(c, q, t); } }; }
const darX = t => D_TAL[0] + dTal(twos(t));

Object.assign(HOSTS, {
  scale_even: { kind: 'B', x: 1640, H: 900, f: -1, tIn: 0.1, tOut: V1('scale_even') - V0('scale_even') - 0.5, aim: [780, 340], keys: [[0, 'thinking', 'chin'], [0.9, 'thinking', 'AIM']], keep: [[560, 205, 1000, 475, 'the screen']] },
  tag_close: { kind: 'B', x: 330, H: 900, f: 1, tIn: 0.12, tOut: V1('tag_close') - V0('tag_close') - 0.55, aim: [1500, 600], look: LEDT, keys: [[0, 'confused', 'hang'], [tOdd - V0('tag_close') + 0.05, 'confused', 'shrug']], keep: [] },
  slices: { kind: 'A', x: 290, H: 1100, f: 1, y: 1560, aim: [700, 330], keys: [[0, 'smirk', 'present'], [0.5, 'smirk', 'AIM']], keep: [[560, 205, 1000, 475, 'the screen']] } });
Object.assign(B_FOCUS, { sign: [1400, 220, 1840, 330, 'the sign'] });
const mayPpl = t => [P2(darX(t), D_TAL[1], D_TAL[2], 'dario'), P2(...TAL, 'tallinn')];
Object.assign(VIEWS, {
  office_in: { mv: MOVE.pan([1.0, 960, 540], { d: 70 }), draw: (c, t) => { officeView(c, t, { near: cc => walkIn(cc, t) }, { lifeOff: 9 }); swipeLabel(c, t, V0('office_in') + 0.3, 140, 118, 'JANUARY 2021', { size: 52, seed: 1901 }); }, ppl: t => SEVEN.map((k, i) => [inX(i, t), 915, SEV_H[k], k, true]).filter(p => p[0] > -150) },
  sign: { mv: MOVE.push([2.74, 1640, 290]), draw: (c, t) => officeView(c, t, {}) },
  dario_ceo: { mv: MOVE.hand(F('office', 'close', D_MID), { hand: 1.5 }), draw: (c, t) => { officeView(c, t, sibs(t)); swipeLabel(c, t, V0('dario_ceo') + 0.25, D_MID[0] + 115, 600, 'DARIO · CEO', { size: 32, seed: 1902 }); }, ppl: t => [P2(...D_MID, 'dario'), P2(...DAN_R, 'daniela')] },
  siblings: { mv: MOVE.push([1.41, 1130, 625]), draw: (c, t) => { officeView(c, t, sibs(t)); swipeLabel(c, t, V0('dario_ceo') + 0.25, D_MID[0], 410, 'DARIO · CEO', { size: 42, seed: 1902 }); swipeLabel(c, t, wDan + 0.05, DAN_R[0] - 70, 380, 'DANIELA', { size: 34, col: PB.mint, seed: 1903 }); swipeLabel(c, t, wDan + 0.25, DAN_R[0] - 70, 440, 'PRESIDENT', { size: 24, col: PB.mint, seed: 1908 }); }, ppl: t => [P2(...D_MID, 'dario'), P2(...DAN_R, 'daniela'), ...GAG_PPL()] },
  mission_pen: { mv: MOVE.push([1.75, 1150, 520]), draw: (c, t) => { deskTop(c, PB.marigold, 1950); book(c, 960, 560, 1, { t: twos(t) }); darioPenHand(c, t); } },
  rulebook: { mv: MOVE.push([1.1, 960, 540]), draw: (c, t) => { deskTop(c, PB.marigold, 1950); book(c, 960, 560, 1, { t: twos(t) }); swipeLabel(c, t, tPBC + 0.3, 960, 250, 'PUBLIC BENEFIT CORPORATION', { size: 50, seed: 1904 });
    cue(c, t, wBy, 'BY LAW', 1590, 430, { size: 84, rot: -0.06, seed: 1910 }); drawOn(c, t, wBoard, densify([[1040, 462], [1262, 456]], 12), { dur: 0.3, col: PB.teal, lw: 7 }); } },
  scale_even: { mv: LEVEL.low([1.0, 960, 540]), draw: (c, t) => officeView(c, t, janCast(t, true)), host: true, ppl: t => [P2(...D_DESKFRONT, 'dario'), P2(...DAN_L, 'daniela'), ...GAG_PPL2()] },
  // cheque_in: MAY 2021 sits on the flat desk front, lower-third style, until Tallinn's name + role replace it at his side of it (owner 27 Nov
  // round 2: tags on clear space only; at x 1180 over the wall they read as Dario's name, on his chest they covered him)
  cheque_in: { mv: MOVE.push(F('office', 'two', [D_TAL, TAL])), draw: (c, t) => { officeView(c, t, talCast(t)); swipeLabel(c, t, wMay + 0.02, 1238, 800, 'MAY 2021', { size: 50, seed: 1905, until: tTal });
    swipeLabel(c, t, tTal + 0.05, 1308, 790, 'JAAN TALLINN', { size: 34, seed: 1906 }); swipeLabel(c, t, tTal + 0.4, 1308, 836, 'CO-FOUNDER OF SKYPE', { size: 22, col: PB.mint, seed: 1907 }); }, ppl: mayPpl },
  // tallinn: the script's "investor smiles" close-up, folded away under the faster scratch voice, back with John's (27 Nov). Close (z 2.8, a
  // clear size change from the two-shot; the room's right wall holds the frame at x 1234-1920); his name + role on the flat desk front to
  // his left, lower-third style like MAY 2021 in the two-shot (the bookshelf above is busy), same on-screen size
  tallinn: { mv: MOVE.push(F('office', 'close', TAL)), draw: (c, t) => { officeView(c, t, talCast(t));
    swipeLabel(c, t, tTal + 0.05, 1390, 772, 'JAAN TALLINN', { size: 23, seed: 1906 }); swipeLabel(c, t, tTal + 0.4, 1390, 802, 'CO-FOUNDER OF SKYPE', { size: 15, col: PB.mint, seed: 1907 }); }, ppl: mayPpl },
  cheque_cu: { mv: MOVE.push(F('office', 'close', D_TAL)), draw: (c, t) => officeView(c, t, talCast(t)), ppl: mayPpl },
  tag_close: { mv: LEVEL.high([1.0, 960, 540]), draw: (c, t) => officeView(c, t, talCast(t)), host: true, ppl: mayPpl },
  slices: { mv: LEVEL.low([1.0, 960, 540]), draw: (c, t) => officeView(c, t, talCast(t)), host: true, ppl: mayPpl },
  times: { mv: MOVE.pan([2.1, 720, 350], { d: 40, dir: -1 }), draw: (c, t) => officeView(c, t, talCast(t)), ppl: mayPpl } });

EVENT_BLOCKS.push((add, ev, S) => {
  // January: the walk-in, the sign, the siblings
  ev.push(...stepEvents(tIn - 0.4, V1('office_in'), 700, { stride: 140, gain: -20 })); add(V0('office_in') + 0.3, S.badge, -14); add(tJan, S.write, -10);
  add(V0('dario_ceo') + 0.25, S.badge, -14); add(wCEO + 0.2, 'quick-swoosh-accent', -26);                       // tag; Dario's proud nod
  add(wDan + 0.05, S.badge, -14); add(tPresent, 'quick-swoosh-accent', -22); add(wPres[1] + 0.05, 'sweep-small', -26);   // tag; he presents her; her nod
  ev.push(...voxEvents(danSibR, 'f'));                                                                          // her giggle after "president"
  // Dario writes MISSION, the rulebook ("BY LAW" slaps on, MISSION underlined on "board"), the scale
  add(MP.in0 + 0.05, 'quick-swoosh-accent', -24); add(MW.t0, 'pen-writing', -11); add(MW.t0 + MW.dur + 0.02, 'paper-flick', -22); add(MP.out0, 'sweep-small', -26);   // hand in, writes MISSION, flick, hand out
  add(tPBC + 0.3, S.badge, -14);
  ev.push(...cueEvents([{ t: wBy }])); add(wBoard, S.write, -14);
  add(V0('scale_even') + 0.12, 'whoosh-air', -12); add(tWeigh + 0.05, S.pop, -14); add(tTurnS, 'quick-swoosh-accent', -24); add(tWeigh + 0.45, S.write, -16);
  ev.push(...voxEvents([['nod', wProf[2] + 0.05, { voice: 'f', vox: 'vox-mmhmm' }]], 'f')); add(wProf[2] + 0.1, 'sweep-small', -28);
  // the gag, ~8 dB under the story's sounds
  add(GG.a + 0.3, 'sweep-small', -22 + gB); add(gT, PROP_SND.throw, -14 + gB); add(gL, 'splash-small', -14 + gB); add(GG.a + 3.3, 'quick-swoosh-accent', -22 + gB);
  ev.push(...reactEvents([['flinch', gL]]).map(e => [e[0], e[1], e[2] + gB]), ...voxEvents(c2R, 'f', -24 + gB), ...voxEvents(c4R, 'm', -24 + gB));
  ev.push(...busyEvents('type', GG.a, gL - 0.2, 11, { gain: -30 }), ...busyEvents('type', GG.a + 2.7, GG.a + 3.3, 7, { gain: -30 }), ...busyEvents('type', V0('scale_even'), V1('scale_even'), 7, { gain: -30 }));
  // May: the cheque pushed, taken, lifted; the gasp in the gap between "million" and "dollars"
  add(CQ.tReach + 0.2, PROP_SND.grab, -22); add(CQ.tPush, S.slide, -12); add(wMay + 0.02, S.badge, -14); add(CQ.tLand, PROP_SND.paper, -18);
  add(tTal + 0.05, S.badge, -14); add(tTal + 0.1, 'quick-swoosh-accent', -26); add(tTal + 0.4, S.badge, -16);
  add(CQ.tLift, PROP_SND.paper, -16); add(CQ.tLift + 0.45, 'sweep-small', -26); add(tW124, S.write, -12); add(tW124 + 0.4, 'gold-coin-prize', -16);
  ev.push(...reactEvents([['surprise', wMil[2] + 0.04]]), ...voxEvents([['surprise', wMil[2] + 0.04]], 'm'));
  // the odd part: Dario steps aside, Tallinn's notebook, the head shake, Dario's raised brows
  add(V0('tag_close') + 0.12, 'whoosh-air', -12); ev.push(...stepEvents(V0('tag_close') + 0.2, V0('tag_close') + 1.1, DSTEP, { stride: 120, gain: -22 }));
  add(tBook, PROP_SND.paper, -18); add(tShow, PROP_SND.paper, -20); add(tShake, 'quick-swoosh-accent', -26); add(wWorth[2] + 0.02, 'sweep-small', -26);
  add(tMath - 0.2, S.pop, -12);
  // the pie: Dario turns to it, "hmm"; one slice circled, PRICE?, the sum, the count, the total circled
  add(tTurnD, 'quick-swoosh-accent', -24); ev.push(...voxEvents([['raise', wMath[2], { vox: 'vox-hmm' }]], 'm'));
  add(tSlice + 0.1, S.write, -14); add(tSlice + 0.3, S.write, -18); add(tTimes, S.write, -14); add(wNum, S.write, -18); add(wNum + 0.24, S.write, -20); add(wSlices[2] + 0.1, S.write, -14);
});
