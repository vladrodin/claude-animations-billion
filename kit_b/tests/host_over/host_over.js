// Billion Counter kit B TEST 2 (26 Nov 2026): layout OPTIONS for a host presenting from outside the scene. Owner, after the
// first test (tests/host_outside): "have the scene fullscreen and literally have the presenter over it because we still want to
// see the scene fully ... different layout options because I also liked the table presenter".
// Five options, ~5 s each, a page slide between them:
//   A  CORNER      scene full screen, host big in the bottom-left corner over it (weather-map style), points into it
//   B  POP-UP      scene full screen, host pops up from the bottom edge (head and shoulders), points, sinks back out
//   C  SIDE TAP    scene full screen, host on the right over it, reaches in and taps a person, who reacts
//   D  TABLE       the scene as a wide table edge to edge across the bottom of the frame, host behind it leaning on its top edge
//   E  WALK-ON     scene full screen and clear; host walks in from the right, explains, walks out (the scene is whole before and after)
// The host over a full-screen scene casts a soft paper shadow onto it so he reads as a cut-out in front of it.
// Test page only: no voice (the mouth moves on stand-in lines). Kit files are not edited; helpers are proposals (copied from
// tests/host_outside where shared).
const VO = {};
const LEN = 5.2, SL = 0.24, OPTS = ['A', 'B', 'C', 'D', 'E'];
const T0 = i => i * (LEN + SL);                                       // start of option i
const SHOTS = []; OPTS.forEach((k, i) => { if (i) SHOTS.push(['slide' + i, T0(i) - SL, T0(i)]); SHOTS.push([k, T0(i), T0(i) + LEN]); });
const END = T0(OPTS.length - 1) + LEN;
const atT = (a, L) => L.map(k => k.length === 2 && typeof k[1] === 'number' ? [k[0] + a, k[1] + a] : [k[0] + a, ...k.slice(1)]);

// ---------- big-host helpers (as in tests/host_outside) ----------
// calm boil (kit session, 26 Nov): a figure drawn bigger than scene size boils no more than a scene person (H 440)
function drawBig(c, F, Hh) { const a0 = BOIL_AMP; BOIL_AMP = a0 * Math.min(1, 440 / Hh); drawFig(c, F, PB, 5); BOIL_AMP = a0; }
function talkAt(t, wins) { for (const [a, b] of wins) if (t >= a && t < b) { const tt = twos(t); return 0.2 + 0.55 * Math.abs(Math.sin(tt * 13.1) * Math.sin(tt * 4.7 + 1.3)); } return 0; }
function talkWt(t, wins) { let w = 0; for (const [a, b] of wins) w = Math.max(w, Math.min(clamp((t - a + 0.1) / 0.25), clamp((b + 0.15 - t) / 0.25))); return ease(w); }
const shoulderOf = (o, side) => [o.x + (o.f || 1) * (side === 'r' ? 1 : -1) * 0.112 * o.H, o.y - 0.596 * o.H + (o.hop || 0)];
function aimAt(o, side, tx, ty, reach = 0.27) { const f = o.f || 1, [sx, sy] = shoulderOf(o, side), dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1, L = Math.min(reach * o.H, d);
  return [f * dx / d * L / o.H, dy / d * L / o.H]; }
function hostF(o, t, wins, opt = {}) { const F = hostFig({ ...o, talk: talkAt(t, wins) }, twos(t), 1, talkWt(t, wins));
  if (opt.armsOnly) { F.parts = F.parts.slice(F.armStart).filter(p => !opt.side || p.g === 'arm' + opt.side || p.g === 'hand' + opt.side); F.armStart = 0; F.feats = []; }
  return F; }
// PROPOSAL: the host as a paper cut-out over the scene: painted on his own layer, dropped onto the scene with a soft shadow
function hostOver(c, o, t, wins) { const L = layer(), q = L.getContext('2d'); drawBig(q, hostF(o, t, wins), o.H);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(40,28,18,0.38)'; c.shadowBlur = 34; c.shadowOffsetX = 16; c.shadowOffsetY = 12; c.drawImage(L, 0, 0); c.restore(); }
// a page point of the scene -> the screen, for the scene's camera at t (no tilt/roll used here)
function toScreen(mv, s, t, px, py) { const k = shotCam(mv, s, t); return [W / 2 + k.ox + (px - k.fx) * k.z, H / 2 + k.oy + (py - k.fy) * k.z]; }
// poses that aim at a moving screen point are rebuilt every frame
const aimPose = (name, o, side, pt, shape = 'point', reach) => { POSE[name] = { l: POSE.hang.l, r: POSE.hang.r }; POSE[name][side] = [...aimAt(o, side, pt[0], pt[1], reach), shape]; };
POSE.ledge = { l: [-0.22, 0.0, 'open'], r: [0.22, 0.0, 'open'] };
POSE.bigshow = { l: [-0.1, -0.24, 'open'], r: [0.26, -0.1, 'open'] };
// full screen scene = the place's own wide view (frameOf wide, the whole room panel on its page, as in an episode)
const shotOf = k => SHOTS.find(s => s[0] === k);

// ---------- A: corner presenter ----------
const SA = () => shotOf('A'), MVA = { a: [1.0, 960, 540], b: [1.035, 1000, 540] };
const HA = { x: 270, y: 1530, H: 1100, f: 1 };
const KA = atT(T0(0), [[0, 'smirk', 'present'], [1.6, 'excited', 'aimA'], [3.6, 'grin', 'pointup']]), WA = atT(T0(0), [[0.2, 1.4], [1.7, 3.3], [3.7, 5.0]]);
function optA(c, t) { const d = t - T0(0), tc = twos(t), s = SA();
  drawShot(c, MVA, s, t, q => drawPlace(q, 'office', t, { door: 'R&D', board: true }, {
    far: cc => castFig(cc, 'engineer', { x: 1265, y: 880, H: 450, f: -1, ...act([[0, 'thinking', 'type'], [T0(0) + 2.0, 'excited', 'wave']], tc), look: 0.5, tapL: 0.012 * Math.max(0, Math.sin(tc * 23)), tapR: 0.012 * Math.max(0, Math.sin(tc * 23 + 1.7)) }, 21, tc),
    near: cc => castFig(cc, 'founder', { x: 1000, y: 900, H: 460, f: 1, ...act([[0, 'excited', 'present']], tc), look: 0.5 }, 22, tc) }));
  aimPose('aimA', HA, 'r', toScreen(MVA, s, t, 1265, 560));
  hostOver(c, { ...HA, ...act(KA, tc), rot: 0.04 * E((d - 1.6) / 0.4) * (1 - E((d - 3.6) / 0.4)), look: 0.6 }, t, WA); }

// ---------- B: pop-up from the bottom edge ----------
const SB = () => shotOf('B'), MVB = { a: [1.0, 960, 540], b: [1.02, 960, 540], hand: 2 };
const HB = { x: 400, y: 1540, H: 900, f: 1 };
const KB = atT(T0(1), [[0, 'excited', 'hang'], [0.5, 'excited', 'aimB'], [2.4, 'grin', 'bigshow'], [3.6, 'smirk', 'hang']]), WB = atT(T0(1), [[0.6, 2.2], [2.5, 3.5]]);
function optB(c, t) { const d = t - T0(1), tc = twos(t), s = SB();
  drawShot(c, MVB, s, t, q => drawPlace(q, 'bank', t, { name: 'FIRST BANK', vault: E((d - 1.0) / 0.8) }, {
    near: cc => castFig(cc, 'intern', { x: 1150, y: 915, H: 440, f: 1, ...act([[0, 'thinking', 'chin'], [T0(1) + 1.5, 'shocked', 'whoa']], tc), look: 0.6 }, 31, tc) }));
  aimPose('aimB', HB, 'r', toScreen(MVB, s, t, 1590, 430));
  const up = d < 3.9 ? springIn(d - 0.15) : 1 - E((d - 3.9) / 0.5);                 // springs up, then sinks back below the edge
  hostOver(c, { ...HB, y: HB.y + (1 - up) * 640, ...act(KB, tc), look: 0.5 }, t, WB); }

// ---------- C: side tap ----------
const SC = () => shotOf('C'), MVC = { a: [1.025, 930, 540], b: [1.025, 990, 540] };
const HC = { x: 1620, y: 1480, H: 1200, f: -1 }, TAPC = 1.7;
const KC = atT(T0(2), [[0, 'smirk', 'hips'], [1.1, 'grin', 'tapC'], [2.5, 'laughing', 'chest'], [3.8, 'grin', 'hips']]), WC = atT(T0(2), [[0.2, 1.0], [2.6, 3.6], [3.9, 5.0]]);
function optC(c, t) { const d = t - T0(2), tc = twos(t), s = SC(), jolt = d > TAPC ? shake(d - TAPC, 10)[0] : 0;
  drawShot(c, MVC, s, t, q => drawPlace(q, 'courtroom', t, { seal: 'COURT' }, {
    far: cc => castFig(cc, 'investor', { x: 960, y: 760, H: 360, f: 1, ...act([[0, 'deadpan', 'crossed']], tc), look: 0.3 }, 41, tc),
    near: cc => { castFig(cc, 'reporter', { x: 700, y: 915, H: 440, f: 1, ...act([[0, 'thinking', 'chin']], tc), look: 0.5 }, 42, tc);
      castFig(cc, 'banker', { x: 1240 + jolt, y: 915, H: 440, f: -1, ...act([[0, 'deadpan', 'hang'], [T0(2) + TAPC + 0.05, 'shocked', 'whoa'], [T0(2) + 2.6, 'confused', 'shrug']], tc), look: 0.5 }, 43, tc); } }));
  // the tap: his finger comes down on the banker's shoulder at TAPC, a little ink burst where it lands
  const sh = toScreen(MVC, s, t, 1295, 690), dip = d < TAPC ? 0 : 18 * Math.exp(-9 * (d - TAPC)) * Math.sin(20 * (d - TAPC));
  aimPose('tapC', HC, 'r', [sh[0], sh[1] + dip], 'point', 0.29);
  hostOver(c, { ...HC, ...act(KC, tc), rot: -0.05 * E((d - 1.1) / 0.4) * (1 - E((d - 2.5) / 0.4)), look: 0.6 }, t, WC);
  const db = t - T0(2) - TAPC; if (db > 0 && db < 0.45) { const g = pop(db / 0.2), r0 = 30 * g, r1 = 30 + 38 * g;          // tap burst: 6 short ink strokes
    shoutLines(c, [0, 1, 2, 3, 4, 5].map(i => { const a = -2.6 + i * 0.42; return [sh[0] + Math.cos(a) * r0, sh[1] - 20 + Math.sin(a) * r0, sh[0] + Math.cos(a) * r1, sh[1] - 20 + Math.sin(a) * r1]; }), true, { lw: 6 }); } }

// ---------- D: table presenter (the scene is a wide table across the bottom of the frame) ----------
const SD = () => shotOf('D'), MVD = { a: [1.0, 960, 560], b: [1.035, 960, 590] };
const CROPD = [60, 200, 1800, 730], BD = { x: -20, y: 300, w: 1960 };          // edge to edge (a little past the frame)
const HD = { x: 1320, y: 680, H: 620, f: -1 };
const KD = atT(T0(3), [[0, 'grin', 'ledge'], [1.9, 'excited', 'ptD'], [3.6, 'laughing', 'ledge']]), WD = atT(T0(3), [[0.3, 1.7], [2.0, 3.4], [3.7, 4.9]]);
function tableBoard(c, t, d) { const s = BD.w / CROPD[2], h = CROPD[3] * s, tc = twos(t);
  c.save(); c.shadowColor = 'rgba(70,50,30,0.32)'; c.shadowBlur = 30; c.shadowOffsetY = -6; c.fillStyle = '#FFFDF7'; c.fillRect(BD.x, BD.y - 16, BD.w, h + 16); c.restore();
  c.save(); c.beginPath(); c.rect(BD.x, BD.y, BD.w, h); c.clip(); c.translate(BD.x, BD.y); c.scale(s, s); c.translate(-CROPD[0], -CROPD[1]);
  drawPlace(c, 'newsroom', t, { headline: d < 2.2 ? 'MARKETS?' : '$2 TRILLION?', ticker: 'MARKETS UP · CHAIRS STILL AT ZERO', onAir: false }, {
    far: cc => { castFig(cc, 'reporter', { x: 800, y: 880, H: 400, f: 1, ...act([[0, 'excited', 'present'], [T0(3) + 2.3, 'shocked', 'whoa']], tc), look: 0.4 }, 51, tc);
      castFig(cc, 'engineer', { x: 1110, y: 880, H: 400, f: -1, ...act([[0, 'thinking', 'chin'], [T0(3) + 2.4, 'excited', 'cheer']], tc), look: 0.4 }, 52, tc); } });
  c.restore();
  mshape(c, q => { q.moveTo(BD.x, BD.y - 16); q.lineTo(BD.x + BD.w, BD.y - 16); }, null, { seed: 520, lw: 5 }); mshape(c, q => { q.moveTo(BD.x, BD.y); q.lineTo(BD.x + BD.w, BD.y); }, null, { seed: 521, lw: 2.4 }); }
function optD(c, t) { const d = t - T0(3), tc = twos(t), s = SD();
  drawShot(c, MVD, s, t, q => { paperB(q, 15); spiral(q);
    const ho = { ...HD, ...act(KD, tc), hop: -30 * Math.max(0, Math.sin(clamp((d - 2.25) / 0.4) * Math.PI)), rot: 0.04 * Math.sin(d * 1.2), look: d < 1.9 ? 0.5 : 0.7 };
    const sc = BD.w / CROPD[2]; POSE.ptD = { l: POSE.ledge.l, r: [...aimAt(ho, 'r', BD.x + (700 - CROPD[0]) * sc, BD.y + (420 - CROPD[1]) * sc, 0.27), 'point'] };
    drawBig(q, hostF(ho, t, WD), ho.H); tableBoard(q, t, d);
    q.save(); q.beginPath(); q.rect(-W, -H, 3 * W, H + BD.y + 28); q.clip(); drawBig(q, hostF(ho, t, WD, { armsOnly: true }), ho.H); q.restore();   // hands over the edge
    if (d >= 2.05 && d < 3.75) drawBig(q, hostF(ho, t, WD, { armsOnly: true, side: 'r' }), ho.H);                                           // the pointing arm in front
    exclaim(q, t, T0(3) + 2.25, HD.x - 230, 150, '!', { until: T0(3) + 3.4, size: 80 }); }); }

// ---------- E: walk-on presenter ----------
const SE = () => shotOf('E'), MVE = { a: [1.0, 960, 540], b: [1.035, 930, 540] };
const HE = { y: 1520, H: 1150, f: -1 }, XE = d => d < 1.0 ? lerp(2400, 1580, 1 - Math.pow(1 - d / 1.0, 2)) : d < 4.1 ? 1580 : lerp(1580, 2400, E((d - 4.1) / 0.9));
const KE = atT(T0(4), [[0, 'grin', 'hang'], [1.0, 'excited', 'aimE'], [2.6, 'grin', 'bigshow'], [4.0, 'smirk', 'hang']]), WE = atT(T0(4), [[0.9, 2.4], [2.7, 3.9]]);
function optE(c, t) { const d = t - T0(4), tc = twos(t), s = SE();
  drawShot(c, MVE, s, t, q => drawPlace(q, 'street', t, { signs: ['CAFE', 'BANK', 'BOOKS'] }, {
    near: cc => { castFig(cc, 'intern', { x: 470, y: 915, H: 430, f: 1, ...act([[0, 'excited', 'present']], tc), look: 0.5 }, 61, tc);
      castFig(cc, 'founder', { x: 760, y: 910, H: 440, f: -1, ...act([[0, 'thinking', 'chin'], [T0(4) + 1.6, 'grin', 'wave']], tc), look: 0.5 }, 62, tc); } }));
  const x = XE(d), moving = d < 1.0 || d > 4.1, ph = x / 180 * Math.PI, ho = { ...HE, x, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * HE.H : 0, rot: moving ? 0.03 * Math.sin(ph) : 0 };
  aimPose('aimE', ho, 'r', toScreen(MVE, s, t, 760, 560));
  hostOver(c, { ...ho, ...act(KE, tc), look: d > 4.1 ? -0.5 : 0.6, f: d > 4.1 ? 1 : -1 }, t, WE); }

// ---------- assembly ----------
const VIEW = { A: optA, B: optB, C: optC, D: optD, E: optE };
function frame(c, t) { const sh = shotAt(SHOTS, t)[0];
  if (VIEW[sh]) VIEW[sh](c, t);
  else { const i = +sh.slice(5), a = SHOTS.find(x => x[0] === sh); pageSlide(c, (t - a[1]) / SL, q => VIEW[OPTS[i - 1]](q, a[1] - 0.001), q => VIEW[OPTS[i]](q, a[2])); } }
const LABELS = ['OPTION A · CORNER', 'OPTION B · POP-UP', 'OPTION C · SIDE TAP', 'OPTION D · TABLE', 'OPTION E · WALK-ON'];
function overlay(c, t) { OPTS.forEach((k, i) => { const a = T0(i); if (t >= a && t < a + 2.4) { c.save(); c.globalAlpha = Math.min(1, (a + 2.4 - t) / 0.25);
  swipeLabel(c, t, a + 0.1, 70, 92, LABELS[i], { size: 34, col: PB.mint, rot: -0.02, seed: 300 }); c.restore(); } }); }
function draw(t) { drawVideo(X, t, { boil: BOIL_CALM, shots: SHOTS, frame, overlay, sharp: SHOTS.filter(s => s[0].startsWith('slide')).map(s => s[0]) }); }
function events() { const ev = [];
  SHOTS.filter(s => s[0].startsWith('slide')).forEach(s => ev.push([s[1] - 0.02, SND.slide, -8]));
  ev.push([T0(1) + 0.15, 'whoosh-air', -10], [T0(1) + 3.9, 'whoosh-air', -14], [T0(2) + TAPC, SND.badge, -8], [T0(3) + 2.25, SND.pop, -10],
    ...stepEvents(T0(4), T0(4) + 1.0, 820, { stride: 270 }), ...stepEvents(T0(4) + 4.1, T0(4) + 5.0, 820, { stride: 270 }));
  return { events: ev, beds: [['office-ambience', T0(0), T0(2), -30], ['crowd-talking', T0(2), T0(4), -32], ['road-traffic', T0(4), END, -30]] }; }
// frame check: every scene person against the scene camera at the start and end of each full-screen option (frameCuts)
function CHECK() { const P = { A: [[1265, 880, 450], [1000, 900, 460]], B: [[1150, 915, 440]], C: [[960, 760, 360], [700, 915, 440], [1240, 915, 440]], E: [[470, 915, 430], [760, 910, 440]] };
  const MV = { A: MVA, B: MVB, C: MVC, E: MVE }, out = {};
  for (const k in P) { const s = shotOf(k); out[k] = [s[1] + 0.01, s[2] - 0.01].map(t => { const m = shotCam(MV[k], s, t); return frameCuts([m.z, m.fx, m.fy], P[k]); }); }
  return out; }
