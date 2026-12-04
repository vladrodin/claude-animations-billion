// Part 5 block I: MYTHOS (slide:cage .. holes), script shot a5_mythos. Edit ONLY this file for these views; every top-level name starts
// with my (constants MY_). Part 3's server hall (places.js serverhall as p3_rent.js rnHall: no walkers, every rack slot full in 2026), a
// locked mesh cage round ONE rack (block-local, at the kit cage's spot), APRIL 2026. Aim: intrigue; the host whispers. Workers wk1 (the
// guard with the padlock) and wk2 (dozing by the roller door: the block's one quiet gag) are Part 3's looks; the three visitors my1-my3 are
// generic people with visitor badges. Cause -> effect, every beat on Kai's voice (wd / V0 / V1 only):
//   cage          medium on the cage, rising level: wk1 strides up with the heavy padlock swinging from his fist and stops at the cage
//                 door; on "Anthropic" the caged rack's lights start to pulse, on "builds" they flare (wk1's eyebrows go up).
//                 (wk2 dozes against the roller door, out of this frame: the gag plays in badges.)
//   cage_lock     closer (a clear size change): wk1 hooks the open padlock through the hasp on "calls"; the host pops up LEFT (B), points
//                 at the cage, then finger to his lips on "too powerful" (whisper); wk1 glances over his shoulder; the host sinks out.
//   mythos_label  close on the cage door: in the pause after "widely:" wk1's hand squeezes the padlock shut (THE BIG BEAT, a jolt);
//                 on "Mythos." the MYTHOS card slaps onto the mesh; APRIL 2026 on "April"; his hand lets go, the lock swings.
//   badges        the hall wide (panning): three visitors queue at a badge-reader post; on "handful", "organisations", "Their" each taps
//                 a badge (beep, green), wk1 waves each in, and they walk up one at a time to stand before the cage; A HANDFUL on
//                 "handful"; after "job:" all three whip out magnifying glasses. The gag
//                 (far right, background): wk2 asleep on his feet at the roller door (Z's, a snore) jolts awake just after the 3rd beep.
//   holes         the hall's other wall, a wall of code (hand-held): the host pops up RIGHT, whispering on "security holes" (the script's
//                 @act; this view is a medium he can stand outside of); the visitors scan; on "holes" three holes in the code light
//                 coral, and each visitor slaps a patch on one; on "attackers" a little hooded attacker creeps down the wall to a hole,
//                 bonks into the patch on "find" and scurries off.
const myA = V0('cage'), myL = V0('cage_lock'), myM = V0('mythos_label'), myB = V0('badges'), myH = V0('holes'), myZ = V1('holes');
const myWMean = wd('Meanwhile', myA - 0.4), myWAnth = wd('Anthropic', myWMean[1]), myWBuilds = wd('builds', myWAnth[1]), myWModel = wd('model', myWBuilds[1]);
const myWCalls = wd('calls', myL - 0.05), myWToo = wd('too', myWCalls[1]), myWPow = wd('powerful', myWToo[1]), myWRel = wd('release', myWPow[1]);
const myWWide = wd('widely', myM - 0.05), myWMyth = wd('Mythos', myWWide[1]), myWApril = wd('April', myWMyth[1]), myWGoes = wd('goes', myWApril[1]);
const myWHand = wd('handful', myB - 0.05), myWOrg = wd('organisations', myWHand[1]), myWTheir = wd('Their', myWOrg[1]), myWJob = wd('job', myWTheir[1]);
const myWSec = wd('security', myH - 0.05), myWHoles = wd('holes', myWSec[1]), myWAtt = wd('attackers', myWHoles[1]), myWFind = wd('find', myWAtt[1]), myWThem = wd('them', myWFind[1]);

// ---------- the visitors (unnamed, generic; never likenesses) ----------
Object.assign(CAST, { my1: { skin: '#C68A5E', hair: '#1E1717', top: '#9B8BC4', legs: '#3E3A52' }, my2: { skin: '#F2C7A5', hair: '#6B4A2E', top: '#2E8B8B', tie: '#F7B32B', legs: '#2B3A55' },
  my3: { skin: '#8D5A3B', hair: '#2B1E1A', top: '#E9C58F', legs: '#4A4A57' } });
Object.assign(CASTDEF, { my1: { outfit: 'sweater', hair: 'bun', build: 'petite' }, my2: { outfit: 'suit', hair: 'short', glasses: true }, my3: { outfit: 'hoodie', hair: 'curly' } });
Object.assign(SEED, { my1: 5401, my2: 5402, my3: 5403 });

// ---------- the hall (places.js serverhall: all ten racks, roller door shut, no walkers) ----------
const MY_HALL = { extras: false, racks: 1, door: 0 };
const myHall = (c, t, far, near) => drawPlace(c, 'serverhall', t, placeO({ ...MY_HALL }), { far: cc => panelClip(cc, () => far && far(cc)), near: cc => panelClip(cc, () => near && near(cc)) });

// ---------- the cage (the kit cage's spot, a little wider): mesh, frame, the door = right half, the hasp on the middle bar ----------
const MY_CG = { x0: 1040, x1: 1380, top: 430, bot: 905, mx: 1210 }, MY_ST = [1210, 690];        // MY_ST: the hasp's staple (the shackle hooks through it)
const MY_LBL = { x: 1225, y: 492, w: 142, h: 62 };                                                  // the MYTHOS card on the door's mesh
const MY_LS = 1.25;                                                                                 // the padlock's size (a heavy one)
// the caged rack's light: a slow pulse from "Anthropic", a flare on "builds"
const myPulse = t => { if (t < myWAnth[1]) return 0; const fl = Math.exp(-3 * Math.max(0, t - myWBuilds[1])) * (t >= myWBuilds[1] ? 1 : 0);
  return Math.min(1, clamp((t - myWAnth[1]) / 0.3) * (0.35 + 0.3 * Math.sin((t - myWAnth[1]) * 5.2 - Math.PI / 2) + 0.3) + fl * 0.9); };
function myRack(c, t) { const C = MY_CG, rx = C.mx - 70, ry = C.top + 40, rh = C.bot - C.top - 50, p = myPulse(t);
  PROPS.serverRack(c, rx, ry, 140, rh, t, { seed: 5410 });
  if (p > 0.01) { c.save(); c.globalAlpha = 0.55 * p; const g = c.createRadialGradient(C.mx, ry + rh * 0.45, 10, C.mx, ry + rh * 0.45, 230);
    g.addColorStop(0, '#BFF5DC'); g.addColorStop(0.5, 'rgba(143,209,176,0.55)'); g.addColorStop(1, 'rgba(143,209,176,0)'); c.fillStyle = g; c.fillRect(C.x0 + 4, C.top + 4, C.x1 - C.x0 - 8, C.bot - C.top - 8); c.restore();
    c.save(); c.fillStyle = '#BFF5DC'; c.globalAlpha = 0.6 + 0.4 * p; for (let i = 0; i < 8; i++) { const uy = ry + 18 + i * 44 + 17; for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(rx + 140 - 30 - j * 18, uy, 4 + 2 * p, 0, 7); c.fill(); } } c.restore(); } }
function myMesh(c) { const C = MY_CG, h = C.bot - C.top; c.save(); c.beginPath(); c.rect(C.x0, C.top, C.x1 - C.x0, h); c.clip(); c.strokeStyle = 'rgba(43,43,43,0.45)'; c.lineWidth = 1.8; c.beginPath();
  for (let d = -h; d < C.x1 - C.x0; d += 26) { c.moveTo(C.x0 + d, C.top); c.lineTo(C.x0 + d + h, C.bot); c.moveTo(C.x0 + d + h, C.top); c.lineTo(C.x0 + d, C.bot); } c.stroke(); c.restore();
  mshape(c, p => { p.rect(C.x0, C.top, C.x1 - C.x0, h); p.moveTo(C.mx, C.top); p.lineTo(C.mx, C.bot); }, null, { seed: 5411, lw: 5 });
  for (const hy of [C.top + 70, C.bot - 70]) mshape(c, p => p.rect(C.x1 - 8, hy - 16, 14, 32), PT.steelDk, { seed: 5412 + hy, dx: 1, dy: 1, lw: 2 });   // the door's hinges
  // the hasp: a strap on the door's edge over a staple on the fixed half
  mshape(c, p => rrect(p, C.mx - 4, MY_ST[1] - 16, 46, 28, 6), PT.steel, { seed: 5414, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, p => { p.moveTo(MY_ST[0] - 7, MY_ST[1] + 10); p.lineTo(MY_ST[0] - 7, MY_ST[1] - 4); p.arc(MY_ST[0], MY_ST[1] - 4, 7, Math.PI, 0); p.lineTo(MY_ST[0] + 7, MY_ST[1] + 10); }, null, { seed: 5415, lw: 4 }); }
// the padlock (p3_trust.js trPadlock, Part 1's cold-open lock): body centre (x, y), size s, shut 0 (shackle up, one leg out) .. 1; rot swings it
function myLock(c, x, y, s, shut, rot = 0, px, py) { const up = (1 - shut) * 26 * s; c.save(); if (rot) { c.translate(px, py); c.rotate(rot); c.translate(-px, -py); }
  mshape(c, q => { q.moveTo(x - 22 * s, y - 10 * s); q.lineTo(x - 22 * s, y - 34 * s - up); q.arc(x, y - 34 * s - up, 22 * s, Math.PI, 0); q.lineTo(x + 22 * s, y - 10 * s - up * 0.4); }, null, { seed: 5420, lw: 9 * s });
  mshape(c, q => rrect(q, x - 36 * s, y - 14 * s, 72 * s, 58 * s, 8 * s), PB.marigold, { seed: 5421, dx: 3, dy: 2 });
  mshape(c, q => { q.arc(x, y + 8 * s, 7 * s, 0, 7); q.moveTo(x, y + 12 * s); q.lineTo(x, y + 28 * s); }, null, { seed: 5422, lw: 4 * s }); c.restore(); }
const myLockTop = (shut, s = MY_LS) => 56 * s + (1 - shut) * 26 * s;        // body centre below the shackle's top (where it hangs from)
// the MYTHOS card: slaps onto the door's mesh on "Mythos." (two tape strips)
function myLabel(c, t) { const L = MY_LBL, d = t - myWMyth[1]; if (d < -0.07) return; const s = d < 0 ? lerp(1.5, 1, Math.pow(clamp((d + 0.07) / 0.07), 2)) : kick(d);
  c.save(); c.translate(L.x + L.w / 2, L.y + L.h / 2); c.rotate(-0.03); c.scale(s, s);
  mshape(c, q => q.rect(-L.w / 2, -L.h / 2, L.w, L.h), '#FFFFFF', { seed: 5425, dx: 3, dy: 2 });
  if (R_().words) mtext(c, 'MYTHOS', 0, 13, 36, PB.ink, { seed: 5426 });
  if (d > 0.12) for (const tx of [-L.w / 2 + 6, L.w / 2 - 6]) mshape(c, q => q.rect(tx - 14, -L.h / 2 - 9, 28, 16), 'rgba(247,179,43,0.7)', { seed: 5427 + tx, dx: 1, dy: 1, lw: 1.4 });
  c.restore(); }

// ---------- wk1: the guard with the padlock (Part 3's look); his marks ----------
const MY_W1 = { x: 1060, y: 912, H: 440 }, MY_W1X0 = 640;
const myStop = myWMean[2] + 0.12;                                     // he reaches the cage door
const myW1X = t => t < myStop ? lerp(MY_W1X0, MY_W1.x, E(clamp((t - myA - 0.02) / (myStop - myA - 0.02)) * 0.85 + clamp((t - myA - 0.02) / (myStop - myA - 0.02)) * 0.15)) : MY_W1.x;
const myK = { raise: myWBuilds[1] + 0.06, hook: myWCalls[1] - 0.02, glance: myWRel[1] - 0.45, press: myWWide[2] + 0.02, click: myWWide[2] + 0.45,
  slap: myWMyth[1], let: myWGoes[1] - 0.05 };
// where his gripping hand / the lock is, per moment
const myHookPt = shut => [MY_ST[0], MY_ST[1] + myLockTop(shut) + 6];   // the lock body when hooked (shackle through the staple)
function myW1(t) { const tc = twos(t), x = myW1X(tc), moving = tc < myStop && tc > myA, ph = (x - MY_W1X0) / (MY_W1.H * 0.45) * Math.PI;
  const o = { ...MY_W1, x, f: 1, look: 0.6, walk: moving ? ph : null, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * MY_W1.H : 0 };
  if (tc < myK.hook - 0.25) return { ...o, ...act([[0, 'deadpan', 'hold'], [myK.raise, 'raised', 'hold'], [myK.raise + 0.9, 'deadpan', 'hold']], tc) };
  // reach the lock to the staple, hold it there, then (mythos_label) the press, then let go
  const sh = myShut(tc), pt = myHookPt(sh), hold = [pt[0] - 8, pt[1] + 2];
  reachPose('myW1Hook', o, 'r', hold, 'fist');
  const look = tc > myK.glance && tc < myK.glance + 0.7 ? -0.7 : 0.6, f = tc > myK.glance && tc < myK.glance + 0.7 ? 1 : 1;
  if (tc >= myK.let) { const u = E(clamp((tc - myK.let) / 0.25)); return { ...o, look: 0.6, expr: 'smirk', pose: 'myW1Hook', pose2: 'hang', pb: u }; }
  const pb = tc < myK.hook ? E(clamp((tc - (myK.hook - 0.25)) / 0.25)) : 1;
  return { ...o, f, look, expr: tc > myK.click ? 'smirk' : 'deadpan', pose: 'hold', pose2: 'myW1Hook', pb }; }
const myShut = t => t < myK.press ? 0 : t < myK.click ? 0.1 * (t - myK.press) / (myK.click - myK.press) : 1;
// the lock: in his fist (cage), carried to the staple (cage_lock), hooked, squeezed shut (mythos_label), swinging when he lets go
function myLockNow(c, t) { const tc = twos(t), o = myW1(t), sh = myShut(tc);
  if (tc < myK.hook) { const [hx, hy] = handOf('wk1', o, 'r'), sw = tc < myStop + 0.5 ? 0.18 * Math.sin((tc - myA) * 9) * (tc < myStop ? 1 : Math.exp(-6 * (tc - myStop))) : 0;
    myLock(c, hx, hy + myLockTop(0), MY_LS, 0, sw, hx, hy); return; }
  const [bx, by] = myHookPt(sh), sw = tc > myK.let ? 0.12 * Math.exp(-2.5 * (tc - myK.let)) * Math.sin((tc - myK.let) * 8) : 0;
  myLock(c, bx, by, MY_LS, sh, sw, MY_ST[0], MY_ST[1]); }
function myWk1(c, t) { if (!castOn('wk1')) return; who(c, 'wk1', myW1(t), t); }

// ---------- wk2: asleep on his feet against the roller door's frame (the gag), awake after the flare; alert from then on ----------
const MY_W2 = { x: 1772, y: 762, H: exH(762) }, myWake = myWTheir[1] + 0.12 + 0.32;   // just after the third beep (my3's tap = Their + 0.12)
const MY_W2R = [['wake', myWake]];
function myW2o(t) { const tc = twos(t); if (tc < myWake) return { ...MY_W2, f: -1, rot: 0.07, expr: 'asleep', blink: true, pose: 'crossed', hop: 0.008 * MY_W2.H * Math.sin(tc * 2.4) };
  const st = E(clamp((tc - myWake) / 0.3)); return { ...MY_W2, f: -1, rot: 0.07 * (1 - st), expr: tc < myWake + 1.0 ? 'shocked' : 'deadpan', pose: tc < myWake + 1.0 ? 'whoa' : 'crossed', look: 0.5, ...busyLook(tc) }; }
const busyLook = tc => tc > myB ? { look: 0.5 + 0.35 * Math.sin((tc - myB) * 1.7) } : {};
function myWk2(c, t) { const tc = twos(t), o = myW2o(t); if (castOn('wk2')) { if (tc < myWake + 1.2) whoR(c, 'wk2', o, t, MY_W2R); else who(c, 'wk2', o, t); }
  if (tc < myWake && castOn('wk2')) zzz(c, t, MY_W2.x - 30, MY_W2.y - MY_W2.H - 10, { size: 30 }); }

// ---------- the visitors (badges): a queue at the reader post, one at a time to their spots before the cage ----------
const MY_VY = 800, MY_VH = exH(800);                                      // the visitors stand a little back (mid floor), so three fit apart
const MY_POST = { x: 430, top: 688, base: 806 }, MY_RD = [430, 672];      // the reader box on the post
const MY_Q = [340, 150], MY_SPOT = { my1: 850, my2: 670, my3: 490 };      // the queue (front at the post, second behind; my3 walks in from off the left edge), their spots
// taps (badge to the reader) on the words; walks follow
const myTap = { my1: myWHand[1] + 0.02, my2: myWOrg[1] + 0.02, my3: myWTheir[1] + 0.12 };
const myGo = k => myTap[k] + 0.2, myArr = { my1: myTap.my1 + 0.95, my2: myTap.my2 + 0.8, my3: myTap.my3 + 0.6 };
const myShuf = [myGo('my1') + 0.05, myGo('my2') + 0.05];                // the queue shuffles up after each one goes
// each visitor's walk as keys [t0, t1, x0, x1] (eased); x holds between them
const MY_VK = { my1: [[myGo('my1'), myArr.my1, MY_Q[0], MY_SPOT.my1]],
  my2: [[myShuf[0], myShuf[0] + 0.45, MY_Q[1], MY_Q[0]], [myGo('my2'), myArr.my2, MY_Q[0], MY_SPOT.my2]],
  my3: [[myShuf[0] + 0.1, myShuf[0] + 0.7, -130, MY_Q[1]], [myShuf[1], myShuf[1] + 0.45, MY_Q[1], MY_Q[0]], [myGo('my3'), myArr.my3, MY_Q[0], MY_SPOT.my3]] };
function myVPos(k, tc) { const K = MY_VK[k]; let x = K[0][2], moving = false;
  for (const [t0, t1, x0, x1] of K) { if (tc <= t0) break; const u = clamp((tc - t0) / (t1 - t0)); x = lerp(x0, x1, E(u) * 0.3 + u * 0.7); moving = u < 1; }
  return { x, moving }; }
const myMag = { my1: myWJob[2] + 0.12, my2: myWJob[2] + 0.2, my3: Math.max(myWJob[2] + 0.28, myArr.my3 + 0.08) };
function myVo(k, t) { const tc = twos(t), { x, moving } = myVPos(k, tc), ph = x / (MY_VH * 0.45) * Math.PI;
  const o = { x, y: MY_VY, H: MY_VH, f: 1, look: 0.6, walk: moving ? ph : null, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * MY_VH : 0, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}) };
  const tp = myTap[k], dT = tc - (tp - 0.18);
  if (dT > 0 && dT < 0.55) { reachPose('myTap_' + k, o, 'r', [MY_RD[0] - 18, MY_RD[1] + 6], 'fist'); const u = dT < 0.18 ? E(dT / 0.18) : 1 - E((dT - 0.32) / 0.23);
    return { ...o, expr: 'smirk', pose: 'hang', pose2: 'myTap_' + k, pb: clamp(u) }; }
  const m = myMag[k]; if (tc > m - 0.12) { const u = E(clamp((tc - (m - 0.12)) / 0.25)); return { ...o, expr: 'thinking', pose: 'hang', pose2: 'myMagUp', pb: u, look: 0.8 }; }
  return { ...o, expr: tc > myArr[k] ? 'raised' : 'smirk' }; }
POSE.myMagUp = { l: [-0.03, 0.28, 'fist'], r: [0.0, -0.12, 'fist'] };   // the glass held up close before the face    // the glass held up before the eyes
// the visitor badge: a white card on a coral lanyard, on the chest (or in the hand while tapping)
function myBadge(c, k, o, inHand) { const H = o.H, nx = o.x + (o.f || 1) * 0.01 * H, ny = o.y - 0.6 * H + (o.hop || 0);
  const [bx, by] = inHand ? handOf(k, o, 'r') : [o.x + (o.f || 1) * 0.035 * H, o.y - 0.47 * H + (o.hop || 0)], w = 0.055 * H, h = 0.07 * H;
  mshape(c, q => { q.moveTo(nx - 0.03 * H, ny); q.lineTo(bx, by - h / 2); q.lineTo(nx + 0.03 * H, ny); }, null, { seed: 5440 + (SEED[k] % 7), lw: 2.4, ink: PB.coral });
  mshape(c, q => q.rect(bx - w / 2, by - h / 2, w, h), '#FFFFFF', { seed: 5442 + (SEED[k] % 7), dx: 1, dy: 1, lw: 2 });
  mshape(c, q => q.rect(bx - w / 2 + 4, by - h / 2 + 4, w * 0.4, h * 0.45), PB.mint, { seed: 5444 + (SEED[k] % 7), dx: 0, dy: 0, lw: 1.4 }); }
// a magnifying glass: handle in the fist at (x, y), lens up and forward (f)
function myGlass(c, x, y, f, s = 1, sd = 5450, fw = 26) { const lx = x + f * fw * s, ly = y - 34 * s;
  mshape(c, q => capsule(q, x - f * 4 * s, y + 8 * s, lx - f * 14 * s, ly + 18 * s, 6 * s, 6 * s), '#6B4A2E', { seed: sd, dx: 1, dy: 1, lw: 2.4 });
  c.save(); c.globalAlpha = 0.45; c.fillStyle = PT.glass; c.beginPath(); c.arc(lx, ly, 26 * s, 0, 7); c.fill(); c.restore();
  mshape(c, q => q.arc(lx, ly, 26 * s, 0, 7), null, { seed: sd + 1, lw: 6 * s });
  c.save(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 4 * s; c.beginPath(); c.arc(lx, ly, 17 * s, -2.4, -1.6); c.stroke(); c.restore(); }
function myVisitor(c, k, t) { if (!castOn(k)) return; const tc = twos(t), o = myVo(k, t); who(c, k, o, t);
  const tp = myTap[k], dT = tc - (tp - 0.18), tapping = dT > 0.1 && dT < 0.45; myBadge(c, k, o, tapping);
  if (tc > myMag[k] - 0.05) { const [hx, hy] = handOf(k, o, 'r'); const s = pop(clamp((tc - (myMag[k] - 0.05)) / 0.2)); if (s > 0.02) myGlass(c, hx, hy, 1, 0.8 * s, 5450 + (SEED[k] % 7) * 3, 8); } }
// the reader post: red light, green for 0.5 s after each tap
function myPost(c, t) { const tc = twos(t), P = MY_POST, green = Object.values(myTap).some(tp => tc > tp && tc < tp + 0.55);
  mshape(c, q => q.rect(P.x - 9, P.top, 18, P.base - P.top), PT.steelDk, { seed: 5460, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => q.ellipse(P.x, P.base, 30, 8, 0, 0, 7), PT.slate, { seed: 5461, dx: 1, dy: 1, lw: 2 });
  mshape(c, q => rrect(q, P.x - 24, P.top - 40, 48, 52, 6), PT.slate, { seed: 5462, dx: 1, dy: 1, lw: 2.4 });
  c.save(); c.fillStyle = green ? '#5FD38A' : PB.coral; c.beginPath(); c.arc(P.x, P.top - 24, 8, 0, 7); c.fill(); c.restore();
  // a painted wait line on the floor in front of the post
  c.save(); c.globalAlpha = 0.85; for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? PB.ink : PB.marigold; c.beginPath(); c.moveTo(P.x + 34 + i * 10, 760); c.lineTo(P.x + 44 + i * 10, 760); c.lineTo(P.x + 30 + i * 10, 840); c.lineTo(P.x + 20 + i * 10, 840); c.closePath(); c.fill(); } c.restore(); }
// wk1 in badges: turns from the lock to the queue on the first beep, folds his arms and nods each one in
const MY_W1B = [[0, 'deadpan', 'hang'], [myTap.my1 + 0.06, 'smirk', 'crossed']], MY_W1N = ['my1', 'my2', 'my3'].map(k => ['nod', myTap[k] + 0.12]);   // arms crossed, a nod per beep
const MY_W1BX = MY_W1.x + 36;   // main chat 1 Dec: in `badges` the guard stands 36 px right of his cage mark, so my1's raised magnifying glass clears him (CHECK_CONTACT)
function myW1B(t) { const tc = twos(t); return { ...MY_W1, x: MY_W1BX, ...turnAt(tc, myTap.my1 + 0.06, 1, -1, 0.7), look: tc < myTap.my1 + 0.06 ? 0.6 : 0.7, ...act(MY_W1B, tc) }; }

// ---------- the code wall (holes): the hall's other wall, a wall-size screen of code; three holes; patches; the attacker ----------
const MY_CW = { x0: 170, x1: 1080, top: 236, bot: 722 };   // main chat 1 Dec: x1 1210 -> 1080 so the wall stays out of the counter's corner (screen x < 1416 in `holes`)
const MY_HOLE = [[410, 352], [700, 336], [985, 358]];                  // the holes (centres); fix 1 Dec: high on the wall, above the visitors' heads, so holes + patches read
const MY_HV = { my1: 306, my2: 592, my3: 878 }, MY_HY = 800, MY_HH = exH(800);   // fix 1 Dec: each stands under-left of his hole, looking up (306/598/878: 312/602/882 tripped CHECK_CONTACT on 2-4 scattered GPU anti-alias cells far from anyone)
const myPatch = [myWHoles[2] + 0.16, myWBefore() + 0.1, myWAtt[1] + 0.12].map(v => v);
function myWBefore() { return wd('before', myWHoles[1])[1]; }
const myScan = { found: myWHoles[1] + 0.05 }, myBug = { in: myWAtt[1] + 0.05, reach: myWFind[1] + 0.02, out: myWThem[1] + 0.02 };
const MY_CODE = (() => { const r = rng(5470), L = [], cols = ['#8FD1B0', '#9BC7F0', '#F7B32B', '#C9B8F0', '#F26B5B', '#E8E4DE'];
  for (let y = MY_CW.top + 34; y < MY_CW.bot - 18; y += 26) { let x = MY_CW.x0 + 30 + Math.floor(r() * 3) * 28; while (x < MY_CW.x1 - 60) { const len = 30 + r() * 120; L.push([x, y, Math.min(len, MY_CW.x1 - 30 - x), cols[Math.floor(r() * cols.length)]]); x += len + 14 + r() * 30; if (r() < 0.18) break; } }
  return L; })();
function myHoleShape(q, x, y, r, sd) { const R = rng(sd); for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2, rr = r * (0.75 + 0.35 * R()); q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }
function myCodeWall(c, t) { const W = MY_CW, tc = twos(t);
  mshape(c, q => q.rect(W.x0 - 14, W.top - 14, W.x1 - W.x0 + 28, W.bot - W.top + 28), PT.slate, { seed: 5471, dx: 2, dy: 1 });
  mshape(c, q => q.rect(W.x0, W.top, W.x1 - W.x0, W.bot - W.top), '#252B3A', { seed: 5472, dx: 1, dy: 1, lw: 2 });
  c.save(); c.lineCap = 'round'; for (const [x, y, len, col] of MY_CODE) { if (MY_HOLE.some(([hx, hy]) => Math.abs(y - hy) < 34 && x < hx + 40 && x + len > hx - 40)) {
      for (const [a, b] of [[x, Math.min(x + len, MY_HOLE.find(([hx, hy]) => Math.abs(y - hy) < 34)[0] - 40)], [Math.max(x, MY_HOLE.find(([hx, hy]) => Math.abs(y - hy) < 34)[0] + 40), x + len]]) if (b - a > 6) myLine(c, a, y, b - a, col); continue; }
    myLine(c, x, y, len, col); } c.restore();
  MY_HOLE.forEach(([x, y], i) => { mshape(c, q => myHoleShape(q, x, y, 30, 5475 + i), '#0E0F14', { seed: 5478 + i, dx: 1, dy: 1, lw: 2.4 });
    const d = tc - (myScan.found + i * 0.12); if (d > 0 && tc < myPatch[i] + 0.1) { const pu = 0.5 + 0.5 * Math.sin(d * 14); c.save(); c.globalAlpha = 0.5 + 0.4 * pu; mshape(c, q => q.arc(x, y, 40 + 6 * pu, 0, 7), null, { seed: 5481 + i, lw: 5, ink: PB.coral }); c.restore(); }
    myPatchDraw(c, t, myPatch[i], x, y, 5484 + i * 3); }); }
function myLine(c, x, y, len, col) { c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + len, y + Math.sin(x) * 0.8); c.stroke(); }
// a patch: a teal square with cross stitches, slapped on (kick), a little tilted
function myPatchDraw(c, t, t0, x, y, sd) { const d = t - t0; if (d < 0) return; myPatchAt(c, x, y, kick(d) * (d < 0.06 ? lerp(1.3, 1, d / 0.06) : 1), -0.08 + (sd % 3) * 0.07, sd); }
function myPatchAt(c, x, y, s, rot, sd) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => rrect(q, -38, -34, 76, 68, 8), PB.mint, { seed: sd, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { for (const [a, b] of [[-30, -26], [22, -26], [-30, 18], [22, 18]]) { q.moveTo(a, b); q.lineTo(a + 8, b + 8); q.moveTo(a + 8, b); q.lineTo(a, b + 8); } }, null, { seed: sd + 1, lw: 2.2 }); c.restore(); }
// the attacker: a little hooded figure (dark grey hood, two white eyes); creeps up from the wall's bottom right (fix 1 Dec: the holes sit high now) to the 3rd hole, bonks, scurries off
function myBugAt(tc) { const B = myBug, H3 = MY_HOLE[2], p0 = [1052, 690], p1 = [H3[0] + 62, H3[1] - 42];
  if (tc < B.in) return null; if (tc < B.reach) { const u = E(clamp((tc - B.in) / (B.reach - B.in))); return { x: lerp(p0[0], p1[0], u), y: lerp(p0[1], p1[1], u), rot: 0.5 * Math.sin(tc * 26) * 0.2, sq: 1 }; }
  const d = tc - B.reach; if (tc < B.out) return { x: p1[0] + 16 * Math.exp(-6 * d) * (d > 0 ? 1 : 0) + 8, y: p1[1] - 10 * Math.sin(clamp(d / 0.25) * Math.PI), rot: 0.3 * Math.exp(-5 * d), sq: d < 0.08 ? 0.8 : 1, dazed: d < 0.5 };
  const u = clamp((tc - B.out) / 0.45); if (u >= 1) return null; return { x: lerp(p1[0] + 8, 1230, E(u)), y: lerp(p1[1], 230, E(u)), rot: -0.2, sq: 1 }; }
function myAttacker(c, t) { const tc = twos(t), b = myBugAt(tc); if (!b) return; c.save(); c.beginPath(); c.rect(MY_CW.x0, MY_CW.top, MY_CW.x1 - MY_CW.x0, MY_CW.bot - MY_CW.top); c.clip();
  c.translate(b.x, b.y); c.rotate(b.rot); c.scale(1.7, 1.7 * b.sq);
  mshape(c, q => { q.moveTo(-24, 22); q.quadraticCurveTo(-28, -26, 0, -30); q.quadraticCurveTo(28, -26, 24, 22); q.closePath(); }, '#3A3A46', { seed: 5490, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => q.ellipse(0, -2, 15, 12, 0, 0, 7), '#15151B', { seed: 5491, dx: 0, dy: 0, lw: 1.6 });
  c.fillStyle = '#FFFFFF'; for (const ex of [-6, 6]) { c.beginPath(); c.ellipse(ex, -3, 3.2, b.dazed ? 1.4 : 4, 0, 0, 7); c.fill(); }
  for (const lx of [-14, 14]) mshape(c, q => { q.moveTo(lx, 20); q.lineTo(lx + Math.sign(lx) * 6, 30 + 3 * Math.sin(tc * 30 + lx)); }, null, { seed: 5492 + lx, lw: 3 });
  c.restore();
  if (b.dazed) for (let i = 0; i < 3; i++) { const a = tc * 7 + i * 2.1; mshape(c, q => q.arc(b.x + Math.cos(a) * 44, b.y - 66 + Math.sin(a) * 11, 6, 0, 7), PB.marigold, { seed: 5495 + i, dx: 0, dy: 0, lw: 1.4 }); } }
// the visitors at the wall (fix 1 Dec): each stands under-left of his hole; the glass in the right hand scans up at it from below
// (never over the hole); on his beat the left hand (his outer side, so it never crosses his face) brings a patch up from the hip and
// lobs it over his head; it flies to the hole and slaps on.
const MY_THR = { lift: 0.5, rel: 0.22, back: 0.4 };                    // patch in hand from p - lift, leaves at p - rel, hand back by p + back
function myHVo(k, i, t) { const tc = twos(t), [hx, hy] = MY_HOLE[i], o = { x: MY_HV[k], y: MY_HY, H: MY_HH, f: 1, look: 0.8, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}) };
  const sc = tc < myScan.found + i * 0.12, scanX = sc ? hx + 6 + 24 * Math.sin((tc - myH) * 5 + i) : hx + 12, scanY = hy + 120 + (sc ? 10 * Math.cos((tc - myH) * 4 + i) : 0);
  reachPose('myScan_' + k, o, 'r', [scanX, scanY], 'fist');
  const p = myPatch[i], d = tc - (p - MY_THR.lift), T = MY_THR.lift + MY_THR.back;
  if (d > 0 && d < T) { const r = MY_THR.lift - MY_THR.rel, chest = [o.x - 62, 650], up = [o.x - 92, 476];
    const sw = clamp((d - (r - 0.14)) / 0.14), pt = [lerp(chest[0], up[0], E(sw)), lerp(chest[1], up[1], E(sw))];   // the swing up carries the patch; it leaves at the top (p - rel)
    reachPose('myThrow_' + k, o, 'l', pt, d < r ? 'fist' : 'open', 'myScan_' + k);
    const u = d < 0.2 ? E(d / 0.2) : d < MY_THR.lift + 0.1 ? 1 : 1 - E((d - MY_THR.lift - 0.1) / (MY_THR.back - 0.1));
    return { ...o, expr: d > MY_THR.lift ? 'grin' : 'thinking', pose: 'myScan_' + k, pose2: 'myThrow_' + k, pb: clamp(u), look: 0.95 }; }
  if (k === 'my2' && tc > myBug.reach + 0.1) return { ...o, pose: 'myScan_' + k, expr: 'grin', ...turnAt(tc, myBug.reach + 0.1, 1, 1, 0.95), hop: -0.01 * MY_HH * snap(tc, myBug.reach + 0.1) };
  return { ...o, pose: 'myScan_' + k, expr: tc > p ? 'smirk' : 'thinking' }; }
function myHVisitor(c, k, i, t) { if (!castOn(k)) return; const tc = twos(t), o = myHVo(k, i, t); who(c, k, o, t); myBadge(c, k, o, false);
  const [hx, hy] = handOf(k, o, 'r'); myGlass(c, hx, hy, 1, 0.85, 5450 + (SEED[k] % 7) * 3);
  // the patch: held small in the left fist, then flying up to the hole (it lands at myPatch[i], where the wall draws it)
  const p = myPatch[i], d = tc - (p - MY_THR.lift), r = MY_THR.lift - MY_THR.rel, sd = 5484 + i * 3, rot = -0.08 + (sd % 3) * 0.07;
  if (d > 0 && d < r) { const [lx, ly] = handOf(k, o, 'l'); myPatchAt(c, lx + 4, ly - 14, 0.42, rot + 0.5, sd); }
  else if (d >= r && d < MY_THR.lift) { const u = E((d - r) / MY_THR.rel), [sx, sy] = [o.x - 96, 462], [ex, ey] = MY_HOLE[i];
    myPatchAt(c, lerp(sx, ex, u), lerp(sy, ey, u) - Math.sin(u * Math.PI) * 90, lerp(0.42, 1, u), lerp(rot + 0.5, rot, u) + Math.sin(u * Math.PI) * 0.6, sd); } }
function myOtherWall(c, t) { roomShell(c, { wall: '#D5DCE6', floor: '#C9CED6', seed: 5500, floorPat: 'tiles' });
  // fix 1 Dec: ceiling beams, ceiling line and light strips stop at x 1100, so the counter's corner (world x > 1123, y < 289 here) is plain wall
  hair(c, q => { for (let x = 140; x < 1060; x += 200) { q.moveTo(x, ROOM.top + 4); q.lineTo(x + 40, ROOM.top + 60); } q.moveTo(ROOM.x0, ROOM.top + 60); q.lineTo(1100, ROOM.top + 60); }, 5501, { lw: 3 });
  for (const lx of [330, 680, 1010]) mshape(c, q => q.rect(lx - 70, ROOM.top + 60, 140, 18), '#FFFFFF', { seed: 5502 + lx, dx: 0, dy: 0, lw: 2 });
  for (const rx of [1300, 1436, 1572, 1708]) PROPS.serverRack(c, rx, 330, 116, 410, t, { seed: 5510 + rx });   // racks carry on right of the screen wall
  myCodeWall(c, t); }

// ---------- the people per view (framing + contact checks) ----------
const myPplCage = t => [P2(myW1X(twos(t)), MY_W1.y, MY_W1.H, 'wk1'), P2(MY_W2.x, MY_W2.y, MY_W2.H, 'wk2')];
const myPplB = t => [...['my1', 'my2', 'my3'].map(k => P2(myVPos(k, twos(t)).x, MY_VY, MY_VH, k)), P2(MY_W1BX, MY_W1.y, MY_W1.H, 'wk1'), P2(MY_W2.x, MY_W2.y, MY_W2.H, 'wk2')];
const myPplH = () => ['my1', 'my2', 'my3'].map(k => P2(MY_HV[k], MY_HY, MY_HH, k));

// ---------- the views ----------
const myCageScene = (c, t) => myHall(c, t, cc => { myWk2(cc, t); myRack(cc, t); myMesh(cc); myLabel(cc, t); if (twos(t) >= myK.hook) myLockNow(cc, t); },
  cc => { if (twos(t) < myK.hook) myLockNow(cc, t); myWk1(cc, t); });
Object.assign(VIEWS, {
  // the cage, a level rise; wk1 walks up with the lock, the rack wakes and flares, wk2 wakes at the door
  cage: { mv: LEVEL.low([1.45, 1020, 510]), draw: myCageScene, ppl: myPplCage },
  // closer on the cage (a clear size change), a slow push; the host B pop-up LEFT
  cage_lock: { mv: MOVE.push([2.1, 1150, 700]),   // final-watch fix 1 Dec: tighter (was 1.75), a clear size change from cage (1.45)
  draw: myCageScene, ppl: myPplCage, host: true },
  // close on the door: the label and the lock; a jolt on the click
  mythos_label: { mv: MOVE.shake([2.6, 1265, 615], { hits: [[myK.click, 9]] }), draw: (c, t) => { myCageScene(c, t);
      swipeLabel(c, t, myWApril[1], 1395, 795, 'APRIL 2026', { size: 22, seed: 5530 }); }, ppl: () => [P2(MY_W1.x, MY_W1.y, MY_W1.H, 'wk1')] },
  // the hall wide, a level sink: the queue, the reader, the cage; A HANDFUL on the wall above the racks
  badges: { mv: LEVEL.high([1.0, 960, 540]), draw: (c, t) => { myHall(c, t, cc => { myWk2(cc, t); myRack(cc, t); myMesh(cc); myLabel(cc, t); myLockNow(cc, t); myPost(cc, t); },
      cc => { if (castOn('wk1')) whoR(cc, 'wk1', myW1B(t), t, MY_W1N); for (const k of ['my3', 'my2', 'my1']) myVisitor(cc, k, t); });
      cue(c, t, myWHand[1] + 0.02, 'A HANDFUL', 600, 290, { size: 54, style: 'pop', seed: 5531, until: myB + 3.2 }); }, ppl: myPplB },
  // the hall's other wall: the code wall, hand-held; the host B pop-up RIGHT
  holes: { mv: MOVE.hand([1.4, 780, 540], { hand: 1.3 }), draw: (c, t) => { myOtherWall(c, t); myAttacker(c, t); panelClip(c, () => ['my1', 'my2', 'my3'].forEach((k, i) => myHVisitor(c, k, i, t))); },
    ppl: myPplH, host: true } });

// ---------- the host: finger to his lips beside the cage (cage_lock), a whisper again at the code wall (holes) ----------
POSE.myShh = { l: [-0.03, 0.28, 'fist'], r: [-0.105, -0.07, 'point'] };   // the index finger up across his lips
Object.assign(HOSTS, {
  cage_lock: { kind: 'B', x: 330, H: 1120, f: 1, tIn: 0.02, tOut: myWRel[1] - 0.2 - myL, aim: [MY_ST[0], MY_ST[1] - 120],   // fix 1 Dec: H 1120 shows his shoulders; the arm points level at the staple, hand clear of the frame's bottom
    keys: [[0, 'whisper', 'hang'], [0.1, 'whisper', 'AIM'], [myWToo[1] - myL - 0.08, 'whisper', 'myShh']], lookAt: tc => 0.7,
    keep: [[MY_CG.x0, MY_CG.top, MY_CG.x1, MY_CG.bot, 'the cage + padlock']] },
  holes: { kind: 'B', x: 1590, H: 1120, f: -1, tIn: 0.02, tOut: myWThem[1] - 0.25 - myH, aim: [1040, 420],
    keys: [[0, 'whisper', 'myShh'], [myWFind[1] - myH + 0.1, 'smirk', 'myShh']], lookAt: tc => tc < myWAtt[1] ? 0.5 : 0.85,   // fix 1 Dec: finger to lips throughout (a point at the high attacker put his hand at his temple); his eyes follow the attacker
    keep: [[MY_CW.x0, MY_CW.top, MY_CW.x1, MY_CW.bot, 'the code wall']] } });
Object.assign(B_FOCUS, { mythos_label: [MY_LBL.x - 4, MY_LBL.y - 12, MY_LBL.x + MY_LBL.w + 4, MY_LBL.y + MY_LBL.h + 4, 'the MYTHOS card'] });

// ---------- sounds: every visible action, nothing else ----------
// Bed: the server hall's hum as Part 3 had it (p3_rent.js: office-ambience low-passed at 600 Hz, -32 levelled), ONE bed from the slide in
// through holes (the code wall is the same hall's other wall).
BEDS.push(['office-ambience', V0('slide:cage'), myZ, bedGain('office-ambience', -32), { lp: 600 }]);
// Big beat: the padlock squeezed shut at myK.click (0.2 s into the 1 s pause after "widely:"): safe-lock + keys-lock-door (Part 3's padlock
// pair) with a dry low drum-impact-subtle and the camera jolt; the thumb's metal tap just before it.
const myGB = -8;                                                          // the gag sits ~8 dB under the story's sounds
EVENT_BLOCKS.push((add, ev, S) => { const K = myK;
  // cage: his steps + the lock jingling, the stop; the rack's first pulse, the flare
  ev.push(...stepEvents(myA + 0.02, myStop, MY_W1.x - MY_W1X0, { gain: -24 })); add(myA + 0.06, 'keys-moving', -26); add(myStop + 0.02, 'keys-moving', -30);
  add(myWAnth[1] + 0.02, 'light-switch', -24); add(myWBuilds[1], 'sparkle-whoosh', -20); add(myWBuilds[1] + 0.02, 'light-switch', -18);
  
  // cage_lock: the host pops up, wk1 hooks the lock (metal + a rattle), the host's hand to his lips, wk1 glances back, the host sinks
  add(myL + 0.04, 'sweep-small', -24); add(K.hook, 'metal-tap-pin', -20); add(K.hook + 0.05, 'keys-moving', -28);
  add(myWToo[1] - 0.06, 'sweep-small', -30); add(K.glance, 'sweep-small', -30); add(myL + HOSTS.cage_lock.tOut, 'sweep-small', -28);
  // mythos_label: the thumb, THE CLICK, the card slaps on (+ its tape), APRIL 2026, he lets go and the lock swings
  add(K.press, 'metal-tap-pin', -26); add(K.click, 'safe-lock', -6); add(K.click + 0.03, 'keys-lock-door', -14); add(K.click, 'drum-impact-subtle', -16);
  ev.push(...cueEvents([{ t: myWMyth[1], kind: 'slap' }])); add(myWMyth[1] + 0.14, 'paper-flick', -24);
  add(myWApril[1], S.badge, -14); add(K.let, 'sweep-small', -30); add(K.let + 0.1, 'metal-tap-pin', -30);
  // badges: each tap (badge flick + the reader's beep), wk1 turns and waves each in, their steps, the queue shuffles; A HANDFUL; the glasses
  for (const k of ['my1', 'my2', 'my3']) { add(myTap[k] - 0.06, 'paper-flick', -28); add(myTap[k], 'correct-ding', -20); add(myTap[k] + 0.14, 'sweep-small', -32);
    ev.push(...stepEvents(myGo(k), myArr[k], MY_SPOT[k] - MY_Q[0], { gain: -26, stride: 150 })); add(myMag[k] - 0.1, 'quick-swoosh-accent', -24); add(myMag[k] + 0.06, 'pop-bubble', -26); }
  add(myTap.my1 + 0.06, 'sweep-small', -30);
  // the gag, 8 dB under: wk2 snores at the door, jolts awake just after the third beep (a gasp + a jolt)
  add(myB + 0.35, 'snore-man', voxGain('snore-man', -24 + myGB)); add(myWake, 'sweep-small', -18 + myGB); ev.push(...voxEvents(MY_W2R, 'm', -24 + myGB)); ev.push(...stepEvents(myShuf[0], myShuf[0] + 0.45, 190, { gain: -30, stride: 120 }), ...stepEvents(myShuf[0] + 0.1, myShuf[0] + 0.7, 250, { gain: -30, stride: 125 }), ...stepEvents(myShuf[1], myShuf[1] + 0.45, 190, { gain: -30, stride: 120 }));
  ev.push(...cueEvents([{ t: myWHand[1] + 0.02, kind: 'pop' }]));
  // holes: the host pops up, the glasses scan, the holes light, the patches slap on, the attacker creeps, bonks, scurries; my2 grins
  add(myH + 0.04, 'sweep-small', -24); add(myH + 0.1, 'sweep-small', -32);
  MY_HOLE.forEach((h, i) => add(myScan.found + i * 0.12, 'pop-bubble', -24 - i));
  myPatch.forEach((p, i) => { add(p - 0.2, 'quick-swoosh-accent', -28); add(p, 'pop-hard', -20); add(p + 0.02, 'paper-flick', -20); });
  add(myBug.in, 'quick-swoosh-accent', -26); add(myBug.in + 0.25, 'sweep-small', -30); add(myBug.reach, 'metal-tap-pin', -18); add(myBug.reach + 0.02, 'pop-bubble', -22);
  add(myBug.reach + 0.12, 'sweep-small', -30); add(myBug.out, 'whoosh-air', -26); add(myH + HOSTS.holes.tOut, 'sweep-small', -28); });
