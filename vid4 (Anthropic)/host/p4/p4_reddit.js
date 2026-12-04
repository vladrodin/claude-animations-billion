// p4_reddit.js · Part 4 block G "Reddit" (script shot a4_reddit, script.txt 662-681; helper 30 Nov). Prefix rd. {aim: tension}:
// no people, no host (@host: off), no gag, no emotion sounds, no bed (the kit's forum place has none).
// Place: the kit's `forum` (a wall of message-board posts, upvote counts ticking; no logos, no mascot), JUNE 2025.
// Views (timeline.js): board_wall 115.87-118.72, posts_close -120.57, posts_flow -125.41, helmet -127.31, helmet_close -129.16,
// stamp_but -131.16, reply_card -135.28. reddit_complaint was dropped (main chat): the complaint lands INSIDE board_wall on "Reddit sues".
// Words on screen: JUNE 2025 (date tag), REDDIT and ANTHROPIC (plain words on pointer tags), WITHOUT CONSENT (the narration's words, a cue);
// Reddit's words = the complaint's exact key words only, IT IS / ANYTHING BUT (the stamp); Anthropic's reply card = the script's card
// words WE DISAGREE … / WILL DEFEND / OURSELVES / VIGOROUSLY. Usernames blurred; posts are scribble lines (no real posts).
// The room keeps its state across the cuts: the complaint stays on the floor, the server rack on the right, a post that flew away
// leaves a dashed gap, the helmet stays on its stand once it has dropped in, the visor stays shut, the stamp stays on it.

// ---------- times (all from the voice) ----------
const rdV0 = V0('board_wall');
const RD_DATE = wd('same', rdV0 - 0.3)[1] - 0.1;                       // JUNE 2025 on "The same month"
const RD_LAND = T('a4_reddit', 'Reddit sues') + 0.03, RD_FALL = 0.22;   // the complaint falls in and lands on "Reddit sues"
const RD_RTAG = RD_LAND + 0.12;                                          // REDDIT tag
const rdWToo = wd('too', RD_LAND), rdWIt = wd('It', rdWToo[2]);
const RD_HL = [[RD_DATE + 0.45, 0, 2], [rdWToo[2] + 0.05, 2, 4], [rdWIt[1] - 0.2, 1, 1]];   // a post's upvote bumps (the wall's own life)
const RD_VOTE = V0('posts_close') + 0.12;                                // the close post's upvote bumps
const RD_CIRC = wd('users', V0('posts_close'))[1];                       // a marker loop round its blurred username on "users'"
const RD_LIFT = wd('posts', RD_CIRC)[1];                                 // its corner lifts on "posts" (a draft from the server)
const rdWWith = wd('without', RD_LIFT), rdWTheir = wd('their', rdWWith[1]), rdWCons = wd('consent', rdWWith[1]);
const rdWIts = wd('Its', rdWCons[2]), rdWCompl = wd('complaint', rdWIts[1]), rdWAnth = wd('Anthropic', rdWCompl[1]), rdWBills = wd('bills', rdWAnth[1]);
const RD_CUE = V0('posts_flow') + 0.05, RD_CUE_END = rdWCons[2] + 0.6;   // WITHOUT CONSENT
const RD_DROP = rdWAnth[1] + 0.02, RD_DFALL = 0.22;                       // the helmet on its stand drops in on "Anthropic"
const RD_ATAG = RD_DROP + 0.1;                                            // ANTHROPIC tag on the helmet
const RD_PEEL = 0.1, RD_FLY = 0.6;                                        // a post peels off, then flies into the rack
// the posts that fly: [launch, row, col]; the first is the close-up's post (its corner already lifted)
const RD_ME = [1, 2];
const RD_FLIGHTS = [[RD_CUE, 1, 2], [rdWTheir[1] + 0.02, 0, 1], [rdWCons[1] + 0.03, 2, 3], [rdWCons[2] + 0.2, 0, 3], [rdWCons[2] + 0.62, 2, 2],
  [rdWIts[1] + 0.02, 2, 1], [rdWCompl[1] + 0.03, 0, 4], [rdWBills[1] + 0.02, 1, 4]];
const RD_GLINT = T('a4_reddit', 'white knight') + 0.08;                  // a shine sweeps the helmet on "white knight"
const RD_PLUME = wd('industry', RD_GLINT)[1];                            // the plume flicks up, proud, on "industry"
const RD_VISOR = T('a4_reddit', 'Then it adds') + 0.1, RD_VDROP = 0.12;   // the visor drops shut
const RD_VBOUNCE = wd('adds', RD_VISOR - 0.3)[2] + 0.06;                 // it rattles once in the pause after "adds:"
const RD_SHADOW = V0('stamp_but') + 0.1;                                 // the stamp's shadow comes over the helmet (it nears from the camera)
const RD_SLAM = wd('but', V0('stamp_but') - 0.2)[2] + 0.03;              // BIG BEAT: the stamp hits in the 0.3 s pause after "anything but."
const RD_CARD = T('a4_reddit', "Anthropic's reply") + 0.04, RD_CSLIDE = 0.3;   // the reply card slides in from the right
const RD_PIN = RD_CARD + RD_CSLIDE + 0.05, RD_CTAG = RD_PIN + 0.12;       // pinned to the wall; ANTHROPIC tag
const rdWDis = wd('disagrees', RD_CARD), rdWWill = wd('will', rdWDis[1]), rdWItself = wd('itself', rdWWill[1]), rdWVig = wd('vigorously', rdWItself[1]);
const RD_L = [[rdWDis[1], 'WE DISAGREE …'], [rdWWill[1], 'WILL DEFEND'], [rdWItself[1], 'OURSELVES'], [rdWVig[1], 'VIGOROUSLY']];
const RD_UNDER = rdWVig[2] + 0.03;

// ---------- the room ----------
const RD_WALL = '#F2EEE6';                                                // the forum place's wall colour
const rdPos = (r, k) => [110 + k * 285 + (r % 2) * 30, 236 + r * 166, 250, 146];   // the forum place's post grid (places.js forum.back)
const RD_RACK = [1600, 330, 190, 560], RD_MOUTH = [1695, 466];            // the server rack (top-left, w, h) and its intake slot
const RD_SX = 640, RD_SY = 885, RD_SS = 1.5;                              // the complaint on the floor (bottom centre, scale)
const RD_HX = 960, RD_FLOOR = 890, RD_NECK = 580;                         // the helmet stand: x, its foot on the floor, the helmet's neck
const rdLaunch = (r, k) => { const f = RD_FLIGHTS.find(q => q[1] === r && q[2] === k); return f ? f[0] : Infinity; };
const rdEnter = l => l + RD_PEEL + RD_FLY;

// the complaint: a stapled filing seen from the front (Part 3's complaint stack, p3_music.js muStack, copied under this prefix)
const RD_F = 62, RD_TP = 34, RD_HW = 100;
function rdStack(c, x, yb, sy = 1, sd = 4700, o = {}) { const w = RD_HW, F = RD_F, P = RD_TP; c.save(); c.translate(x, yb); if (o.rot) c.rotate(o.rot); c.scale(RD_SS, RD_SS); c.scale(1 + (1 - sy) * 0.5, sy);
  mshape(c, q => { q.moveTo(-w, -F); q.lineTo(w, -F); q.lineTo(w - 14, -F - P); q.lineTo(-w + 14, -F - P); q.closePath(); }, '#BFD7EA', { seed: sd, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => { q.moveTo(-46, -F - 7); q.lineTo(52, -F - 7); q.lineTo(48, -F - P + 7); q.lineTo(-42, -F - P + 7); q.closePath(); }, '#FFFFFF', { seed: sd + 5, dx: 1, dy: 1, lw: 2 });
  hair(c, q => { q.moveTo(-30, -F - P + 14); q.lineTo(34, -F - P + 14); q.moveTo(-34, -F - 14); q.lineTo(20, -F - 14); }, sd + 6, { lw: 2.4 });
  mshape(c, q => { q.moveTo(-w, -F); q.lineTo(w, -F); q.lineTo(w + 3, -F * 0.55); q.lineTo(w - 2, 0); q.lineTo(-w + 2, 0); q.lineTo(-w - 3, -F * 0.45); q.closePath(); }, '#FFFFFF', { seed: sd + 1, dx: 2, dy: 1, lw: 2.8 });
  hair(c, q => { for (let k = 1; k < 10; k++) { const y = -F + k * F / 10; q.moveTo(-w + 4, y); q.lineTo(w - 4, y + (k % 3 - 1)); } }, sd + 2, { lw: 1.4 });
  mshape(c, q => { q.moveTo(-w + 30, -F * 0.62); q.lineTo(-w - 7, -F * 0.6); q.lineTo(-w - 6, -F * 0.5); q.lineTo(-w + 30, -F * 0.52); }, '#FFFFFF', { seed: sd + 7, lw: 1.8 });
  mshape(c, q => { q.moveTo(w - 30, -F * 0.3); q.lineTo(w + 6, -F * 0.28); q.lineTo(w + 5, -F * 0.18); q.lineTo(w - 30, -F * 0.2); }, '#FFFFFF', { seed: sd + 8, lw: 1.8 });
  mshape(c, q => { q.moveTo(-70, -F - 3); q.lineTo(-46, -F - 3); q.lineTo(-45, -F + 10); q.lineTo(-71, -F + 10); q.closePath(); }, '#2B2B2B', { seed: sd + 3, dx: 1, dy: 1, lw: 2 });
  mshape(c, q => { q.moveTo(-66, -F - 3); q.lineTo(-64, -F - 19); q.lineTo(-52, -F - 19); q.lineTo(-50, -F - 3); }, null, { seed: sd + 4, lw: 2.6, ink: '#8C949C' });
  c.restore(); }
// the complaint falls in (on ones) and lands; ink dashes off both bottom corners and two dust puffs (Part 3's muImpact, on the floor)
function rdComplaint(c, t) { const d = t - RD_LAND; if (d < -RD_FALL) return;
  if (d < 0) { const u = 1 + d / RD_FALL; rdStack(c, RD_SX + 20 * (1 - u), RD_SY - 900 * (1 - u * u), 1, 4700, { rot: 0.08 * (1 - u) }); return; }
  const sq = d < 0.4 ? 1 - 0.08 * Math.exp(-10 * d) * Math.cos(16 * d) : 1; rdStack(c, RD_SX, RD_SY, sq);
  if (d < 0.4) { const L = RD_SX - RD_HW * RD_SS, R = RD_SX + RD_HW * RD_SS, y = RD_SY;
    if (d < 0.17) shoutLines(c, [[L - 12, y - 8, L - 52, y - 22], [L - 10, y - 44, L - 46, y - 76], [R + 12, y - 8, R + 52, y - 22], [R + 10, y - 44, R + 46, y - 76]], true, { lw: 5 });
    const k = d / 0.4; c.save(); c.globalAlpha = 0.55 * (1 - k); c.fillStyle = '#EDE6D6';
    for (const sg of [-1, 1]) for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(RD_SX + sg * (RD_HW * RD_SS + 10 + 60 * k + j * 24), y - 10 - j * 12 - 20 * k, 12 + 20 * k - j * 3, 0, 7); c.fill(); } c.restore(); } }

// a username under blur (scribble letters, never a real name), on the post's name bar
function rdBlurName(c, x, y, w) { const r = rng(4715); c.save(); c.filter = 'blur(5px)'; c.fillStyle = 'rgba(43,43,43,0.3)'; c.beginPath(); rrect(c, x + 96, y + 18, w * 0.38, 24, 10); c.fill();
  c.strokeStyle = 'rgba(43,43,43,0.6)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 102, y + 30); for (let i = 1; i <= 16; i++) c.lineTo(x + 102 + i * 5, y + 30 + (r() - 0.5) * 16); c.stroke(); c.restore(); }
// the upvote arrow bumping (scale pop + a teal flash) over a post's own arrow
function rdVoteBump(c, x, y, t, t0) { const d = t - t0; if (d < 0 || d > 0.5) return; const s = d < 0.08 ? 1 + 0.4 * d / 0.08 : 1 + 0.4 * Math.exp(-9 * (d - 0.08)) * Math.cos(20 * (d - 0.08));
  c.save(); c.translate(x + 28, y + 38); c.scale(s, s); mshape(c, p => { p.moveTo(0, -16); p.lineTo(18, 8); p.lineTo(-18, 8); p.closePath(); }, PB.teal, { seed: 4720, dx: 1, dy: 1, lw: 2.4 }); c.restore(); }
// a post's corner lifting (from RD_LIFT until it flies): the wall shows behind the fold; the fold flutters on twos
function rdCorner(c, x, y, w, h, t) { if (t < RD_LIFT) return; const d = twos(t) - RD_LIFT, f = Math.min(1, d / 0.12) * (34 + 7 * Math.sin(d * 23)), X = x + w, Y = y + h;
  mshape(c, q => { q.moveTo(X - f, Y); q.lineTo(X, Y); q.lineTo(X, Y - f); q.closePath(); }, RD_WALL, { seed: 4722, dx: 0, dy: 0, lw: 0.1, line: false });
  mshape(c, q => { q.moveTo(X - f, Y); q.lineTo(X, Y - f); q.lineTo(X - f * 1.05, Y - f * 1.05); q.closePath(); }, '#FFFFFF', { seed: 4723, dx: 1, dy: 1, lw: 2.4 }); }
// one post drawn at its place on the wall, with what it carries (the close post: blurred name, vote bump, lifted corner)
function rdPost(c, t, r, k) { const [x, y, w, h] = rdPos(r, k); PROPS.post(c, x, y, w, h, t, { seed: 2010 + r * 6 + k });
  if (r === RD_ME[0] && k === RD_ME[1]) { rdBlurName(c, x, y, w); rdVoteBump(c, x, y, t, RD_VOTE); rdCorner(c, x, y, w, h, t); }
  for (const [t0, rr, kk] of RD_HL) if (rr === r && kk === k && t >= t0 && t < Math.min(t0 + 0.6, V1('board_wall'))) { rdVoteBump(c, x, y, t, t0);
    mshape(c, q => rrect(q, x - 6, y - 6, w + 12, h + 12, 14), null, { seed: 4730 + r * 6 + k, lw: 5, ink: PB.coral }); } }
// a gap where a post was: the wall with a faint dashed outline and the pin hole
function rdGap(c, r, k) { const [x, y, w, h] = rdPos(r, k); c.save(); c.setLineDash([14, 10]); hair(c, q => rrect(q, x + 4, y + 4, w - 8, h - 8, 10), 4740 + r * 6 + k, { lw: 2 }); c.restore();
  c.save(); c.fillStyle = 'rgba(43,43,43,0.35)'; c.beginPath(); c.arc(x + w / 2, y + 10, 3, 0, 7); c.fill(); c.restore(); }
// the server rack the posts fly into: the kit's rack + an intake slot that glows when a post goes in
function rdRack(c, t) { const [x, y, w, h] = RD_RACK; PROPS.serverRack(c, x, y, w, h, t, { seed: 4750 });
  const [mx, my] = RD_MOUTH, glow = Math.max(0, ...RD_FLIGHTS.map(([l]) => { const d = t - rdEnter(l); return d >= 0 && d < 0.25 ? 1 - d / 0.25 : 0; }));
  if (glow > 0) { c.save(); c.globalAlpha = 0.5 * glow; c.fillStyle = PB.mint; c.beginPath(); c.ellipse(mx, my, 110, 40, 0, 0, 7); c.fill(); c.restore(); }
  mshape(c, q => rrect(q, mx - 74, my - 13, 148, 26, 8), glow > 0 ? hexMix('#1E1E26', PB.mint, glow * 0.7) : '#1E1E26', { seed: 4751, dx: 1, dy: 1, lw: 2.6 }); }
// a post in flight: peels off (a quick lean from its top-left), then arcs up and into the rack's slot, shrinking and turning
function rdFlying(c, t) { for (const [l, r, k] of RD_FLIGHTS) { const d = twos(t) - l; if (d < 0 || d >= RD_PEEL + RD_FLY) continue; const [x, y, w, h] = rdPos(r, k);
  const p0 = [x + w / 2, y + h / 2], p2 = RD_MOUTH, p1 = [(p0[0] + p2[0]) / 2, Math.min(p0[1], p2[1]) - 120];
  let cx = p0[0], cy = p0[1], s = 1, rot = 0;
  if (d < RD_PEEL) { rot = -0.18 * d / RD_PEEL; cy += 6 * d / RD_PEEL; }
  else { const u = E((d - RD_PEEL) / RD_FLY), a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, e = u * u; cx = a * p0[0] + b * p1[0] + e * p2[0]; cy = a * p0[1] + b * p1[1] + e * p2[1]; s = lerp(1, 0.22, u); rot = -0.18 + 1.1 * u; }
  c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(s, s); c.translate(-p0[0], -p0[1]); PROPS.post(c, x, y, w, h, t, { seed: 2010 + r * 6 + k });
  if (r === RD_ME[0] && k === RD_ME[1]) rdBlurName(c, x, y, w); c.restore();
  if (d > RD_PEEL && d < RD_PEEL + 0.25) shoutLines(c, [[p0[0] - 40, p0[1] + 60, p0[0] - 70, p0[1] + 90], [p0[0] + 40, p0[1] + 60, p0[0] + 70, p0[1] + 90]], true, { lw: 3 }); } }
// the wall: the forum place's shell and posts, minus the ones that have flown (their gaps), then the rack
function rdWall(c, t) { roomShell(c, { wall: RD_WALL, floor: PT.lav, seed: 2000 });
  for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { if (twos(t) >= rdLaunch(r, k)) rdGap(c, r, k); else rdPost(c, t, r, k); }
  rdRack(c, t); }

// ---------- the white knight's helmet on its stand ----------
// a knight's close helm in profile, facing left (reads as "knight" at a glance; a front view read as a robot). (x, yb) = the neck's
// bottom centre. o.visor 0 (open: the visor swung up on its side pivot, the empty dark face showing) .. 1 (shut: the beaked visor down,
// the eye slit); o.rock (rad, about the neck); o.sq (squash); o.glint 0..1 (a shine across the skull); o.plume (flick 0..1)
const RD_PIV = [6, -118];
const rdSkull = q => { q.moveTo(-62, -40); q.bezierCurveTo(-112, -120, -96, -228, 0, -236); q.bezierCurveTo(84, -238, 120, -170, 108, -96); q.bezierCurveTo(104, -50, 96, -24, 86, -8); q.lineTo(-50, -8); q.closePath(); };
function rdHelmet(c, x, yb, o = {}) { const v = clamp(o.visor ?? 0), sq = o.sq || 0;
  c.save(); c.translate(x, yb); c.rotate(o.rock || 0); c.scale(1 + sq * 0.5, 1 - sq);
  // the plume: a white feather streaming back from the crest (flicks up on o.plume)
  c.save(); c.translate(4, -232); c.rotate(-0.3 * (o.plume || 0));
  mshape(c, q => { q.moveTo(-4, 0); q.bezierCurveTo(34, -60, 124, -50, 172, 28); q.bezierCurveTo(118, -4, 62, -8, 22, 12); q.closePath(); }, '#FFFFFF', { seed: 4760, dx: 2, dy: 1, lw: 2.8 });
  hair(c, q => { for (let i = 0; i < 6; i++) { const u = 24 + i * 22; q.moveTo(u, -30 + i * 6); q.lineTo(u + 18, -14 + i * 8); } }, 4761, { lw: 1.8 }); c.restore();
  mshape(c, q => rrect(q, -12, -248, 26, 20, 6), '#C9CED6', { seed: 4762, dx: 1, dy: 1, lw: 2.4 });                  // the plume's holder
  mshape(c, rdSkull, '#F1F2F5', { seed: 4763, dx: 3, dy: 2, lw: 3.6 });
  c.save(); c.beginPath(); rdSkull(c); c.clip(); c.fillStyle = 'rgba(150,160,175,0.3)'; c.beginPath(); c.ellipse(84, -110, 46, 140, 0.1, 0, 7); c.fill(); c.restore();   // shade at the back
  hair(c, q => { q.moveTo(-70, -196); q.quadraticCurveTo(8, -262, 100, -150); }, 4764, { lw: 2.6, ink: PB.ink });     // the comb along the crown
  // the face opening (dark, empty: nobody inside), covered when the visor is down
  mshape(c, q => { q.moveTo(-92, -168); q.quadraticCurveTo(-114, -110, -84, -46); q.lineTo(-34, -44); q.lineTo(-34, -168); q.closePath(); }, '#2B2B33', { seed: 4765, dx: 1, dy: 1, lw: 2.6 });
  // the visor on its side pivot
  c.save(); c.translate(...RD_PIV); c.rotate(lerp(0.72, 0, v));
  mshape(c, q => { q.moveTo(-30, -58); q.lineTo(-96, -56); q.quadraticCurveTo(-118, -34, -124, -6); q.lineTo(-142, 22); q.lineTo(-112, 52); q.quadraticCurveTo(-90, 72, -70, 78); q.lineTo(-30, 74);
    q.lineTo(-28, 16); q.lineTo(4, 13); q.lineTo(4, -13); q.lineTo(-28, -18); q.closePath(); }, '#E6E8EC', { seed: 4766, dx: 2, dy: 1, lw: 3.2 });
  hair(c, q => { q.moveTo(-124, -6); q.quadraticCurveTo(-80, 6, -32, 2); }, 4769, { lw: 2.2, ink: PB.ink });            // the visor's keel
  mshape(c, q => { q.moveTo(-114, -30); q.lineTo(-44, -36); q.lineTo(-44, -26); q.lineTo(-112, -20); q.closePath(); }, '#1E1E26', { seed: 4767, dx: 0, dy: 0, lw: 2 });   // the eye slit
  c.save(); c.fillStyle = '#2B2B33'; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { c.beginPath(); c.arc(-104 + i * 14 + j * 6, 30 + j * 14 + i * 3, 3.4, 0, 7); c.fill(); } c.restore();
  mshape(c, q => q.arc(0, 0, 9, 0, 7), '#C9CED6', { seed: 4768, dx: 1, dy: 1, lw: 2.6 });                             // the pivot rivet
  c.restore();
  // the gorget: two neck plates
  mshape(c, q => { q.moveTo(-58, -14); q.lineTo(92, -14); q.lineTo(106, 12); q.lineTo(-70, 12); q.closePath(); }, '#D5D9DF', { seed: 4770, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(-70, 12); q.lineTo(106, 12); q.lineTo(114, 32); q.lineTo(-76, 32); q.closePath(); }, '#C9CED6', { seed: 4771, dx: 2, dy: 1, lw: 3 });
  c.save(); c.fillStyle = PB.ink; for (let i = -2; i <= 3; i++) { c.beginPath(); c.arc(i * 28, -1, 3, 0, 7); c.fill(); } c.restore();
  if (o.glint > 0 && o.glint < 1) { c.save(); c.beginPath(); rdSkull(c); c.clip(); const gx = lerp(-200, 200, o.glint); c.globalAlpha = 0.85; c.fillStyle = '#FFFFFF';
    c.beginPath(); c.moveTo(gx - 20, -250); c.lineTo(gx + 26, -250); c.lineTo(gx - 40, 0); c.lineTo(gx - 86, 0); c.closePath(); c.fill(); c.restore(); }
  c.restore(); }
// a 4-point twinkle (white star with an ink edge), popping in and out over 0.45 s
function rdTwinkle(c, t, t0, x, y, s = 1) { const d = t - t0; if (d < 0 || d > 0.45) return; const k = pop(clamp(d / 0.18)) * (1 - E((d - 0.25) / 0.2)); if (k <= 0) return;
  c.save(); c.translate(x, y); c.scale(k * s, k * s); c.rotate(d * 2); mshape(c, q => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 9 : 34; i ? q.lineTo(Math.cos(a) * r, Math.sin(a) * r) : q.moveTo(r, 0); } q.closePath(); }, '#FFFFFF', { seed: 4770, dx: 1, dy: 1, lw: 2.4 }); c.restore(); }
// the stand: a foot on the floor, a wooden post, a shoulder bar under the helmet
function rdStand(c, x, yf, top) { mshape(c, q => q.ellipse(x, yf, 110, 18, 0, 0, 7), '#8A6A48', { seed: 4775, dx: 2, dy: 1 });
  mshape(c, q => q.rect(x - 12, top, 24, yf - top - 6), '#B98B5A', { seed: 4776, dx: 2, dy: 1, lw: 2.8 });
  mshape(c, q => rrect(q, x - 78, top - 6, 156, 22, 8), '#B98B5A', { seed: 4777, dx: 2, dy: 1, lw: 2.8 }); }
// the stamp: two lines (Reddit's exact words), the kit stamp's slam (from 2.2x to 1 in 0.12 s, Finn's kick) and patchy coral ink
function rdStamp(c, t, t0, x, y, o = {}) { const d = t - t0; if (d < 0) return; const size = o.size || 34, col = PB.coral, L = ['IT IS', 'ANYTHING BUT'];
  const s = d < 0.12 ? lerp(2.2, 1, ease(d / 0.12)) : kick(d - 0.12);
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.14); c.scale(s, s); c.globalAlpha = clamp(d / 0.06) * 0.94;
  c.font = `${size}px "Marker Felt"`; const w = Math.max(...L.map(l => c.measureText(l).width)) + size * 0.8, h = size * 2.6, r = rng(o.seed || 4780);
  c.lineJoin = 'round'; c.strokeStyle = col; c.lineWidth = size * 0.1; c.beginPath(); rrect(c, -w / 2, -h / 2, w, h, size * 0.18); c.stroke();
  c.lineWidth = size * 0.04; c.beginPath(); rrect(c, -w / 2 + size * 0.15, -h / 2 + size * 0.15, w - size * 0.3, h - size * 0.3, size * 0.12); c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.fillText(L[0], 0, -size * 0.18); c.fillText(L[1], 0, size * 0.86);
  c.globalCompositeOperation = 'destination-out'; c.fillStyle = 'rgba(0,0,0,0.55)'; for (let i = 0; i < 110; i++) c.fillRect(-w / 2 + r() * w, -h / 2 + r() * h, 2 + r() * 7, 1.5 + r() * 3);
  c.restore(); }
// where the helmet is at time t (the drop, the visor, the hits) -> rdHelmet options, and the stand's offset while it falls
function rdHelmState(t) { const tc = twos(t), dd = t - RD_DROP;
  const fall = dd < 0 ? (dd < -RD_DFALL ? null : -900 * (1 - Math.pow(1 + dd / RD_DFALL, 2))) : 0;
  let sq = 0, rock = 0;
  if (dd >= 0 && dd < 0.4) sq += 0.07 * Math.exp(-10 * dd) * Math.cos(18 * dd);                        // landing
  const dv = t - (RD_VISOR + RD_VDROP); if (dv >= 0 && dv < 0.35) sq += 0.04 * Math.exp(-12 * dv) * Math.cos(20 * dv);   // the visor clanks home
  const ds = t - RD_SLAM; if (ds >= 0 && ds < 0.8) { sq += 0.09 * Math.exp(-11 * ds) * Math.cos(20 * ds); rock = 0.06 * Math.exp(-5 * ds) * Math.sin(14 * ds); }
  const db = tc - RD_VBOUNCE, bounce = db >= 0 && db < 0.2 ? Math.sin(db / 0.2 * Math.PI) * 0.12 : 0;
  const visor = t < RD_VISOR ? 0 : t < RD_VISOR + RD_VDROP ? Math.pow((t - RD_VISOR) / RD_VDROP, 2) : 1 - bounce;
  const plume = (() => { const d = tc - RD_PLUME; return d < 0 ? 0 : d < 0.12 ? d / 0.12 : Math.max(0, Math.exp(-4 * (d - 0.12)) * Math.cos(9 * (d - 0.12))); })();
  return { fall, o: { visor, sq, rock, plume, glint: clamp((t - RD_GLINT) / 0.32) } }; }
function rdKnight(c, t) { const st = rdHelmState(t); if (st.fall == null) return; c.save(); c.translate(0, st.fall);
  rdStand(c, RD_HX, RD_FLOOR, RD_NECK + 34); rdHelmet(c, RD_HX, RD_NECK, st.o);
  rdStamp(c, t, RD_SLAM - 0.12, RD_HX - 6, RD_NECK - 112, { size: 32, rot: -0.14 + st.o.rock });
  rdTwinkle(c, t, RD_GLINT + 0.26, RD_HX - 58, RD_NECK - 206); rdTwinkle(c, t, RD_PLUME + 0.04, RD_HX + 178, RD_NECK - 196, 0.7);
  c.restore();
  const dd = t - RD_DROP; if (dd >= 0 && dd < 0.4) { const k = dd / 0.4, y = RD_FLOOR;      // the landing: dashes and dust off the foot
    if (dd < 0.17) shoutLines(c, [[RD_HX - 120, y - 6, RD_HX - 160, y - 20], [RD_HX + 120, y - 6, RD_HX + 160, y - 20], [RD_HX - 110, y - 34, RD_HX - 140, y - 62], [RD_HX + 110, y - 34, RD_HX + 140, y - 62]], true, { lw: 5 });
    c.save(); c.globalAlpha = 0.55 * (1 - k); c.fillStyle = '#EDE6D6'; for (const sg of [-1, 1]) for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(RD_HX + sg * (124 + 50 * k + j * 22), y - 6 - j * 10 - 16 * k, 11 + 18 * k - j * 3, 0, 7); c.fill(); } c.restore(); } }
// the stamp's shadow as it nears the helmet from the camera: wide and faint, then tight and dark (gone at the hit)
function rdShadow(c, t) { const d = t - RD_SHADOW, D = RD_SLAM - 0.12 - RD_SHADOW; if (d < 0 || d > D + 0.12) return; const u = E(d / D);
  c.save(); c.filter = `blur(${Math.round(lerp(26, 6, u))}px)`; c.globalAlpha = lerp(0.08, 0.42, u); c.fillStyle = '#1E1E26';
  const w = lerp(460, 240, u), h = lerp(300, 120, u); c.translate(RD_HX - 6 + lerp(30, 4, u), RD_NECK - 112 + lerp(26, 0, u)); c.rotate(-0.14); c.beginPath(); rrect(c, -w / 2, -h / 2, w, h, 20); c.fill(); c.restore(); }

// ---------- Anthropic's reply card ----------
const RD_CX = 1215, RD_CY = 330, RD_CW = 375, RD_CH = 370;
function rdCard(c, t) { const d = t - RD_CARD; if (d < 0) return; const off = (1 - snapOut(clamp(d / RD_CSLIDE))) * 820, rot = 0.03 * (1 - clamp(d / RD_CSLIDE));
  c.save(); c.translate(RD_CX + RD_CW / 2 + off, RD_CY + RD_CH / 2); c.rotate(rot); c.translate(-RD_CW / 2, -RD_CH / 2);
  mshape(c, q => q.rect(0, 0, RD_CW, RD_CH), '#FFFDF6', { seed: 4790, dx: 3, dy: 2, lw: 3.4 });
  mshape(c, q => q.rect(0, 0, RD_CW, 44), PB.teal, { seed: 4791, dx: 2, dy: 1, lw: 3 });
  c.save(); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(26 + i * 24, 22, 6, 0, 7); c.fill(); } c.restore();
  const LX = 34; RD_L.forEach(([t0, s], i) => { const y = 118 + i * 66 + (i ? 24 : 0); writeOn(c, t, t0, s, LX, y, i === 3 ? 50 : 44, i === 3 ? PB.coral : null, { rate: 26, align: 'left', seed: 4792 + i * 2 }); });
  if (t >= RD_UNDER) { c.save(); c.font = '50px "Marker Felt"'; const w = c.measureText('VIGOROUSLY').width; c.restore(); underlineOn(c, t, RD_UNDER, LX - 4, LX + w + 8, 118 + 3 * 66 + 24 + 16, { col: PB.coral, lw: 7, seed: 4800 }); }
  c.restore();
  if (t >= RD_PIN) { const k = pop(clamp((t - RD_PIN) / 0.2)); c.save(); c.translate(RD_CX + RD_CW / 2, RD_CY + 8); c.scale(k, k);
    mshape(c, q => q.arc(0, 0, 14, 0, 7), PB.coral, { seed: 4801, dx: 1, dy: 1, lw: 2.6 }); c.restore(); } }

// ---------- the views ----------
const rdRoom = (c, t, o = {}) => { rdWall(c, t); rdComplaint(c, t); rdKnight(c, t); if (o.flying !== false) rdFlying(c, t); };
Object.assign(VIEWS, {
  // the wall of posts, wide; votes tick, a post's upvote bumps; JUNE 2025 on the floor's clear left; the complaint falls in and slams
  // onto the floor on "Reddit sues" (the camera jolts), REDDIT tag pointing at it
  board_wall: { mv: { a: [1.0, 960, 540], b: [1.04, 940, 556], hits: [[RD_LAND, 9]] },
    draw: (c, t) => { rdRoom(c, t); swipeLabel(c, t, RD_DATE, 140, 880, 'JUNE 2025', { size: 46, seed: 4810 });
      arrowTag(c, t, RD_RTAG, [910, 852], [790, 770], 'REDDIT', { size: 44, seed: 4812 }); } },
  // one post, close (handheld): its upvote bumps, a marker loop round the blurred username on "users'", its corner lifts on "posts"
  posts_close: { mv: MOVE.hand([2.9, 835, 475], { hand: 1.3 }),
    draw: (c, t) => { rdRoom(c, t); const [x, y, w] = rdPos(...RD_ME); circleOn(c, t, RD_CIRC, x + 100 + w * 0.19, y + 30, 74, 26, { lw: 6, dur: 0.3, seed: 4814 }); } },
  // medium, panning right: the posts peel off the wall one by one and fly into the server rack's slot (it glows as each goes in);
  // WITHOUT CONSENT on the floor; on "Anthropic" the helmet on its stand drops in (a jolt), ANTHROPIC tag
  posts_flow: { mv: { a: [1.25, 1040, 532], b: [1.3, 1080, 540], hits: [[RD_DROP, 7]] },
    draw: (c, t) => { rdRoom(c, t); cue(c, t, RD_CUE, 'WITHOUT CONSENT', 1090, 840, { size: 56, until: RD_CUE_END, seed: 4816 });
      arrowTag(c, t, RD_ATAG, [1160, 822], [1080, 500], 'ANTHROPIC', { size: 40, seed: 4818 }); } },
  // the helmet close, a low angle kept level (looking up at the "white knight"): a shine sweeps it, a twinkle, the plume flicks up
  helmet: { mv: LEVEL.low([2.2, 990, 450]), draw: (c, t) => rdRoom(c, t) },
  // tighter on the visor (handheld): it drops shut with a clank on "Then it adds" (a jolt), rattles once in the pause
  helmet_close: { mv: MOVE.hand([3.0, 930, 452], { hand: 1.4, hits: [[RD_VISOR + RD_VDROP, 6]] }), draw: (c, t) => rdRoom(c, t) },
  // back to the helmet: the stamp's shadow comes over it, then IT IS / ANYTHING BUT slams across the visor in the pause after "but."
  stamp_but: { mv: { a: [2.2, 980, 458], b: [2.26, 975, 455], hits: [[RD_SLAM, 12]] }, draw: (c, t) => { rdRoom(c, t); rdShadow(c, t); } },
  // medium, panning right: the stamped helmet left, Anthropic's reply card slides in and is pinned up; ANTHROPIC tag; its lines write on
  reply_card: { mv: { a: [1.5, 1140, 520], b: [1.56, 1220, 515] },
    draw: (c, t) => { rdRoom(c, t); rdCard(c, t); arrowTag(c, t, RD_CTAG, [1270, 800], [1330, 716], 'ANTHROPIC', { size: 40, seed: 4820 }); } } });

// ---------- sounds (no bed: the forum place has none). One per visible action, none without one ----------
// BIG BEAT: the stamp hits the helmet at RD_SLAM (~130.06 s), in the 0.3 s pause after "It is anything but.": anchor 'wood-hard-hit'
// (the contact), body 'stamp-thud' + 'impact-blow' (weight), 'metal-tap-pin' (the helmet rings), a 'quick-swoosh-accent' as it comes
// down 0.12 s before, the camera jolt; the helmet rocks on its stand and the visor rattles after.
EVENT_BLOCKS.push((add, ev, S) => {
  // board_wall: the date, the wall's upvote bumps (soft), the complaint's fall and THUD, the REDDIT tag
  add(RD_DATE, S.badge, -14); RD_HL.forEach(([t0]) => add(t0, 'pop-bubble', -28));
  add(RD_LAND - 0.1, 'quick-swoosh-accent', -18); add(RD_LAND, 'wood-hard-hit', -8); add(RD_LAND, 'impact-blow', -14); add(RD_LAND + 0.03, 'paper-flick', -20);
  add(RD_RTAG, S.write, -16); add(RD_RTAG + 0.12, S.badge, -14);
  // posts_close: the upvote bump, the marker loop, the corner lifting
  add(RD_VOTE, 'pop-bubble', -24); add(RD_CIRC, S.write, -16); add(RD_LIFT, 'paper-flick', -22);
  // posts_flow: the cue; each post peels (flick) and swishes off, and clicks into the rack; the helmet's drop and landing; the tag
  ev.push(...cueEvents([{ t: RD_CUE, kind: 'slap' }]));
  RD_FLIGHTS.forEach(([l], i) => { add(l + 0.01, 'paper-flick', -24); add(l + RD_PEEL, 'quick-swoosh-accent', -28 - (i % 2) * 2); add(rdEnter(l), 'key-single', -24); });
  add(RD_DROP - 0.1, 'quick-swoosh-accent', -20); add(RD_DROP, 'wood-hard-hit', -12); add(RD_DROP + 0.02, 'metal-tap-pin', -20);
  add(RD_ATAG, S.write, -16); add(RD_ATAG + 0.12, S.badge, -14);
  // helmet: the shine (a sparkle), the plume flick
  add(RD_GLINT, 'sparkle-arcade', -24); add(RD_PLUME, 'sweep-small', -28);
  // helmet_close: the visor swings down and clanks shut, its rattle in the pause
  add(RD_VISOR, 'quick-swoosh-accent', -24); add(RD_VISOR + RD_VDROP, 'gear-metal-lock', -14); add(RD_VISOR + RD_VDROP, 'metal-tap-pin', -16);
  add(RD_VBOUNCE, 'metal-tap-pin', -26);
  // stamp_but: the shadow comes over, THE SLAM, the helmet rocks and the visor rattles
  add(RD_SHADOW, 'sweep-small', -28);
  add(RD_SLAM - 0.12, 'quick-swoosh-accent', -16); add(RD_SLAM, 'wood-hard-hit', -3); add(RD_SLAM, 'stamp-thud', -6); add(RD_SLAM, 'impact-blow', -10); add(RD_SLAM + 0.01, 'metal-tap-pin', -14);
  add(RD_SLAM + 0.32, 'metal-tap-pin', -26);
  // reply_card: the card slides in, the pin, the tag, each line writes on, the underline
  add(RD_CARD, 'paper-slide', -16); add(RD_PIN, 'metal-tap-pin', -22); add(RD_CTAG, S.write, -16); add(RD_CTAG + 0.12, S.badge, -14);
  RD_L.forEach(([t0]) => add(t0, S.write, -16)); add(RD_UNDER, S.write, -14);
});
