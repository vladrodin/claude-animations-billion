// Depth look test (6 Dec 2026, owner: "Test options 1 and 2"): two real vid5 stretches with the real act-take voice, drawn twice
// from the SAME drawings: flat/flat.html = the kit as it is now (window.FLAT), deep/deep.html = option 1 (depth.js: stacked sheets,
// parallax, warm cut-out shadows, lit edges, focus softness, hinge pop-ups) + option 2 (popup3d.mjs: the runway-clock beat as a 3D
// pop-up of our own marker drawings on cards).
//   A  act 3 take 0.00-14.45 s   c3_fired: call · plate · statement · blank · nothing ("Friday, November 17th ... no details.")
//   B  act 5 take 186.0-200.75 s end_cash: burn_bars · clock_runs · clock_stop · host_hand ("Now take ... how fast it goes.")
// Views and words follow script.txt v1.2 and sketch/take/act3|act5/timing.json. Ledger values are vid5's @counter chain.
const FLAT = window.FLAT === true;
// TW (7 Dec, owner: "Add the pauses"): the fun page's voice has beats inserted at four silences in the act 5 take (window.PAUSES:
// [test time, seconds]); TW maps a time of the original take onto the paused one. Every other page: no pauses, TW = identity.
const PAUSES = window.PAUSES || [], TW = t => t + PAUSES.reduce((a, [p, d]) => a + (t > p ? d : 0), 0);
// CALM (7 Dec, owner: "the problem is not the narration, it's how fast certain visual cues move ... adjust the timing and spacing
// of the visuals according to it"; for the whole video, this test first): the narration is untouched (no PAUSES); every entrance
// is slower with a soft settle (pops 0.55 s with a 7% overshoot instead of 0.3 s with 12%, flaps and springs ~1.6x slower), cues
// on one phrase rise as one group, and the 3D part has four views instead of nine. Only fun.html sets it: the other pages keep
// the kit's timing as the comparison.
const CALM = window.CALM === true, CK = CALM ? 0.6 : 1;   // CK: flap time scale (a flap takes 1 / CK as long)
const calmPop = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2);
if (CALM) popIn = function (c, t, t0, x, y, draw, o = {}) { const q = calmPop(since(t, t0, o.dur || 0.55)); if (q <= 0 || (o.until != null && t >= o.until)) return 0;
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(q, q); draw(c, q); c.restore(); return q; };
const SPR = d => CALM ? (d <= 0 ? 0 : 1 - Math.exp(-4.5 * d) * Math.cos(8 * d)) : springIn(d);
const TURN = CALM ? [14.35, 15.1] : [14.45, 15.05];   // the page turn: starts as "no details" ends (14.3), done before "Now take" (15.18)
const TB = 15.0, END = TW(30.2), VO = { a3: 0, a5: TB };
// the runway caption (CASH RUNS OUT ...) and the counters' visibility; lt_fun.js retimes CAP and fades the counters out in 3D
const CAP = { on: 22.62, pop: 22.68, w1: 22.75, w2: 23.8, off: 26.17 }; let CNT_A = t => 1;
// CAM (6 Dec camera tests, owner: "experiment with zooms and camera movements"): 'oner' = one continuous move (top view -> his eye
// level -> a slow pull back as he walks toward us -> low angle up at the clock -> an arc that settles on him), 2D pop-ups FIXED on
// screen, a soft floor shadow; 'cuts' = separate moves (tracking beside him, a full orbit, a low angle with a vertigo zoom), pop-ups
// PINNED in the scene, no shadow; anything else = the first depth test (bars / runs / stop)
const CAM = window.CAM || 'deep', SHADOW3D = window.SHADOW3D ?? (CAM === 'oner'), PINNED = window.PINNED ?? (CAM === 'cuts');
const SH3 = CAM === 'oner' ? [['oner', 15.05, 26.17]] : CAM === 'fun' ? [['fun', TURN[1], 21.4], ['fun2', 21.4, 22.65], ['fun3', 22.65, TW(26.17)]] : CAM === 'cuts' ? [['track', 15.05, 19.203], ['orbit', 19.203, 22.62], ['low', 22.62, 26.17]]
  : [['bars', 15.05, 19.203], ['runs', 19.203, 22.62], ['stop', 22.62, 26.17]];
const SHOTS = [['call', 0, 4.037], ['plate', 4.037, 5.887], ['statement', 5.887, 10.787], ['blank', 10.787, 12.637], ['nothing', 12.637, TURN[0]],
  ['turn', ...TURN], ...SH3, ['host', TW(26.17), END]];
const IDS3D = ['bars', 'runs', 'stop', 'oner', 'track', 'orbit', 'low', 'fun', 'fun2', 'fun3'];   // 'fun': lt_fun.js
const shotOf = id => SHOTS.find(s => s[0] === id);

// ---------- the money overlays (vid5 kit: ledger.js), as they stand at each stretch ----------
const LED_ALL = [{ v: '(empty)' }, { t: -60, v: 'RAISED $133.2M (gifts, 2015-2021)' }, { t: -50, v: 'RAISED +$1B Microsoft (2019)' }, { t: -40, v: 'RAISED $13B Microsoft, all in (its filing)' },
  { t: -30, v: 'SPEND $540M lost in 2022 (reported)' }, { t: -24, v: 'RAISED +$6.6B (Oct 2024)' }, { t: -18, v: 'SPEND $20.92B operating loss, 2025 (reported)' },
  { t: -12, v: 'RAISED $122B committed (Mar 2026)' }, { t: -8, v: 'RAISED +$11B first close (reported)' }, { t: -4, v: 'CASH LEFT $100B+ (Sep 2026, reported)' }];
const LED_A = LED_ALL.slice(0, 5), LO_A = { promised: [{ t: -70, v: '$1B (pledge)' }] };
const LED_B = LED_ALL, LO_B = { promised: [{ t: -70, v: '$1B (pledge)' }, { t: -20, v: 'PROMISED: $500B (EXPECTED, REPORTED)' }] };
const BM_A = { on: -281, sticky: [-200, 999], end: 937 }, BM_B = { on: TB - 829, end: 937 };   // A: the LATER sticky (c2_demo -> c5_meter); B: after the peel
function overlay(c, t) { const B = t >= 14.45, ca = CNT_A(t), led = () => ledger(c, t, B ? LED_B : LED_A, B ? LO_B : LO_A), bm = () => burnMeter(c, t, B ? BM_B : BM_A);
  if (ca > 0.001) { c.save(); c.globalAlpha *= ca; if (FLAT) { led(); bm(); } else { lifted(c, 9, q => ledger(q, t, B ? LED_B : LED_A, B ? LO_B : LO_A)); lifted(c, 9, q => burnMeter(q, t, B ? BM_B : BM_A)); } c.restore(); }
  if (t < 4.037) { const hd = q => { popIn(q, t, 0.15, 290, 165, qq => mshape(qq, p => rrect(p, -230, -115, 460, 230, 14), '#FFFDF6', { seed: 2690, lw: 4 })); header(q, t, 0.25, '3 · FIVE DAYS', { x: 90, y: 130, size: 52 }); swipeLabel(q, t, 0.6, 102, 228, 'FRI 17 NOV 2023', { size: 44 }); };
    if (FLAT) hd(c); else lifted(c, 8, hd); }   // the chapter card: on its own paper, off the busy window
  if (t >= CAP.on && t < CAP.off) { const mk = () => { if (CAM === 'oner' || CAM === 'cuts' || CAM === 'fun') popIn(c, t, CAP.pop, 960, 985, q => mshape(q, p => rrect(p, -470, -78, 940, 156, 16), '#FFFDF6', { seed: 2700, lw: 4 }));
      writeOn(c, t, CAP.w1, 'CASH RUNS OUT ≈ LATE JULY 2028', 960, 960, 54, null, { rate: 30, seed: 2701 });
      writeOn(c, t, CAP.w2, '(OUR MATHS, IF NOTHING NEW COMES IN)', 960, 1018, 32, null, { rate: 40, seed: 2702 }); };
    if (FLAT) mk(); else lifted(c, 3, mk, { lip: 0 }); }
  if (t >= TW(26.62)) swipeLabel(c, t, TW(26.62), FLAT ? 770 : 380, 300, 'NOT A FORECAST', { size: 46, seed: 2801 }); }

// ---------- A · the boardroom (kit place) ----------
const BR = { chairs: 7 }, PLATE = [1250, 700];
function callScreen(q, sx, sy, sw, sh, t) { q.fillStyle = '#2B2B36'; q.fillRect(sx, sy, sw, sh); const gw = sw / 3, gh = sh / 2;
  for (let i = 0; i < 6; i++) { const x = sx + (i % 3) * gw, y = sy + Math.floor(i / 3) * gh; q.fillStyle = i === 1 ? '#5D6F84' : '#3A3A48'; q.fillRect(x + 3, y + 3, gw - 6, gh - 6);
    if (i === 5) continue; const cx = x + gw / 2, cy = y + gh * 0.55, dark = i !== 1;
    q.fillStyle = dark ? '#16161C' : '#2E8B8B'; q.beginPath(); q.ellipse(cx, y + gh - 3, gw * 0.3, gh * 0.26, 0, Math.PI, 0); q.fill();
    q.fillStyle = dark ? '#16161C' : '#F2C7A5'; q.beginPath(); q.arc(cx, cy - 4, gh * 0.18, 0, 7); q.fill();
    if (!dark) { q.fillStyle = '#6B4A2E'; q.beginPath(); q.arc(cx, cy - 9, gh * 0.18, Math.PI * 1.05, Math.PI * 1.95); q.fill(); q.fillStyle = '#FFF'; q.font = '700 11px "Avenir Next"'; q.textAlign = 'center'; q.fillText('S. ALTMAN', cx, y + 15); } }
  if (Math.floor(t * 1.6) % 2 === 0) { q.fillStyle = '#F26B5B'; q.beginPath(); q.arc(sx + 10, sy + 10, 4, 0, 7); q.fill(); } }
function namePlate(c, x, y) { mshape(c, q => q.rect(x - 98, y - 50, 196, 50), '#FFFDF6', { seed: 3100, lw: 4 }); mtext(c, 'SAM ALTMAN', x, y - 15, 27, null, { seed: 3101 }); }
function liftHand(c, x, y, reach) { if (reach <= 0) return; const hy = lerp(y - 560, y - 44, reach);
  mshape(c, q => capsule(q, x + 150, hy - 620, x + 18, hy - 30, 42, 34), '#3A3F55', { seed: 3110, lw: 6 });
  mshape(c, q => q.rect(x - 4, hy - 64, 52, 26), '#FFFFFF', { seed: 3112, lw: 4 });
  mshape(c, q => q.ellipse(x + 8, hy - 18, 46, 30, -0.15, 0, 7), '#F2C7A5', { seed: 3111, lw: 5 });
  for (let i = 0; i < 3; i++) mshape(c, q => rrect(q, x - 34 + i * 26, hy - 8, 22, 40, 10), '#F2C7A5', { seed: 3113 + i, lw: 4 }); }
function stmtCard(c, t, x, y) { mshape(c, q => rrect(q, x - 390, y - 310, 780, 310, 14), '#FFFDF6', { seed: 3200, lw: 5 });
  [['"not consistently candid', 6.85], ['in his communications', 8.18], ['with the board"', 9.07]].forEach(([s, t0], i) => writeOn(c, t, t0, s, x, y - 222 + i * 68, 52, null, { rate: 22, seed: 3201 + i }));
  writeOn(c, t, 9.95, "OpenAI's board · 17 Nov 2023", x, y - 30, 30, null, { rate: 40, seed: 3210 }); }
function blankCard(c, t, x, y) { mshape(c, q => rrect(q, x - 320, y - 210, 640, 210, 14), '#FFFDF6', { seed: 3300, lw: 5 });
  mtext(c, 'REASON:', x - 290, y - 108, 62, null, { align: 'left', seed: 3301 });
  c.save(); c.strokeStyle = '#8C8780'; c.lineWidth = 4; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(x - 30, y - 96); c.lineTo(x + 290, y - 96); c.stroke(); c.restore();
  if (Math.floor(t * 2.5) % 2 === 0) { c.fillStyle = PB.ink; c.fillRect(x - 22, y - 160, 6, 62); } }
function markerPen(c, x, y, a) { c.save(); c.translate(x, y); c.rotate(a); mshape(c, q => rrect(q, -16, -230, 32, 190, 10), '#2B2B2B', { seed: 3400, lw: 4 });
  mshape(c, q => rrect(q, -18, -300, 36, 80, 10), PB.coral, { seed: 3401, lw: 4 }); mshape(c, q => { q.moveTo(-14, -40); q.lineTo(14, -40); q.lineTo(5, 0); q.lineTo(-5, 0); q.closePath(); }, '#FFFDF6', { seed: 3402, lw: 4 }); c.restore(); }
function penAt(t) { // hovers over the line, dips (never writes), lifts away on "no fuller reason"
  const dip = Math.sin(clamp((t - 10.95) / (CALM ? 0.45 : 0.3)) * Math.PI) * 26, away = CALM ? E(since(t, 11.4, 1.0)) : E(since(t, 11.25, 0.7)); return [lerp(940, 1340, away), lerp(470, 160, away) + dip, -0.35 + 0.5 * away]; }
function doodleClock(c, t, x, y) { mshape(c, q => rrect(q, x - 80, y - 160, 160, 160, 12), '#FFFDF6', { seed: 3500, lw: 4 });
  mshape(c, q => q.arc(x, y - 80, 56, 0, 7), null, { seed: 3501, lw: 5 }); const a = -Math.PI / 2 + Math.max(0, t - 12.72) * Math.PI * 2 * 1.1;
  c.save(); c.strokeStyle = PB.ink; c.lineCap = 'round'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y - 80); c.lineTo(x + Math.cos(a) * 44, y - 80 + Math.sin(a) * 44); c.stroke(); c.lineWidth = 8;
  c.beginPath(); c.moveTo(x, y - 80); c.lineTo(x + Math.cos(a / 12) * 26, y - 80 + Math.sin(a / 12) * 26); c.stroke(); c.restore(); }
const brBack = (q, t) => PLACES.boardroom.back(q, t, BR), brMid = (q, t) => PLACES.boardroom.mid(q, t, BR);
const foreMug = q => PROPS.mug(q, 1560, 985, { s: 2.6, seed: 3600 });   // a big soft mug at the bottom edge (in front of the lens)

// every shot: its camera and its sheets (back to front). flat draws the same sheets on one page through drawShot (minus depthOnly
// sheets; plus flatOnly ones: the kit's own black contact shadows where the depth version has its lifted shadow)
function plan(id, t) {
  if (id === 'call') return { mv: { a: [1.24, 860, 600], b: [1.4, 990, 640] }, dof: 2.2, planes: [
    { p: 0.72, draw: q => brBack(q, t) }, { p: 1, lift: 8, draw: q => brMid(q, t) },
    { p: 1.07, lift: 9, draw: q => { PROPS.laptop(q, 960, 702, { w: 320, seed: 3010, draw: (qq, sx, sy, sw, sh) => callScreen(qq, sx, sy, sw, sh, t) }); namePlate(q, ...PLATE); } },
    { p: 1.7, lift: 30, blur: 6, depthOnly: true, draw: foreMug }] };
  if (id === 'plate') { const reach = CALM ? E(since(t, 4.04, 0.5)) : E(since(t, 4.12, 0.25)), u = CALM ? E(since(t, 4.6, 1.1)) : E(since(t, 4.42, 0.8)), py = PLATE[1] - 150 * u;
    return { mv: { a: [2.55, 1250, 610], b: [2.7, 1250, 560] }, dof: 8, focus: 1, planes: [
      { p: 0.85, draw: q => { brBack(q, t); brMid(q, t); PROPS.laptop(q, 960, 702, { w: 320, seed: 3010, draw: (qq, sx, sy, sw, sh) => callScreen(qq, sx, sy, sw, sh, t) }); } },
      { p: 0.85, flatOnly: true, draw: q => shadowE(q, PLATE[0], PLATE[1] + 3, 100 * (1 - 0.5 * u), 8, 0.18 * (1 - 0.7 * u)) },
      { p: 1, lift: 6 + 60 * u, draw: q => { namePlate(q, PLATE[0], py); liftHand(q, PLATE[0], py - 50, reach); } }] }; }
  if (id === 'statement') { const rise = FLAT ? 1 : flapRise((t - 6.0) * CK, 0.5);
    return { mv: { a: [1.9, 960, 560], b: [2.02, 960, 540] }, dof: 9, planes: [
      { p: 0.8, draw: q => { brBack(q, t); brMid(q, t); } },
      { p: 1, lift: 12, draw: q => { if (FLAT) popIn(q, t, 6.0, 960, 712, cc => { cc.translate(-960, -712); stmtCard(cc, t, 960, 712); });
        else hingeUp(q, rise, 960, 712, cc => stmtCard(cc, t, 960, 712), { w: 780, lift: 14 }); } }] }; }
  if (id === 'blank' || id === 'nothing') { const wide = id === 'nothing';
    return { mv: wide ? { a: [1.68, 1000, 600], b: [1.78, 980, 600] } : { a: [2.3, 960, 600], b: [2.42, 990, 600], hand: 1.2 }, dof: 9, planes: [
      { p: 0.8, draw: q => { brBack(q, t); brMid(q, t); } },
      { p: 1, lift: 12, draw: q => { blankCard(q, t, 960, 712); if (wide) { if (FLAT) popIn(q, t, 12.72, 1380, 712, cc => { cc.translate(-1380, -712); doodleClock(cc, t, 1380, 712); });
        else hingeUp(q, CALM ? flapRise((t - 12.72) * CK, 0.45) : flapRise(t - 12.72, 0.3), 1380, 712, cc => doodleClock(cc, t, 1380, 712), { w: 160, lift: 10 }); } } },
      ...(!wide && t < 12.0 ? [{ p: 1.35, lift: 34, draw: q => { const [x, y, a] = penAt(t); markerPen(q, x, y, a); } }] : [])] }; }
  if (id === 'host') { const d = t - TW(26.17), hx = FLAT ? 1270 : 650, w = walkOn(d, { from: FLAT ? 2300 : hx, to: hx, inDur: CALM ? 0.7 : 0.45, outAt: 99, outDur: 0.5, H: 820, face: FLAT ? -1 : 1 }), up = t >= TW(26.28);
    const F = hostFig({ x: w.x, y: 1290, H: 820, f: w.f, expr: 'deadpan', pose: up && !CALM ? 'halt' : 'hang', ...(CALM ? { pose2: 'halt', pb: E(since(t, TW(26.28), 0.4)) } : {}), look: 0.45, hop: w.hop, rot: w.rot, talk: talkAt(t, [[TW(26.25), TW(26.95)], [TW(27.47), TW(29.6)]]) }, twos(t), 1, 0);
    return { mv: MOVE.hand([1.0, 960, 540], { hand: 1.6 }), dof: 1.5, focus: 1.2, planes: [
      { p: 0.78, draw: q => { paperB(q, 5); runwayClock(q, 30, FLAT ? 470 : 1320, FLAT ? 430 : 560, 230, { ...CLK, tag: false }); } },
      { p: 1.2, lift: 18, draw: q => drawBig(q, F, 820) }] }; }
  return null; }
POSE.halt = { l: [-0.03, 0.28, 'fist'], r: [0.27, -0.1, 'open'] };   // a raised open hand: "not a forecast"

// ---------- B · the runway (flat: the kit's 2D clock on the page; deep: the 3D pop-up) ----------
const CLK = { t0: -5, hands: TW(19.25), run: [TW(19.5), TW(22.7)], stop: 'JULY 2028' };   // lt_fun.js sets its own run
const BARS = [{ y: '2026', v: '$45B', h: 6.0, at: 16.47 }, { y: '2027', v: '$40B', h: 5.35, at: 16.93 }, { y: '2028', v: 'PROJECTED', note: '(REPORTED)', h: 5.7, at: 17.37, dashed: true }];
const BILLS = 6, billFall = i => CLK.run[0] + (CLK.run[1] - CLK.run[0]) * (1 - Math.cbrt(1 - (i + 1) / BILLS));   // they go with the months: bunched early, the last on the stop
function drawBar(q, b, x, base, hpx, wpx) { const x0 = x - wpx / 2, top = base - hpx;
  if (b.dashed) { q.save(); q.fillStyle = 'rgba(255,233,228,0.9)'; q.fillRect(x0, top, wpx, hpx); q.strokeStyle = PB.coral; q.lineWidth = wpx * 0.035; q.setLineDash([wpx * 0.12, wpx * 0.09]); q.strokeRect(x0, top, wpx, hpx); q.restore();
    mtext(q, '?', x, top + hpx * 0.42, wpx * 0.55, null, { seed: 2610, ink: PB.coral }); }
  else { mshape(q, p => p.rect(x0, top, wpx, hpx), '#E86A5C', { seed: 2600 + b.at * 10, lw: wpx * 0.03 });
    hair(q, p => p.rect(x0 + wpx * 0.1, top + wpx * 0.1, wpx * 0.8, hpx - wpx * 0.2), 2620 + b.at * 10, { ink: '#C24E42', lw: wpx * 0.012 });
    mshape(q, p => rrect(p, x - wpx * 0.36, top + wpx * 0.12, wpx * 0.72, wpx * 0.34, wpx * 0.05), '#FFFDF6', { seed: 2630 + b.at * 10, lw: wpx * 0.02 });
    mtext(q, b.v, x, top + wpx * 0.37, wpx * 0.24, null, { seed: 2640 + b.at * 10 }); }
  mtext(q, b.y, x, base - wpx * 0.14, wpx * 0.24, null, { seed: 2650 + b.at * 10, ink: b.dashed ? PB.coral : '#FFFDF6' });
  if (b.note) { mtext(q, b.v, x, top + hpx * 0.7, wpx * 0.15, null, { seed: 2660, ink: PB.coral }); mtext(q, b.note, x, top + hpx * 0.7 + wpx * 0.19, wpx * 0.13, null, { seed: 2661, ink: PB.coral }); } }
function drawBill(q, x, y, w, h, i) { mshape(q, p => rrect(p, x, y, w, h, h * 0.06), '#BFE6CF', { seed: 2900 + i * 7, lw: h * 0.03 });
  q.save(); q.strokeStyle = '#4E9C74'; q.lineWidth = h * 0.025; q.strokeRect(x + h * 0.1, y + h * 0.1, w - h * 0.2, h - h * 0.2); q.restore();
  mshape(q, p => p.ellipse(x + w / 2, y + h / 2, h * 0.3, h * 0.34, 0, 0, 7), '#E6F5EC', { seed: 2901 + i * 7, lw: h * 0.02 });
  mtext(q, '$', x + w / 2, y + h * 0.63, h * 0.42, null, { seed: 2902 + i * 7, ink: '#2F7A54' }); mtext(q, '100', x + h * 0.32, y + h * 0.3, h * 0.17, null, { seed: 2903 + i * 7, ink: '#2F7A54' }); mtext(q, '100', x + w - h * 0.32, y + h * 0.88, h * 0.17, null, { seed: 2904 + i * 7, ink: '#2F7A54' }); }

function flatRunway(c, t, id) { const s = shotOf(id), mv = id === 'bars' ? { a: [1.0, 960, 540], b: [1.04, 960, 560] } : id === 'runs' ? { a: [1.0, 900, 540], b: [1.05, 880, 520] } : { a: [1.03, 960, 540], b: [1.0, 960, 540] };
  drawShot(c, mv, s, t, q => { paperB(q, 3); spiral(q);
    if (id === 'bars') BARS.forEach((b, i) => { const g = springIn(t - b.at); if (g <= 0) return; drawBar(q, b, 620 + i * 300, 860, b.h * 80 * g, 230); });
    else { runwayClock(q, t, 760, 470, 300, { ...CLK, tag: false }); swipeLabel(q, t, CLK.hands + 0.25, 505, 852, 'OUR MATHS · NOT A FORECAST', { size: 40, seed: 309 }); const left = BILLS - [...Array(BILLS).keys()].filter(i => t >= billFall(i)).length;
      for (let i = 0; i < left; i++) drawBill(q, 1250 - i * 6, 760 - i * 34, 330, 150, i); mtext(q, 'CASH $100B+', 1650, 760, 40, null, { seed: 2950 }); } }); }

let STG = null;
function stage3D() { if (STG) return STG; const { PaperStage, setHinge, THREE } = window.POP3D;
  const S = new PaperStage(CAM === 'fun' ? FUN_LIGHT : {});
  // the endless sketchbook: one tile of paperB's dots and grain (48 px apart = 1.2 units, 40 px a unit, as the first test's page)
  const tile = document.createElement('canvas'); tile.width = tile.height = 480; const tq = tile.getContext('2d');
  tq.fillStyle = PB.paper; tq.fillRect(0, 0, 480, 480); tq.fillStyle = PB.dot; for (let y = 24; y < 480; y += 48) for (let x = 24; x < 480; x += 48) { tq.beginPath(); tq.arc(x, y, 2.2, 0, 7); tq.fill(); }
  grain(tq, 1600, 'rgba(120,90,50,0.05)', 7, 1.4);
  S.paperWorld({ tile, size: 12 });
  const page = document.createElement('canvas'); page.width = 3840; page.height = 2160; const pq = page.getContext('2d');
  const wp = (x, z) => [1920 + x * 40, 1080 + z * 40]; mtext(pq, 'CASH $100B+', ...wp(11.4, 2.3), 34, null, { seed: 2950 }); mtext(pq, 'BURN', ...wp(-6.6, 2.6), 34, null, { seed: 2951 });
  if (CAM !== 'fun') S.decal({ canvas: page, w: 96, d: 54 });
  const tri = (w, h, fn) => [0, 1, 2].map(b => { const cv = document.createElement('canvas'); cv.width = Math.round(w); cv.height = Math.round(h); const q = cv.getContext('2d'); const b0 = BOIL; BOIL = b; fn(q); BOIL = b0; return cv; });
  const PX = 120, bars = BARS.map((b, i) => { const w = 2.4, cvs = tri(w * PX, b.h * PX, q => drawBar(q, b, w * PX / 2, b.h * PX, b.h * PX, w * PX));
    const g = S.card({ canvas: cvs[0], w, h: b.h, side: b.dashed ? '#d9a59c' : '#9b4136' }); g.position.set(-9.6 + i * 3.1, 0, 0.6 + i * 0.15); g.userData.cvs = cvs; g.userData.showFlat = true; return g; });   // lying printed on the page until they rise
  const clockCv = document.createElement('canvas'); clockCv.width = 960; clockCv.height = 1128;
  const clock = S.card({ canvas: clockCv, shape: 'round', w: 8, h: 9.4, r: 0.5, side: '#a99a80' }); clock.position.set(4.2, 0, -0.4);
  const bills = [...Array(BILLS).keys()].map(i => { const w = 4.4, h = 2.0, cvs = tri(w * PX, h * PX, q => drawBill(q, 0, 0, w * PX, h * PX, i));
    const g = S.card({ canvas: cvs[0], shape: 'round', w, h, r: 0.12, side: '#5f9a7a' }); g.position.set(11.0 + (i % 2) * 0.35, 0, 1.7 - i * 0.55); g.userData.cvs = cvs; g.userData.showFlat = true; return g; });
  const maps = gs => gs.forEach(g => { g.userData.tex = g.userData.cvs.map(cv => { const T = new THREE.CanvasTexture(cv); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; return T; }); });
  maps(bars); maps(bills);
  const hostCv = document.createElement('canvas'); hostCv.width = HS.px; hostCv.height = HS.px;
  const host = S.standee({ canvas: hostCv, w: HS.w, h: HS.w, flat: true });
  const blob = S.blob({ w: 2.8, d: 1.1 }); blob.visible = SHADOW3D;
  STG = { S, bars, clock, clockCv, bills, setHinge, host, hostCv, blob, THREE }; if (CAM === 'fun') funBuild(STG); return STG; }

// ---------- the presenter on the floor (6 Dec) ----------
// owner: "render my presenter on the floor walking and pointing", then "keep it the same colour/style as when he is in 2D": the
// host rig drawn exactly as in 2D (unlit, no cut edge) on a sprite that always faces the camera, standing on his feet. Shadow:
// SHADOW3D = a soft warm ellipse on the page under him, else none. Per camera version: [t, x, z] floor path, facing, poses.
const HSV = {
  deep: { path: [[15.05, 5.5, 8.5], [16.3, -0.8, 1.5], [19.55, -0.8, 1.5], [20.0, -0.55, 1.5]], face: [[15.05, -1], [19.3, 1]],
    pose: [[15.05, 'hang'], [16.3, 'pointup'], [18.7, 'hang'], [21.3, 'point'], [24.85, 'chest']] },
  // oner: walks in under the top view, points up at the bars as the camera comes down, walks TOWARD the camera on "With no new
  // money" while it pulls back, points up at the towering clock on "cash runs out", hand on chest on "That's our maths"
  oner: { path: [[15.05, 7.0, 3.0], [16.4, -0.5, 2.2], [19.3, -0.5, 2.2], [21.2, 0.8, 4.5]], face: [[15.05, -1], [18.7, 1]],
    pose: [[15.05, 'hang'], [16.3, 'pointup'], [18.6, 'hang'], [21.3, 'pointup'], [24.85, 'chest']] },
  // cuts: walks along the bars with the camera tracking beside him; then stands by the clock for the orbit and the low angle
  cuts: { path: [[15.05, 8.0, 4.5], [17.0, -0.8, 4.5], [19.2029, -0.8, 4.5], [19.203, 0.0, 1.8]], face: [[15.05, -1], [19.203, 1]],   // walks toward the bars: they pop up ahead of him, he stops beside them
    pose: [[15.05, 'hang'], [16.4, 'pointup'], [18.0, 'hang'], [19.4, 'point'], [22.7, 'pointup'], [24.85, 'chest']] },
  // fun (lt_fun.js): he stands on the timeline road at NOW while the camera does the moving; turns to the clock and steps left while off screen (20.7-21.6)
  // (7 Dec, CALM: the take's own times, no pauses) he moves to the clock on the cut to the bills (a cut, not a walk at the frame
  // edge); points at the clock on "2028", hand on chest on "That's our maths"; talk = the spoken stretches of the take
  // fun: hidden in the bills view (he would stand cut off at its top edge); right of the clock from that cut on, facing it
  fun: { hide: t => t >= 21.4 && t < 22.65,
    path: [[15.05, 1.0, 2.8], [21.399, 1.0, 2.8], [21.4, 10.2, 2.6]], face: [[15.05, -1]], pose: [[15.05, 'hang'], [16.5, 'pointup'], [18.7, 'hang'], [23.62, 'pointup'], [25.0, 'chest']],
    talk: [[15.18, 18.62], [19.283, 20.867], [21.25, 24.383], [25.0, 25.75]] } };
const HS = { px: 1200, w: 6.6, H: 1000, feet: 1150, talk: [[15.18, 18.62], [19.28, 23.75], [25.0, 25.6]], ...HSV[HSV[CAM] ? CAM : 'deep'] };
const hsCv = n => { HS.cv = HS.cv || {}; if (!HS.cv[n]) { const c = document.createElement('canvas'); c.width = c.height = HS.px; HS.cv[n] = c; } const c = HS.cv[n], q = c.getContext('2d'); q.reset(); return c; };
const keyAt = (K, t) => { let i = 0; while (i + 1 < K.length && t >= K[i + 1][0]) i++; return i; };
function hostXZ(t) { const P = HS.path; if (t <= P[0][0]) return [P[0][1], P[0][2]]; for (let i = 0; i + 1 < P.length; i++) { const [t0, x0, z0] = P[i], [t1, x1, z1] = P[i + 1];
    if (t < t1) { const u = (t - t0) / (t1 - t0); return [lerp(x0, x1, u), lerp(z0, z1, u)]; } } const L = P[P.length - 1]; return [L[1], L[2]]; }
function hostStandee(G, t) { const tt = twos(t), [x, z] = hostXZ(tt), d = Math.hypot(...[0, 1].map(j => hostXZ(tt + 0.05)[j] - hostXZ(tt - 0.05)[j])), v = d / 0.1, moving = v > 0.05 && v < 30;   // a jump at a cut is not a walk
  const ph = (tt * v) / 1.15 * Math.PI, f = HS.face[keyAt(HS.face, t)][1];   // turns snap, as in 2D
  const pi = keyAt(HS.pose, t), pb = pi > 0 ? E(clamp((t - HS.pose[pi][0]) / 0.3)) : 1;
  const o = { x: HS.px / 2, y: HS.feet, H: HS.H, f, expr: 'deadpan', look: 0.45, pose: pi > 0 ? HS.pose[pi - 1][1] : HS.pose[0][1], pose2: HS.pose[pi][1], pb,
    walk: moving ? ph : null, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * HS.H : 0, rot: moving ? 0.03 * Math.sin(ph) : 0, talk: talkAt(t, HS.talk) };
  const F = hostFig(o, tt, 1, 0), q = G.hostCv.getContext('2d'), L0 = LAYOUT; LAYOUT = null;
  q.reset(); drawBig(q, F, HS.H); LAYOUT = L0; window.POP3D.refresh(G.host);
  G.host.position.set(x, 0, z); G.S.billboard(G.host); G.host.visible = !(HS.hide && HS.hide(t));
  G.blob.position.set(x + 0.45, 0.01, z - 0.25); }

// ---------- cameras ----------
const V3 = (a, b, u) => [0, 1, 2].map(i => lerp(a[i], b[i], u)), RAD = Math.PI / 180;
const polar = (tg, D, pitch, yaw) => [tg[0] + D * Math.cos(pitch * RAD) * Math.sin(yaw * RAD), tg[1] + D * Math.sin(pitch * RAD), tg[2] + D * Math.cos(pitch * RAD) * Math.cos(yaw * RAD)];
const TILT_TOP = { band: [0.16, 0.86], blur: 7 }, TILT_EYE = { band: [0.06, 0.94], blur: 4 };
const blendTilt = (a, b, u) => ({ band: V3([...a.band, 0], [...b.band, 0], u).slice(0, 2), blur: lerp(a.blur, b.blur, u) });
// oner key moments: the top view, his eye level (camera ~4.7 high, he is 5.5 tall), the pulled-back eye level, the low angle
const ONER = { top: { tg: [-2.5, 0, 1.5], D: 35, pitch: 80, yaw: 2 }, eye: { tg: [-3.0, 3.0, 1.0], D: 20, pitch: 5, yaw: 0 },
  back: { pos: [-1.0, 4.74, 27.5], tg: [0.5, 3.2, 5.0] }, lowTg: [3.6, 5.8, -0.4], low: { D: 16, pitch: -18, yaw: 15 }, end: { D: 25, pitch: 14, yaw: 35 } };
function camAt(id, t) { const s = shotOf(id); if (id.startsWith('fun')) return funCam(t);
  if (id === 'oner') { const O = ONER;
    if (t < 16.5) { const u = (t - 15.05) / 1.45; return { pos: polar(O.top.tg, O.top.D + 1 - u, O.top.pitch, O.top.yaw), tg: O.top.tg, fov: 28, tilt: TILT_TOP }; }
    if (t < 18.6) { const u = E((t - 16.5) / 2.1), tg = V3(O.top.tg, O.eye.tg, u);
      return { pos: polar(tg, lerp(O.top.D, O.eye.D, u), lerp(O.top.pitch, O.eye.pitch, u), lerp(O.top.yaw, O.eye.yaw, u)), tg, fov: 28, tilt: blendTilt(TILT_TOP, TILT_EYE, u) }; }
    const eyePos = polar(O.eye.tg, O.eye.D, O.eye.pitch, O.eye.yaw);
    if (t < 21.3) { const u = ease((t - 18.6) / 2.7); return { pos: V3(eyePos, O.back.pos, u), tg: V3(O.eye.tg, O.back.tg, u), fov: 28, tilt: TILT_EYE }; }
    const lowPos = polar(O.lowTg, O.low.D, O.low.pitch, O.low.yaw);
    if (t < 23.6) { const u = E((t - 21.3) / 2.3); return { pos: V3(O.back.pos, lowPos, u), tg: V3(O.back.tg, O.lowTg, u), fov: lerp(28, 40, u), tilt: TILT_EYE }; }
    const u = E((t - 23.6) / 2.57), tg = V3(O.lowTg, [2.4, 3.6, 1.0], u);   // the arc: rises and swings right, settling with him beside the clock
    return { pos: polar(tg, lerp(O.low.D, O.end.D, u), lerp(O.low.pitch, O.end.pitch, u), lerp(O.low.yaw, O.end.yaw, u)), tg, fov: lerp(40, 30, u), tilt: TILT_EYE }; }
  if (id === 'track') { const hx = hostXZ(Math.min(t, 17.0))[0] - (t > 17.0 ? E((t - 17.0) / 2.2) * 1.2 : 0);   // beside him, looking ahead of him (where the bars pop); it eases on a little once he stops
    return { pos: [hx - 3.5, 6.0, 28.0], tg: [hx - 5.0, 2.8, 1.0], fov: 27, tilt: TILT_EYE }; }
  if (id === 'orbit') { const u = E((t - s[1]) / (s[2] - s[1])), tg = [3.0, 3.8, 0.8]; return { pos: polar(tg, 23, 13, -15 + 360 * u), tg, fov: 30, tilt: TILT_EYE }; }
  if (id === 'low') { const u = E((t - s[1]) / (s[2] - s[1])), tg = [4.2, 5.0, -0.4], D = lerp(12, 24, u), fov = 2 * Math.atan(12 * Math.tan(27 * RAD) / D) / RAD;   // vertigo: back away, zoom in, the clock keeps its size
    const pitch = Math.asin((0.6 - tg[1]) / D) / RAD; return { pos: polar(tg, D, pitch, 10), tg, fov, tilt: TILT_EYE }; }
  const p = E((t - s[1]) / (s[2] - s[1])), K = id === 'bars' ? [[-5.0, 3.3, 0.4], 20.5, 19, 38, -18, -5] : id === 'runs' ? [[4.8, 4.0, 0], 23.5, 21, 34, -12, -3] : [[2.6, 2.9, 0], 31, 29.5, 40, 9, 3];
  return { pos: polar(K[0], lerp(K[1], K[2], p), K[3], lerp(K[4], K[5], p)), tg: K[0], fov: 28, tilt: TILT_TOP }; }

// ---------- 2D pop-ups while he explains (owner: "2D popups appearing while he is walking as if it's a 2D screen for that shot") ----------
// the same three pops in both versions, on their words: REPORTED ("as reported"), NO NEW MONEY ("With no new money"), the cash
// going (bills and an arrow, no words). PINNED: each hangs by the thing it is about (projected from the scene every frame, flat
// and facing us); else FIXED on the screen like a TV graphic. at: [world point, screen point]
const POPS_ALL = [{ t0: 18.33, t1: TW(19.25), kind: 'tag', text: 'REPORTED', ink: PB.coral, w: [-3.4, 6.7, 0.9], s: [1160, 170] },
  { t0: 19.5, t1: 20.9, kind: 'nomoney', w: [11.2, 4.4, 0.6], s: [470, 170] },
  { t0: 20.2, t1: 20.9, kind: 'going', w: [13.6, 1.2, 3.6], s: [1690, 470] }];
const POPS = CAM === 'fun' ? POPS_ALL.slice(0, 1) : POPS_ALL;   // fun: NEW MONEY and the cash going are 3D (lt_fun.js); REPORTED stays a fixed 2D pop   // the cash pops end before the orbit swings round the back
function popDraw(q, P, t, x, y) { const d = t - P.t0, fo = CALM ? 0.45 : 0.3; if (d < 0 || t > P.t1 + fo) return; const k = t > P.t1 ? 1 - E((t - P.t1) / fo) : SPR(d); if (k <= 0.01) return;
  q.save(); q.translate(x, y); q.scale(k, k);
  if (P.kind === 'tag') { mshape(q, p => rrect(p, -150, -40, 300, 80, 12), '#FFFDF6', { seed: 3100, lw: 4 }); mtext(q, P.text, 0, 14, 40, null, { seed: 3101, ink: P.ink }); }
  else if (P.kind === 'nomoney') { mshape(q, p => rrect(p, -210, -62, 420, 124, 14), '#FFFDF6', { seed: 3110, lw: 4 }); mtext(q, '+ NEW MONEY', 0, 16, 46, null, { seed: 3111, ink: PB.green || '#2F7A54' });
    const g = clamp((d - 0.35) / 0.25); if (g > 0) { q.save(); q.strokeStyle = PB.coral; q.lineWidth = 9; q.lineCap = 'round'; q.beginPath(); q.moveTo(-185, 30); q.lineTo(-185 + 370 * g, -30 * g + 30 * (1 - g)); q.stroke(); q.restore(); } }
  else { for (let i = 0; i < 3; i++) { const fy = ((d * 0.9 + i * 0.33) % 1); q.save(); q.globalAlpha = 1 - fy; drawBill(q, -170 + i * 30, -60 + fy * 120 + i * 10, 150, 68, i); q.restore(); }
    q.save(); q.strokeStyle = PB.coral; q.lineWidth = 10; q.lineCap = 'round'; q.beginPath(); q.moveTo(140, -70); q.lineTo(140, 60); q.moveTo(105, 25); q.lineTo(140, 62); q.lineTo(175, 25); q.stroke(); q.restore(); }
  q.restore(); }
function popsAt(c, t, G) { if (!IDS3D.slice(3).includes(shotAt(SHOTS, t)[0])) return; const W2 = c.canvas.width / 2, H2 = c.canvas.height / 2;
  for (const P of POPS) { let x = P.s[0], y = P.s[1];
    if (PINNED) { const v = new G.THREE.Vector3(...P.w).project(G.S.camera); if (v.z > 1) continue; x = W2 * (1 + v.x); y = H2 * (1 - v.y); }
    popDraw(c, P, t, x, y); } }

function deepRunway(c, t, id) { const G = stage3D(), { S, setHinge } = G;
  for (const g of [...G.bars, ...G.bills]) { const m = g.userData.face.material; if (m.map !== g.userData.tex[BOIL]) { m.map = g.userData.tex[BOIL]; m.needsUpdate = true; } }
  G.bars.forEach((g, i) => setHinge(g, flapRise((t - BARS[i].at) * CK, 0.55)));
  setHinge(G.clock, flapRise((t - CLK.hands) * CK, 0.7));
  G.bills.forEach((g, i) => setHinge(g, flapFall(t - billFall(i), 0.35)));
  const q = G.clockCv.getContext('2d'), L0 = LAYOUT; LAYOUT = null;   // texture space: not screen boxes for the layout check
  q.reset(); mshape(q, pp => rrect(pp, 8, 8, 944, 1112, 40), LIO.card, { seed: 2990, lw: 7 }); runwayClock(q, t, 480, 470, 380, { ...CLK, tag: false });
  swipeLabel(q, t, CLK.hands + 0.25, 150, 990, 'OUR MATHS · NOT A FORECAST', { size: 50, seed: 309 }); LAYOUT = L0; window.POP3D.refresh(G.clock);
  if (CAM === 'fun') funUpdate(G, t);
  const K = camAt(id, t); S.camera.up.set(...(K.up || [0, 1, 0])); S.look(K.pos, K.tg, K.fov); if (CAM === 'fun') funFog(S);
  hostStandee(G, t);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); S.drawTo(c, { tilt: K.tilt }); c.restore();
  popsAt(c, t, G); }

// ---------- the frame ----------
function shotFrame(c, t, id) { if (IDS3D.includes(id)) return FLAT ? flatRunway(c, t, id) : deepRunway(c, t, id);
  const P = plan(id, t), s = shotOf(id);
  if (FLAT) drawShot(c, P.mv, s, t, q => P.planes.forEach(pl => { if (!pl.depthOnly) pl.draw(q); }));
  else drawDepth(c, P.mv, s, t, P.planes.filter(pl => !pl.flatOnly), { dof: P.dof, focus: P.focus ?? 1 }); }
function frame(c, t) { const id = shotAt(SHOTS, t)[0];
  if (id === 'turn') return pageTurn(c, E((t - TURN[0]) / (TURN[1] - TURN[0])), q => shotFrame(q, TURN[0] - 0.001, 'nothing'), q => shotFrame(q, Math.max(t, TURN[1]), SH3[0][0]));
  shotFrame(c, t, id); }
function draw(t) { drawVideo(X, t, { boil: BOIL_CALM, shots: SHOTS, frame, overlay, sharp: ['turn'] }); }

// ---------- sound: one event per visible thing ----------
function events() { const ev = [[0.6, SND.pop, -16], [4.42, 'paper-slide', -16], [6.0, FLAT ? SND.pop : 'paper-flick', -15],
  [6.85, SND.write, -16], [8.18, SND.write, -16], [9.07, SND.write, -16], [9.95, SND.write, -18], [10.95, 'pen-writing', -24], [12.72, FLAT ? SND.pop : 'paper-flick', -17],
  ...[...Array(7).keys()].map(i => [+(12.9 + i * 0.22).toFixed(2), 'wall-clock-tick', -20]),
  [TURN[0], SND.turn, -12], ...BARS.map(b => [b.at, FLAT ? SND.pop : 'paper-flick', -15]), [CLK.hands, FLAT ? SND.pop : 'paper-flick', -14],
  ...runwayClockEvents(CLK).filter(e => e[0] > 19), ...(CAM === 'fun' ? [] : [...Array(BILLS).keys()].map(i => [+billFall(i).toFixed(3), FLAT ? 'coin-slide' : 'paper-slide', -20])),   // fun: the bills have their own drops (funEvents)
  [CAP.w1, SND.write, -16], [TW(26.17), SND.swoosh, -18], ...(FLAT ? stepEvents(26.17, 26.62, 1030, { stride: 400 }) : []), [TW(26.62), SND.pop, -16],
  ...(FLAT ? [] : CAM === 'oner' ? [...stepEvents(15.05, 16.4, 1300, { stride: 400 }), ...stepEvents(19.3, 21.2, 700, { stride: 300 })]
    : CAM === 'cuts' ? stepEvents(15.05, 17.0, 1700, { stride: 380 }) : CAM === 'fun' ? funEvents() : stepEvents(15.05, 16.3, 1300, { stride: 400 })),   // the presenter on the floor: his steps
  ...(CAM === 'oner' || CAM === 'cuts' ? [...POPS.map(P => [P.t0, SND.pop, -18]), [CAM === 'oner' ? 21.3 : 19.203, SND.swoosh, -22]] : CAM === 'fun' ? POPS.map(P => [P.t0, SND.pop, -18]) : []),   // the pops; the swoop down to the low angle
  ...ledgerIOEvents(LED_A, LO_A).filter(e => e[0] >= 0 && e[0] < 14.45)];
  return { events: ev.sort((a, b) => a[0] - b[0]), beds: [['office-ambience', 0, 14.45, bedGain('office-ambience', -38)]] }; }
// the kit's layout check (word overlays apart, off the frame edge, not on busy drawing): precheck runs it
function CHECK_LAYOUT(step) { return { layout: layoutCheck({ shots: SHOTS.filter(s => s[0] !== 'turn'), draw, canvas: X.canvas, step: step || 0.25 }) }; }
