// Part 3 block A: LAUNCH (turn:launch_screen .. tag_collection), script shots a3_launch + a3_spark. Edit ONLY this file for these views;
// every top-level name starts with la. The day office (Parts 1-2's office, view 'city', the wall screen), MARCH 2023 -> MAY 2023.
// Cause -> effect, every beat on Kai's voice (T / wd / V0 / V1 only):
//   launch_screen  the page turn lands on the office; CLUE 3 · THE RENT writes on the top margin, MARCH 2023 on "March". Daniela grips the
//                  pulled brake lever with both hands, glances at c1 (thumbs up), nods, takes the strain (it creaks), drives it up and it
//                  bangs upright (THE BIG BEAT, in the gap after "2023,"): the RELEASE button lights green, the wall screen flips CLOSED
//                  TEST -> OPEN, CLAUDE writes on its title bar on "Claude"; c1 gasps and jumps, Dario's eyebrows go up, he nods.
//   launch_team    the wide: the host pops up LEFT, excited, two thumbs up; chats start popping on the screen; c4 looks up from his laptop
//                  and turns to it, Dario puts his hands on his hips, Daniela turns to the team; all five cheer in the gap after "public."
//   spark_cheque   top-down on desk 1, MAY 2023 on "Two months later": a suited hand slaps a fresh cheque down (SPARK CAPITAL points at
//                  it on "Spark"); on "leads" Dario's hands come in from his side and pull it to him.
//   spark_cu       close on the cheque: $45 writes on, then the zeros pop in one by one on "million"; a sparkle in the gap; on "And
//                  Anthropic still" his hands lift it off the desk.
//   dario_shrug    medium: Dario behind desk 1 reading the cheque; palms-up shrug on "won't say what", a "?"; "hmm" and a head scratch in
//                  the gap after "worth." The counter does not move.
//   tag_collection the wide: the host pops up RIGHT, fed up, beside the bottom margin where two blank $ ??? tags hang on pins; Dario turns
//                  the cheque over (nothing on the back) and drops it on his desk; on "I'm starting a collection" the host holds up a
//                  third tag and SLAPS it on its pin in the pause after "collection." (the second designed hit); the tags swing.
// Background gag (dario_shrug -> tag_collection, {aim: laugh}; owner 27 Nov rules): two months after the launch c4 dozes at desk 2 (Z's,
// one snore in the gap after "Third time."); the host's slap wakes him: he jolts, looks round and types like mad. Sounds ~8 dB under.

// ---------- the voice: every time below comes from these words ----------
const laV0 = V0('launch_screen'), laMarch = wd('March', laV0 - 0.3)[1], laY23 = wd('2023', laMarch), laClaude = wd('Claude', laY23[2] - 0.05);
const laFin = wd('finally', laClaude[2])[1], laPub = wd('public', laFin), laTwo = wd('Two', laPub[2])[1], laSparkW = wd('Spark', laTwo)[1];
const laLeads = wd('leads', laSparkW)[1], laFour = T('a3_spark', 'four hundred fifty million'), laMil = wd('million', laFour), laAnd = wd('And', laMil[2])[1];
const laWont = wd("won't", laAnd)[1], laWorth = wd('worth', laWont), laThird = T('a3_spark', 'Third time'), laTime = wd('time', laThird);
const laIm = wd("I'm", laTime[2])[1], laColl = wd('collection', laIm);
const laLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                          // a sound levelled by its measured loudness (p2_brake brLv)
const laGB = -8;                                                              // the background gag sits ~8 dB under the story's sounds

// ---------- helpers (p2_google's, copied with this block's prefix) ----------
// a point moving through keys [[t0, [x, y], dur], ...]: holds the first point, then eases to each next one over its dur (chained, no jumps)
function laPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
// a story person in passes: 'all' minus the arms in S, or 'arms' = only the arms in S (so a prop sits between the body and the hand)
const laArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function laPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const L = life(SEED[k], tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => laArmP(q, S)), armStart: 0, feats: [] }, pal, SEED[k]); return; }
  shadowE(c, p.x, p.y + 4, 70, 10, 0.1); drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !laArmP(q, S)) } : F, pal, SEED[k]); }
function laStar(c, x, y, r, sd) { mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, PB.marigold, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); }
function laSparkle(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.7) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) laStar(c, x, y, r * s, 3096 + i); }); }
// a page point -> where it is on the frame now, and back (the host lives on the frame, the page under the camera)
const laToPage = (id, t, sx, sy) => { const v = VIEWS[id], k = shotCam(v.mv, VW(id), t); return [(sx - W / 2 - k.ox) / k.z + k.fx, (sy - H / 2 - k.oy) / k.z + k.fy]; };

// ---------- the brake: Daniela pushes the pulled lever back upright, the RELEASE button lights (BRK, p3.js) ----------
const laL = { glance: laMarch + 0.02, thumb: laMarch + 0.14, nod: laMarch + 0.3, strain: laMarch + 0.42, give: laY23[2] - 0.26, clunk: laY23[2] + 0.06 };
laL.lit = laL.clunk + 0.12; laL.flip = laL.clunk + 0.16; laL.pump = laL.clunk + 0.02; laL.off = laClaude[1] + 0.14;   // the clunk lands in the gap after "2023,"
function laAng(t) { const P = BRK.pulled;
  if (t < laL.strain) return P;
  if (t < laL.give) return P + 0.045 * E((t - laL.strain) / 0.2) + 0.008 * Math.sin(t * 47);                    // stiff: it creaks and budges
  if (t < laL.clunk) { const u = (t - laL.give) / (laL.clunk - laL.give); return lerp(P + 0.045, 0.07, u * u); }   // it gives: faster and faster
  const d = t - laL.clunk; return 0.07 * Math.exp(-9 * d) * Math.cos(26 * d); }                                   // bangs past upright into its stop, settles
const laKnob = t => { const a = laAng(t); return [BRK.lever[0] + Math.sin(a) * BRK.L, BRK.lever[1] - Math.cos(a) * BRK.L]; };
const laLit = t => { if (t < laL.lit) return 0; const d = t - laL.lit; return d < 0.05 ? 0.6 : d < 0.1 ? 0.25 : 0.9 + 0.1 * Math.sin(t * 5); };   // flickers on, then a slow pulse
const laBrake = (c, t) => { const tc = twos(t); releasePedestal(c, ...BRK.button, laLit(tc)); lever(c, ...BRK.lever, laAng(tc), { L: BRK.L }); };

// ---------- the wall screen: CLOSED TEST -> OPEN, CLAUDE on its title bar, then chats popping in (users arriving) ----------
// bubble times: the launch (seen in launch_team), filler while the office is off screen (two months of chats), May (tag_collection)
const laBUB = [V0('launch_team') + 0.18, V0('launch_team') + 0.52, V0('launch_team') + 0.88, laPub[1] - 0.02, 5.2, 5.9, 6.6, 7.3, 8.0, 8.7, 9.4,
  laThird + 0.26, laTime[2] + 0.12, laIm + 0.42];
const laSEEN = [0, 1, 2, 3, 11, 12, 13];                                     // the bubbles that pop on screen (each gets its sound)
function laScreen(t) { return (c, x, y, w, h) => { const d = t - laL.flip, open = d >= 0.07;
  mshape(c, q => q.rect(x, y, w, 44), PB.lavender, { seed: 3101, dx: 2, dy: 1 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.arc(x + 22 + i * 24, y + 22, 6.5, 0, 7), '#FFFFFF', { seed: 3102 + i, dx: 0, dy: 0, lw: 2 });
  writeOn(c, t, laClaude[1], 'CLAUDE', x + 104, y + 33, 30, null, { rate: 16, align: 'left', seed: 3105 });
  // OPEN: pops in big in the middle, then shrinks into a badge at the title bar's right end
  const sh = E(clamp((d - 0.62) / 0.26)), cx = lerp(x + w / 2, x + w - 62, sh), cy = lerp(y + 170, y + 31, sh), sc = lerp(1, 0.3, sh);
  if (!open) { const sy = d < 0 ? 1 : 1 - d / 0.07; if (sy > 0.02) { c.save(); c.translate(x + w / 2, y + 160); c.scale(1, sy); c.translate(-(x + w / 2), -(y + 160));
      const lx = x + 68, ly = y + 166;                                                                         // a padlock, shut
      mshape(c, q => { q.moveTo(lx - 16, ly - 18); q.lineTo(lx - 16, ly - 34); q.arc(lx, ly - 34, 16, Math.PI, 0); q.lineTo(lx + 16, ly - 18); }, null, { seed: 3106, lw: 5 });
      mshape(c, q => q.rect(lx - 26, ly - 20, 52, 44), PB.coral, { seed: 3107, dx: 2, dy: 1 }); mtext(c, 'CLOSED TEST', x + w / 2 + 34, y + 178, 46, PB.coral, { seed: 3108 }); c.restore(); } }
  else { const q = pop(clamp((d - 0.07) / 0.2)) * sc; if (q > 0.01) { c.save(); c.translate(cx, cy); c.scale(q, q);
      mshape(c, p => rrect(p, -132, -62, 264, 112, 26), '#E3F7EA', { seed: 3110, dx: 3, dy: 2, lw: 4 }); mtext(c, 'OPEN', 0, 30, 92, '#41B36E', { seed: 3111, lw: 4 }); c.restore(); } }
  // the chats: the newest pops in at the bottom, the older ones scroll up (clipped to the area under the title bar)
  const n = laBUB.filter(b => b <= t).length; if (!n || !open) return; const RH = 40, y1 = y + h - 10, up = E(clamp((t - laBUB[n - 1]) / 0.15));
  c.save(); c.beginPath(); c.rect(x, y + 50, w, h - 50); c.clip();
  for (let i = n - 1; i >= Math.max(0, n - 6); i--) { const k = n - 1 - i, by = y1 - 32 - k * RH + (1 - up) * RH * (k ? 1 : 0), left = i % 2 === 0, bw = w * (left ? 0.56 : 0.44), bx = left ? x + 16 : x + w - 16 - bw;
    const s = k === 0 ? pop(clamp((t - laBUB[i]) / 0.22)) : 1; if (s <= 0.01) continue; c.save(); c.translate(bx + bw / 2, by + 15); c.scale(s, s);
    mshape(c, p => rrect(p, -bw / 2, -15, bw, 30, 14), left ? PB.mint : PT.sky, { seed: 3120 + (i % 7), dx: 2, dy: 1, lw: 2.4 });
    const P = []; for (let j = 0; j <= 10; j++) P.push([-bw / 2 + 16 + j * (bw - 40) / 10, Math.sin(j * 2.1 + i) * 2]); strokePart(c, P, 1, '#5B5763', 3); c.restore(); }
  c.restore(); }; }

// ---------- the launch (March 2023): the team ----------
// Daniela at the lever (near), c1 watching from the left (near), Dario behind desk 1, c4 at desk 2, c2 at the right wall (far)
const laTm = { c4: V0('launch_team') + 0.26, hips: V0('launch_team') + 0.6, dturn: laPub[1] - 0.3, cheer: laPub[2] + 0.03 };
const laC1M = [440, 915, SEV_H.c1], laDarM = [1220, 880, 440], laC4M = [1512, 880, 430], laC2M = [1726, 880, 400];
// Daniela grips the pulled knob with both hands, lunges with it as it swings up (the far hand slips off), pumps that fist at the clunk,
// lets go on "Claude" and turns to the screen; in launch_team she turns back to the team and cheers
const laDX = t => t < laL.give ? 700 : t < laL.off ? lerp(700, 815, E((t - laL.give) / (laL.clunk - laL.give))) : lerp(815, 770, E((t - laL.off) / 0.3));
function laDanO(t) { const tc = twos(t), b = { x: laDX(tc), y: 912, H: 410, f: 1, look: 0.6, build: 'petite' }, k = laKnob(tc);
  reachPose('laDanG1', b, 'r', [k[0] - 6, k[1] + 6], 'fist', 'hang'); reachPose('laDanG', b, 'l', [k[0] + 8, k[1] + 2], 'fist', 'laDanG1');
  POSE.laDanP = { l: [-0.1, -0.32, 'fist'], r: POSE.laDanG1.r };   // the far fist punched up beside her head
  const tr = tc < laL.off ? {} : tc < laTm.dturn ? turnAt(tc, laL.off, 1, -1, 0.5) : turnAt(tc, laTm.dturn, -1, 1, 0.6);
  return { ...b, ...tr, look: tc < laL.glance ? 0.6 : tc < laL.nod ? -0.75 : tr.look ?? 0.6,
    ...act([[0, 'grin', 'laDanG'], [laL.strain, 'cringe', 'laDanG'], [laL.give + 0.1, 'excited', 'laDanG1'], [laL.pump, 'excited', 'laDanP'], [laL.off, 'excited', 'hips'], [laTm.dturn, 'grin', 'hips']], tc) }; }
const laDanR = [['nod', laL.nod, { vox: false }], ['cheer', laTm.cheer + 0.06, { vox: false }]];
// c1: worried, a thumbs-up to her, fists clenched through the strain, a gasp and a jump at the clunk, then grins at the screen
const laC1O = t => ({ x: laC1M[0], y: laC1M[1], H: laC1M[2], f: 1, look: 0.6, ...act([[0, 'worried', 'cringe'], [laL.thumb, 'grin', 'thumbs'], [laL.strain, 'worried', 'cringe'], [laL.clunk + 0.4, 'excited', 'hang']], twos(t)) });
const laC1R = [['surprise', laL.clunk + 0.04, { pose: 'chest', vox: false }], ['cheer', laTm.cheer, { vox: false }]];
const laDarL = t => ({ x: laDarM[0], y: laDarM[1], H: laDarM[2], f: -1, look: 0.5, ...act([[0, 'worried', 'hang'], [laL.strain, 'cringe', 'cringe'], [laL.clunk + 0.05, 'excited', 'hang'], [laTm.hips, 'grin', 'hips']], twos(t)) });
const laDarLR = [['raise', laL.clunk + 0.05, { vox: false }], ['nod', laL.off, { vox: false }], ['cheer', laTm.cheer + 0.02, { vox: false }]];
function laC4L(t) { const tc = twos(t), b = { x: laC4M[0], y: laC4M[1], H: laC4M[2], f: 1, look: 0.6 };
  if (tc < laTm.c4) return { ...b, ...busy('type', tc, 41, laC4M[2]) }; return { ...b, ...turnAt(tc, laTm.c4, 1, -1, 0.5), pose: 'hang', expr: 'excited' }; }   // looks up at the screen
const laC4LR = [['cheer', laTm.cheer + 0.08, { vox: false }]];
const laC2L = t => ({ x: laC2M[0], y: laC2M[1], H: laC2M[2], f: -1, look: 0.6, ...act([[0, 'grin', 'hips'], [laTm.hips + 0.15, 'excited', 'hips']], twos(t)) });
const laC2LR = [['cheer', laTm.cheer + 0.04, { vox: false }]];
const laFarLaunch = (c, t) => { whoR(c, 'dario', laDarL(t), t, laDarLR); whoR(c, 'c4', laC4L(t), t, laC4LR); whoR(c, 'c2', laC2L(t), t, laC2LR); };
const laNearLaunch = (c, t) => { whoR(c, 'c1', laC1O(t), t, laC1R); whoR(c, 'daniela', laDanO(t), t, laDanR); };
const laPplScreen = t => [P2(...laC1M, 'c1'), P2(laDX(twos(t)), 912, 410, 'daniela'), P2(...laDarM, 'dario')];
const laPplTeam = t => [...laPplScreen(t), P2(...laC4M, 'c4'), P2(...laC2M, 'c2')];

// ---------- May 2023 (dario_shrug, tag_collection): Dario with the cheque, c4 asleep at desk 2 ----------
const laMy = { shrug: laWont + 0.02, q: laWorth[1] - 0.2, hmm: laWorth[2] + 0.06, flip: laThird + 0.3, down: laTime[2] + 0.2, type: laIm + 0.1 };
POSE.laChinH = { l: [0.09, -0.03, 'fist'], r: [0.2, 0.08, 'fist'] };           // "hmm": the far fist at his chin, the cheque hanging from the near hand
POSE.laLook = { l: [-0.03, 0.28, 'fist'], r: [0.15, -0.04, 'fist'] };         // holds the cheque up at his face to look at its back
const laDarB = { x: laDarM[0], y: laDarM[1], H: laDarM[2], f: -1, look: 0.5 };
function laDarMay(t) { const tc = twos(t);
  reachPose('laDarH1', laDarB, 'r', [1118, 615], 'fist', 'hang'); reachPose('laDarH', laDarB, 'l', [1262, 615], 'fist', 'laDarH1');   // both hands on the cheque, reading it
  reachPose('laDarDn', laDarB, 'r', [1200, 704], 'fist', 'hang');
  const o = { ...laDarB, look: tc < laMy.shrug ? 0.6 : tc < laMy.hmm ? 0 : 0.6 };
  if (tc >= laMy.type) return { ...o, ...busy('type', tc, 43, laDarM[2]), expr: 'deadpan' };
  return { ...o, ...act([[0, 'thinking', 'laDarH'], [laMy.shrug, 'confused', 'shrug'], [laMy.hmm, 'thinking', 'shrug'], [laMy.flip, 'thinking', 'laLook'], [laMy.flip + 0.45, 'deadpan', 'laLook'], [laMy.down, 'deadpan', 'laDarDn']], tc) }; }
const laDarMR = [['raise', laMy.shrug, { vox: false }], ['scratch', laMy.hmm, { pose: 'laChinH' }], ['raise', laMy.flip + 0.18, { vox: false }]];
// the cheque in his near hand: held flat to read (both hands), hanging from his fingers through the shrug and the scratch, turned over
// at his face (nothing on the back), then laid flat on desk 1's front edge
const laCHQ = { w: 150, h: 66 };
function laChqFace(c, cx, cy, sx = 1, rot = 0) { const { w, h } = laCHQ; c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(Math.max(0.04, Math.abs(sx)), 1);
  if (sx >= 0) cheque(c, -w / 2, -h / 2, w, h, '$450,000,000', { seed: 3140, sign: -100 }); else { mshape(c, q => q.rect(-w / 2, -h / 2, w, h), CHEQUE, { seed: 3141 }); mshape(c, q => { q.moveTo(-w / 2 + 14, h / 2 - 14); q.lineTo(w / 2 - 50, h / 2 - 14); }, null, { seed: 3142, lw: 1.6, ink: '#B9AE99' }); }
  c.restore(); }
function laDarMayDraw(c, t) { const tc = twos(t), p = perform({ look: 0.5, ...laDarMay(t) }, laDarMR, tc); if (!castOn('dario')) return;
  if (tc >= laMy.down + 0.3) { whoR(c, 'dario', laDarMay(t), t, laDarMR); return; }                         // on the desk (laSlab draws it)
  const h = handOf('dario', p, 'r'), hl = handOf('dario', p, 'l'), both = tc < laMy.shrug + 0.05;
  laPaint(c, 'dario', p, tc, 'all', ['l', 'r']);
  if (both) laChqFace(c, (h[0] + hl[0]) / 2, (h[1] + hl[1]) / 2, 1, 0);
  else if (tc >= laMy.flip) laChqFace(c, h[0], h[1] - 10 + E(clamp((tc - laMy.down) / 0.3)) * 40, Math.cos(Math.PI * clamp((tc - laMy.flip) / 0.22)), 0);   // stays face down as he lowers it
  else laChqFace(c, h[0], h[1] + laCHQ.h / 2 - 6, 1, 0.06 * Math.sin(tc * 3));
  laPaint(c, 'dario', p, tc, 'arms', ['l', 'r']); }
const laSlab = (c, t) => { if (twos(t) >= laMy.down + 0.3 && castOn('dario')) mshape(c, q => q.rect(1135, 706, 130, 9), CHEQUE, { seed: 3143, dx: 2, dy: 1, lw: 2.4 }); };
// c4 dozing (the gag): slumped over his keyboard, Z's drifting up-left (clear of the counter), woken by the host's slap
const laPin = laColl[2] + 0.05, laWake = laPin + 0.3;   // he jolts awake a beat after the slap lands
function laC4May(t) { const tc = twos(t), b = { x: laC4M[0], y: laC4M[1], H: laC4M[2], f: -1, look: 0.3 };
  if (tc < laWake) { const s = busy('sleep', tc, 44, laC4M[2]); return { ...b, ...s, hop: 0.06 * laC4M[2] + 0.008 * laC4M[2] * Math.sin(tc * 2.2) }; }
  if (tc < laWake + 0.9) return { ...b, pose: 'hang', expr: 'shocked' };
  return { ...b, ...busy('type', tc * 1.7, 44, laC4M[2]), expr: 'cringe', look: 0.6 }; }   // (after the cut)
const laC4MR = [['wake', laWake, {}]];
function laZzz(c, t) { if (t >= laWake || !castOn('c4')) return; for (let i = 0; i < 3; i++) { const u = ((t + i * 0.7) % 2.1) / 2.1, s = 38 * (0.6 + 0.6 * u) * (1 - E((u - 0.75) / 0.25));   // Z's rising up-left over
  if (s > 1) mtext(c, 'Z', 1478 - 90 * u + Math.sin(u * 9 + i) * 6, 486 - 70 * u, s, '#FFFFFF', { seed: 3150 + i, lw: s * 0.07 }); } }                // the shelf (the door's window is white); drawn in tag_collection only
const laFarMay = (c, t) => { laDarMayDraw(c, t); whoR(c, 'c4', laC4May(t), t, laC4MR); };
const laNearMay = (c, t) => laSlab(c, t);
const laPplMay = () => [P2(...laDarM, 'dario'), P2(...laC4M, 'c4')];

// ---------- the office views ----------
// the page header and the date stay written on the top margin while the launch is on screen (both views show that margin)
const laHead = (c, t) => { header(c, t, laV0 + 0.1, 'CLUE 3 · THE RENT', { size: 44, x: 168, y: 118, seed: 3001 }); swipeLabel(c, t, laMarch, 560, 114, 'MARCH 2023', { size: 44, seed: 3002 }); };
const laOffice = (c, t, may) => officeView(c, t, { far: cc => (may ? laFarMay : laFarLaunch)(cc, t), near: cc => { laBrake(cc, t); (may ? laNearMay : laNearLaunch)(cc, t); } }, { draw: laScreen(t), steam: false });   // no mug steam (Part 2's office)

// ---------- top-down desk (spark_cheque, spark_cu): Dario's side is the top edge, the investor's the bottom right ----------
// an arm seen from above (p2_google ggTopArm, with the colours passed in): the hand at (hx, hy), the sleeve running off toward ang
function laTopArm(c, P, hx, hy, ang, shape, seed, side = 1) { const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36, wy = hy + uy * 36, L = 1300, w0 = 40, w1 = 54;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  if (P.cuff) mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * 12 + nx * (w0 + 1), wy + uy * 12 + ny * (w0 + 1)); q.lineTo(wx + ux * 12 - nx * (w0 + 1), wy + uy * 12 - ny * (w0 + 1)); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.cuff, { seed: seed + 9, dx: 1, dy: 1, lw: 2.4 });
  else mshape(c, q => { q.moveTo(wx + ux * 14 + nx * w0, wy + uy * 14 + ny * w0); q.lineTo(wx + ux * 14 - nx * w0, wy + uy * 14 - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });
  const fing = (d, len, i) => { const bx = hx + fx * 22 + nx * d, by = hy + fy * 22 + ny * d; mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8, 7), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'grip') [-18, -6, 6, 18].forEach((d, i) => fing(d, [16, 20, 20, 14][i], i));
  mshape(c, q => q.ellipse(hx, hy, 40, 34, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });
  mshape(c, q => q.ellipse(hx + nx * 32 * side + fx * 6, hy + ny * 32 * side + fy * 6, 15, 10, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 }); }
const laINV = { top: '#6E7480', skin: '#E3B48E', cuff: '#FFFFFF' };          // Spark's hand: a generic grey suit sleeve, a white cuff (no face, no likeness)
const laMugTop = (c, x, y) => { mshape(c, q => q.rect(x + 36, y - 11, 30, 22), '#FFFFFF', { seed: 3171, dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(x, y, 44, 0, 7), '#FFFFFF', { seed: 3172, dx: 2, dy: 1, lw: 3 }); mshape(c, q => q.arc(x, y, 32, 0, 7), '#7A5236', { seed: 3173, dx: 1, dy: 1, lw: 2 }); };
// the cheque's beats: carried in by the suited hand and slapped down after "Two months later", Dario's hands pull it in on "leads",
// the amount fills in (spark_cu), his hands lift it away on "And Anthropic still"
const laQ = { w: 460, h: 200, land: [1010, 668], top: [1010, 470], in: laTwo + 0.24, slap: laTwo + 0.52, reach: laLeads - 0.1, grab: laLeads + 0.12, pull: laLeads + 0.2, lift: laAnd + 0.64 };
const laQHand = [laQ.w / 2 - 40, laQ.h / 2 - 30];                            // the suited hand on the cheque's lower right corner
function laChqAt(tc) { if (tc < laQ.slap) { const u = E(clamp((tc - laQ.in) / (laQ.slap - laQ.in))); return { x: lerp(1560, laQ.land[0], u), y: lerp(1080, laQ.land[1], u), s: lerp(1.14, 1, u * u), rot: 0.22 * (1 - u) }; }
  if (tc < laQ.pull) return { x: laQ.land[0], y: laQ.land[1], s: 1, rot: 0 };
  if (tc < laQ.lift) { const u = E(clamp((tc - laQ.pull) / 0.32)); return { x: laQ.land[0], y: lerp(laQ.land[1], laQ.top[1], u), s: 1, rot: -0.03 * Math.sin(u * Math.PI) }; }
  const u = E(clamp((tc - laQ.lift) / 0.4)); return { x: laQ.top[0], y: laQ.top[1] - 470 * u, s: 1 + 0.12 * u, rot: 0.05 * u }; }   // still leaving the top edge at the cut
// $45 writes on, then the seven zeros pop in one by one (each comma with the zero after it), left-aligned so nothing shifts
const laAMT = '$450,000,000', laAT = (() => { const a = laFour + 0.02, z0 = laFour + 0.44, z1 = laMil[2] - 0.12, o = [a, a + 0.1, a + 0.22]; let k = 0;
  for (let i = 3; i < laAMT.length; i++) { if (laAMT[i] === ',') { o.push(null); continue; } o.push(z0 + (z1 - z0) * k / 6); k++; }
  return o.map((v, i) => v ?? o[i + 1]); })();
function laAmount(c, t, cx, cy, size) { const n = laAT.filter(v => v <= t).length; if (!n) return; const w = textW(c, laAMT, size), x0 = cx - w / 2;
  for (let i = 0; i < n; i++) { if (laAMT[i] === ',') { mtext(c, ',', x0 + textW(c, laAMT.slice(0, i), size), cy, size, PB.teal, { seed: 3160 + i, align: 'left' }); continue; }
    const s = 1 + 0.6 * (1 - E(clamp((t - laAT[i]) / 0.12))), cw = textW(c, laAMT[i], size), xi = x0 + textW(c, laAMT.slice(0, i), size) + cw / 2;
    c.save(); c.translate(xi, cy - size * 0.35); c.scale(s, s); mtext(c, laAMT[i], 0, size * 0.35, size, PB.teal, { seed: 3160 + i }); c.restore(); } }
const laDING = laMil[2] + 0.1;                                                // the sparkle in the gap after "million."
function laDarTop(tc) { const q = laChqAt(tc), gl = [q.x + (-laQ.w / 2 + 80) * q.s, q.y + (-laQ.h / 2 + 16) * q.s], gr = [q.x + (laQ.w / 2 - 80) * q.s, q.y + (-laQ.h / 2 + 16) * q.s];
  return { l: tc < laQ.reach ? [760, 236] : tc < laQ.grab ? laPath(tc, [[0, [760, 236]], [laQ.reach, gl, 0.22]]) : gl,
    r: tc < laQ.reach ? [1262, 236] : tc < laQ.grab ? laPath(tc, [[0, [1262, 236]], [laQ.reach, gr, 0.22]]) : gr, grip: tc >= laQ.grab }; }
function laDeskTop(c, t, close) { const tc = twos(t), q = laChqAt(tc), dh = laDarTop(tc);
  deskTop(c, PB.marigold, 2980); laMugTop(c, 470, 610);
  mshape(c, p => { p.moveTo(470, 862); p.lineTo(610, 828); }, null, { seed: 3175, lw: 9 }); mshape(c, p => { p.moveTo(470, 862); p.lineTo(492, 857); }, null, { seed: 3176, lw: 9, ink: PB.coral });   // a pen
  // the suited hand: carries the cheque in, slaps it down, holds it there, lets Dario take it and stays resting on the desk
  const inv = tc < laQ.pull ? [q.x + laQHand[0] * q.s, q.y + laQHand[1] * q.s] : [laQ.land[0] + laQHand[0], laQ.land[1] + laQHand[1] + 14];
  if (tc >= laQ.in - 0.02) { c.save(); c.translate(q.x, q.y); c.rotate(q.rot); c.scale(q.s, q.s); cheque(c, -laQ.w / 2, -laQ.h / 2, laQ.w, laQ.h, null, { seed: 3180 });
    if (close) laAmount(c, t, 0, -laQ.h / 2 + laQ.h * 0.64, laQ.h * 0.26); c.restore(); }
  if (tc >= laQ.in - 0.02 && tc < laQ.lift) laTopArm(c, laINV, inv[0], inv[1], 0.85, tc < laQ.slap - 0.06 ? 'grip' : 'flat', 3185, -1);
  if (close) laSparkle(c, t, laDING, [[1250, 410, 26], [770, 560, 18], [1236, 560, 16]]);
  laTopArm(c, CAST.dario, dh.l[0], dh.l[1], -1.8, dh.grip ? 'grip' : 'flat', 3190, 1); laTopArm(c, CAST.dario, dh.r[0], dh.r[1], -1.34, dh.grip ? 'grip' : 'flat', 3194, -1);
  if (!close) { swipeLabel(c, t, laTwo, 404, 262, 'MAY 2023', { size: 40, seed: 3197 }); arrowTag(c, t, laSparkW, [1316, 640], [1268, 792], 'SPARK CAPITAL', { size: 38, seed: 3198 }); } }

// ---------- the bottom margin: the collection of blank price tags (tag_collection) ----------
const laTAGS = [[1220, 926], [1350, 926], [1480, 926]], laTS = 1;
const laPinHead = (c, x, y) => { mshape(c, q => q.arc(x, y, 10, 0, 7), PB.coral, { seed: 3201, dx: 1, dy: 1, lw: 2.6 }); c.save(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(x - 3, y - 3, 3, 0, 7); c.fill(); c.restore(); };
// the host (B, RIGHT): fed up, hands on hips; on "I'm starting" his near hand comes up holding a third tag, winds back and slaps it onto
// its pin in the pause after "collection.", stays pressed a beat, then drops as he sinks out
const laHB = { x: 1770, H: 900, f: -1 }, laHT = { up: laIm + 0.02, back: laColl[2] - 0.14, slap: laPin - 0.06, lift: laPin + 0.14 };
const laHostY = t => HY + (1 - popUp(t - V0('tag_collection'), HOSTS.tag_collection.tIn, HOSTS.tag_collection.tOut)) * 640;
function laHostHand(t) { const pin = toScreen(VIEWS.tag_collection.mv, VW('tag_collection'), t, laTAGS[2][0], laTAGS[2][1] + 4);
  return laPath(t, [[0, [1600, 1160]], [laHT.up, [1500, 862], 0.26], [laHT.back, [1540, 828], 0.1], [laHT.slap, pin, 0.06]]); }
function laHostPose(t) { const o = { x: laHB.x, y: laHostY(t), H: laHB.H, f: laHB.f };
  reachPose('laHR', o, 'r', laHostHand(t), t >= laHT.slap + 0.03 && t < laHT.lift + 0.1 ? 'open' : 'fist', 'hips');
  const k = act(atT(V0('tag_collection'), HOSTS.tag_collection.keys), twos(t)); return handPos({ ...o, ...k }, 'r'); }
const laSwing = (t, i) => { const a = 0.13 * Math.exp(-2.6 * (t - V0('tag_collection') - 0.12)) * Math.sin(8 * (t - V0('tag_collection') - 0.12) + i);
  const b = t >= laPin ? (0.2 - 0.06 * Math.abs(2 - i)) * Math.exp(-3 * (t - laPin)) * Math.sin(10 * (t - laPin) + i * 0.7) : 0; return (t > V0('tag_collection') + 0.12 ? a : 0) + b; };
POSE.laHR = { ...POSE.hips };                                                // (rebuilt every frame by laHostPose: a still taken mid-view needs it)
function laTags(c, t) { const tc = twos(t), hp = laHostPose(t);
  for (let i = 0; i < 2; i++) { priceTag(c, ...laTAGS[i], { s: laTS, size: 36, rot: laSwing(tc, i), seed: 3210 + i * 10 }); laPinHead(c, ...laTAGS[i]); }
  if (tc >= laPin) { priceTag(c, ...laTAGS[2], { s: laTS, size: 36, rot: laSwing(tc, 2), seed: 3230 }); laPinHead(c, ...laTAGS[2]); return; }
  if (tc < laHT.up) return; const h = hp, p = laToPage('tag_collection', t, h[0], h[1] + 10);   // in his fist (drawn under his hand)
  priceTag(c, p[0], p[1], { s: laTS, size: 36, rot: 0.42 + 0.08 * Math.sin(tc * 5), seed: 3230 }); }   // swung out to the left of his forearm

// ---------- the host over the wides ----------
EXPR.laFed = { ...EXPR.fedup, extra: null };                                // fed up without the steam: he pops up scowling, the steam puffs on "time." (the pop-up's
                                                                              // overshoot would push the puffs over c4's head)
POSE.laThumbs = { l: [-0.15, -0.1, 'thumb'], r: [0.12, -0.06, 'thumb'] };   // r was [0.15, -0.1]: main chat 30 Nov, that fist sat on c1's shoes    // two thumbs up at chest height (the B pop-up shows him from the chest up)
Object.assign(HOSTS, {
  // LEFT, clear of c1 and the RELEASE button: excited, two thumbs up on "finally released", looking at the team, then at us
  launch_team: { kind: 'B', x: 130, H: 900, f: 1, tIn: 0.06, tOut: V1('launch_team') - V0('launch_team') - 0.5, aim: [900, 400],
    keys: [[0, 'excited', 'laThumbs']], lookAt: tc => tc < laPub[1] - 0.2 ? 0.7 : 0,
    keep: [[542, 600, 660, 910, 'the RELEASE button'], [800, 570, 1060, 955, 'the lever'], [546, 191, 1014, 489, 'the screen']] },
  // RIGHT, beside the bottom margin's tags: fed up, hips on "Third time"; the near hand brings up the third tag and slaps it on its pin
  tag_collection: { kind: 'B', x: laHB.x, H: laHB.H, f: laHB.f, tIn: 0.06, tOut: V1('tag_collection') - V0('tag_collection') - 0.5, aim: [1390, 930],
    keys: [[0, 'laFed', 'hips'], [laTime[1] - V0('tag_collection'), 'fedup', 'hips'], [laHT.up - V0('tag_collection'), 'deadpan', 'laHR'], [laHT.slap - V0('tag_collection'), 'smirk', 'laHR'], [laHT.lift - V0('tag_collection'), 'smirk', 'hips']],
    lookAt: tc => tc < laThird + 0.3 ? 0.9 : tc < laIm ? 0 : tc < laPin + 0.1 ? 0.8 : 0,
    keep: [[542, 600, 660, 910, 'the RELEASE button'], [800, 570, 1060, 955, 'the lever'], [546, 191, 1014, 489, 'the screen'], [1160, 915, 1410, 1060, 'the first two tags'], [1125, 696, 1275, 722, 'the cheque on desk 1']] } });

// ---------- the views ----------
Object.assign(VIEWS, {
  // the page turn lands on a hand-held medium of the office's left half: the top margin (header + date), the screen, c1, the button,
  // Daniela at the lever and Dario behind desk 1 (c4 and c2 just out of frame on the right)
  launch_screen: { mv: MOVE.hand([1.38, 690, 430], { hand: 1.6 }), draw: (c, t) => { laOffice(c, t, false); laHead(c, t); }, ppl: laPplScreen },
  // the wide (a clear size change from 1.5), level and rising a little: the whole team, the host pops up LEFT
  launch_team: { mv: LEVEL.low([1.0, 960, 540]), draw: (c, t) => { laOffice(c, t, false); laHead(c, t); }, host: true, ppl: laPplTeam },
  spark_cheque: { mv: { a: [1.42, 1010, 560], b: [1.47, 1014, 562], hits: [[laQ.slap, 6]] }, draw: (c, t) => laDeskTop(c, t, false) },
  // close on the amount, panning along it as the zeros fill in
  spark_cu: { mv: { a: [2.5, 965, 470], b: [2.55, 1050, 470] }, draw: (c, t) => laDeskTop(c, t, true) },
  // medium, hand-held: Dario behind desk 1 (right third) with the upright lever and the screen's chats at the left; c4 stays just out of frame
  dario_shrug: { mv: MOVE.hand([2.13, 950, 565], { hand: 1.4 }), draw: (c, t) => laOffice(c, t, true), ppl: laPplMay },
  // the wide again (a clear size change from 2.13); the frame bumps when the host slaps the third tag on
  tag_collection: { mv: { a: [1.0, 960, 540], b: [1.0, 960, 540], hits: [[laPin, 4]] }, draw: (c, t) => { laOffice(c, t, true); laZzz(c, t); laTags(c, t); }, host: true, ppl: laPplMay } });
BEDS.push(['office-ambience', V0('launch_screen'), V1('tag_collection')]);   // one office bed across every hard cut of the block (the inserts are desk 1)

EVENT_BLOCKS.push((add, ev, S) => { const gB = laGB;
  // launch_screen: header, MARCH 2023, her glance, c1's thumbs-up, her nod, the strain (creak), it gives (swoosh), THE CLUNK (designed:
  // anchor gear-metal-lock + a dry low layer), the button powers on, the screen flips, c1's jump, CLAUDE, she lets go and steps back, Dario's nod
  add(laV0 + 0.1, S.write, -12); add(laMarch, S.badge, -14); add(laL.glance, 'quick-swoosh-accent', -28); add(laL.thumb, 'quick-swoosh-accent', -26); add(laL.nod, 'sweep-small', -28);
  add(laL.strain - 0.02, PROP_SND.grab, -24); add(laL.strain + 0.04, 'creak-door-wind', laLv('creak-door-wind', -29)); add(laL.give, 'quick-swoosh-accent', -18);
  add(laL.clunk - 0.05, 'quick-swoosh-accent', -20); add(laL.clunk, 'gear-metal-lock', -6); add(laL.clunk + 0.005, 'drum-impact-subtle', -11);   // swell, contact (-27 LUFS, Part 2's yank level), body
  add(laL.lit, 'light-switch', laLv('light-switch', -31)); add(laL.lit + 0.04, 'sparkle-magic', laLv('sparkle-magic', -34));   // the tail: the button powers on after the bang add(laL.flip, 'paper-flick', -22);
  ev.push(...reactEvents(laC1R.slice(0, 1))); add(laL.pump + 0.1, 'sweep-small', -26); add(laClaude[1], S.write, -14); add(laL.off, SND.step, -22); add(laL.off + 0.02, 'sweep-small', -28);
  // launch_team: the host pops up (thumbs), chats pop in on the screen, c4 turns, Dario's hands to hips, Daniela turns, THE CHEER (gap after "public."), the host sinks
  add(V0('launch_team') + 0.06, 'whoosh-air', -12); add(V0('launch_team') + 0.2, 'quick-swoosh-accent', -22);
  laSEEN.forEach(i => add(laBUB[i], 'message-pop', laLv('message-pop', -31)));
  add(laTm.c4, 'quick-swoosh-accent', -26); add(laTm.hips, 'sweep-small', -28); add(laTm.dturn, 'quick-swoosh-accent', -26);
  add(laTm.cheer, 'sweep-small', -18); add(laTm.cheer + 0.04, 'kids-yay', -16); add(V1('launch_team') - 0.5, 'whoosh-air', -20);
  ev.push(...busyEvents('type', V0('launch_team'), laTm.c4, 41, { gain: -28 }));
  // spark_cheque: MAY 2023, the hand carries the cheque in, SLAP, SPARK CAPITAL, Dario's hands reach, grab, pull it in
  add(laTwo, S.badge, -14); add(laQ.in, 'quick-swoosh-accent', -24); add(laQ.slap, PROP_SND.paper, -14); add(laQ.slap + 0.01, 'drum-impact-subtle', -22);
  add(laSparkW, S.write, -20); add(laSparkW + 0.12, S.badge, -14); add(laQ.reach, 'sweep-small', -28); add(laQ.grab, PROP_SND.grab, -24); add(laQ.pull, S.slide, -16);
  // spark_cu: $45 writes on, the zeros pop one by one (building), a sparkle + coin in the gap, his hands lift it away
  add(laAT[0], S.write, -12); laAT.forEach((v, i) => { if (i >= 3 && laAMT[i] === '0') add(v, S.badge, -19 + (i - 3) * 0.5); }); add(laDING, 'coin-ding', laLv('coin-ding', -24));
  add(laQ.lift, PROP_SND.paper, -20); add(laQ.lift + 0.05, 'sweep-small', -26);
  // dario_shrug: the shrug, the "?", "hmm" (gap after "worth."); tag_collection: he turns the cheque over, drops it on the desk, types
  add(laMy.shrug, 'quick-swoosh-accent', -22); add(laMy.q, S.pop, -20); ev.push(...voxEvents(laDarMR.slice(1, 2), 'm'));
  add(laMy.flip, 'paper-flick', -22); add(laMy.down + 0.25, PROP_SND.paper, -22); ev.push(...busyEvents('type', laMy.type, V1('tag_collection'), 43, { gain: -30 }));
  // tag_collection: the host pops up (fed up), the tags swing, a chat pops, the third tag comes up, the wind-up, THE SLAP (designed: anchor
  // metal-tap-pin + a dry thud), the tags swing, the host sinks
  add(V0('tag_collection') + 0.06, 'whoosh-air', -12); add(V0('tag_collection') + 0.16, 'paper-flick', -30); add(laHT.up, 'sweep-small', -24); add(laHT.back, 'quick-swoosh-accent', -26);
  add(laHT.slap - 0.05, 'quick-swoosh-accent', -20); add(laPin, 'metal-tap-pin', laLv('metal-tap-pin', -27)); add(laPin + 0.005, 'stamp-thud', laLv('stamp-thud', -29)); add(laPin + 0.2, 'paper-flick', -12);   // swell, contact, body, the tags' swing (tail) add(V1('tag_collection') - 0.5, 'whoosh-air', -20);
  // the gag, ~8 dB under the story's: one snore in the gap after "Third time.", the jolt awake and a gasp after the slap, frantic typing
  add(laTime[2] + 0.08, 'snore-man', voxGain('snore-man', -24 + gB)); ev.push(...reactEvents(laC4MR).map(e => [e[0], e[1], e[2] + gB]), ...voxEvents(laC4MR, 'm', -24 + gB));
});
