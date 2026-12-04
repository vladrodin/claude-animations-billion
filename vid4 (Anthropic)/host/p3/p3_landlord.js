// Part 3 block C: LANDLORD (truck .. racks_in), the server hall, SEPTEMBER 2023 (script shot a3_amazon, its 4th line; {aim: awe}).
// Edit ONLY this file for these views. Light; ONE background gag (a worker, in `truck`). Block B owns the hall bed (it runs through racks_in):
// this block pushes NO bed. The hall, the rule note (rnRuleNote) and the worker wk1 continue block B's (p3_rent.js) exactly.
// Cause -> effect, every beat on Kai's voice (T / wd / V0 / V1 only):
//   truck      HARD CUT from rent_sign on its exact end framing (z 1.173 at 1085, 470), a slow push on: the RENT DUE sign, the door, wk1
//              where B left him (x 1120, worried, hands at his chest). On "Enter" the roller door rattles up (the rule note rides up with
//              the slats) and he looks round at it; on "the landlords" a box truck backs into the doorway, amber reverse light blinking; in
//              the pause after "landlords." it BUMPS the dock (THE BIG BEAT: thud + clank, camera jolt, the truck bounces, dust), wk1
//              flinches; the air brake hisses. SEPTEMBER 2023 on "September". On "Amazon" the truck's back doors swing open: racks inside,
//              each with a small plain cloud sticker; wk1's eyebrows go up, then a grin, hands on hips.
//              Background gag (small, far left, after the bump lands): wk2, late for the delivery, runs in from the left edge, skids to a stop
//              by the racks, puffs out a sigh (narration gap), fixes his cap and stands to attention. Sounds ~8 dB under the story's.
//   cheque_a   insert, top-down on a crate lid: a sleeved hand (the payer, generic) slides a giant cheque in; AMAZON points at it;
//              UP TO writes on after PAY on "up", $4,000,000,000 on "four"; the hand pats it twice; a sparkle + coin at the end of "billion".
//   pie_small  close-up: the company pie on the hall wall (8 cream slices, as the clue page's doodle); on "minority" the slice at 9 o'clock
//              floods marigold and pops out, MINORITY slaps on; in the gap after "stake." it slides further out; the same sleeved hand
//              brings a plain cloud sticker and slaps it on the slice on "cloud" (the landlord's mark the clue page's cloud pays off);
//              on "becomes" a cable snakes from the cloud round the pie and plugs into the rest of it on "Anthropic's".
//   racks_in   the wide hall (level low): slots 0-5 now full (3-5 new, cloud stickers), the truck at the open door; wk1 pulls a rack and
//              wk2 pushes another in from the truck; on "main" two cables snake across the floor from the truck and MAIN SUPPLIER slaps on;
//              wk1 parks the 7th slot on "supplier", wk2 the 8th in the pause after it; wk1 turns to us, hands on hips. Page slide out.
const ldA = V0('truck'), ldQ = V0('cheque_a'), ldP = V0('pie_small'), ldR = V0('racks_in'), ldZ = V1('racks_in');
const ldLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                       // a sound levelled by its measured loudness (p3_rent.js rnLv)
const ldWEnter = wd('Enter', ldA - 0.05), ldWLand = wd('landlords', ldWEnter[1]), ldWSep = wd('September', ldWLand[2]), ldWAmz = wd('Amazon', ldWSep[2]);
const ldWUp = wd('up', ldQ - 0.05), ldWFour = wd('four', ldWUp[1]), ldWBil = wd('billion', ldWFour[1]);
const ldWMin = wd('minority', ldP - 0.05), ldWStake = wd('stake', ldWMin[1]), ldWAmz2 = wd("Amazon's", ldWStake[2]), ldWCloud = wd('cloud', ldWAmz2[1]);
const ldWBec = wd('becomes', ldWCloud[1]), ldWAnt = wd("Anthropic's", ldWBec[1]), ldWMain = wd('main', ldWAnt[1]), ldWSup = wd('supplier', ldWMain[1]);

// ---------- the hall (block B's rnHall: places.js serverhall, no walkers) + the RENT DUE sign (the place's own hallSign, B's end) ----------
const LD_DOOR = { x: 1560, y: 370, w: 260, h: 370 };                     // places.js serverhall rollerDoor (x 1520 + 40)
const LD_SLOT = i => 110 + i * 136;                                        // the place's rack slots (116 x 410 racks at y 330)
const ldHall = (c, t, o, far, near) => rnHall(c, t, { hallSign: 'RENT DUE', ...o }, far, near);
// the cloud sticker (the "landlord's" mark): the clue page's cloud outline (p3_clue.js cl3CLOUD), plain, sky blue, no face, no words
const LD_CLOUD = (() => { const C = [[-31, 4, 16], [-12, -8, 20], [12, -10, 21], [32, 2, 17]], P = [];
  const inside = (x, y) => y <= 19 && (C.some(([a, b, r]) => (x - a) ** 2 + (y - b) ** 2 <= r * r) || (y >= -2 && Math.abs(x) <= 34));
  for (let i = 0; i <= 120; i++) { const a = Math.PI / 2 + i / 120 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); let d = 0; while (d < 90 && inside(ca * (d + 0.5), 4 + sa * (d + 0.5))) d += 0.5; P.push([ca * d, 4 + sa * d]); }
  return P; })();
// (v2.3: col = Google's blue for its mark; ldLK keeps the line weight when the drawing is scaled, 1 = as approved)
let ldLK = 1;
function ldCloud(c, x, y, s = 1, sd = 3960, rot = 0, col = PT.sky) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => { q.moveTo(...LD_CLOUD[0]); for (const p of LD_CLOUD) q.lineTo(...p); q.closePath(); }, col, { seed: sd, dx: 1.5 * ldLK, dy: 1 * ldLK, lw: 3 / Math.max(0.5, s) * ldLK }); c.restore(); }
const ldRackSticker = (c, rx, sd) => ldCloud(c, rx + 58, 362, 0.62, sd);   // on a rack's front, just under its top

// ---------- the truck (the back of a plain box truck; no words, no logo): (x, gy) = ground centre, s = scale ----------
// o.doors 0..1 (the rear doors swing open), o.rev (the amber reversing light on), o.cargo (racks still inside, 0..2)
function ldTruck(c, x, gy, s, t, o = {}) { const dp = clamp(o.doors || 0); at(c, x, gy, s, q => {
  for (const wx of [-108, 108]) mshape(q, p => p.rect(wx - 34, -42, 68, 42), PB.ink, { seed: 3900 + (wx > 0 ? 1 : 0), dx: 1, dy: 1, lw: 2 });   // tyres
  for (const wx of [-150, 118]) mshape(q, p => p.rect(wx, -46, 32, 40), '#3A3A46', { seed: 3902 + (wx > 0 ? 1 : 0), dx: 1, dy: 1, lw: 2 });  // mud flaps
  mshape(q, p => p.rect(-160, -70, 320, 26), PT.slate, { seed: 3904, dx: 2, dy: 1 });                                                        // bumper
  for (const bx of [-118, 94]) mshape(q, p => p.rect(bx, -66, 24, 34), PB.ink, { seed: 3905 + (bx > 0 ? 1 : 0), dx: 1, dy: 1, lw: 1.6 });     // dock bumpers
  mshape(q, p => p.rect(-150, -304, 300, 236), '#F4F1EA', { seed: 3907, dx: 2, dy: 1 });                                                     // the box
  mshape(q, p => p.rect(-150, -304, 300, 14), PT.steelDk, { seed: 3908, dx: 1, dy: 1, lw: 2 });                                              // its roof cap
  // the inside (once the doors part): dark, a floor, the racks still in it, each with its cloud sticker
  if (dp > 0) { mshape(q, p => p.rect(-138, -288, 276, 214), '#3A3A46', { seed: 3909, dx: 1, dy: 1, lw: 2 });
    mshape(q, p => { p.moveTo(-138, -96); p.lineTo(138, -96); }, null, { seed: 3910, lw: 2, ink: '#6E6E80' });
    for (let k = 0; k < (o.cargo ?? 2); k++) { const rx = -118 + k * 92; PROPS.serverRack(q, rx, -262, 74, 186, t, { seed: 3911 + k * 3 }); ldCloud(q, rx + 37, -244, 0.4, 3916 + k); } }
  // the two rear doors: each folds back toward its hinge (seen edge-on when open), with its lock rods and handle
  for (const sg of [-1, 1]) { const wdt = 138 * Math.cos(dp * Math.PI / 2), x0 = sg < 0 ? -138 : 138 - wdt;
    if (wdt > 3) { mshape(q, p => p.rect(x0, -288, wdt, 214), '#ECE7DC', { seed: 3920 + (sg > 0 ? 1 : 0), dx: 1, dy: 1, lw: 2.4 });
      const rodX = sg < 0 ? x0 + wdt * 0.72 : x0 + wdt * 0.28; mshape(q, p => p.rect(rodX - 4, -284, 8, 206), PT.steelDk, { seed: 3922 + (sg > 0 ? 1 : 0), dx: 0, dy: 0, lw: 1.4 });
      mshape(q, p => p.rect(rodX - 4 - sg * 10, -190, 22, 10), PT.slate, { seed: 3924 + (sg > 0 ? 1 : 0), dx: 0, dy: 0, lw: 1.4 }); }
    mshape(q, p => p.rect(sg < 0 ? -150 : 136, -290, 14, 218), PT.steel, { seed: 3926 + (sg > 0 ? 1 : 0), dx: 0, dy: 0, lw: 1.8 }); }          // the hinge posts
  for (const lx of [-147, 133]) mshape(q, p => p.rect(lx, -138, 14, 26), PB.coral, { seed: 3928 + (lx > 0 ? 1 : 0), dx: 0, dy: 0, lw: 1.6 });   // tail lights
  for (const lx of [-147, 133]) { const on = !!o.rev; mshape(q, p => p.rect(lx, -108, 14, 18), on ? '#FFD36A' : '#C9B07A', { seed: 3930 + (lx > 0 ? 1 : 0), dx: 0, dy: 0, lw: 1.6 });
    if (on) { q.save(); q.globalAlpha = 0.35; q.fillStyle = '#FFE08A'; q.beginPath(); q.arc(lx + 7, -99, 26, 0, 7); q.fill(); q.restore(); } } }); }
// puffs (dust at the bump, air from the brake): n soft rounds growing and fading from (x, y) over 0.6 s
function ldPuff(c, t, t0, x, y, n, sd, col = '#EDE6D6', spread = 90) { const d = t - t0; if (d < 0 || d > 0.6) return; const r = rng(sd), g = E(d / 0.6);
  for (let i = 0; i < n; i++) { const a = Math.PI + (i + 0.5) / n * Math.PI + (r() - 0.5) * 0.3, R = spread * (0.4 + 0.6 * g) * (0.7 + 0.5 * r());
    c.save(); c.globalAlpha = 0.85 * (1 - g); mshape(c, q => q.arc(x + Math.cos(a) * R, y + Math.sin(a) * R * 0.45, 12 + 22 * g, 0, 7), col, { seed: sd + i, dx: 1, dy: 1, lw: 2 }); c.restore(); } }

// ---------- truck: the times ----------
const ldTDoor = ldWEnter[1] + 0.05, LD_DOOR_DUR = 0.75;                          // the roller door rattles up on "Enter"
const ldTRev = ldWEnter[1] + 0.15, ldTBump = ldWLand[2] + 0.6;                   // the truck reverses in; bumps the dock in the pause (BIG BEAT)
const ldTHiss = ldTBump + 0.57, ldTSep = ldWSep[1] + 0.02, ldTDoors = ldWAmz[1] + 0.02, ldTBang = ldTDoors + 0.2;
const ldTGrin = ldTDoors + 0.45, ldTRun0 = ldTBump + 0.1, ldTRun1 = ldTRun0 + 0.55, ldTPuff = ldTRun1 + 0.03, ldTCap = ldTRun1 + 0.65, ldTAtt = ldTCap + 0.6;
const ldDoorOpen = t => E((t - ldTDoor) / LD_DOOR_DUR);
// where the truck is: perspective-correct approach (scale = 1 / distance) from far and a little right, straight back to the dock; it bounces on its springs
const LD_TK = { x: 1690, gy0: 704, gy1: 742, s0: 0.38, s1: 0.82 };
function ldTruckAt(t) { if (t < ldTRev) return null; const p = clamp((t - ldTRev) / (ldTBump - ldTRev)), s = 1 / lerp(1 / LD_TK.s0, 1 / LD_TK.s1, p), u = (s - LD_TK.s0) / (LD_TK.s1 - LD_TK.s0);
  const d = t - ldTBump, bob = d > 0 ? -7 * Math.exp(-5 * d) * Math.sin(19 * d) : 0;
  return { x: LD_TK.x + 170 * (1 - E((t - ldTRev) / 0.55)), gy: lerp(LD_TK.gy0, LD_TK.gy1, u) + bob, s, rev: t < ldTBump + 0.25 && Math.floor(t * 5) % 2 === 0 }; }
// the doorway's open part (the slats roll up from the bottom): what is outside is drawn only there
function ldOutside(c, op, fn) { if (op <= 0.003) return; const D = LD_DOOR, y0 = D.y + D.h * (1 - op); c.save(); c.beginPath(); c.rect(D.x, y0, D.w, D.y + D.h - y0); c.clip(); fn(c); c.restore(); }

// ---------- truck: the people ----------
// wk1: block B's end (x 1120, facing right, worried, hands at his chest: B's 'worry' reaction still playing), then he looks round at the door,
// flinches at the bump, eyebrows up as the doors open, a grin, hands on hips
const LD_W1 = [1120, 795, 372];
const LD_WK1T = [RN_WK1R2[2], ['flinch', ldTBump + 0.02, { vox: false }], ['surprise', ldTDoors + 0.1, { vox: false, pose: 'whoa1', D: 0.75 }]];
function ldWk1T(t) { const tc = twos(t); return { x: LD_W1[0], y: LD_W1[1], H: LD_W1[2], f: 1, look: tc < ldTDoor + 0.12 ? 0.95 : 0.55, ...act([[0, 'raised', 'hang'], [ldTGrin, 'grin', 'hips']], tc) }; }
// wk2 (the gag, small, far left, behind wk1's beat): late for the delivery. The bump (the front beat) has just landed when he runs in from
// the left edge, skids to a stop by the racks, puffs out his cheeks (a sigh, in the narration's gap), fixes his cap and stands to attention
const LD_W2T = { x0: 140, x1: 560, y: 752, H: 300 };
const LD_WK2T = [['slump', ldTPuff, { D: 0.6, expr: 'cringe' }]];
const ldW2X = tc => lerp(LD_W2T.x0, LD_W2T.x1, snapOut(clamp((tc - ldTRun0) / (ldTRun1 - ldTRun0))));
function ldWk2T(t) { const tc = twos(t), x = ldW2X(tc), moving = tc >= ldTRun0 && tc < ldTRun1, ph = (x - LD_W2T.x0) / (LD_W2T.H * 0.4) * Math.PI;
  const o = { x, y: LD_W2T.y, H: LD_W2T.H, f: 1, walk: moving ? ph : null, hop: moving ? -Math.abs(Math.sin(ph)) * 0.04 * LD_W2T.H : 0, rot: moving ? 0.1 : tc < ldTRun1 + 0.15 ? -0.08 : 0, look: tc < ldTCap ? 0.6 : 0.3 };
  return { ...o, ...act([[0, 'cringe', 'hang'], [ldTCap, 'cringe', 'headscratch'], [ldTAtt, 'grin', 'hang']], tc) }; }

// ---------- cheque_a: top-down on a crate lid; a sleeved hand (the payer, generic) slides the cheque in ----------
const LD_PAYER = { skin: '#D9A47E', top: '#5E6472' };                        // a plain grey sleeve: nobody's likeness, no logo
// an arm seen from above (p2_google.js ggTopArm, with a palette): the hand at (hx, hy), the sleeve running off toward angle ang
function ldTopArm(c, P, hx, hy, ang, shape, seed, side = 1) { const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36, wy = hy + uy * 36, L = 1300, w0 = 40, w1 = 54;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + ux * 14 + nx * w0, wy + uy * 14 + ny * w0); q.lineTo(wx + ux * 14 - nx * w0, wy + uy * 14 - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });   // the cuff
  const fing = (d, len, i) => { const bx = hx + fx * 22 + nx * d, by = hy + fy * 22 + ny * d; mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8, 7), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'grip') [-18, -6, 6, 18].forEach((d, i) => fing(d, [16, 20, 20, 14][i], i));
  mshape(c, q => q.ellipse(hx, hy, 40, 34, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });                                   // the back of the hand
  mshape(c, q => q.ellipse(hx + nx * 32 * side + fx * 6, hy + ny * 32 * side + fy * 6, 15, 10, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 }); }   // the thumb
function ldStar(c, x, y, r, sd) { mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, PB.marigold, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); }
function ldSpark(c, t, t0, pts) { const d = t - t0; if (d < 0 || d > 0.7) return; pts.forEach(([x, y, r], i) => { const s = pop(clamp((d - i * 0.07) / 0.22)) * (1 - E(clamp((d - 0.4) / 0.25))); if (s > 0.02) ldStar(c, x, y, r * s, 3970 + i); }); }
const LD_Q = { c0: [1040, 70], c1: [960, 560], w: 600, h: 250, grip: [215, -40] };
const ldQIn = ldQ - 0.02, ldQDur = 0.28, ldQTag = ldQ + 0.12, ldQUp = ldWUp[1] + 0.01, ldQAmt = ldWFour[1] + 0.01;
const ldQPat = [ldWBil[1] + 0.12, ldWBil[1] + 0.3], ldQCoin = ldWBil[2] + 0.04, ldQOut = ldQCoin + 0.06;
const ldQAt = tc => { const k = E(clamp((tc - ldQIn) / ldQDur)); return [lerp(LD_Q.c0[0], LD_Q.c1[0], k), lerp(LD_Q.c0[1], LD_Q.c1[1], k)]; };
function ldChequeTop(c, t) { const tc = twos(t), [cx, cy] = ldQAt(tc), { w, h } = LD_Q, x = cx - w / 2, y = cy - h / 2;
  deskTop(c, WOOD, 3950);
  cheque(c, x, y, w, h, '$4,000,000,000', { t: tc, at: ldQAmt, seed: 3940, sign: -100 });
  writeOn(c, tc, ldQUp, 'UP TO', x + w * 0.29, y + h * 0.37, h * 0.15, PB.coral, { rate: 20, seed: 3946 });
  // the hand: on the cheque while it slides in, two pats on "billion", then away up to the right
  const dip = ldQPat.reduce((s, p0) => s + Math.max(0, Math.sin(clamp((tc - p0) / 0.12) * Math.PI)), 0) * 7;
  const on = [cx + LD_Q.grip[0] + 0.5 * dip, cy + LD_Q.grip[1] + 0.9 * dip], hp = tc < ldQOut ? on : [lerp(on[0], 1560, E((tc - ldQOut) / 0.3)), lerp(on[1], -220, E((tc - ldQOut) / 0.3))];
  ldTopArm(c, LD_PAYER, hp[0], hp[1], -1.15, 'flat', 3952, 1);
  arrowTag(c, t, ldQTag, [430, 840], [x + 30, y + h - 20], 'AMAZON', { size: 44, seed: 3948 });
  ldSpark(c, tc, ldQCoin, [[x + w + 10, y + 30, 30], [x + w - 40, y + h + 26, 20], [x - 26, y + 40, 22]]); }

// ---------- pie_small: the company pie on the hall wall (screen units, p3_rent.js rnIns idea) ----------
function ldIns(c, z, fn) { const b0 = BOIL_AMP, s = 1 / z; c.save(); c.translate(960, 540); c.scale(s, s); c.translate(-960, -540); BOIL_AMP = b0 / s; fn(c); BOIL_AMP = b0; c.restore(); }
const LD_PZ = 2.6, LD_PIE = [830, 560, 330], LD_NS = 8, LD_SL = 6, LD_CREAM = '#FFF6D8';   // 8 slices like the clue page's pie; slice 6 (9 o'clock) is bought
const ldPFill = ldWMin[1] + 0.02, ldPOut = ldWStake[2] + 0.06, ldPHand = ldWAmz2[1] + 0.05, ldPStick = ldWCloud[1] + 0.02, ldPLet = ldPStick + 0.14;
const ldPCab = ldWBec[1] + 0.03, ldPPlug = ldWAnt[1] + 0.02;
const ldSlOut = tc => 14 * pop(since(tc, ldPFill + 0.2, 0.3)) + 22 * snap(tc, ldPOut, 0.22);
const ldSlMid = (tc, k = 0.62) => { const [px, py, r] = LD_PIE, am = -Math.PI / 2 + (LD_SL + 0.5) / LD_NS * Math.PI * 2, o = ldSlOut(tc); return [px + Math.cos(am) * (r * k + o), py + Math.sin(am) * (r * k + o)]; };
// the cable from the cloud sticker, round under the pie, into its cream part (plug at the end)
function ldCabPts(tc) { const [mx, my] = ldSlMid(tc), P = [[mx, my + 30], [mx - 40, my + 140], [430, 760], [520, 930], [800, 990], [1080, 950], [1150, 830], [1040, 720]];
  const Q = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c2 = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < 10; k++) { const u = k / 10, u2 = u * u, u3 = u2 * u; Q.push([0, 1].map(j => 0.5 * ((2 * b[j]) + (-a[j] + c2[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c2[j] - d[j]) * u2 + (-a[j] + 3 * b[j] - 3 * c2[j] + d[j]) * u3))); } }
  Q.push(P[P.length - 1]); return Q; }
function ldPieWall(c, t) { const tc = twos(t), [px, py, r] = LD_PIE;
  mshape(c, q => q.rect(-90, -90, 2100, 1260), RN_WALL, { seed: 3990, dx: 9 });
  hair(c, q => { for (let y = 120; y < 1080; y += 160) { q.moveTo(-40, y); q.lineTo(1960, y); } }, 3991, { lw: 1.6 });          // faint wall seams
  const sw = clamp((tc - ldPFill) / 0.26), out = ldSlOut(tc);
  pie(c, px, py, r, LD_NS, { col: LD_CREAM, hl: i => i === LD_SL && sw >= 1, hlCol: PB.marigold, out, seed: 3992 });
  if (sw > 0 && sw < 1) { const a0 = -Math.PI / 2 + LD_SL / LD_NS * Math.PI * 2, a1 = a0 + Math.PI * 2 / LD_NS * E(sw); mshape(c, q => { q.moveTo(px, py); q.arc(px, py, r, a0, a1); q.closePath(); }, PB.marigold, { seed: 3999, dx: 2, dy: 1, lw: 3 }); }
  // the cable: snakes out from under the sticker on "becomes", its plug pushes into the pie on "Anthropic's"; the pie pulses once
  const cp = since(tc, ldPCab, ldPPlug - 0.06 - ldPCab); if (cp > 0) { const Q = ldCabPts(tc); strokePart(c, Q, E(cp), PT.slate, 16);
    const n = Math.max(2, Math.floor(Q.length * E(cp))), [ex, ey] = Q[n - 1], [qx, qy] = Q[n - 2], a = Math.atan2(ey - qy, ex - qx), push = cp >= 1 ? 10 * E((tc - ldPPlug + 0.06) / 0.06) : 0;
    c.save(); c.translate(ex + Math.cos(a) * push, ey + Math.sin(a) * push); c.rotate(a); mshape(c, q => q.rect(-10, -17, 34, 34), PT.slate, { seed: 4001, dx: 1, dy: 1, lw: 2.4 });
    mshape(c, q => { q.rect(24, -11, 14, 6); q.rect(24, 5, 14, 6); }, PT.steel, { seed: 4002, dx: 0, dy: 0, lw: 1.6 }); c.restore(); }
  const pd = tc - ldPPlug; if (pd >= 0 && pd < 0.5) { const g = E(pd / 0.5); c.save(); c.globalAlpha = 0.9 * (1 - g); c.strokeStyle = PB.marigold; c.lineWidth = 10; c.beginPath(); c.arc(px, py, r + 20 + 50 * g, 0, 7); c.stroke(); c.restore(); }
  // the sticker: in the hand, slapped onto the slice on "cloud" (a kick), then stays
  const [mx, my] = ldSlMid(tc), hand = ldPHandAt(tc);
  if (tc >= ldPStick) ldCloud(c, mx, my, 1.5 * kick(tc - ldPStick), 4003, -0.06);
  else if (hand) ldCloud(c, hand[0] + 34, hand[1] - 30, 1.5, 4003, -0.06);
  if (hand) ldTopArm(c, LD_PAYER, hand[0], hand[1], 2.35, 'grip', 4005, -1);
  cue(c, t, ldPFill, 'MINORITY', 1440, 400, { size: 100, seed: 4010 }); }
// the hand: in from the bottom left, presses the sticker on, back out
function ldPHandAt(tc) { if (tc < ldPHand || tc > ldPLet + 0.36) return null; const [mx, my] = ldSlMid(tc), on = [mx - 34, my + 30], off = [-260, 1240];
  if (tc < ldPStick) { const k = E((tc - ldPHand) / (ldPStick - ldPHand)); return [lerp(off[0], on[0], k), lerp(off[1], on[1], k)]; }
  if (tc < ldPLet) { const pr = Math.sin(clamp((tc - ldPStick) / 0.12) * Math.PI) * 6; return [on[0] + pr, on[1] - pr]; }
  const k = E((tc - ldPLet) / 0.34); return [lerp(on[0], off[0], k), lerp(on[1], off[1], k)]; }

// ---------- racks_in: the hall fills ----------
// slots 0-5 stand (3-5 new, with stickers); wk1 pulls the slot-6 rack (walking ahead of it, one hand back on its edge), wk2 pushes the
// slot-7 rack from the truck (B's push pose). Each moving rack is the place's own rack for its slot (same seed: no pop when it parks).
const ldRP1 = ldWSup[1] + 0.2, ldRP2 = ldWSup[2] + 0.2, ldRCab = ldWMain[1] + 0.01, ldRHips = ldRP1 + 0.3;
const LD_R1 = { x0: 1250, x1: LD_SLOT(6), t0: ldR, t1: ldRP1, slot: 6 }, LD_R2 = { x0: 1480, x1: LD_SLOT(7), t0: ldR, t1: ldRP2, slot: 7 };
const ldRackX = (R, t) => lerp(R.x0, R.x1, Math.sin(clamp((t - R.t0) / (R.t1 - R.t0)) * Math.PI / 2));
const ldRack = (c, t, x, slot) => { PROPS.serverRack(c, x, 330, 116, 410, t, { seed: 1810 + slot * 3 }); ldRackSticker(c, x, 4020 + slot); };
const LD_WY = 795, LD_H1 = 372, LD_H2 = 352, LD_PD = 80, LD_LEAN = -0.12;
// wk1 pulls: facing left, ahead of the rack, his right hand back on its left edge
const ldW1X = tc => (tc < ldRHips ? ldRackX(LD_R1, tc) : LD_R1.x1) - 92;   // (no act() here: chk.js's own `act` shadows it in ppl)
function ldWk1R(t) { const tc = twos(t), rx = ldRackX(LD_R1, tc), moving = tc < LD_R1.t1, x = ldW1X(tc), ph = (LD_R1.x0 - rx) / (LD_H1 * 0.45) * Math.PI;
  const o = { x, y: LD_WY, H: LD_H1, f: -1, walk: moving ? ph : null, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * LD_H1 : 0, rot: moving ? 0.06 : 0, look: -0.4 };
  reachPose('ldPull1', o, 'l', [rx + 8, LD_WY - 0.5 * LD_H1], 'fist');   // (main chat 27 Nov: always registered, so a frame drawn on its own after ldRHips, e.g. a render segment, finds the pose)
  if (tc < ldRHips) { return { ...o, expr: moving ? 'cringe' : 'deadpan', pose: 'ldPull1', pose2: 'ldPull1', pb: 1 }; }
  return { ...o, ...turnAt(tc, ldRHips, -1, 1, 0.2), ...act([[0, 'deadpan', 'ldPull1'], [ldRHips, 'grin', 'hips']], tc) }; }
// wk2 pushes: right of the rack, both hands flat on its right side, leaning in (p3_rent.js rnPushPose, his height)
POSE.ldPush2 = { ...POSE.hang };
function ldWk2R(t) { const tc = twos(t), rx = ldRackX(LD_R2, tc), moving = tc < LD_R2.t1, x = rx + 116 + LD_PD, ph = (LD_R2.x0 - rx) / (LD_H2 * 0.45) * Math.PI;
  const o = { x, y: LD_WY, H: LD_H2, f: -1, walk: moving ? ph : null, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * LD_H2 : 0, rot: moving ? LD_LEAN + 0.015 * Math.sin(ph) : LD_LEAN * (1 - E((tc - LD_R2.t1) / 0.2)), look: 0.2 };
  reachPose('ldPush2L', { ...o, rot: LD_LEAN }, 'l', [rx + 113, LD_WY - 0.5 * LD_H2], 'open'); reachPose('ldPush2', { ...o, rot: LD_LEAN }, 'r', [rx + 83, LD_WY - 0.44 * LD_H2], 'open'); POSE.ldPush2.l = POSE.ldPush2L.l;
  return { ...o, expr: moving ? 'cringe' : 'grin', pose: 'ldPush2', pose2: 'ldPush2', pb: 1 }; }
// the cables: two lines snake from the truck's door across the floor to the racks (sampled along the place's cable curve, drawn from the door)
const ldBez = (a, b, c2, d, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map(j => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * c2[j] + u * u * u * d[j]); });
const LD_CAB1 = [...ldBez([1640, 790], [1400, 770], [1200, 840], [1000, 800]), ...ldBez([1000, 800], [700, 740], [600, 820], [300, 760]).slice(1)];
const LD_CAB2 = LD_CAB1.map(([x, y], i) => [x, y + 34 + 8 * Math.sin(i * 0.4)]).filter(([x]) => x > 520);
function ldCables(c, tc) { strokePart(c, LD_CAB1, E(since(tc, ldRCab, 0.55)), PT.slate, 8); const p2 = since(tc, ldRCab + 0.12, 0.45); if (p2 > 0) strokePart(c, LD_CAB2, E(p2), '#3A3A46', 7); }
function ldRacksIn(c, t) { const tc = twos(t), full = tc < ldRP1 ? 0.6 : tc < ldRP2 ? 0.7 : 0.8;
  ldHall(c, t, { racks: full, door: 1 }, cc => {
    ldOutside(cc, 1, q => ldTruck(q, LD_TK.x, LD_TK.gy1, LD_TK.s1, t, { doors: 1, cargo: 1 }));
    rnRuleNote(cc, t, { open: 1 });
    for (let i = 3; i < Math.round(full * 10); i++) ldRackSticker(cc, LD_SLOT(i), 4020 + i);
    ldCables(cc, tc);
    if (tc < ldRP2) ldRack(cc, t, ldRackX(LD_R2, tc), 7);
    if (tc < ldRP1) ldRack(cc, t, ldRackX(LD_R1, tc), 6); },
    cc => { whoR(cc, 'wk2', ldWk2R(t), t, []); whoR(cc, 'wk1', ldWk1R(t), t, []); }); }

// ---------- truck view drawing ----------
function ldTruckView(c, t) { const tc = twos(t), op = ldDoorOpen(tc), K = ldTruckAt(tc);
  ldHall(c, t, { racks: 0.3, door: op }, cc => {
    ldOutside(cc, op, q => { if (K) ldTruck(q, K.x, K.gy, K.s, t, { doors: E((tc - ldTDoors) / 0.22), rev: K.rev, cargo: 2 });
      ldPuff(q, tc, ldTBump, 1690, 736, 7, 4030); ldPuff(q, tc, ldTHiss, 1690, 728, 5, 4040, '#FFFFFF', 70); });
    rnRuleNote(cc, t, { open: op }); },
    cc => { if (tc >= ldTRun0) whoR(cc, 'wk2', ldWk2T(t), t, LD_WK2T);
      whoR(cc, 'wk1', ldWk1T(t), t, LD_WK1T); });
  swipeLabel(c, t, ldTSep, 600, 300, 'SEPTEMBER 2023', { size: 50, seed: 3980 }); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // HARD CUT from rent_sign on its exact end framing (z 1.173 at 1085, 470; a slow push on): wk1 where B left him; a jolt at the bump
  truck: { mv: MOVE.shake([1.173, 1085, 470], { hits: [[ldTBump, 9]] }), draw: ldTruckView, ppl: t => [P2(...LD_W1, 'wk1'), P2(ldW2X(twos(t)), LD_W2T.y, LD_W2T.H, 'wk2')] },
  // the script's insert, top-down on a crate lid (drifting framing)
  cheque_a: { mv: { a: [1.45, 960, 560], b: [1.52, 975, 570] }, draw: ldChequeTop },
  // close on the pie on the hall wall, a slow push
  pie_small: { mv: MOVE.push([LD_PZ, 960, 540]), draw: (c, t) => ldIns(c, LD_PZ, q => ldPieWall(q, t)) },
  // the hall from a little below (level), rising: the racks roll in, the cables snake; MAIN SUPPLIER on the wall right of the racks
  racks_in: { mv: LEVEL.low([1.06, 990, 475]), draw: (c, t) => { ldRacksIn(c, t); cue(c, t, ldRCab, 'MAIN SUPPLIER', 1270, 272, { size: 64, seed: 4050 }); },   // x 1270 (was 1330): main chat 30 Nov, its swipe touched the RENT DUE sign
    ppl: t => { const tc = twos(t); return [P2(ldW1X(tc), LD_WY, LD_H1, 'wk1'), P2(ldRackX(LD_R2, tc) + 116 + LD_PD, LD_WY, LD_H2, 'wk2')]; } } });

// ---------- sounds (no bed: block B's hall bed runs through racks_in) ----------
// Big beat: the truck bumping the dock at ldTBump (~38.05 s, in the pause after "landlords."), anchor 'body-fall-heavy' (dry thud) +
// 'metal-plate-drop' (the clank) + 'drum-impact-subtle' (dry body), with the camera jolt, the truck's bounce and the dust.
const LD_GAG = -8;   // the background gag sits ~8 dB under the story's sounds
EVENT_BLOCKS.push((add, ev, S) => {
  // truck: the roller door rattles up, the engine (reversing), THE BUMP, the air brake, SEPTEMBER 2023, the rear doors swing open and bang
  add(ldTDoor, 'metal-sliding-door', ldLv('metal-sliding-door', -27)); add(ldTDoor + 0.1, 'quick-swoosh-accent', -30);
  add(ldTRev, 'car-engine-start', ldLv('car-engine-start', -31));
  add(ldTBump, 'body-fall-heavy', ldLv('body-fall-heavy', -19)); add(ldTBump, 'metal-plate-drop', ldLv('metal-plate-drop', -24)); add(ldTBump + 0.01, 'drum-impact-subtle', ldLv('drum-impact-subtle', -25));
  add(ldTHiss, 'short-wind-swoosh', ldLv('short-wind-swoosh', -31)); add(ldTSep, S.badge, -14);
  add(ldTDoors, 'quick-swoosh-accent', -24); add(ldTBang, 'door-hard-shut', ldLv('door-hard-shut', -28)); add(ldTBang + 0.06, 'metal-tap-pin', ldLv('metal-tap-pin', -32));
  add(ldTGrin, 'sweep-small', -28);
  // the gag (~8 dB under): running steps, the skid, the puff (a sigh in the gap), the cap, standing to attention
  ev.push(...stepEvents(ldTRun0, ldTRun1, LD_W2T.x1 - LD_W2T.x0, { stride: 140, gain: -24 + LD_GAG })); add(ldTRun1 - 0.05, 'sweep-small', -22 + LD_GAG);
  ev.push(...voxEvents(LD_WK2T, 'm', -24 + LD_GAG)); add(ldTCap, 'sweep-small', -28 + LD_GAG); add(ldTAtt, 'quick-swoosh-accent', -28 + LD_GAG);
  // cheque_a: slides in under the hand, AMAZON, UP TO, the sum, two pats, sparkle + coin, the hand away
  add(ldQIn, S.slide, -14); add(ldQIn + ldQDur, PROP_SND.paper, -20); add(ldQTag, S.write, -20); add(ldQTag + 0.12, S.badge, -14);
  add(ldQUp, S.write, -14); add(ldQAmt, S.write, -10); ldQPat.forEach((p, i) => add(p, 'paper-flick', -22 - i * 2));
  add(ldQCoin, 'gold-coin-prize', -16); add(ldQOut, 'sweep-small', -26);
  // pie_small: the slice floods marigold, MINORITY, it slides out (gap), the hand with the sticker, the slap, the cable, the plug, the pulse
  add(ldPFill, S.pop, -14); ev.push(...cueEvents([{ t: ldPFill }])); add(ldPOut, 'sweep-small', -22); add(ldPOut + 0.02, 'paper-slide', ldLv('paper-slide', -30));
  add(ldPHand, 'quick-swoosh-accent', -26); add(ldPStick, 'tape-switch', ldLv('tape-switch', -24)); add(ldPStick + 0.01, 'paper-flick', -18); add(ldPLet, 'sweep-small', -28);
  add(ldPCab, 'rattle-shaker', ldLv('rattle-shaker', -32)); add(ldPCab + 0.02, 'quick-swoosh-accent', -26); add(ldPPlug, 'lock-tap', ldLv('lock-tap', -22));
  // racks_in: two racks roll (rumble), steps, the cables snake + MAIN SUPPLIER, wk1 parks (clunk), turns, hands on hips; wk2 parks (pause)
  add(ldR + 0.02, 'heavy-sliding-door', ldLv('heavy-sliding-door', -30)); add(ldR + 0.12, 'heavy-sliding-door', ldLv('heavy-sliding-door', -32));
  ev.push(...stepEvents(ldR, ldRP1, LD_R1.x0 - LD_R1.x1, { stride: 120, gain: -26 }), ...stepEvents(ldR, ldRP2, LD_R2.x0 - LD_R2.x1, { stride: 150, gain: -28 }));
  add(ldRCab, 'rattle-shaker', ldLv('rattle-shaker', -31)); ev.push(...cueEvents([{ t: ldRCab }]));
  add(ldRP1, 'metal-plate-drop', ldLv('metal-plate-drop', -28)); add(ldRHips, 'quick-swoosh-accent', -28);
  add(ldRP2, 'metal-plate-drop', ldLv('metal-plate-drop', -29)); add(ldRP2 + 0.15, S.step, -26);
});

// ============================== script v2.3 (30 Nov): the three new lines at the end of a3_amazon, six new views ==============================
// "It's a package deal. Amazon puts money in, and Anthropic runs its AI on Amazon's computers and chips. A month later, Google commits up to two
// billion more. And according to the AI newsletter The Batch, Anthropic agrees to spend three billion on Google's cloud, over four years.
// Two landlords, one tenant." (Kai's final voice). Every time below comes from these words.
const ldK = V0('package'), ldM = V0('money_in'), ldC = V0('chips_in'), ldG = V0('cheque_g'), ldB = V0('cloud_bill'), ldY = V0('years_4'), ldY1 = V1('years_4');
const ldWPack = wd('package', ldK - 0.3), ldWDeal = wd('deal', ldWPack[1]), ldWAmzK = wd('Amazon', ldWDeal[1]), ldWMoney = wd('money', ldWAmzK[1]);
const ldWRuns = wd('runs', ldWMoney[1]), ldWAI = wd('AI', ldWRuns[1]), ldWAmzS = wd("Amazon's", ldWAI[1]), ldWComp = wd('computers', ldWAmzS[1]), ldWChips = wd('chips', ldWComp[1]);
const ldWMonth = wd('month', ldWChips[1]), ldWGoog = wd('Google', ldWMonth[1]), ldWUpG = wd('up', ldWGoog[1]), ldWTwo = wd('two', ldWUpG[1]), ldWBilG = wd('billion', ldWTwo[1]), ldWMore = wd('more', ldWBilG[1]);
const ldWAcc = wd('according', ldWMore[1]), ldWBatch = wd('Batch', ldWAcc[1]), ldWAgree = wd('agrees', ldWBatch[1]), ldWThree = wd('three', ldWAgree[1]), ldWGoogS = wd("Google's", ldWThree[1]), ldWCloudG = wd('cloud', ldWGoogS[1]);
const ldWFourY = wd('four', ldWCloudG[1]), ldWYears = wd('years', ldWFourY[1]), ldWTwoL = wd('two', ldWYears[1]), ldWLords = wd('landlords', ldWTwoL[1]), ldWOne = wd('one', ldWLords[1]), ldWTenant = wd('tenant', ldWOne[1]);

// ---------- drawing at a scale with the kit's line weight (inserts draw in screen units, as ldIns; k = line factor in the parent space) ----------
const ldSh = (c, path, fill, o = {}) => mshape(c, path, fill, { ...o, lw: (o.lw ?? 3) * ldLK, dx: (o.dx ?? 2) * ldLK, dy: (o.dy ?? 1) * ldLK });
function ldAt(c, x, y, s, k, fn) { const p = ldLK, b0 = BOIL_AMP; c.save(); c.translate(x, y); c.scale(s, s); ldLK = k / s; BOIL_AMP = b0 / s; try { fn(c); } finally { ldLK = p; BOIL_AMP = b0; c.restore(); } }
const LD_GBLUE = '#4F86C6';                                                  // Google's plain mark: a cloud in Part 2's Google blue (p2_google.js ggBLUE)
const LD_PAYER2 = { skin: '#E9B48F', top: '#7E72A6' };                       // Google's payer: a plain violet sleeve (generic, no logo)

// ---------- rack LEDs. The kit's serverRack (places.js) lights each LED from the FIRST output of a Park-Miller rng seeded ~56,000 + 101·k (k the
// blink clock), which only grows with k: every kit rack is fully lit before ~48 s and fully DARK from ~51 s (kit bug, reported in the hand-back).
// This block's racks use a mixed hash (the rng's 2nd output), each LED staggered to change at most every ~0.75 s; ldLeds paints the kit racks'
// LEDs of the hall slots over the kit's (exact spots: rack x + 86 - 18j, y 365 + 44i, r 5), before the stickers go on ----------
const ldLit = (sd, i, j, k) => { const kk = Math.floor((k + (sd + i * 5 + j * 3) % 3) / 3), r = rng(sd * 7919 + i * 977 + j * 131 + kk * 7349 + 12345); r(); return r() < 0.6; };
function ldLeds(c, t, n = 8) { const k = Math.floor(ptw(t) * 4);
  for (let s = 0; s < n; s++) { const rx = LD_SLOT(s), sd = 1810 + s * 3; for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const on = ldLit(sd, i, j, k);
    c.save(); c.fillStyle = on ? (j === 2 ? PB.coral : PB.mint) : '#3A3A46'; c.beginPath(); c.arc(rx + 86 - j * 18, 365 + i * 44, 5, 0, 7); c.fill(); c.restore(); } } }

// ---------- the deal's rack (Amazon's, local units 128 x 450, castors below): unit rows, a little display (the AI shows on it), a row with
// Amazon's cloud sticker, a bay of 4 chip sockets. o.on 0..1 (powered: the rows light top to bottom), o.brain (pop), o.chips (0..4), o.surge ----------
const LD_ROWS = [14, 60, 106, 152, 276], LD_SOCK = [24, 51, 78, 105];
function ldBrain(c, x, y, r, col, sd) { if (r < 0.5) return; const P = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2, b = 1 + 0.08 * Math.abs(Math.sin(a * 5)); P.push([x + Math.cos(a) * r * b, y + Math.sin(a) * r * 0.74 * b]); }
  ldSh(c, q => { q.moveTo(P[0][0], P[0][1]); P.forEach(p => q.lineTo(p[0], p[1])); q.closePath(); }, col, { seed: sd, lw: 2.4 });   // p3_rent.js rnBrain's doodle, this file's line weight
  ldSh(c, q => { q.moveTo(x, y - r * 0.7); q.bezierCurveTo(x - r * 0.15, y - r * 0.25, x + r * 0.15, y + r * 0.2, x, y + r * 0.7); q.moveTo(x - r * 0.65, y - r * 0.1); q.quadraticCurveTo(x - r * 0.4, y - r * 0.4, x - r * 0.2, y);
    q.moveTo(x + r * 0.2, y + r * 0.1); q.quadraticCurveTo(x + r * 0.45, y + r * 0.45, x + r * 0.7, y + r * 0.05); }, null, { seed: sd + 1, lw: 2, dx: 0, dy: 0 }); }
// a chip (p3_rent.js rnChip's look: dark square, gold pins), with Amazon's tiny cloud on it ("chips tagged AMAZON")
function ldChip(c, x, y, rot, s, sd) { ldAt(c, x, y, s, ldLK, q => { q.rotate(rot);
  ldSh(q, p => { for (const k of [-8, 0, 8]) { p.moveTo(k, -20); p.lineTo(k, 20); p.moveTo(-20, k); p.lineTo(20, k); } }, null, { seed: sd + 2, lw: 3, ink: '#C9A13B', dx: 0, dy: 0 });
  ldSh(q, p => p.rect(-15, -15, 30, 30), '#3A3A46', { seed: sd, dx: 1, dy: 1, lw: 2.4 }); ldSh(q, p => p.rect(-8, -8, 16, 16), '#6E6E80', { seed: sd + 1, dx: 0, dy: 0, lw: 1.6 });
  ldCloud(q, 0, -1, 0.17, sd + 3); }); }
function ldRackArt(c, t, o = {}) { const k = Math.floor(ptw(t) * 4), on = o.on ?? 0, sg = o.surge || 0, n = o.chips || 0;
  // the surge's glow: a soft mint light round the rack (a radial falloff centred on the bay, no hard edge), and a halo round every LED
  const glow = (x, y, r, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(214,250,230,${a})`); g.addColorStop(0.45, `rgba(201,245,221,${a * 0.5})`);
    g.addColorStop(1, 'rgba(201,245,221,0)'); c.save(); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); };
  if (sg > 0) glow(64, 340, 175, 0.8 * sg);
  for (const cx of [18, 110]) ldSh(c, q => q.arc(cx, 459, 9, 0, 7), PB.ink, { seed: 4100 + cx, dx: 0, dy: 0, lw: 2 });   // castors
  ldSh(c, q => q.rect(0, 0, 128, 450), PT.slate, { seed: 4102, lw: 3.4 });
  const led = (x, y, lit, j, r = 5) => { if (lit && sg > 0.2) glow(x, y, r * 3.4, 0.7 * sg);
    c.save(); c.fillStyle = lit ? (sg > 0.2 ? '#7CF0B4' : j === 2 ? PB.coral : PB.mint) : '#3A3A46'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); };
  LD_ROWS.forEach((uy, i) => { c.save(); c.fillStyle = '#5E5E6E'; c.fillRect(12, uy, 104, 36); c.restore(); const lit = sg > 0.2 || on >= (i + 1) / LD_ROWS.length;
    for (let j = 0; j < 3; j++) led(98 - j * 17, uy + 18, lit && (sg > 0.2 || ldLit(4103, i, j, k)), j); });
  ldCloud(c, 38, 294, 0.5, 4111);                                                                      // Amazon's sticker (its row's left end)
  ldSh(c, q => q.rect(12, 204, 104, 64), '#3A3A46', { seed: 4112, dx: 0, dy: 0, lw: 2.4 });                       // the little display
  ldSh(c, q => q.rect(19, 211, 90, 50), on > 0.5 ? '#2C4048' : '#26262F', { seed: 4113, dx: 0, dy: 0, lw: 1.6 });
  if (o.brain) ldBrain(c, 64, 236, 21 * o.brain, PB.coral, 4114);
  ldSh(c, q => q.rect(8, 326, 112, 82), '#26262F', { seed: 4116, dx: 0, dy: 0, lw: 2.6 });                         // the bay: 4 chip sockets
  LD_SOCK.forEach((cx, i) => { ldSh(c, q => q.rect(cx - 11, 355, 22, 22), '#3A3A46', { seed: 4117 + i, dx: 0, dy: 0, lw: 1.6 });
    ldSh(c, q => { for (const d of [-6, 0, 6]) { q.moveTo(cx + d, 358); q.lineTo(cx + d, 374); } }, null, { seed: 4121 + i, lw: 1.2, ink: '#C9A13B', dx: 0, dy: 0 });
    led(cx, 340, n > i, 0, 3.4); });
  ldSh(c, q => { for (let y = 420; y < 446; y += 8) { q.moveTo(16, y); q.lineTo(112, y); } }, null, { seed: 4125, lw: 1.4, ink: '#8A8A9A', dx: 0, dy: 0 });   // the base's vents
  for (let i = 0; i < Math.min(4, n); i++) ldChip(c, LD_SOCK[i], 366, 0, 0.62, 4126 + i * 4); }

// ---------- the deal (package, money_in): the Amazon cheque (cheque_a's, $4,000,000,000 UP TO, signed) on a little rolling stand + the rack,
// one coral ribbon round both, a bow at the seam, a gift tag ONE DEAL. Page units at the hall's scale (it stands left of wk1, x 834).
const LD_BQ = { x: 112, y: 640, w: 320, h: 134 }, LD_BR = { x: 440, y: 412 }, LD_BAND = { y: 754, h: 17, x0: 106, x1: 574 }, LD_BOW = [436, 762], LD_FLY = 880;
function ldCheq(c, x, y, w, h, amount, o = {}) { const sd = o.seed || 4130;   // p3.js cheque(), drawn with this file's line weight (the same look)
  ldSh(c, q => q.rect(x, y, w, h), CHEQUE, { seed: sd, dx: 7, dy: 5, lw: 3.4 }); ldSh(c, q => q.rect(x, y, w, h * 0.16), PB.mint, { seed: sd + 1, dx: 2, dy: 1, lw: 3.4 });
  ldSh(c, q => { q.moveTo(x + w * 0.06, y + h * 0.84); q.lineTo(x + w * 0.5, y + h * 0.84); q.moveTo(x + w * 0.6, y + h * 0.84); q.lineTo(x + w * 0.94, y + h * 0.84); }, null, { seed: sd + 2, lw: 2.6 });
  mtext(c, 'PAY', x + w * 0.1, y + h * 0.36, h * 0.13, null, { seed: sd + 3 }); mtext(c, 'UP TO', x + w * 0.29, y + h * 0.37, h * 0.15, PB.coral, { seed: sd + 5 });
  mtext(c, amount, x + w / 2, y + h * 0.64, h * 0.26, PB.teal, { seed: sd + 4 });
  const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([x + w * (0.62 + 0.3 * u), y + h * 0.8 - Math.abs(Math.sin(u * 19)) * h * 0.08]); } strokePart(c, P, 1, PB.ink, 3.4 * ldLK); }
function ldChequeStand(c, x, y) { const { w, h } = LD_BQ;   // two slim wooden legs on castors under the cheque, then the cheque
  for (const [a, b] of [[38, 28], [w - 38, w - 28]]) { ldSh(c, q => { q.moveTo(x + a - 5, y + h - 8); q.lineTo(x + b - 5, LD_FLY - 16); q.lineTo(x + b + 5, LD_FLY - 16); q.lineTo(x + a + 5, y + h - 8); q.closePath(); }, WOOD, { seed: 4140 + a, lw: 2.4 });
    ldSh(c, q => q.arc(x + b, LD_FLY - 9, 9, 0, 7), PB.ink, { seed: 4142 + a, dx: 0, dy: 0, lw: 2 }); }
  ldCheq(c, x, y, w, h, '$4,000,000,000'); }
// the ribbon: a band across the front from x0 to x1 (p: drawn out from the bow both ways); its two ends turn round the sides
function ldBand(c, x0, x1, p = 1) { const { y, h } = LD_BAND, bx = LD_BOW[0], a = lerp(bx, x0, p), b = lerp(bx, x1, p); if (p <= 0) return;
  ldSh(c, q => q.rect(a, y, b - a, h), PB.coral, { seed: 4150, lw: 2.4 });
  if (p >= 1) for (const e of [a, b]) ldSh(c, q => q.rect(e - 5, y - 3, 10, h + 6), hexMix(PB.coral, PB.ink, 0.3), { seed: 4151 + (e > bx ? 1 : 0), dx: 0, dy: 0, lw: 2 }); }
// the bow at the seam (s: its pop), a flat knot before it pops
function ldBow(c, x, y, s) { ldAt(c, x, y, 1, ldLK, q => { if (s > 0.02) { q.save(); q.scale(s, s);
    for (const g of [-1, 1]) { ldSh(q, p => p.ellipse(g * 26, -12, 26, 15, g * 0.35, 0, 7), PB.coral, { seed: 4154 + g, lw: 2.4 });
      ldSh(q, p => { p.moveTo(g * 4, 6); p.lineTo(g * 22, 40); p.lineTo(g * 10, 37); p.lineTo(0, 9); p.closePath(); }, PB.coral, { seed: 4157 + g, lw: 2.2 }); }
    q.restore(); }
  ldSh(q, p => p.ellipse(0, 0, 10, 12, 0, 0, 7), hexMix(PB.coral, PB.ink, 0.2), { seed: 4160, dx: 1, dy: 1, lw: 2.4 }); }); }
// the gift tag ONE DEAL: drops from the knot at t0 on its string and swings to rest
function ldGiftTag(c, t, t0, x, y) { const d = t - t0; if (d < 0) return; const L = 12 + 26 * E(clamp(d / 0.16)), th = 0.1 + 0.34 * Math.exp(-2.4 * d) * Math.sin(9 * d);
  ldAt(c, x, y, 1, ldLK, q => { q.rotate(-th); ldSh(q, p => { p.moveTo(0, 0); p.lineTo(0, L); }, null, { seed: 4162, lw: 2, dx: 0, dy: 0 }); q.translate(0, L); q.rotate(0.12);
    ldSh(q, p => { p.moveTo(-10, -6); p.lineTo(104, -6); p.lineTo(104, 40); p.lineTo(-10, 40); p.lineTo(-22, 17); p.closePath(); }, '#FFF6D8', { seed: 4163, lw: 2.4 });
    ldSh(q, p => p.arc(-8, 17, 4, 0, 7), null, { seed: 4164, lw: 1.6, dx: 0, dy: 0 });
    mtext(q, 'ONE DEAL', 46, 25, 23, PB.coral, { seed: 4165 }); }); }
// the deal at a moment: st.dx (it rolls in), st.qx (the cheque slides in), st.rx (the rack rolls out), st.band [x0, x1, p], st.bow, st.tag (t0), st.on, st.brain
function ldDeal(c, t, st) { const qx = LD_BQ.x + st.dx + (st.qx || 0), rx = LD_BR.x + st.dx + (st.rx || 0);
  ldChequeStand(c, qx, LD_BQ.y);
  ldAt(c, rx, LD_BR.y + (st.ry || 0), 1, ldLK, q => ldRackArt(q, t, { on: st.on, brain: st.brain }));
  ldBand(c, st.band[0] + st.dx, st.band[1] + st.dx, st.band[2]);
  if (st.band[2] >= 1) ldBow(c, LD_BOW[0] + st.dx + (st.bx || 0), LD_BOW[1], st.bow);   // the knot only once the ribbon is round
  if (st.tag != null) ldGiftTag(c, t, st.tag, LD_BOW[0] + st.dx + (st.bx || 0), LD_BOW[1] + 8); }

// ---------- package (medium, the hall): the deal rolls in from the left, the ribbon wraps both on "package", the bow pops on "deal" ----------
const ldKLook = ldK + 0.08, ldKRoll = 0.3, ldKWrap = ldWPack[1] + 0.06, ldKBow = ldWDeal[1] + 0.02, ldKTag = ldKBow + 0.07, ldKThumb = ldWAmzK[1] - 0.04;
const ldBunK = tc => ({ dx: -560 * Math.pow(1 - clamp((tc - ldK) / ldKRoll), 3), band: [LD_BAND.x0, LD_BAND.x1, E(clamp((tc - ldKWrap) / 0.2))], bow: tc < ldKBow ? 0 : pop(clamp((tc - ldKBow) / 0.25)), tag: ldKTag, on: 0 });
// wk1: racks_in's end (x 834, facing right, grin, hands on hips); the rumble turns him to the deal (eyebrows up), a nod on "deal" ("mm-hmm"
// in the gap), a thumbs-up at it on "Amazon"
const LD_WK1K = [['raise', ldKLook + 0.02, { vox: false }], ['nod', ldKBow + 0.06, { vox: 'vox-mmhmm', voxAt: 0.3 }]];
function ldWk1K(t) { const tc = twos(t); return { x: 834, y: LD_WY, H: LD_H1, look: 0.2, ...turnAt(tc, ldKLook, 1, -1, 0.45), ...act([[0, 'grin', 'hips'], [ldKThumb, 'grin', 'thumbs']], tc) }; }
function ldPackage(c, t) { const tc = twos(t);
  ldHall(c, t, { racks: 0.8, door: 1 }, cc => { rnRuleNote(cc, t, { open: 1 }); ldLeds(cc, t); for (let i = 3; i < 8; i++) ldRackSticker(cc, LD_SLOT(i), 4020 + i); ldCables(cc, ldZ + 5); },
    cc => { whoR(cc, 'wk1', ldWk1K(t), t, LD_WK1K); ldDeal(cc, t, ldBunK(tc)); }); }   // (wk2 stays at his rack, x 1258, outside this frame: not drawn)

// ---------- money_in (insert, screen units): the cheque slides into the ribbon on "money in" and pushes the rack out of its other end; the
// band snaps tight round the cheque; the rack powers up on "runs", the AI (a coral brain) shows on its display on "AI", its cloud glints on "Amazon's" ----------
const LD_MS = 2.9, LD_MC = [408, 704];                                       // the hall point at the frame's centre, the scale
const ldMTag = ldM + 0.04, ldMS0 = Math.max(ldM + 0.12, ldWMoney[1] + 0.22), ldMStop = ldMS0 + 0.6, ldMSnap = ldMStop + 0.12;
const ldMOn = ldWRuns[1] + 0.03, ldMBrain = ldWAI[1] + 0.02, ldMGlint = ldWAmzS[1] + 0.06;
function ldBunM(tc) { const qx = 110 * E(clamp((tc - ldMS0) / 0.35)), roll = 130 * (1 - Math.pow(1 - clamp((tc - ldMS0 - 0.03) / 0.57), 3)), rx = Math.max(qx - 8, roll);
  const sn = E(clamp((tc - ldMSnap) / 0.12)), d = tc - ldMStop, ry = d > 0 && d < 0.5 ? -3 * Math.exp(-7 * d) * Math.abs(Math.sin(d * 22)) : 0;
  return { dx: 0, qx, rx, ry, band: [lerp(LD_BAND.x0, LD_BQ.x + 110 - 6, sn), lerp(LD_BAND.x1, LD_BQ.x + LD_BQ.w + 110 + 6, sn), 1], bow: 1, tag: ldKTag,
    on: clamp((tc - ldMOn) / 0.3), brain: tc < ldMBrain ? 0 : pop(clamp((tc - ldMBrain) / 0.3)) }; }
// the hall behind at this scale (places.js serverhall: wall, floor tiles, the racks of slots 0-4, the cables), the inserts' line weight
function ldBgRack(c, x, y, w, h, t, sd) { const k = Math.floor(ptw(t) * 4); ldSh(c, p => p.rect(x, y, w, h), PT.slate, { seed: sd, lw: 3.4 });
  const n = Math.floor((h - 30) / 44); for (let i = 0; i < n; i++) { const uy = y + 18 + i * 44; c.save(); c.fillStyle = '#5E5E6E'; c.fillRect(x + 12, uy, w - 24, 34); c.restore();
    for (let j = 0; j < 3; j++) { const on = ldLit(sd, i, j, k); c.save(); c.fillStyle = on ? (j === 2 ? PB.coral : PB.mint) : '#3A3A46'; c.beginPath(); c.arc(x + w - 30 - j * 18, uy + 17, 5, 0, 7); c.fill(); c.restore(); } } }
function ldMoneyBack(c, t) { ldSh(c, q => q.rect(0, 100, 1000, 640), RN_WALL, { seed: 4300, line: false, dx: 0, dy: 0 }); ldSh(c, q => q.rect(0, 740, 1000, 260), RN_FLOOR, { seed: 4301, line: false, dx: 0, dy: 0 });
  ldSh(c, q => { for (const y of [800, 868, 950]) { q.moveTo(0, y); q.lineTo(1000, y); } for (let x = 40; x < 1000; x += 150) { q.moveTo(x, 744); q.lineTo(x - 40, 1000); } }, null, { seed: 4302, lw: 2, ink: hexMix(RN_FLOOR, PB.ink, 0.16), dx: 0, dy: 0 });
  ldSh(c, q => { q.moveTo(0, 740); q.lineTo(1000, 740); }, null, { seed: 4303, lw: 2.4 });
  for (let i = 0; i < 5; i++) ldBgRack(c, LD_SLOT(i), 330, 116, 410, t, 1810 + i * 3);
  strokePart(c, LD_CAB1, 1, PT.slate, 8); strokePart(c, LD_CAB2, 1, '#3A3A46', 7); }
const ldMX = x => 960 + (x - LD_MC[0]) * LD_MS, ldMY = y => 540 + (y - LD_MC[1]) * LD_MS;
function ldMoneyIn(c, t) { const tc = twos(t), st = ldBunM(tc);
  ldAt(c, ldMX(0), ldMY(0), LD_MS, 1.25, q => { ldMoneyBack(q, t); ldDeal(q, t, st); });
  // AMAZON rides with the cheque (between its stand's legs); a glint off the rack's cloud sticker on "Amazon's"
  const qx = st.qx * LD_MS; arrowTag(c, t, ldMTag, [ldMX(210) + qx, ldMY(846)], [ldMX(236) + qx, ldMY(742)], 'AMAZON', { size: 44, seed: 4310 });
  const rx = LD_BR.x + st.rx; ldSpark(c, tc, ldMGlint, [[ldMX(rx + 70), ldMY(678), 26], [ldMX(rx + 14), ldMY(712), 18]]); }

// ---------- chips_in (close-up, screen units): the rack's bay; four chips, each with Amazon's tiny cloud, drop and click into their sockets on
// "computers and chips"; in the pause after "chips." the rack SURGES (THE BIG BEAT): every light on, a flash, sparks, the camera jolts ----------
const LD_CS = 6.4, LD_CO = [960 - 64 * 6.4, 520 - 367 * 6.4];               // the rack's local origin on screen (the bay centred)
const ldCTag = ldC + 0.05, ldCChip = [ldC + 0.12, ldC + 0.34, ldC + 0.55, ldWChips[1] + 0.03], ldCBoom = ldWChips[2] + 0.1, ldCDate = ldWMonth[1] + 0.02;
function ldChipsIn(c, t) { const tc = twos(t), n = ldCChip.filter(x => tc >= x).length, sg = tc < ldCBoom ? 0 : Math.exp(-2.2 * (tc - ldCBoom)) * 0.8 + 0.2;
  mshape(c, q => q.rect(-60, -60, 2040, 390), RN_WALL, { seed: 4320, dx: 9 }); mshape(c, q => q.rect(-60, 330, 2040, 820), RN_FLOOR, { seed: 4321, dx: 9 });
  hair(c, q => { q.moveTo(-40, 330); q.lineTo(1960, 330); for (const y of [560, 840]) { q.moveTo(-40, y); q.lineTo(1960, y); } }, 4322, { lw: 1.6 });
  ldAt(c, LD_CO[0], LD_CO[1], LD_CS, 1.3, q => { ldRackArt(q, t, { on: 1, chips: n, surge: sg });
    // the chip in the air: falls from above its socket and clicks in (a squash on the click)
    ldCChip.forEach((t0, i) => { const d = tc - (t0 - 0.16); if (d < 0 || d >= 0.16) return; const u = d / 0.16; ldChip(q, LD_SOCK[i], 366 - 90 * (1 - u * u), 0.7 * (1 - u), 0.62, 4126 + i * 4); }); });
  // the surge: a white flash over the bay and sparks flying out of it
  // (the flash is a soft radial white bloom centred on the bay that fades out from the middle, not a box)
  const d = tc - ldCBoom; if (d >= 0 && d < 0.3) { const a = 1 - E(d / 0.3), r = 560 + 160 * E(d / 0.3), g = c.createRadialGradient(960, 500, 0, 960, 500, r);
    g.addColorStop(0, `rgba(255,255,255,${0.85 * a})`); g.addColorStop(0.4, `rgba(255,255,255,${0.5 * a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.save(); c.fillStyle = g; c.fillRect(960 - r, 500 - r, 2 * r, 2 * r); c.restore(); }
  // sparks: they shrink as they fly and fade out before they get small (no specks left behind)
  if (d >= 0 && d < 0.7) { const g = E(d / 0.7); [[0.1, -1], [0.6, -0.8], [-0.5, -0.9], [1, -0.2], [-1, -0.3], [0.8, 0.5]].forEach(([vx, vy], i) => { const s = (1 - g) * (i % 2 ? 26 : 38);
      if (s > 10) { c.save(); c.globalAlpha = clamp((s - 10) / 8); ldStar(c, 960 + vx * (430 + 260 * g), 500 + vy * (260 + 200 * g), s, 4330 + i); c.restore(); } }); }
  arrowTag(c, t, ldCTag, [110, 470], [690, 470], 'AMAZON', { size: 44, seed: 4340 });
  swipeLabel(c, t, ldCDate, 110, 960, 'OCTOBER 2023', { size: 50, seed: 4342 }); }

// ---------- cheque_g (insert, top-down on the same crate lid as cheque_a, now empty): a violet-sleeved hand (Google's payer, generic) slides the
// second cheque in from the right; GOOGLE points at it; UP TO on "up", $2,000,000,000 on "two"; two pats; on "more." the hand slaps Google's
// blue cloud sticker on the band; a sparkle + coin; the hand goes; the draft from the open door lifts the cheque's corner (block B's flap) ----------
const LD_G = { c0: [2150, 470], c1: [960, 560], w: 600, h: 250, grip: [215, -40] };
const ldGIn = ldG - 0.04, ldGDur = 0.24, ldGTag = ldWGoog[1] + 0.1, ldGUp = ldWUpG[1] + 0.01, ldGAmt = ldWTwo[1] + 0.01, ldGPat = [ldWBilG[1] + 0.06, ldWBilG[1] + 0.24];
const ldGLift = ldGPat[1] + 0.1, ldGStick = Math.max(ldGLift + 0.1, ldWMore[1] + 0.04), ldGLet = ldGStick + 0.12, ldGCoin = ldWMore[2] + 0.04, ldGOut = ldGCoin + 0.08, ldGFlap = ldWAcc[1] + 0.06;
const ldGAt = tc => { const k = E(clamp((tc - ldGIn) / ldGDur)); return [lerp(LD_G.c0[0], LD_G.c1[0], k), lerp(LD_G.c0[1], LD_G.c1[1], k)]; };
const ldGFl = tc => { const d = tc - ldGFlap; return d < 0 || d > 1.1 ? 0 : Math.abs(Math.sin(d * 12)) * Math.exp(-3.4 * d); };
function ldGHand(tc, cx, cy) { const { w, h } = LD_G, dip = ldGPat.reduce((s, p0) => s + Math.max(0, Math.sin(clamp((tc - p0) / 0.12) * Math.PI)), 0) * 7;
  const on = [cx + LD_G.grip[0] + 0.5 * dip, cy + LD_G.grip[1] + 0.9 * dip], st = [cx + w / 2 - 22, cy - h / 2 + 34], up = [st[0] + 30, st[1] - 40];
  const press = Math.max(0, Math.sin(clamp((tc - ldGStick) / 0.12) * Math.PI)) * 6;
  if (tc < ldGLift) return on;
  if (tc < ldGStick) { const k = E((tc - ldGLift) / (ldGStick - ldGLift)); return [lerp(on[0], st[0], k), lerp(on[1], st[1], k) - 18 * Math.sin(k * Math.PI)]; }
  if (tc < ldGLet) return [st[0] + press * 0.5, st[1] + press];
  if (tc < ldGOut) { const k = E((tc - ldGLet) / 0.2); return [lerp(st[0], up[0], k), lerp(st[1], up[1], k)]; }
  const k = E((tc - ldGOut) / 0.3); return [lerp(up[0], 2400, k), lerp(up[1], 160, k)]; }
function ldChequeGView(c, t) { const tc = twos(t), [cx, cy] = ldGAt(tc), { w, h } = LD_G, x = cx - w / 2, y = cy - h / 2, fl = ldGFl(tc);
  deskTop(c, WOOD, 3950);
  cheque(c, x, y, w, h, '$2,000,000,000', { t: tc, at: ldGAmt, seed: 4200, sign: -100 });
  mtext(c, 'OCTOBER 2023', x + 26, y + h * 0.115, h * 0.095, null, { seed: 4206, align: 'left' });            // the cheque's date, in its band
  writeOn(c, tc, ldGUp, 'UP TO', x + w * 0.29, y + h * 0.37, h * 0.15, PB.coral, { rate: 20, seed: 4207 });
  if (tc >= ldGStick) ldCloud(c, x + w - 66, y + h * 0.1, 0.9 * kick(tc - ldGStick), 4208, 0.08, LD_GBLUE);   // Google's mark, under the hand's press
  // the draft: the bottom-left corner lifts (its back shows, the lid under it) and settles
  if (fl > 0.02) { const s = 76 * fl; mshape(c, q => { q.moveTo(x - 4, y + h - s); q.lineTo(x - 4, y + h + 4); q.lineTo(x + s, y + h + 4); q.closePath(); }, WOOD, { seed: 4209, line: false, dx: 0, dy: 0 });
    mshape(c, q => { q.moveTo(x, y + h - s); q.lineTo(x + s, y + h); q.lineTo(x + s * 0.72, y + h - s * 0.72); q.closePath(); }, '#EFE4C4', { seed: 4211, dx: 1, dy: 1, lw: 2.6 }); }
  const hp = ldGHand(tc, cx, cy); ldTopArm(c, LD_PAYER2, hp[0], hp[1], -0.25, 'flat', 4212, 1);
  arrowTag(c, t, ldGTag, [1300, 846], [x + w - 40, y + h - 14], 'GOOGLE', { size: 44, seed: 4218 });
  ldSpark(c, tc, ldGCoin, [[x + w + 10, y + 30, 30], [x + w - 40, y + h + 26, 20], [x - 26, y + 40, 22]]); }

// ---------- the bill (cloud_bill, then on the hall wall in years_4): local units 600 x 680. No words but the script's: line items are scribbles;
// $3,000,000,000 (the total, double underlined), GOOGLE CLOUD, a flip calendar (1..4) and YEARS beside it ("4 YEARS"), a signature, Google's cloud ----------
const LD_PAD = { x: 50, y: 470, w: 160, h: 172 };
function ldScrib(c, x, y, len, sd) { const r = rng(sd), P = []; for (let i = 0; i <= len / 7; i++) P.push([x + i * 7, y + (r() - 0.5) * 9 + Math.sin(i * 1.7) * 3]);
  ldSh(c, q => { q.moveTo(P[0][0], P[0][1]); P.forEach(p => q.lineTo(p[0], p[1])); }, null, { seed: sd, lw: 2.4, ink: hexMix(PB.ink, '#FFFFFF', 0.45), dx: 0, dy: 0 }); }
function ldPad(c, tc, flips) { const P = LD_PAD, done = flips.filter(f => tc >= f + 0.14).length, cur = flips.find(f => tc >= f && tc < f + 0.14), top = P.y + 16;
  const page = (n, sy) => { const ph = (P.h - 16) * sy; if (ph < 2) return; ldSh(c, q => q.rect(P.x, top, P.w, ph), '#FFFFFF', { seed: 4245 + n, dx: 1, dy: 1, lw: 2.6 });
    c.save(); c.beginPath(); c.rect(P.x - 2, top - 2, P.w + 4, ph + 2); c.clip(); c.translate(0, top); c.scale(1, sy); c.translate(0, -top);
    ldSh(c, q => q.rect(P.x, top, P.w, 28), PB.coral, { seed: 4250 + n, dx: 0, dy: 0, lw: 2 }); mtext(c, String(n), P.x + P.w / 2, top + 132, 104, null, { seed: 4255 + n }); c.restore(); };
  page(Math.min(4, done + (cur != null ? 2 : 1)), 1); if (cur != null) page(done + 1, 1 - E((tc - cur) / 0.14));
  ldSh(c, q => q.rect(P.x - 6, P.y, P.w + 12, 18), '#3A3A46', { seed: 4260, dx: 0, dy: 0, lw: 2 });
  for (const rx of [P.x + 40, P.x + P.w - 40]) ldSh(c, q => q.arc(rx, P.y + 9, 5, 0, 7), '#C9CED6', { seed: 4261 + rx, dx: 0, dy: 0, lw: 1.6 }); }
function ldTape(c, x, y, rot, s, sd) { ldAt(c, x, y, s, ldLK, q => { q.rotate(rot); q.save(); q.globalAlpha = 0.85; ldSh(q, p => p.rect(-42, -13, 84, 26), '#F7E3A1', { seed: sd, dx: 0, dy: 0, lw: 1.6 }); q.restore(); }); }
// o: times (roll: it unrolls down from a roll; tape [2]; sign; amt; goog; stick; flips [3]; years)
function ldBill(c, tc, o) { const w = 600, h = 680, u = o.roll != null ? E(clamp((tc - o.roll) / 0.28)) : 1, vh = h * u; if (vh < 2) return;
  c.save(); c.beginPath(); c.rect(-40, -40, w + 80, vh + 40); c.clip();
  ldSh(c, q => q.rect(0, 0, w, h), '#FCFBF6', { seed: 4220, dx: 3, dy: 2, lw: 3.4 }); ldSh(c, q => q.rect(0, 0, w, 70), '#E4E7EC', { seed: 4221, lw: 3 });
  for (let i = 0; i < 3; i++) { const y = 112 + i * 40; ldScrib(c, 44, y, 300 - i * 40, 4222 + i); ldScrib(c, 470, y, 84, 4226 + i); }
  ldSh(c, q => { q.moveTo(30, 238); q.lineTo(w - 30, 238); }, null, { seed: 4230, lw: 2.4, dx: 0, dy: 0 });
  writeOn(c, tc, o.amt, '$3,000,000,000', w / 2, 318, 66, PB.coral, { rate: 30, seed: 4231 });
  const ul = since(tc, o.amt + 0.42, 0.2); if (ul > 0) for (const yy of [338, 348]) strokePart(c, [[70, yy], [w - 70, yy]], ul, PB.ink, 3 * ldLK);
  writeOn(c, tc, o.goog, 'GOOGLE CLOUD', w / 2, 424, 54, null, { rate: 28, seed: 4233 });
  ldPad(c, tc, o.flips || []);
  if (o.years != null) writeOn(c, tc, o.years, 'YEARS', 236, 618, 86, null, { rate: 24, seed: 4236, align: 'left' });
  ldSh(c, q => { q.moveTo(330, 664); q.lineTo(w - 30, 664); }, null, { seed: 4238, lw: 2.2, dx: 0, dy: 0 });
  const sp = since(tc, o.sign, 0.9); if (sp > 0) { const P = []; for (let i = 0; i <= 40; i++) { const v = i / 40; P.push([342 + 216 * v, 656 - Math.abs(Math.sin(v * 17)) * 22]); } strokePart(c, P, sp, PB.ink, 3.4 * ldLK); }
  c.restore();
  if (u < 1) ldSh(c, q => q.rect(-10, vh - 18, w + 20, 34), '#EEEAE0', { seed: 4240, dx: 1, dy: 1, lw: 2.6 });   // the roll, unrolling
  (o.tape || []).forEach((tt, i) => { if (tc >= tt) ldTape(c, i ? w - 26 : 26, -2, i ? 0.55 : -0.55, kick(tc - tt), 4241 + i); });
  if (o.stick != null && tc >= o.stick) ldCloud(c, w - 92, 40, 1.25 * kick(tc - o.stick), 4243, 0.1, LD_GBLUE); }

// ---------- cloud_bill (close-up in the hall, a month after the deal): the bill unrolls down the wall right of the racks and is taped up; wk1 (the
// tenant, head and shoulders, at his years_4 spot in front of slot 6/7) looks up at it; THE BATCH · AI NEWSLETTER points at it on "The Batch"; it
// signs itself on "agrees", $3,000,000,000 on "three" (wk1's eyebrows go up), GOOGLE CLOUD on "Google's" (his hand goes to his chin), Google's
// cloud slaps on on "cloud". (v2.3 finish, 30 Nov: was the bill alone on a bare wall, its right half empty; now framed in the hall as years_4 sees it.)
const ldBRoll = ldB + 0.02, ldBTape = [ldBRoll + 0.3, ldBRoll + 0.42], ldBTag = ldWBatch[1] + 0.02, ldBSign = ldWAgree[1] + 0.02, ldBAmt = ldWThree[1] + 0.02, ldBGoog = ldWGoogS[1] + 0.02, ldBStick = ldWCloudG[1] + 0.02;
const ldBLook = ldBRoll + 0.12, ldBRaise = ldBAmt + 0.04, ldBChin = ldBAmt + 0.6;
const LD_BO = { roll: ldBRoll, tape: ldBTape, sign: ldBSign, amt: ldBAmt, goog: ldBGoog, stick: ldBStick };
// this view's own framing of the hall (inside ldIns: screen units at the push's start, the push then adds 3.5% round the centre): z 2.1 on
// (1096, 379) puts the bill at screen x 1225-1770, y 240-860 (its tape 20 px+ under the counter), wk1's head top at y 632 and the frame's bottom
// at page y 636 (57% of wk1 in frame: cut below the chest, his chin hand and arm in); the page's top margin shows as in every hall wide
const LD_BZ = 2.1, LD_BF = [1096, 379];
function ldBIn(c, fn) { const b0 = BOIL_AMP; c.save(); c.translate(960, 540); c.scale(LD_BZ, LD_BZ); c.translate(-LD_BF[0], -LD_BF[1]); BOIL_AMP = b0 / LD_BZ; try { fn(c); } finally { BOIL_AMP = b0; c.restore(); } }
const LD_WK1B = [['raise', ldBRaise, { vox: false }]];
function ldWk1B(t) { const tc = twos(t);   // reads the bill; ends as years_4 starts him (raised, hand on chin, look 0.75)
  return { x: LD_W1Y[0], y: LD_W1Y[1], H: LD_W1Y[2], f: 1, look: tc < ldBLook ? 0.4 : 0.75, ...act([[0, 'thinking', 'hang'], [ldBRaise, 'raised', 'hang'], [ldBChin, 'raised', 'chin']], tc) }; }
function ldCloudBill(c, t) { const tc = twos(t);
  ldBIn(c, q => ldHall(q, t, { racks: 0.8, door: 1 }, cc => {
      rnRuleNote(cc, t, { open: 1 }); ldLeds(cc, t); for (let i = 3; i < 8; i++) ldRackSticker(cc, LD_SLOT(i), 4020 + i); ldCables(cc, ldZ + 5);
      ldAt(cc, LD_BW.x, LD_BW.y, LD_BW.s, 1, b => ldBill(b, tc, LD_BO)); },
    cc => whoR(cc, 'wk1', ldWk1B(t), t, LD_WK1B)));
  arrowTag(c, t, ldBTag, [380, 330], [1212, 272], 'THE BATCH · AI NEWSLETTER', { size: 44, seed: 4272 }); }
const ldBPpl = () => [P2(960 + (LD_W1Y[0] - LD_BF[0]) * LD_BZ / 2.2, 540 + (LD_W1Y[1] - LD_BF[1]) * LD_BZ / 2.2, LD_W1Y[2] * LD_BZ / 2.2, 'wk1')];

// ---------- years_4 (close-up -> the wide hall, a month later): the bill on the hall wall left of the RENT DUE sign; its calendar flips 1, 2, 3, 4
// on "over four", YEARS writes on "years"; in the pause the camera pulls back to the wide (B's framing); the host pops up LEFT (smirk); on "Two"
// Amazon's sky-blue cloud slaps onto the RENT DUE sign, on "landlords" Google's blue one beside it (2 LANDLORDS); wk1 looks from one to the
// other, a nervous chuckle in the gap; on "one" he turns to us with a sheepish shrug, the host points at him (1 TENANT). Page slide out. ----------
// The kit has no per-time camera, so this view's camera is its own (the view's mv is a still handheld frame at z 1): Z, centre (fx, fy) in page units.
const ldYFlip = [ldY + 0.14, ldY + 0.36, ldWFourY[1] + 0.02], ldYYears = ldWYears[1] + 0.02, ldYP0 = ldWYears[2] + 0.02, ldYP1 = ldYP0 + 0.6, ldYHost = ldYP1 - 0.27;
const ldYS1 = ldWTwoL[1] + 0.02, ldYS2 = ldWLords[1] + 0.02, ldYCueL = ldWLords[1] + 0.14, ldYChuck = ldWLords[2] + 0.04, ldYTurn = ldWOne[1] + 0.02, ldYCueT = ldWTenant[1] + 0.03;
function ldYCam(t) { let Z, fx, fy;
  if (t < ldYP0) { const u = clamp((t - ldY) / (ldYP0 - ldY)); Z = lerp(1.6, 1.57, u); fx = 1320; fy = lerp(400, 404, u); }
  else { const u = E(clamp((t - ldYP0) / (ldYP1 - ldYP0))), v = clamp((t - ldYP1) / (ldY1 - ldYP1)); Z = lerp(1.57, 1.15, u) + 0.02 * v; fx = lerp(1320, 1085, u); fy = lerp(404, 470, u); }
  const hw = 960 / Z, hh = 540 / Z; return { Z, fx: clamp(fx, hw, 1920 - hw), fy: clamp(fy, hh, 1080 - hh) }; }
const ldYXY = (t, x, y) => { const k = ldYCam(t); return [960 + (x - k.fx) * k.Z, 540 + (y - k.fy) * k.Z]; };
function ldYIn(c, t, fn) { const k = ldYCam(t), b0 = BOIL_AMP; c.save(); c.translate(960, 540); c.scale(k.Z, k.Z); c.translate(-k.fx, -k.fy); BOIL_AMP = b0 / k.Z; try { fn(c); } finally { BOIL_AMP = b0; c.restore(); } }
const LD_BW = { x: 1222, y: 236, s: 0.4333 };                               // the bill on the wall between slot 7 and the door (slots 8-9 still empty)
const LD_W1Y = [1030, LD_WY, LD_H1];                                        // (x 1030, not 1100: his shrug hand keeps 24 px+ off the 2 LANDLORDS cue)
const LD_WK1Y = [['raise', ldYS1 + 0.04, { vox: false }], ['scratch', ldYChuck, { expr: 'cringe', vox: 'vox-nervous-chuckle', D: 0.9 }]];
function ldWk1Y(t) { const tc = twos(t), look = tc < ldYS1 ? 0.75 : tc < ldYS2 ? 0.95 : tc < ldYTurn ? 0.6 : 0.1;
  return { x: LD_W1Y[0], y: LD_W1Y[1], H: LD_W1Y[2], f: 1, look, ...act([[0, 'raised', 'chin'], [ldYYears, 'worried', 'chin'], [ldYTurn, 'cringe', 'shrug']], tc) }; }
function ldYears(c, t) { const tc = twos(t);
  ldYIn(c, t, q => ldHall(q, t, { racks: 0.8, door: 1 }, cc => {
      rnRuleNote(cc, t, { open: 1 }); ldLeds(cc, t); for (let i = 3; i < 8; i++) ldRackSticker(cc, LD_SLOT(i), 4020 + i); ldCables(cc, ldZ + 5);
      ldAt(cc, LD_BW.x, LD_BW.y, LD_BW.s, 1, b => ldBill(b, tc, { tape: [-1, -1], sign: -100, amt: -100, goog: -100, stick: -100, flips: ldYFlip, years: ldYYears }));
      if (tc >= ldYS1) ldCloud(cc, 1566, 226, 0.85 * kick(tc - ldYS1), 4280, -0.12);
      if (tc >= ldYS2) ldCloud(cc, 1814, 226, 0.85 * kick(tc - ldYS2), 4281, 0.12, LD_GBLUE); },
    cc => whoR(cc, 'wk1', ldWk1Y(t), t, LD_WK1Y)));
  cue(c, t, ldYCueL, '2 LANDLORDS', 1290, 700, { size: 60, seed: 4284 });
  cue(c, t, ldYCueT, '1 TENANT', 900, 326, { size: 60, seed: 4286 }); }   // over wk1, in the clear wall band between the lights and the rack tops
const ldYPpl = t => { const k = ldYCam(t), [x, y] = ldYXY(t, LD_W1Y[0], LD_W1Y[1]); return [P2(x, y, LD_W1Y[2] * k.Z, 'wk1')]; };

Object.assign(VIEWS, {
  // HARD CUT from racks_in (z 1.09 -> 1.75: a clear size change; wk1 keeps his spot): the deal rolls in left of him, handheld
  package: { mv: MOVE.hand([1.75, 632, 600], { hand: 1.5 }), draw: ldPackage, ppl: () => [P2(834, LD_WY, LD_H1, 'wk1')] },
  // insert on the deal (screen units, handheld)
  money_in: { mv: MOVE.hand([LD_MS, 960, 540], { hand: 1.2 }), draw: (c, t) => ldIns(c, LD_MS, q => ldMoneyIn(q, t)) },
  // close on the rack's bay; a jolt at the surge
  chips_in: { mv: MOVE.shake([2.4, 960, 540], { hits: [[ldCBoom, 6]] }), draw: (c, t) => ldIns(c, 2.4, q => ldChipsIn(q, t)) },
  // the script's insert, top-down on cheque_a's crate lid (drifting framing, the other way)
  cheque_g: { mv: { a: [1.45, 960, 560], b: [1.52, 945, 570] }, draw: ldChequeGView },
  // close on the bill on the hall wall, a slow push
  cloud_bill: { mv: MOVE.push([2.2, 960, 540]), draw: (c, t) => ldIns(c, 2.2, q => ldCloudBill(q, t)), ppl: ldBPpl },
  // its own camera (ldYCam): close on the bill (z 1.6), then the pull to the wide; the host B LEFT
  years_4: { mv: { a: [1, 960, 540], b: [1, 960, 540], hand: 1.2 }, draw: ldYears, host: true, ppl: ldYPpl } });
Object.assign(HOSTS, {
  years_4: { kind: 'B', x: 300, H: 920, f: 1, tIn: ldYHost - ldY, tOut: ldY1 - ldY,
    aimScreen: t => toScreen(VIEWS.years_4.mv, VW('years_4'), t, ...ldYXY(t, LD_W1Y[0], LD_WY - 0.8 * LD_H1)),
    keys: [[0, 'smirk', 'hang'], [ldYS1 - 0.02 - ldY, 'smirk', 'present'], [ldYTurn - 0.02 - ldY, 'smirk', 'AIM']],
    lookAt: tc => tc < ldYTurn ? 0.85 : 0.3, keep: [[1470, 222, 1850, 388, 'the RENT DUE sign + the landlords\' clouds'], [1100, 252, 1440, 628, 'the bill']] } });

// ---------- sounds (v2.3 views; still no bed: block B's hall bed runs to V1('years_4')) ----------
// Big beat: the rack's surge in chips_in at ldCBoom (~53.53 s, the pause after "chips."): swell 'whoosh-air' -> transient 'gear-metal-lock'
// (anchor) -> body 'drum-impact-subtle' -> tail 'sparkle-arcade', with the camera jolt, the flash and the sparks.
EVENT_BLOCKS.push((add, ev, S) => {
  // package: the deal rolls in (castors), the ribbon whips round, the bow pops, the tag drops; wk1's "mm-hmm" (gap), thumbs-up
  add(ldK + 0.01, 'heavy-sliding-door', ldLv('heavy-sliding-door', -29)); add(ldK + 0.03, 'quick-swoosh-accent', -24);
  add(ldKWrap, 'sweep-small', -22); add(ldKBow, S.pop, -14); add(ldKTag + 0.04, 'paper-flick', -22);
  ev.push(...voxEvents(LD_WK1K, 'm')); add(ldKThumb, 'sweep-small', -28);
  // money_in: AMAZON, the cheque slides in, the rack rolls out (rumble) and stops, the band snaps tight, power on, the brain, the glint
  add(ldMTag, S.write, -20); add(ldMTag + 0.12, S.badge, -14);
  add(ldMS0, S.slide, -14); add(ldMS0 + 0.04, 'heavy-sliding-door', ldLv('heavy-sliding-door', -30)); add(ldMStop, 'metal-plate-drop', ldLv('metal-plate-drop', -30));
  add(ldMSnap, 'tape-switch', ldLv('tape-switch', -25)); add(ldMOn, 'light-switch', ldLv('light-switch', -24)); add(ldMBrain, S.pop, -14); add(ldMGlint, 'sparkle-magic', ldLv('sparkle-magic', -31));
  // chips_in: AMAZON, four clicks, THE SURGE (swell, transient, body, tail), OCTOBER 2023
  add(ldCTag, S.write, -20); add(ldCTag + 0.12, S.badge, -14); ldCChip.forEach((x, i) => add(x, 'lock-tap', ldLv('lock-tap', -22 - (i % 2))));
  add(ldCBoom - 0.22, 'whoosh-air', ldLv('whoosh-air', -30)); add(ldCBoom, 'gear-metal-lock', ldLv('gear-metal-lock', -19));
  add(ldCBoom + 0.01, 'drum-impact-subtle', ldLv('drum-impact-subtle', -22)); add(ldCBoom + 0.08, 'sparkle-arcade', ldLv('sparkle-arcade', -27)); add(ldCDate, S.badge, -14);
  // cheque_g: slides in, GOOGLE, UP TO, the sum, two pats, the hand lifts, the sticker slap, sparkle + coin, the hand away, the draft flaps the corner
  add(ldGIn + 0.02, S.slide, -14); add(ldGIn + ldGDur, PROP_SND.paper, -20); add(ldGTag, S.write, -20); add(ldGTag + 0.12, S.badge, -14);
  add(ldGUp, S.write, -14); add(ldGAmt, S.write, -10); ldGPat.forEach((p, i) => add(p, 'paper-flick', -22 - i * 2)); add(ldGLift, 'quick-swoosh-accent', -28);
  add(ldGStick, 'tape-switch', ldLv('tape-switch', -24)); add(ldGStick + 0.01, 'paper-flick', -18); add(ldGCoin, 'gold-coin-prize', -16); add(ldGOut, 'sweep-small', -26);
  add(ldGFlap, 'paper-flick', -24); add(ldGFlap, 'short-wind-swoosh', ldLv('short-wind-swoosh', -37));
  // cloud_bill: the roll, the tapes, THE BATCH, the signature, the total, wk1's hand to his chin, GOOGLE CLOUD, the sticker (his eyebrows: silent)
  add(ldBRoll, 'papers-moving', ldLv('papers-moving', -27)); add(ldBRoll + 0.28, 'paper-flick', -20); ldBTape.forEach((x, i) => add(x, 'tape-switch', ldLv('tape-switch', -27 - i)));
  add(ldBTag, S.write, -20); add(ldBTag + 0.12, S.badge, -14); add(ldBSign, 'pen-signing', ldLv('pen-signing', -25));
  add(ldBAmt, S.write, -12); add(ldBAmt + 0.42, S.write, -20); add(ldBChin, 'sweep-small', -28); add(ldBGoog, S.write, -14); add(ldBStick, 'tape-switch', ldLv('tape-switch', -23)); add(ldBStick + 0.01, 'paper-flick', -18);
  // years_4: three page flips, YEARS, the pull back, the host pops up, the two clouds slap on, 2 LANDLORDS, wk1's chuckle (gap), his turn, 1 TENANT
  ldYFlip.forEach((x, i) => add(x, 'paper-flick', -20 - i)); add(ldYYears, S.write, -14); add(ldYP0 + 0.02, 'quick-swoosh-accent', -20); add(ldYHost, 'whoosh-air', -12);
  add(ldYS1, 'tape-switch', ldLv('tape-switch', -22)); add(ldYS1 + 0.01, 'paper-flick', -20); add(ldYS2, 'tape-switch', ldLv('tape-switch', -23)); add(ldYS2 + 0.01, 'paper-flick', -21);
  ev.push(...cueEvents([{ t: ldYCueL }, { t: ldYCueT }])); ev.push(...voxEvents(LD_WK1Y, 'm')); add(ldYTurn, 'sweep-small', -26);
});
