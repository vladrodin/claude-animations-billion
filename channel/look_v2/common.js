// Billion Counter look v2: shared helpers for the three style mock-ups (25 Nov 2026). $0, all code.
// Every drawing function takes the 2D context first so it can draw to the screen or to an offscreen ink layer.
const W = 1920, H = 1080;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; }
function layer() { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }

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
// parallel lines over everything inside the current clip
function lines(c, ang, gap, lw, col, wFn) {
  const cs = Math.cos(ang), sn = Math.sin(ang), R = Math.hypot(W, H);
  c.strokeStyle = col; c.lineCap = 'butt';
  for (let d = -R; d < R; d += gap) {
    const cx = W / 2 - sn * d, cy = H / 2 + cs * d;
    c.lineWidth = wFn ? wFn(cx, cy) : lw;
    if (c.lineWidth <= 0.05) continue;
    c.beginPath(); c.moveTo(cx - cs * R, cy - sn * R); c.lineTo(cx + cs * R, cy + sn * R); c.stroke();
  }
}
function clipDo(c, pathFn, fn) { c.save(); c.beginPath(); pathFn(c); c.clip(); fn(); c.restore(); }
function rrect(c, x, y, w, h, r) { c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function grain(c, n, col, seed, size = 1.6) { const r = rng(seed); c.fillStyle = col; for (let i = 0; i < n; i++) c.fillRect(r() * W, r() * H, size * (0.5 + r()), size * (0.5 + r())); }

// Style D subtitle (channel rule, burned in): bold outline, no box, Avenir Next Heavy, 54 px at 1080p
function subtitle(c, text) {
  c.save(); c.font = '800 54px "Avenir Next"'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.lineJoin = 'round'; c.lineWidth = 11; c.strokeStyle = '#000'; c.strokeText(text, W / 2, 1012);
  c.fillStyle = '#fff'; c.fillText(text, W / 2, 1012); c.restore();
}
// typed text: shows the first n letters (for the look-test shots)
const typed = (s, n) => s.slice(0, Math.max(0, Math.floor(n)));
