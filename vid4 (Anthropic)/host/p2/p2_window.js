// Part 2 block B: WINDOW (window .. quote_card), the night office, NOVEMBER 2022 (script shots a2_chatgpt + a2_time). Edit ONLY this
// file for these views. {aim: sting} then {aim: sympathy}: no background gag; Dario's one sigh sits in the gap after "cost?".
// Cause -> effect, every beat on John's voice (T / wd / V0 / V1 only):
//   window        medium: Dario at the night window, arms crossed (the room as block A left it: lever pulled, button dark, the SAFETY
//                 TESTS checklist, the START line). NOVEMBER 2022 pops on the wall on "three months later"; on "his old lab" the
//                 building across the street lights up floor by floor (clicks); his brows go up and his arms drop to his sides.
//   rival_lights  outside, over his shoulder: the last floors light (OPENAI tag); people jog up and gather; on "launches" a banner (a
//                 chat-window doodle, no logo) unrolls down its front; CHATGPT tag on its word; they cheer; a starter steps up and
//                 raises a pistol (their cheer is silent under the key word; the crowd bed murmurs).
//   pistol        THE BIG BEAT, the wide: BANG on "starts" (flash, puff, BANG!, the camera jolts), runners blur past left to right over
//                 the start line; the crowd cheers as they pass (voices in the gap after "anyway,") and watches them go; the starter
//                 blows the smoke off and strolls away; the host pops up right, points at the building, cringes on "Ouch." and ducks
//                 back down.
//   time_page_in  back inside: Dario at the window; on "brake" he glances back at the lever and crosses his arms; he sighs (gap);
//                 on "TIME" a magazine drops onto desk 1 by the mug (thud), c1 flinches; Dario turns round to it; TIME · NEWS MAGAZINE
//                 tag (the cover is blank: no masthead).
//   time_page     top-down insert of the magazine on the desk; LIKELY COST writes on, BILLIONS slaps on (jolt); c1's hands jump off
//                 his keys, then type on.
//   quote_card    close on Dario at the window: hand to chin on "And Amodei?"; a quote card is taped up beside him: "the right thing
//                 to do" types on "probably", he nods; "not totally clear-cut" on "not" (underlined on "clear"), byline; he rubs the
//                 back of his neck. The last frame slides away to the exchange (p2.js).
const wnA = V0('window');
const wnWThree = wd('three', wnA)[1], wnWHis = wd('his', wnA)[1], wnWOpenAI = wd('OpenAI', wnA), wnWLaunch = wd('launches', wnA)[1], wnWChat = wd('ChatGPT', wnA);
const wnBang = wd('starts', V0('pistol'))[1], wnWWithout = wd('without', wnBang)[1], wnWOuch = wd('Ouch', wnBang);
const wnI = V0('time_page_in'), wnWBrake = wd('brake', wnI)[1], wnWCost = wd('cost', wnI), wnWTime = wd('TIME', wnI)[1], wnWReports = wd('reports', wnI)[1];
const wnWLikely = T('a2_time', 'likely cost'), wnWBill = wd('billions', wnWLikely);
const wnWAnd = T('a2_time', 'And Amodei?'), wnWProb = wd('probably', wnWAnd)[1], wnWRight = wd('right', wnWAnd), wnWBut = wd('but', wnWAnd)[1], wnWNot = wd('not', wnWAnd)[1], wnWClear = wd('clear', wnWAnd)[1];
const wnLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                         // a sound levelled by its measured loudness (p1_open.js opFx)

// ---------- the building across the street: its six floors light up one by one from "his", a banner unrolls on "launches" ----------
const WN_FLOOR = [0, 1, 2, 3, 4, 5].map(k => wnWHis + 0.065 + 0.2 * k);   // bottom floor first; three in `window`, three in `rival_lights`
const wnLit = t => WN_FLOOR.filter(x => t >= x).length;
const wnBannerP = t => E(since(t, wnWLaunch, 0.45));
// the office window's own picture of it (places.js 'rival' view) + a small banner on its front once it has unrolled
const WN_OFF = { night: true, view: 'rival', board: false };
function wnWinBanner(c, t) { const p = wnBannerP(t); if (p <= 0) return; const x = 282, y = 262, w = 58, h = 128 * p;
  c.save(); c.beginPath(); c.rect(150, 230, 320, 270); c.clip();
  mshape(c, q => q.rect(x, y, w, h), '#FFFFFF', { seed: 3320, dx: 1, dy: 1, lw: 1.6 }); if (h > 14) mshape(c, q => q.rect(x, y, w, 14), PB.teal, { seed: 3321, dx: 1, dy: 1, lw: 1.6 });
  [[x + 6, y + 30, 32, PB.mint], [x + 22, y + 56, 30, PB.sky || '#D9EEF3'], [x + 6, y + 82, 26, PB.mint]].forEach(([bx, by, bw, col], i) => { if (by + 12 < y + h) mshape(c, q => rrect(q, bx, by, bw, 12, 5), col, { seed: 3322 + i, dx: 1, dy: 1, lw: 1.4 }); });
  mshape(c, p => { p.moveTo(310, 230); p.lineTo(310, 500); p.moveTo(150, 365); p.lineTo(470, 365); }, null, { seed: 151 });   // the window's own cross bars stay in front
  c.restore(); }

// ---------- the room: Dario at the window (back row: his face level with the sill, the building in the glass clear of his head) ----------
const WN_D = [465, 760, 352], WN_C1 = [1265, 880, SEV_H.c1], WN_C4 = [1535, 880, SEV_H.c4];
const wnTDate = wnWThree + 0.04, wnTDrop = WN_FLOOR[1] + 0.02;                                           // window: his crossed arms drop to his sides as the second floor lights
const wnTCross = wnWBrake + 0.1, wnTSigh = wnWCost[2] - 0.05, wnTLand = wnWTime + 0.05, wnTTurn = wnTLand + 0.12, wnTTag = wnTLand + 0.16, wnTWorry = wnWReports + 0.05;
const wnTChin = wnWAnd + 0.05, wnTCard = wd('He', wnWAnd)[1], wnTNeck = wnWBut - 0.02;
POSE.wnNeck = { ...POSE.hang };
function wnDar(t) { const tc = twos(t), [x, y, H] = WN_D, base = { x, y, H, look: 0.5 };
  if (tc < V0('rival_lights')) return { ...base, f: -1, ...act([[0, 'thinking', 'crossed'], [wnTDrop, 'deadpan', 'hang']], tc) };
  if (tc < V0('quote_card')) { const o = { ...base, ...(tc >= wnTTurn ? turnAt(tc, wnTTurn, -1, 1) : { f: -1 }) };
    const look = tc >= wnWBrake && tc < wnWBrake + 0.62 ? -0.85 : 0.5;          // on "brake" his eyes go over his shoulder to the lever
    return { ...o, look, ...act([[0, 'deadpan', 'hang'], [wnTCross, 'deadpan', 'crossed'], [wnTTurn, 'deadpan', 'hang'], [wnTWorry, 'worried', 'hang']], tc) }; }
  const o = { ...base, f: 1 }, rub = tc >= wnTNeck ? Math.sin((tc - wnTNeck) * 8) : 0;   // the rub: his open hand at the side of his neck, under the ear, working up and down
  reachPose('wnNeck', o, 'r', [x + 0.19 * H + 2 * rub, y - 0.655 * H + 7 * rub], 'open');   // at the lower edge of his (big) head: reads as behind the neck
  return { ...o, look: 0.35, ...act([[0, 'worried', 'hang'], [wnTChin, 'thinking', 'chin'], [wnTNeck, 'worried', 'wnNeck']], tc) }; }
const WN_DR = [['raise', WN_FLOOR[0] + 0.05, { vox: false }], ['slump', wnTSigh, { D: 0.8, vox: 'vox-sigh', expr: 'sympathetic' }], ['raise', wnTTurn + 0.04, { vox: false }],
  ['nod', wnWRight[1] + 0.02, { vox: false, expr: 'thinking' }]];
// c1 and c4 type at their desks (as block A left them, facing right); c1 flinches at the magazine's thud, looks at it, then at Dario
const WN_C1R = [['flinch', wnTLand + 0.02, { vox: false }]];
function wnC1(t) { const tc = twos(t), [x, y, H] = WN_C1, o = { x, y, H, f: 1, look: 0.6 };
  if (tc >= wnTLand && tc < wnTLand + 1.05) return { ...o, pose: 'type', pose2: 'type', pb: 1, expr: 'raised', look: tc < wnTLand + 0.55 ? -0.75 : -0.95 };
  return { ...o, ...busy('type', tc, 21, H) }; }
const wnC4 = t => ({ x: WN_C4[0], y: WN_C4[1], H: WN_C4[2], f: 1, look: 0.6, ...busy('type', twos(t), 22, WN_C4[2]) });
// c1's screen glows brighter than the rest (as in block A)
function wnGlow(c, t) { const a = 0.16 + 0.05 * Math.sin(twos(t) * 6); c.save(); c.globalAlpha = a; c.fillStyle = '#D6FBFF'; c.beginPath(); c.ellipse(1261, 680, 108, 40, 0, 0, 7); c.fill(); c.restore(); }
// the magazine (blank cover: a lavender band, a picture block, lines; no masthead, no words). Upright on the desk in the room.
function wnMag(c, x, y, w, h, rot, sd = 3330) { c.save(); c.translate(x, y); c.rotate(rot);
  mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#FFFFFF', { seed: sd, dx: 2, dy: 1 }); mshape(c, q => q.rect(-w / 2, -h / 2, w, h * 0.17), PB.lavender, { seed: sd + 1, dx: 2, dy: 1 });
  mshape(c, q => q.rect(-w * 0.38, -h * 0.24, w * 0.76, h * 0.42), PB.sky || '#D9EEF3', { seed: sd + 2, dx: 2, dy: 1 });
  mshape(c, q => { q.moveTo(-w * 0.3, h * 0.14); q.lineTo(-w * 0.12, -h * 0.1); q.lineTo(0, h * 0.04); q.lineTo(w * 0.14, -h * 0.14); q.lineTo(w * 0.3, h * 0.14); }, null, { seed: sd + 3, lw: w > 200 ? 4 : 2 });   // a mountain doodle in the picture
  for (let i = 0; i < 3; i++) mshape(c, q => { q.moveTo(-w * 0.38, h * 0.29 + i * h * 0.065); q.lineTo(w * (0.38 - i * 0.1), h * 0.29 + i * h * 0.065); }, null, { seed: sd + 4 + i, lw: w > 200 ? 3 : 1.6, ink: '#9A9488' });
  c.restore(); }
// it drops in from above the frame and lands upright against the mug on desk 1 (on "TIME"), squash-kick, a small wobble
const WN_MAG = [1162, 738, 58, 76];
function wnMagRoom(c, t) { const d = t - (wnTLand - 0.22); if (d < 0) return; const [x, yb, w, h] = WN_MAG;
  const y = d < 0.22 ? lerp(-200, yb, E(d / 0.22) ** 1.6) : yb, k = kick(d - 0.22), wob = d > 0.22 ? 0.09 * Math.exp(-7 * (d - 0.22)) * Math.sin((d - 0.22) * 30) : 0;
  c.save(); c.translate(x, y); c.rotate(-0.08 + wob); c.scale(k, 1 / k); wnMag(c, 0, -h / 2, w, h, 0, 3330); c.restore(); }
// the office for these views: block A's finished checklist on the board and its START line on the floor (CONTINUITY), the brake as
// left (lever pulled, button dark), Dario in the back row, c1 / c4 at their desks; the magazine on desk 1 once it has landed
const wnOffice = (c, t) => officeView(c, t, {
  far: cc => { if (typeof brBoard === 'function') brBoard(cc, 1e9); wnWinBanner(cc, t); whoR(cc, 'dario', wnDar(t), t, WN_DR); whoR(cc, 'c1', wnC1(t), t, WN_C1R); who(cc, 'c4', wnC4(t), t); },
  near: cc => { wnGlow(cc, t); releasePedestal(cc, ...BRK.button, 0); lever(cc, ...BRK.lever, BRK.pulled, { L: BRK.L }); if (typeof brStartLine === 'function') brStartLine(cc, 1e9); wnMagRoom(cc, t); } },
  { ...WN_OFF, lit: wnLit(t) / 6 });
const wnOffPpl = () => [P2(...WN_D, 'dario'), P2(...WN_C1, 'c1'), P2(...WN_C4, 'c4')];

// ---------- outside: the street and the building, seen from the office (rival_lights, pistol) ----------
const WN_B = { x0: 660, x1: 1260, roof: 250, fh: 70, base: 682, walk: 772 };
const WN_NIGHT = hexMix(PT.walk, PT.night, 0.45);
function wnRival(c, t) { const { x0, x1, roof, fh, base, walk } = WN_B, w = x1 - x0;
  mshape(c, q => q.rect(1110, roof - 34, 70, 34), '#7E74A3', { seed: 3301, dx: 2, dy: 1, lw: 2.4 });                                       // a rooftop box
  mshape(c, q => q.rect(x0, roof, w, walk - roof), PB.lavender, { seed: 3302, dx: 3, dy: 2 });                                                 // the front
  mshape(c, q => q.rect(x0 - 10, roof - 6, w + 20, 16), hexMix(PB.lavender, PB.ink, 0.25), { seed: 3303, dx: 2, dy: 1, lw: 2.4 });          // parapet
  for (let f = 0; f < 6; f++) { const y0 = base - (f + 1) * fh, d = t - WN_FLOOR[f], on = d >= 0 && !(d > 0.04 && d < 0.09);              // a fluorescent flicker as it comes on
    if (on && d < 0.6) { c.save(); c.globalAlpha = 0.45 * (1 - d / 0.6); c.fillStyle = '#FFE7A3'; c.fillRect(x0 - 18, y0 + 2, w + 36, fh - 4); c.restore(); }
    for (let k = 0; k < 4; k++) mshape(c, q => q.rect(x0 + 22 + k * 139, y0 + 12, 121, fh - 24), on ? PB.marigold : '#7E74A3', { seed: 3310 + f * 4 + k, dx: 1, dy: 1, lw: 2.2 }); }
  mshape(c, q => q.rect(900, base + 16, 120, walk - base - 16), '#9FB4C8', { seed: 3340, dx: 2, dy: 1 }); mshape(c, q => { q.moveTo(960, base + 16); q.lineTo(960, walk); }, null, { seed: 3341, lw: 2.4 });   // glass doors
  for (const [lx, i] of [[700, 0], [1100, 1]]) mshape(c, q => q.rect(lx, base + 22, 120, 40), hexMix(PB.marigold, '#FFFFFF', 0.3), { seed: 3342 + i, dx: 1, dy: 1, lw: 2.2 });
  // the banner: unrolls from the roof on "launches" (a chat window: header dots and three bubbles; no logo, no words)
  const p = wnBannerP(t); if (p <= 0) return; const bx = 885, by = roof + 10, bw = 150, bh = 250, hh = bh * p;
  c.save(); c.beginPath(); c.rect(bx - 6, by - 4, bw + 12, hh + 4); c.clip();
  mshape(c, q => q.rect(bx, by, bw, bh), '#FFFFFF', { seed: 3350 }); mshape(c, q => q.rect(bx, by, bw, 40), PB.teal, { seed: 3351, dx: 2, dy: 1 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.arc(bx + 20 + i * 22, by + 20, 6, 0, 7), '#FFFFFF', { seed: 3352 + i, dx: 0, dy: 0, lw: 2 });
  [[bx + 14, by + 66, 86, PB.mint], [bx + bw - 14 - 74, by + 118, 74, PB.sky || '#D9EEF3'], [bx + 14, by + 170, 62, PB.mint]].forEach(([qx, qy, qw, col], i) => mshape(c, q => rrect(q, qx, qy, qw, 34, 13), col, { seed: 3355 + i, dx: 2, dy: 1, lw: 2.4 }));
  c.restore(); mshape(c, q => rrect(q, bx - 8, by + hh - 9, bw + 16, 18, 8), '#F4EFE4', { seed: 3358, dx: 1, dy: 1, lw: 2.4 }); }   // the roll at its foot
// the night sky: a few stars (kept off the tags and the BANG), a moon, low blocks of town either side with lit windows
const WN_STARS = (() => { const r = rng(3360), s = [], avoid = [[250, 300, 660, 500], [1270, 270, 1700, 510]];
  while (s.length < 26) { const x = 100 + r() * 1720, y = 170 + r() * 300; if (!avoid.some(([a, b, cc, d]) => x > a && x < cc && y > b && y < d) && (x < 640 || x > 1280)) s.push([x, y, 2 + r() * 2.5]); } return s; })();
function wnSky(c, t) { const { x0, x1, top } = ROOM;
  mshape(c, q => q.rect(x0, top, x1 - x0, 790 - top), PT.night, { seed: 3361, dx: 9 });
  c.save(); c.fillStyle = '#FFF6D8'; for (const [x, y, s] of WN_STARS) { c.globalAlpha = 0.55 + 0.35 * Math.sin(t * 2 + x); c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); } c.restore();
  mshape(c, q => { q.arc(330, 250, 40, 0.6, 5.7); q.quadraticCurveTo(300, 250, 362, 271); q.closePath(); }, '#FFF6D8', { seed: 3362, dx: 2, dy: 1, lw: 2.4 });   // a moon
  const r = rng(3363); c.fillStyle = '#2A3550';
  for (const [a, b] of [[x0, 640], [1280, x1]]) for (let bx = a; bx < b;) { const bw = 70 + r() * 60, bt = 540 + r() * 80, ww = Math.min(bw, b - bx);
    mshape(c, q => q.rect(bx, bt, ww, 790 - bt), '#2A3550', { seed: 3364 + Math.round(bx), dx: 2, dy: 1, lw: 2.2 });
    c.save(); c.fillStyle = PB.marigold; for (let wy = bt + 14; wy < 760; wy += 26) for (let wx = bx + 10; wx < bx + ww - 14; wx += 20) if (r() < 0.35) c.fillRect(wx, wy, 8, 11); c.restore();
    bx += bw + 4; } }
function wnStreet(c, t, who2) { paperB(c, 3300); spiral(c); const { x0, x1, top, fl } = ROOM;
  c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, fl - top); c.clip();
  wnSky(c, t); PROPS.lamp(c, 590, 776, { s: 0.55, on: true, seed: 3368 }); wnRival(c, t);
  mshape(c, q => q.rect(x0, 772, x1 - x0, 28), WN_NIGHT, { seed: 3369 });                                                                  // far pavement
  if (who2.far) who2.far(c);
  mshape(c, q => q.rect(x0, 800, x1 - x0, 80), PT.road, { seed: 3370 });                                                                    // road
  c.save(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 6; c.setLineDash([60, 50]); c.beginPath(); c.moveTo(x0 + 20, 840); c.lineTo(x1 - 20, 840); c.stroke(); c.restore();
  mshape(c, q => q.rect(462, 800, 22, 80), '#FFFFFF', { seed: 3371, dx: 1, dy: 1, lw: 2.2 });                                                // a start line across the road
  c.fillStyle = PB.ink; for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2 === 0) c.fillRect(463 + j * 10, 801 + i * 10, 10, 10);
  if (who2.road) who2.road(c);
  mshape(c, q => q.rect(x0, 880, x1 - x0, 50), WN_NIGHT, { seed: 3372 }); mshape(c, q => { q.moveTo(x0, 880); q.lineTo(x1, 880); q.moveTo(x0, 800); q.lineTo(x1, 800); }, null, { seed: 3373, lw: 4 });   // near pavement, kerbs
  if (who2.near) who2.near(c);
  c.restore(); mshape(c, q => q.rect(x0, top, x1 - x0, fl - top), null, { seed: 3374 }); }

// the crowd on the far pavement: two there already, three jog up from the edges as the floors light; they cheer on "ChatGPT", cheer
// again at the BANG, watch the runners go (eyes right), two wave after them
const WN_CH = 140, WN_CY = 790;
const WN_CROWD = [['ex3', 760, null, 0, -1], ['ex6', 1160, null, 0, 1], ['ex1', 860, 200, V0('rival_lights') + 0.12, 1], ['ex2', 1060, 1720, V0('rival_lights') + 0.22, -1], ['ex5', 960, 1720, V0('rival_lights') + 0.36, -1]];
const WN_JOG = 0.8, wnTWave = wnWWithout + 0.25, wnTCheer2 = wd('anyway', wnBang)[2] - 0.07;   // the cheer as the runners pass them: its voice in the gap after "anyway,"
function wnCrowd(c, t) { if (!R_().extras) return; const tc = twos(t);
  WN_CROWD.forEach(([k, x, x0, t0, f], i) => { let o = { x, y: WN_CY, H: WN_CH, f, look: 0.4 * f, shadow: [WN_CH * 0.16, WN_CH * 0.024] };
    if (x0 != null && tc < t0 + WN_JOG) { if (tc < t0) return; const w = walkAt(tc, { x0, x1: x, t0, t1: t0 + WN_JOG, H: WN_CH, stride: WN_CH * 0.5 }); o = { ...o, x: w.x, f: x > x0 ? 1 : -1, hop: w.bob * 1.6, rot: w.rot + 0.05 * (x > x0 ? 1 : -1), walk: w.ph }; }
    const watch = tc >= wnBang + 0.4 && tc < wnBang + 1.6 ? { look: 0.85 * o.f } : {};                                 // eyes follow the runners to the right
    const pose = i % 2 === 0 && tc >= wnTWave ? act([[0, 'excited', 'hang'], [wnTWave + 0.05 * i, 'excited', 'wave']], tc) : act([[0, 'smirk', i % 2 ? 'hips' : 'hang']], tc);
    actFig(c, k, { ...o, ...pose, ...watch }, 3375 + i, tc, [['cheer', wnWChat[1] + 0.1 + 0.05 * i], ['cheer', wnTCheer2 + 0.03 * i]]); }); }
// the starter (a suited extra) strolls in from the left and raises a starting pistol; BANG on "starts"; lowers it, blows the smoke off,
// and strolls back out to the left
const WN_ST = { y: 905, H: 210, x: 420, in0: wnWChat[1] + 0.18, up: wnWChat[1] + 0.68, down: wnBang + 0.7, blow: wnBang + 1.25, off: wnBang + 2.1 };
POSE.wnBlow = { l: [-0.03, 0.28, 'fist'], r: [0.02, -0.12, 'fist'] };
function wnStarterO(t) { const tc = twos(t), S = WN_ST, o = { x: S.x, y: S.y, H: S.H, f: 1, look: 0.5, shadow: [S.H * 0.16, S.H * 0.024] };
  if (tc < S.in0 + 0.5) { const w = walkAt(tc, { x0: 190, x1: S.x, t0: S.in0, t1: S.in0 + 0.5, H: S.H, stride: S.H * 0.42 }); return { ...o, x: w.x, hop: w.bob, rot: w.rot, walk: w.moving ? w.ph : null, expr: 'smirk', pose: 'hang' }; }
  if (tc >= S.off) { const w = walkAt(tc, { x0: S.x, x1: -90, t0: S.off, t1: S.off + 1.35, H: S.H, stride: S.H * 0.42 }); return { ...o, f: -1, x: w.x, hop: w.bob, rot: w.rot, walk: w.moving ? w.ph : null, expr: 'proud', pose: 'hang' }; }
  return { ...o, ...act([[0, 'smirk', 'hang'], [S.up, 'deadpan', 'pointup'], [wnBang, 'excited', 'pointup'], [S.down, 'smirk', 'hold'], [S.blow, 'smirk', 'wnBlow'], [S.blow + 0.7, 'proud', 'hold']], tc) }; }
// the pistol in his right hand: points up while raised, forward while held, down at his side; returns the muzzle
function wnGun(c, h, ang) { const s = 1, mx = h[0] + Math.cos(ang) * 30 * s, my = h[1] + Math.sin(ang) * 30 * s;
  c.save(); c.translate(h[0], h[1]); c.rotate(ang);
  mshape(c, q => { q.rect(-4, -6, 36, 12); q.rect(-4, 0, 12, 20); }, '#4A4A57', { seed: 3380, dx: 1, dy: 1, lw: 2 }); c.restore(); return [mx, my]; }
// where his gun hand is, which way the gun points, and its muzzle, at time t (pure: no drawing)
function wnGunAt(t) { const o = wnStarterO(t), h = handPos({ ...CASTDEF.ex4, ...o }, 'r'), cur = (o.pose2 && (o.pb ?? 1) >= 0.5) ? o.pose2 : o.pose;
  const ang = cur === 'pointup' ? -1.45 : cur === 'wnBlow' ? -1.2 : cur === 'hold' ? -0.2 * o.f + (o.f < 0 ? Math.PI : 0) : (o.f < 0 ? 1.9 : 1.25);
  return { o, h, ang, m: [h[0] + Math.cos(ang) * 30, h[1] + Math.sin(ang) * 30] }; }
function wnStarter(c, t) { if (!R_().extras) return; const tc = twos(t), g = wnGunAt(t); castFig(c, 'ex4', g.o, 3381, tc);
  const m = wnGun(c, g.h, g.ang), d = t - wnBang;
  if (d >= 0 && d < 0.1) { c.save(); c.translate(m[0], m[1] - 10); mshape(c, q => { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, r = i % 2 ? 16 : 40; q[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } q.closePath(); }, '#FFF3B0', { seed: 3382, dx: 1, dy: 1, lw: 2.4 }); c.restore(); }   // the flash
  // the shot's puff of smoke rises from where it was fired and thins away; a wisp keeps curling up from the muzzle (it follows the
  // gun down) until he brings it to his lips and blows: the wisp streams off sideways and is gone
  if (d >= 0.02 && d < 1.3) { const k = clamp(d / 1.1), m0 = wnGunAt(wnBang + 0.001).m;
    for (let i = 0; i < 4; i++) { const r = (12 + 26 * k) * (1 - 0.22 * i), x = m0[0] + i * 9 + 20 * k, y = m0[1] - 18 - i * 22 - 70 * k;
      c.save(); c.globalAlpha = 0.85 * (1 - k); mshape(c, q => q.arc(x, y, r, 0, 7), '#F2F0EA', { seed: 3383 + i, dx: 1, dy: 1, lw: 2 }); c.restore(); } }
  if (d >= 0.3 && t < WN_ST.blow + 0.75) { const bo = E(since(t, WN_ST.blow + 0.38, 0.35));   // he blows once the barrel is at his lips
    for (let i = 0; i < 3; i++) { const r = (7 + 3 * i) * (1 - 0.6 * bo), x = m[0] + 5 * Math.sin(t * 7 + i * 2) + 120 * bo * (1 + 0.4 * i), y = m[1] - 14 - i * 16 - 20 * bo;
      c.save(); c.globalAlpha = 0.8 * (1 - bo); mshape(c, q => q.arc(x, y, r, 0, 7), '#F2F0EA', { seed: 3387 + i, dx: 1, dy: 1, lw: 1.8 }); c.restore(); } } }
// the runners: five blurs on the road, left to right just after the BANG (ghost copies + speed lines), over the start line
Object.assign(CAST, { wnRun1: { skin: '#E8B896', hair: '#3B2A20', top: PB.coral, legs: '#3E3A52' }, wnRun2: { skin: '#7A4A30', hair: '#1E1717', top: PB.teal, legs: '#4A4A57' },
  wnRun3: { skin: '#F5D0B5', hair: '#C98A3A', top: PB.marigold, legs: '#3E3A52' }, wnRun4: { skin: '#A0674A', hair: '#2B1E1A', top: PB.mint, legs: '#4A4A57' }, wnRun5: { skin: '#F2C7A5', hair: '#8A3B22', top: '#FFFFFF', legs: '#3E3A52' } });
Object.assign(CASTDEF, { wnRun1: { outfit: 'tee', hair: 'short' }, wnRun2: { outfit: 'tee', hair: 'curly' }, wnRun3: { outfit: 'tee', hair: 'bun', build: 'petite' }, wnRun4: { outfit: 'tee', hair: 'short' }, wnRun5: { outfit: 'tee', hair: 'long', build: 'petite' } });
const WN_RUN = [['wnRun1', 0.06, 852, 170], ['wnRun2', 0.13, 870, 182], ['wnRun3', 0.2, 846, 166], ['wnRun4', 0.27, 864, 178], ['wnRun5', 0.34, 858, 172]], WN_SPD = 3600;
const wnRunX = (t, dt) => -150 + (t - wnBang - dt) * WN_SPD;
function wnRunners(c, t) { if (!R_().extras) return; const tc = twos(t);
  WN_RUN.slice().sort((a, b) => a[2] - b[2]).forEach(([k, dt, y, H], i) => { const x = wnRunX(t, dt); if (x < -150 || x > 2100) return; const ph = x / (H * 0.55) * Math.PI;
    c.save(); c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 4; c.lineCap = 'round'; for (const [hy, L] of [[0.78, 260], [0.55, 320], [0.3, 220]]) { c.beginPath(); c.moveTo(x - 50, y - H * hy); c.lineTo(x - 50 - L, y - H * hy); c.stroke(); } c.restore();
    for (const [gx, ga] of [[-150, 0.15], [-80, 0.3]]) { c.save(); c.globalAlpha = ga; castFig(c, k, { x: x + gx, y, H, f: 1, expr: 'excited', pose: 'hold', look: 0.6, walk: ph - 0.8, rot: 0.14, shadow: [0, 0] }, 3390 + i, tc); c.restore(); }
    castFig(c, k, { x, y, H, f: 1, expr: 'excited', pose: 'hold', look: 0.6, walk: ph, rot: 0.14, shadow: [H * 0.16, H * 0.024] }, 3390 + i, tc);
    c.save(); c.globalAlpha = 0.5; c.fillStyle = '#C9C2B2'; for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(x - 60 - j * 40, y - 6 - j * 4, 10 + j * 5, 0, 7); c.fill(); } c.restore(); }); }
const wnOutside = (c, t) => wnStreet(c, t, { far: cc => wnCrowd(cc, t), road: cc => wnRunners(cc, t), near: cc => wnStarter(cc, t) });
// tags: OPENAI on the building, CHATGPT on its banner (the right sky: clear of the counter and of Dario's shoulder in rival_lights)
const wnTagOpen = wnWOpenAI[1] + 0.02, wnTagChat = wnWChat[1] + 0.02;
function wnTags(c, t) { arrowTag(c, t, wnTagOpen, [1300, 382], [1240, 318], 'OPENAI', { size: 40, seed: 3400 }); arrowTag(c, t, wnTagChat, [1300, 466], [1050, 400], 'CHATGPT', { size: 40, seed: 3402 }); }

// ---------- time_page: top-down on desk 1 (the magazine; c1's laptop at the far edge, his hands typing) ----------
const WN_INS = 1.3 / 2.9;
function wnHands(c, t) { if (!castOn('c1')) return; const tc = twos(t), lift = tc >= wnWBill[1] && tc < wnWBill[1] + 0.55 ? 46 * Math.sin(Math.min(1, (tc - wnWBill[1]) / 0.12) * Math.PI / 2) * (1 - E((tc - wnWBill[1] - 0.3) / 0.25)) : 0;
  const typing = !(tc >= wnWBill[1] - 0.05 && tc < wnWBill[1] + 0.6);
  [[1170, 0], [1310, 1.7]].forEach(([hx, ph], i) => { const tap = typing ? 6 * Math.max(0, Math.sin(tc * 23 + ph)) : 0, hy = 318 + tap - lift, sx = hx + (i ? 40 : -40);
    mshape(c, q => capsule(q, sx, 60, hx, hy - 20, 34, 28), CAST.c1.top, { seed: 3410 + i, dx: 2, dy: 1, lw: 3 });
    mshape(c, q => q.ellipse(hx, hy, 30, 24, 0, 0, 7), CAST.c1.skin, { seed: 3412 + i, dx: 1, dy: 1, lw: 3 }); }); }
function wnDesk(c, t) { deskTop(c, PB.marigold, 3420);
  mshape(c, q => q.rect(1010, 150, 440, 26), PT.steelDk || '#4A4A57', { seed: 3421, dx: 2, dy: 1 });                                       // the laptop: its screen's edge, the deck
  mshape(c, q => q.rect(1020, 176, 420, 220), PT.steel || '#C9CED6', { seed: 3422, dx: 2, dy: 1 });
  c.save(); c.fillStyle = 'rgba(255,255,255,0.55)'; for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) c.fillRect(1040 + k * 36, 196 + r * 36, 28, 26); c.restore();
  mshape(c, q => q.arc(470, 330, 56, 0, 7), '#FFFFFF', { seed: 3423, dx: 2, dy: 1 }); mshape(c, q => q.arc(470, 330, 40, 0, 7), '#6B4A33', { seed: 3424, dx: 1, dy: 1, lw: 2 });   // the mug from above
  mshape(c, q => { q.moveTo(526, 318); q.quadraticCurveTo(566, 330, 526, 346); }, null, { seed: 3425, lw: 8 });
  wnMag(c, 760, 600, 400, 520, -0.06, 3330); wnHands(c, t); }

// ---------- quote_card: the card taped up on the wall beside him (key words only, the source's exact words) ----------
const WN_Q = { x: 650, y: 470, w: 360, h: 160, l1: '"the right thing to do"', l2: '"not totally clear-cut"', by: 'DARIO AMODEI · TIME · 2024', a1: wnWProb, a2: wnWNot, ul: wnWClear, ab: wnWNot + 0.6 };
function wnCard(c, t) { const Q = WN_Q, q = pop(since(t, wnTCard, 0.3)); if (q <= 0) return; c.save(); c.translate(Q.x + Q.w / 2, Q.y + Q.h / 2); c.scale(q, q); c.rotate(-0.015); c.translate(-Q.w / 2, -Q.h / 2);
  mshape(c, p => p.rect(0, 0, Q.w, Q.h), '#FFFFFF', { seed: 3430 }); for (const [tx, a] of [[24, -0.5], [Q.w - 24, 0.5]]) { c.save(); c.globalAlpha = 0.7; c.fillStyle = PB.marigold; c.translate(tx, 0); c.rotate(a); c.fillRect(-30, -10, 60, 20); c.restore(); }
  const n1 = Math.floor(clamp((t - Q.a1) * 40, 0, Q.l1.length)), n2 = Math.floor(clamp((t - Q.a2) * 40, 0, Q.l2.length)), nb = Math.floor(clamp((t - Q.ab) * 50, 0, Q.by.length));
  if (n1 > 0) mtext(c, Q.l1.slice(0, n1), 24, 50, 27, null, { seed: 3431, align: 'left' }); if (n2 > 0) mtext(c, Q.l2.slice(0, n2), 24, 92, 27, null, { seed: 3432, align: 'left' });
  c.save(); c.font = '27px "Marker Felt"'; const u0 = 24 + c.measureText('"not totally ').width, u1 = u0 + c.measureText('clear-cut').width; c.font = '15px "Marker Felt"'; const bw = c.measureText(Q.by).width; c.restore();
  if (t >= Q.ul) strokePart(c, densify([[u0 - 2, 100], [u1 + 4, 98]], 8), E(since(t, Q.ul, 0.25)), PB.coral, 3.5);
  if (nb > 0) mtext(c, Q.by.slice(0, nb), Q.w - 24 - bw, Q.h - 20, 15, PB.teal, { seed: 3433, align: 'left' });
  c.restore(); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // medium (a clear size change from block A's `brake`, z 1.38): window, Dario, the board, the clock; c1 just out on the right
  window: { mv: { a: [2.1, 590, 480], b: [2.1, 575, 490] },   /* main chat 27 Nov: tighter, so the wall clock is wholly out of frame (it sat under the counter) */ draw: (c, t) => { wnOffice(c, t); swipeLabel(c, t, wnTDate, 724, 580, 'NOVEMBER 2022', { size: 36, seed: 3440 }); }, ppl: wnOffPpl },
  // outside, over Dario's shoulder (the back of his head, bottom right)
  rival_lights: { mv: { a: [1.4, 960, 545], b: [1.44, 968, 545], ots: { key: 'dario', side: 'r', s: 0.9 } }, draw: (c, t) => { wnOutside(c, t); wnTags(c, t); } },
  // the wide of the same street (a clear size change); the host pops up right after the runners have gone
  pistol: { mv: MOVE.shake([1.0, 960, 540], { hits: [[wnBang + 0.02, 16]] }), draw: (c, t) => { wnOutside(c, t); wnTags(c, t); cue(c, t, wnBang, 'BANG!', 450, 400, { size: 110, rot: -0.08, seed: 3445, until: wnBang + 1.05 }); }, host: true },
  // back inside, wider than `window`: Dario at the window, c1 at desk 1 (c4 just out); the magazine lands; its tag on the desk's flat front
  time_page_in: { mv: { a: [1.65, 814, 560], b: [1.65, 842, 560] }, draw: (c, t) => { wnOffice(c, t); arrowTag(c, t, wnTTag, [1146, 846], [1150, 712], 'TIME · NEWS MAGAZINE', { size: 20, seed: 3450 }); }, ppl: wnOffPpl },
  // the script's insert: the desk top drawn at WN_INS of page size round (960, 560) and framed at insert size (z 2.9 x 0.448 = the
  // magazine filling ~2/3 of the frame height), with the boil kept at the scene's (BOIL_AMP / WN_INS inside)
  time_page: { mv: MOVE.hand([2.9, 960, 560], { hand: 1.4, hits: [[wnWBill[1] + 0.02, 8]] }), draw: (c, t) => { const b0 = BOIL_AMP; c.save(); c.translate(960, 560); c.scale(WN_INS, WN_INS); c.translate(-960, -560); BOIL_AMP = b0 / WN_INS;
    wnDesk(c, t); arrowTag(c, t, wnTTag, [1090, 905], [985, 850], 'TIME · NEWS MAGAZINE', { size: 34, seed: 3452 });
    cue(c, t, wnWLikely + 0.02, 'LIKELY COST', 1340, 560, { size: 58, style: 'write', swipe: '#FFFFFF', seed: 3454 }); cue(c, t, wnWBill[1], 'BILLIONS', 1340, 705, { size: 84, swipe: '#FFFFFF', seed: 3456 }); BOIL_AMP = b0; c.restore(); } },
  // close on Dario at the window (the lit building still in the glass behind him), the card on the wall at his side
  quote_card: { mv: { a: [2.6, 700, 522], b: [2.6, 715, 522] }, draw: (c, t) => officeView(c, t, {
    far: cc => { if (typeof brBoard === 'function') brBoard(cc, 1e9); wnWinBanner(cc, t); wnCard(cc, t); whoR(cc, 'dario', wnDar(t), t, WN_DR); whoR(cc, 'c1', wnC1(t), t, WN_C1R); who(cc, 'c4', wnC4(t), t); },
    near: cc => { wnGlow(cc, t); releasePedestal(cc, ...BRK.button, 0); lever(cc, ...BRK.lever, BRK.pulled, { L: BRK.L }); if (typeof brStartLine === 'function') brStartLine(cc, 1e9); wnMagRoom(cc, t); } },
    { ...WN_OFF, lit: 1 }), ppl: wnOffPpl } });
const wnHostIn = wnBang + 1.1;
Object.assign(HOSTS, {
  pistol: { kind: 'B', x: 1640, H: 900, f: -1, tIn: wnHostIn - V0('pistol'), tOut: V1('pistol') - V0('pistol') - 0.5, aim: [960, 470],
    keys: [[0, 'smirk', 'hang'], [wnHostIn - V0('pistol') + 0.3, 'deadpan', 'AIM'], [wnWOuch[1] - V0('pistol') - 0.1, 'cringe', 'cringe']], keep: [[660, 240, 1260, 772, 'the rival building']] } });

// ---------- sounds ----------
BEDS.push(['city-night', V0('rival_lights'), V1('pistol')], ['crowd-talking', V0('rival_lights') + 0.3, V1('pistol'), bedGain('crowd-talking', -45)],
  ['office-ambience', V0('time_page_in'), V1('quote_card'), bedGain('office-ambience', -39.4)]);   // (main chat 30 Nov: at the part's -40 this stretch measured -40.3 LUFS in the final, under the -40 floor; low-pass still applies)
EVENT_BLOCKS.push((add, ev, S) => {
  // window: NOVEMBER 2022, the floors click on (three here, three in rival_lights), his arms drop
  add(wnTDate, S.badge, -14);
  WN_FLOOR.forEach(x => add(x, 'light-switch', wnLv('light-switch', -29))); add(wnTDrop, 'sweep-small', -26);
  // rival_lights: OPENAI, people jog up, the banner unrolls, CHATGPT, the cheer, the starter strolls in and raises the pistol (cocked)
  add(wnTagOpen, S.write, -16); add(wnTagOpen + 0.12, S.badge, -14); add(V0('rival_lights') + 0.12, 'running-forest', wnLv('running-forest', -36));
  add(wnWLaunch, S.slide, -14); add(wnWLaunch + 0.05, 'short-wind-swoosh', wnLv('short-wind-swoosh', -32));
  add(wnTagChat, S.write, -16); add(wnTagChat + 0.12, S.badge, -14); add(wnWChat[1] + 0.18, 'sweep-small', -26);   // arms up (no voices on "ChatGPT": the crowd bed murmurs under it)
  ev.push(...stepEvents(WN_ST.in0, WN_ST.in0 + 0.5, WN_ST.x - 190, { stride: 90, gain: -24 })); add(WN_ST.up, 'quick-swoosh-accent', -24); add(WN_ST.up + 0.2, 'handgun-click', wnLv('handgun-click', -31));
  // pistol: THE BANG (designed moment: anchor gunshot-short; body drum-impact-subtle; the crowd's cheer after it), the runners' whooshes
  // and feet, the starter lowers the pistol, blows the smoke off, strolls away; the host pops up, cringes on "Ouch."
  add(wnBang, 'gunshot-short', wnLv('gunshot-short', -19)); add(wnBang + 0.01, 'drum-impact-subtle', wnLv('drum-impact-subtle', -27));
  WN_RUN.forEach(([, dt], i) => add(wnBang + dt + 0.2, 'whoosh-fast', wnLv('whoosh-fast', -31 - i))); add(wnBang + 0.15, 'running-forest', wnLv('running-forest', -31));
  add(wnTCheer2 + 0.08, 'fair-crowd', wnLv('fair-crowd', -30)); add(WN_ST.down, 'sweep-small', -28); add(WN_ST.blow, 'sweep-small', -30); add(WN_ST.blow + 0.38, 'short-wind-swoosh', wnLv('short-wind-swoosh', -33));
  add(wnHostIn, 'whoosh-air', -12); add(wnTWave, 'sweep-small', -30);
  ev.push(...stepEvents(WN_ST.off, WN_ST.off + 1.35, WN_ST.x + 90, { stride: 90, gain: -26 })); add(wnWOuch[1] - 0.1, 'sweep-small', -28);
  // time_page_in: typing; on "brake" a look back and the arms cross; the sigh (gap); the magazine's thud; c1's flinch; Dario turns; the tag
  ev.push(...busyEvents('type', V0('time_page_in'), wnTLand - 0.1, 21, { gain: -29 }), ...busyEvents('type', wnTLand + 1.05, V1('time_page_in'), 21, { gain: -29 }));
  add(wnWBrake + 0.02, 'quick-swoosh-accent', -30); add(wnTCross, 'sweep-small', -26); ev.push(...voxEvents([WN_DR[1]], 'm'));
  add(wnTLand, 'stamp-thud', wnLv('stamp-thud', -26)); add(wnTLand + 0.03, 'paper-flick', -18); ev.push(...reactEvents(WN_C1R));
  add(wnTTurn, 'quick-swoosh-accent', -24); add(wnTTag, S.write, -16); add(wnTTag + 0.12, S.badge, -14); add(wnTWorry, 'sweep-small', -30);
  // time_page: c1 types, LIKELY COST writes on, BILLIONS slaps on (jolt), his hands jump off the keys, then type on
  ev.push(...busyEvents('type', V0('time_page'), wnWBill[1] - 0.1, 21, { gain: -28 })); add(V0('time_page') + 0.05, S.typing, -28);
  ev.push(...cueEvents([{ t: wnWLikely + 0.02, kind: 'write' }, { t: wnWBill[1] }])); add(wnWBill[1] + 0.03, 'whoosh-air', -24); add(wnWBill[1] + 0.62, S.typing, -28);
  // quote_card: hand to chin, the card pops up, line 1 types, the nod, the neck rub, line 2 types, "clear-cut" underlined, the byline
  add(wnTChin, 'quick-swoosh-accent', -26); add(wnTCard, S.badge, -14); add(WN_Q.a1, 'typewriter-soft', -22); add(wnWRight[1] + 0.04, 'sweep-small', -30);
  add(wnTNeck, 'quick-swoosh-accent', -26); add(WN_Q.a2, 'typewriter-soft', -22); add(WN_Q.ul, S.write, -16); add(WN_Q.ab, S.write, -18); add(wnTNeck + 0.8, 'sweep-small', -32);
});
