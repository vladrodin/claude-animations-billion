// Billion Counter kit B · paper.js: the sketchbook page and the marker painter (approved look, 25 Nov 2026).
// Fine-liner outline drawn twice a little off-register, re-rolled every BOIL step; marker fill offset from the line with streaks.
const PB = { ink: '#2B2B2B', legs: '#4A4A57', faceless: '#2E2B2A', scribble: '#121010', hat: '#2E8B8B', paper: '#FBF4E6', dot: '#E6D9C0', coral: '#F26B5B', marigold: '#F7B32B', teal: '#2E8B8B', lavender: '#9B8BC4', mint: '#8FD1B0',
  head: '#FBF4E6', suit: '#4A4A57', shirt: '#FBF4E6', tie: '#F7B32B', shoes: '#2E2E36', hand: '#3A3A46', mouth: '#B9473E', tongue: '#F29A8E', sweat: '#7FC8DD', steam: '#FBF4E6', pop: '#F26B5B',
  white: '#FFFFFF', shadow: '#2B2B2B', rim: '#FFFFFF',
  skin: '#F2B58F', hair: '#5A3B2E', top: '#9B8BC4', bottom: '#2E8B8B', eye: '#2B2B2B', blush: '#F28C7E', nose: '#E39C78', line: '#2B2B2B' };
// a story person's colours on top of the palette: { skin, hair, top, legs, shoes, tie, hat }
const castPal = (base, p) => ({ ...base, head: p.skin, hand: p.skin, hair: p.hair || base.hair, suit: p.top, legs: p.legs || p.top, shoes: p.shoes || base.shoes, tie: p.tie || base.tie, hat: p.hat || base.hat, shirt: p.shirt || '#FFFFFF' });
let BOIL = 0;   // line-boil step: hand-drawn lines re-roll their wobble each step (set by drawVideo; stills use 0)
let BOIL_AMP = 1;   // how far the lines wobble (1 = the look test; drawVideo's o.boil and drawShot's zoom set it)
const BOIL_CALM = { rate: 7.5, amp: 0.5 };   // owner, 26 Nov: "less jittery, it hurts the eye": half the wobble, re-rolled half as often

function streaks(c, fill, seed, box) { const r = rng(seed); c.save(); c.globalAlpha = 0.5; lines(c, -0.42, 11, 0, hexMix(fill, '#000000', 0.13), () => r() < 0.35 ? 1 + r() * 6 : 0, box); c.restore();
  c.save(); c.globalAlpha = 0.35; lines(c, -0.42, 23, 0, hexMix(fill, '#FFFFFF', 0.25), () => r() < 0.3 ? 2 + r() * 5 : 0, box); c.restore(); }
// pathRec (1 Dec, render speed): hands path() the real context through a recorder that forwards every call unchanged and
// notes the points of the known path calls in device pixels. box() = their bounds (curves by their control points, arcs and
// ellipses by a square of their largest radius: always at least the real shape), or null when the path did anything else
// (a transform, a property, an unknown call): then nothing is skipped.
function pathRec(c) { const m = c.getTransform(); let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, ok = true;
  const P = (x, y) => { const X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; };
  const sq = (x, y, r) => { P(x - r, y - r); P(x + r, y - r); P(x - r, y + r); P(x + r, y + r); };
  const note = { moveTo: (x, y) => P(x, y), lineTo: (x, y) => P(x, y), bezierCurveTo: (a, b, d, e, x, y) => { P(a, b); P(d, e); P(x, y); },
    quadraticCurveTo: (a, b, x, y) => { P(a, b); P(x, y); }, arcTo: (a, b, x, y) => { P(a, b); P(x, y); }, arc: (x, y, r) => sq(x, y, Math.abs(r)),
    ellipse: (x, y, rx, ry) => sq(x, y, Math.max(Math.abs(rx), Math.abs(ry))), rect: (x, y, w, h) => { P(x, y); P(x + w, y); P(x, y + h); P(x + w, y + h); },
    roundRect: (x, y, w, h) => { P(x, y); P(x + w, y); P(x, y + h); P(x + w, y + h); }, closePath: () => {}, beginPath: () => {} };
  const ctx = new Proxy(c, { get(t, k) { const v = t[k]; if (typeof v !== 'function') { ok = false; return v; }
      return (...a) => { if (note[k]) note[k](...a); else ok = false; return v.apply(t, a); }; },
    set(t, k, v) { ok = false; t[k] = v; return true; } });
  return { ctx, box: () => ok && x0 <= x1 ? [x0, y0, x1, y1] : null }; }
// a marker shape: offset streaky fill + a boiling double fine-liner. o: seed, dx, dy (fill offset), lw, ink, line:false
function mshape(c, path, fill, o = {}) {
  const r = rng((o.seed || 3) + BOIL * 101), dx = o.dx ?? 7, dy = o.dy ?? 5;
  if (fill) { c.save(); c.translate(dx, dy); c.beginPath(); const rb = pathRec(c); path(rb.ctx); c.fillStyle = fill; c.fill(); c.clip(); c.setTransform(1, 0, 0, 1, 0, 0); streaks(c, fill, o.seed || 3, rb.box()); c.restore(); }
  if (o.line !== false) for (let k = 0; k < 2; k++) { c.save(); c.translate((r() - 0.5) * 3 * BOIL_AMP, (r() - 0.5) * 3 * BOIL_AMP); c.beginPath(); path(c); c.strokeStyle = o.ink || PB.ink;
    c.lineWidth = (o.lw || 3.4) * (k ? 0.6 : 1); c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); c.restore(); }
}
// hand lettering in Marker Felt: optional offset fill colour, inked twice. o: seed, align, lw, passes, ink
function mtext(c, s, x, y, size, fill, o = {}) { const r = rng((o.seed || 5) + BOIL * 101); c.save(); c.font = `${size}px "Marker Felt"`; c.textAlign = o.align || 'center'; c.lineJoin = 'round';
  if (fill) { c.fillStyle = fill; c.fillText(s, x + size * 0.045, y + size * 0.035); }
  for (let k = 0; k < (o.passes ?? 2); k++) { c.strokeStyle = o.ink || PB.ink; c.lineWidth = (o.lw || size * 0.03) * (k ? 0.6 : 1); c.strokeText(s, x + (r() - 0.5) * 2.5 * BOIL_AMP, y + (r() - 0.5) * 2.5 * BOIL_AMP); }
  if (!fill) { c.fillStyle = o.ink || PB.ink; c.fillText(s, x, y); } c.restore(); }
// a hand-wobbled polyline (adds to the current path)
function wobble(c, pts, seed, amp = 2) { const r = rng(seed); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
  c.quadraticCurveTo((ax + bx) / 2 + (r() - 0.5) * amp * 3, (ay + by) / 2 + (r() - 0.5) * amp * 3, bx, by); } }
// the cream page: dot grid, paper grain, a darker gutter on the right; spiral binding on top
function paperB(c, seed = 1) { c.fillStyle = PB.paper; c.fillRect(0, 0, W, H); c.fillStyle = PB.dot; for (let y = 24; y < H; y += 48) for (let x = 24; x < W; x += 48) { c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill(); }
  grain(c, 26000, 'rgba(120,90,50,0.05)', seed, 1.4);
  const g = c.createLinearGradient(W - 140, 0, W, 0); g.addColorStop(0, 'rgba(120,90,50,0)'); g.addColorStop(1, 'rgba(120,90,50,0.12)'); c.fillStyle = g; c.fillRect(W - 140, 0, 140, H); }
function spiral(c) { for (let x = 80; x < W; x += 64) { c.save(); c.strokeStyle = '#8A8A92'; c.lineWidth = 5; c.beginPath(); c.ellipse(x, 10, 12, 22, 0, 0, 7); c.stroke(); c.restore(); } }
// SHADOW_COL (6 Dec, depth.js): the default contact-shadow colour; black as always, depth.js tints it warm only while it draws
var SHADOW_COL = '0,0,0';
const shadowE = (c, x, y, rx, ry, a = 0.25, col = SHADOW_COL) => { c.save(); c.fillStyle = `rgba(${col},${a})`; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); c.restore(); };
