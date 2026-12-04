// Part 3 block E: MUSIC (slide:studio_wide .. blur_lines), the record studio, OCTOBER 2023 (script shot a3_music, {aim: sting}).
// Edit ONLY this file for these views. Sting: no background gag, no host, no bed (a sound-proofed room); two wordless emotion sounds, each
// in a gap: lw3's "hmph" after "sue" and lw1's "hmph" after "copyright law" (fair_use). Three unnamed music-company lawyers (p3.js lw1-lw3), generic suits, never likenesses.
// Cause -> effect, every beat on Kai's voice (T / wd / V0 / V1 only):
//   studio_wide     the wide studio (gold records, the booth window, the mixing desk), a push in toward the desk. The three lawyers
//                   stand behind the desk. OCTOBER 2023 pops on the wall on "October"; on "brings" lw1 hoists a fat complaint (a
//                   stack of paper with a blue backing and a binder clip) up from behind the desk, lw2 and lw3 glance at it; on
//                   "trouble" he heaves it higher and slams it down: it drops onto the desk as the word ends: THE BIG BEAT (THUD in the pause after
//                   "trouble.", the camera jolts, the laptop on the desk hops, ink dashes and dust); a LAWSUIT stamp slams onto the
//                   stack; lw1 folds his arms, smug.
//   studio_lawyers  medium on the three lawyers in a row behind the desk, arms folded, the stamped stack in front of lw1 (a clear
//                   size change: 1.4 -> 2.12). MUSIC PUBLISHERS writes on the desk front on "Music publishers"; their chins go up
//                   on "publishers"; UNIVERSAL points at lw2 on its word, she nods; on "sue" all three lean in and glare at us
//                   (the viewer = Anthropic); lw3 hmphs in the gap after it; on "Ask Claude" the laptop on the desk pings on and
//                   the three turn their eyes to it.
//   laptop          close-up of that laptop (an insert drawn at page scale): a chat window (p3.js chatWin style). The request is
//                   typed and sent on "Katy Perry's" (a bubble with a music note), KATY PERRY points at the window's title bar,
//                   ROAR writes on as its title on "Roar"; then the reply streams in: BLURRED scribble lines, verse by verse, and
//                   the chat scrolls. Never real lyrics: blurred squiggles only.
//   blur_lines      the chat window fills the frame (a clear size change: 1.44 -> 1.8): the blurred lines keep streaming and scrolling; a red
//                   marker circle goes round them on "almost identical", a second loop on "lyrics."; the stream runs on under "Anthropic says
//                   training on lyrics" and stops on that "lyrics" (v2.3: the view runs to "allowed").
// Script v2.3 (30 Nov, owner-approved rough): five more views, all hard cuts (no page slide inside the block):
//   fair_use        the studio, later: a lawyer for Anthropic (new, generic: cream suit, teal tie) stands on the left, facing the three
//                   publishers' lawyers behind the desk; on "allowed" she swings a card up and flips it: ALLOWED; two jabs of it on
//                   "copyright law"; the three glare, lw1 hmphs (chin up, looks away) in the gap; she nods on "agrees".
//   filter          the laptop close-up again (the ROAR chat, cleared): on "filters" a teal guardrail drops across the chat and clanks
//                   into place, GUARDRAILS points at it; the request (music note + blurred squiggle) is typed, sent on "stop", hits the
//                   rail (clank, flash), bounces back down into the input box, which shakes "no".
//   judge_25        a judge's bench close (no room established: wall, wood panels, the bench top fills the lower frame): 2025 on "2025";
//                   the judge looks up in the pause, lifts a big rubber stamp on "judge", holds it up on "refuses", SLAMS it on the
//                   publishers' request (blue cover + binder clip, as their complaint) in the gap after "the" (THE BIG BEAT of the new
//                   views), lifts it on "request": DENIED; sets the stamp down and pushes the request back on "halt".
//   case_wait       top-down on the mixing desk: the three publishers' lawyers' hands (their sleeves from the far side) drum their fingers
//                   in a ripple, lw1 -> lw3, a flat slap together in the gap after "case.", then on drumming: the wait.
//   case_file       an insert of the complaint (LAWSUIT on its front) on the desk: filings thump down onto it one after another, the
//                   pile grows, the camera easing back and up with it (1.8 -> 1.42); STILL OPEN · 2026 on "still". The page slides to block F.
const muA = V0('studio_wide'), muB = V0('studio_lawyers'), muC = V0('laptop'), muD = V0('blur_lines');
const muWOct = wd('October', muA - 0.1), muWBrings = wd('brings', muA), muWTrouble = wd('trouble', muA);
const muWMusic = T('a3_music', 'Music publishers'), muWPubl = wd('publishers', muB), muWUni = wd('Universal', muB), muWSue = wd('sue', muB), muWAsk = wd('Ask', muB);
const muWKaty = wd('Katy', muC - 0.1), muWPerry = wd("Perry's", muC), muWRoar = wd('Roar', muC), muWAlmost = wd('almost', muD - 0.1), muWLyr = wd('lyrics', muD);
const muLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                            // a sound levelled by its measured loudness (as p2_window.js)

// ---------- the complaint: held, heaved, slammed (the block's big beat lands in the pause after "trouble.") ----------
const MU_SX = 850;                                                             // the stack's centre x (in front of lw1)
const MU_HOIST = muWBrings[1] + 0.04, MU_HEAVE = muWTrouble[1], MU_THUD = muWTrouble[2] + 0.3, MU_REL = MU_THUD - 0.1, MU_THRUST = MU_REL - 0.07, MU_STAMP = MU_THUD + 0.12, MU_FOLD = MU_THUD + 0.4;
const MU_YLOW = 800, MU_Y0 = 684, MU_YUP = 668, MU_YREL = 692, MU_YDESK = 752; // the stack's bottom: behind the desk, hoisted, heaved, let go, on the desk
const MU_F = 62, MU_TP = 34, MU_HW = 100;                                      // its front (page edges) height, its top's depth, its half width
const muHeldY = tc => tc < MU_HEAVE ? lerp(MU_YLOW, MU_Y0, E(clamp((tc - MU_HOIST) / 0.32))) : tc < MU_THRUST ? lerp(MU_Y0, MU_YUP, E(clamp((tc - MU_HEAVE) / 0.2))) : lerp(MU_YUP, MU_YREL, Math.pow(clamp((tc - MU_THRUST) / (MU_REL - MU_THRUST)), 2));
const muFallY = t => t >= MU_THUD ? MU_YDESK : lerp(MU_YREL, MU_YDESK, Math.pow(clamp((t - MU_REL) / (MU_THUD - MU_REL)), 2));
// a fat stack of paper (x, yb = its bottom centre): page edges in front (sheets a little uneven), a blue backing on top, a binder
// clip on its front edge; sy squashes it on the landing. o (v2.3, case_file's pile; the defaults draw the approved complaint):
// s (scale), F (front height), cover (the backing's colour), rot (a tilt while it falls)
function muStack(c, x, yb, sy = 1, sd = 3500, o = {}) { const w = MU_HW, F = o.F ?? MU_F, P = MU_TP; c.save(); c.translate(x, yb); if (o.rot) c.rotate(o.rot); if (o.s) c.scale(o.s, o.s); c.scale(1 + (1 - sy) * 0.5, sy);
  mshape(c, q => { q.moveTo(-w, -F); q.lineTo(w, -F); q.lineTo(w - 14, -F - P); q.lineTo(-w + 14, -F - P); q.closePath(); }, o.cover || '#BFD7EA', { seed: sd, dx: 2, dy: 1, lw: 2.6 });   // the blue cover on top
  mshape(c, q => { q.moveTo(-46, -F - 7); q.lineTo(52, -F - 7); q.lineTo(48, -F - P + 7); q.lineTo(-42, -F - P + 7); q.closePath(); }, '#FFFFFF', { seed: sd + 5, dx: 1, dy: 1, lw: 2 });   // its title label
  hair(c, q => { q.moveTo(-30, -F - P + 14); q.lineTo(34, -F - P + 14); q.moveTo(-34, -F - 14); q.lineTo(20, -F - 14); }, sd + 6, { lw: 2.4 });
  mshape(c, q => { q.moveTo(-w, -F); q.lineTo(w, -F); q.lineTo(w + 3, -F * 0.55); q.lineTo(w - 2, 0); q.lineTo(-w + 2, 0); q.lineTo(-w - 3, -F * 0.45); q.closePath(); }, '#FFFFFF', { seed: sd + 1, dx: 2, dy: 1, lw: 2.8 });   // the page edges
  hair(c, q => { for (let k = 1; k < 10; k++) { const y = -F + k * F / 10; q.moveTo(-w + 4, y); q.lineTo(w - 4, y + (k % 3 - 1)); } }, sd + 2, { lw: 1.4 });
  mshape(c, q => { q.moveTo(-w + 30, -F * 0.62); q.lineTo(-w - 7, -F * 0.6); q.lineTo(-w - 6, -F * 0.5); q.lineTo(-w + 30, -F * 0.52); }, '#FFFFFF', { seed: sd + 7, lw: 1.8 });   // one sheet sticking out each side
  mshape(c, q => { q.moveTo(w - 30, -F * 0.3); q.lineTo(w + 6, -F * 0.28); q.lineTo(w + 5, -F * 0.18); q.lineTo(w - 30, -F * 0.2); }, '#FFFFFF', { seed: sd + 8, lw: 1.8 });
  mshape(c, q => { q.moveTo(-70, -F - 3); q.lineTo(-46, -F - 3); q.lineTo(-45, -F + 10); q.lineTo(-71, -F + 10); q.closePath(); }, '#2B2B2B', { seed: sd + 3, dx: 1, dy: 1, lw: 2 });   // a slim binder clip on the front edge
  mshape(c, q => { q.moveTo(-66, -F - 3); q.lineTo(-64, -F - 19); q.lineTo(-52, -F - 19); q.lineTo(-50, -F - 3); }, null, { seed: sd + 4, lw: 2.6, ink: '#8C949C' });   // its wire handles standing up
  c.restore(); }
// the landing: ink dashes off both bottom corners and two dust puffs (0.35 s)
function muImpact(c, t) { const d = t - MU_THUD; if (d < 0 || d > 0.4) return; const y = MU_YDESK;
  if (d < 0.17) shoutLines(c, [[MU_SX - MU_HW - 12, y - 8, MU_SX - MU_HW - 46, y - 20], [MU_SX - MU_HW - 10, y - 34, MU_SX - MU_HW - 40, y - 62], [MU_SX + MU_HW + 12, y - 8, MU_SX + MU_HW + 46, y - 20], [MU_SX + MU_HW + 10, y - 34, MU_SX + MU_HW + 40, y - 62]], true, { lw: 4 });
  const k = d / 0.4; c.save(); c.globalAlpha = 0.55 * (1 - k); c.fillStyle = '#EDE6D6';
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(MU_SX + s * (MU_HW + 4 + 30 * k + i * 16), y - 6 - i * 7 - 10 * k, 7 + 12 * k - i * 2, 0, 7); c.fill(); }
  c.restore(); }

// ---------- the three lawyers behind the desk (desk over their legs; heads 30 px apart, so no arm ever reaches across) ----------
const MU_L = { lw1: [850, 850, 400], lw2: [1052, 850, 400], lw3: [1240, 850, 400] };
const muPpl = () => Object.entries(MU_L).map(([k, [x, y, H]]) => P2(x, y, H, k));
const MU_GLANCE = muWBrings[1] + 0.1, MU_BACK = MU_THUD + 0.1, MU_CHIN = muWPubl[1] + 0.02, MU_GLARE = muWSue[1], MU_PING = muWAsk[1] + 0.02, MU_LOOK = MU_PING + 0.1;
EXPR.muGlare = { brows: EXPR.fedup.brows, eyes: 'dot', mouth: 'frown' };     // the fed-up glare without its steam: a cold lawyer's stare
POSE.muLet = { l: [-0.09, 0.03, 'open'], r: [0.09, 0.03, 'open'] };          // hands springing off the stack as he lets go
function muGrip(name, o, yb) { reachPose(name + 'L', o, 'l', [MU_SX - MU_HW, yb - MU_F / 2], 'fist'); return reachPose(name, o, 'r', [MU_SX + MU_HW, yb - MU_F / 2], 'fist', name + 'L'); }
// eyes: at us; lw2 / lw3 glance at the stack on "brings" and back at us after the thud; all three look at the laptop when it pings
function muLook(k, tc) { let lk = 0;
  if (k !== 'lw1' && tc >= MU_GLANCE && tc < MU_BACK) lk = k === 'lw2' ? -0.75 : -0.85;
  if (tc >= MU_LOOK) lk = snapTo(0, k === 'lw3' ? 0.75 : 0.9, tc, MU_LOOK, 0.12);
  return lk; }
// the chins go up together on "publishers"; on "sue" they rise a hair, then lean in (hunch) and glare at us
function muCommon(o, tc) { const dc = tc - MU_CHIN, dg = tc - MU_GLARE;
  if (dc >= 0 && dc < 0.6) { o.hop = (o.hop || 0) - 0.014 * o.H * Math.sin(Math.PI * dc / 0.6); o.expr = 'smirk'; }
  if (dg >= -0.1 && dg < 0.9) { const s = dg < 0 ? 0 : snap(dg, 0, 0.14) * (1 - E((dg - 0.6) / 0.3));
    o.hop = (o.hop || 0) + (dg < 0 ? -5 * E((dg + 0.1) / 0.1) : 7 * s); o.syR = (o.syR || 1) * (1 - 0.035 * s); if (dg >= 0.02 && dg < 0.8) o.expr = 'muGlare'; }
  return o; }
function muLw1(t) { const tc = twos(t), [x, y, H] = MU_L.lw1, o = { x, y, H, f: 1, look: muLook('lw1', tc) };
  if (tc < MU_REL) { const up = tc >= MU_HEAVE && tc < MU_THRUST ? E(clamp((tc - MU_HEAVE) / 0.2)) : 0, dn = tc >= MU_THRUST ? clamp((tc - MU_THRUST) / (MU_REL - MU_THRUST)) : 0;
    o.hop = -6 * up + 4 * dn; o.syR = 1 + 0.015 * up - 0.03 * dn; o.expr = tc < MU_HOIST ? 'deadpan' : 'smirk';
    muGrip('muGrip', o, muHeldY(tc)); return { ...o, pose: 'muGrip', pose2: 'muGrip', pb: 1 }; }
  muGrip('muGripR', { x, y, H, f: 1 }, MU_YREL);
  if (tc < MU_FOLD) return { ...o, expr: 'smirk', pose: 'muGripR', pose2: 'muLet', pb: snap(tc, MU_REL, 0.12), syR: 1 - 0.03 * (1 - E((tc - MU_REL) / 0.25)) };
  return muCommon({ ...o, expr: 'smirk', pose: 'muLet', pose2: 'crossed', pb: E((tc - MU_FOLD) / 0.35) }, tc); }
function muLwX(k, t) { const tc = twos(t), [x, y, H] = MU_L[k]; return muCommon({ x, y, H, f: 1, look: muLook(k, tc), expr: tc >= MU_BACK && tc < MU_BACK + 0.6 ? 'smirk' : 'deadpan', pose: 'crossed', pose2: 'crossed', pb: 1 }, tc); }
const MU_R = { lw1: [], lw2: [['nod', muWUni[1] + 0.08, { vox: false, expr: 'smirk' }]], lw3: [['hmph', muWSue[2], {}]] };

// ---------- the laptop on the desk (its own, so it can hop at the thud and light up on "Ask Claude") ----------
const MU_RL = [1365, 712, 130];
const muMini = (q, sx, sy, sw, sh) => { q.fillStyle = PB.lavender; q.fillRect(sx, sy, sw, sh * 0.2); q.fillStyle = '#ECE8F2'; q.fillRect(sx + 6, sy + sh - 13, sw - 12, 8); };
function muRoomLaptop(c, t) { const d = t - MU_THUD, hop = d >= 0 && d < 0.2 ? -12 * Math.sin(Math.PI * d / 0.2) : 0, on = t >= MU_PING, [x, y, w] = MU_RL;
  if (on && t < MU_PING + 0.45) { c.save(); c.globalAlpha = 0.5 * (1 - (t - MU_PING) / 0.45); c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(x, y - 56, 96, 66, 0, 0, 7); c.fill(); c.restore(); }
  PROPS.laptop(c, x, y + hop, { w, seed: 3530, on, draw: muMini }); }

// ---------- the studio (places.js `studio`, its own laptop off) ----------
const MU_STUDIO = { records: 2, laptop: false };   // 2 (was 3): main chat 30 Nov, the third gold record slid under the counter in studio_wide's push and sat behind it in fair_use
function muRoom(c, t) { const tc = twos(t);
  drawPlace(c, 'studio', t, MU_STUDIO, {
    far: cc => { whoR(cc, 'lw1', muLw1(t), t, MU_R.lw1); if (tc < MU_REL) muStack(cc, MU_SX, muHeldY(tc));   // held: in front of him, above the desk
      whoR(cc, 'lw2', muLwX('lw2', t), t, MU_R.lw2); whoR(cc, 'lw3', muLwX('lw3', t), t, MU_R.lw3); },
    near: cc => { if (tc >= MU_REL) { const d = t - MU_THUD, sq = d >= 0 ? 1 - 0.14 * Math.exp(-10 * d) * Math.cos(18 * d) : 1;   // let go: it falls onto the desk top
        muStack(cc, MU_SX, muFallY(t), sq); muImpact(cc, t); stamp(cc, t, MU_STAMP, MU_SX, MU_YDESK - MU_F / 2, 'LAWSUIT', { size: 40, rot: -0.1, seed: 3520 }); }
      muRoomLaptop(cc, t); } }); }

// ---------- the laptop close-up (an insert drawn at page scale: the laptop 880 wide on the desk, the studio wall behind) ----------
const MU_LP = { x: 1000, y: 880, w: 880 }, MU_SCR = { x: MU_LP.x - MU_LP.w / 2 + 10, y: MU_LP.y - 6 - MU_LP.w * 0.62, w: MU_LP.w - 20, h: MU_LP.w * 0.62 - 20 };
const MU_CH = (() => { const s = MU_SCR, top = s.y + 64, bot = s.y + s.h - 82;
  return { top, bot, ub: [s.x + s.w - 24 - 330, top + 22, 330, 70], rx: s.x + 24, rw: 640, rt: top + 114, inp: [s.x + 24, s.y + s.h - 66, s.w - 112, 46], send: [s.x + s.w - 50, s.y + s.h - 43] }; })();
const MU_SEND = muWPerry[1] + 0.06, MU_TAGK = MU_SEND + 0.08, MU_TITLE = muWRoar[1] + 0.01;
const MU_KEYS = [0.02, 0.11, 0.2].map(d => muC + d);                          // the request typed into the box (three key taps) before it is sent
// the reply: blurred lines in verses of four, one every MU_LD (the approved pace: 16 lines from just after "Roar" to "lyrics."), never
// words: squiggles, blurred. v2.3: blur_lines now runs on to "allowed", so the stream keeps going at that pace under "Anthropic says
// training on lyrics" and its last line lands on that second "lyrics" (MU_LEND); the first 16 lines are unchanged.
const MU_L0 = muWRoar[2] + 0.06, MU_LD = (muWLyr[1] - MU_L0) / 15, MU_LEND = wd('lyrics', muWLyr[2])[1], MU_N = Math.floor((MU_LEND - MU_L0) / MU_LD + 1e-6) + 1;
const MU_LT = [...Array(MU_N)].map((_, i) => MU_L0 + i * MU_LD), MU_LY = MU_LT.map((_, i) => MU_CH.rt + 38 + i * 34 + Math.floor(i / 4) * 20);
const MU_SQ = MU_LT.map((_, i) => { const r = rng(3600 + i * 7), L = (i % 4 === 3 ? 0.5 : 0.66) * 580 + r() * 0.3 * 580, W = []; let x = 0;
  while (x < L - 20) { const w = Math.min(28 + r() * 58, L - x), P = [], ph = r() * 6; for (let u = 0; u <= w; u += 5) P.push([x + u, Math.sin(u * 0.42 + ph) * 4.5 + Math.sin(u * 0.13 + ph * 2) * 2]); W.push(P); x += w + 14; }
  return { L, W }; });
const MU_NEED = MU_LY.map(y => Math.max(0, y + 30 - (MU_CH.bot - 14)));
const muScroll = t => MU_NEED.reduce((s, n, i) => s + (n - (i ? MU_NEED[i - 1] : 0)) * E(clamp((t - MU_LT[i]) / 0.2)), 0);
// a blurred squiggle (words) drawn on left to right up to fraction p; the blur follows the camera zoom, so it reads the same in both views
function muSquig(q, x, y, words, p, L, col = '#2F4F44', lw = 9) { if (p <= 0) return; const m = q.getTransform(), z = Math.hypot(m.a, m.b), lim = p * L;
  q.save(); q.filter = `blur(${(2.2 * z).toFixed(1)}px)`; q.strokeStyle = col; q.globalAlpha = 0.85; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round'; q.beginPath();
  for (const P of words) { if (P[0][0] > lim) break; q.moveTo(x + P[0][0], y + P[0][1]); for (const [u, v] of P) { if (u > lim) break; q.lineTo(x + u, y + v); } }
  q.stroke(); q.restore(); }
function muNote(q, x, y) { mshape(q, p => p.ellipse(x, y, 12, 9, -0.4, 0, 7), PB.ink, { seed: 3612, dx: 1, dy: 1, lw: 2 });   // a music note
  mshape(q, p => { p.moveTo(x + 10, y - 3); p.lineTo(x + 10, y - 40); p.quadraticCurveTo(x + 28, y - 30, x + 24, y - 16); }, null, { seed: 3613, lw: 4 }); }
function muChat(q, t) { const s = MU_SCR, C = MU_CH;
  mshape(q, p => p.rect(s.x, s.y, s.w, 64), PB.lavender, { seed: 3615, dx: 2, dy: 1 });                                       // the title bar
  for (let i = 0; i < 3; i++) mshape(q, p => p.arc(s.x + 32 + i * 34, s.y + 32, 10, 0, 7), '#FFFFFF', { seed: 3616 + i, dx: 0, dy: 0, lw: 2 });
  writeOn(q, t, MU_TITLE, 'ROAR', s.x + s.w / 2, s.y + 46, 40, null, { rate: 16, seed: 3619 });
  q.save(); q.beginPath(); q.rect(s.x, C.top, s.w, C.bot - C.top); q.clip(); q.translate(0, -muScroll(t));
  const [ux, uy, uw, uh] = C.ub, up = pop(since(t, MU_SEND, 0.3));                                                             // the request
  if (up > 0) { q.save(); q.translate(ux + uw, uy + uh / 2); q.scale(up, up); q.translate(-(ux + uw), -(uy + uh / 2));
    mshape(q, p => rrect(p, ux, uy, uw, uh, 26), PB.sky || '#D9EEF3', { seed: 3620, dx: 2, dy: 1, lw: 2.6 }); muNote(q, ux + 36, uy + 50);
    muSquig(q, ux + 78, uy + 36, MU_SQ[3].W, 1, 210, '#3E5560', 8); q.restore(); }
  const n = MU_LT.filter(x => t >= x - 0.1).length;                                                                             // the reply grows line by line
  if (n > 0) { const b0 = MU_LY[Math.max(0, n - 2)] + 30, b1 = MU_LY[n - 1] + 30, bot = n === 1 ? b1 : lerp(b0, b1, E(clamp((t - MU_LT[n - 1] + 0.1) / 0.12)));
    const bp = pop(since(t, MU_L0 - 0.1, 0.25)); q.save(); q.translate(C.rx, C.rt); q.scale(bp, bp); q.translate(-C.rx, -C.rt);
    mshape(q, p => rrect(p, C.rx, C.rt, C.rw, bot - C.rt, 26), PB.mint, { seed: 3622, dx: 2, dy: 1, lw: 2.6 });
    MU_LT.forEach((t0, i) => muSquig(q, C.rx + 28, MU_LY[i], MU_SQ[i].W, clamp((t - t0) / 0.14), MU_SQ[i].L)); q.restore(); }
  q.restore();
  const [ix, iy, iw, ih] = C.inp;                                                                                             // the input box + send button
  mshape(q, p => rrect(p, ix, iy, iw, ih, 20), '#FFFFFF', { seed: 3625, dx: 2, dy: 1, lw: 2.4 });
  if (t < MU_SEND) { const tp = clamp((t - MU_KEYS[0]) / (MU_SEND - 0.05 - MU_KEYS[0])); muSquig(q, ix + 22, iy + ih / 2, MU_SQ[3].W, tp, 210, '#3E5560', 7); }
  const cx = t < MU_SEND ? ix + 22 + 210 * clamp((t - MU_KEYS[0]) / (MU_SEND - 0.05 - MU_KEYS[0])) + 10 : ix + 22;
  if (Math.floor(t * 2.5) % 2 === 0) { q.save(); q.fillStyle = PB.ink; q.fillRect(cx, iy + 10, 4, ih - 20); q.restore(); }   // the cursor blinks
  const sp = t >= MU_SEND && t < MU_SEND + 0.12 ? 0.88 : 1, [bx, by] = C.send;
  mshape(q, p => p.arc(bx, by, 24 * sp, 0, 7), PB.lavender, { seed: 3626, dx: 1, dy: 1, lw: 2.4 });
  mshape(q, p => { p.moveTo(bx - 9 * sp, by - 11 * sp); p.lineTo(bx + 12 * sp, by); p.lineTo(bx - 9 * sp, by + 11 * sp); p.closePath(); }, '#FFFFFF', { seed: 3627, dx: 0, dy: 0, lw: 2 }); }
// the desk's sloped top in close-up: faders and knobs, larger (the place's console at close range)
function muDeskTop(c, t) { mshape(c, q => { q.moveTo(ROOM.x0 + 60, 800); q.lineTo(ROOM.x1 - 60, 800); q.lineTo(ROOM.x1, ROOM.fl); q.lineTo(ROOM.x0, ROOM.fl); q.closePath(); }, PT.slate, { seed: 3575 });
  const r = rng(3576); c.save(); for (let fx = 170; fx < 1790; fx += 64) { const cy = 852 + r() * 44 + Math.round(5 * Math.sin(ptw(t) * 6 + fx));
    c.fillStyle = '#2E2E36'; c.fillRect(fx, 842, 8, 74); c.fillStyle = '#FFFFFF'; c.fillRect(fx - 11, cy, 30, 12);
    c.fillStyle = [PB.coral, PB.mint, PB.marigold][Math.floor(r() * 3)]; c.beginPath(); c.arc(fx + 4, 821, 9, 0, 7); c.fill(); } c.restore(); }
// the studio wall with its two foam panels and the desk's top (the close-up inserts: laptop, blur_lines, filter, case_file)
function muWallDesk(c, t, sd = 3570, o = {}) { paperB(c, sd); spiral(c); const { x0, x1, top, fl } = ROOM;
  mshape(c, q => q.rect(x0, top, x1 - x0, fl - top), '#E3DAF2', { seed: 3571, dx: 9 });                                        // the studio wall
  PROPS.foam(c, 330, top + 30, 170, 440, { seed: 3572 }); PROPS.foam(c, o.foamR ?? 1500, top + 30, 170, 440, { seed: 3573, col: PB.teal });
  muDeskTop(c, t); }
function muLapPage(c, t, chat = muChat) { muWallDesk(c, t);
  PROPS.laptop(c, MU_LP.x, MU_LP.y, { w: MU_LP.w, seed: 3580, draw: q => { q.save(); q.translate(-MU_LP.x, -MU_LP.y); chat(q, t); q.restore(); } }); }
// the circle round the reply's lines (on the glass, in page coordinates), drawn on "almost identical"; a second loop on "lyrics."
const MU_CIRC = muWAlmost[1] + 0.06, MU_CIRC2 = muWLyr[1] + 0.02, MU_CC = [MU_CH.rx + MU_CH.rw / 2, (MU_CH.top + MU_CH.bot) / 2 + 8, 300, 166];

// ====================== script v2.3: fair_use, filter, judge_25, case_wait, case_file ======================
const muE = V0('fair_use'), muF = V0('filter'), muG = V0('judge_25'), muH = V0('case_wait'), muI = V0('case_file');
// two new unnamed people, generic, never likenesses: a lawyer for Anthropic (fair_use: a cream suit and a teal tie, the other side's
// look beside the publishers' dark suits) and a judge (judge_25: a black robe with a white collar, grey hair, glasses)
Object.assign(CAST, { muAl: { skin: '#8D5A3B', hair: '#1E1717', top: '#EADFC8', tie: '#2E8B8B', legs: '#EADFC8' },
  muJg: { skin: '#C68A5E', hair: '#B8B2AA', top: '#2B2B33', legs: '#2B2B33' } });
Object.assign(CASTDEF, { muAl: { outfit: 'suit', hair: 'long' }, muJg: { outfit: 'sweater', hair: 'short', glasses: true } });
const MU_SEED = { muAl: 3711, muJg: 3712 };
// a person drawn in passes (Part 2's ggPaint, as p3_street's wsPaint): 'all' minus the arms in S, or 'arms' = only those arms
const muArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function muPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const sd = MU_SEED[k], L = life(sd, tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => muArmP(q, S)), armStart: 0, feats: [] }, pal, sd); return; }
  if (p.shadow !== false) shadowE(c, p.x, p.y + 4, 70, 10, 0.1);
  drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !muArmP(q, S)) } : F, pal, sd); }
// the studio as block E left it (studio_lawyers' end): the three behind the desk, arms folded; the stamped complaint on the desk before
// lw1; the room laptop lit. o.lw(k, tc) -> each lawyer's options; o.near(c) draws anyone standing in front of the desk
function muStudioLater(c, t, o = {}) { const tc = twos(t);
  drawPlace(c, 'studio', t, MU_STUDIO, {
    far: cc => { for (const k of ['lw1', 'lw2', 'lw3']) whoR(cc, k, o.lw(k, tc), t, []); },
    near: cc => { muStack(cc, MU_SX, MU_YDESK); stamp(cc, t, -100, MU_SX, MU_YDESK - MU_F / 2, 'LAWSUIT', { size: 40, rot: -0.1, seed: 3520 });
      muRoomLaptop(cc, t); if (o.near) o.near(cc); } }); }

// ---------- fair_use: the card ----------
const muWAllow = wd('allowed', muE - 0.1), muWCopy = wd('copyright', muE), muWLaw = wd('law', muE), muWAgree = wd('agrees', muE);
const MU_CARD = muWAllow[1] + 0.02, MU_CARDUP = MU_CARD + 0.18, MU_JAB = [muWCopy[1] + 0.02, muWLaw[1] + 0.02], MU_HMPH = muWLaw[2] + 0.06, MU_NOD = muWAgree[1] + 0.02;
const MU_AL = [380, 915, 440];                                                  // her mark: the studio's own 'left' spot, facing the desk
// the card in her right fist: b 0..1 from down at her side (hanging by its top corner, its plain back to us, clear of the floor) to up
// beside her head (ALLOWED to us); fl = the flip
function muCard(c, hx, hy, b, fl) { const w = 200, h = 130, ox = lerp(70, 66, b), oy = lerp(58, -72, b), rot = lerp(0.12, -0.04, b), sx = Math.abs(fl) < 0.08 ? 0.08 * Math.sign(fl || 1) : fl;
  c.save(); c.translate(hx + ox, hy + oy); c.rotate(rot); c.scale(sx, 1);
  mshape(c, q => rrect(q, -w / 2, -h / 2, w, h, 10), fl > 0 ? '#FFFFFF' : '#F1E8D6', { seed: 3720, dx: 2, dy: 1, lw: 3 });
  if (fl > 0) { mshape(c, q => rrect(q, -w / 2 + 11, -h / 2 + 11, w - 22, h - 22, 6), null, { seed: 3721, lw: 3, ink: PB.teal }); mtext(c, 'ALLOWED', 0, 15, 44, PB.mint, { seed: 3722 }); }
  c.restore(); }
function muAlDraw(c, t) { const tc = twos(t), [x, y, H] = MU_AL, b = snap(tc, MU_CARD, 0.18), fl = Math.cos(Math.PI * (1 - clamp((tc - MU_CARD) / 0.18)));
  reachPose('muAlUp', { x, y, H, f: 1 }, 'r', [600, 598], 'fist');
  let jab = 0; for (const tj of MU_JAB) { const d = tc - tj; if (d >= 0 && d < 0.2) jab -= 0.04 * Math.sin(Math.PI * d / 0.2); }   // two jabs of the card at them
  const p = perform({ x, y, H, f: 1, look: 0.75, expr: tc < MU_CARDUP ? 'deadpan' : 'smirk', pose: 'hang', pose2: 'muAlUp', pb: b, tapR: jab }, [['nod', MU_NOD, { vox: false, expr: 'smirk' }]], tc);
  const [hx, hy] = handOf('muAl', p, 'r');
  muPaint(c, 'muAl', p, tc, 'all', ['r']); if (castOn('muAl')) muCard(c, hx, hy, b, fl); muPaint(c, 'muAl', p, tc, 'arms', ['r']); }
// the three: eyes on her; as the card comes up they rock back a hair and glare; lw1 hmphs in the gap after "law." (chin up, looks away)
function muLwFU(k, tc) { const [x, y, H] = MU_L[k], d = tc - MU_CARDUP, o = { x, y, H, f: 1, look: { lw1: -0.55, lw2: -0.7, lw3: -0.8 }[k], expr: d >= 0 ? 'muGlare' : 'deadpan', pose: 'crossed', pose2: 'crossed', pb: 1,
    hop: d >= 0 && d < 0.5 ? 0.012 * H * Math.sin(Math.PI * d / 0.5) : 0 };
  const h = tc - MU_HMPH; if (k === 'lw1' && h >= 0 && h < 1.2) { const s = snap(h, 0.06) * (1 - E((h - 0.85) / 0.3)); o.hop -= 0.014 * H * s; o.rot = -0.02 * s; if (h >= 0.06 && h < 1.0) { o.look = 0.55; o.expr = 'deadpan'; } }
  return o; }

// ---------- filter: the guardrail in the chat ----------
const muWFilt = wd('filters', muF - 0.1), muWThat = wd('that', muF), muWStop = wd('stop', muF);
const MU_RAIL0 = muWFilt[1] - 0.04, MU_RAILIN = MU_RAIL0 + 0.2, MU_GTAG = muWFilt[1] + 0.16;
const MU_FKEYS = [0, 0.09, 0.18].map(d => muWThat[1] + d), MU_FSEND = muWStop[1], MU_FHIT = MU_FSEND + 0.18, MU_FBACK = MU_FHIT + 0.36;
const MU_RY = 560, MU_RX = [606, 1394], MU_RQ = [1150, 811];                    // the rail's centre line and ends; where the request leaves the input box
const muRailY = t => MU_RY - (MU_RY - MU_CH.top + 60) * (1 - snapOut(clamp((t - MU_RAIL0) / 0.2))) + (t >= MU_FHIT ? 5 * Math.exp(-12 * (t - MU_FHIT)) * Math.sin(60 * (t - MU_FHIT)) : 0);
// a road guardrail in teal: the beam with its two grooves, white reflector stripes, bolts and end caps
function muRail(q, t, y) { const [a, b] = MU_RX, fl = t >= MU_FHIT && t < MU_FHIT + 0.25 ? 1 - (t - MU_FHIT) / 0.25 : 0;
  if (fl > 0) { q.save(); q.globalAlpha = 0.5 * fl; q.fillStyle = '#FFFFFF'; q.beginPath(); q.ellipse(MU_RQ[0], y, 260, 54, 0, 0, 7); q.fill(); q.restore(); }
  mshape(q, p => rrect(p, a, y - 22, b - a, 44, 14), PB.teal, { seed: 3730, dx: 2, dy: 1, lw: 3 });
  q.save(); q.beginPath(); q.rect(a + 8, y - 20, b - a - 16, 40); q.clip(); q.fillStyle = 'rgba(255,255,255,0.85)';
  for (let x = a + 40; x < b; x += 92) { q.beginPath(); q.moveTo(x, y - 22); q.lineTo(x + 30, y - 22); q.lineTo(x - 4, y + 22); q.lineTo(x - 34, y + 22); q.closePath(); q.fill(); } q.restore();
  hair(q, p => { p.moveTo(a + 10, y - 7); p.lineTo(b - 10, y - 7); p.moveTo(a + 10, y + 7); p.lineTo(b - 10, y + 7); }, 3731, { lw: 2.4, ink: '#1F5F5F' });
  for (const x of [a + 22, b - 22]) mshape(q, p => p.arc(x, y, 7, 0, 7), '#C9CED6', { seed: 3732, dx: 1, dy: 1, lw: 2 }); }
// the request (the same sky bubble with a music note): sent from the input on "stop", flies up, hits the rail, bounces back into the box
function muReq(q, t) { if (t < MU_FSEND || t >= MU_FBACK + 0.06) return; const y0 = MU_RQ[1] - 10, yHit = MU_RY + 22 + 34, up = t < MU_FHIT;
  const u = up ? clamp((t - MU_FSEND) / (MU_FHIT - MU_FSEND)) : clamp((t - MU_FHIT) / (MU_FBACK - MU_FHIT)), y = up ? lerp(y0, yHit, u * u) : lerp(yHit, y0 + 6, 1 - (1 - u) * (1 - u));
  const s = up ? lerp(0.55, 1, E(u / 0.5)) : lerp(1, 0.5, E((u - 0.6) / 0.4)), sq = !up && t < MU_FHIT + 0.09 ? 1 - 0.22 * Math.sin(Math.PI * (t - MU_FHIT) / 0.09) : 1, rot = up ? 0 : 0.14 * Math.sin(u * Math.PI);
  const w = 280, h = 66; q.save(); q.translate(MU_RQ[0], y); q.rotate(rot); q.scale(s / Math.sqrt(sq), s * sq);
  mshape(q, p => rrect(p, -w / 2, -h / 2, w, h, 26), PB.sky || '#D9EEF3', { seed: 3735, dx: 2, dy: 1, lw: 2.6 }); muNote(q, -w / 2 + 34, 14);
  muSquig(q, -w / 2 + 74, -1, MU_SQ[3].W, 1, 180, '#3E5560', 8); q.restore();
  if (t >= MU_FHIT && t < MU_FHIT + 0.16) shoutLines(q, [[MU_RQ[0] - 150, MU_RY + 30, MU_RQ[0] - 190, MU_RY + 60], [MU_RQ[0] + 150, MU_RY + 30, MU_RQ[0] + 190, MU_RY + 60], [MU_RQ[0] - 60, MU_RY + 34, MU_RQ[0] - 76, MU_RY + 74], [MU_RQ[0] + 60, MU_RY + 34, MU_RQ[0] + 76, MU_RY + 74]], true, { lw: 4 }); }
function muChatF(q, t) { const s = MU_SCR, C = MU_CH;
  mshape(q, p => p.rect(s.x, s.y, s.w, 64), PB.lavender, { seed: 3615, dx: 2, dy: 1 });
  for (let i = 0; i < 3; i++) mshape(q, p => p.arc(s.x + 32 + i * 34, s.y + 32, 10, 0, 7), '#FFFFFF', { seed: 3616 + i, dx: 0, dy: 0, lw: 2 });
  mtext(q, 'ROAR', s.x + s.w / 2, s.y + 46, 40, null, { seed: 3619 });
  q.save(); q.beginPath(); q.rect(s.x, C.top, s.w, C.bot - C.top + 4); q.clip(); if (t >= MU_RAIL0) muRail(q, t, muRailY(t)); q.restore();
  const sk = t >= MU_FBACK && t < MU_FBACK + 0.45 ? 12 * Math.exp(-6 * (t - MU_FBACK)) * Math.sin(42 * (t - MU_FBACK)) : 0, [ix, iy, iw, ih] = C.inp;   // the box shakes "no"
  q.save(); q.translate(sk, 0); mshape(q, p => rrect(p, ix, iy, iw, ih, 20), '#FFFFFF', { seed: 3625, dx: 2, dy: 1, lw: 2.4 });
  const typed = t < MU_FSEND ? clamp((t - MU_FKEYS[0]) / (MU_FSEND - 0.05 - MU_FKEYS[0])) : t >= MU_FBACK ? 1 : 0;   // typed, sent (empty), back again
  if (typed > 0) muSquig(q, ix + 22, iy + ih / 2, MU_SQ[3].W, typed, 210, '#3E5560', 7);
  const cx = ix + 22 + (typed > 0 ? 210 * typed + 10 : 0); if (Math.floor(t * 2.5) % 2 === 0) { q.save(); q.fillStyle = PB.ink; q.fillRect(cx, iy + 10, 4, ih - 20); q.restore(); }
  q.restore(); const sp = t >= MU_FSEND && t < MU_FSEND + 0.12 ? 0.88 : 1, [bx, by] = C.send;
  mshape(q, p => p.arc(bx, by, 24 * sp, 0, 7), PB.lavender, { seed: 3626, dx: 1, dy: 1, lw: 2.4 });
  mshape(q, p => { p.moveTo(bx - 9 * sp, by - 11 * sp); p.lineTo(bx + 12 * sp, by); p.lineTo(bx - 9 * sp, by + 11 * sp); p.closePath(); }, '#FFFFFF', { seed: 3627, dx: 0, dy: 0, lw: 2 });
  muReq(q, t); }

// ---------- judge_25: the bench close (a wall, wood panels, the bench top across the lower frame; no courtroom established) ----------
const muW25 = wd('2025', muG - 0.1), muWJudge = wd('judge', muG), muWRef = wd('refuses', muG), muWThe2 = wd('the', muWRef[2] - 0.02), muWReq = wd('request', muG), muWHalt = wd('halt', muG);
const MU_JLOOK = muW25[2] + 0.08, MU_JUP = muWJudge[1], MU_JHI = MU_JUP + 0.24, MU_SLAM = muWThe2[2] + 0.02, MU_JDN = MU_SLAM - 0.1, MU_JLIFT = muWReq[1] - 0.04, MU_JSET = MU_JLIFT + 0.36, MU_JPUSH = muWHalt[1];
// the judge stands behind the bench (it hides him from the chest down); his right arm (0.285 H long) reaches every point below
const MU_JG = [900, 1070, 660], MU_BENCH = { back: 740, front: 872 }, MU_DOC = { x: 940, y: 806, w: 260, h: 150, k: 0.75 };
// the stamp's knob (his fist) through the beats: the stamp standing on the bench right of the request, in his hand; lifted beside his
// shoulder on "judge", a tremble while "refuses" is said; the slam (down first, then across, never past his face) puts the base's front
// edge on the request's DENIED spot; pressed; lifted on "request" and set back where it stood; then his open hand goes to the request's
// top edge and pushes it back across the bench on "halt"
const MU_HREST = [1156, 694], MU_HHIGH = [1130, 590], MU_HDOC = [940, MU_DOC.y + 31 * MU_DOC.k + 22 - 92], MU_HPUSH = [940, MU_DOC.y - MU_DOC.h * MU_DOC.k / 2 - 6];
function muStampHand(tc) { if (tc < MU_JUP) return [...MU_HREST, 0];
  if (tc < MU_JDN) { const u = E((tc - MU_JUP) / 0.24), tr = tc > MU_JHI ? 2.2 * Math.sin(tc * 70) : 0; return [lerp(MU_HREST[0], MU_HHIGH[0], u) + tr, lerp(MU_HREST[1], MU_HHIGH[1], u), 0]; }
  if (tc < MU_SLAM) { const u = clamp((tc - MU_JDN) / (MU_SLAM - MU_JDN)); return [lerp(MU_HHIGH[0], MU_HDOC[0], u * u), lerp(MU_HHIGH[1], MU_HDOC[1], u), 0]; }
  if (tc < MU_JLIFT) return [MU_HDOC[0], MU_HDOC[1] + 3 * Math.exp(-14 * (tc - MU_SLAM)), 1];
  const u = E((tc - MU_JLIFT) / (MU_JSET - MU_JLIFT)); return [lerp(MU_HDOC[0], MU_HREST[0], u), lerp(MU_HDOC[1], MU_HREST[1], u) - 50 * Math.sin(Math.PI * u), 0]; }
const muPushY = tc => tc < MU_JPUSH ? 0 : 40 * E(clamp((tc - MU_JPUSH) / 0.3));
// a big rubber stamp: (x, y) = the knob under the fist; the base's bottom 92 below it
function muStampTool(c, x, y, sq = 0) { mshape(c, q => q.rect(x - 80, y + 80 - sq, 160, 12), '#3A3A44', { seed: 3741, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => rrect(q, x - 74, y + 46 - sq, 148, 36, 6), PT.woodDk, { seed: 3742, dx: 2, dy: 1, lw: 3 }); mshape(c, q => q.rect(x - 9, y + 14, 18, 34 - sq), PT.wood, { seed: 3743, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => q.arc(x, y + 4, 20, 0, 7), PT.wood, { seed: 3744, dx: 1, dy: 1, lw: 2.8 }); }
// the publishers' request on the bench (blue cover + binder clip, as their complaint), in the bench top's plane; DENIED from the slam
function muRequest(c, t, dy = 0) { const { x, y, w, h, k } = MU_DOC; c.save(); c.translate(x, y + dy); c.scale(1, k);
  mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#FFFFFF', { seed: 3750, dx: 2, dy: 1, lw: 2.8 }); mshape(c, q => q.rect(-w / 2, -h / 2, w, 40), '#BFD7EA', { seed: 3751, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => q.rect(-56, -h / 2 + 8, 112, 24), '#FFFFFF', { seed: 3752, dx: 1, dy: 1, lw: 2 }); hair(c, q => { q.moveTo(-40, -h / 2 + 20); q.lineTo(40, -h / 2 + 20); }, 3753, { lw: 2.4 });
  hair(c, q => { for (let i = 0; i < 4; i++) { q.moveTo(-w / 2 + 28, -h / 2 + 62 + i * 20); q.lineTo(w / 2 - 28 - (i % 2) * 40, -h / 2 + 62 + i * 20); } }, 3754, { lw: 2 });
  mshape(c, q => { q.moveTo(-110, -h / 2 - 4); q.lineTo(-84, -h / 2 - 4); q.lineTo(-83, -h / 2 + 12); q.lineTo(-111, -h / 2 + 12); q.closePath(); }, '#2B2B2B', { seed: 3755, dx: 1, dy: 1, lw: 2 });
  if (t >= MU_SLAM) stamp(c, t, MU_SLAM - 0.12, 0, 31, 'DENIED', { size: 40, rot: -0.06, seed: 3756 });
  c.restore(); }
// reading the request (eyes down to it), eyes up to us in the pause after "2025," (brows up), a stern glare from the lift to the reveal
function muJudgeO(tc) { const [x, y, H] = MU_JG, o = { x, y, H, f: 1, look: tc < MU_JLOOK ? 0.3 : 0.5, expr: tc < MU_JLOOK ? 'deadpan' : tc < MU_JUP ? 'raised' : tc < MU_JLIFT + 0.3 ? 'muGlare' : 'deadpan', shadow: false };
  if (tc >= MU_JLOOK && tc < MU_JLOOK + 0.4) o.hop = -0.008 * H * Math.sin(Math.PI * (tc - MU_JLOOK) / 0.4);
  if (tc >= MU_SLAM && tc < MU_SLAM + 0.3) o.hop = (o.hop || 0) + 0.012 * H * Math.exp(-10 * (tc - MU_SLAM));   // the slam's weight goes through him
  if (tc >= MU_JSET) { const u = E(clamp((tc - MU_JSET) / (MU_JPUSH - MU_JSET))), hx = lerp(MU_HREST[0], MU_HPUSH[0], u), hy = lerp(MU_HREST[1], MU_HPUSH[1], u) - 40 * Math.sin(Math.PI * u);
    reachPose('muJgPush', o, 'r', [hx, hy + muPushY(tc)], 'open'); return { ...o, pose: 'muJgPush', pose2: 'muJgPush', pb: 1 }; }
  const [hx, hy] = muStampHand(tc); reachPose('muJgSt', o, 'r', [hx, hy], 'fist'); return { ...o, pose: 'muJgSt', pose2: 'muJgSt', pb: 1 }; }
function muCourt(c, t) { const tc = t >= MU_SLAM && twos(t) < MU_SLAM ? MU_SLAM : twos(t), { x0, x1, top } = ROOM, { back, front } = MU_BENCH; paperB(c, 3740); spiral(c);   // the slam lands on its sound, not on the next twos frame
  mshape(c, q => q.rect(x0, top, x1 - x0, back - top), '#F1E7D3', { seed: 3745, dx: 9 });                                      // a plain upper wall
  mshape(c, q => q.rect(x0, 470, x1 - x0, back - 470), PT.woodDk, { seed: 3746, dx: 6 });                                       // wood panels behind the bench
  hair(c, q => { for (let x = x0 + 40; x < x1 - 60; x += 150) q.rect(x, 500, 110, back - 530); }, 3747, { ink: '#8A5A2E', lw: 2.6 });
  mshape(c, q => { q.moveTo(x0, 470); q.lineTo(x1, 470); }, null, { seed: 3748, lw: 4 });
  const p = muJudgeO(tc); muPaint(c, 'muJg', p, tc, 'all', ['r']);
  mshape(c, q => { q.moveTo(230, back); q.lineTo(1690, back); q.lineTo(1740, front); q.lineTo(180, front); q.closePath(); }, PT.woodLt, { seed: 3760 });   // the bench top
  mshape(c, q => q.rect(180, front, 1560, 260), PT.wood, { seed: 3761 }); hair(c, q => { for (let x = 230; x < 1700; x += 300) q.rect(x, front + 34, 240, 200); }, 3762, { ink: PT.woodDk, lw: 2.6 });
  muRequest(c, t, muPushY(tc));
  PROPS.gavel(c, 600, 822, { s: 1.6, seed: 3765 });
  if (tc < MU_JSET) { const [hx, hy, pr] = muStampHand(tc); muStampTool(c, hx, hy, pr ? 4 : 0); } else muStampTool(c, ...MU_HREST);
  const d = t - MU_SLAM, ex = MU_HDOC[0], yb = MU_HDOC[1] + 92;                 // impact rays off both sides, out past the request's edges
  if (d >= 0 && d < 0.17) shoutLines(c, [[ex - 144, yb - 8, ex - 190, yb - 2], [ex - 140, yb - 40, ex - 180, yb - 62], [ex + 144, yb - 8, ex + 190, yb - 2], [ex + 140, yb - 40, ex + 180, yb - 62]], true, { lw: 5 });
  muPaint(c, 'muJg', p, tc, 'arms', ['r']); }

// ---------- case_wait: top-down on the mixing desk, three hands drumming their fingers ----------
const muWDur = wd('during', muH - 0.1), muWCase = wd('case', muH);
const MU_D0 = muWDur[1] + 0.04, MU_DUNI = muWCase[2] + 0.12, MU_DPER = 0.4, MU_DH = [[400, 'lw1', 0], [720, 'lw2', 0.13], [1040, 'lw3', 0.26]], MU_DY = 500, MU_HS = 1.7;   // hands at 1.7x: the fingers read
// each hand's ripples (pinky -> index, a tap every 0.06 s), offset hand to hand; all three slap flat together once in the gap after "case."
const MU_RIP = MU_DH.map(([, , off]) => { const r = []; for (let s = MU_D0 + off; s < muI - 0.25; s += MU_DPER) if (Math.abs(s - MU_DUNI) > 0.2) r.push(s); return r; });
const muLift = (tc, h, j) => { let l = 0; for (const s of MU_RIP[h]) { const tt = s + j * 0.06, d = tt - tc; if (d > -0.05 && d < 0.1) l = Math.max(l, d >= 0 ? 1 - d / 0.1 : 1 + d / 0.05); } return clamp(l); };
// an arm seen from above (trust's trArm / Part 2's ggTopArm, with drumming fingers): hand at (hx, hy), the sleeve off toward ang;
// lift[j] 0..1 lifts finger j (index first); pal = 1 lifts the whole palm (the slap)
function muTopArm(c, k, hx, hy, ang, lift, pal, seed, side = 1) { const P = CAST[k], s = MU_HS, ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36 * s, wy = hy + uy * 36 * s, L = 1300, w0 = 40 * s, w1 = 54 * s;
  if (pal > 0) { c.save(); c.globalAlpha = 0.18 * pal; c.fillStyle = '#000'; c.beginPath(); c.ellipse(hx + 10, hy + 14, 52 * s, 40 * s, ang, 0, 7); c.fill(); c.restore(); }
  c.save(); c.translate(hx, hy); c.scale(1 + 0.08 * pal, 1 + 0.08 * pal); c.translate(-hx, -hy);
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * 10 * s + nx * w0, wy + uy * 10 * s + ny * w0); q.lineTo(wx + ux * 10 * s - nx * w0, wy + uy * 10 * s - ny * w0); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, '#FFFFFF', { seed: seed + 9, dx: 1, dy: 1, lw: 2.4 });   // the shirt cuff
  [21, 7, -7, -21].map(d => d * side).forEach((d, j) => { const L0 = [42, 46, 42, 32][j] * s, len = L0 * (1 - 0.45 * lift[j]), bx = hx + fx * 22 * s + nx * d * s, by = hy + fy * 22 * s + ny * d * s, fw = 1 + 0.18 * lift[j];
    if (lift[j] > 0.05) { c.save(); c.globalAlpha = 0.22 * lift[j]; c.fillStyle = '#000'; c.beginPath(); c.ellipse(bx + fx * L0 + 6, by + fy * L0 + 8, 9 * s, 7 * s, 0, 0, 7); c.fill(); c.restore(); }   // the lifted tip's shadow on the desk
    mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8 * s * fw, 7 * s * fw), lift[j] > 0.3 ? hexMix(P.skin, '#FFFFFF', 0.16) : P.skin, { seed: seed + 5 + j, dx: 1, dy: 1, lw: 2.4 }); });
  mshape(c, q => q.ellipse(hx, hy, 40 * s, 34 * s, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });
  mshape(c, q => q.ellipse(hx - nx * 34 * s * side + fx * 8 * s, hy - ny * 34 * s * side + fy * 8 * s, 15 * s, 10 * s, ang - 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 });
  c.restore(); }
function muTopDesk(c, t) { const tc = twos(t); paperB(c, 3770); spiral(c); const r = rng(3771);
  mshape(c, q => q.rect(60, 40, 1800, 300), '#E9D7B9', { seed: 3769, dx: 6 });                                                      // the studio floor beyond the desk (their side)
  c.save(); c.strokeStyle = 'rgba(120,90,60,0.35)'; c.lineWidth = 3; for (let y = 90; y < 330; y += 58) { c.beginPath(); c.moveTo(60, y); c.lineTo(1860, y); c.stroke(); } c.restore();
  mshape(c, q => rrect(q, 110, 320, 1700, 660, 18), PT.slate, { seed: 3772, dx: 9 });                                              // the console seen from above
  mshape(c, q => q.rect(110, 320, 1700, 76), '#3A3A46', { seed: 3773, dx: 4 });                                                     // its meter strip (the far side)
  c.save(); for (let x = 170; x < 1760; x += 72) { for (let i = 0; i < 4; i++) { c.fillStyle = i < 2 ? PB.mint : i < 3 ? PB.marigold : PB.coral; c.fillRect(x - 14 + i * 8, 352, 6, 18); }
    for (const [yy, col] of [[432, PB.coral], [478, PB.mint]]) { c.fillStyle = '#2E2E36'; c.beginPath(); c.arc(x, yy, 15, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, yy, 9, 0, 7); c.fill(); }
    c.fillStyle = '#2E2E36'; c.fillRect(x - 4, 650, 8, 220); c.fillStyle = '#FFFFFF'; c.fillRect(x - 15, 666 + r() * 160, 30, 16); } c.restore();
  mshape(c, q => q.rect(110, 900, 1700, 80), PT.woodDk, { seed: 3774, dx: 4 });                                                     // the padded front rail
  c.save(); c.translate(560, 752); c.rotate(-0.07); mshape(c, q => q.rect(-150, -110, 300, 220), '#BFD7EA', { seed: 3775, dx: 3, dy: 2, lw: 3 });   // the complaint, from above
  mshape(c, q => q.rect(-80, -70, 160, 44), '#FFFFFF', { seed: 3776, dx: 1, dy: 1, lw: 2.2 }); hair(c, q => { q.moveTo(-60, -48); q.lineTo(60, -48); }, 3777, { lw: 2.4 });
  mshape(c, q => q.rect(-120, -122, 34, 26), '#2B2B2B', { seed: 3778, dx: 1, dy: 1, lw: 2 }); c.restore();
  const slap = h => { const d = tc - (MU_DUNI + h * 0.02); return d > -0.14 && d < 0 ? 1 + d / 0.14 : d >= 0 && d < 0.06 ? 1 - d / 0.06 : 0; };
  MU_DH.forEach(([x, k], h) => { const lift = [0, 1, 2, 3].map(j => muLift(tc, h, 3 - j)), pl = slap(h);
    muTopArm(c, k, x + (h - 1) * 6, MU_DY - 26 * pl, -Math.PI / 2 + (h - 1) * 0.05, lift, pl, 3780 + h * 12, 1);
    [0, 1, 2, 3].forEach(j => { const tt = MU_RIP[h].map(s => s + (3 - j) * 0.06).find(s => tc >= s && tc < s + 0.08); if (tt == null) return; const fxp = x + (h - 1) * 6 + [21, 7, -7, -21][j] * MU_HS, fyp = MU_DY + 22 * MU_HS + [42, 46, 42, 32][j] * MU_HS;
      shoutLines(c, [[fxp - 14, fyp + 8, fxp - 24, fyp + 16], [fxp + 14, fyp + 8, fxp + 24, fyp + 16]], true, { lw: 3 }); }); }); }

// ---------- case_file: the pile grows ----------
const muWStill = wd('still', muI - 0.6), muWGoing = wd('going', muI);
const MU_CFX = 840, MU_CFY = 860, MU_CFS = 1.8;                                  // the complaint on the desk, 1.8x (an insert at page scale)
// the filings that land on it: [landing time, front height, backing colour]: the first right after "later,", one in the pause before
// "it's", one on "going", the heaviest in the pause after "going.", a thin last one as the view holds
const MU_PILE = [[muI + 0.12, 26, '#F3E3C0'], [muWStill[1] - 0.2, 34, '#BFD7EA'], [muWGoing[1] + 0.12, 22, '#CFEBDD'], [muWGoing[2] + 0.06, 38, '#BFD7EA'], [muWGoing[2] + 0.48, 18, '#F3E3C0']];
const MU_FALL = 0.22;
function muFilePage(c, t) { const tc = twos(t); muWallDesk(c, t, 3790, { foamR: 1720 });
  let yb = MU_CFY, sq = 1; for (const [tl] of MU_PILE) { const d = t - tl; if (d >= 0 && d < 0.4) sq = Math.min(sq, 1 - 0.05 * Math.exp(-10 * d) * Math.cos(16 * d)); }
  muStack(c, MU_CFX, yb, sq, 3500, { s: MU_CFS }); stamp(c, t, -100, MU_CFX, yb - MU_F * MU_CFS / 2, 'LAWSUIT', { size: 72, rot: -0.1, seed: 3520 });
  yb -= MU_F * MU_CFS * sq;
  MU_PILE.forEach(([tl, F, col], i) => { const d = t - tl; if (d < -MU_FALL) return;            // on ones: each filing lands on its thump
    if (d < 0) { const u = 1 + d / MU_FALL; muStack(c, MU_CFX + 18 * (1 - u), yb - 760 * (1 - u * u), 1, 3800 + i * 10, { s: MU_CFS, F, cover: col, rot: 0.09 * (1 - u) * (i % 2 ? -1 : 1) }); return; }
    const s2 = d < 0.3 ? 1 - 0.12 * Math.exp(-12 * d) * Math.cos(20 * d) : 1; muStack(c, MU_CFX + (i % 2 ? 6 : -5), yb, s2, 3800 + i * 10, { s: MU_CFS, F, cover: col });
    if (d < 0.35) { const k = d / 0.35; c.save(); c.globalAlpha = 0.5 * (1 - k); c.fillStyle = '#EDE6D6'; for (const sg of [-1, 1]) for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(MU_CFX + sg * (MU_HW * MU_CFS + 8 + 40 * k + j * 18), yb - 8 - j * 9 - 14 * k, 9 + 14 * k - j * 2, 0, 7); c.fill(); } c.restore(); }
    yb -= F * MU_CFS * s2; }); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // the whole studio, pushing in toward the desk; a jolt on the thud. OCTOBER 2023 on the clear wall under the booth window.
  studio_wide: { mv: { a: [1.0, 960, 540], b: [1.4, 900, 584], hits: [[MU_THUD, 10]] }, ppl: muPpl,
    draw: (c, t) => { muRoom(c, t); swipeLabel(c, t, muWOct[1] + 0.02, 268, 668, 'OCTOBER 2023', { size: 46, seed: 3540 }); } },
  // medium on the three (heads to the desk front, the gold records out at the top), a slow rise; tags on the desk's flat front
  studio_lawyers: { mv: { a: [2.12, 1060, 645], b: [2.2, 1060, 632] }, ppl: muPpl,
    draw: (c, t) => { muRoom(c, t); swipeLabel(c, t, muWMusic + 0.02, 668, 850, 'MUSIC PUBLISHERS', { size: 34, seed: 3542 });
      arrowTag(c, t, muWUni[1] + 0.02, [1122, 840], [1052, 652], 'UNIVERSAL', { size: 30, seed: 3544 }); } },
  // the laptop close-up, handheld; KATY PERRY on the wall above it, pointing at the title bar
  laptop: { mv: MOVE.hand([1.42, 1000, 540], { hand: 1.4 }),
    draw: (c, t) => { muLapPage(c, t); arrowTag(c, t, MU_TAGK, [690, 236], [936, 356], 'KATY PERRY', { size: 32, seed: 3550 }); } },
  // tighter on the reply's lines, a slow rise; the circle, and its second loop on "lyrics."
  blur_lines: { mv: { a: [1.8, 1000, 598], b: [1.86, 1000, 594] },
    draw: (c, t) => { muLapPage(c, t); circleOn(c, t, MU_CIRC, MU_CC[0], MU_CC[1], MU_CC[2], MU_CC[3], { dur: 0.55, lw: 7, seed: 3560 });
      circleOn(c, t, MU_CIRC2, MU_CC[0] + 4, MU_CC[1] - 2, MU_CC[2] + 16, MU_CC[3] + 12, { dur: 0.5, lw: 6, seed: 3563 }); } },
  // v2.3: the studio later, a full two-shot (z 1.61, handheld): Anthropic's lawyer on the left spot, the three behind the desk, all wholly in
  // (heads kept under the counter's corner); her card swings up and flips on "allowed"
  fair_use: { mv: MOVE.hand([1.613, 840, 640], { hand: 1.3 }), ppl: () => [P2(...MU_AL, 'muAl'), ...muPpl()],
    draw: (c, t) => muStudioLater(c, t, { lw: muLwFU, near: cc => muAlDraw(cc, t) }) },
  // the laptop close-up again (z 1.5, handheld, a jolt on the clank); GUARDRAILS on the wall above the screen, pointing at the rail
  filter: { mv: MOVE.hand([1.5, 1000, 560], { hand: 1.4, hits: [[MU_FHIT, 6]] }),
    draw: (c, t) => { muLapPage(c, t, muChatF); arrowTag(c, t, MU_GTAG, [690, 262], [760, MU_RY - 30], 'GUARDRAILS', { size: 32, seed: 3736 }); } },
  // the judge's bench close, a low angle kept level (looking up at the bench), a jolt on the slam; 2025 on the plain upper wall
  judge_25: { mv: { ...LEVEL.low([1.6, 960, 610]), hits: [[MU_SLAM, 12]] }, ppl: () => [P2(...MU_JG, 'muJg')],
    draw: (c, t) => { muCourt(c, t); swipeLabel(c, t, muW25[1] + 0.02, 480, 380, '2025', { size: 46, seed: 3747 }); } },
  // top-down on the desk, a slow pan across the three drumming hands (lw1 -> lw3), kept left of the counter's corner
  case_wait: { mv: MOVE.hand([1.6, 860, 540], { hand: 1.3 }), draw: (c, t) => muTopDesk(c, t) },
  // the complaint's pile on the desk, left of centre; the camera eases back and up as it grows (never below the desk's front edge);
  // STILL OPEN · 2026 on the clear wall right of it on "still"
  case_file: { mv: { a: [1.8, 1000, 626], b: [1.42, 980, 548] },
    draw: (c, t) => { muFilePage(c, t); swipeLabel(c, t, muWStill[1] + 0.02, 1062, 470, 'STILL OPEN · 2026', { size: 40, seed: 3795 }); } } });

// ---------- sounds (no bed: a sound-proofed studio). One per visible action; library sounds, levels as Part 2's blocks ----------
// BIG BEAT: the complaint lands on the desk at MU_THUD (~63.36 s, in the pause after "trouble."): anchor 'wood-hard-hit' (the contact,
// a 5 ms attack), body 'impact-blow' (weight; sub-heavy, so it rides on the transient), a 'quick-swoosh-accent' swell 0.07 s before
// (the slam down), tails: the pages' flutter and the laptop's clack as it lands from its hop; then the LAWSUIT stamp 0.24 s later.
EVENT_BLOCKS.push((add, ev, S) => {
  // studio_wide: the date, the hoist (the others glance at it), the heave, THE THUD, the stamp, arms folded
  add(muWOct[1] + 0.02, S.badge, -14); add(MU_HOIST, 'sweep-small', -24); add(MU_HOIST + 0.06, 'paper-flick', -22);
  add(MU_HEAVE + 0.02, 'quick-swoosh-accent', -22); add(MU_HEAVE + 0.04, 'paper-flick', -22);
  add(MU_THUD - 0.07, 'quick-swoosh-accent', -16); add(MU_THUD, 'wood-hard-hit', -3); add(MU_THUD, 'impact-blow', -9); add(MU_THUD + 0.03, 'paper-flick', -20);
  add(MU_THUD + 0.2, 'key-single', -20); add(MU_STAMP + 0.12, S.stamp, -8); add(MU_FOLD, 'sweep-small', -28);
  // studio_lawyers: the tag, chins up, UNIVERSAL + her nod, the lean-in glare on "sue", the hmph (gap), the laptop's ping, eyes to it
  add(muWMusic + 0.02, S.badge, -14); add(MU_CHIN, 'sweep-small', -30);
  add(muWUni[1] + 0.02, S.write, -16); add(muWUni[1] + 0.14, S.badge, -14); add(muWUni[1] + 0.1, 'sweep-small', -32);
  add(MU_GLARE, 'quick-swoosh-accent', -22); ev.push(...voxEvents(MU_R.lw3, 'm')); add(muWSue[2] + 0.06, 'sweep-small', -30);
  add(MU_PING, 'message-pop', muLv('message-pop', -24)); add(MU_LOOK, 'quick-swoosh-accent', -30);
  // laptop: three key taps, the request sent (pop), KATY PERRY, ROAR writes on, then a soft tick per streamed line (also in blur_lines)
  MU_KEYS.forEach(k => add(k, 'key-single', -26)); add(MU_SEND, 'message-pop', muLv('message-pop', -24));
  add(MU_TAGK, S.write, -16); add(MU_TAGK + 0.12, S.badge, -14); add(MU_TITLE, S.write, -16);
  MU_LT.forEach(x => add(x, 'typewriter-soft', -27));
  // blur_lines: the circle, its second loop on "lyrics." (the stream's ticks run on to the second "lyrics", above)
  add(MU_CIRC, S.write, -14); add(MU_CIRC2, S.write, -16);
});
// v2.3 views. BIG BEAT of the new views: the DENIED stamp slams onto the publishers' request at MU_SLAM (~111.34 s), in the 0.15 s gap
// between "the" and "publishers'" (the line has no longer pause after "refuses"): anchor 'wood-hard-hit' (the contact), body 'stamp-thud'
// + 'impact-blow' (weight), a 'quick-swoosh-accent' on the slam down 0.1 s before, the camera jolt; the peel as it lifts on "request".
EVENT_BLOCKS.push((add, ev, S) => {
  // fair_use: the card swings up and flips, the three rock back, two jabs, lw1's hmph (the gap after "law."), her nod on "agrees"
  add(MU_CARD, 'quick-swoosh-accent', -20); add(MU_CARD + 0.1, 'paper-flick', -18); add(MU_CARDUP, 'sweep-small', -30);
  MU_JAB.forEach(j => add(j + 0.02, 'paper-flick', -22)); ev.push(...voxEvents([['hmph', MU_HMPH, {}]], 'm')); add(MU_HMPH + 0.06, 'sweep-small', -30);
  add(MU_NOD + 0.05, 'sweep-small', -30);
  // filter: the rail drops and clanks home, GUARDRAILS, three key taps, sent, the hit on the rail, back into the box, the box shakes
  add(MU_RAIL0, 'quick-swoosh-accent', -24); add(MU_RAILIN, 'gear-metal-lock', -16); add(MU_GTAG, S.write, -16); add(MU_GTAG + 0.12, S.badge, -14);
  MU_FKEYS.forEach(k => add(k, 'key-single', -26)); add(MU_FSEND, 'message-pop', muLv('message-pop', -24));
  add(MU_FHIT, 'metal-tap-pin', -10); add(MU_FHIT + 0.03, 'quick-swoosh-accent', -28); add(MU_FBACK, 'sweep-small', -24);
  // judge_25: 2025, eyes up, the stamp lifted, THE SLAM, the peel, set down, the request pushed back
  add(muW25[1] + 0.02, S.badge, -14); add(MU_JLOOK, 'sweep-small', -30); add(MU_JUP, 'quick-swoosh-accent', -24);
  add(MU_SLAM - 0.1, 'quick-swoosh-accent', -16); add(MU_SLAM, 'wood-hard-hit', -3); add(MU_SLAM, 'stamp-thud', -6); add(MU_SLAM, 'impact-blow', -10);
  add(MU_JLIFT, 'paper-flick', -20); add(MU_JSET, 'wood-hard-hit', -24); add(MU_JPUSH, 'paper-slide', -20);
  // case_wait: every finger tap of the drumming (a dry click), the flat slap together in the gap
  MU_RIP.forEach(rs => rs.forEach(s => [0, 1, 2, 3].forEach(j => add(s + j * 0.06, 'typewriter-click', -30))));
  add(MU_DUNI, 'wood-hard-hit', -22);
  // case_file: each filing falls in and thumps down (the heaviest in the pause after "going."), STILL OPEN · 2026
  MU_PILE.forEach(([tl, F], i) => { add(Math.max(tl - MU_FALL, muI + 0.04), 'quick-swoosh-accent', -32); add(tl, 'paper-page-big', -18); add(tl + 0.01, 'drum-impact-subtle', F >= 38 ? -18 : -26); });
  add(muWStill[1] + 0.02, S.badge, -14);
});
