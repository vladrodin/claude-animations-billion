// Part 3 block B: RENT (hall_empty .. rent_sign), the server hall, SPRING 2023 (script shot a3_amazon, its first three lines; {aim: awe}).
// Edit ONLY this file for these views. Light; no background gag (dense inserts); the worker's emotion sounds only in the narration's gaps.
// Cause -> effect, every beat on Kai's voice (T / wd / V0 / V1 only):
//   hall_empty   the wide hall, nearly empty: two racks, dashed outlines where the rest should stand. A worker (wk1) pushes a third rack
//                along the wall and parks it in slot 3 (clunk, on "raising"): the hall is now the place's own `racks: 0.3`. He steps back,
//                turns to look down the long row of empty slots and scratches his head ("hmm" in the gap after "money?").
//   rule_door    close on the roller door from a little below: on "rule" Part 1's margin note MORE DATA + MORE CHIPS = BETTER AI (the same
//                coral words, on a sheet) slaps onto the door (jolt), two tape strips; in the gap after "again." MORE CHIPS gets circled;
//                SPRING 2023 pops on the wall on "spring"; a draft under the door flaps the note's loose corner.
//   deck         the wide hall: a stapled slide deck flutters down; the host pops up LEFT (B), reaches up and catches it, then holds it up
//                beside his face, whispering (the deck's cover: ANTHROPIC); LEAKED TO TECHCRUNCH · TECH NEWS SITE points at it on "pitch".
//   deck_slide   insert, the deck in hand: the cover flips over on "says"; slide 2: NEXT MODEL writes on "next", a small brain doodle and
//                on "needs" a big coral brain pops beside it with an arrow (the next model is much bigger).
//   chips        insert on the hall floor: a crate stencilled CHIPS tips over; chips pour out like coins and heap up (10,000s on
//                "thousands"); in the gap after "chips." one chip rolls out on its edge, spins like a coin and falls flat.
//   meter        insert, an electricity-style meter on the hall wall: its disc spins faster and faster, the dollar wheels race to
//                $0,999,999,999, slowing left to right, and hold; on "dollars" they roll over one by one to $1,000,000,000 (clunk + ding,
//                jolt) and stay locked; ~$1B on "billion"; the disc keeps spinning.
//   calendar_18  a tear-off calendar on the hall wall: from "eighteen" its pages (APR .. SEP) tear off one after another and fly away
//                (18 MONTHS slaps on), OCT is left; the calendar swings on its nail in the pause after the frenzy.
//   rent_sign    the wide hall, right side: the host as an A corner LEFT, deadpan, presents the hall on "computing"; in the pause after
//                "rent." the RENT DUE sign SLAMS onto the wall above the roller door (THE BIG BEAT: jolt); the worker flinches and looks up
//                at it; the host points at it, then cringes on "the rent keeps going up"; GOING UP slaps on beside the sign; the worker
//                sighs in the pause after "up." Hard cut to block C (months later, same hall).
const rnA = V0('hall_empty'), rnR = V0('rule_door'), rnD = V0('deck'), rnS = V0('deck_slide'), rnC = V0('chips'), rnM = V0('meter'), rnK = V0('calendar_18'), rnN = V0('rent_sign'), rnZ = V1('rent_sign');
const rnLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                       // a sound levelled by its measured loudness (p2_window.js wnLv)
const rnWRaise = wd('raising', rnA), rnWMoney = wd('money', rnA);
const rnWRule = wd('rule', rnR - 0.05), rnWAgain = wd('again', rnR - 0.05), rnWSpring = wd('spring', rnR), rnWNews = wd('news', rnR);
const rnWAnth = wd('Anthropic', rnD - 0.05), rnWPitch = wd('pitch', rnD);
const rnWSays = wd('says', rnS - 0.05), rnWNext = wd('next', rnS), rnWNeeds = wd('needs', rnS);
const rnWThou = wd('thousands', rnC - 0.2), rnWChips = wd('chips', rnC), rnWBillWord = wd('bill', rnWChips[2]);
const rnWBillion = wd('billion', rnM), rnWDoll = wd('dollars', rnM), rnWOver = wd('over', rnM);
const rnWEight = wd('eighteen', rnK - 0.05), rnWMonths = wd('months', rnK), rnWAI = wd('AI', rnK);
const rnWRent = wd('rent', rnN), rnTCringe = T('a3_amazon', 'the rent keeps going up'), rnWGoing = wd('going', rnTCringe), rnWUp = wd('up', rnWGoing[1]);

// ---------- the hall (places.js serverhall): racks 0.3 = slots 0-2 filled, 7 dashed empty slots; roller door shut; no walkers ----------
const RN_SLOT = i => 110 + i * 136;                                       // the place's rack slots (x of each 116 x 410 rack at y 330)
const RN_HALL = { extras: false, door: 0 };
// people and my props drawn over the place, clipped to the room (nobody shows on the page margin)
// main chat 27 Nov (whole-act sheet): the place's own hallSign (200 x 60, 26 px words) read too small for the act's key picture, so
// 'RENT DUE' is drawn here, bigger (RN_SIGN: 300 x 110, 50 px), in the same spot above the roller door; block C passes hallSign: 'RENT DUE' too.
const RN_SIGN = { x: 1540, y: 212, w: 300, h: 110, size: 50 };
function rnSignShape(q) { const S = RN_SIGN; mshape(q, p => p.rect(S.x, S.y, S.w, S.h), '#FFFFFF', { seed: 1852, dx: 3, dy: 2 });
  mshape(q, p => p.rect(S.x + 10, S.y + 10, S.w - 20, S.h - 20), null, { seed: 1854, lw: 2.4, ink: PB.coral });
  mtext(q, 'RENT DUE', S.x + S.w / 2, S.y + S.h / 2 + S.size * 0.36, S.size, PB.coral, { seed: 1853 }); }
const rnHall = (c, t, o, far, near) => { const big = o.hallSign === 'RENT DUE';
  drawPlace(c, 'serverhall', t, placeO({ ...RN_HALL, ...o, ...(big ? { hallSign: null } : {}) }, { hallSign: null }),
  { far: cc => { if (big && R_().words) rnSignShape(cc); panelClip(cc, () => far && far(cc)); }, near: cc => panelClip(cc, () => near && near(cc)) }); };

// ---------- the rule note on the roller door (block C draws it too: rnRuleNote(c, t, { open }) moves it up with the door) ----------
// Part 1's margin note (p1_lab.js marginNote: coral marker, MORE DATA + MORE CHIPS = BETTER AI) on a sheet, taped at its two top corners
const RN_NOTE = { x: 1690, y: 497, w: 214, h: 158, lines: ['MORE DATA +', 'MORE CHIPS =', 'BETTER AI'], size: 26 };
const rnTSlapN = rnWRule[1] + 0.02, rnTTape = [rnTSlapN + 0.13, rnTSlapN + 0.27], rnTCirc = rnWAgain[2] + 0.14;
const rnTFlap = [rnWNews[1] + 0.04], rnTSpring = rnWSpring[1] + 0.02;
const rnFlapAt = t => rnTFlap.reduce((m, tf) => { const d = t - tf; return d < 0 || d > 1.1 ? m : Math.max(m, Math.abs(Math.sin(d * 13)) * Math.exp(-3.2 * d)); }, 0);
// o.open: the roller door's open fraction (block C: the slats carry the note up into the drum); o.at: the slap time (default: already up)
function rnRuleNote(c, t, o = {}) { const N = RN_NOTE, at = o.at ?? -1e9, d = t - at; if (d < -0.07) return;
  const s = d < 0 ? lerp(1.35, 1, Math.pow(clamp((d + 0.07) / 0.07), 2)) : kick(d), rot = d < 0 ? 0.07 : -0.025, fl = rnFlapAt(t), op = clamp(o.open || 0);
  c.save(); c.beginPath(); c.rect(1560, 370, 260, 370 * (1 - op)); c.clip(); c.translate(N.x, N.y - 370 * op); c.rotate(rot); c.scale(s, s);
  const w = N.w / 2, h = N.h / 2, cx = w - 44 * fl, cy = h - 40 * fl;
  mshape(c, q => { q.moveTo(-w, -h); q.lineTo(w, -h); q.lineTo(w, cy); q.lineTo(cx, h); q.lineTo(-w, h); q.closePath(); }, '#FFFFFF', { seed: 3601, dx: 2, dy: 1, lw: 2.6 });
  if (fl > 0.04) mshape(c, q => { q.moveTo(w, cy); q.lineTo(cx, h); q.lineTo(w - 30 * fl, h - 28 * fl); q.closePath(); }, '#E9E2D2', { seed: 3602, dx: 1, dy: 1, lw: 2 });
  if (R_().words) N.lines.forEach((L, i) => mtext(c, L, 0, -h + 44 + i * 40, N.size, PB.coral, { seed: 3603 + i }));
  if (R_().words) circleOn(c, t, o.circ ?? (o.at == null ? -1e9 : 1e9), 0, -h + 44 + 40 - 9, 96, 22, { lw: 4, col: PB.teal, seed: 3607 });     // MORE CHIPS, circled
  [[-w + 14, -h + 2, -0.55, rnTTape[0]], [w - 14, -h + 2, 0.55, rnTTape[1]]].forEach(([x, y, a, tt]) => { const e = t - (o.at == null ? -1e9 : tt); if (e < 0) return;
    const k = e < 0.06 ? lerp(1.4, 1, e / 0.06) : 1; c.save(); c.translate(x, y); c.rotate(a); c.scale(k, k); c.globalAlpha = 0.85;
    mshape(c, q => q.rect(-36, -11, 72, 22), PB.marigold, { seed: 3608 + (a > 0 ? 1 : 0), dx: 1, dy: 1, lw: 1.6 }); c.restore(); });
  c.restore(); }

// ---------- the RENT DUE sign: slams on (rent_sign), then IS the place's own hallSign 'RENT DUE' (block C: hallSign: 'RENT DUE') ----------
const rnTSlam = wd('rent', rnN)[2] + 0.35, RN_SIGN_OK = rnTSlam + 0.45;
function rnRentSign(c, t) { const d = t - rnTSlam; if (d < -0.08 || t >= RN_SIGN_OK || !R_().words) return;
  const s = d < 0 ? lerp(1.9, 1, Math.pow(clamp((d + 0.08) / 0.08), 2)) : kick(d), r = d < 0 ? -0.12 * (-d / 0.08) : 0.04 * Math.exp(-10 * d) * Math.sin(30 * d);
  const SX = RN_SIGN.x + RN_SIGN.w / 2, SY = RN_SIGN.y + RN_SIGN.h / 2;
  at(c, SX, SY, 1, q => { q.rotate(r); q.scale(s, s); q.translate(-SX, -SY); rnSignShape(q); });   // = rnHall's settled sign
  if (d >= 0 && d < 0.26) { const g = pop(d / 0.12); shoutLines(c, [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2 + 0.2, r0 = 170 * g, r1 = 170 + 44 * g;
    return [SX + Math.cos(a) * r0, SY + Math.sin(a) * r0 * 0.5, SX + Math.cos(a) * r1, SY + Math.sin(a) * r1 * 0.5]; }), true, { lw: 5 }); } }
const rnSignO = t => t >= RN_SIGN_OK ? { hallSign: 'RENT DUE' } : {};

// ---------- the worker (wk1, marigold tee, coral cap) ----------
const RN_WY = 795, RN_WH = 372;
// hall_empty: he pushes the third rack along the wall from slot ~3.6 into slot 3 (index 2), parks it on "raising", steps back, turns to
// the empty row and scratches his head
const rnPark = rnWRaise[1] + 0.05, rnBack = rnPark + 0.22, rnTurn = rnPark + 0.55, rnScratch = rnWMoney[2] + 0.01;
const RN_RACK0 = 600, RN_RACK1 = RN_SLOT(2);
const rnRackX = t => lerp(RN_RACK0, RN_RACK1, Math.sin(clamp((t - rnA) / (rnPark - rnA)) * Math.PI / 2));
const rnRack = (c, t, x) => PROPS.serverRack(c, x, 330, 116, 410, t, { seed: 1810 + 2 * 3 });   // = the place's own rack in slot 3
// both hands flat on the rack's right side, leaning into it (rot < 0 tips his top toward the rack); RN_PD: his feet from the rack's edge
POSE.rnPushR = { ...POSE.hang }; const RN_PD = 84, RN_LEAN = -0.12;
const rnPushPose = (rx, o) => { reachPose('rnPushL', o, 'l', [rx + 113, RN_WY - 0.5 * RN_WH], 'open'); reachPose('rnPushR', o, 'r', [rx + 83, RN_WY - 0.44 * RN_WH], 'open'); POSE.rnPushR.l = POSE.rnPushL.l; };
const RN_WK1R = [['scratch', rnScratch, { voice: 'm' }]];
function rnWk1A(t) { const tc = twos(t), rx = rnRackX(tc), base = { y: RN_WY, H: RN_WH, look: 0.2 };
  if (tc < rnBack) { const x = rx + 116 + RN_PD, ph = (RN_RACK0 - rx) / (RN_WH * 0.45) * Math.PI, moving = tc < rnPark, o = { ...base, x, f: -1, walk: moving ? ph : null,
      hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * RN_WH : 0, rot: moving ? RN_LEAN + 0.015 * Math.sin(ph) : RN_LEAN };
    rnPushPose(rx, o);
    return { ...o, expr: tc < rnPark ? 'cringe' : 'deadpan', pose: 'rnPushR', pose2: 'rnPushR', pb: 1 }; }
  const x0 = RN_RACK1 + 116 + RN_PD, st = E((tc - rnBack) / 0.2), x = x0 + 70 * st; rnPushPose(RN_RACK1, { ...base, x: x0, f: -1, rot: RN_LEAN });   // his hands as they were on the parked rack
  return { ...base, x, rot: RN_LEAN * (1 - st), hop: -Math.sin(st * Math.PI) * 9, ...turnAt(tc, rnTurn, -1, 1, 0.85), look: tc < rnTurn ? 0.2 : 0.85, ...act([[0, 'deadpan', 'rnPushR'], [rnBack, 'deadpan', 'hang']], tc) }; }
const rnWk1APos = t => { const tc = twos(t); return tc < rnBack ? rnRackX(tc) + 116 + RN_PD : RN_RACK1 + 116 + RN_PD + 70 * E((tc - rnBack) / 0.2); };
// deck / rent_sign: 4 s later he stands further down the row (x 1120), hands on hips, looking at the empty slots toward the door
const RN_WK1B = [1120, RN_WY, RN_WH];
const rnTFlinch = rnTSlam + 0.03, rnTWorry = Math.max(rnWUp[2] - 0.06, rnTCringe + 0.6);
const RN_WK1R2 = [['flinch', rnTFlinch, { vox: false }], ['raise', rnTFlinch + 0.5, { vox: false }], ['worry', rnTWorry, { vox: 'vox-sigh' }]];
function rnWk1B(t, signed) { const tc = twos(t), o = { x: RN_WK1B[0], y: RN_WY, H: RN_WH, f: 1, look: 0.8 };
  if (!signed) return { ...o, ...busy('glance', tc, 31, RN_WH), ...act([[0, 'deadpan', 'hips']], tc) };
  return { ...o, look: tc >= rnTFlinch ? 0.95 : 0.8, ...act([[0, 'deadpan', 'hips'], [rnTFlinch + 0.2, 'raised', 'hang']], tc) }; }

// ---------- deck: the slide deck (a stapled stack; the cover reads ANTHROPIC), fluttering down into the host's fist ----------
// (x, y) = its centre, w x h, rot; o.page: 'cover' | 'next' (slide 2), o.t / o.big (slide 2's big brain)
function rnDeckCard(c, x, y, w, h, rot, o = {}) { c.save(); c.translate(x, y); c.rotate(rot); if (o.sy != null) c.scale(1, o.sy);
  const lw = Math.max(2.4, w / 280);
  if (!o.single) for (const [dx, dy, col, sd] of [[w * 0.03, h * 0.04, '#E9E2D2', 3611], [w * 0.015, h * 0.02, '#F4EFE4', 3612]]) mshape(c, q => q.rect(-w / 2 + dx, -h / 2 + dy, w, h), col, { seed: sd, dx: 2, dy: 1, lw });
  mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#FFFFFF', { seed: 3613, dx: 2, dy: 1, lw });
  mshape(c, q => q.rect(-w / 2, -h / 2, w, h * 0.2), PB.lavender, { seed: 3614, dx: 2, dy: 1, lw });
  if ((o.page || 'cover') === 'cover') { if (R_().words) mtext(c, 'ANTHROPIC', 0, h * 0.08, h * 0.17, null, { seed: 3615 });
    for (let i = 0; i < 2; i++) hair(c, q => { q.moveTo(-w * 0.26, h * (0.24 + i * 0.12)); q.lineTo(w * (0.26 - i * 0.14), h * (0.24 + i * 0.12)); }, 3616 + i, { lw: lw * 0.9 }); }
  else rnSlide2(c, w, h, o.t ?? 1e9);
  mshape(c, q => q.rect(-w / 2 + w * 0.04, -h / 2 + h * 0.05, w * 0.08, h * 0.035), PT.steel, { seed: 3618, dx: 1, dy: 1, lw: lw * 0.7 });   // the staple
  c.restore(); }
// a brain doodle (the AI model): a bumpy two-lobe outline, a middle fold, two squiggles; r = half its width
function rnBrain(c, x, y, r, col, sd) { const P = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, b = 1 + 0.08 * Math.abs(Math.sin(a * 5));
    P.push([x + Math.cos(a) * r * b, y + Math.sin(a) * r * 0.74 * b]); }
  mshape(c, q => { q.moveTo(P[0][0], P[0][1]); P.forEach(p => q.lineTo(p[0], p[1])); q.closePath(); }, col, { seed: sd, dx: 2, dy: 1, lw: Math.max(2.4, r / 40) });
  mshape(c, q => { q.moveTo(x, y - r * 0.7); q.bezierCurveTo(x - r * 0.15, y - r * 0.25, x + r * 0.15, y + r * 0.2, x, y + r * 0.7); q.moveTo(x - r * 0.65, y - r * 0.1); q.quadraticCurveTo(x - r * 0.4, y - r * 0.4, x - r * 0.2, y);
    q.moveTo(x + r * 0.2, y + r * 0.1); q.quadraticCurveTo(x + r * 0.45, y + r * 0.45, x + r * 0.7, y + r * 0.05); }, null, { seed: sd + 1, lw: Math.max(2, r / 50) }); }
// slide 2 (local to the card's centre): NEXT MODEL writes on in the band on "next"; today's brain small, the next one big (on "needs")
const rnTTitle = rnWNext[1] + 0.02, rnTBig = rnWNeeds[1] + 0.02, rnTArrow = rnTBig - 0.26;   // the arrow draws out of the small brain on "model", the big one pops at its tip on "needs"
function rnSlide2(c, w, h, t) { if (R_().words) writeOn(c, t, rnTTitle, 'NEXT MODEL', 0, -h * 0.5 + h * 0.15, h * 0.12, null, { rate: 30, seed: 3620 });
  rnBrain(c, -w * 0.26, h * 0.18, w * 0.07, '#D9D3C7', 3621);
  const q = pop(since(t, rnTBig, 0.3)); if (q > 0) { c.save(); c.translate(w * 0.17, h * 0.1); c.scale(q, q); rnBrain(c, 0, 0, w * 0.17, PB.coral, 3623); c.restore(); }
  drawOn(c, t, rnTArrow, densify([[-w * 0.15, h * 0.18], [-w * 0.06, h * 0.06], [-w * 0.01, h * 0.08]], 8), { dur: 0.2, lw: Math.max(4, w / 220) });
  if (t >= rnTArrow + 0.2) strokePart(c, [[-w * 0.04, h * 0.02], [-w * 0.005, h * 0.08], [-w * 0.05, h * 0.12]], 1, PB.ink, Math.max(4, w / 220)); }

const RN_DK = { w: 240, h: 160, grip: [104, -64] };                        // the deck in his fist: its centre = fist + grip (fist at its lower-left corner)
POSE.rnDkReach = { l: [-0.03, 0.28, 'fist'], r: [0.17, -0.25, 'open'] };
POSE.rnDkHold = { l: [-0.03, 0.28, 'fist'], r: [0.18, -0.2, 'fist'] };
const rnTCatch = rnWAnth[1] + 0.32, rnTTag = rnWPitch[1] + 0.02, rnTHostIn = rnD + 0.05;
// the host's figure options at t, exactly as hostOutside builds them (+ the life sway and breathing hostFig adds) -> his fist on screen
function rnHostO(id, t) { const h = HOSTS[id], sh = VW(id), a = sh[1], d = t - a, tc = twos(t), y = h.kind === 'B' ? HY + (1 - popUp(d, h.tIn, h.tOut)) * 640 : h.y;
  const k = act(atT(a, h.keys), tc), L = life(1, tc, talkW(tc, VOICED)); return { x: h.x, y, H: h.H, f: h.f, ...k, rot: L.rot, syR: L.sy }; }
const rnFist = t => handPos(rnHostO('deck', t), 'r');
// where the deck is on screen at t: [x, y, rot, sy]
function rnDeckAt(t) { const tc = twos(t);
  if (tc >= rnTCatch) { const [fx, fy] = rnFist(t), d = tc - rnTCatch, wob = 0.16 * Math.exp(-7 * d) * Math.sin(d * 26);
    return [fx + RN_DK.grip[0], fy + RN_DK.grip[1], -0.08 + wob, 1]; }
  const [fx, fy] = rnFist(rnTCatch), x1 = fx + RN_DK.grip[0], y1 = fy + RN_DK.grip[1], p = clamp((tc - rnD + 0.12) / (rnTCatch - rnD + 0.12)), ph = (tc - rnD) * Math.PI * 2 * 1.6;
  return [lerp(820, x1, p) + 70 * Math.sin(ph) * (1 - p), lerp(330, y1, Math.pow(p, 1.25)), 0.42 * Math.cos(ph) * Math.sqrt(1 - p) - 0.08 * p, 0.72 + 0.28 * Math.abs(Math.cos(ph * 0.5 + 0.4))]; }
// the deck drawn in screen space (the host is a cut-out over the scene): under him, so his fist sits over its corner
function rnDeckScreen(c, t) { const [x, y, r, sy] = rnDeckAt(t); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); rnDeckCard(c, x, y, RN_DK.w, RN_DK.h, r, { sy }); c.restore(); }
const rnToPage = (id, t, p) => { const k = shotCam(VIEWS[id].mv, VW(id), t); return [(p[0] - W / 2 - k.ox) / k.z + k.fx, (p[1] - H / 2 - k.oy) / k.z + k.fy]; };

// ---------- inserts: drawn in screen units (scale 1 / z about the frame centre, the boil kept at the scene's; p2_window.js time_page) ----------
function rnIns(c, z, fn) { const b0 = BOIL_AMP, s = 1 / z; c.save(); c.translate(960, 540); c.scale(s, s); c.translate(-960, -540); BOIL_AMP = b0 / s; fn(c); BOIL_AMP = b0; c.restore(); }
const RN_WALL = '#D5DCE6', RN_FLOOR = '#C9CED6';
const rnWall = (c, sd) => mshape(c, q => q.rect(-90, -90, 2100, 1260), RN_WALL, { seed: sd, dx: 9 });

// deck_slide: the deck held up in front of the hall wall; the cover flips up over its top edge on "says", slide 2 under it
const RN_DS = { x: 960, y: 575, w: 1120, h: 700, rot: -0.025 }, rnTFlip = rnWSays[1] + 0.02;
// his fist stays on the deck's lower-left corner as in the wide (deck: fist = centre + (-0.433 w, +0.4 h)), at the insert's scale (x 4.67);
// the dark mitten hand and the suit sleeve of the rig (PB.hand / PB.suit), the sleeve running off the bottom-left of the frame
const RN_DSK = RN_DS.w / RN_DK.w, RN_DSF = [RN_DS.x - 0.47 * RN_DS.w, RN_DS.y + 0.45 * RN_DS.h];   // a touch nearer the corner: clear of the small brain
function rnDsHand(c) { const [fx, fy] = RN_DSF, hr = BUILD.slim.hr * 900 * RN_DSK, aw = BUILD.slim.aw * 900 * RN_DSK;
  mshape(c, q => capsule(q, fx - 0.62 * 760, fy + 0.78 * 760, fx - 0.2 * hr, fy + 0.3 * hr, aw * 0.92, aw * 0.85), PB.suit, { seed: 3633, dx: 2, dy: 1, lw: 5 });
  mshape(c, q => q.arc(fx, fy, hr, 0, 7), PB.hand, { seed: 3634, dx: 2, dy: 1, lw: 5 }); }
function rnDeckSlide(c, t) { rnDeckSlideB(c, t); rnDsHand(c); }
function rnDeckSlideB(c, t) { rnWall(c, 3630); const S = RN_DS, tc = twos(t);
  hair(c, q => { for (let y = 120; y < 1080; y += 160) { q.moveTo(-40, y); q.lineTo(1960, y); } }, 3631, { lw: 1.6 });   // faint wall seams
  rnDeckCard(c, S.x, S.y, S.w, S.h, S.rot, { page: 'next', t });
  const p = clamp((tc - rnTFlip) / 0.3); if (p >= 1) return;                         // the cover, flipping up about the deck's top edge
  c.save(); c.translate(S.x, S.y); c.rotate(S.rot); c.translate(0, -S.h / 2); const k = Math.cos(p * Math.PI);
  if (k > 0) { c.scale(1, k); rnDeckCard(c, 0, S.h / 2, S.w, S.h, 0, { single: true }); }
  else { c.scale(1, k); mshape(c, q => q.rect(-S.w / 2, 0, S.w, S.h), '#F4EFE4', { seed: 3632, dx: 2, dy: 1, lw: 4 }); }
  c.restore(); }

// chips: a crate stencilled CHIPS tips over to the right; chips pour out of its open side like coins and heap up on the floor
const RN_FL = 560, RN_CR = { x0: 250, x1: 640, y0: 560, y1: 900 };          // the floor line; the crate (upright) on the floor
const rnTTip = rnC + 0.08, rnTLand = rnTTip + 0.24, rnTPour0 = rnTLand + 0.02, rnTPour1 = rnWChips[2] - 0.06;
const rnTRoll = rnWChips[2] + 0.04, rnTFlat = rnWBillWord[1] - 0.06;        // the last chip rolls out in the gap after "chips." and falls flat before "The bill"
const rnTipA = t => { const d = t - rnTTip; if (d <= 0) return 0; if (d < 0.24) return Math.PI / 2 * Math.pow(d / 0.24, 2); const e = d - 0.24; return Math.PI / 2 - 0.06 * Math.exp(-9 * e) * Math.sin(e * 30); };
const RN_N = 96, RN_G = 2600;
const RN_CHIPS = (() => { const r = rng(3650), L = [], xc = 1335, half = 330, base = 985, Hm = 160;
  for (let i = 0; i < RN_N; i++) { const u = i / RN_N, hgt = Hm * Math.pow(u, 0.75), hw = half * Math.sqrt(Math.max(0.04, 1 - hgt / Hm)), x = xc + (2 * r() - 1) * hw, y = base - hgt + (r() - 0.5) * 12;
    const x0 = 988, y0 = 780 + 100 * r(), tl = rnTPour0 + (rnTPour1 - rnTPour0) * Math.pow(u, 0.9), T = 0.26 + 0.2 * r() + (x - x0) / 2600;
    L.push({ x0, y0, x, y, tl, T, vx: (x - x0) / T, vy: (y - y0 - 0.5 * RN_G * T * T) / T, r0: r() * 6, w: (r() - 0.5) * 30, rr: (r() - 0.5) * 1.2 }); } return L; })();
function rnChip(c, x, y, rot, s = 1, sd = 3660) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  hair(c, q => { for (const k of [-8, 0, 8]) { q.moveTo(k, -20); q.lineTo(k, 20); q.moveTo(-20, k); q.lineTo(20, k); } }, sd + 2, { lw: 3, ink: '#C9A13B' });   // the gold pins
  mshape(c, q => q.rect(-15, -15, 30, 30), '#3A3A46', { seed: sd, dx: 1, dy: 1, lw: 2.4 }); mshape(c, q => q.rect(-7, -7, 14, 14), '#6E6E80', { seed: sd + 1, dx: 0, dy: 0, lw: 1.6 }); c.restore(); }
function rnChips(c, t) { const tc = twos(t);
  mshape(c, q => q.rect(-90, -90, 2100, RN_FL + 90), RN_WALL, { seed: 3640, dx: 9 }); mshape(c, q => q.rect(-90, RN_FL, 2100, 700), RN_FLOOR, { seed: 3641, dx: 9 });
  hair(c, q => { for (let i = -8; i <= 8; i++) { q.moveTo(960 + i * 150, RN_FL); q.lineTo(960 + i * 230, 1120); } for (const y of [640, 750, 890, 1060]) { q.moveTo(-40, y); q.lineTo(1960, y); } }, 3642, { lw: 1.8 });
  mshape(c, q => { q.moveTo(-60, RN_FL); q.lineTo(1980, RN_FL); }, null, { seed: 3643, lw: 3 });
  // the crate, rotating about its bottom-right corner; a heap of chips peeks over its rim while it stands, empties as it pours
  const a = rnTipA(tc), left = 1 - clamp((tc - rnTPour0) / (rnTPour1 - rnTPour0)), { x0, x1, y0, y1 } = RN_CR;
  c.save(); c.translate(x1, y1); c.rotate(a); c.translate(-x1, -y1);
  if (left > 0.02) for (let i = 0; i < 7; i++) { if (i / 7 > left) continue; rnChip(c, x0 + 60 + i * 46, y0 + 4 - (i % 2) * 14, (i - 3) * 0.3, 1, 3670 + i * 3); }
  mshape(c, q => q.rect(x0, y0, x1 - x0, y1 - y0), WOOD, { seed: 3644, dx: 3, dy: 2 });
  hair(c, q => { for (let k = 1; k < 4; k++) { q.moveTo(x0 + 8, y0 + k * (y1 - y0) / 4); q.lineTo(x1 - 8, y0 + k * (y1 - y0) / 4); } }, 3645, { lw: 2.4, ink: hexMix(WOOD, PB.ink, 0.4) });
  mshape(c, q => { q.rect(x0 - 8, y0, 26, y1 - y0); q.rect(x1 - 18, y0, 26, y1 - y0); }, hexMix(WOOD, PB.ink, 0.12), { seed: 3646, dx: 2, dy: 1 });
  if (R_().words) mtext(c, 'CHIPS', (x0 + x1) / 2, (y0 + y1) / 2 + 30, 86, PB.ink, { seed: 3647 });
  c.restore();
  // the pile (landed chips, oldest at the bottom) and the chips in the air
  const fly = []; for (let i = 0; i < RN_N; i++) { const C = RN_CHIPS[i], d = tc - C.tl; if (d < 0) continue;
    if (d >= C.T) rnChip(c, C.x, C.y, C.rr, 1, 3700 + (i % 9) * 3); else fly.push([C.x0 + C.vx * d, C.y0 + C.vy * d + 0.5 * RN_G * d * d, C.r0 + C.w * d, i]); }
  fly.forEach(([x, y, r, i]) => rnChip(c, x, y, r, 1, 3700 + (i % 9) * 3));
  // the last chip: rolls out on its edge, spins like a coin, wobbles down flat
  const d = tc - rnTRoll; if (d >= 0) { const tr = 0.3, x = d < tr ? lerp(990, 1760, 1 - Math.pow(1 - d / tr, 2)) : 1760, sp = Math.max(0.1, rnTFlat - rnTRoll - tr), e = clamp((d - tr) / sp), flat = d >= tr + sp;
    const ang = d < tr ? d * 9 : (d - tr) * (18 + 30 * e), wdt = flat ? 30 : 30 * Math.abs(Math.cos(ang)) * (1 - 0.5 * e) + 5 + 25 * e * e, hgt = flat ? 12 : 30 * (1 - 0.6 * e * e);
    c.save(); c.translate(x, 955 - hgt / 2); c.rotate(flat ? 0 : 0.18 * Math.sin(ang * 0.5) * e);
    mshape(c, q => q.rect(-wdt / 2, -hgt / 2, wdt, hgt), '#3A3A46', { seed: 3690, dx: 1, dy: 1, lw: 2.4 }); hair(c, q => { q.moveTo(-wdt / 2, hgt / 2 + 3); q.lineTo(wdt / 2, hgt / 2 + 3); }, 3691, { lw: 3, ink: '#C9A13B' }); c.restore(); } }

// meter: an electricity-style meter on the hall wall; its dollar wheels race up to $0,999,999,999, hold, roll over to $1,000,000,000
const RN_MT = { cx: 800, cy: 560, r: 300 }, rnTRun = rnM + 0.06, rnTHold = rnWDoll[1] - 0.12, rnTRoll2 = rnWDoll[1] + 0.02, rnTLock = rnTRoll2 + 0.36;
// the dollars race up (ease in-out: the wheels slow left to right into 0,999,999,999), hold, roll over and lock on 1,000,000,000
const rnMeterU = t => clamp((t - rnTRun) / (rnTHold - rnTRun));
const rnMeterV = t => t < rnTRun ? 0 : t < rnTHold ? 999999999 * (rnMeterU(t) < 0.5 ? 4 * Math.pow(rnMeterU(t), 3) : 1 - Math.pow(2 - 2 * rnMeterU(t), 3) / 2) : t < rnTLock ? 999999999 : 1e9;
const rnMeterSpd = t => t < rnTRun || t >= rnTHold ? 0 : 999999999 * (rnMeterU(t) < 0.5 ? 12 * Math.pow(rnMeterU(t), 2) : 3 * Math.pow(2 - 2 * rnMeterU(t), 2)) / (rnTHold - rnTRun);
// the wheels: [$][b][,][hm][tm][m][,][ht][tt][th][,][h][t][u]; wheel i = 10^i
function rnOdo(c, t, x0, y0, cw, ch) { const V = rnMeterV(t), spd = rnMeterSpd(t), cells = ['$', 9, ',', 8, 7, 6, ',', 5, 4, 3, ',', 2, 1, 0]; let x = x0;
  // a real odometer: wheel i turns only while every wheel below it shows 9 and the units wheel is turning
  const Vi = Math.floor(V), DG = [], FR = []; for (let i = 0; i < 10; i++) { DG[i] = Math.floor(Vi / Math.pow(10, i)) % 10; FR[i] = i === 0 ? V - Vi : DG[i - 1] === 9 ? FR[i - 1] : 0; }
  mshape(c, q => q.rect(x0 - 10, y0 - 10, 10 * cw + 3 * cw * 0.42 + cw * 0.9 + 20, ch + 20), '#2E2B2A', { seed: 3680, dx: 2, dy: 1 });
  for (const cell of cells) { const wdt = cell === '$' ? cw * 0.9 : cell === ',' ? cw * 0.42 : cw;
    if (typeof cell === 'number') { const i = cell; mshape(c, q => q.rect(x + 3, y0, wdt - 6, ch), '#FFFFFF', { seed: 3681 + i, dx: 1, dy: 1, lw: 1.6 });
      c.save(); c.beginPath(); c.rect(x + 3, y0, wdt - 6, ch); c.clip();
      const roll = t >= rnTRoll2 && t < rnTLock + 0.05 ? E(clamp((t - rnTRoll2 - 0.026 * i) / 0.12)) : null;
      let dg, fr; if (roll != null) { dg = i === 9 ? 0 : 9; fr = roll; } else { dg = DG[i]; fr = FR[i]; }
      if (roll == null && spd / Math.pow(10, i) > 22) { for (let k = -1; k <= 1; k++) mtext(c, String((dg + 5 + k * 3) % 10), x + wdt / 2, y0 + ch * 0.78 + k * ch * 0.45, ch * 0.72, '#A39A92', { seed: 3690 + i });
        c.restore(); x += wdt; continue; }   // a wheel spinning too fast to read: a grey blur of digits
      const sh = (roll != null ? E(fr) : fr) * ch; mtext(c, String(dg), x + wdt / 2, y0 + ch * 0.78 - sh, ch * 0.72, null, { seed: 3690 + i }); mtext(c, String((dg + 1) % 10), x + wdt / 2, y0 + ch * 1.78 - sh, ch * 0.72, null, { seed: 3700 + i });
      c.restore(); }
    else mtext(c, cell, x + wdt / 2, y0 + ch * 0.8, ch * (cell === '$' ? 0.7 : 0.6), '#FFFFFF', { seed: 3710 + (cell === '$' ? 0 : 1) });
    x += wdt; } }
function rnMeter(c, t) { rnWall(c, 3720); const { cx, cy, r } = RN_MT, tc = twos(t);
  mshape(c, q => { q.rect(cx - 34, -90, 68, cy - r + 110); }, '#8A8F99', { seed: 3721, dx: 2, dy: 1 });                    // the conduit from the ceiling
  mshape(c, q => rrect(q, cx - r - 50, cy - r - 60, 2 * r + 100, 2 * r + 120, 40), PT.steel, { seed: 3722, dx: 3, dy: 2 });  // the mounting plate
  mshape(c, q => q.arc(cx, cy, r + 18, 0, 7), '#4A4A57', { seed: 3723, dx: 2, dy: 1 });                                      // the ring
  mshape(c, q => q.arc(cx, cy, r, 0, 7), '#EEF6F8', { seed: 3724, dx: 2, dy: 1 });                                           // the glass dome
  mshape(c, q => q.rect(cx - 250, cy - 150, 500, 230), '#FFFFFF', { seed: 3725, dx: 2, dy: 1 });                             // the face plate
  rnOdo(c, tc, cx - 236, cy - 120, 39, 74);
  // the disc, seen edge-on under the face: its black mark sweeps across, faster and faster (blurred when fast)
  const ph = tc < rnTRun ? 0 : 2 * Math.PI * (1.2 * (tc - rnTRun) + 2.6 * Math.pow(Math.max(0, tc - rnTRun), 2.4)), w = 2 * Math.PI * (1.2 + 6.2 * Math.pow(Math.max(0, tc - rnTRun), 1.4));
  mshape(c, q => q.ellipse(cx, cy + 150, 190, 20, 0, 0, 7), '#C9CED6', { seed: 3726, dx: 1, dy: 1, lw: 2.6 });
  // four small clock dials under the wheels (like a real meter's), their hands turning with the disc, each a third as fast, in alternate directions
  for (let k = 0; k < 4; k++) { const dx = cx - 180 + k * 120, dy = cy + 22, a = (k % 2 ? -1 : 1) * ph / Math.pow(3, k);
    mshape(c, q => q.arc(dx, dy, 34, 0, 7), '#FFFFFF', { seed: 3830 + k, dx: 1, dy: 1, lw: 2.4 });
    hair(c, q => { for (let j = 0; j < 10; j++) { const b = j * Math.PI / 5; q.moveTo(dx + 26 * Math.sin(b), dy - 26 * Math.cos(b)); q.lineTo(dx + 31 * Math.sin(b), dy - 31 * Math.cos(b)); } }, 3834 + k, { lw: 1.6 });
    mshape(c, q => { q.moveTo(dx, dy); q.lineTo(dx + 23 * Math.sin(a), dy - 23 * Math.cos(a)); }, null, { seed: 3838 + k, lw: 3.4 });
    mshape(c, q => q.arc(dx, dy, 4.5, 0, 7), PB.ink, { seed: 3842 + k, dx: 0, dy: 0, lw: 1 }); }
  const marks = w > 25 ? [0, -0.5, -1.0] : [0]; marks.forEach((k, j) => { const a = ph + k * 0.4; if (Math.cos(a) < 0) return; c.save(); c.globalAlpha = j ? 0.4 : 1;
    mshape(c, q => q.rect(cx + 175 * Math.sin(a) - 8, cy + 138, 16, 24), PB.ink, { seed: 3727 + j, dx: 0, dy: 0, lw: 1.4 }); c.restore(); });
  // the glass: a highlight arc, drawn over everything inside
  c.save(); c.globalAlpha = 0.55; c.strokeStyle = '#FFFFFF'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.arc(cx, cy, r - 30, 3.6, 4.4); c.stroke(); c.restore(); }

// calendar_18: a tear-off calendar on the hall wall; 18 months tear off one after another (APR .. SEP), OCT is left
const RN_MON = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'];
const RN_CAL = { nx: 700, ny: 150, x0: 460, x1: 940, y0: 250, y1: 930 }, rnTTear0 = rnWEight[1] + 0.06, rnTTear1 = rnWAI[1] - 0.04;
const RN_TEAR = Array.from({ length: 18 }, (_, k) => rnTTear0 + (rnTTear1 - rnTTear0) * Math.pow(k / 17, 0.82));
const rnTorn = t => RN_TEAR.filter(x => t >= x).length, rnTSwing = RN_TEAR[17] + 0.05;
function rnPage(c, x0, y0, w, h, k, sd) { mshape(c, q => q.rect(x0, y0, w, h), '#FFFFFF', { seed: sd, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => q.rect(x0, y0, w, h * 0.26), PB.coral, { seed: sd + 1, dx: 2, dy: 1, lw: 2.6 });
  if (R_().words) mtext(c, RN_MON[k], x0 + w / 2, y0 + h * 0.2, h * 0.17, '#FFFFFF', { seed: sd + 2 });
  hair(c, q => { for (let i = 1; i < 7; i++) { q.moveTo(x0 + i * w / 7, y0 + h * 0.32); q.lineTo(x0 + i * w / 7, y0 + h * 0.96); } for (let j = 0; j < 6; j++) { q.moveTo(x0 + 10, y0 + h * (0.32 + j * 0.128)); q.lineTo(x0 + w - 10, y0 + h * (0.32 + j * 0.128)); } }, sd + 3, { lw: 1.8 }); }
function rnCalendar(c, t) { rnWall(c, 3740); const tc = twos(t), C = RN_CAL, n = rnTorn(tc), px0 = C.x0 + 26, pw = C.x1 - C.x0 - 52, py0 = C.y0 + 118, ph = C.y1 - C.y0 - 150;
  const ds = tc - rnTSwing, sw = (ds > 0 ? 0.06 * Math.sin(ds * 8) * Math.exp(-2.6 * ds) : 0) + (tc > rnTTear0 && tc < rnTSwing ? 0.008 * Math.sin(tc * 40) : 0);
  c.save(); c.translate(C.nx, C.ny); c.rotate(sw); c.translate(-C.nx, -C.ny);
  mshape(c, q => { q.moveTo(C.x0 + 60, C.y0 + 4); q.lineTo(C.nx, C.ny); q.lineTo(C.x1 - 60, C.y0 + 4); }, null, { seed: 3741, lw: 3 });   // the string
  mshape(c, q => q.rect(C.x0, C.y0, C.x1 - C.x0, C.y1 - C.y0), PB.teal, { seed: 3742, dx: 3, dy: 2 });                           // the backing board
  for (let k = 3; k >= 1; k--) mshape(c, q => q.rect(px0 + k * 3, py0 + k * 5, pw, ph), '#F4EFE4', { seed: 3743 + k, dx: 1, dy: 1, lw: 2 });   // the pad's edge
  rnPage(c, px0, py0, pw, ph, Math.min(18, n), 3750 + (n % 4) * 4);
  mshape(c, q => q.rect(px0 - 10, py0 - 26, pw + 20, 34), '#4A4A57', { seed: 3770, dx: 2, dy: 1 });                              // the binding strip
  c.restore();
  mshape(c, q => q.arc(C.nx, C.ny, 9, 0, 7), '#8A8F99', { seed: 3771, dx: 1, dy: 1, lw: 2.4 });                                  // the nail
  // the torn pages fly off fast, alternating left and right, shrinking and tumbling out of the frame (the month left on the pad stays readable)
  for (let k = 0; k < n; k++) { const d = tc - RN_TEAR[k]; if (d > 0.7) continue; const dir = k % 2 ? 1 : -1, x = px0 + pw / 2 + dir * (1100 * d + 800 * d * d), y = py0 + ph / 2 - 260 * d + 2400 * d * d, r = dir * (2.6 * d + 2 * d * d), s = Math.max(0.3, 1 - 1.2 * d);
    c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); rnPage(c, -pw / 2, -ph / 2, pw, ph, k, 3750 + (k % 4) * 4); c.restore(); } }

// ---------- the views ----------
const rnPplA = t => [P2(rnWk1APos(t), RN_WY, RN_WH, 'wk1')], rnPplB = () => [P2(...RN_WK1B, 'wk1')];
Object.assign(VIEWS, {
  // the wide hall, panning left with the rack as it rolls into its slot (z 1.10: a clear size change from block A's office is moot: a page slide)
  hall_empty: { mv: MOVE.pan([1.08, 990, 545], { d: 70, dir: -1 }), draw: (c, t) => rnHall(c, t, { racks: t < rnPark ? 0.2 : 0.3 },
      cc => { if (t < rnPark) rnRack(cc, t, rnRackX(twos(t))); }, cc => whoR(cc, 'wk1', rnWk1A(t), t, RN_WK1R)), ppl: rnPplA },
  // close on the roller door from a little below (level), a jolt as the note slaps on; SPRING 2023 on the bare wall left of the door
  rule_door: { mv: LEVEL.low([2.3, 1420, 470], { hits: [[rnTSlapN, 6]] }), draw: (c, t) => { rnHall(c, t, { racks: 0.3 }, cc => rnRuleNote(cc, t, { at: rnTSlapN, circ: rnTCirc }));
      swipeLabel(c, t, rnTSpring, 1150, 470, 'SPRING 2023', { size: 34, seed: 3780 }); } },
  // the whole hall; the host pops up LEFT and catches the deck (a small jolt on the catch); the tag points at the deck in his hand
  deck: { mv: MOVE.shake([1.0, 960, 540], { hits: [[rnTCatch, 5]] }), draw: (c, t) => { rnHall(c, t, { racks: 0.3 }, cc => rnRuleNote(cc, t, { circ: rnTCirc }), cc => who(cc, 'wk1', rnWk1B(t, false), t));
      const [dx, dy] = rnDeckAt(rnTTag + 0.2); arrowTag(c, t, rnTTag, [700, 300], rnToPage('deck', t, [dx + 20, dy - RN_DK.h / 2 - 6]), 'LEAKED TO TECHCRUNCH · TECH NEWS SITE', { size: 32, seed: 3782 });
      rnDeckScreen(c, t); }, host: true, ppl: rnPplB },
  // the script's insert: the slide in his hands, hand-held
  deck_slide: { mv: MOVE.hand([2.9, 960, 540], { hand: 1.3 }), draw: (c, t) => rnIns(c, 2.9, q => rnDeckSlide(q, t)) },
  // close on the crate on the hall floor, a slow push; 10,000s on the bare wall above the heap
  chips: { mv: MOVE.push([2.4, 960, 540]), draw: (c, t) => { rnIns(c, 2.4, q => { rnChips(q, t); cue(q, t, rnWThou[1], '10,000s', 1330, 320, { size: 110, seed: 3784 }); }); } },
  // the meter, a jolt as the wheels lock on a billion; ~$1B on the wall at its right
  meter: { mv: MOVE.shake([2.9, 960, 540], { hits: [[rnTLock, 7]] }), draw: (c, t) => rnIns(c, 2.9, q => { rnMeter(q, t); approxCue(q, t, rnWBillion[1], '$1B', 1480, 600, { size: 120, seed: 3786 }); }) },
  // the calendar (medium), a slow push; 18 MONTHS on the wall at its right
  calendar_18: { mv: MOVE.push([2.2, 960, 540]), draw: (c, t) => rnIns(c, 2.2, q => { rnCalendar(q, t); cue(q, t, rnWEight[1] + 0.02, '18 MONTHS', 1430, 560, { size: 96, seed: 3788, until: rnK + 2.3 }); }) },
  // the hall's right side (z 1.15 keeps the sign clear under the counter); the host as an A corner LEFT; a jolt as the sign slams on
  rent_sign: { mv: MOVE.shake([1.15, 1085, 470], { hits: [[rnTSlam, 10]] }), draw: (c, t) => { rnHall(c, t, { racks: 0.3, ...rnSignO(t) },
      cc => { rnRuleNote(cc, t, { circ: rnTCirc }); rnRentSign(cc, t); }, cc => whoR(cc, 'wk1', rnWk1B(t, true), t, RN_WK1R2));
      cue(c, t, rnWGoing[1] + 0.02, 'GOING UP', 1330, 335, { size: 76, seed: 3790, until: rnZ - 0.2 }); }, host: true, ppl: rnPplB } });
const rnTAim = rnTSlam + 0.3;
Object.assign(HOSTS, {
  deck: { kind: 'B', x: 300, H: 900, f: 1, tIn: rnTHostIn - rnD, tOut: V1('deck') - rnD, aim: [700, 760],
    keys: [[0, 'excited', 'hang'], [0.1, 'excited', 'rnDkReach'], [rnTCatch - rnD, 'whisper', 'rnDkHold']],
    lookAt: tc => tc < rnTCatch ? 0.9 : 0.45, keep: [[1556, 360, 1824, 744, 'the roller door + rule note']] },
  rent_sign: { kind: 'A', x: 300, H: 1100, f: 1, y: 1560, aim: [1690, 267], tOut: rnTCringe + 0.85 - rnN,   // sinks out 0.85 s into his cringe, gone before the worker's sigh and the hard cut (main chat 30 Nov)
    keys: [[0, 'deadpan', 'hang'], [0.06, 'deadpan', 'present'], [rnTAim - rnN, 'deadpan', 'AIM'], [rnTCringe - rnN, 'cringe', 'cringe']],
    lookAt: tc => tc < rnTSlam ? 0.5 : tc < rnTCringe ? 0.95 : 0.5, keep: [[1530, 202, 1850, 332, 'the RENT DUE sign'], [1556, 360, 1824, 744, 'the roller door + rule note']] } });

// ---------- sounds ----------
// The server hall's ONE bed (CONTINUITY: block B owns it, block C pushes none): the office room tone low-passed at 600 Hz, a low hum.
BEDS.push(['office-ambience', V0('hall_empty'), V1('years_4'), bedGain('office-ambience', -32), { lp: 600 }]);   // +8 dB: the 600 Hz low-pass takes most of its energy (measured -44 LUFS at the plain level, 28 Nov)
// Big beat: the RENT DUE sign slamming on at rnTSlam (~34.22 s, in the pause after "rent."), anchor 'stamp-thud' + 'drum-impact-subtle'
// (dry body) + 'metal-tap-pin' (the bite), with the camera jolt; the worker's flinch rides under it.
EVENT_BLOCKS.push((add, ev, S) => {
  // hall_empty: the rack rolls (rumble), a step, it parks (clunk), he steps back, turns to the empty row, scratches his head ("hmm", gap)
  add(rnA + 0.02, 'heavy-sliding-door', rnLv('heavy-sliding-door', -30)); add(rnA + 0.55, S.step, -26);
  add(rnPark, 'metal-plate-drop', rnLv('metal-plate-drop', -29)); add(rnBack + 0.12, S.step, -24); add(rnTurn, 'quick-swoosh-accent', -28);
  ev.push(...voxEvents(RN_WK1R, 'm'));
  // rule_door: the note slaps on (jolt), two tape strips, MORE CHIPS circled (gap), SPRING 2023, the draft flaps the corner
  add(rnTSlapN, 'paper-flick', -14); add(rnTSlapN, 'stamp-thud', rnLv('stamp-thud', -31)); rnTTape.forEach((x, i) => add(x, 'tape-switch', rnLv('tape-switch', -31 - i)));
  add(rnTCirc, S.write, -16); add(rnTSpring, S.badge, -14); rnTFlap.forEach(x => { add(x, 'paper-flick', -24); add(x, 'short-wind-swoosh', rnLv('short-wind-swoosh', -37)); });
  // deck: the deck flutters in, the host pops up, the catch (jolt), the tag
  add(rnD + 0.02, 'paper-flick', -22); add(rnTHostIn, 'whoosh-air', -12); add(rnTCatch, 'quick-swoosh-accent', -20); add(rnTCatch + 0.01, S.slide, -16);
  add(rnTTag, S.write, -16); add(rnTTag + 0.12, S.badge, -14);
  // deck_slide: the cover flips, NEXT MODEL writes on, the big brain pops, the arrow
  add(rnTFlip, 'paper-flick', -16); add(rnTTitle, S.write, -16); add(rnTBig, S.pop, -12); add(rnTArrow, S.write, -18);
  // chips: the crate tips and lands, the chips pour like coins, 10,000s, the last chip rolls, spins and drops flat
  add(rnTTip, 'sweep-small', -26); add(rnTLand, 'wood-hard-hit', rnLv('wood-hard-hit', -25)); add(rnTLand + 0.02, 'drum-impact-subtle', rnLv('drum-impact-subtle', -33));
  add(rnTPour0 + 0.05, 'coins-handling', rnLv('coins-handling', -27)); add(rnTPour0 + 0.5, 'coins-clink', rnLv('coins-clink', -30)); add(rnTPour0 + 0.9, 'coin-slide', rnLv('coin-slide', -29));
  ev.push(...cueEvents([{ t: rnWThou[1] }])); add(rnTRoll, 'coin-slide', rnLv('coin-slide', -31)); add(rnTFlat, 'coin-ding', rnLv('coin-ding', -31));
  // meter: the disc starts, the wheels race (rattle), ~$1B, the roll-over, the lock (jolt) and its ding, the wheels creep on
  add(rnTRun, 'dial-knob-spin', rnLv('dial-knob-spin', -30)); add(rnTRun + 0.05, 'slot-machine-wheel', rnLv('slot-machine-wheel', -32));
  ev.push(...cueEvents([{ t: rnWBillion[1] }])); add(rnTRoll2, 'rewind-tape-fast', rnLv('rewind-tape-fast', -34)); add(rnTLock, 'gear-metal-lock', rnLv('gear-metal-lock', -25));
  add(rnTLock + 0.03, 'coin-ding', rnLv('coin-ding', -29));
  // calendar_18: 18 MONTHS, the pages tear off (a rustle, a flick every few pages), the calendar swings on its nail
  ev.push(...cueEvents([{ t: rnWEight[1] + 0.02 }])); add(rnTTear0, 'papers-moving', rnLv('papers-moving', -31));
  RN_TEAR.forEach((x, k) => { if (k % 3 === 0 || k === 17) add(x, 'paper-flick', -24 - (k % 2) * 2); });
  add(rnTSwing, 'creak-door-wind', rnLv('creak-door-wind', -36)); add(rnTSwing + 0.02, 'sweep-small', -30);
  // rent_sign: the host presents, THE SLAM (big beat), the worker flinches, the host points, cringes; GOING UP; the worker sighs (gap)
  add(rnN + 0.08, 'quick-swoosh-accent', -24);
  add(rnTSlam - 0.06, 'whoosh-air', -20); add(rnTSlam, 'stamp-thud', rnLv('stamp-thud', -21)); add(rnTSlam, 'drum-impact-subtle', rnLv('drum-impact-subtle', -25)); add(rnTSlam + 0.01, 'metal-tap-pin', rnLv('metal-tap-pin', -27));
  ev.push(...reactEvents([RN_WK1R2[0]])); add(rnTAim, 'sweep-small', -28); add(rnTCringe + 0.05, 'sweep-small', -26); add(rnTCringe + 0.87, 'sweep-small', -32);   // he sinks out
  ev.push(...cueEvents([{ t: rnWGoing[1] + 0.02 }])); ev.push(...voxEvents([RN_WK1R2[2]], 'm'));
});
