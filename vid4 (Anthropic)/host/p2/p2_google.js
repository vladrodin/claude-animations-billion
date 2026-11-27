// Part 2 block D: GOOGLE (slide:envelope .. ledger_first), script shot a2_google. Edit ONLY this file for these views; every top-level name
// starts with gg. February 2023, the day office (Part 1's office, view 'city', the wall screen; the brake lever stays pulled and the
// RELEASE button dark at BRK in every office view).
//   envelope   Daniela hugs a big envelope to her chest, gives it a happy shake, lays it on the desk and pushes it; it slides to Dario,
//              who lifts it, flips the flap and pulls the cheque half out; she gasps (gap after "arrives"). FEBRUARY 2023 on the wall above the shelf.
//   cheque_g   top-down on the desk: Dario's hands (navy sleeves, from his side = the top) pull the cheque out of the envelope and lay it
//              down; GOOGLE points at the envelope; $300,000,000 writes on "three hundred million", a sparkle + coin.
//   pie_blue   the wall screen's company pie (10 slices) with Daniela's bust: a tenth turns blue on "tenth", ~10% writes on, she lets out
//              a relieved sigh (gap after "company"), turns back to Dario with a fist pump on "finally", the pie is circled on "number".
//   newspaper  top-down: Daniela's hand slides a newspaper in (scribbled masthead, no letters), THE NEW YORK TIMES · REPORTED points at
//              it, she taps the story, ~$5 BILLION slaps on its headline on "five" as the counter writes $5,000,000,000 (shared LED),
//              a sparkle + coin on the counter in the gap, then Dario's and Daniela's fists bump on "Phew".
//   ledger_first  the wide: the host pops up LEFT, double-takes at the counter, deadpan shrug on "estimate", cheer on "but it's a number";
//              the new value is circled on "number" (LEDGER_FX, kept to the end of Part 2).
// Background gag (ledger_first, {aim: relief}; owner 27 Nov rules): c2 (coral tee, bun) still has Part 1's paper plane stuck in her lavender
// mug (seen in `envelope`: she holds the mug, other hand on her hip, glaring at c4); while the host shrugs she plucks it out, cocks it
// by her side and flicks it back across her chest: it
// bonks c4's cap in the gap after "estimate" and drops on his desk; he flinches and goes "hmph", she giggles in the last gap. Sounds -8 dB.

// ---------- the voice: every time below comes from these words ----------
const ggA = 'a2_google';
const ggFeb = wd('February', V0('envelope'))[1], ggHelp = wd('help', ggFeb)[1], ggArr = wd('arrives', ggHelp);
// GOOGLE writes on as the insert opens (Kai natural, 27 Nov: "Google" now ends 0.07 s before the cut to cheque_g, so the tag waits for the view)
const ggGoo = Math.max(wd('Google', V0('cheque_g') - 0.8)[1], V0('cheque_g') + 0.1), ggMil = T(ggA, 'three hundred million');
const ggTenth = wd('tenth', T(ggA, 'about a tenth'))[1], ggCo = wd('company', ggTenth), ggFin = wd('finally', ggCo[2])[1], ggNum1 = wd('number', ggFin);
const ggNYT = T(ggA, 'The New York Times'), ggAnth = wd('Anthropic', ggNYT)[1], ggFive = wd('five', T5B)[1], ggBil = wd('billion', T5B), ggPhew = wd('Phew', ggBil[2]);
const ggDing = ggBil[2] + 0.4;   // main chat 27 Nov (Kai): the sparkle + ding sit in the pause after "billion." (1.15 s), its designed hit needs the quiet
const ggEst = wd('estimate', T(ggA, "only a newspaper's estimate")), ggBut = T(ggA, "but it's a number"), ggNum2 = wd('number', ggBut);

// ---------- marks (front views of the office; CONTINUITY.md row D) ----------
// Daniela in front of desk 1's left end; Dario behind desk 1 at its laptop; c4 at desk 2's laptop; c2 at desk 2's right end, holding
// her lavender mug, inside the room's right wall (x 1840). Spaced from their measured drawings (Dario's curls, c4's cap brim, c2's bun)
// so no two touch, with a 49 px gap between Dario and c4 where pie_blue's frame ends (x 1351: c4 and c2 out of frame).
const ggDAN = [985, 912, 410], ggDAR = [1220, 880, 440], ggC4 = [1512, 880, 430], ggC2 = [1726, 880, 400];
const ggPPL = () => [P2(...ggDAN, 'daniela'), P2(...ggDAR, 'dario'), P2(...ggC4, 'c4'), P2(...ggC2, 'c2')], ggPPL2 = () => [P2(...ggDAN, 'daniela'), P2(...ggDAR, 'dario')];
const ggMAN = '#E9D2A0', ggMAN2 = '#D9BD84', ggBLUE = '#4F86C6', ggNEWS = '#F4F1E8';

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

// ---------- the wall screen: the company as a pie of ten slices; a tenth turns blue on "tenth", ~10% writes on, circled on "number" ----------
const ggPIE = [900, 340, 85], ggSL = 7;   // on the screen's right (whole in the envelope frame too); the tenth that turns blue is its left slice
function ggScreen(t) { return (c, x, y, w, h) => { const [px, py, r] = ggPIE, tc = twos(t), sw = clamp((tc - ggTenth) / 0.28), out = 10 * E(clamp((tc - ggTenth - 0.22) / 0.2));
  pie(c, px, py, r, 10, { hl: i => i === ggSL && sw >= 1, hlCol: ggBLUE, out, seed: 2960 });
  if (sw > 0 && sw < 1) { const a0 = -Math.PI / 2 + ggSL * Math.PI / 5, a1 = a0 + Math.PI / 5 * E(sw); mshape(c, q => { q.moveTo(px, py); q.arc(px, py, r, a0, a1); q.closePath(); }, ggBLUE, { seed: 2961, dx: 2, dy: 1, lw: 3 }); }
  approxWrite(c, tc, ggTenth + 0.25, '10%', 712, 330, 44, PB.coral, { rate: 16, seed: 2962 }); /* main chat 27 Nov: drawn ~ */ drawOn(c, tc, ggTenth + 0.3, densify([[764, 318], [800, 330]], 6), { dur: 0.15, lw: 5 });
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

// ---------- top-down desk (cheque_g, newspaper): Dario's side is the top edge, Daniela's the bottom left ----------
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
// the newspaper from above: a scribbled masthead (no letters), rules, a blank headline band (the ~$5 BILLION cue lands there), a photo box, text lines
function ggNews(c, x, y, rot = 0) { const w = 500, h = 360, x0 = -w / 2, y0 = -h / 2; c.save(); c.translate(x, y); c.rotate(rot);
  mshape(c, q => q.rect(x0, y0, w, h), ggNEWS, { seed: 2930, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => { q.moveTo(x0 + 120, y0 + 40); for (let i = 1; i <= 26; i++) q.lineTo(x0 + 120 + i * 10, y0 + 40 + (i % 2 ? -13 : 11) + Math.sin(i * 1.7) * 3); }, null, { seed: 2931, lw: 4.5 });
  mshape(c, q => { q.moveTo(x0 + 20, y0 + 64); q.lineTo(x0 + w - 20, y0 + 64); q.moveTo(x0 + 20, y0 + 72); q.lineTo(x0 + w - 20, y0 + 72); }, null, { seed: 2932, lw: 2.4 });
  mshape(c, q => q.rect(x0 + w - 190, y0 + 182, 160, 150), '#D9D4C7', { seed: 2933, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(x0 + w - 190, y0 + 182); q.lineTo(x0 + w - 30, y0 + 332); q.moveTo(x0 + w - 30, y0 + 182); q.lineTo(x0 + w - 190, y0 + 332); }, null, { seed: 2934, lw: 1.8, ink: '#B9AE99' });
  mshape(c, q => { for (let i = 0; i < 8; i++) { const yy = y0 + 190 + i * 18; q.moveTo(x0 + 30, yy); q.lineTo(x0 + w - 214 - (i % 3) * 22, yy); } }, null, { seed: 2935, lw: 2, ink: '#B9AE99' });
  c.restore(); }
const ggMugTop = (c, x, y) => { mshape(c, q => q.rect(x + 36, y - 11, 30, 22), '#FFFFFF', { seed: 2971, dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(x, y, 44, 0, 7), '#FFFFFF', { seed: 2972, dx: 2, dy: 1, lw: 3 }); mshape(c, q => q.arc(x, y, 32, 0, 7), '#7A5236', { seed: 2973, dx: 1, dy: 1, lw: 2 }); };
const ggN = { in: ggNYT + 0.01, off: ggNYT + 0.55, tag: ggNYT + 0.33, tap: ggAnth + 0.05, tapOut: ggAnth + 0.55, fist: ggDing + 0.09, bump: ggPhew[1] + 0.1, out: ggPhew[2] + 0.1 };
const ggNewsX = tc => tc < ggN.in ? -330 : slideTo(tc, ggN.in, 0.34, -330, 330);
function ggNewsTop(c, t) { const tc = twos(t), nx = ggNewsX(tc);
  deskTop(c, PB.marigold, 2980); ggMugTop(c, 300, 250); ggEnvTop(c, null); ggChq(c, tc, ggQ.c1);
  ggNews(c, nx, 700, -0.03 - 0.05 * (1 - clamp((tc - ggN.in) / 0.34)));
  // Daniela slides it in with her flat hand and lets go; her hand comes back and taps the story twice on "Anthropic"
  const sh = tc < ggN.off ? [nx - 200, 742] : ggPath(tc, [[0, [130, 742]], [ggN.off, [-260, 1190], 0.3]]);
  if (tc >= ggN.in && tc < ggN.off + 0.32) ggTopArm(c, 'daniela', sh[0], sh[1], 2.3, 'flat', 2990, 1);
  if (tc >= ggN.tap - 0.34 && tc < ggN.tapOut + 0.32) { const th = ggPath(tc, [[0, [-260, 1190]], [ggN.tap - 0.34, [205, 776], 0.28], [ggN.tapOut, [-260, 1190], 0.3]]), dp = [0, 0.17].reduce((s, o) => s + Math.max(0, Math.sin(clamp((tc - ggN.tap - o) / 0.12) * Math.PI)), 0) * 6;
    ggTopArm(c, 'daniela', th[0] + 0.67 * dp, th[1] - 0.75 * dp, 2.3, 'point', 2992, 1); }
  // the fist bump on "Phew": Dario's fist from his side (top), hers from the bottom
  c.save(); c.translate(714, 590); c.scale(1.7, 1.7); tapBurst(c, tc, ggN.bump, 0, 0); c.restore();   // the bump's rays, under the fists so they show round them
  if (tc >= ggN.fist && tc < ggN.out + 0.36) { const dF = ggPath(tc, [[0, [742, -180]], [ggN.fist, [712, 556], 0.45], [ggN.bump + 0.02, [712, 542], 0.12], [ggN.out, [742, -180], 0.35]]), nF = ggPath(tc, [[0, [688, 1200]], [ggN.fist, [716, 624], 0.45], [ggN.bump + 0.02, [716, 638], 0.12], [ggN.out, [688, 1200], 0.35]]);
    ggTopArm(c, 'dario', dF[0], dF[1], -1.62, 'fist', 2993, 1); ggTopArm(c, 'daniela', nF[0], nF[1], 1.52, 'fist', 2997, -1); }
  arrowTag(c, t, ggN.tag, [70, 452], [200, 556], 'THE NEW YORK TIMES · REPORTED', { size: 28, seed: 2926 });
  approxCue(c, t, ggFive, '$5 BILLION', 330, 652, { size: 56, seed: 2927 }); /* main chat 27 Nov: drawn ~ */ }

// ---------- pie_blue: Daniela's bust beside the wall screen ----------
const ggP = { turn: V0('pie_blue') + 0.05, sigh: ggCo[2] + 0.05, back: ggFin + 0.02, nod: ggNum1[2] + 0.05, hips: ggTenth + 0.12 };
POSE.gg_pump = { l: [-0.15, -0.05, 'fist'], r: POSE.hips.r };   // a fist pump out to her side (away from Dario, clear of her face)
function ggDanPie(tc) { const b = { x: ggDAN[0], y: ggDAN[1], H: ggDAN[2], look: 0.7 }, tr = tc < ggP.back ? turnAt(tc, ggP.turn, 1, -1, 0.7) : turnAt(tc, ggP.back, -1, 1, 0.6);
  return { ...b, ...tr, ...act([[0, 'smirk', 'hips'], [ggP.turn, 'thinking', 'hips'], [ggTenth + 0.1, 'excited', 'hips'], [ggP.back, 'grin', 'gg_pump'], [ggP.back + 0.55, 'grin', 'hips']], tc) }; }
// the relieved sigh in the gap after "company"; it settles before she turns back (Kai natural 27 Nov: a 0.84 s gap, and a slump still
// sinking under the turn dropped her bust below the frame edge)
const ggPieR = [['slump', ggP.sigh, { expr: 'proud', voice: 'f', D: Math.min(0.93, ggP.back - ggP.sigh - 0.04) }], ['nod', ggP.nod, { vox: false }]];
// Dario behind his desk watches the screen: hands to his hips as the slice goes blue, a nod on "finally" (the envelope and cheque lie on the desk)
const ggDarPie = tc => ({ x: ggDAR[0], y: ggDAR[1], H: ggDAR[2], f: -1, look: 0.55, ...act([[0, 'excited', 'hang'], [ggP.hips, 'grin', 'hips']], tc) }), ggDarPieR = [['nod', ggFin + 0.08, { vox: false }]];
const ggPieCast = t => ({ far: c => { ggGagFar(c, t, false); ggDarFar(c, t, ggDarPie(twos(t)), ggDarPieR); },
  near: c => { ggBrake(c); ggSlabs(c, false); whoR(c, 'daniela', ggDanPie(twos(t)), t, ggPieR); ggDarNear(c, t, ggDarPie(twos(t)), ggDarPieR, null); } });

// ---------- desk 1 after the reveal, seen from the front: the opened envelope and the cheque lying flat on it (+ the newspaper from `newspaper` on) ----------
function ggSlabs(c, news) { const slab = (x0, x1, y0, h, col, sd) => mshape(c, q => q.rect(x0, y0, x1 - x0, h), col, { seed: sd, dx: 2, dy: 1, lw: 2.4 });
  if (news) slab(1136, 1256, 708, 11, ggNEWS, 2979);
  slab(1226, 1350, 707, 11, ggMAN, 2975); mshape(c, q => { q.moveTo(1232, 709); q.lineTo(1288, 702); q.lineTo(1344, 709); }, null, { seed: 2976, lw: 2 });
  slab(1300, 1430, 710, 9, CHEQUE, 2977); }

// ---------- the background gag: c2 (coral tee, bun) carries her lavender mug with Part 1's paper plane still stuck in it ----------
// envelope: she holds it by the handle and glares at c4. ledger_first: while the host shrugs she plucks the plane out, cocks it by her
// cheek and lobs it up and over onto c4's cap (after "estimate"); it drops onto desk 2; he flinches, "hmph"; she giggles in the last gap.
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
const ggC2R = [['laugh', ggG.laugh, { voice: 'f' }]], ggC4R = [['flinch', ggG.hit, { vox: false }], ['hmph', ggG.hit + 0.3, { voice: 'm' }]];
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
  near: c => { ggBrake(c); ggSlabs(c, true); ggGagNear(c, t, true); whoR(c, 'daniela', { x: ggDAN[0], y: ggDAN[1], H: ggDAN[2], f: 1, look: 0.6, pose: 'hips', expr: 'grin' }, t, []); } });

// ---------- the host over the wide (B pop-up LEFT): double-take at the counter, deadpan shrug on "estimate", cheer on "but it's a number" ----------
const ggTake = 0.3;   // s into ledger_first: glance up (pop-in), look at us, snap back up at the counter, shocked, arm at it
Object.assign(HOSTS, { ledger_first: { kind: 'B', x: 150, H: 900, f: 1, tIn: 0.05, tOut: V1('ledger_first') - ggL - 0.5, aimScreen: () => [1700, 150],
  keys: [[0, 'smirk', 'hang'], [ggTake, 'shocked', 'AIM'], [ggEst[1] - ggL, 'deadpan', 'shrug'], [ggBut - ggL, 'excited', 'cheer']],
  lookAt: tc => { const d = tc - ggL; return d < 0.12 ? 0.95 : d < ggTake ? 0 : d < ggEst[1] - ggL ? 0.95 : d < ggBut - ggL ? 0 : 0.95; },
  keep: [[542, 640, 660, 910, 'the RELEASE button'], [727, 620, 1030, 950, 'the brake lever'], [546, 191, 1014, 489, 'the screen']] } });
// the counter: a sparkle as the first real number finishes (gap after "billion"); circled on "number" and kept to the end of Part 2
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
  newspaper: { mv: MOVE.shake([1.25, 768, 540], { hits: [[ggFive, 9], [ggN.bump, 7]] }), draw: ggNewsTop },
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
  // pie_blue: she turns to the screen, the slice goes blue, ~10% (Dario's hands to his hips), her sigh (gap), she turns back with a fist pump
  // (his nod), the circle, her nod
  add(ggP.turn, 'quick-swoosh-accent', -24); add(ggTenth, S.pop, -14); add(ggTenth + 0.25, S.write, -14); add(ggP.hips, 'sweep-small', -30); add(ggP.sigh + 0.02, 'sweep-small', -28); ev.push(...voxEvents(ggPieR, 'f'));
  add(ggP.back, 'quick-swoosh-accent', -24); add(ggNum1[1], S.write, -14); add(ggP.nod, 'sweep-small', -28);
  // newspaper: slides in, lands, the tag, her hand away, the two taps, ~$5 BILLION (the counter writes: p2.js), sparkle + coin, fist bump
  add(ggN.in, S.slide, -12); add(ggN.in + 0.34, PROP_SND.paper, -18); add(ggN.tag, S.write, -20); add(ggN.tag + 0.12, S.badge, -14); add(ggN.off, 'sweep-small', -28);
  add(ggN.tap - 0.34, 'quick-swoosh-accent', -28); add(ggN.tap, 'paper-flick', -24); add(ggN.tap + 0.17, 'paper-flick', -26); add(ggN.tapOut, 'sweep-small', -28);
  ev.push(...cueEvents([{ t: ggFive }])); add(ggDing, 'gold-coin-prize', -14);
  add(ggN.fist, 'quick-swoosh-accent', -24); add(ggN.bump, PROP_SND.drop, -12); add(ggN.out, 'sweep-small', -26);
  // ledger_first: the host (no emotion sounds on him), the circle on the counter
  add(ggL + 0.05, 'whoosh-air', -12); add(ggL + ggTake, 'quick-swoosh-accent', -22); add(ggEst[1], 'sweep-small', -22); add(ggBut, 'sweep-small', -18); add(ggNum2[1], S.write, -12);
  add(V1('ledger_first') - 0.5, 'whoosh-air', -20);
  // the gag, ~8 dB under the story's sounds
  add(ggG.grab + 0.16, 'paper-flick', -20 + gB); add(ggG.up, 'sweep-small', -24 + gB); add(ggG.t, PROP_SND.throw, -14 + gB); add(ggG.hit, PROP_SND.bonk, -14 + gB); add(ggG.hit + 0.45, 'paper-flick', -24 + gB);
  ev.push(...reactEvents([['flinch', ggG.hit]]).map(e => [e[0], e[1], e[2] + gB]), ...voxEvents(ggC4R, 'm', -24 + gB), ...voxEvents(ggC2R, 'f', -24 + gB));
  ev.push(...busyEvents('type', ggL, ggG.hit - 0.1, 8, { gain: -30 }));
});
