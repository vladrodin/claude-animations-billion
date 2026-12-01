// Billion Counter kit B (Marker Sketchbook, host-led), shared by every episode. Moved from the approved look test (26 Nov 2026).
// core.js: frame size, maths, Finn's motion curves, offscreen layers, Style D subtitles. Load order: see README.md.
// Every drawing function takes the 2D context first so it can draw to the screen or to an offscreen layer.
const W = 1920, H = 1080;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; }
function newLayer() { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }
// 1 Dec 2026 (render speed): inside pooled() (drawVideo, grab_) layer() hands out the same canvases frame after frame, each
// reset() to a blank canvas with default state (exactly what a new canvas is), instead of making new 1920x1080 canvases every
// frame. Outside pooled() it makes a new canvas as before (anything that keeps a layer, e.g. a thumbnail, is unchanged).
const LAYER_POOL = []; let LAYER_I = 0, LAYER_DEPTH = 0;
function layer() { if (!LAYER_DEPTH) return newLayer(); let c = LAYER_POOL[LAYER_I];
  if (c) c.getContext('2d').reset(); else { c = newLayer(); LAYER_POOL.push(c); } LAYER_I++; return c; }
function pooled(fn) { LAYER_DEPTH++; try { return fn(); } finally { if (--LAYER_DEPTH === 0) LAYER_I = 0; } }

// two-bone IK: elbow/knee for a limb from (ax,ay) to (bx,by)
function ik2(ax, ay, bx, by, l1, l2, bend) {
  const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01), base = Math.atan2(dy, dx);
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * Math.max(d, .01)), -1, 1));
  return [ax + Math.cos(base + a * bend) * l1, ay + Math.sin(base + a * bend) * l1];
}
// capsule path (a limb segment with round ends) added to the current path
function capsule(c, ax, ay, bx, by, wa, wb) {
  const ang = Math.atan2(by - ay, bx - ax), nx = -Math.sin(ang), ny = Math.cos(ang);
  c.moveTo(ax + nx * wa, ay + ny * wa); c.lineTo(bx + nx * wb, by + ny * wb);
  c.arc(bx, by, wb, ang + Math.PI / 2, ang - Math.PI / 2, true);
  c.lineTo(ax - nx * wa, ay - ny * wa);
  c.arc(ax, ay, wa, ang - Math.PI / 2, ang + Math.PI / 2, true); c.closePath();
}
// parallel lines over everything inside the current clip. box (1 Dec, render speed): the clip's bounds in device pixels
// [x0, y0, x1, y1]; a line that cannot come within its width + 3 px of the box would draw nothing inside the clip, so it is
// skipped (wFn is still called for every line, so a seeded pattern keeps its sequence and every drawn line is the same).
function lines(c, ang, gap, lw, col, wFn, box) {
  const cs = Math.cos(ang), sn = Math.sin(ang), R = Math.hypot(W, H);
  let o0 = -Infinity, o1 = Infinity;
  // only with plain painting: a shadow, a filter (blur) or a blend mode other than source-over lets a line outside the box change
  // pixels inside it (or clear them), so then nothing is skipped
  const plain = c.globalCompositeOperation === 'source-over' && c.filter === 'none' && (c.shadowColor === 'rgba(0, 0, 0, 0)' || (!c.shadowBlur && !c.shadowOffsetX && !c.shadowOffsetY));
  if (box && plain) { const os = [[box[0], box[1]], [box[2], box[1]], [box[0], box[3]], [box[2], box[3]]].map(([x, y]) => -sn * (x - W / 2) + cs * (y - H / 2)); o0 = Math.min(...os); o1 = Math.max(...os); }
  c.strokeStyle = col; c.lineCap = 'butt';
  for (let d = -R; d < R; d += gap) {
    const cx = W / 2 - sn * d, cy = H / 2 + cs * d;
    c.lineWidth = wFn ? wFn(cx, cy) : lw;
    if (c.lineWidth <= 0.05) continue;
    if (d < o0 - c.lineWidth / 2 - 3 || d > o1 + c.lineWidth / 2 + 3) continue;
    c.beginPath(); c.moveTo(cx - cs * R, cy - sn * R); c.lineTo(cx + cs * R, cy + sn * R); c.stroke();
  }
}
function clipDo(c, pathFn, fn) { c.save(); c.beginPath(); pathFn(c); c.clip(); fn(); c.restore(); }
function rrect(c, x, y, w, h, r) { c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function grain(c, n, col, seed, size = 1.6) { const r = rng(seed); c.fillStyle = col; for (let i = 0; i < n; i++) c.fillRect(r() * W, r() * H, size * (0.5 + r()), size * (0.5 + r())); }
function hexMix(a, b, t) { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }

// Style D subtitle (channel rule, burned in): bold outline, no box, Avenir Next Heavy, 54 px at 1080p
function subtitle(c, text) {
  c.save(); c.font = '800 54px "Avenir Next"'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.lineJoin = 'round'; c.lineWidth = 11; c.strokeStyle = '#000'; c.strokeText(text, W / 2, 1012);
  c.fillStyle = '#fff'; c.fillText(text, W / 2, 1012); c.restore();
}
const typed = (s, n) => s.slice(0, Math.max(0, Math.floor(n)));

// ---------- time and Finn's motion curves (rules-2d/MOTION.md) ----------
const E = x => x < 0 ? 0 : x > 1 ? 1 : ease(x), since = (t, a, d = 1) => clamp((t - a) / d);           // eased 0..1, progress since a over d s
const pop = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.9 * Math.pow(p - 1, 3) + 1.9 * Math.pow(p - 1, 2);     // 0.3 s back-ease pop
const springIn = d => d <= 0 ? 0 : 1 - Math.exp(-6.5 * d) * Math.cos(13 * d);
const kick = d => d <= 0 ? 1 : 1 + 0.1 * Math.exp(-10 * d) * Math.cos(22 * d);                           // scale kick on impact
const shake = (d, A) => d <= 0 ? [0, 0] : [A * Math.exp(-8 * d) * Math.sin(61 * d), A * Math.exp(-8 * d) * Math.cos(47 * d)];
const twos = t => Math.floor(t * 15) / 15;                                                               // characters + line boil on twos

// ---------- layout recorder (checks.js layoutCheck, owner 27 Nov: "elements that overlap instead of being well laid out with some padding") ----------
// While LAYOUT is an array, every word overlay (cue, swipeLabel, header, the ledger) adds { kind, label, settled, box } with its box in
// screen pixels (the canvas transform applied). RENDER.labels === false makes those overlays draw nothing (to see what is under them).
// Both are off in normal drawing, so frames are unchanged.
var LAYOUT = null;
function layoutRec(c, kind, label, x0, y0, x1, y1, settled = true) { if (!LAYOUT) return; const m = c.getTransform(), P = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  LAYOUT.push({ kind, label, settled, box: [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))] }); }
const labelsHidden = () => typeof RENDER !== 'undefined' && RENDER && RENDER.labels === false;
