// Billion Counter kit B · stage.js: shots, camera, motion blur, page slide / page turn, the events list helpers and the
// page boot. A video page defines SHOTS, a frame(c, t) that draws the world, and calls drawVideo() from its draw(t).
// PIPELINE_HOST.md §6: every shot moves (2–4% push or slow pan, ease-in-out); 30 fps; 4 motion-blur subframes over half a
// frame; characters + line boil on twos (BOIL); hard cut inside a place, page slide (0.24 s) between places, page turn
// (0.6 s) at chapters. Active moves (handheld, roll, low/high angle, shake, whip, over-the-shoulder): drawShot + MOVE.

// ---------- shots + camera ----------
// SHOTS = [[id, start, end], ...]; the shot playing at t (the last one after the end)
const shotAt = (SHOTS, t) => SHOTS.find(s => t >= s[1] && t < s[2]) || SHOTS[SHOTS.length - 1];
// camera keys per shot: [[zoom, focus x, focus y] at the start, [...] at the end], eased across the shot, kept inside the page
function camAt(cam, s, t) { const [a, b] = cam, p = E((t - s[1]) / (s[2] - s[1]));
  let z = lerp(a[0], b[0], p), fx = lerp(a[1], b[1], p), fy = lerp(a[2], b[2], p); const hw = W / 2 / z, hh = H / 2 / z;
  fx = clamp(fx, hw, W - hw); fy = clamp(fy, hh, H - hh); return [z, fx, fy]; }
function withCam(c, [z, fx, fy], fn) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-fx, -fy); fn(c); c.restore(); }

// ---------- one video frame ----------
// o = { shots, frame(c, t), overlay(c, t) (ledger etc., sharp), subs: [[t0, t1, text], ...], sharp: ['slide', ...] (shots drawn once) }
// motion blur: 4 subframes over half a frame, averaged; no blur across a cut; overlays and subtitles stay sharp on top
// o.boil: the line boil { rate (re-rolls a second), amp }; BOIL_CALM for new pages (without it: the look test's 15 a second, full size)
function drawVideo(X, t, o) { return pooled(() => drawVideo_(X, t, o)); }
function drawVideo_(X, t, o) { const bo = o.boil || { rate: 15, amp: 1 }; BOIL = Math.floor(t * bo.rate) % 3; BOIL_AMP = bo.amp; const S = layer(), s = S.getContext('2d'), SH = o.shots;
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  const cut = SH.find(x => Math.abs(x[1] - t) < 1 / 60 && x[1] > 0), nsub = o.sharp && o.sharp.includes(shotAt(SH, t)[0]) ? 1 : 4;   // o.sharp: shots that blur themselves (pageSlide)
  for (let i = 0; i < nsub; i++) { const ts = t + i / 240; if (cut === undefined && SH.some(x => x[1] > t && x[1] <= ts)) break;
    s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, W, H); o.frame(s, ts); X.globalAlpha = 1 / (i + 1); X.drawImage(S, 0, 0); }
  X.globalAlpha = 1; if (o.overlay) o.overlay(X, t);
  const sub = (o.subs || []).find(x => t >= x[0] && t < x[1]); if (sub) subtitle(X, sub[2]);
}

// ---------- transitions ----------
// page turn (chapters, 0.6 s + SND.turn): the old page lifts from the right and flips over, showing the new page under it.
// p = 0..1 (already eased by the caller: E((t - t0) / 0.6)); drawOld / drawNew draw each page onto a fresh layer (new first).
function pageTurn(c, p, drawOld, drawNew) { const A = layer(), B = layer(); drawNew(B.getContext('2d')); drawOld(A.getContext('2d'));
  c.drawImage(B, 0, 0); const xf = W + 120 - p * (W + 420), u = W + 120 - xf, sl = 70;
  c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(xf + sl, 0); c.lineTo(xf - sl, H); c.lineTo(0, H); c.closePath(); c.clip(); c.drawImage(A, 0, 0); c.restore();
  const g = c.createLinearGradient(xf - 0.5 * u, 0, xf, 0); g.addColorStop(0, '#E9DFCB'); g.addColorStop(0.7, '#FBF4E6'); g.addColorStop(1, '#D8CDB6');
  c.save(); c.beginPath(); c.moveTo(xf + sl, 0); c.lineTo(xf + sl - 0.5 * u, 0); c.quadraticCurveTo(xf - 0.55 * u, H / 2, xf - sl - 0.5 * u, H); c.lineTo(xf - sl, H); c.closePath();
  c.shadowColor = 'rgba(60,40,20,0.35)'; c.shadowBlur = 30; c.shadowOffsetX = -12; c.fillStyle = g; c.fill(); c.restore();
}
// page slide (a change of place, 0.24 s ease-in-out + SND.slide 0.02 s before): the old page slides out left while the next
// slides in from the right, with a soft paper shadow on the incoming page's left edge. p = 0..1 raw (eased here). The move is
// ~8,000 px/s, too fast for drawVideo's 4 subframes (they strobe), so list the slide shot in drawVideo's o.sharp: the slide
// smears both pages itself over half a frame (12 copies).
function pageSlide(c, p, drawOld, drawNew) { const A = layer(), B = layer(); drawOld(A.getContext('2d')); drawNew(B.getContext('2d'));
  const N = 12, dp = 1 / 60 / 0.24;
  for (let i = 0; i < N; i++) { const e = E(Math.min(1, p + dp * i / N)), xo = -e * W, xn = W - e * W; c.globalAlpha = 1 / (i + 1);
    const T = layer(), q = T.getContext('2d'); q.drawImage(A, xo, 0);
    const g = q.createLinearGradient(xn - 40, 0, xn, 0); g.addColorStop(0, 'rgba(60,40,20,0)'); g.addColorStop(1, 'rgba(60,40,20,0.28)'); q.fillStyle = g; q.fillRect(xn - 40, 0, 40, H);
    q.drawImage(B, xn, 0); c.drawImage(T, 0, 0); }
  c.globalAlpha = 1; }

// ---------- camera kit: active moves (Finn; rules-2d STAGING "Camera": >= 40% of cuts active, never 4+ identical pushes) ----------
// A move is one shot's camera: { a: [zoom, focus x, focus y], b: [...], hand, roll, tilt, hits, whip, ots } (only a and b required).
//   hand   handheld drift, Finn's 1.5–4 (his 1280 px units; x1.5 here): hand*(sin 1.3t + .5 sin(2.9t+1)), hand*(sin(1.7t+2) + .5 sin 3.3t)
//   roll   a slight Dutch tilt in radians (0.01–0.03), eased in across the shot
//   tilt   low angle (> 0, looking up: the top of the room narrows) or high angle (< 0); 0.08–0.16 reads, past 0.2 warps
//   hits   impact shake: [[time, px], ...]; x = A e^(-8d) sin(61d), y = A e^(-8d) cos(47d), d = t - hit (MOTION.md)
//   whip   whip-pan in over the shot's first 0.2 s: 1 from the right, -1 from the left (Finn's whipIn; use SND.swoosh at the cut)
//   ots    over-the-shoulder: { key (CAST), side 'l'|'r', s } the back of a head and shoulder big in the near corner, soft
// The view never shows past the page: zoom rises just enough to cover hand, shake, roll and tilt.
const handAt = (h, t) => [1.5 * h * (Math.sin(t * 1.3) + 0.5 * Math.sin(t * 2.9 + 1)), 1.5 * h * (Math.sin(t * 1.7 + 2) + 0.5 * Math.sin(t * 3.3))];
function shakeAt(hits, t) { let x = 0, y = 0; for (const [t0, A] of hits || []) { const d = t - t0; if (d < 0 || d > 0.7) continue; const e = A * Math.exp(-8 * d); x += e * Math.sin(61 * d); y += e * Math.cos(47 * d); } return [x, y]; }
function shotCam(mv, s, t) { const p = E((t - s[1]) / (s[2] - s[1])), [hx, hy] = mv.hand ? handAt(mv.hand, t) : [0, 0], [sx, sy] = shakeAt(mv.hits, t);
  const rot = (mv.roll || 0) * p, tl = Math.abs(mv.tilt || 0), off = Math.hypot(hx, hy) + Math.max(0, ...(mv.hits || []).map(h => h[1])) * 1.1;
  const zmin = (1 + 2 * off / H) * (1 + Math.abs(rot) * (W + H) / H * 0.55) * (1 + tl * 0.5);
  const z = Math.max(zmin, lerp(mv.a[0], mv.b[0], p)); let fx = lerp(mv.a[1], mv.b[1], p), fy = lerp(mv.a[2], mv.b[2], p);
  const hw = W / 2 / z, hh = H / 2 / z; fx = clamp(fx, hw, W - hw); fy = clamp(fy, hh, H - hh);
  return { z, fx, fy, ox: hx + sx, oy: hy + sy, rot, tilt: mv.tilt || 0 }; }
// draw one shot: draw(c) paints the world in page coordinates; the camera, low/high angle, over-the-shoulder and whip go on top
function drawShot(c, mv, s, t, draw) { const k = shotCam(mv, s, t), amp = BOIL_AMP;   // the wobble is divided by the zoom, so a close-up boils no more on screen than a wide
  const paint = q => { q.save(); q.translate(W / 2 + k.ox, H / 2 + k.oy); q.rotate(k.rot); q.scale(k.z, k.z); q.translate(-k.fx, -k.fy); BOIL_AMP = amp / k.z; draw(q); BOIL_AMP = amp; q.restore(); };
  if (k.tilt) { const L = layer(); paint(L.getContext('2d')); keystone(c, L, k.tilt); } else paint(c);
  if (mv.ots) otsShoulder(c, mv.ots, t);
  const tc = t - s[1]; if (mv.whip && tc < 0.2) whipFx(c, 1 - tc / 0.2, mv.whip); }
// low / high angle: the frame redrawn in 54 horizontal bands, each scaled about the centre line; tilt > 0 narrows the top (looking up)
function keystone(c, src, tilt) { const N = 54, bh = H / N, base = 1 + Math.abs(tilt) * 0.5;
  for (let i = 0; i < N; i++) { const v = (i + 0.5) / N, sc = base + tilt * (v - 0.5), w = W * sc, y = i * bh;
    c.drawImage(src, 0, y, W, bh + 1, (W - w) / 2, y + (v - 0.5) * tilt * 40, w, bh + 1); } }
// over-the-shoulder: the back of a cast member's head and shoulder, large in the bottom corner, slightly soft (in front of the lens)
function otsShoulder(c, o, t) { const P = CAST[o.key] || CAST.founder, D = CASTDEF[o.key] || {}, f = o.side === 'r' ? -1 : 1, s = o.s || 1, x = o.side === 'r' ? W - 230 * s : 230 * s;
  const br = 0.006 * Math.sin(t * 2.3), y = H + 40 * s, hairC = D.hair === 'none' ? P.skin : (P.hair || P.skin), sd = 2400 + (o.side === 'r' ? 7 : 0);
  const L = layer(), q = L.getContext('2d'); q.translate(x, y); q.scale(s * (1 + br), s * (1 + br));
  mshape(q, p => { p.moveTo(-360 * f, 40); p.bezierCurveTo(-330 * f, -250, 330 * f, -250, 380 * f, 40); p.closePath(); }, P.top, { seed: sd, lw: 7 });   // shoulders
  mshape(q, p => p.ellipse(10 * f, -330, 170, 190, 0, 0, 7), P.skin, { seed: sd + 1, lw: 7 });                                                      // neck + head
  mshape(q, p => { p.ellipse(10 * f, -350, 178, 186, 0, 0, 7); }, hairC, { seed: sd + 2, lw: 7 });                                               // hair from behind
  if (D.hair === 'cap') mshape(q, p => p.ellipse(10 * f, -400, 186, 140, 0, Math.PI, 0), P.hat || PB.coral, { seed: sd + 3, lw: 7 });
  c.save(); c.filter = 'blur(3px)'; c.drawImage(L, 0, 0); c.restore(); }
// whip-pan: the frame smeared sideways and blurred; k = 1 at the cut falling to 0 (Finn's whip, 1280 -> 1920 px)
function whipFx(c, k, dir = 1) { const A = layer(), q = A.getContext('2d'); q.drawImage(c.canvas, 0, 0); const d = dir * k * k * 240;
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = `blur(${Math.round(k * 15)}px)`; c.drawImage(A, -d, 0); c.filter = 'none';
  for (let i = 1; i <= 5; i++) { c.globalAlpha = 0.16 * k; c.drawImage(A, -d * i / 5, 0); } c.restore(); }
// ready moves from one framing f = [z, fx, fy] (see frameOf in places.js); o.d (pan px), o.hand, o.tilt, o.hits, o.whip, o.ots override
const MOVE = {
  push:  (f, o = {}) => ({ a: f, b: [f[0] * 1.035, f[1], f[2]], ...o }),
  pull:  (f, o = {}) => ({ a: [f[0] * 1.035, f[1], f[2]], b: f, ...o }),
  pan:   (f, o = {}) => { const d = (o.d ?? 70) * (o.dir || 1); return { a: [f[0] * 1.02, f[1] - d / 2, f[2]], b: [f[0] * 1.02, f[1] + d / 2, f[2]], ...o }; },
  hand:  (f, o = {}) => ({ a: f, b: [f[0] * 1.015, f[1], f[2]], hand: 2.5, ...o }),
  low:   (f, o = {}) => ({ a: [f[0], f[1], f[2] + 30], b: [f[0] * 1.03, f[1], f[2] + 20], tilt: 0.12, ...o }),
  high:  (f, o = {}) => ({ a: [f[0], f[1], f[2] - 30], b: [f[0] * 1.03, f[1], f[2] - 20], tilt: -0.12, ...o }),
  whip:  (f, o = {}) => ({ a: f, b: [f[0] * 1.03, f[1], f[2]], whip: 1, ...o }),
  shake: (f, o = {}) => ({ a: f, b: [f[0] * 1.02, f[1], f[2]], hits: o.hits || [], ...o }),
  ots:   (f, o = {}) => ({ a: f, b: [f[0] * 1.03, f[1], f[2]], ots: { key: 'founder', side: 'l' }, ...o }),
};

// ---------- events list (sounds, one per visible event, on its frame) ----------
// events() returns { events: [[time, file, gain dB], ...], beds: [[file, t0, t1, gain dB], ...] }; files are in _shared/sound-pack/sfx
const SND = { write: 'marker-line', pop: 'pop-explainer', badge: 'pop-bubble', turn: 'paper-page-big', slide: 'paper-slide', swoosh: 'quick-swoosh-accent',
  stamp: 'stamp-thud', step: 'wood-porch-step', typing: 'keyboard-typing', office: 'office-ambience' };
// footsteps of a walk (walkAt in rig.js): one per stride along `dist` px between t0 and t1
function stepEvents(t0, t1, dist, o = {}) { const ev = [], st = o.stride || 180; for (let x = st; x <= dist; x += st) ev.push([t0 + x / dist * (t1 - t0), o.name || SND.step, o.gain ?? -20]); return ev; }

// ---------- page boot ----------
// call from the page: kitBoot() -> waits for the two system fonts, draws t from ?t=, sets window.READY for render.py
let X = null;
function kitBoot() { X = document.getElementById('c').getContext('2d');
  Promise.all([document.fonts.load('800 54px "Avenir Next"'), document.fonts.load('40px "Marker Felt"')]).then(() => { const q = new URLSearchParams(location.search); draw(+(q.get('t') || 0)); window.READY = true; }); }
