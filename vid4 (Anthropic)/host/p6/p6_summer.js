// p6_summer.js: Part 6 block B "summer" (slide:calendar_9jun .. mythos_us), script shot a6_summer, {aim: sting}, {joke: deadpan}. Prefix sm.
// Edit ONLY this file for these views. Anthropic's day office (p6.js officeView, view 'city'), JUNE 2026; the brake is NOT in this block (never
// drawn: the dark-screens beat would raise it). The team c1-c5 stand at their desks behind their laptops (backs to us: the screens' light is the
// pale glow on them), one shared monitor faces us at the left end, the big wall screen (office `draw`) carries FABLE 5. A tear-off desk calendar
// (p6.js deskCal) stands on the left desk beside c1, who flips it. Part 5's newsroom (p5_raid.js `ra` = Part 4's p4_hack.js `hk`, copied here
// under `sm`: smWallPatch / SM_RA_O / smRoom, smClipT / smArm / smDesk) for critics + hype_card; Part 5's server hall cage (p5_mythos.js `my`,
// copied: smHall, SM_CG, smRack, smMesh (the door can open), smLock, smLabel) for mythos_us.
//   calendar_9jun  close (hand-held) on the calendar: on "week" c1 flips it, the pages flutter 1 -> 9 (JUNE 2026 / 9)
//   fable_launch   office medium, slow pan: the wall screen flips from a loading bar to FABLE 5 / AVAILABLE on "Fable"; the team cheers (a
//                  wordless cheer in the gap after "public:"); the gag: c5's paper plane bonks the wall clock; a shield + tick on "safeguards"
//   calendar_12    the calendar close again (its exact framing): c1 flips it 9 -> 12 on "Three days"; eyebrows up on "US government"
//   stamp_export   top-down on a customs desk: a hand slams EXPORT CONTROLS on the models sheet; the two names circled; a globe + person, crossed
//   passport_no    top-down: a plain passport slides to a tablet's login; a red NO stamps on "US."; the passport is pulled back
//   passport       top-down, closer: a fan of plain passports, a "?" over each on "can't check"; a stopwatch on "real time"; two more slide in
//   screens_dark   office wide: MYTHOS 5 / FABLE 5 circled on the wall screen; on "For everyone" the lights flicker, the team looks up; BIG BEAT:
//                  every screen goes dark at once ~0.45 s after "everyone." (a power-down thunk + jolt); the team freezes, c3 cringes
//   critics        the newsroom: two generic commentators; she rolls her eyes on "too powerful", he shrugs on "talk"
//   hype_card      top-down on the news desk: his hand pushes in the card CRITICS: "HYPE"; HYPE writes on "hype"; underlined
//   screens_on     office wide, dark: the calendar flutters 19 pages to JULY 1; the screens come back one by one from "Fable"; host B pop-up
//                  RIGHT, deadpan, arms crossed; relief on "back." (a wordless "ahh" in the gap)
//   world_on       a plain world map (sketchy coasts, no borders, no names): FABLE 5 · JULY 1; the EXPORT CONTROLS stamp lifts off on "lifted";
//                  the land lights region by region on "available worldwide"; WORLDWIDE
//   mythos_us      the server hall cage (close, hand-held): wk1 steps up, unlocks the padlock on "returns", lifts it off, pulls the door open
//                  a crack (the rack's light spills out); US ORGANISATIONS ONLY; he steps back with the open lock in his hand and nods

// ---------- the voice: every time below comes from these words ----------
const smWeek = wd('week', V0('calendar_9jun') - 0.3), smFable1 = wd('Fable', smWeek[1]), smPublic = wd('public', smFable1[1]), smMythos1 = wd('Mythos', smPublic[1]),
  smSafe = wd('safeguards', smMythos1[1]);
const smThree = wd('Three', smSafe[1]), smUS1 = wd('US', smThree[1]), smGov1 = wd('government', smUS1[1]);
const smControls = wd('controls', V0('stamp_export') - 0.1), smNewest = wd('newest', smControls[1]), smModels = wd('models', smNewest[1]),
  smForeign = wd('Foreign', smModels[1]), smCant1 = wd("can't", smForeign[1]);
const smInside = wd('inside', V0('passport_no') - 0.1), smUS2 = wd('US', smInside[1]);
const smCant2 = wd("can't", smUS2[1]), smCheck = wd('check', smCant2[1]), smReal = wd('real', smCheck[1]), smWhich = wd('Which', smReal[1]);
const smMythos2 = wd('Mythos', V0('screens_dark') - 0.1), smFable2 = wd('Fable', smMythos2[1]), smFor = wd('For', smFable2[1]), smEveryone = wd('everyone', smFor[1]);
const smCritics = wd('critics', V0('critics') - 0.1), smPowerful = wd('powerful', smCritics[1]), smTalk = wd('talk', smPowerful[1]), smHype = wd('hype', smTalk[1]),
  smWith = wd('with', smHype[1]);
const smNineteen = wd('Nineteen', V0('screens_on') - 0.1), smFable3 = wd('Fable', smNineteen[1]), smBack = wd('back', smFable3[1]);
const smLifted = wd('lifted', V0('world_on') - 0.1), smAvail = wd('available', smLifted[1]), smWorld = wd('worldwide', smAvail[1]), smAgain = wd('again', smWorld[1]);
const smReturns = wd('returns', V0('mythos_us') - 0.1), smUS3 = wd('US', smReturns[1]), smApproves = wd('approves', smUS3[1]);

// ---------- timings ----------
const SM_FLIP = smFable1[1] + 0.03;                                                   // fable_launch: the wall screen flips to FABLE 5
const SM_SHIELD = smSafe[1] + 0.05;                                                    // the shield + tick on the screen
const SM_FLK = [smFor[1] + 0.05, smFor[1] + 0.42, smEveryone[1] + 0.12];               // screens_dark: three flickers on "For everyone"
const SM_DARK = smEveryone[2] + 0.45;                                                  // BIG BEAT: every screen dark at once, in the pause after "everyone."
const SM_ON = { wall: smFable3[1] + 0.03, lap: [0, 1, 2, 3, 4].map(i => smFable3[1] + 0.24 + i * 0.15), m1: smBack[1] - 0.02 };   // back on, one by one
// the calendar: [start, duration, from page, to page] (page n = JUNE n; 31 = JULY 1); c1 flips the first two, the third flutters by itself
const SM_CF = [{ t0: smWeek[1] + 0.02, dur: 0.55, from: 1, to: 9 }, { t0: smThree[1] + 0.03, dur: 0.45, from: 9, to: 12 }, { t0: smNineteen[1] + 0.06, dur: 1.25, from: 12, to: 31 }];

// ---------- the office: desks, the team, the calendar, the screens ----------
const SM_FY = 880;
const SM_TEAM = [{ k: 'c1', x: 380, H: 440, f: 1 }, { k: 'c2', x: 668, H: 400, f: -1 }, { k: 'c3', x: 895, H: 450, f: -1 }, { k: 'c4', x: 1120, H: 430, f: 1 }, { k: 'c5', x: 1355, H: 405, f: -1 }];   // c4 1135 -> 1120: main chat 1 Dec, whole-part precheck contact row c4/c5 at 55.27 (c5 right would be cut in fable_launch)
const SM_DESKS = [[190, 800], [800, 1460]], SM_M1 = 250, SM_CAL = { x: 455, y: 720 - 130, s: 0.62 };   // the shared monitor; the calendar (136 x 130)
const SM_CALBOX = [SM_CAL.x - 6, SM_CAL.y - 10, SM_CAL.x + 142, SM_CAL.y + 132], SM_SCREEN = [546, 191, 1014, 489];
const SM_GRIP = [SM_CAL.x + 48, SM_CAL.y + 112];                                       // c1's fingers on the page's lower edge
const smLitWall = t => (t >= SM_DARK && t < SM_ON.wall) || (t < SM_DARK && SM_FLK.some(f => t >= f && t < f + 0.08)) ? 0 : 1;
const smLitLap = (i, t) => (t >= SM_DARK && t < SM_ON.lap[i]) || (t < SM_DARK && SM_FLK.some(f => t >= f && t < f + 0.08)) ? 0 : 1;
const smLitM1 = t => (t >= SM_DARK && t < SM_ON.m1) || (t < SM_DARK && SM_FLK.some(f => t >= f && t < f + 0.08)) ? 0 : 1;
// reactions (the whole block's, per person; perform only plays each inside its own window)
const SM_R = {
  c1: [['cheer', SM_FLIP + 0.62], ['nod', smSafe[2] + 0.08, { vox: false }], ['raise', smUS1[1] + 0.02, { vox: false }], ['raise', SM_FLK[0] + 0.04, { vox: false }],
    ['raise', SM_ON.lap[0] + 0.05, { vox: false }]],
  c2: [['cheer', SM_FLIP + 0.42, { vox: false }], ['raise', SM_FLK[0] + 0.1, { vox: false }], ['raise', SM_ON.lap[1] + 0.05, { vox: false }], ['cheer', smBack[1] + 0.04, { vox: false, D: 1.0 }]],
  c3: [['laugh', SM_FLIP + 0.52, { vox: false }], ['nod', smSafe[2] + 0.2, { vox: false }], ['raise', SM_FLK[0] + 0.16, { vox: false }], ['worry', SM_DARK + 0.15, { vox: false }],
    ['raise', SM_ON.lap[2] + 0.05, { vox: false }]],
  c4: [['nod', SM_FLIP + 0.47, { vox: false }], ['raise', SM_FLK[0] + 0.07, { vox: false }], ['raise', SM_ON.lap[3] + 0.05, { vox: false }], ['nod', smBack[1] + 0.1, { vox: false }]],
  c5: [['cheer', SM_FLIP + 0.58, { vox: false }], ['raise', SM_FLK[0] + 0.13, { vox: false }], ['raise', SM_ON.lap[4] + 0.05, { vox: false }], ['laugh', smBack[1] + 0.16, { vox: false, D: 1.0 }]] };
// in the dark (19 days later), before their own screen comes back: bored
const SM_BORED = [{ expr: 'deadpan', pose: 'chin' }, { expr: 'fedup', pose: 'crossed' }, { expr: 'deadpan', pose: 'hang' }, { expr: 'fedup', pose: 'crossed' }, { expr: 'deadpan', pose: 'chin' }];
function smTeamO(i, t) { const P = SM_TEAM[i], tc = twos(t), b = CASTDEF[P.k].build;
  const o = { x: P.x, y: SM_FY, H: P.H, f: P.f, look: 0.35, ...(b ? { build: b } : {}) };
  const darkNow = tc >= SM_DARK && tc < SM_ON.lap[i];
  if (darkNow) { if (tc < V1('screens_dark') + 0.5) return { ...o, expr: i === 2 ? 'worried' : 'deadpan', pose: 'type', pose2: 'type', pb: 1, look: 0.1 };   // frozen mid-typing
    return { ...o, ...SM_BORED[i], look: 0.2 }; }
  if (tc >= SM_FLK[0] && tc < SM_DARK) return { ...o, expr: 'deadpan', pose: 'type', pose2: 'type', pb: 1, look: 0.1 };                          // stopped typing at the flicker
  const ty = { ...o, ...busy('type', tc, 11 + i, P.H) };
  if (i === 0) { const F = SM_CF.slice(0, 2).find(F => tc >= F.t0 - 0.3 && tc < F.t0 + 0.5); if (F) { const d = tc - F.t0;   // c1 flips the calendar's page up
    const pt = d < 0 ? SM_GRIP : [SM_GRIP[0] + 6, lerp(SM_GRIP[1], SM_CAL.y + 26, E(Math.min(d, 0.15) / 0.15))];
    const pb = d < 0 ? E((d + 0.3) / 0.3) : d < 0.15 ? 1 : 1 - E((d - 0.15) / 0.35);
    reachPose('smTear', { ...o, ...ty }, 'r', pt, 'open', 'type'); return { ...ty, pose: 'type', pose2: 'smTear', pb, look: 0.6, expr: 'deadpan' }; } }
  return ty; }
const smPerf = (i, t) => perform({ look: 0.5, ...smTeamO(i, t) }, SM_R[SM_TEAM[i].k], twos(t));
// everyone but c3 freezes still at the blackout (their own clock stops); c3 cringes
const smTT = (i, t) => (i !== 2 && t >= SM_DARK && t < V1('screens_dark') + 0.5) ? SM_DARK : t;
function smTeamDraw(c, t) { SM_TEAM.forEach((P, i) => whoR(c, P.k, smTeamO(i, smTT(i, t)), smTT(i, t), SM_R[P.k])); }
const smTeamPpl = () => SM_TEAM.map(P => P2(P.x, SM_FY, P.H, P.k));

// the calendar (p6.js deskCal for the page lying still; the page lifting off drawn here: deskCal's own flip draws over the next page's number)
const smCalLbl = d => d <= 30 ? ['JUNE 2026', String(d)] : ['JULY 2026', String(d - 30)];
function smCalPos(t) { let p = 1; for (const F of SM_CF) { if (t < F.t0) break; p = F.from + (F.to - F.from) * clamp((t - F.t0) / F.dur); } return p; }
function smCal(c, t) { const { x, y, s } = SM_CAL, w = 220 * s, h = 210 * s, p = smCalPos(t), i = Math.floor(p + 1e-6), fr = p - i;
  const [top, big] = smCalLbl(fr > 0 ? i + 1 : i); deskCal(c, x, y, s, top, big, { seed: 6150, size: 84 });
  if (fr <= 0) return; const hg = (h - 52 * s) * Math.cos(fr * Math.PI), up = hg < 0;
  if (!up) { mshape(c, q => q.rect(x, y + 52 * s, w, hg), '#FFFFFF', { seed: 6159, dx: 1, dy: 1, lw: 2.6 });
    if (hg > 30) { c.save(); c.translate(0, y + 52 * s); c.scale(1, hg / (h - 52 * s)); mtext(c, smCalLbl(i)[1], x + w / 2, 98 * s, 84 * s, null, { seed: 6158 }); c.restore(); } }
  else mshape(c, q => q.rect(x, y + 52 * s + hg, w, -hg), '#F4EEDD', { seed: 6159, dx: 1, dy: 1, lw: 2.6 }); }

// the wall screen's picture (office `draw`)
function smWallPic(view, t) { return (c, x, y, w, h) => {
  if (!smLitWall(t)) { c.fillStyle = '#343A46'; c.fillRect(x, y, w, h); c.save(); c.globalAlpha = 0.18; c.strokeStyle = '#FFFFFF'; c.lineWidth = 10;
    c.beginPath(); c.moveTo(x + 40, y + h - 30); c.lineTo(x + 150, y + 30); c.moveTo(x + 90, y + h - 30); c.lineTo(x + 200, y + 30); c.stroke(); c.restore(); return; }
  c.fillStyle = '#FFFFFF'; c.fillRect(x, y, w, h);
  if (view === 'screens_dark') {   // the dashboard: both models, side by side
    for (const [k, nm, col] of [[0, 'MYTHOS 5', PB.lavender], [1, 'FABLE 5', PB.teal]]) { const bx = x + 24 + k * (w / 2 - 12), bw = w / 2 - 36;
      mshape(c, q => q.rect(bx, y + 28, bw, h - 56), hexMix(col, '#FFFFFF', 0.7), { seed: 6170 + k, dx: 2, dy: 1, lw: 2.4 });
      mtext(c, nm, bx + bw / 2, y + 100, 44, col === PB.teal ? PB.teal : '#6B5BA8', { seed: 6172 + k });
      c.save(); c.fillStyle = col; for (let j = 0; j < 4; j++) { const bh = 30 + ((j * 37 + k * 19) % 60) + 8 * Math.sin(ptw(t) * 2 + j + k); c.fillRect(bx + 30 + j * 44, y + h - 48 - bh, 28, bh); } c.restore(); }
    return; }
  const sq = Math.abs(t - SM_FLIP) < 0.12 ? Math.abs(t - SM_FLIP) / 0.12 : 1, after = t >= SM_FLIP;
  c.save(); c.translate(0, y + h / 2); c.scale(1, Math.max(0.04, sq)); c.translate(0, -(y + h / 2));
  if (!after) {   // before the launch: a loading bar, filling
    const p = clamp(0.55 + 0.45 * (t - V0('calendar_9jun')) / (SM_FLIP - V0('calendar_9jun')));
    mshape(c, q => rrect(q, x + 60, y + h / 2 - 22, w - 120, 44, 12), '#EEF2F5', { seed: 6175, dx: 1, dy: 1, lw: 2.4 });
    c.fillStyle = PB.teal; c.fillRect(x + 66, y + h / 2 - 16, (w - 132) * p, 32);
    for (let j = 0; j < 3; j++) { c.fillStyle = (Math.floor(ptw(t) * 3) % 3) === j ? PB.ink : '#B9C2CC'; c.beginPath(); c.arc(x + w / 2 - 30 + j * 30, y + h / 2 + 62, 8, 0, 7); c.fill(); } }
  else { mtext(c, 'FABLE 5', x + w / 2, y + 128, 92, PB.teal, { seed: 6176 }); mtext(c, 'AVAILABLE', x + w / 2, y + 196, 46, PB.coral, { seed: 6177 });
    if (view === 'fable_launch' && t >= SM_SHIELD) popIn(c, t, SM_SHIELD, x + w - 62, y + 62, cc => {   // safeguards: a shield with a tick
      mshape(cc, q => { q.moveTo(0, -40); q.lineTo(34, -28); q.quadraticCurveTo(34, 20, 0, 42); q.quadraticCurveTo(-34, 20, -34, -28); q.closePath(); }, PB.mint, { seed: 6178, dx: 2, dy: 1, lw: 3 });
      mshape(cc, q => { q.moveTo(-14, 2); q.lineTo(-3, 14); q.lineTo(16, -12); }, null, { seed: 6179, lw: 5, col: PB.teal }); }); }
  c.restore(); }; }

// the desks (drawn in the near layer, in front of the team), the screens' glow on the team, the laptops, the shared monitor (the calendar stands
// on the desk top in the far layer, before the team, so c1's hand lands in front of its page)
function smDesks(c, t) {
  SM_DESKS.forEach(([a, b], k) => PROPS.desk(c, (a + b) / 2, 920, { w: b - a, seed: 6190 + k * 3 }));
  SM_TEAM.forEach((P, i) => { if (smLitLap(i, t)) { c.save(); c.globalAlpha = 0.22; c.fillStyle = '#BFF0F2'; c.beginPath(); c.ellipse(P.x, 660, 112, 66, 0, 0, 7); c.fill(); c.restore(); }
    PROPS.laptopBack(c, P.x, 718, { seed: 6200 + i }); });
  PROPS.monitor(c, SM_M1, 718, { s: 0.65, on: !!smLitM1(t), seed: 6210 });
}
// the gag (fable_launch): c5 throws a paper plane in his cheer; it bonks the wall clock and drops behind the desks
const SM_PL = { t0: SM_FLIP + 0.58 + 0.42, dur: 0.6, p1: [1112, 284] };
function smPlane(c, t, front) { const tc = twos(t); if (tc < SM_FLIP + 0.58 || tc > SM_PL.t0 + SM_PL.dur + 0.5) return;
  if (tc < SM_PL.t0) { if (!front) return; const [hx, hy] = handOf('c5', smPerf(4, t), 'r'); paperPlane(c, hx - 10, hy - 14, Math.PI + 0.5, 0.8); return; }
  const p0 = handOf('c5', smPerf(4, SM_PL.t0), 'r'), th = thrown(tc, SM_PL.t0, SM_PL.dur, [p0[0] - 10, p0[1] - 14], SM_PL.p1, 860, { arc: 60 });
  if (!th) return; if (th.flying !== !!front) return; paperPlane(c, th.x, th.y, th.rot, 0.8); }
const SM_OFF = { steam: true };
function smOffice(c, t, view) {
  officeView(c, t, { far: cc => { smCal(cc, t); smPlane(cc, t, false); smTeamDraw(cc, t); smPlane(cc, t, true); }, near: cc => smDesks(cc, t) }, { ...SM_OFF, desks: [], draw: smWallPic(view, t) });
  if (view === 'fable_launch') tapBurst(c, t, SM_PL.t0 + SM_PL.dur, SM_PL.p1[0] - 10, SM_PL.p1[1] - 6);
  const dim = (t >= SM_DARK && t < SM_ON.wall) ? 0.16 : (t < SM_DARK && SM_FLK.some(f => t >= f && t < f + 0.08)) ? 0.09 : 0;   // the room's lights go with the screens
  if (dim) { c.save(); c.fillStyle = `rgba(22,26,44,${dim})`; c.fillRect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.restore(); } }

// ---------- the inserts: the customs desk, the passports ----------
// a top-down arm reaching in (p5_raid.js raClipT / raArm, copied; sleeve + skin as arguments so each block's person keeps their colours)
const smClipT = (c, fn, sd) => { c.save(); c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.clip(); fn(); c.restore();
  if (sd) mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top), null, { seed: sd, dx: 9 }); };
function smArm(c, hx, hy, sh = [1130, 40], sd, sleeve = '#3C4A6B', skin = '#E8B894') { smClipT(c, () => {
  mshape(c, q => capsule(q, sh[0], sh[1], hx + 6, hy - 40, 70, 52), sleeve, { seed: 5660, dx: 3, dy: 2 });
  mshape(c, q => q.ellipse(hx + 4, hy - 46, 50, 22, Math.atan2(hy - sh[1], hx - sh[0]) + Math.PI / 2, 0, 7), '#FFFFFF', { seed: 5661, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => q.ellipse(hx, hy - 8, 34, 42, 0, 0, 7), skin, { seed: 5662, dx: 2, dy: 1 }); }, sd); }
const smLerp = (a, b, p) => [lerp(a[0], b[0], clamp(p)), lerp(a[1], b[1], clamp(p))];
// stamp_export: the customs stamp (p5_raid.js raStampHand, copied: the wooden block from above, the officer's sleeve from the bottom right)
const SM_SL = '#2F4A7A', SM_SK = '#E0A27E';
function smStampHand(c, x, y, s) { at(c, x, y, s * 1.45, q => { const arm = 0.62, ca = Math.cos(arm), sa = Math.sin(arm);
  mshape(q, p => p.rect(-160, -62, 320, 124), '#C08A55', { seed: 5750, dx: 2, dy: 1, lw: 3 });
  mshape(q, p => p.rect(-160, -62, 320, 16), '#9A6A3E', { seed: 5751, dx: 1, dy: 1, lw: 2 });
  mshape(q, p => capsule(p, 60 + ca * 40, 20 + sa * 40, 60 + ca * 1500, 20 + sa * 1500, 40, 40), SM_SL, { seed: 5752, dx: 2, dy: 1 });
  mshape(q, p => capsule(p, 60 + ca * 34, 20 + sa * 34, 60 + ca * 52, 20 + sa * 52, 43, 43), '#FFFFFF', { seed: 5753, dx: 1, dy: 1, lw: 2.6 });
  mshape(q, p => p.arc(0, 0, 50, 0, 7), '#8A5A33', { seed: 5754, dx: 1, dy: 1, lw: 2.6 });
  mshape(q, p => p.ellipse(18, 6, 56, 44, 0.4, 0, 7), SM_SK, { seed: 5755, dx: 1, dy: 1, lw: 2.8 });
  mshape(q, p => p.ellipse(-30, -10, 20, 13, -0.3, 0, 7), SM_SK, { seed: 5756, dx: 1, dy: 1, lw: 2.4 }); }); }
const SM_SP = [880, 700], SM_SLAM = smControls[1] + 0.1;
const SM_STK = { enter: V0('stamp_export') + 0.01, over: SM_SLAM - 0.3, rise: SM_SLAM - 0.24, away: SM_SLAM + 0.08, exit: SM_SLAM + 0.5 };
function smStampAt(t) { const K = SM_STK, out = [2300, 1400, 1.2], over = [SM_SP[0], SM_SP[1], 1.15], high = [SM_SP[0], SM_SP[1] - 30, 1.36], hit = [SM_SP[0], SM_SP[1], 1.0],
    away = [SM_SP[0] + 560, SM_SP[1] + 300, 1.22], L = (a, b, p) => [0, 1, 2].map(i => lerp(a[i], b[i], clamp(p)));
  if (t < K.enter) return out; if (t < K.over) return L(out, over, E((t - K.enter) / (K.over - K.enter)));
  if (t < K.rise) return over; if (t < SM_SLAM - 0.09) return L(over, high, E((t - K.rise) / (SM_SLAM - 0.09 - K.rise)));
  if (t < SM_SLAM) return L(high, hit, (t - SM_SLAM + 0.09) / 0.09);
  if (t < K.away) return hit; if (t < K.exit) return L(hit, away, E((t - K.away) / 0.13)); return L(away, out, E((t - K.exit) / 0.45)); }
const SM_SHEET = { x: 560, y: 196, w: 660, h: 690 }, SM_NM = [[SM_SHEET.x + 60, 392, 'FABLE 5'], [SM_SHEET.x + 60, 486, 'MYTHOS 5']];
const SM_GLOBE = [1500, 430], SM_X = { pop: smForeign[1] + 0.02, cross: smCant1[1] + 0.06 };
function smStampView(c, t) { const tc = twos(t), S = SM_SHEET; deskTop(c, '#D5DCE6', 6240);
  mshape(c, q => q.rect(S.x, S.y, S.w, S.h), '#FFFFFF', { seed: 6241, dx: 4, dy: 3, lw: 3 });
  smScrib(c, S.x + 60, S.x + 420, S.y + 80, 14, PB.ink, 6242); smScrib(c, S.x + 60, S.x + 300, S.y + 124, 7, '#7A7A80', 6243);
  SM_NM.forEach(([x, y, s], k) => { mtext(c, s, x, y, 58, PB.ink, { align: 'left', seed: 6244 + k }); smScrib(c, x + 290, x + 520, y - 16, 6, '#7A7A80', 6246 + k); });
  for (let r = 0; r < 3; r++) smScrib(c, S.x + 60, S.x + S.w - 80 - r * 40, 560 + r * 30, 6, '#7A7A80', 6250 + r);
  circleOn(c, t, smNewest[1], SM_NM[0][0] + 118, SM_NM[0][1] - 20, 160, 48, { lw: 7, seed: 6254 });
  circleOn(c, t, smModels[1] + 0.02, SM_NM[1][0] + 140, SM_NM[1][1] - 20, 184, 48, { lw: 7, seed: 6255 });
  if (t >= SM_SLAM) stamp(c, t, SM_SLAM - 0.12, SM_SP[0], SM_SP[1], 'EXPORT CONTROLS', { size: 62, col: PB.coral, rot: -0.1, seed: 6256 });
  popIn(c, t, SM_X.pop, SM_GLOBE[0], SM_GLOBE[1], cc => smGlobeIcon(cc, 1));
  cross(c, t, SM_X.cross, SM_GLOBE[0] + 10, SM_GLOBE[1] + 60, 210, { seed: 6257 });
  const [sx, sy, ss] = smStampAt(tc < SM_SLAM - 0.1 ? tc : t); if (sx < 2250) smClipT(c, () => smStampHand(c, sx, sy, ss), 6240);
  swipeLabel(c, t, V0('stamp_export') + 0.06, 130, 262, 'US GOVERNMENT', { size: 40, seed: 6258 }); }
// a little globe beside a person (foreign nationals): no borders, no names
function smGlobeIcon(c, s) { mshape(c, q => q.arc(0, 0, 96 * s, 0, 7), '#CFE3EC', { seed: 6260, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(-60 * s, -40 * s); q.quadraticCurveTo(-20 * s, -70 * s, 10 * s, -30 * s); q.quadraticCurveTo(30 * s, 10 * s, -10 * s, 40 * s); q.quadraticCurveTo(-50 * s, 30 * s, -60 * s, -40 * s); }, PB.mint, { seed: 6261, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(30 * s, -60 * s); q.quadraticCurveTo(80 * s, -40 * s, 70 * s, 20 * s); q.quadraticCurveTo(50 * s, 0, 30 * s, -60 * s); }, PB.mint, { seed: 6262, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => { q.ellipse(0, 0, 40 * s, 96 * s, 0, 0, 7); q.moveTo(-96 * s, 0); q.lineTo(96 * s, 0); }, null, { seed: 6263, lw: 2, col: '#6E8FA6' });
  mshape(c, q => q.arc(150 * s, -20 * s, 26 * s, 0, 7), '#E0A27E', { seed: 6264, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => rrect(q, 116 * s, 10 * s, 68 * s, 84 * s, 22 * s), PB.lavender, { seed: 6265, dx: 1, dy: 1, lw: 2.6 }); }
// a blurred scribble line (p5_raid.js raScrib, copied)
function smScrib(c, x0, x1, y, lw, col, sd) { const R = rng(sd), P = []; for (let x = x0; x <= x1; x += 14) P.push([x, y + Math.sin(x * 0.11 + sd) * lw * 0.35 + (R() - 0.5) * lw * 0.3]);
  c.save(); c.globalAlpha = 0.55; strokePart(c, P, 1, col, lw); c.translate(3, 2); c.globalAlpha = 0.35; strokePart(c, P, 1, col, lw); c.restore(); }
// a plain passport: a coloured booklet, PASSPORT in gold, a plain gold frame line (no seal, no flag, no country)
function smPassport(c, x, y, rot, col, sd, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => rrect(q, -105, -145, 210, 290, 14), col, { seed: sd, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => rrect(q, -78, -112, 156, 224, 8), null, { seed: sd + 1, lw: 2.6, col: '#E9C46A' });
  mtext(c, 'PASSPORT', 0, 82, 30, '#E9C46A', { seed: sd + 2, lw: 0 });
  mshape(c, q => q.rect(-36, -62, 72, 72), null, { seed: sd + 3, lw: 3, col: '#E9C46A' }); c.restore(); }
// passport_no: the passport slides in to a tablet's login; NO; pulled back
const SM_PN = { push: V0('passport_no') + 0.03, no: smUS2[2] - 0.2, pull: smUS2[2] + 0.3 }, SM_TAB = { x: 1020, y: 230, w: 560, h: 640 };
const smPnX = t => t < SM_PN.pull ? slideTo(t, SM_PN.push, 0.45, -260, 700) : lerp(700, 470, E((t - SM_PN.pull) / 0.4));
function smTablet(c) { const T = SM_TAB; mshape(c, q => rrect(q, T.x, T.y, T.w, T.h, 30), '#2B2B33', { seed: 6270, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => q.rect(T.x + 30, T.y + 40, T.w - 60, T.h - 80), '#FFFFFF', { seed: 6271, dx: 0, dy: 0, lw: 2 });
  mtext(c, 'LOG IN', T.x + T.w / 2, T.y + 140, 56, PB.ink, { seed: 6272 });
  for (let k = 0; k < 2; k++) mshape(c, q => rrect(q, T.x + 80, T.y + 200 + k * 96, T.w - 160, 64, 10), '#F1F3F6', { seed: 6273 + k, dx: 1, dy: 1, lw: 2.4 });
  mshape(c, q => rrect(q, T.x + 140, T.y + 420, T.w - 280, 70, 34), PB.teal, { seed: 6275, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => { q.moveTo(T.x + T.w / 2 - 40, T.y + 455); q.lineTo(T.x + T.w / 2 + 40, T.y + 455); q.moveTo(T.x + T.w / 2 + 22, T.y + 440); q.lineTo(T.x + T.w / 2 + 40, T.y + 455); q.lineTo(T.x + T.w / 2 + 22, T.y + 470); }, null, { seed: 6276, lw: 4, col: '#FFFFFF' }); }
const SM_RED = '#E8483A';
function smPassNoView(c, t) { const tc = twos(t); deskTop(c, WOOD, 6280); smTablet(c);
  const px = smPnX(tc); smPassport(c, px, 560, -0.06, '#7A2E3A', 6281, 1.15);
  if (t >= SM_PN.no) stamp(c, t, SM_PN.no - 0.12, SM_TAB.x + SM_TAB.w / 2, 600, 'NO', { size: 150, col: SM_RED, rot: -0.14, seed: 6282 });
  const hx = px - 130, hy = 560 + 40; smArm(c, hx < -200 ? -200 : hx, hy, [-160, 1080], 6280, PB.teal, '#C68A5E');
  swipeLabel(c, t, smInside[1], 130, 262, 'INSIDE THE US', { size: 40, seed: 6283 }); }
// passport: a fan of plain passports; a "?" over each; a stopwatch; two more slide in
const SM_PP = [[640, 560, -0.22, '#2F4A7A'], [860, 520, -0.06, '#7A2E3A'], [1080, 540, 0.08, '#2E6B4E'], [1300, 570, 0.2, '#2B2B33'], [960, 700, 0.02, '#3E6B8A']];
const SM_PP2 = [[360, 640, -0.3, '#6B3A7A', -1], [1560, 650, 0.28, '#7A5236', 1]], SM_PIN = [smWhich[1], smWhich[1] + 0.45];
const SM_Q = SM_PP.map((_, i) => smCheck[1] + i * 0.13), SM_WATCH = smReal[1] + 0.02;
function smPassView(c, t) { const tc = twos(t), u = E(clamp((tc - V0('passport') - 0.04) / 0.4)); deskTop(c, WOOD, 6290);
  SM_PP2.forEach(([x, y, r, col, d], k) => { if (tc < SM_PIN[k]) return; const xx = slideTo(tc, SM_PIN[k], 0.4, x + d * 900, x); smPassport(c, xx, y, r, col, 6295 + k * 5); });
  SM_PP.forEach(([x, y, r, col], k) => smPassport(c, lerp(960, x, u), lerp(600, y, u), lerp(0, r, u), col, 6300 + k * 5));
  SM_PP.forEach(([x, y], k) => exclaim(c, t, SM_Q[k], x + 70, y - 190, '?', { size: 96, seed: 6330 + k }));
  SM_PP2.forEach(([x, y], k) => exclaim(c, t, SM_PIN[k] + 0.28, x + 60, y - 190, '?', { size: 96, seed: 6336 + k }));
  popIn(c, t, SM_WATCH, 420, 760, cc => { const a = (Math.floor((t - SM_WATCH) * 2) / 2) * Math.PI * 0.5;
    mshape(cc, q => q.rect(-14, -104, 28, 22), PT.steelDk, { seed: 6340, dx: 1, dy: 1, lw: 2.4 });
    mshape(cc, q => q.arc(0, 0, 82, 0, 7), '#FFFFFF', { seed: 6341, dx: 2, dy: 1, lw: 4 });
    mshape(cc, q => { q.moveTo(0, 0); q.lineTo(Math.sin(a) * 60, -Math.cos(a) * 60); }, null, { seed: 6342, lw: 6, col: PB.coral });
    mshape(cc, q => q.arc(0, 0, 8, 0, 7), PB.ink, { seed: 6343, dx: 0, dy: 0, lw: 2 }); }); }

// ---------- the newsroom (Part 5's p5_raid.js = Part 4's p4_hack.js, copied under sm) ----------
function smWallPatch(c, t) { const { x0, x1, top, hz } = ROOM; c.save(); c.beginPath(); c.rect(1300, top + 1, 420, 140); c.clip();
  mshape(c, q => q.rect(x0, top, x1 - x0, hz - top), PT.sea, { seed: 800, dx: 9 });
  c.fillStyle = 'rgba(255,255,255,0.28)'; for (let x = x0; x < x1; x += 72) c.fillRect(x, top, 30, hz - top);
  PROPS.monitorWall(c, 1270, 280, 3, 2, 150, 100, t, { seed: 803 }); c.restore(); }
const SM_RA_O = { extras: false, onAir: false, ticker: 'WORLD  ·  AMERICAS  ·  TECH', tag: 'LATEST' };
// the studio screen: a plain news graphic of the locked cage, a big "?" (no words)
const smNewsPic = t => (c, x, y, w, h) => { c.fillStyle = '#1B2436'; c.fillRect(x, y, w, h);
  const cx = x + 250, g = c.createRadialGradient(cx, y + h / 2, 10, cx, y + h / 2, 150); g.addColorStop(0, 'rgba(191,245,220,0.75)'); g.addColorStop(1, 'rgba(143,209,176,0)');
  c.fillStyle = g; c.fillRect(x, y, w, h); mshape(c, q => q.rect(cx - 36, y + 50, 72, h - 100), '#3E5A73', { seed: 6350, dx: 1, dy: 1, lw: 2, col: '#8FB2C9' });
  c.save(); c.strokeStyle = 'rgba(143,178,201,0.7)'; c.lineWidth = 2; c.beginPath(); for (let d = -120; d < 220; d += 20) { c.moveTo(cx - 90 + d, y + 30); c.lineTo(cx - 90 + d + 140, y + h - 30); } c.rect(cx - 90, y + 30, 180, h - 60); c.stroke(); c.restore();
  mshape(c, q => rrect(q, cx + 50, y + h / 2 - 10, 36, 30, 6), PB.marigold, { seed: 6351, dx: 1, dy: 1, lw: 2 });
  mtext(c, '?', x + w - 230, y + h / 2 + 60, 170, PB.coral, { seed: 6352 }); };
function smRoom(c, t, far, near) { drawPlace(c, 'newsroom', t, { ...SM_RA_O, draw: smNewsPic(t) }, { far: cc => { smWallPatch(cc, t); far && far(cc); }, near: cc => near && near(cc) }); }
// two generic commentators at the news desk (block-local; never likenesses): he talks with his hands, she rolls her eyes
Object.assign(CAST, { smK1: { skin: '#C68A5E', hair: '#2B1E1A', top: '#5E7A9A', tie: '#F26B5B', legs: '#3C4A6B' }, smK2: { skin: '#F2CDB0', hair: '#8A3B22', top: '#9B8BC4', legs: '#3E3A52' } });
Object.assign(CASTDEF, { smK1: { outfit: 'suit', hair: 'short', glasses: true }, smK2: { outfit: 'sweater', hair: 'long', build: 'petite' } });
Object.assign(SEED, { smK1: 6361, smK2: 6362 });
EXPR.smRoll = { brows: [[0.24, -0.06], [0.24, 0.06]], eyes: 'up', mouth: 'flat' };       // an eye-roll: eyes up, flat mouth
const SM_K1 = [800, 880, 400], SM_K2 = [1110, 880, 400];
const SM_CR = { gest: V0('critics') + 0.06, look: smCritics[1] + 0.02, roll: smPowerful[1], shrug: smTalk[1] + 0.02 };
const SM_K2R = [['hmph', SM_CR.roll, { expr: 'smRoll', vox: false, D: 1.1 }]];
const smK1o = t => { const tc = twos(t); return { x: SM_K1[0], y: SM_K1[1], H: SM_K1[2], f: 1, look: 0.6, ...act([[0, 'thinking', 'hang'], [SM_CR.gest, 'smirk', 'present'], [SM_CR.shrug, 'smirk', 'shrug']], tc) }; };
const smK2o = t => { const tc = twos(t); return { x: SM_K2[0], y: SM_K2[1], H: SM_K2[2], f: -1, build: 'petite', look: tc < SM_CR.look ? -0.3 : 0.65, syR: tc >= SM_CR.look && tc < SM_CR.look + 0.1 ? 0.96 : 1,
  ...act([[0, 'deadpan', 'crossed']], tc) }; };
function smCriticsView(c, t) { smRoom(c, t, cc => { if (castOn('smK1')) castFig(cc, 'smK1', smK1o(t), SEED.smK1, twos(t)); whoR(cc, 'smK2', smK2o(t), t, SM_K2R); }); }
// hype_card: top-down on the news desk (p5_raid.js raDesk, copied): his hand pushes the card in from the top
function smDesk(c, sd) { deskTop(c, '#E4ECEE', sd); mshape(c, q => q.arc(1560, 320, 46, 0, 7), '#FFFFFF', { seed: 5031, dx: 2, dy: 1 }); mshape(c, q => q.arc(1560, 320, 30, 0, 7), '#6B4A2E', { seed: 5032, dx: 0, dy: 0, lw: 2.4 }); }
const SM_CD = { x: 440, y: 350, w: 1040, h: 500 }, SM_HC = { push: V0('hype_card') + 0.02, word: smHype[1] + 0.03, let: V0('hype_card') + 0.5, under: smWith[2] + 0.05 };
function smHypeView(c, t) { const tc = twos(t), { x, y, w, h } = SM_CD; smDesk(c, 6370);
  const cy = slideTo(tc, SM_HC.push, 0.4, -560, y); c.save(); c.translate(0, cy - y);
  mshape(c, q => q.rect(x, y, w, h), PT.cream, { seed: 6371, dx: 4, dy: 3, lw: 4 });
  mshape(c, q => q.rect(x, y, w, 96), PB.lavender, { seed: 6372, dx: 2, dy: 1, lw: 3 });
  mtext(c, 'CRITICS:', x + 50, y + 70, 62, PB.ink, { align: 'left', seed: 6373 });
  const HW = textW(c, '"HYPE"', 230); writeOn(c, t, SM_HC.word, '"HYPE"', 960 - HW / 2, y + 340, 230, PB.coral, { rate: 22, align: 'left', seed: 6374 });
  if (t >= SM_HC.under) underlineOn(c, t, SM_HC.under, 960 - HW / 2 + 10, 960 + HW / 2 - 10, y + 384, { col: PB.ink, lw: 8, seed: 6375 });
  c.restore();
  const gx = x + w / 2, hp = tc < SM_HC.push + 0.42 ? [gx, cy + 10] : smLerp([gx, y + 10], [1320, -80], E((tc - SM_HC.let) / 0.4));
  if (hp[1] > -60) smArm(c, hp[0], hp[1], [1130, 40], 6370, CAST.smK1.top, CAST.smK1.skin); }

// ---------- world_on: a plain world map (sketchy coasts, no borders, no names) ----------
const smMP = (lon, lat) => [960 + lon * 4.6, 548 - lat * 4.6];
const SM_LAND = [
  [[-165, 65], [-140, 70], [-95, 72], [-75, 62], [-60, 50], [-80, 25], [-97, 18], [-105, 22], [-118, 33], [-125, 48], [-150, 58]],   // North America
  [[-80, 10], [-60, 8], [-35, -7], [-40, -23], [-58, -38], [-70, -52], [-75, -40], [-71, -18], [-81, -5]],                       // South America
  [[-10, 37], [-8, 44], [-4, 48], [5, 52], [10, 58], [5, 62], [15, 70], [30, 70], [40, 65], [40, 45], [28, 40], [15, 38], [0, 38]],   // Europe
  [[-17, 21], [-10, 35], [10, 37], [32, 31], [43, 12], [51, 12], [40, -15], [32, -29], [20, -35], [13, -18], [10, 0], [-8, 5], [-15, 10]],   // Africa
  [[42, 45], [42, 64], [60, 70], [100, 77], [140, 72], [170, 66], [160, 58], [140, 50], [130, 35], [122, 25], [108, 12], [100, 2], [95, 15], [80, 8], [72, 20], [58, 25], [50, 30], [45, 38]],   // Asia
  [[114, -22], [130, -12], [142, -11], [153, -27], [146, -39], [135, -34], [115, -34]] ];                                          // Australia
const SM_GRN = [[-55, 82], [-25, 80], [-35, 62], [-50, 62]];                                                                       // Greenland (lights with North America)
const SM_REG = SM_LAND.map((_, i) => smAvail[1] + 0.02 + i * 0.15), SM_PULSE = smAgain[2] + 0.04, SM_LIFT = smLifted[1] + 0.02;
function smLandPath(q, P, sd) { const R = rng(sd); P.forEach(([lo, la], k) => { const [x, y] = smMP(lo, la); q[k ? 'lineTo' : 'moveTo'](x + (R() - 0.5) * 6, y + (R() - 0.5) * 6); }); q.closePath(); }
function smWorldView(c, t) { paperB(c, 6); spiral(c); const { x0, x1, top, fl } = ROOM;
  mshape(c, q => q.rect(x0, top, x1 - x0, fl - top), '#D7E9F0', { seed: 6380, dx: 9 });
  hair(c, q => { for (let la = -40; la <= 60; la += 20) { const y = smMP(0, la)[1]; q.moveTo(x0 + 20, y); q.lineTo(x1 - 20, y); } }, 6381, { ink: '#B4CCD8', lw: 2 });
  const pulse = t >= SM_PULSE ? Math.exp(-3 * (t - SM_PULSE)) * Math.sin(Math.min(1, (t - SM_PULSE) / 0.3) * Math.PI) : 0;
  [...SM_LAND, SM_GRN].forEach((P, i) => { const ri = i < SM_LAND.length ? i : 0, k = E(clamp((t - SM_REG[ri]) / 0.25));
    if (k > 0) { c.save(); c.globalAlpha = 0.35 * k + 0.25 * pulse; c.fillStyle = '#BFF5DC'; c.shadowColor = '#8FD1B0'; c.shadowBlur = 40; c.beginPath(); smLandPath(c, P, 6390 + i); c.fill(); c.restore(); }
    mshape(c, q => smLandPath(q, P, 6390 + i), hexMix('#C9C3B8', '#8FD1B0', k), { seed: 6390 + i, dx: 3, dy: 2, lw: 3 }); });
  // the EXPORT CONTROLS stamp from stamp_export still on the map; on "lifted" it peels up and away
  const lp = E(clamp((t - SM_LIFT) / 0.45)); if (lp < 1) { c.save(); c.globalAlpha = 1 - lp * lp; c.translate(960, 470 - 760 * lp); c.rotate(0.35 * lp); c.scale(1 + 0.3 * lp, 1 + 0.3 * lp);
    stamp(c, t, -100, 0, 0, 'EXPORT CONTROLS', { size: 74, col: PB.coral, rot: -0.1, seed: 6256 }); c.restore(); }
  swipeLabel(c, t, V0('world_on') + 0.05, 140, 868, 'FABLE 5 · JULY 1', { size: 44, seed: 6396 });
  cue(c, t, smWorld[1], 'WORLDWIDE', 960, 872, { size: 60, seed: 6397 }); }

// ---------- mythos_us: Part 5's cage (p5_mythos.js, copied under sm); the door opens a crack ----------
const SM_HALL = { extras: false, racks: 1, door: 0 };
const smHall = (c, t, far, near) => drawPlace(c, 'serverhall', t, placeO({ ...SM_HALL }), { far: cc => panelClip(cc, () => far && far(cc)), near: cc => panelClip(cc, () => near && near(cc)) });
const SM_CG = { x0: 1040, x1: 1380, top: 430, bot: 905, mx: 1210 }, SM_ST = [1210, 690], SM_LBL = { x: 1225, y: 492, w: 142, h: 62 }, SM_LS = 1.25;
const SM_MY = { step: V0('mythos_us') + 0.04, reach: V0('mythos_us') + 0.3, grip: smReturns[1] - 0.1, click: smReturns[1] + 0.12, lift: smReturns[1] + 0.42,
  pull: smReturns[1] + 0.75, open: smReturns[1] + 1.15, let: smReturns[1] + 1.35, tag: smUS3[1] + 0.02, back: smUS3[2] + 0.3, nod: smApproves[2] + 0.05 };
const SM_ANG = 0.62;                                                                   // the door, open a crack
const smDoorA = t => SM_ANG * E(clamp((t - SM_MY.pull) / (SM_MY.open - SM_MY.pull)));
const smDoorEdge = a => SM_CG.x1 - (SM_CG.x1 - SM_CG.mx) * Math.cos(a);
function smRack(c, t) { const C = SM_CG, rx = C.mx - 70, ry = C.top + 40, rh = C.bot - C.top - 50, p = 0.45 + 0.25 * Math.sin(t * 5.2) + 0.3 * clamp((smDoorA(t)) / SM_ANG);
  PROPS.serverRack(c, rx, ry, 140, rh, t, { seed: 5410 });
  c.save(); c.globalAlpha = 0.55 * p; const g = c.createRadialGradient(C.mx, ry + rh * 0.45, 10, C.mx, ry + rh * 0.45, 230);
  g.addColorStop(0, '#BFF5DC'); g.addColorStop(0.5, 'rgba(143,209,176,0.55)'); g.addColorStop(1, 'rgba(143,209,176,0)'); c.fillStyle = g; c.fillRect(C.x0 + 4, C.top + 4, C.x1 - C.x0 - 8, C.bot - C.top - 8); c.restore();
  c.save(); c.fillStyle = '#BFF5DC'; c.globalAlpha = 0.6 + 0.4 * p; for (let i = 0; i < 8; i++) { const uy = ry + 18 + i * 44 + 17; for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(rx + 140 - 30 - j * 18, uy, 4 + 2 * p, 0, 7); c.fill(); } } c.restore(); }
function smMeshHalf(c, xa, xb) { const C = SM_CG, h = C.bot - C.top; c.save(); c.beginPath(); c.rect(xa, C.top, xb - xa, h); c.clip(); c.strokeStyle = 'rgba(43,43,43,0.45)'; c.lineWidth = 1.8; c.beginPath();
  for (let d = -h; d < C.x1 - C.x0; d += 26) { c.moveTo(C.x0 + d, C.top); c.lineTo(C.x0 + d + h, C.bot); c.moveTo(C.x0 + d + h, C.top); c.lineTo(C.x0 + d, C.bot); } c.stroke(); c.restore(); }
function smMesh(c, t) { const C = SM_CG, h = C.bot - C.top, a = smDoorA(t);
  smMeshHalf(c, C.x0, C.mx); mshape(c, p => p.rect(C.x0, C.top, C.mx - C.x0, h), null, { seed: 5411, lw: 5 });
  if (a > 0.01) { const ex = smDoorEdge(a), sp = clamp(a / SM_ANG); c.save(); c.globalAlpha = 0.5 * sp; c.fillStyle = '#BFF5DC'; c.fillRect(C.mx + 3, C.top + 6, ex - C.mx - 3, h - 12);   // the light through the crack
    const g = c.createLinearGradient(C.mx, C.bot, C.mx - 160, C.bot + 40); g.addColorStop(0, 'rgba(191,245,220,0.55)'); g.addColorStop(1, 'rgba(191,245,220,0)'); c.fillStyle = g;
    c.beginPath(); c.moveTo(C.mx, C.bot - 4); c.lineTo(ex, C.bot - 4); c.lineTo(ex + 40, C.bot + 22); c.lineTo(C.mx - 160, C.bot + 22); c.closePath(); c.fill(); c.restore(); }
  c.save(); c.translate(C.x1, 0); c.scale(Math.cos(a), 1); c.translate(-C.x1, 0);    // the door (right half), hinged at the right, swinging toward us
  smMeshHalf(c, C.mx, C.x1); mshape(c, p => p.rect(C.mx, C.top, C.x1 - C.mx, h), null, { seed: 5416, lw: 5 });
  for (const hy of [C.top + 70, C.bot - 70]) mshape(c, p => p.rect(C.x1 - 8, hy - 16, 14, 32), PT.steelDk, { seed: 5412 + hy, dx: 1, dy: 1, lw: 2 });
  mshape(c, p => rrect(p, C.mx - 4, SM_ST[1] - 16, 46, 28, 6), PT.steel, { seed: 5414, dx: 1, dy: 1, lw: 2.4 });   // the hasp's strap, on the door's edge
  smLabel(c); c.restore();
  mshape(c, p => { p.moveTo(SM_ST[0] - 7, SM_ST[1] + 10); p.lineTo(SM_ST[0] - 7, SM_ST[1] - 4); p.arc(SM_ST[0], SM_ST[1] - 4, 7, Math.PI, 0); p.lineTo(SM_ST[0] + 7, SM_ST[1] + 10); }, null, { seed: 5415, lw: 4 }); }
function smLabel(c) { const L = SM_LBL; c.save(); c.translate(L.x + L.w / 2, L.y + L.h / 2); c.rotate(-0.03);
  mshape(c, q => q.rect(-L.w / 2, -L.h / 2, L.w, L.h), '#FFFFFF', { seed: 5425, dx: 3, dy: 2 });
  if (R_().words) mtext(c, 'MYTHOS', 0, 13, 36, PB.ink, { seed: 5426 });
  for (const tx of [-L.w / 2 + 6, L.w / 2 - 6]) mshape(c, q => q.rect(tx - 14, -L.h / 2 - 9, 28, 16), 'rgba(247,179,43,0.7)', { seed: 5427 + tx, dx: 1, dy: 1, lw: 1.4 }); c.restore(); }
// the padlock (p5_mythos.js myLock, copied): body centre (x, y), size s, shut 0 (shackle up) .. 1; rot swings it about (px, py)
function smLock(c, x, y, s, shut, rot = 0, px, py) { const up = (1 - shut) * 26 * s; c.save(); if (rot) { c.translate(px, py); c.rotate(rot); c.translate(-px, -py); }
  mshape(c, q => { q.moveTo(x - 22 * s, y - 10 * s); q.lineTo(x - 22 * s, y - 34 * s - up); q.arc(x, y - 34 * s - up, 22 * s, Math.PI, 0); q.lineTo(x + 22 * s, y - 10 * s - up * 0.4); }, null, { seed: 5420, lw: 9 * s });
  mshape(c, q => rrect(q, x - 36 * s, y - 14 * s, 72 * s, 58 * s, 8 * s), PB.marigold, { seed: 5421, dx: 3, dy: 2 });
  mshape(c, q => { q.arc(x, y + 8 * s, 7 * s, 0, 7); q.moveTo(x, y + 12 * s); q.lineTo(x, y + 28 * s); }, null, { seed: 5422, lw: 4 * s }); c.restore(); }
const smLockTop = (shut, s = SM_LS) => 56 * s + (1 - shut) * 26 * s;
const smShut = t => t < SM_MY.click ? 1 : 1 - E((t - SM_MY.click) / 0.08);
const SM_HOOK = [SM_ST[0], SM_ST[1] + smLockTop(1) + 6];                               // the lock body as Part 5 left it: hooked through the staple, shut
// wk1 (Part 3's look): steps up to the door, his right hand on the lock, unlocks it, lifts it off, pulls the door's strap, lets go, steps back
const SM_W1 = { y: 912, H: 440 }, SM_W1X = [1060, 1100, 1050];
const smW1X = t => t < SM_MY.back ? lerp(SM_W1X[0], SM_W1X[1], E(clamp((t - SM_MY.step) / 0.3))) : lerp(SM_W1X[1], SM_W1X[2], E(clamp((t - SM_MY.back) / 0.35)));
function smW1Hand(t) { const lockPt = [SM_HOOK[0] - 6, SM_HOOK[1] - 24], low = [1150, 770], edge = a => [smDoorEdge(a) + 14, SM_ST[1] + 6];
  if (t < SM_MY.grip) return { pt: lockPt, pb: E(clamp((t - SM_MY.reach) / (SM_MY.grip - SM_MY.reach))) };
  if (t < SM_MY.lift) return { pt: lockPt, pb: 1, held: false };
  if (t < SM_MY.lift + 0.3) return { pt: smLerp(lockPt, low, E((t - SM_MY.lift) / 0.3)), pb: 1, held: true };
  if (t < SM_MY.pull) return { pt: smLerp(low, edge(0), E((t - SM_MY.lift - 0.3) / (SM_MY.pull - SM_MY.lift - 0.3))), pb: 1, held: true };
  if (t < SM_MY.let) return { pt: edge(smDoorA(t)), pb: 1, held: true };
  return { pt: edge(SM_ANG), pb: 1 - E((t - SM_MY.let) / 0.3), held: true }; }
function smW1(t) { const tc = twos(t), x = smW1X(tc), moving = (tc > SM_MY.step && tc < SM_MY.step + 0.3) || (tc > SM_MY.back && tc < SM_MY.back + 0.35);
  const ph = (x - SM_W1X[0]) / (SM_W1.H * 0.45) * Math.PI, o = { x, y: SM_W1.y, H: SM_W1.H, f: 1, look: 0.6, walk: moving ? ph : null, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * SM_W1.H : 0 };
  const hd = smW1Hand(tc); reachPose('smW1R', o, 'r', hd.pt, 'fist', 'hang');
  const k = act([[0, 'deadpan', 'hang'], [SM_MY.click + 0.05, 'smirk', 'hang'], [SM_MY.back + 0.4, 'smirk', 'hang']], tc);
  return { ...o, expr: k.expr, pose: 'hang', pose2: 'smW1R', pb: hd.pb, look: tc > SM_MY.back + 0.4 ? -0.2 : 0.6 }; }
const SM_W1R = [['nod', SM_MY.nod, { vox: false }]];
function smLockNow(c, t, inHand) { const tc = twos(t), hd = smW1Hand(tc);
  if (!hd.held) { if (inHand) return; const sh = smShut(tc), [bx, by] = [SM_ST[0], SM_ST[1] + smLockTop(sh) + 6]; smLock(c, bx, by, SM_LS, sh); return; }
  if (!inHand) return; const o = perform({ look: 0.5, ...smW1(t) }, SM_W1R, tc), [hx, hy] = handOf('wk1', o, 'r');
  const sw = tc > SM_MY.lift ? 0.14 * Math.exp(-3 * (tc - SM_MY.lift)) * Math.sin((tc - SM_MY.lift) * 9) + (tc > SM_MY.let ? 0.1 * Math.exp(-3 * (tc - SM_MY.let)) * Math.sin((tc - SM_MY.let) * 8) : 0) : 0;
  smLock(c, hx, hy + smLockTop(0), SM_LS, 0, sw, hx, hy); }
const smCageScene = (c, t) => smHall(c, t, cc => { smRack(cc, t); smMesh(cc, t); smLockNow(cc, t, false); },
  cc => { smLockNow(cc, t, true); whoR(cc, 'wk1', smW1(t), t, SM_W1R); });

// ---------- the views ----------
const F_CAL = [2.75, 431, 610];
Object.assign(VIEWS, {
  calendar_9jun: { mv: MOVE.hand(F_CAL, { hand: 1.0 }), draw: (c, t) => smOffice(c, t, 'calendar_9jun'), ppl: smTeamPpl },
  fable_launch: { mv: { a: [1.45, 800, 470], b: [1.48, 818, 468] }, draw: (c, t) => smOffice(c, t, 'fable_launch'), ppl: smTeamPpl },
  calendar_12: { mv: MOVE.hand(F_CAL, { hand: 1.0 }), draw: (c, t) => smOffice(c, t, 'calendar_12'), ppl: smTeamPpl },
  stamp_export: { mv: { a: [1.05, 960, 560], b: [1.08, 966, 556], hits: [[SM_SLAM, 9]] }, draw: smStampView, ppl: () => [] },
  passport_no: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.1 }), draw: smPassNoView, ppl: () => [] },
  passport: { mv: { a: [1.4, 960, 520], b: [1.45, 940, 524] }, draw: smPassView, ppl: () => [] },
  screens_dark: { mv: { a: [1.0, 960, 540], b: [1.02, 956, 540], hits: [[SM_DARK, 8]] }, draw: (c, t) => {
    smOffice(c, t, 'screens_dark');
    circleOn(c, t, smMythos2[1] + 0.03, 670, 300, 120, 60, { lw: 6, seed: 6400, until: SM_DARK });
    circleOn(c, t, smFable2[1] + 0.03, 892, 300, 112, 60, { lw: 6, seed: 6401, until: SM_DARK }); }, ppl: smTeamPpl },
  critics: { mv: { a: [2.1, 955, 560], b: [2.14, 970, 560] }, draw: smCriticsView, ppl: () => [P2(...SM_K1, 'smK1'), P2(...SM_K2, 'smK2')] },
  hype_card: { mv: { a: [1.06, 960, 590], b: [1.1, 972, 596] }, draw: smHypeView, ppl: () => [] },
  screens_on: { mv: { a: [1.0, 960, 540], b: [1.03, 944, 544] }, draw: (c, t) => smOffice(c, t, 'screens_on'), ppl: smTeamPpl, host: true },
  world_on: { mv: { a: [1.0, 960, 540], b: [1.05, 985, 530] }, draw: smWorldView, ppl: () => [] },
  mythos_us: { mv: MOVE.hand([2.0, 1180, 640], { hand: 1.1 }), draw: (c, t) => { smCageScene(c, t);
    swipeLabel(c, t, SM_MY.tag, 760, 840, 'US ORGANISATIONS ONLY', { size: 20, seed: 6410 }); }, ppl: t => [P2(smW1X(twos(t)), SM_W1.y, SM_W1.H, 'wk1')] } });

// ---------- the host: B pop-up RIGHT over the dark office, deadpan, arms crossed, on "Nineteen days later" ----------
Object.assign(HOSTS, {
  screens_on: { kind: 'B', x: 1690, H: 1120, f: -1, tIn: 0.02, tOut: smBack[2] + 0.2 - V0('screens_on'), aim: [SM_CAL.x + 68, SM_CAL.y + 60],
    keys: [[0, 'deadpan', 'crossed']], lookAt: () => 0.6,
    keep: [[...SM_CALBOX, 'the calendar'], [...SM_SCREEN, 'the wall screen']] } });
Object.assign(ALIVE_QUIET, {});
Object.assign(LAYOUT_OK, {});

// ---------- sounds: every visible action, nothing without one ----------
// Beds: the office hum (Part 5's office level, p6.js P4_BED) ONE bed from the slide in through screens_on (the inserts and the newsroom, also an
// office hum, ride under it: it never restarts at a cut); the server hall's hum (Part 5's: office-ambience low-passed at 600 Hz, -32) under mythos_us.
BEDS.push(['office-ambience', V0('slide:calendar_9jun'), V1('screens_on')]);
BEDS.push(['office-ambience', V0('mythos_us'), V1('mythos_us'), bedGain('office-ambience', -32), { lp: 600 }]);
// BIG BEAT: every screen in the office dark at once at SM_DARK (~0.45 s after "everyone.", in the pause): light-switch (the click) +
// drum-impact-subtle (dry body) + impact-blow (weight) + tape-switch (the power-down), the camera jolt.
const smLv = (f, at) => at - (SFX_LUFS[f] ?? -20);   // a sound levelled by its measured loudness (p5_rsp.js rpLv)
const smGB = -8;                                                                        // the gag ~8 dB under the story's sounds
EVENT_BLOCKS.push((add, ev, S) => {
  const calFlicks = F => { const n = F.to - F.from; for (let k = 0; k < n; k += n > 6 ? 2 : 1) add(F.t0 + k / n * F.dur, 'paper-flick', -20 - (k % 3)); };
  // calendar_9jun: c1 reaches, flips; the pages flutter; c1's hand back
  add(SM_CF[0].t0 - 0.3, 'sweep-small', -32); calFlicks(SM_CF[0]); add(SM_CF[0].t0 + SM_CF[0].dur, S.badge, -24); add(SM_CF[0].t0 + 0.5, 'sweep-small', -32);
  // fable_launch: the screen flips (+ sparkle), the team cheers (one wordless cheer in the gap after "public:"), the shield, the nods
  add(SM_FLIP - 0.1, 'quick-swoosh-accent', -24); add(SM_FLIP, 'pop-hard', -14); add(SM_FLIP + 0.04, 'sparkle-whoosh', -22);
  ev.push(...reactEvents(['c1', 'c2', 'c3', 'c4', 'c5'].flatMap(k => SM_R[k].filter(r => (r[0] === 'cheer' || r[0] === 'laugh') && r[1] < SM_DARK))));
  add(smPublic[2] + 0.06, 'vox-ooh', voxGain('vox-ooh'));
  add(SM_FLIP + 0.5, 'sweep-small', -28);   // c4's nod
  add(SM_SHIELD, S.pop, -16); add(SM_SHIELD + 0.12, 'correct-ding', -24);
  add(smSafe[2] + 0.08, 'sweep-small', -30); add(smSafe[2] + 0.2, 'sweep-small', -32);
  // the team's typing where it shows (c2 beside the calendar in the closes; c3 + c5 once the cheers are over)
  ev.push(...busyEvents('type', V0('calendar_9jun'), V1('calendar_9jun'), 12, { gain: -32 }), ...busyEvents('type', V0('calendar_12'), V1('calendar_12'), 12, { gain: -32 }));
  ev.push(...busyEvents('type', SM_FLIP + 1.9, V1('fable_launch'), 13, { gain: -32 }), ...busyEvents('type', SM_FLIP + 1.9, V1('fable_launch'), 15, { gain: -32 }));
  // the gag: the plane is thrown (whoosh), bonks the clock (tap + flick), drops behind the desks
  add(SM_PL.t0, 'whoosh-air', -26 + smGB); add(SM_PL.t0 + SM_PL.dur, 'metal-tap-pin', smLv('metal-tap-pin', -30 + smGB)); add(SM_PL.t0 + SM_PL.dur + 0.02, 'paper-flick', -24 + smGB);
  add(SM_PL.t0 + SM_PL.dur + 0.4, 'paper-flick', -30 + smGB);
  // calendar_12: c1 flips 9 -> 12; eyebrows up on "US government"; c1 looks over
  add(SM_CF[1].t0 - 0.3, 'sweep-small', -32); calFlicks(SM_CF[1]); add(SM_CF[1].t0 + SM_CF[1].dur, S.badge, -24); add(smUS1[1] + 0.02, 'sweep-small', -28);
  // stamp_export: the tag, the hand in, the slam, the hand away, the two circles, the globe, the cross
  add(V0('stamp_export') + 0.06, S.badge, -14); add(SM_STK.enter, 'whoosh-air', -26);
  add(SM_SLAM - 0.06, 'quick-swoosh-accent', -22); add(SM_SLAM, S.stamp, -6); add(SM_SLAM + 0.005, 'wood-hard-hit', -14); add(SM_SLAM + 0.2, 'paper-flick', -28); add(SM_STK.exit, 'sweep-small', -30);
  add(smNewest[1], S.write, -18); add(smModels[1] + 0.02, S.write, -18); add(SM_X.pop, S.pop, -16); add(SM_X.cross, S.write, -14);
  // passport_no: the passport slides in, the tag, NO, the passport pulled back
  add(SM_PN.push, S.slide, -14); add(smInside[1], S.badge, -14); add(SM_PN.no, S.stamp, -8); add(SM_PN.no + 0.005, 'drum-impact-subtle', -18); add(SM_PN.pull, S.slide, -20);
  // passport: the fan spreads, a "?" over each, the stopwatch + its ticks, two more slide in (+ their "?")
  add(V0('passport') + 0.04, 'papers-moving', -20); SM_Q.forEach((q, i) => add(q, S.badge, -18 - i));
  add(SM_WATCH, S.pop, -16); for (let k = SM_WATCH + 0.5; k < V1('passport') - 0.1; k += 0.5) add(k, 'wall-clock-tick', -24);
  SM_PIN.forEach(p => { add(p, S.slide, -18); add(p + 0.28, S.badge, -20); });
  // screens_dark: typing, the two circles, the flickers (the team looks up), THE BLACKOUT, the cringe (+ a groan if the pause allows it)
  ev.push(...[0, 1, 2, 3, 4].flatMap(i => busyEvents('type', V0('screens_dark'), SM_FLK[0], 11 + i, { gain: -30 })));
  add(smMythos2[1] + 0.03, S.write, -18); add(smFable2[1] + 0.03, S.write, -18);
  SM_FLK.forEach((f, k) => { add(f, 'light-switch', -24 - k); add(f + 0.08, 'light-switch', -28); }); add(SM_FLK[0] + 0.08, 'sweep-small', -28);
  add(SM_DARK, 'light-switch', -8); add(SM_DARK, 'drum-impact-subtle', -6); add(SM_DARK + 0.01, 'impact-blow', -12); add(SM_DARK + 0.02, 'tape-switch', -16);
  if (V1('screens_dark') - SM_DARK > 0.3) add(SM_DARK + 0.15, 'sweep-small', -26);
  if (V1('screens_dark') - SM_DARK > 0.9) add(SM_DARK + 0.4, 'vox-ugh', voxGain('vox-ugh'));
  // critics: his gesture, her look, the eye-roll, his shrug
  add(SM_CR.gest, 'sweep-small', -28); add(SM_CR.look, 'sweep-small', -30); add(SM_CR.roll, 'sweep-small', -26); add(SM_CR.shrug, 'sweep-small', -28);
  // hype_card: the card slides in, HYPE writes, the hand away, the underline
  add(SM_HC.push, S.slide, -14); add(SM_HC.word, S.write, -14); add(SM_HC.let, 'sweep-small', -32); add(SM_HC.under, S.write, -16);
  // screens_on: the host pops up, the 19 pages flutter, the screens come back one by one (+ each looks up), relief on "back."
  add(V0('screens_on') + 0.04, 'sweep-small', -24); calFlicks(SM_CF[2]); add(SM_CF[2].t0 + SM_CF[2].dur, S.badge, -22);
  add(SM_ON.wall, 'light-switch', -16); add(SM_ON.wall + 0.03, 'sparkle-whoosh', -24); SM_ON.lap.forEach((l, i) => add(l, 'light-switch', -24 - (i % 2) * 2)); add(SM_ON.m1, 'light-switch', -24);
  ev.push(...reactEvents(SM_R.c2.filter(r => r[1] > smBack[0] - 0.5)), ...reactEvents(SM_R.c5.filter(r => r[1] > smBack[0] - 0.5))); add(smBack[1] + 0.1, 'sweep-small', -30);
  add(smBack[2] + 0.08, 'vox-ahh', voxGain('vox-ahh')); ev.push(...busyEvents('type', SM_ON.lap[2] + 0.6, V1('screens_on'), 13, { gain: -32 })); add(V0('screens_on') + HOSTS.screens_on.tOut, 'sweep-small', -28);
  // world_on: the tag, the stamp lifts off, the regions light one by one, WORLDWIDE, the pulse
  add(V0('world_on') + 0.05, S.badge, -14); add(SM_LIFT, 'paper-flick', -18); add(SM_LIFT + 0.05, 'whoosh-air', -22);
  SM_REG.forEach((r, i) => add(r, 'pop-bubble', -20 - (i % 2) * 2)); add(SM_REG[0], 'sparkle-whoosh', -26); ev.push(...cueEvents([{ t: smWorld[1], kind: 'slap' }]));
  add(SM_PULSE, 'sparkle-arcade', smLv('sparkle-arcade', -32));
  // mythos_us: his step up, the reach, the grip, THE UNLOCK, the lock lifted off, the door's creak + the light, the tag, his step back, the nod
  ev.push(...stepEvents(SM_MY.step, SM_MY.step + 0.3, 40, { gain: -24, stride: 40 })); add(SM_MY.reach, 'sweep-small', -32); add(SM_MY.grip, 'metal-tap-pin', -24);
  add(SM_MY.click, 'keys-lock-door', -12); add(SM_MY.click + 0.02, 'gear-metal-lock', -18); add(SM_MY.lift, 'keys-moving', -22);
  add(SM_MY.pull, 'creak-door-wind', -16); add(SM_MY.pull + 0.3, 'sparkle-whoosh', -26); add(SM_MY.let, 'metal-tap-pin', -30);
  add(SM_MY.tag, S.badge, -14); ev.push(...stepEvents(SM_MY.back, SM_MY.back + 0.35, 50, { gain: -26, stride: 50 })); add(SM_MY.back + 0.05, 'keys-moving', -30);
  add(SM_MY.nod, 'sweep-small', -30); });
