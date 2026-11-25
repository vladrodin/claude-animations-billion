// Billion Counter look test, style B Marker Sketchbook (25 Nov 2026). 10.6 s, every frame = draw(t).
// The host says hello on his page, the page turns into a full-frame story (he steps out), then he leans back in.
// Characters + line boil on twos (15 fps); camera, pops and write-ons smooth; 4 motion-blur subframes over half a frame.
const VO = { l1: 0.35, l2: 4.85, l3: 8.75 }, END = 10.6;
const WT = { hey: 0.35, forty: 1.85, became: 2.71, company: 3.43, year: 4.85, four: 5.39, two: 6.07, and: 6.75, busy: 7.31, white: 7.57, zero: 8.83, chairs: 9.03 };
const SHOTS = [['s1a', 0, 1.85], ['s1b', 1.85, 4.15], ['turn', 4.15, 4.75], ['s2a', 4.75, 6.75], ['s2b', 6.75, 8.6], ['s3', 8.6, END]];
const SUBS = [[0.35, 1.05, 'Hey guys!'], [1.07, 2.71, "Let's find out how $40,000"], [2.71, 4.1, 'became a company.'],
  [4.85, 6.75, 'Year 1. 4 people, 2 desks,'], [6.75, 8.5, 'and 1 very busy whiteboard.'], [8.75, 10.3, 'And 0 chairs.']];
const SFX = [];   // filled by events(): [time, file, gain_dB]

const E = x => x < 0 ? 0 : x > 1 ? 1 : ease(x), since = (t, a, d = 1) => clamp((t - a) / d);
const pop = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.9 * Math.pow(p - 1, 3) + 1.9 * Math.pow(p - 1, 2);         // Finn's back-ease pop
const springIn = d => d <= 0 ? 0 : 1 - Math.exp(-6.5 * d) * Math.cos(13 * d);
const twos = t => Math.floor(t * 15) / 15;
// timeline of [time, expr, pose] for a figure; poses blend over 0.35 s, the face switches on the key
function act(keys, t) { let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
  const k = keys[i], prev = i ? keys[i - 1] : k, b = i ? E((t - k[0]) / 0.35) : 1; return { expr: k[1], pose: prev[2], pose2: k[2], pb: b }; }
function life(seed, t, talk) {                  // breathing, sway, blinks on the figure's own clock
  const r = rng(seed * 7919 + 3), per = 2.7 + r() * 1.5, off = r() * per, ph = (t + off) % per;
  const w = talk ? speakW(t) : 0;   // talking nod fades in/out with the line (never switches in one frame)
  return { sy: 1 + 0.009 * Math.sin(2.3 * t + seed), rot: 0.012 * Math.sin(2.1 * t + seed) * (1 - w) + w * (0.02 * Math.sin(7 * t) + 0.012 * Math.sin(11.3 * t)), blink: ph < 0.14 };
}
function speakW(t) { let w = 0; for (const k of ['l1', 'l3']) { const a = VO[k], b = VO[k] + TALK[k].length / 30; w = Math.max(w, Math.min(clamp((t - a + 0.1) / 0.25), clamp((b + 0.15 - t) / 0.25))); } return ease(w); }
function talkAt(t) { for (const k of ['l1', 'l3']) { const i = Math.floor((t - VO[k]) * 30); if (i >= 0 && i < TALK[k].length) return TALK[k][i]; } return 0; }
function fig(o, pal, seed, t) { const L = life(seed, t, true), F = host(o); F.T.sy = L.sy; F.T.rot = (o.rot || 0) + L.rot; return [F, pal]; }
function drawFig(c, F, pal, seed) { paintFig(c, F, pal, 'marker', { seed }); }

// ---------- the host's page ----------
const NUM = { x: 1150, y: 470, size: 168 };
function circlePts(cx, cy, rx, ry, seed) { const r = rng(seed), P = []; for (let i = 0; i <= 80; i++) { const a = -2.6 + i / 80 * Math.PI * 2.15; P.push([cx + Math.cos(a) * (rx + r() * 8), cy + Math.sin(a) * (ry + r() * 6)]); } return P; }
function strokePart(c, P, p, col, lw) { const n = Math.max(1, Math.floor(P.length * p)); c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < n; i++) c.lineTo(P[i][0], P[i][1]); c.stroke(); c.restore(); }
function pageHost(c, t) { const tc = twos(t);
  paperB(c, 2); spiral(c);
  for (const [sx, sy, s] of [[1650, 250, 1], [820, 230, 0.7], [1690, 760, 0.8]]) mshape(c, cc => { for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = (i % 2 ? 14 : 34) * s; i ? cc.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr) : cc.moveTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } cc.closePath(); }, PB.marigold, { seed: sx });
  // the number writes on at "$40,000", gets circled at "became", a company doodle at "company"
  const n = Math.floor(since(t, WT.forty, 0.28) * 7 + 0.001); if (n > 0) mtext(c, '$40,000'.slice(0, n), NUM.x - (7 - n) * 0, NUM.y, NUM.size, PB.teal, { seed: 3, lw: 5.5, align: 'left' === 'x' ? 'left' : 'center' });
  const cp = since(t, WT.became, 0.38); if (cp > 0) strokePart(c, circlePts(NUM.x, NUM.y - 60, 360, 140, 21), E(cp), PB.coral, 9);
  const dp = since(t, WT.company, 0.42); if (dp > 0) { const P = [[1090, 690], [1090, 625], [1140, 595], [1190, 625], [1190, 690], [1090, 690]];
    strokePart(c, P, E(dp), PB.ink, 5); if (dp > 0.6) { c.save(); c.globalAlpha = E((dp - 0.6) / 0.4); for (const [wx, wy] of [[1103, 632], [1153, 632], [1103, 660], [1153, 660]]) mshape(c, cc => cc.rect(wx, wy, 22, 20), PB.marigold, { seed: wx + wy, lw: 2.6, dx: 3, dy: 2 }); c.restore(); }
    const tp = pop(since(t, WT.company + 0.25, 0.3)); if (tp > 0) { c.save(); c.translate(1215, 676); c.scale(tp, tp); c.rotate(-0.05); mtext(c, 'A COMPANY', 0, 0, 42, null, { seed: 77, align: 'left' }); c.restore(); } }
  const hp = pop(since(t, WT.hey + 0.05, 0.3)); if (hp > 0 && t < WT.forty) { c.save(); c.translate(930, 300); c.rotate(-0.12); c.scale(hp, hp); mtext(c, 'HEY!', 0, 0, 96, PB.coral, { seed: 71, lw: 4 }); c.restore(); }
  c.save(); c.strokeStyle = PB.ink; c.lineWidth = 4; c.lineCap = 'round'; for (const [a, b, d, e] of [[820, 250, 846, 232], [826, 296, 856, 296], [820, 340, 846, 358]]) { if (hp > 0 && t < WT.forty) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); } } c.restore();
  mtext(c, 'ep. 1', 1500, 930, 44, null, { seed: 72 }); mshape(c, cc => { cc.moveTo(1445, 950); cc.lineTo(1560, 948); }, null, { seed: 73, lw: 3 });
  for (const [cx, cy] of [[300, 330], [1620, 700]]) { mshape(c, cc => cc.arc(cx, cy, 26, 0, 7), PB.marigold, { seed: cx, dx: 3, dy: 2, lw: 3 }); mtext(c, '$', cx, cy + 12, 32, null, { seed: cy }); }
  // the host: wave hello -> point at the number -> hands on hips
  const k = act([[0, 'smirk', 'hips'], [WT.hey - 0.05, 'excited', 'wave'], [WT.forty, 'grin', 'point'], [WT.company, 'smirk', 'hips']], tc);
  const wv = k.pose2 === 'wave' ? Math.sin(tc * 11) * 0.035 : 0;
  const [F, pal] = fig({ x: 540, y: 930, H: 640, ...k, look: 0.55, talk: talkAt(t) }, PB, 1, tc);
  if (wv) { POSE.wave2 = { l: POSE.wave.l, r: [POSE.wave.r[0] + wv, POSE.wave.r[1], 'open'] }; }
  shadowE(c, 540, 935, 150, 18, 0.12);
  const F2 = wv ? fig({ x: 540, y: 930, H: 640, ...k, pose2: k.pb >= 1 ? 'wave2' : k.pose2, look: 0.55, talk: talkAt(t) }, PB, 1, tc)[0] : F;
  drawFig(c, F2, pal, 5);
}

// ---------- the story room (a full-frame story shot: the host has stepped out) ----------
const DESK = [[1130, 260], [1400, 260]];
function roomBack(c) { paperB(c, 8); spiral(c);
  mshape(c, cc => cc.rect(80, 150, 1760, 590), '#CFEBDD', { seed: 21, dx: 9 });
  mshape(c, cc => { cc.moveTo(80, 740); cc.lineTo(1840, 740); cc.lineTo(1900, 930); cc.lineTo(20, 930); cc.closePath(); }, '#E3DAF2', { seed: 22 });
  mshape(c, cc => cc.rect(150, 230, 320, 270), PB.teal, { seed: 23 });
  c.save(); c.fillStyle = '#23706F'; for (const [bx, bw, bh] of [[160, 60, 90], [230, 50, 140], [290, 70, 70], [370, 50, 120], [420, 46, 60]]) c.fillRect(bx, 500 - bh, bw, bh); c.restore();
  mshape(c, cc => { cc.moveTo(310, 230); cc.lineTo(310, 500); cc.moveTo(150, 365); cc.lineTo(470, 365); }, null, { seed: 24 });
  mshape(c, cc => cc.rect(560, 215, 420, 260), '#FFFFFF', { seed: 25 });
  c.save(); c.lineCap = 'round'; c.lineWidth = 5; c.strokeStyle = PB.teal; c.beginPath(); c.rect(600, 260, 90, 64); c.moveTo(690, 292); c.lineTo(760, 292); c.stroke();
  c.strokeStyle = PB.coral; c.beginPath(); c.arc(800, 292, 38, 0, 7); c.stroke(); c.restore();
  for (let i = 0; i < 4; i++) mshape(c, cc => cc.rect(80 + (i % 2) * 26, 760 - i * 92, 170, 92), PB.coral, { seed: 30 + i });
  mshape(c, cc => { cc.moveTo(1760, 740); cc.lineTo(1830, 740); cc.lineTo(1820, 820); cc.lineTo(1770, 820); cc.closePath(); }, PB.coral, { seed: 40 });
  for (const [lx, ly, a] of [[1780, 690, -0.5], [1810, 680, 0.5], [1795, 650, 0]]) mshape(c, cc => cc.ellipse(lx, ly, 16, 42, a, 0, 7), PB.mint, { seed: lx });
}
function boardScribbles(c, t) {   // "one very busy whiteboard": new marks pile on from "busy"
  const marks = [[PB.lavender, [[610, 400], [700, 380], [790, 420], [900, 390]]], [PB.teal, [[830, 250], [940, 250], [940, 320], [830, 320], [830, 250]]], [PB.coral, [[620, 350], [660, 440], [700, 350], [740, 440]]],
    [PB.ink, [[760, 360], [860, 360]]], [PB.marigold, [[700, 230], [720, 270], [740, 230], [760, 270], [780, 230]]], [PB.coral, [[880, 430], [950, 430]]]];
  marks.forEach(([col, P], i) => { const p = since(t, WT.busy + i * 0.11, 0.16); if (p > 0) { const Q = []; for (let j = 0; j < P.length - 1; j++) for (let s = 0; s < 8; s++) Q.push([lerp(P[j][0], P[j + 1][0], s / 8), lerp(P[j][1], P[j + 1][1], s / 8)]); Q.push(P[P.length - 1]); strokePart(c, Q, p, col, 5); } });
  if (since(t, WT.white, 0.01) > 0) { const q = pop(since(t, WT.white, 0.3)); c.save(); c.translate(1020, 262); c.scale(q, q); mtext(c, '!!', 0, 0, 52, PB.coral, { seed: 61 }); c.restore(); }
  mtext(c, 'v1 ??', 900, 280, 40, null, { seed: 26 });
}
// the cast (built like the host): positions and acting per time
const REP = { x0: -140, x1: 420, t0: 4.75, t1: 6.15, H: 400, y: 915 };
function repX(t) { return lerp(REP.x0, REP.x1, clamp((t - REP.t0) / (REP.t1 - REP.t0))); }
function cast(c, t, opt = {}) { const tc = twos(t), out = {};
  const shoot = (k, o, seed) => { const L = life(seed, tc, false), [F, pal] = person(k, o); F.T.sy = L.sy; F.T.rot = (o.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...o, blink: true }).feats;
    shadowE(c, o.x, o.y + 4, 70, 10, 0.1); drawFig(c, F, pal, seed); };
  // founder at the whiteboard: points up at "whiteboard"
  const fk = act([[0, 'thinking', 'chin'], [WT.white - 0.12, 'excited', 'pointup']], tc);
  shoot('founder', { x: 1000, y: 900, H: 460, f: -1, ...fk, look: 0.5 }, 41);
  // reporter walks in with a box, on her steps (1.5 leg lengths a step, |sin| bob, small rock)
  if (tc >= REP.t0) { const x = repX(tc), moving = tc < REP.t1, ph = (x - REP.x0) / 180 * Math.PI, bob = moving ? -Math.abs(Math.sin(ph)) * 0.022 * REP.H : 0, rot = moving ? 0.035 * Math.sin(ph) : 0;
    const o = { x, y: REP.y + bob, H: REP.H, expr: 'smirk', pose: 'carry', look: 0.6, walk: moving ? ph : null, rot };
    shoot('reporter', o, 42);
    c.save(); c.translate(x, REP.y + bob); c.rotate(rot + life(42, tc).rot); mshape(c, cc => cc.rect(-68, -0.45 * REP.H - 48, 136, 96), '#D9B98A', { seed: 43 }); mshape(c, cc => { cc.moveTo(-68, -0.45 * REP.H - 22); cc.lineTo(68, -0.45 * REP.H - 22); }, null, { seed: 44 }); c.restore(); }
  // two typists (hands tap on twos)
  const tap = (s) => 0.012 * Math.max(0, Math.sin(tc * 23 + s));
  const ik = act([[0, 'thinking', 'type'], [WT.chairs + 0.35, 'cringe', 'cringe']], tc);
  shoot('engineer', { x: 1260, y: 880, H: 450, expr: 'thinking', pose: 'type', look: tc > WT.zero ? 0.9 : 0.1, tapL: tap(0), tapR: tap(1.7) }, 45);
  shoot('intern', { x: 1530, y: 880, H: 420, ...ik, look: tc > WT.zero ? 0.9 : -0.5, tapL: ik.pose2 === 'type' ? tap(0.8) : 0, tapR: ik.pose2 === 'type' ? tap(2.4) : 0 }, 46);
  for (const [dx, dw] of DESK) { mshape(c, cc => cc.rect(dx, 720, dw, 200), PB.marigold, { seed: dx });
    mshape(c, cc => { cc.moveTo(dx + 70, 718); cc.lineTo(dx + 81, 646); cc.lineTo(dx + 181, 646); cc.lineTo(dx + 191, 718); cc.closePath(); }, '#C9CED6', { seed: dx + 1 }); }
  mshape(c, cc => { cc.rect(1165, 668, 34, 46); }, '#FFFFFF', { seed: 49 });
  return out;
}
function storyMarks(c, t) {
  // "Year 1" tag types on (34 letters a second) with a pop
  const yn = Math.floor(since(t, WT.year, 6 / 34) * 6 + 0.001), yp = pop(since(t, WT.year, 0.3));
  if (yn > 0) { c.save(); c.translate(560, 192); c.scale(yp, yp); mtext(c, 'YEAR 1'.slice(0, yn), 0, 0, 58, null, { seed: 50, align: 'left' }); c.restore(); }
  // "four people": a number pops over each head
  const heads = [[1000, 380], [repX(twos(t)), 455], [1260, 410], [1530, 440]];
  heads.forEach(([hx, hy], i) => { const q = pop(since(t, WT.four + i * 0.15, 0.3)); if (q <= 0 || t > 6.75) return;
    c.save(); c.translate(hx, hy - 40); c.scale(q, q); mshape(c, cc => cc.arc(0, 0, 30, 0, 7), PB.marigold, { seed: 80 + i, dx: 3, dy: 2, lw: 3 }); mtext(c, String(i + 1), 0, 14, 40, null, { seed: 90 + i }); c.restore(); });
  // "two desks": the desks get looped in coral
  DESK.forEach(([dx, dw], i) => { const p = since(t, WT.two + i * 0.14, 0.3); if (p > 0 && t < 6.75) strokePart(c, circlePts(dx + dw / 2, 800, dw * 0.62, 105, 31 + i), E(p), PB.coral, 7); });
  // "zero chairs"
  const zp = pop(since(t, WT.chairs, 0.3)); if (zp > 0) { c.save(); c.translate(500, 830); c.rotate(-0.04); c.scale(zp, zp);
    c.save(); c.globalAlpha = 0.75; c.fillStyle = PB.lavender; c.beginPath(); wobble(c, [[-10, -44], [250, -50], [256, 14], [-14, 18], [-10, -44]], 9, 2); c.fill(); c.restore();
    mtext(c, 'CHAIRS: 0', 120, 0, 48, null, { seed: 95 }); c.restore(); }
}
function story(c, t, shot) { roomBack(c); boardScribbles(c, t); cast(c, t); storyMarks(c, t);
  if (shot === 's3') { const tc = twos(t), d = t - 8.6, s = springIn(d / 0.9 * 1.4);       // the host leans back in from the right edge
    const k = act([[0, 'deadpan', 'crossed'], [9.9, 'smirk', 'crossed']], tc);
    const [F, pal] = fig({ x: lerp(2160, 1800, s), y: 1130, H: 700, ...k, look: -0.6, talk: talkAt(t), rot: -0.05 }, PB, 3, tc); drawFig(c, F, pal, 9); }
}

// ---------- camera: [zoom, focus x, focus y] eased across each shot ----------
const CAM = { s1a: [[1.0, 960, 540], [1.035, 930, 535]], s1b: [[1.42, 900, 462], [1.46, 915, 455]], s2a: [[1.1, 900, 560], [1.13, 960, 555]],
  s2b: [[1.6, 830, 420], [1.64, 850, 412]], s3: [[1.0, 960, 540], [1.025, 990, 540]] };
function camAt(shot, t) { const s = SHOTS.find(x => x[0] === shot), [a, b] = CAM[shot], p = E((t - s[1]) / (s[2] - s[1]));
  let z = lerp(a[0], b[0], p), fx = lerp(a[1], b[1], p), fy = lerp(a[2], b[2], p); const hw = W / 2 / z, hh = H / 2 / z;
  fx = clamp(fx, hw, W - hw); fy = clamp(fy, hh, H - hh); return [z, fx, fy]; }
function world(c, shot, t) { const [z, fx, fy] = camAt(shot, t); c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-fx, -fy);
  if (shot[1] === '1') pageHost(c, t); else story(c, t, shot); c.restore(); }
// the page turn (the channel's change-of-place device): the host's page lifts from the right and flips over
function turn(c, t) { const p = E((t - 4.15) / 0.6), A = layer(), B = layer(); world(B.getContext('2d'), 's2a', 4.75); world(A.getContext('2d'), 's1b', Math.min(t, 4.15));
  c.drawImage(B, 0, 0); const xf = W + 120 - p * (W + 420), u = W + 120 - xf, sl = 70;
  c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(xf + sl, 0); c.lineTo(xf - sl, H); c.lineTo(0, H); c.closePath(); c.clip(); c.drawImage(A, 0, 0); c.restore();
  const g = c.createLinearGradient(xf - 0.5 * u, 0, xf, 0); g.addColorStop(0, '#E9DFCB'); g.addColorStop(0.7, '#FBF4E6'); g.addColorStop(1, '#D8CDB6');
  c.save(); c.beginPath(); c.moveTo(xf + sl, 0); c.lineTo(xf + sl - 0.5 * u, 0); c.quadraticCurveTo(xf - 0.55 * u, H / 2, xf - sl - 0.5 * u, H); c.lineTo(xf - sl, H); c.closePath();
  c.shadowColor = 'rgba(60,40,20,0.35)'; c.shadowBlur = 30; c.shadowOffsetX = -12; c.fillStyle = g; c.fill(); c.restore();
}
function counterB(c, t) { const sp = since(t, WT.forty + 0.1, 0.22), wn = Math.floor(since(t, WT.forty + 0.3, 7 / 28) * 7 + 0.001);
  mtext(c, '$0', 1700, 84, 50, null, { seed: 8 });
  if (sp > 0) { c.save(); c.strokeStyle = PB.coral; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(1660, 70); c.lineTo(lerp(1660, 1742, E(sp)), 66); c.stroke(); c.restore(); }
  if (wn > 0) { c.save(); c.globalAlpha = 0.7; c.fillStyle = PB.marigold; c.beginPath(); wobble(c, [[1560, 140], [1840, 132], [1846, 168], [1556, 174], [1560, 140]], 6, 2); c.fill(); c.restore();
    mtext(c, '$40,000'.slice(0, wn), 1700, 164, 58, null, { seed: 9 }); }
}
function frame(c, t) { const sh = SHOTS.find(s => t >= s[1] && t < s[2]) || SHOTS[SHOTS.length - 1];
  if (sh[0] === 'turn') turn(c, t); else world(c, sh[0], t); }
// motion blur: 4 subframes over half a frame, averaged; overlays (counter, subtitles) stay sharp on top
function draw(t) { BOIL = Math.floor(t * 15) % 3; const S = layer(), s = S.getContext('2d');
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  const cut = SHOTS.find(x => Math.abs(x[1] - t) < 1 / 60 && x[1] > 0);
  for (let i = 0; i < 4; i++) { const ts = t + i / 240; if (cut === undefined && SHOTS.some(x => x[1] > t && x[1] <= ts)) break;
    s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, W, H); frame(s, ts); X.globalAlpha = 1 / (i + 1); X.drawImage(S, 0, 0); }
  X.globalAlpha = 1; counterB(X, t); const sub = SUBS.find(x => t >= x[0] && t < x[1]); if (sub) subtitle(X, sub[2]);
}
// sound events (one per visible event, on its frame)
function events() { const ev = [];
  ev.push([WT.forty, 'marker-line', -8], [WT.forty + 0.3, 'marker-line', -12], [WT.became, 'marker-line', -9], [WT.company, 'marker-line', -10], [WT.company + 0.25, 'pop-explainer', -12]);
  ev.push([4.15, 'paper-page-big', -4], [WT.year, 'pop-explainer', -10]);
  for (let x = 180; x <= REP.x1 - REP.x0; x += 180) ev.push([REP.t0 + x / (REP.x1 - REP.x0) * (REP.t1 - REP.t0), 'wood-porch-step', -20]);
  for (let i = 0; i < 4; i++) ev.push([WT.four + i * 0.15, 'pop-bubble', -12]);
  ev.push([WT.two, 'marker-line', -10], [WT.two + 0.14, 'marker-line', -12]);
  ev.push([WT.busy, 'marker-line', -9], [WT.busy + 0.33, 'marker-line', -11], [WT.white, 'pop-explainer', -12]);
  ev.push([8.6, 'quick-swoosh-accent', -10], [WT.chairs, 'pop-explainer', -9]);
  return { events: ev, beds: [['keyboard-typing', 4.75, 6.75, -24], ['keyboard-typing', 8.6, END, -26], ['office-ambience', 4.75, END, -26]] };
}
