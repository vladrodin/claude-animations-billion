// Part 2 block D: GOOGLE (slide:envelope .. ledger_first), script shot a2_google (script v2.3, Kai's final voice; restaged 30 Nov for the
// four new lines and views). Edit ONLY this file for these views; every top-level name starts with gg. February 2023, the day office (Part 1's
// office, view 'city', the wall screen; the brake lever stays pulled and the RELEASE button dark at BRK in every office view).
//   envelope    Daniela hugs a big envelope to her chest, gives it a happy shake, lays it on the desk and pushes it; it slides to Dario,
//               who lifts it, flips the flap and pulls the cheque half out; she gasps (gap after "arrives"). FEBRUARY 2023 on the wall above the shelf.
//   cheque_g    top-down on the desk: Dario's hands (navy sleeves, from his side = the top) pull the cheque out of the envelope and lay it
//               down; GOOGLE points at the envelope; $300,000,000 writes on "three hundred million", a sparkle + coin.
//   pie_blue    the wall screen's company pie (10 slices) with Daniela's bust: a tenth turns blue on "tenth", ~10% writes on; on "the Financial
//               Times" she brings a folded salmon newspaper (the FT: no masthead, a scribble) up from below the frame; Dario nods.
//   ft_tag      insert on the screen: the paper's top corner slides up under the blue slice (she holds it up at full reach, her hand below the
//               frame); FINANCIAL TIMES (on the wall right of the screen) points at it; the paper gives two happy pumps on "finally"; the pie is circled on "number."; she lowers it.
//   newspaper   top-down: her hand slides the New York Times in (scribbled masthead, no letters), THE NEW YORK TIMES · REPORTED points at it, her
//               other hand lays the FT down beside it, she taps the story on "Anthropic" and lifts the NYT off the desk.
//   ledger_wait medium: Daniela holds the NYT open toward us; ~$5 BILLION slaps on its headline on "five" (camera hit) as the counter writes
//               $5,000,000,000 (shared LED); the FIRST NUMBER moment (sparkle + gold coin on the counter) in the pause after "billion.", Dario
//               cheers; "Wait.": he freezes, finger up, she looks round; "Ten slices at that price": he points at the pie and ten ticks count round it.
//   math_tenth  top-down close-up on the cheque: the host's marker math on the desk beside it: $300M × 10 = $3B (on "about three billion"),
//               underlined, $5B in coral on "five", a "?" on "The papers".
//   two_papers  top-down: her hand lays the NYT down beside the FT; NEW YORK TIMES and FINANCIAL TIMES point at them, ~$5B and ~10% pop on their
//               headlines; their two fists bump on the desk right of the FT on "Phew" (his from the right edge, hers from below; burst, camera hit).
//   ledger_first the wide: the host pops up LEFT, double-takes at the counter, deadpan shrug on "estimate", cheer on "but it's a number";
//               the new value is circled on "number" (LEDGER_FX, kept to the end of Part 2).
// Background gag (ledger_first, {aim: relief}; owner 27 Nov rules): c2 (coral tee, bun) still has Part 1's paper plane stuck in her lavender
// mug (seen in `envelope` and `ledger_wait`: she holds the mug, glaring at c4); while the host shrugs she plucks it out, cocks it by her side
// and flicks it back across her chest: it bonks c4's cap in the gap after "estimate" and drops on his desk; he flinches and goes "hmph", she
// giggles in the last gap. Sounds -8 dB.

// ---------- the voice: every time below comes from these words ----------
const ggA = 'a2_google';
const ggFeb = wd('February', V0('envelope'))[1], ggHelp = wd('help', ggFeb)[1], ggArr = wd('arrives', ggHelp);
// GOOGLE writes on as the insert opens (Kai: "Google" ends just before the cut to cheque_g, so the tag waits for the view)
const ggGoo = Math.max(wd('Google', V0('cheque_g') - 0.8)[1], V0('cheque_g') + 0.1), ggMil = T(ggA, 'three hundred million');
const ggTenth = wd('tenth', T(ggA, 'about a tenth'))[1], ggCo = wd('company', ggTenth), ggFT = wd('Financial', ggCo[2])[1], ggRep = wd('reports', ggFT);
const ggFin = wd('finally', ggRep[2])[1], ggNum1 = wd('number', ggFin);
const ggNYT = T(ggA, 'The New York Times'), ggAnth = wd('Anthropic', ggNYT)[1], ggFive = wd('five', T5B)[1], ggBil = wd('billion', T5B);
// FIRST NUMBER (the block's designed moment): sparkle + gold coin on the counter in the 0.64 s pause after "billion." (before "Wait.")
const ggDing = ggBil[2] + 0.5;    // (main chat 30 Nov: +0.04 -> +0.5, with part.json pause_after a2_google_2 0.3: at +0.04 Kai's "billion." still rang under the ding (over voice 10.9 dB), at +0.30 its tail filled the 0.4 s before it (punch 2.9 dB, FAIL); kit rule: hits 0.3-0.6 s after whisper's word end)
const ggWait = wd('Wait', ggBil[2]), ggTen = wd('Ten', ggWait[2])[1], ggAdd = wd('add', ggTen)[1];
const ggThree = T(ggA, 'about three billion, not five'), ggNot = wd('not', ggThree), ggFive2 = wd('five', ggNot[1])[1], ggThe = wd('The', ggNot[2])[1];
const ggAgree = wd('agree', T(ggA, "don't quite agree")), ggPhew = wd('Phew', ggAgree[2]);
const ggEst = wd('estimate', T(ggA, "only a newspaper's estimate")), ggBut = T(ggA, "but it's a number"), ggNum2 = wd('number', ggBut);

// ---------- marks (front views of the office; CONTINUITY.md row D) ----------
// Daniela in front of desk 1's left end; Dario behind desk 1 at its laptop; c4 at desk 2's laptop; c2 at desk 2's right end, holding
// her lavender mug, inside the room's right wall (x 1840). Spaced from their measured drawings (Dario's curls, c4's cap brim, c2's bun)
// so no two touch, with a 49 px gap between Dario and c4 where pie_blue's frame ends (x 1351: c4 and c2 out of frame).
const ggDAN = [985, 912, 410], ggDAR = [1220, 880, 440], ggC4 = [1512, 880, 430], ggC2 = [1726, 880, 400];
const ggPPL = () => [P2(...ggDAN, 'daniela'), P2(...ggDAR, 'dario'), P2(...ggC4, 'c4'), P2(...ggC2, 'c2')], ggPPL2 = () => [P2(...ggDAN, 'daniela'), P2(...ggDAR, 'dario')];
const ggMAN = '#E9D2A0', ggMAN2 = '#D9BD84', ggBLUE = '#4F86C6', ggNEWS = '#F4F1E8', ggFTC = '#F6D3C0';   // the FT is told apart by its pale salmon paper (no masthead)

// ---------- helpers ----------
// a point moving through keys [[t0, [x, y], dur], ...]: holds the first point, then eases to each next one over its dur (chained, no jumps)
function ggPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
// a story person in passes (p1_exchange's exDraw idea): 'all' minus the arms in S, or 'arms' = only the arms in S; p = performed options
const ggArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function ggPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const L = life(SEED[k], tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => ggArmP(q, S)), armStart: 0, feats: [] }, pal, SEED[k]); return; }
  shadowE(c, p.x, p.y + 4, 70, 10, 0.1); drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !ggArmP(q, S)) } : F, pal, SEED[k]); }
const ggBrake = c => { releasePedestal(c, BRK.button[0], BRK.button[1], 0); lever(c, BRK.lever[0], BRK.lever[1], BRK.pulled, { L: BRK.L }); };
const ggOff = (c, t, cast) => officeView(c, t, cast, { draw: ggScreen(t), steam: false });   /* main chat 27 Nov: no mug steam in Feb 2023 (it rose through Dario's chin in pie_blue) */
function ggStar(c, x, y, r, sd) { mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, PB.marigold, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); }
function ggSpark(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.7) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) ggStar(c, x, y, r * s, 2996 + i); }); }
const ggThumb = (c, k, x, y, r = 9) => mshape(c, q => q.ellipse(x, y, r, r * 0.8, 0, 0, 7), CAST[k].skin, { seed: 3190, dx: 1, dy: 1, lw: 2.2 });   // a hand's fingers over a held paper's edge

// ---------- a newspaper's face (front or top-down): a scribbled masthead (no letters), rules, a BLANK headline band (a figure lands there),
// a photo box, text lines. Drawn in a 500 x 360 box centred on (x, y), scaled sx, sy (a folded paper held up is narrower: sx < sy) ----------
function ggNews(c, x, y, rot = 0, sx = 1, sy = sx, col = ggNEWS, sd = 2930) { const w = 500, h = 360, x0 = -w / 2, y0 = -h / 2; c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy);
  mshape(c, q => q.rect(x0, y0, w, h), col, { seed: sd, dx: 3, dy: 2, lw: 3 / Math.min(sx, sy) * 0.9 });
  mshape(c, q => { q.moveTo(x0 + 120, y0 + 40); for (let i = 1; i <= 26; i++) q.lineTo(x0 + 120 + i * 10, y0 + 40 + (i % 2 ? -13 : 11) + Math.sin(i * 1.7) * 3); }, null, { seed: sd + 1, lw: 4.5 });
  mshape(c, q => { q.moveTo(x0 + 20, y0 + 64); q.lineTo(x0 + w - 20, y0 + 64); q.moveTo(x0 + 20, y0 + 72); q.lineTo(x0 + w - 20, y0 + 72); }, null, { seed: sd + 2, lw: 2.4 });
  mshape(c, q => q.rect(x0 + w - 190, y0 + 182, 160, 150), hexMix(col, PB.ink, 0.12), { seed: sd + 3, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(x0 + w - 190, y0 + 182); q.lineTo(x0 + w - 30, y0 + 332); q.moveTo(x0 + w - 30, y0 + 182); q.lineTo(x0 + w - 190, y0 + 332); }, null, { seed: sd + 4, lw: 1.8, ink: '#B9AE99' });
  mshape(c, q => { for (let i = 0; i < 8; i++) { const yy = y0 + 190 + i * 18; q.moveTo(x0 + 30, yy); q.lineTo(x0 + w - 214 - (i % 3) * 22, yy); } }, null, { seed: sd + 5, lw: 2, ink: '#B9AE99' });
  c.restore(); }
const ggBAND = 132 - 180;   // the headline band's centre, from the paper's centre (local units)

// ---------- the wall screen: the company as a pie of ten slices; a tenth turns blue on "tenth", ~10% writes on, circled on "number.",
// then (ledger_wait, "Ten slices at that price") ten ticks count round it from the blue slice. All of it stays to the end of Part 2. ----------
const ggPIE = [900, 340, 85], ggSL = 7;   // on the screen's right (whole in the envelope frame too); the tenth that turns blue is its left slice
const ggTK = k => ggTen + 0.11 + k * 0.16;
function ggScreen(t) { return (c, x, y, w, h) => { const [px, py, r] = ggPIE, tc = twos(t), sw = clamp((tc - ggTenth) / 0.28), out = 10 * E(clamp((tc - ggTenth - 0.22) / 0.2));
  pie(c, px, py, r, 10, { hl: i => i === ggSL && sw >= 1, hlCol: ggBLUE, out, seed: 2960 });
  if (sw > 0 && sw < 1) { const a0 = -Math.PI / 2 + ggSL * Math.PI / 5, a1 = a0 + Math.PI / 5 * E(sw); mshape(c, q => { q.moveTo(px, py); q.arc(px, py, r, a0, a1); q.closePath(); }, ggBLUE, { seed: 2961, dx: 2, dy: 1, lw: 3 }); }
  approxWrite(c, tc, ggTenth + 0.25, '10%', 712, 330, 44, PB.coral, { rate: 16, seed: 2962 }); /* main chat 27 Nov: drawn ~ */ drawOn(c, tc, ggTenth + 0.3, densify([[764, 318], [800, 330]], 6), { dur: 0.15, lw: 5 });
  for (let k = 0; k < 10; k++) { const i = (ggSL + k) % 10, a = -Math.PI / 2 + (i + 0.5) * Math.PI / 5, rr = r * 0.6 + (i === ggSL ? out : 0);
    tick(c, tc, ggTK(k), px + Math.cos(a) * rr, py + Math.sin(a) * rr + 4, 24, { col: i === ggSL ? '#FFFFFF' : PB.teal, lw: 4.4 }); }
  circleOn(c, tc, ggNum1[1], px, py, 106, 102, { seed: 2963, lw: 8 }); }; }

// ---------- envelope: the envelope seen face-on (sy 1) or lying on the desk top (sy small); props in a person's hand draw only with them ----------
const ggEW = 150, ggEH = 96, ggSLAB = 711;
function ggEnvFace(c, e) { const w = ggEW, h = ggEH; c.save(); c.translate(e.cx, e.cy); c.rotate(e.rot || 0);
  if (e.sy < 0.25) { mshape(c, q => q.rect(-w / 2, -7, w, 14), ggMAN, { seed: 2901, dx: 2, dy: 1, lw: 2.6 }); mshape(c, q => { q.moveTo(-w / 2 + 8, -2); q.lineTo(w / 2 - 8, -2); }, null, { seed: 2902, lw: 2 }); c.restore(); return; }
  c.scale(1, e.sy); const top = -h / 2, fl = e.flap || 0, ay = fl < 0.5 ? top + h * 0.45 * (1 - fl * 2) : top - h * 0.32 * (fl * 2 - 1);
  if (fl >= 0.5) mshape(c, q => { q.moveTo(-w / 2, top); q.lineTo(0, ay); q.lineTo(w / 2, top); q.closePath(); }, ggMAN2, { seed: 2903, dx: 2, dy: 1, lw: 2.6 });   // the open flap (behind)
  if (e.peek > 0) cheque(c, -w * 0.4, top + 4 - e.peek * 26, w * 0.8, h * 0.58, null, { seed: 2905 });                                  // the cheque rising out of it
  mshape(c, q => q.rect(-w / 2, top, w, h), ggMAN, { seed: 2904, dx: 2, dy: 1, lw: 2.8 });
  mshape(c, q => q.rect(w / 2 - 34, top + 10, 22, 26), '#FFFFFF', { seed: 2906, dx: 1, dy: 1, lw: 2 });                                // a blank stamp
  mshape(c, q => { for (let i = 0; i < 3; i++) { q.moveTo(-w / 2 + 22, top + 52 + i * 13); for (let k = 1; k <= 10; k++) q.lineTo(-w / 2 + 22 + k * (i === 2 ? 6 : 8), top + 52 + i * 13 + (k % 2 ? -3 : 3)); } }, null, { seed: 2907, lw: 2.2 });   // address scribble, no words
  if (fl < 0.5) mshape(c, q => { q.moveTo(-w / 2, top); q.lineTo(0, ay); q.lineTo(w / 2, top); if (fl > 0) q.closePath(); }, fl > 0 ? ggMAN2 : null, { seed: 2908, lw: 2.6 });   // the closed flap's V
  c.restore(); }
// the envelope view's beats: shake 0.18 s in, onto the desk after "February", pushed, Dario lifts it on "help", flap on "arrives", gasp after it
const ggE = { wig: V0('envelope') + 0.18, put: ggFeb + 0.23, slap: ggFeb + 0.41, push: ggFeb + 0.45, raise: ggFeb + 0.55, grab: ggHelp - 0.25, lift: ggHelp, flap: ggArr[1] + 0.03, pull: ggArr[1] + 0.2, gasp: ggArr[2] + 0.02 };
const ggX = { put: 1195, stop: ggDAR[0] + 50 }, ggEH0 = [ggDAR[0] + 30, 665];   // where she lays it (centre), where it stops, where he holds it up
const ggDH = handOf('daniela', { x: ggDAN[0], y: ggDAN[1], H: ggDAN[2], f: 1, pose: 'hips' }, 'r');
const ggDHOLD = [ggDAN[0] - 22, 682];   // she hugs the envelope to her chest, her hand on its left edge (in frame from the first frame)
const ggDanHand = tc => ggPath(tc, [[0, ggDHOLD], [ggE.wig, [ggDHOLD[0] + 4, ggDHOLD[1] - 12], 0.14], [ggE.wig + 0.42, ggDHOLD, 0.2], [ggE.put, [ggX.put - 72, ggSLAB], 0.18], [ggE.push, [ggX.put - 30, ggSLAB], 0.12], [ggE.push + 0.2, ggDH, 0.35]]);
function ggDanO(tc) { const b = { x: ggDAN[0], y: ggDAN[1], H: ggDAN[2], f: 1, look: 0.6, build: 'petite' };
  reachPose('gg_dn', b, 'r', ggDanHand(tc), 'fist', 'hips'); return { ...b, pose: 'gg_dn', pose2: 'gg_dn', pb: 1, expr: tc < ggE.push + 0.3 ? 'grin' : 'smirk' }; }
const ggDanR = [['surprise', ggE.gasp, { pose: 'chest', voice: 'f' }]];   // hands to her chest; the gasp sits in the gap after "arrives"
const ggDR0 = handOf('dario', { x: ggDAR[0], y: ggDAR[1], H: ggDAR[2], f: -1, pose: 'chin' }, 'r'), ggDL0 = handOf('dario', { x: ggDAR[0], y: ggDAR[1], H: ggDAR[2], f: -1, pose: 'hang' }, 'l');
function ggDarHands(tc) { const [ex, ey] = ggEH0; return {
  r: ggPath(tc, [[0, ggDR0], [ggE.grab, [ggX.stop - 55, ggSLAB], 0.22], [ggE.lift, [ex - 69, ey], 0.17]]),
  l: ggPath(tc, [[0, ggDL0], [ggE.grab, [ggX.stop + 55, ggSLAB], 0.22], [ggE.lift, [ex + 69, ey], 0.17], [ggE.flap - 0.1, [ex + 4, ey - 12], 0.1], [ggE.flap, [ex + 4, ey - 76], 0.12], [ggE.pull - 0.07, [ex + 16, ey - 42], 0.07], [ggE.pull, [ex + 16, ey - 68], 0.18]]) }; }
function ggDarO(tc) { const b = { x: ggDAR[0], y: ggDAR[1], H: ggDAR[2], f: -1, look: 0.55 }, h = ggDarHands(tc);
  reachPose('gg_dr', b, 'r', h.r, 'fist', 'hang'); reachPose('gg_d', b, 'l', h.l, tc >= ggE.lift + 0.1 && tc < ggE.pull - 0.07 ? 'open' : 'fist', 'gg_dr');
  return { ...b, pose: 'gg_d', pose2: 'gg_d', pb: 1, expr: tc < ggE.raise ? 'worried' : tc < ggE.lift ? 'thinking' : 'excited' }; }
const ggDarR = [['raise', ggE.raise, { vox: false }]];
// where the envelope is and who holds it: Daniela (hanging, then laid down), nobody (lying, sliding), Dario (lifted, opened)
function ggEnv(tc) {
  if (tc < ggE.slap) { const h = ggDanHand(tc), k = E(clamp((tc - ggE.put) / 0.18)), dw = tc - ggE.wig, wob = dw > 0 && dw < 0.45 ? 0.12 * Math.sin(dw * 30) * (1 - dw / 0.45) : 0;
    const hang = [h[0] + ggEW / 2 - 14, h[1]], flat = [h[0] + 72, ggSLAB];
    return { cx: lerp(hang[0], flat[0], k), cy: lerp(hang[1], flat[1], k), sy: lerp(1, 0.146, k), rot: wob * (1 - k), by: 'daniela' }; }
  if (tc < ggE.lift) return { cx: tc < ggE.push ? ggX.put : slideTo(tc, ggE.push, 0.5, ggX.put, ggX.stop), cy: ggSLAB, sy: 0.146, by: null };
  const h = ggDarHands(tc), k = E(clamp((tc - ggE.lift) / 0.17)), c0 = tc < ggE.flap - 0.1 ? [(h.r[0] + h.l[0]) / 2, (h.r[1] + h.l[1]) / 2] : [h.r[0] + 69, h.r[1]];
  return { cx: c0[0], cy: c0[1], sy: lerp(0.146, 1, k), flap: E(clamp((tc - ggE.flap) / 0.12)), peek: E(clamp((tc - ggE.pull) / 0.18)), by: 'dario' }; }
// Daniela (near): her right arm over the envelope she holds. Dario (behind the desk): body in `far`, an arm in `near` (over the envelope)
// whenever its hand is above the desk top, so a hanging hand stays hidden behind the desk.
function ggDanDraw(c, t, o, list, env) { const tc = twos(t), p = perform({ look: 0.5, ...o }, list, tc);
  if (env && env.by === 'daniela') { ggPaint(c, 'daniela', p, tc, 'all', ['r']); if (castOn('daniela')) ggEnvFace(c, env); ggPaint(c, 'daniela', p, tc, 'arms', ['r']); } else ggPaint(c, 'daniela', p, tc); }
const ggDarSides = p => ['l', 'r'].filter(s => handOf('dario', p, s)[1] < 714);
function ggDarFar(c, t, o, list) { const tc = twos(t), p = perform({ look: 0.5, ...o }, list, tc); c.save(); c.beginPath(); c.rect(0, 0, 4000, 718); c.clip();   // nothing of him below the desk top
  ggPaint(c, 'dario', p, tc, 'all', ggDarSides(p)); c.restore(); }
function ggDarNear(c, t, o, list, env) { const tc = twos(t), p = perform({ look: 0.5, ...o }, list, tc); if (env && env.by === 'dario' && castOn('dario')) ggEnvFace(c, env); ggPaint(c, 'dario', p, tc, 'arms', ggDarSides(p)); }
function ggEnvCast(t) { const tc = twos(t), env = ggEnv(tc), pD = ggDarO(tc), pN = ggDanO(tc);
  return { far: c => { ggGagFar(c, t, false); ggDarFar(c, t, pD, ggDarR); },
    near: c => { ggBrake(c); ggGagNear(c, t, false); if (!env.by) ggEnvFace(c, env); ggDanDraw(c, t, pN, ggDanR, env); ggDarNear(c, t, pD, ggDarR, env); } }; }

// ---------- top-down desk (cheque_g, newspaper, math_tenth, two_papers): Dario's side is the top edge, Daniela's the bottom ----------
// an arm seen from above: the hand at (hx, hy), the sleeve running off toward angle ang (to the elbow, off frame); shape flat|grip|fist|point
function ggTopArm(c, k, hx, hy, ang, shape, seed, side = 1) { const P = CAST[k], ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36, wy = hy + uy * 36, L = 1300, w0 = 40, w1 = 54;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + ux * 14 + nx * w0, wy + uy * 14 + ny * w0); q.lineTo(wx + ux * 14 - nx * w0, wy + uy * 14 - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });   // the cuff
  const fing = (d, len, i) => { const bx = hx + fx * 22 + nx * d, by = hy + fy * 22 + ny * d; mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8, 7), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'grip') [-18, -6, 6, 18].forEach((d, i) => fing(d, [16, 20, 20, 14][i], i));
  if (shape === 'point') fing(6 * side, 50, 0);
  mshape(c, q => q.ellipse(hx, hy, 40, 34, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });                                   // the back of the hand
  mshape(c, q => q.ellipse(hx + nx * 32 * side + fx * 6, hy + ny * 32 * side + fy * 6, 15, 10, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 });   // the thumb
  if (shape === 'fist' || shape === 'point') mshape(c, q => { for (const d of [-16, 0, 16]) { const bx = hx + fx * 24 + nx * d, by = hy + fy * 24 + ny * d; q.moveTo(bx + ux * 8, by + uy * 8); q.lineTo(bx - ux * 4, by - uy * 4); } }, null, { seed: seed + 4, lw: 2 }); }
const ggQ = { env: [760, 330, 470, 270], c0: [760, 452], c1: [1080, 620], w: 420, h: 180, pull: V0('cheque_g') + 0.02, dur: 0.38, coin: ggMil + 0.5, let: ggMil + 0.57 };
// the envelope from above (lying flap-up, the flap open toward us): back, flap, what's inside, the front pocket with its thumb notch
function ggEnvTop(c, inside) { const [cx, cy, w, h] = ggQ.env, x0 = cx - w / 2, y0 = cy - h / 2;
  mshape(c, q => q.rect(x0, y0, w, h), ggMAN2, { seed: 2940, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => { q.moveTo(x0, y0 + h); q.lineTo(cx, y0 + h + 96); q.lineTo(x0 + w, y0 + h); q.closePath(); }, ggMAN2, { seed: 2941, dx: 2, dy: 1, lw: 3 });
  if (inside) inside(c);
  mshape(c, q => { q.moveTo(x0, y0); q.lineTo(x0 + w, y0); q.lineTo(x0 + w, y0 + h); q.lineTo(cx + 90, y0 + h); q.lineTo(cx, y0 + h - 60); q.lineTo(cx - 90, y0 + h); q.lineTo(x0, y0 + h); q.closePath(); }, ggMAN, { seed: 2942, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => { q.moveTo(x0 + 8, y0 + 8); q.lineTo(cx - 70, y0 + h - 84); q.moveTo(x0 + w - 8, y0 + 8); q.lineTo(cx + 70, y0 + h - 84); }, null, { seed: 2943, lw: 2, ink: '#B9A06A' }); }
const ggChequeAt = tc => { const k = E(clamp((tc - ggQ.pull) / ggQ.dur)); return [lerp(ggQ.c0[0], ggQ.c1[0], k), lerp(ggQ.c0[1], ggQ.c1[1], k)]; };
const ggChq = (c, tc, q) => cheque(c, q[0] - ggQ.w / 2, q[1] - ggQ.h / 2, ggQ.w, ggQ.h, '$300,000,000', { t: tc, at: ggMil + 0.03, seed: 2950, sign: -100 });
function ggChequeTop(c, t) { const tc = twos(t), q = ggChequeAt(tc);
  deskTop(c, PB.marigold, 2980); ggEnvTop(c, cc => ggChq(cc, tc, q));
  const lh = tc < ggQ.let ? [q[0] + 170, q[1] + 50] : ggPath(tc, [[0, [ggQ.c1[0] + 170, ggQ.c1[1] + 50]], [ggQ.let, [1190, -170], 0.35]]);
  const rh = ggPath(tc, [[0, [612, 282]], [ggQ.let + 0.05, [700, -170], 0.32]]);
  ggTopArm(c, 'dario', rh[0], rh[1], -1.2, 'flat', 2985, 1); ggTopArm(c, 'dario', lh[0], lh[1], -1.75, 'grip', 2988, -1);
  arrowTag(c, t, ggGoo, [470, 760], [565, 487], 'GOOGLE', { size: 44, seed: 2920 });
  ggSpark(c, tc, ggQ.coin, [[1296, 520, 26], [1330, 610, 16], [866, 716, 20]]); }
const ggMugTop = (c, x, y) => { mshape(c, q => q.rect(x + 36, y - 11, 30, 22), '#FFFFFF', { seed: 2971, dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(x, y, 44, 0, 7), '#FFFFFF', { seed: 2972, dx: 2, dy: 1, lw: 3 }); mshape(c, q => q.arc(x, y, 32, 0, 7), '#7A5236', { seed: 2973, dx: 1, dy: 1, lw: 2 }); };
// the desk from above as it stands after cheque_g: Dario's mug, the opened envelope, the cheque lying flat (+ the FT once she lays it down)
const ggFTD = [780, 850, 0.04], ggNYD = [330, 850, -0.03], ggPS = 0.8;   // where the two papers lie (top-down): the FT (laid in `newspaper`), the NYT (laid back down in `two_papers`)
function ggDesk(c, tc) { deskTop(c, PB.marigold, 2980); ggMugTop(c, 300, 250); ggEnvTop(c, null); ggChq(c, tc, ggQ.c1); }

// ---------- newspaper: her hand slides the NYT in; she lays the FT down beside it with her other hand; taps the story; lifts the NYT ----------
const ggN = { in: ggNYT + 0.01, off: ggNYT + 0.55, tag: ggNYT + 0.33, ft: ggNYT + 0.67, ftDown: ggNYT + 0.92, ftOff: ggNYT + 1.0, tap: ggAnth + 0.05, lift: ggAnth + 0.36 };
const ggNewsX = tc => tc < ggN.in ? -330 : slideTo(tc, ggN.in, 0.34, -330, 330);
const ggFTTop = tc => ggPath(tc, [[0, [ggFTD[0] + 60, 1300]], [ggN.ft, [ggFTD[0], ggFTD[1]], 0.25]]);   // the FT, flat in her hand, coming down onto the desk
function ggNewsTop(c, t) { const tc = twos(t), nx = ggNewsX(tc), lk = E(clamp((tc - ggN.lift) / 0.2));
  ggDesk(c, tc);
  if (tc >= ggN.ft) { const f = ggFTTop(tc); ggNews(c, f[0], f[1], ggFTD[2], ggPS, ggPS, ggFTC, 3100);
    if (tc < ggN.ftOff + 0.36) { const fh = tc < ggN.ftOff ? [f[0] + 40, f[1] + 150] : ggPath(tc, [[0, [ggFTD[0] + 40, ggFTD[1] + 150]], [ggN.ftOff, [ggFTD[0] + 160, 1300], 0.3]]); ggTopArm(c, 'daniela', fh[0], fh[1], 1.45, 'flat', 2994, -1); } }
  // the NYT: slides in under her flat hand, lies there; on the lift she grips its near edge and it rises toward her (bigger, off to the bottom left)
  const ny = [lerp(nx, 290, lk), lerp(700, 760, lk)], s = lerp(1, 1.08, lk);
  ggNews(c, ny[0], ny[1], -0.03 - 0.05 * (1 - clamp((tc - ggN.in) / 0.34)) + 0.06 * lk, s, s, ggNEWS, 2930);
  const sh = tc < ggN.off ? [nx - 200, 742] : ggPath(tc, [[0, [130, 742]], [ggN.off, [-260, 1190], 0.3]]);
  if (tc >= ggN.in && tc < ggN.off + 0.32) ggTopArm(c, 'daniela', sh[0], sh[1], 2.3, 'flat', 2990, 1);
  // her hand comes back, taps the story twice on "Anthropic", then grips the paper's near edge and lifts it
  if (tc >= ggN.tap - 0.34) { const th = tc < ggN.lift ? ggPath(tc, [[0, [-260, 1190]], [ggN.tap - 0.34, [205, 776], 0.28], [ggN.tap + 0.28, [150, 860], 0.12]]) : [150 - 40 * lk, 860 + 40 * lk],
      dp = [0, 0.17].reduce((q, o) => q + Math.max(0, Math.sin(clamp((tc - ggN.tap - o) / 0.12) * Math.PI)), 0) * 6;
    ggTopArm(c, 'daniela', th[0] + 0.67 * dp, th[1] - 0.75 * dp, 2.3, tc < ggN.tap + 0.3 ? 'point' : 'grip', 2992, 1); }
  arrowTag(c, t, ggN.tag, [70, 452], [200, 556], 'THE NEW YORK TIMES · REPORTED', { size: 28, seed: 2926 }); }

// ---------- pie_blue + ft_tag: Daniela at the wall screen, Dario behind his desk ----------
// pie_blue: she turns to the screen, the slice goes blue on "tenth", ~10% writes on, Dario's hands to his hips; on "the Financial Times"
// she brings a folded salmon newspaper (the FT) up from below the frame in her near hand; Dario nods. ft_tag (insert on the screen):
// she holds it up at full reach so its top corner slides in under the blue slice (her hand stays below the frame); two happy pumps on
// "finally"; the pie is circled on "number." (screen); she lowers the paper in the pause after it.
const ggP = { turn: V0('pie_blue') + 0.05, hips: ggTenth + 0.12, ft: ggFT, nod: ggFT + 0.12, down: ggNum1[2] + 0.08 };
const ggFTHand = tc => ggPath(tc, [[0, [905, 800]], [ggP.ft, [880, 624], 0.42], [V0('ft_tag') + 0.02, [900, 562], 0.26],
  [ggFin - 0.06, [900, 572], 0.06], [ggFin, [900, 548], 0.08], [ggFin + 0.16, [900, 568], 0.08], [ggFin + 0.26, [900, 548], 0.08], [ggFin + 0.4, [900, 562], 0.12],
  [ggP.down, [915, 820], 0.34]]);
function ggDanPie(tc) { const b = { x: ggDAN[0], y: ggDAN[1], H: ggDAN[2], look: 0.7, build: 'petite', ...turnAt(tc, ggP.turn, 1, -1, 0.7) };
  const k = act([[0, 'smirk', 'hips'], [ggP.turn, 'thinking', 'hips'], [ggTenth + 0.1, 'excited', 'hips'], [ggFin, 'grin', 'hips']], tc);
  if (tc < ggP.ft || tc > ggP.down + 0.4) return { ...b, ...k };
  reachPose('gg_dft', b, 'r', ggFTHand(tc), 'fist', 'hips'); return { ...b, ...k, pose: 'gg_dft', pose2: 'gg_dft', pb: 1 }; }
// the FT she holds up: a folded paper (portrait), her hand on its bottom edge just in from the right corner, her thumb over the edge
const ggFTUp = (c, h) => { ggNews(c, h[0] - 74, h[1] - 80, -0.03, 0.24, 0.44, ggFTC, 3100); ggThumb(c, 'daniela', h[0] - 20, h[1] - 12); };
// in ft_tag her whole body is below the frame, so the paper is drawn there as a prop coming up from below (not with her, not in her check mask)
function ggDanPieDraw(c, t, insert) { const tc = twos(t), p = perform({ look: 0.5, ...ggDanPie(tc) }, [], tc); ggPaint(c, 'daniela', p, tc);
  if ((insert || castOn('daniela')) && tc >= ggP.ft && tc <= ggP.down + 0.4) ggFTUp(c, handOf('daniela', p, 'r')); }
// Dario behind his desk watches the screen: hands to his hips as the slice goes blue, a nod on "the Financial Times"
const ggDarPie = tc => ({ x: ggDAR[0], y: ggDAR[1], H: ggDAR[2], f: -1, look: 0.55, ...act([[0, 'excited', 'hang'], [ggP.hips, 'grin', 'hips']], tc) }), ggDarPieR = [['nod', ggP.nod, { vox: false }]];
const ggPieCast = (t, insert) => ({ far: c => { ggGagFar(c, t, false); ggDarFar(c, t, ggDarPie(twos(t)), ggDarPieR); },
  near: c => { ggBrake(c); ggSlabs(c, twos(t)); ggDanPieDraw(c, t, insert); ggDarNear(c, t, ggDarPie(twos(t)), ggDarPieR, null); } });

// ---------- desk 1 seen from the front: the opened envelope and the cheque lying flat on it; the FT from `newspaper` on, the NYT from `two_papers` on ----------
const ggNYTdown = V0('two_papers') + 0.3;
function ggSlabs(c, tc) { const slab = (x0, x1, y0, h, col, sd) => mshape(c, q => q.rect(x0, y0, x1 - x0, h), col, { seed: sd, dx: 2, dy: 1, lw: 2.4 });
  slab(1226, 1350, 705, 11, ggMAN, 2975); mshape(c, q => { q.moveTo(1232, 707); q.lineTo(1288, 700); q.lineTo(1344, 707); }, null, { seed: 2976, lw: 2 });
  slab(1300, 1430, 708, 9, CHEQUE, 2977);
  if (tc >= ggN.ftDown) slab(1220, 1312, 709, 9, ggFTC, 2978);
  if (tc >= ggNYTdown) slab(1134, 1226, 709, 9, ggNEWS, 2979); }

// ---------- ledger_wait: Daniela holds the NYT open toward us; the first number lands; "Wait."; Dario counts the ten slices ----------
const ggW = { five: ggFive, ding: ggDing, wait: ggWait[1] + 0.04, ten: ggTen + 0.01, turn: ggTen + 0.06, add: ggAdd + 0.08 };
const ggNP = [990, 770], ggNW = 240, ggNS = ggNW / 500;   // the NYT she holds: centre, width (500 x 360 face scaled)
const ggNYTAt = tc => { const j = Math.max(0, Math.sin(clamp((tc - ggW.five) / 0.22) * Math.PI)) * -10 + Math.max(0, Math.sin(clamp((tc - ggW.ding - 0.06) / 0.3) * Math.PI)) * -8; return [ggNP[0], ggNP[1] + j]; };
function ggDanWait(tc) { const f = tc < ggW.turn ? 1 : -1, b = { x: ggDAN[0], y: ggDAN[1], H: ggDAN[2], f, build: 'petite', ...turnAt(tc, ggW.turn, 1, -1, 0.7) }, n = ggNYTAt(tc);
  const L = [n[0] - ggNW / 2 + 4, n[1] - 14], R = [n[0] + ggNW / 2 - 4, n[1] - 14];
  reachPose('gg_wn0', b, f > 0 ? 'l' : 'r', L, 'fist', 'hang'); reachPose('gg_wn', b, f > 0 ? 'r' : 'l', R, 'fist', 'gg_wn0');
  return { ...b, pose: 'gg_wn', pose2: 'gg_wn', pb: 1, look: tc < ggW.wait ? 0.6 : 0.75, expr: tc < ggW.five ? 'grin' : tc < ggW.wait ? 'excited' : tc < ggW.turn ? 'raised' : 'thinking' }; }
const ggDanWaitR = [['nod', ggW.ding + 0.06, { vox: false }]];
function ggDanWaitDraw(c, t) { const tc = twos(t), p = perform({ look: 0.5, ...ggDanWait(tc) }, ggDanWaitR, tc), n = ggNYTAt(tc);
  ggPaint(c, 'daniela', p, tc, 'all', ['l', 'r']); ggPaint(c, 'daniela', p, tc, 'arms', ['l', 'r']); if (!castOn('daniela')) return;
  ggNews(c, n[0], n[1], 0, ggNS, ggNS, ggNEWS, 2930); ggThumb(c, 'daniela', ...handOf('daniela', p, 'l')); ggThumb(c, 'daniela', ...handOf('daniela', p, 'r')); }
// Dario: brows up on "five", a short cheer on the first number, frozen with a finger up on "Wait.", points at the pie for the count, chin on "add up"
const ggDPT = [1122, 622];
// "Wait.": his finger goes up beside his FAR shoulder (screen right; 'pointup' would raise his near hand over her head), then his near hand points at the pie
function ggDarWait(tc) { const b = { x: ggDAR[0], y: ggDAR[1], H: ggDAR[2], f: -1, look: tc < ggW.wait ? 0.55 : 0.8 };
  const k = Math.floor((tc - ggTK(0)) / 0.16), bob = tc < ggW.add && k >= 0 && k < 10 ? -5 * Math.max(0, Math.sin(clamp((tc - ggTK(k)) / 0.16) * Math.PI)) : 0;
  reachPose('gg_dwu', b, 'l', [1336, 590], 'point', 'hang'); reachPose('gg_dpt', b, 'r', [ggDPT[0], ggDPT[1] + bob], 'point', 'hang');   // the point lands by the first tick
  return { ...b, ...act([[0, 'excited', 'hang'], [ggW.wait, 'raised', 'gg_dwu'], [ggW.ten - 0.15, 'thinking', 'gg_dpt'], [ggW.add, 'thinking', 'chin']], tc) }; }
const ggDarWaitR = [['raise', ggW.five + 0.04, { vox: false }], ['cheer', ggW.ding + 0.04, { D: 0.5, vox: false }]];
const ggWaitCast = t => ({ far: c => { ggGagFar(c, t, false); ggDarFar(c, t, ggDarWait(twos(t)), ggDarWaitR); },
  near: c => { ggBrake(c); ggSlabs(c, twos(t)); ggDanWaitDraw(c, t); ggDarNear(c, t, ggDarWait(twos(t)), ggDarWaitR, null); } });
// the figure slaps onto the NYT's blank headline band on "five" (the newspaper insert did the same on the desk)
function ggWaitDraw(c, t) { ggOff(c, t, ggWaitCast(t)); const n = ggNYTAt(twos(t)); approxCue(c, t, ggFive, '$5 BILLION', n[0], n[1] + ggBAND * ggNS + 6, { size: 26, seed: 2927 }); }

// ---------- math_tenth: the host's marker math on the desk beside the cheque ($300M a tenth) ----------
const ggM = { l1: ggThree + 0.03, ul: ggNot[1] - 0.45, five: ggFive2, q: ggThe };
function ggMathTop(c, t) { const tc = twos(t); ggDesk(c, tc); ggNews(c, ggFTD[0], ggFTD[1], ggFTD[2], ggPS, ggPS, ggFTC, 3100);
  cue(c, t, ggM.l1, '$300M × 10 = $3B', 1512, 472, { style: 'write', swipe: false, col: PB.ink, size: 36, rot: -0.02, seed: 3120 });
  underlineOn(c, t, ggM.ul, 1584, 1680, 492, { col: PB.teal, lw: 6, seed: 3121 });
  cue(c, t, ggM.five, '$5B', 1612, 600, { style: 'write', swipe: false, col: PB.coral, size: 36, rot: -0.02, seed: 3122 });
  cue(c, t, ggM.q, '?', 1716, 594, { style: 'pop', swipe: false, col: PB.coral, size: 40, rot: 0.06, seed: 3123 }); }

// ---------- two_papers: she lays the NYT down beside the FT; tags + figures; their fists bump between the papers on "Phew" ----------
const ggT = { in: V0('two_papers') + 0.02, off: ggNYTdown + 0.08, tFT: V0('two_papers') + 0.12, tNY: ggNYTdown + 0.08, fFT: ggNYTdown + 0.3, fNY: ggNYTdown + 0.48,
  fist: ggAgree[2] + 0.08, bump: ggPhew[1] + 0.1, out: ggPhew[2] + 0.12 };
const ggNYTIn = tc => ggPath(tc, [[0, [ggNYD[0] - 260, 1290]], [ggT.in, [ggNYD[0], ggNYD[1]], ggNYTdown - ggT.in]]);
const ggBMP = [1150, 810], ggAD = -0.3, ggAN = 2.2;   // where the knuckles meet; his sleeve runs off to the right edge (below the cheque), hers off the bottom edge (right of the FT)
function ggPapersTop(c, t) { const tc = twos(t), ny = ggNYTIn(tc); ggDesk(c, tc);
  ggNews(c, ggFTD[0], ggFTD[1], ggFTD[2], ggPS, ggPS, ggFTC, 3100); ggNews(c, ny[0], ny[1], ggNYD[2] - 0.08 * (1 - clamp((tc - ggT.in) / (ggNYTdown - ggT.in))), ggPS, ggPS, ggNEWS, 2930);
  if (tc < ggT.off + 0.34) { const h = tc < ggT.off ? [ny[0] - 120, ny[1] + 120] : ggPath(tc, [[0, [ggNYD[0] - 120, ggNYD[1] + 120]], [ggT.off, [ggNYD[0] - 380, 1290], 0.3]]); ggTopArm(c, 'daniela', h[0], h[1], 2.2, 'flat', 2990, 1); }
  arrowTag(c, t, ggT.tFT, [600, 640], [612, 716], 'FINANCIAL TIMES', { size: 26, seed: 3130 });
  arrowTag(c, t, ggT.tNY, [150, 640], [160, 716], 'NEW YORK TIMES', { size: 26, seed: 3132 });
  approxCue(c, t, ggT.fFT, '10%', ggFTD[0], ggFTD[1] + ggBAND * ggPS + 8, { style: 'pop', size: 44, seed: 3134 });
  approxCue(c, t, ggT.fNY, '$5B', ggNYD[0], ggNYD[1] + ggBAND * ggPS + 8, { style: 'pop', size: 44, seed: 3136 });
  // the fist bump on "Phew": Dario reaches in from the right edge (under the cheque), she from the bottom; knuckles meet at ggBMP; rays under the fists
  c.save(); c.translate(ggBMP[0], ggBMP[1] + 8); c.scale(1.25, 1.25); tapBurst(c, tc, ggT.bump, 0, 0); c.restore();   // rays stay under the cheque's edge
  if (tc >= ggT.fist && tc < ggT.out + 0.36) { const along = (a, d) => [ggBMP[0] + Math.cos(a) * d, ggBMP[1] + Math.sin(a) * d];
    const dF = ggPath(tc, [[0, along(ggAD, 520)], [ggT.fist, along(ggAD, 38), 0.45], [ggT.bump + 0.02, along(ggAD, 52), 0.12], [ggT.out, along(ggAD, 520), 0.35]]),
      nF = ggPath(tc, [[0, along(ggAN, 420)], [ggT.fist, along(ggAN, 38), 0.45], [ggT.bump + 0.02, along(ggAN, 52), 0.12], [ggT.out, along(ggAN, 420), 0.35]]);
    ggTopArm(c, 'dario', dF[0], dF[1], ggAD, 'fist', 2993, 1); ggTopArm(c, 'daniela', nF[0], nF[1], ggAN, 'fist', 2997, -1); } }

// ---------- the background gag: c2 (coral tee, bun) carries her lavender mug with Part 1's paper plane still stuck in it ----------
// envelope / ledger_wait: she holds it by the handle and glares at c4. ledger_first: while the host shrugs she plucks the plane out, cocks it
// by her side and flicks it across her chest onto c4's cap (after "estimate"); it drops onto desk 2; he flinches, "hmph"; she giggles in the last gap.
const ggL = V0('ledger_first'), ggG = { look: ggL + 0.06, grab: ggL + 0.1, up: ggL + 0.42, t: ggEst[2] - 0.27, hit: ggEst[2] + 0.03, laugh: ggNum2[2] - 0.06, cap: [ggC4[0] + 12, 452], gB: -8 };
ggG.hold = ggG.grab + 0.18;
const ggC2B = { x: ggC2[0], y: ggC2[1], H: ggC2[2], f: -1, build: 'petite' }, ggC2H = (pose, s) => handOf('c2', { ...ggC2B, pose }, s);
const ggMugHand = [ggC2[0] + 26, 700], ggMugAt = h => [h[0] - 17, h[1] + 24], ggInMug = m => [m[0] - 9, m[1] - 61];   // her left hand on the handle; the mug's base; the plane in it
const ggPlk = ggInMug(ggMugAt(ggMugHand)), ggPluck = [ggPlk[0] - 20 * Math.cos(1.3), ggPlk[1] - 20 * Math.sin(1.3)], ggAIM = Math.PI + 0.7;
const ggC2Hand = tc => ggPath(tc, [[0, ggC2H('hips', 'r')], [ggG.grab, ggPluck, 0.18], [ggG.up, [ggC2[0] + 82, 668], 0.25], [ggG.t - 0.09, [ggC2[0] - 58, 652], 0.09], [ggG.t + 0.22, ggC2H('hips', 'r'), 0.35]]);   // plucks it, cocks it back by her right side (below her chin), flicks it across her chest at c4
function ggC2O(tc, lf) { const b = { ...ggC2B, look: 0.6 };
  if (!lf) { reachPose('gg_c2e', b, 'l', ggMugHand, 'fist', 'hips'); return { ...b, pose: 'gg_c2e', pose2: 'gg_c2e', pb: 1, expr: 'deadpan' }; }   // a steady glare at c4 over the plane in her mug
  reachPose('gg_c2r', b, 'r', ggC2Hand(tc), tc < ggG.up ? 'open' : 'fist', 'hips'); reachPose('gg_c2', b, 'l', ggMugHand, 'fist', 'gg_c2r');
  return { ...b, pose: 'gg_c2', pose2: 'gg_c2', pb: 1, expr: tc < ggG.look ? 'deadpan' : tc < ggG.t ? 'smirk' : 'grin', look: tc < ggG.look ? 0.6 : tc < ggG.up ? 0.2 : 0.7 }; }
// c4 types with his face turned to his laptop (on his left), so his cap's brim points away from c2 until the plane lands
function ggC4O(tc, lf) { const b = { x: ggC4[0], y: ggC4[1], H: ggC4[2], f: 1, look: -0.35 };
  return !lf || tc < ggG.hit ? { ...b, ...busy('type', tc, 8, ggC4[2]), look: -0.35 } : { ...b, pose: 'type', pose2: 'type', pb: 1, expr: 'cringe' }; }
// Kai v2.3: the gap after "estimate," is 0.5 s, so his hmph starts 0.15 s after the bonk (it used to wait 0.3 s and would run onto "but")
const ggC2R = [['laugh', ggG.laugh, { voice: 'f' }]], ggC4R = [['flinch', ggG.hit, { vox: false }], ['hmph', ggG.hit + 0.15, { voice: 'm' }]];
// the plane: in her mug (nose down), in her right hand (turning to aim), lobbed onto c4's cap, then dropping onto desk 2
function ggPlane(tc, lf) { if (!lf || tc < ggG.hold) return { x: ggPlk[0], y: ggPlk[1], rot: 1.3, by: 'mug' };
  if (tc < ggG.t) { const h = ggC2Hand(tc), rot = lerp(1.3, ggAIM, E(clamp((tc - ggG.hold) / 0.3))); return { x: h[0] + 20 * Math.cos(rot), y: h[1] + 20 * Math.sin(rot), rot, by: 'c2' }; }
  const h = ggC2Hand(ggG.t), q = thrown(tc, ggG.t, ggG.hit - ggG.t, [h[0] + 20 * Math.cos(ggAIM), h[1] + 20 * Math.sin(ggAIM)], ggG.cap, 704, { arc: 40 }); return { x: q.x, y: q.y, rot: q.rot, by: null }; }
// c2 in passes: body, then the mug (and the plane stuck in it) in her left hand, then her arms over it, then the plane in her right hand
function ggC2Draw(c, t, lf) { const tc = twos(t), p = perform({ look: 0.5, ...ggC2O(tc, lf) }, lf ? ggC2R : [], tc), pl = ggPlane(tc, lf);
  ggPaint(c, 'c2', p, tc, 'all', ['l', 'r']); if (!castOn('c2')) return;
  const m = ggMugAt(handOf('c2', p, 'l')); if (pl.by === 'mug') { const q = ggInMug(m); paperPlane(c, q[0], q[1], 1.3, 0.75); }
  PROPS.mug(c, m[0], m[1], { seed: 1980, col: PB.lavender }); ggPaint(c, 'c2', p, tc, 'arms', ['l', 'r']);
  if (pl.by === 'c2') paperPlane(c, pl.x, pl.y, pl.rot, 0.75); }
function ggGagFar(c, t, lf) { whoR(c, 'c4', ggC4O(twos(t), lf), t, lf ? ggC4R : []); ggC2Draw(c, t, lf); }
function ggGagNear(c, t, lf) { const pl = ggPlane(twos(t), lf); if (pl.by === null) paperPlane(c, pl.x, pl.y, pl.rot, 0.75); }   // the plane in flight / on desk 2
const ggLedCast = t => ({ far: c => { ggGagFar(c, t, true); ggDarFar(c, t, { x: ggDAR[0], y: ggDAR[1], H: ggDAR[2], f: -1, look: 0.5, pose: 'hang', expr: 'grin' }, []); },
  near: c => { ggBrake(c); ggSlabs(c, twos(t)); ggGagNear(c, t, true); whoR(c, 'daniela', { x: ggDAN[0], y: ggDAN[1], H: ggDAN[2], f: 1, look: 0.6, pose: 'hips', expr: 'grin' }, t, []); } });

// ---------- the host over the wide (B pop-up LEFT): double-take at the counter, deadpan shrug on "estimate", cheer on "but it's a number" ----------
const ggTake = 0.3;   // s into ledger_first: glance up (pop-in), look at us, snap back up at the counter, shocked, arm at it
Object.assign(HOSTS, { ledger_first: { kind: 'B', x: 150, H: 900, f: 1, tIn: 0.05, tOut: V1('ledger_first') - ggL - 0.5, aimScreen: () => [1700, 150],
  keys: [[0, 'smirk', 'hang'], [ggTake, 'shocked', 'AIM'], [ggEst[1] - ggL, 'deadpan', 'shrug'], [ggBut - ggL, 'excited', 'cheer']],
  lookAt: tc => { const d = tc - ggL; return d < 0.12 ? 0.95 : d < ggTake ? 0 : d < ggEst[1] - ggL ? 0.95 : d < ggBut - ggL ? 0 : 0.95; },
  keep: [[542, 640, 660, 910, 'the RELEASE button'], [727, 620, 1030, 950, 'the brake lever'], [546, 191, 1014, 489, 'the screen']] } });
// the counter: a sparkle as the first real number lands (FIRST NUMBER, ledger_wait, pause after "billion."); circled on "number!" and kept to the end of Part 2
LEDGER_FX.push((c, t) => { ggSpark(c, t, ggDing, [[1530, 104, 22], [1878, 118, 16], [1712, 204, 16]]); circleOn(c, t, ggNum2[1], 1700, 144, 192, 40, { seed: 2990, lw: 7 }); });

Object.assign(B_FOCUS, { pie_blue: [546, 191, 1014, 489, 'the screen'] });
Object.assign(VIEWS, {
  // medium (z 1.85, hand-held): the room from the pie to its right wall, all four people cut at the hips (no paper margin), ANTHROPIC
  // on the wall well below the counter; FEBRUARY 2023 on the bare wall above the shelf
  envelope: { mv: MOVE.hand([1.85, 1318, 444], { hand: 1.5 }), draw: (c, t) => { ggOff(c, t, ggEnvCast(t)); swipeLabel(c, t, ggFeb, 1170, 222, 'FEBRUARY 2023', { size: 30, seed: 2910 }); }, ppl: ggPPL,
    touch: [['daniela', 'dario']] },   // the hand-over: her hand and the envelope pass over the desk in front of his waist (43.3-43.8 s only; checked without it)
  cheque_g: { mv: { a: [1.45, 1040, 545], b: [1.52, 1050, 555] }, draw: ggChequeTop },
  // medium-close push on the screen with Daniela (bust) and Dario behind his desk; the right edge stays in the gap between Dario and c4
  // (c4 and c2 out of frame) and the counter sits over bare wall above the shelf
  pie_blue: { mv: { a: [2.1, 894, 456], b: [2.2, 914, 454] }, draw: (c, t) => ggOff(c, t, ggPieCast(t)), ppl: ggPPL2 },
  // insert on the screen (x1.5 pie_blue's size): its bottom edge stops above Daniela's head (frameCuts top 490), its right edge before Dario
  // (box from 1114); FINANCIAL TIMES on the bare wall under the clock, its arrow along the screen's foot to the paper
  ft_tag: { mv: { a: [3.3, 818, 312], b: [3.36, 822, 309] }, draw: (c, t) => { ggOff(c, t, ggPieCast(t, true)); arrowTag(c, t, V0('ft_tag') + 0.1, [1036, 398], [866, 434], 'FINANCIAL', { size: 10, seed: 3110 }); swipeLabel(c, t, V0('ft_tag') + 0.26, 1036, 423, 'TIMES', { size: 10, col: PB.marigold, alpha: 0.8, rot: -0.03, seed: 3112 }); }, ppl: ggPPL2 },
  newspaper: { mv: { a: [1.25, 768, 540], b: [1.3, 756, 556] }, draw: ggNewsTop },
  // medium on the screen side of the room: the pie, Daniela with the NYT, Dario behind desk 1, the lever and the button; c4 (box from 1409)
  // and c2 out of frame; the counter over the bare wall above the shelf (left of the hanging plant)
  ledger_wait: { mv: MOVE.shake([1.78, 864, 498], { hits: [[ggFive, 8]] }), draw: ggWaitDraw, ppl: ggPPL },
  math_tenth: { mv: { a: [1.9, 1236, 600], b: [1.95, 1290, 606] }, draw: ggMathTop },
  two_papers: { mv: MOVE.shake([1.45, 742, 558], { hits: [[ggT.bump, 6]] }), draw: ggPapersTop },
  ledger_first: { mv: LEVEL.low([1.0, 960, 540]), draw: (c, t) => ggOff(c, t, ggLedCast(t)), host: true, ppl: ggPPL } });

BEDS.push(['office-ambience', V0('envelope'), V1('ledger_first')]);
EVENT_BLOCKS.push((add, ev, S) => { const gB = ggG.gB;
  // envelope: the shake, the tag, onto the desk, the push, his eyebrows, the grab, the lift, the flap, the cheque out, her gasp (gap)
  add(ggE.wig, PROP_SND.paper, -24); add(ggFeb, S.badge, -14); add(ggE.put, 'quick-swoosh-accent', -26); add(ggE.slap, PROP_SND.paper, -16); add(ggE.push, S.slide, -14);
  add(ggE.raise, 'sweep-small', -28); add(ggE.grab, PROP_SND.grab, -24); add(ggE.lift, PROP_SND.paper, -20); add(ggE.flap, 'paper-flick', -22); add(ggE.pull, S.slide, -18);
  ev.push(...reactEvents(ggDanR), ...voxEvents(ggDanR, 'f'), ...busyEvents('type', V0('envelope'), V1('envelope'), 8, { gain: -30 }));
  // cheque_g: pulled out, GOOGLE, laid down, the sum, sparkle + coin, hands away
  add(ggQ.pull, S.slide, -14); add(ggGoo, S.write, -20); add(ggGoo + 0.12, S.badge, -14); add(ggQ.pull + ggQ.dur, PROP_SND.paper, -20); add(ggMil + 0.03, S.write, -10);
  add(ggQ.coin, 'gold-coin-prize', -16); add(ggQ.let, 'sweep-small', -26);
  // pie_blue: she turns to the screen, the slice goes blue, ~10% (Dario's hands to his hips), the FT comes up in her hand, his nod
  add(ggP.turn, 'quick-swoosh-accent', -24); add(ggTenth, S.pop, -14); add(ggTenth + 0.25, S.write, -14); add(ggP.hips, 'sweep-small', -30);
  add(ggP.ft, PROP_SND.papers, -16); add(ggP.ft + 0.02, 'quick-swoosh-accent', -28); add(ggP.nod, 'sweep-small', -30);
  // ft_tag: the paper slides up under the slice, FINANCIAL TIMES, its two pumps on "finally", the circle, lowered in the pause
  add(V0('ft_tag') + 0.02, S.slide, -18); add(V0('ft_tag') + 0.1, S.write, -20); add(V0('ft_tag') + 0.22, S.badge, -14); add(V0('ft_tag') + 0.28, PROP_SND.paper, -22);
  add(ggFin, 'quick-swoosh-accent', -24); add(ggFin + 0.02, PROP_SND.paper, -20); add(ggFin + 0.26, PROP_SND.paper, -24); add(ggNum1[1], S.write, -14); add(ggP.down, S.slide, -22);
  // newspaper: slides in, lands, the tag, her hand away, the FT laid down beside it, the two taps, the lift
  add(ggN.in, S.slide, -12); add(ggN.in + 0.34, PROP_SND.paper, -18); add(ggN.tag, S.write, -20); add(ggN.tag + 0.12, S.badge, -14); add(ggN.off, 'sweep-small', -28);
  add(ggN.ft, S.slide, -18); add(ggN.ftDown, PROP_SND.paper, -20); add(ggN.ftOff, 'sweep-small', -30);
  add(ggN.tap - 0.34, 'quick-swoosh-accent', -28); add(ggN.tap, 'paper-flick', -24); add(ggN.tap + 0.17, 'paper-flick', -26); add(ggN.lift, PROP_SND.papers, -18);
  // ledger_wait: ~$5 BILLION (the counter writes: p2.js), his brows, FIRST NUMBER (sparkle + coin) + his cheer + her bounce, "Wait." (finger up,
  // her brows), the count (she turns to the screen, he points, ten ticks), his chin
  ev.push(...cueEvents([{ t: ggFive }])); add(ggW.five + 0.1, 'sweep-small', -30);
  add(ggDing, 'gold-coin-prize', -14); ev.push(...reactEvents(ggDarWaitR)); add(ggW.ding + 0.08, PROP_SND.paper, -26);
  add(ggW.wait, 'quick-swoosh-accent', -24); add(ggW.wait + 0.05, 'sweep-small', -32);
  add(ggW.ten, 'sweep-small', -22); add(ggW.turn, 'quick-swoosh-accent', -28); add(ggTK(0), PROP_SND.pen, -22); add(ggW.add, 'sweep-small', -28);
  // math_tenth: the marker math, the underline, $5B, the ?
  ev.push(...cueEvents([{ t: ggM.l1, kind: 'write' }, { t: ggM.five, kind: 'write' }, { t: ggM.q, kind: 'pop' }])); add(ggM.ul, S.write, -18);
  // two_papers: the NYT laid down, the tags, the figures, the fists in, the bump on "Phew" (burst), the fists away
  add(ggT.in, S.slide, -16); add(ggNYTdown, PROP_SND.paper, -18); add(ggT.off, 'sweep-small', -30);
  add(ggT.tFT, S.write, -20); add(ggT.tFT + 0.12, S.badge, -14); add(ggT.tNY, S.write, -20); add(ggT.tNY + 0.12, S.badge, -14);
  ev.push(...cueEvents([{ t: ggT.fFT, kind: 'pop' }, { t: ggT.fNY, kind: 'pop' }]));
  add(ggT.fist, 'quick-swoosh-accent', -24); add(ggT.bump, PROP_SND.drop, -12); add(ggT.out, 'sweep-small', -26);
  // ledger_first: the host (no emotion sounds on him), the circle on the counter
  add(ggL + 0.05, 'whoosh-air', -12); add(ggL + ggTake, 'quick-swoosh-accent', -22); add(ggEst[1], 'sweep-small', -22); add(ggBut, 'sweep-small', -18); add(ggNum2[1], S.write, -12);
  add(V1('ledger_first') - 0.5, 'whoosh-air', -20);
  // the gag, ~8 dB under the story's sounds
  add(ggG.grab + 0.16, 'paper-flick', -20 + gB); add(ggG.up, 'sweep-small', -24 + gB); add(ggG.t, PROP_SND.throw, -14 + gB); add(ggG.hit, PROP_SND.bonk, -14 + gB); add(ggG.hit + 0.45, 'paper-flick', -24 + gB);
  ev.push(...reactEvents([['flinch', ggG.hit]]).map(e => [e[0], e[1], e[2] + gB]), ...voxEvents(ggC4R, 'm', -24 + gB), ...voxEvents(ggC2R, 'f', -24 + gB));
  // c4 types in the background of ledger_first (until the plane lands); he is out of frame in ledger_wait
  ev.push(...busyEvents('type', ggL, ggG.hit - 0.1, 8, { gain: -30 }));
});
