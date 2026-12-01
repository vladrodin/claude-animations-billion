// Billion Counter kit B · host_outside.js: the host presenting from OUTSIDE the scene (owner approved 26 Nov 2026; tests in
// tests/host_over (the five options) and tests/host_mix (A, B, C, E mixed, the worked example); PIPELINE_HOST.md §6b).
// The scene stays its own full wide view (zoom ~1.0); the host is a big paper cut-out over it with a soft shadow and the calm boil.
// Layouts: A corner (bottom corner over the wide scene), B pop-up (springs up from the bottom edge, sinks out, aside <= 4 s),
// C side tap (on one side, reaches in, taps one person, who jumps), E walk-on (walks in from the side, explains, walks out).
// D table (the scene as a table he leans on) was dropped. Load after places.js (it uses shotCam from stage.js).
//   hostOver(c, o, t, wins)        paint the host (hostFig options o, talk windows [[t0, t1], ...]) over the scene, screen coordinates
//   drawBig(c, F, H)               draw a figure bigger than scene size with the boil of a scene person (BOIL_AMP x min(1, 440 / H))
//   talkAt / talkWt(t, wins)       mouth opening / talk weight from talk windows (until the real voice drives the mouth)
//   atT(t0, keys)                  shift act() keys written from 0 to page time (not "at": places.js has at())
//   toScreen(mv, shot, t, px, py)  a point of the scene (page coordinates) -> the screen, for drawShot's camera
//   shoulderOf(o, side), aimAt(o, side, x, y, reach)   the shoulder point, and an arm target reaching toward a screen point
//   aimPose(name, o, side, [x, y], shape, reach)       a pose whose arm reaches toward a screen point (rebuilt each frame)
//   popUp(d, tIn, tOut)            B: 0..1 how far up (springs up at tIn, sinks out over 0.5 s at tOut)
//   walkOn(d, o)                   E: { x, f, hop, rot, moving } walking in from the side, standing, walking back out
//   tapBurst(c, t, t0, x, y)       C: six short ink strokes where a finger lands
// New poses: ledge, bigshow (one hand up beside the head, the other presenting), summon.
// Placement follows the focus (owner, 26 Nov): he comes in on the side with the most empty room, away from the focus, at a
// height where his head misses signs and people; his arm reaches toward the focus. Gate: coverCheck() (below) = 0 rows for
// every host shot before anything is shown.
// calm boil (kit session, 26 Nov): a figure drawn bigger than scene size boils no more than a scene person (H 440)
function drawBig(c, F, Hh) { const a0 = BOIL_AMP; BOIL_AMP = a0 * Math.min(1, 440 / Hh); drawFig(c, F, PB, 5); BOIL_AMP = a0; }
function talkAt(t, wins) { for (const [a, b] of wins) if (t >= a && t < b) { const tt = twos(t); return 0.2 + 0.55 * Math.abs(Math.sin(tt * 13.1) * Math.sin(tt * 4.7 + 1.3)); } return 0; }
function talkWt(t, wins) { let w = 0; for (const [a, b] of wins) w = Math.max(w, Math.min(clamp((t - a + 0.1) / 0.25), clamp((b + 0.15 - t) / 0.25))); return ease(w); }
const atT = (a, L) => L.map(k => k.length === 2 && typeof k[1] === 'number' ? [k[0] + a, k[1] + a] : [k[0] + a, ...k.slice(1)]);
const shoulderOf = (o, side) => [o.x + (o.f || 1) * (side === 'r' ? 1 : -1) * 0.112 * o.H, o.y - 0.596 * o.H + (o.hop || 0)];
function aimAt(o, side, tx, ty, reach = 0.27) { const f = o.f || 1, [sx, sy] = shoulderOf(o, side), dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1, L = Math.min(reach * o.H, d);
  return [f * dx / d * L / o.H, dy / d * L / o.H]; }
const aimPose = (name, o, side, pt, shape = 'point', reach) => { POSE[name] = { l: POSE.hang.l, r: POSE.hang.r }; POSE[name][side] = [...aimAt(o, side, pt[0], pt[1], reach), shape]; };
function hostOver(c, o, t, wins) { if (typeof RENDER !== 'undefined' && RENDER && !RENDER.host) return; const F = hostFig({ ...o, talk: o.talk ?? talkAt(t, wins) }, twos(t), 1, o.talkW ?? talkWt(t, wins)), L = layer();
  drawBig(L.getContext('2d'), F, o.H); LAST_HOST = L;   // o.talk / o.talkW: the real voice's mouth (mouthAt / talkW in rig.js), else the talk windows
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(40,28,18,0.38)'; c.shadowBlur = 34; c.shadowOffsetX = 16; c.shadowOffsetY = 12; c.drawImage(L, 0, 0); c.restore(); }
function toScreen(mv, s, t, px, py) { const k = shotCam(mv, s, t); return [W / 2 + k.ox + (px - k.fx) * k.z, H / 2 + k.oy + (py - k.fy) * k.z]; }
const popUp = (d, tIn, tOut) => d < tOut ? springIn(d - tIn) : 1 - E((d - tOut) / 0.5);
// o: { from (x off screen), to (x where he stands), inDur, outAt, outDur, H, face (f while standing) }
function walkOn(d, o) { const out = d > o.outAt, x = !out ? lerp(o.from, o.to, 1 - Math.pow(1 - clamp(d / o.inDur), 2)) : lerp(o.to, o.from, E((d - o.outAt) / o.outDur)),
  moving = d < o.inDur || (out && d < o.outAt + o.outDur), ph = x / 180 * Math.PI;
  return { x, f: out ? -o.face : o.face, moving, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * o.H : 0, rot: moving ? 0.03 * Math.sin(ph) : 0 }; }
function tapBurst(c, t, t0, x, y) { const db = t - t0; if (db <= 0 || db >= 0.45) return; const g = pop(db / 0.2), r0 = 30 * g, r1 = 30 + 38 * g;
  shoutLines(c, [0, 1, 2, 3, 4, 5].map(i => { const a = -2.6 + i * 0.42; return [x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1]; }), true, { lw: 6 }); }
POSE.ledge = { l: [-0.22, 0.0, 'open'], r: [0.22, 0.0, 'open'] };
POSE.bigshow = { l: [-0.1, -0.24, 'open'], r: [0.26, -0.1, 'open'] };
POSE.summon = { l: [-0.03, 0.28, 'fist'], r: [0.27, -0.06, 'open'] };

// ---------- the cover check: "the host covers something" (owner, 26 Nov: he appears where it makes sense for the shot's focus and
// never hides important elements). Pixel-exact: for each sampled moment it renders the shot several times with parts switched
// on and off, and measures how much of each important thing sits under the host's outline (his shadow does not count):
//   story people (each one alone): any of the head, or more than 12% of the body (a tap target may be touched on the body)
//   background people (walkers and standing extras, all together): more than 8 cells (1 cell = 4x4 px)
//   words in the world (signs, seals, screens: the place drawn with and without its words): more than 6 cells
//   keep boxes (a focus prop, page coordinates): more than 3% of the box
// A page opts in by drawing through RENDER: castOn(name) around each story person, placeO(o, noWords) for the place options,
// and hostOver (which skips the host when RENDER.host is false and keeps his layer in LAST_HOST).
let RENDER = null, LAST_HOST = null;
const R_ = () => RENDER || { host: true, cast: 'all', extras: true, words: true };
const castOn = n => { const c = R_().cast; return c === 'all' || c === n; };
const placeO = (o, noWords = {}) => { const r = R_(); return { ...o, ...(r.extras ? {} : { extras: false }), ...(r.words ? {} : noWords) }; };
const CW = 480, CH = 270;
function grab_(view, t, r) { return pooled(() => grab__(view, t, r)); }
function grab__(view, t, r) { RENDER = r; LAST_HOST = null; const L = layer(), q = L.getContext('2d'); view(q, t); RENDER = null;
  const S = document.createElement('canvas'); S.width = CW; S.height = CH; const s = S.getContext('2d');
  s.drawImage(L, 0, 0, CW, CH); const img = s.getImageData(0, 0, CW, CH).data; let host = null;
  if (LAST_HOST) { s.clearRect(0, 0, CW, CH); s.drawImage(LAST_HOST, 0, 0, CW, CH); host = s.getImageData(0, 0, CW, CH).data; }
  return { img, host }; }
const diff_ = (a, b) => { const m = new Uint8Array(CW * CH); for (let i = 0; i < m.length; i++) { const j = i * 4; m[i] = Math.abs(a[j] - b[j]) + Math.abs(a[j + 1] - b[j + 1]) + Math.abs(a[j + 2] - b[j + 2]) > 60 ? 1 : 0; } return m; };
// spec: { view(c, t), shot: [id, t0, t1], cast: [names], step (0.2 s), allow: [{ who, from, to }] (page times), keep: [[x0, y0, x1, y1, label]] page, mv }
function coverCheck(spec) { const out = [], step = spec.step || 0.2, base = { host: false, cast: 'none', extras: false, words: true };
  for (let t = spec.shot[1] + 0.05; t < spec.shot[2]; t += step) {
    const B0 = grab_(spec.view, t, base).img, H0 = grab_(spec.view, t, { ...base, host: true }).host; if (!H0) continue;
    const hm = i => H0[i * 4 + 3] > 128, bad = [];
    const cover = m => { let n = 0, tot = 0; for (let i = 0; i < m.length; i++) if (m[i]) { tot++; if (hm(i)) n++; } return [n, tot]; };
    const tx = diff_(B0, grab_(spec.view, t, { ...base, words: false }).img), [tn] = cover(tx); if (tn > 6) bad.push('words (' + tn + ' cells)');
    const ex = diff_(B0, grab_(spec.view, t, { ...base, extras: true }).img), [en] = cover(ex); if (en > 8) bad.push('a background person (' + en + ' cells)');
    for (const who of spec.cast || []) { const m = diff_(B0, grab_(spec.view, t, { ...base, cast: who }).img); let y0 = CH, y1 = 0;
      for (let i = 0; i < m.length; i++) if (m[i]) { const y = Math.floor(i / CW); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const yh = y0 + (y1 - y0) * 0.28; let hn = 0, bn = 0, bt = 0;
      for (let i = 0; i < m.length; i++) if (m[i]) { const y = Math.floor(i / CW); if (y <= yh) { if (hm(i)) hn++; } else { bt++; if (hm(i)) bn++; } }
      const allowed = (spec.allow || []).some(a => a.who === who && t >= a.from && t < a.to);
      if (hn > 2) bad.push(who + "'s head (" + hn + ' cells)'); else if (!allowed && bt && bn / bt > 0.12) bad.push(who + "'s body (" + Math.round(100 * bn / bt) + '%)'); }
    for (const [x0, y0, x1, y1, label] of spec.keep || []) { const [a, b] = toScreen(spec.mv, spec.shot, t, x0, y0), [c2, d] = toScreen(spec.mv, spec.shot, t, x1, y1); let n = 0, tot = 0;
      for (let y = Math.max(0, Math.floor(b / 4)); y < Math.min(CH, Math.ceil(d / 4)); y++) for (let x = Math.max(0, Math.floor(a / 4)); x < Math.min(CW, Math.ceil(c2 / 4)); x++) { tot++; if (hm(y * CW + x)) n++; }
      if (tot && n / tot > 0.03) bad.push(label + ' (' + Math.round(100 * n / tot) + '%)'); }
    if (bad.length) out.push([+t.toFixed(2), bad]); }
  return out; }
