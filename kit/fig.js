// CEO-STYLE FIGURE (19 Nov 2026). Look picked by the owner: round cream heads, flat vector plates, motion on twos (see denny-test/STYLE.md).
// Needs 2D/Heists/kit/flat.js loaded first (X, INK, clamp, lerp, ease, circ, ell, rr, fs, line).
// One continuous body, no pose swaps:
//   fig({x, y, s, f, rise, walk, lean, L, R, look, eyes, mouth, t, hair, hairCol, glasses, col, col2, legCol, holdR, sq})
//   x,y = between the feet on the floor. f = facing: -1 left, 0 front, 1 right.
//   rise = 0 seated (hips SEAT units above the feet), 1 standing; any value in between blends the whole body.
//   walk = true: feet step with the x position (no sliding). lean = forward lean in radians.
//   L, R = world targets for the left/right hand ([x,y]) or null to hang. holdR(x,y) draws a prop at the right hand.
//   elbow = 0..1 how far elbows bow out (front-facing people resting on a table: ~0.4). only:'arms' redraws just the arms (pass 2, over a table).
//   eyes: 'dot'|'wide'|'shut'|'down'; mouth: ''|'smile'|'talk'|'o'|'flat'; look: -1..1 eye/face turn (defaults to f).
const ONES = 1 / 12;
const twos = t => Math.floor(t * 12 + 1e-6) / 12;          // characters update 12 times a second
const FIG = { SEAT: 58, HIP: 100, THIGH: 52, SHIN: 52, TORSO: 86, R: 58, UARM: 38, FARM: 38, HEAD: '#f6f1e6' };
function ik2(ax, ay, bx, by, l1, l2, bend) {               // knee/elbow for a 2-bone limb, bend = +1/-1 which side
  const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01), base = Math.atan2(dy, dx);
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * Math.max(d, 0.01)), -1, 1));
  return [ax + Math.cos(base + a * bend) * l1, ay + Math.sin(base + a * bend) * l1];
}
function limb(ax, ay, jx, jy, bx, by, lw, col) { X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = lw; X.strokeStyle = col; X.beginPath(); X.moveTo(ax, ay); X.lineTo(jx, jy); X.lineTo(bx, by); X.stroke(); }
function fig(o) {
  const s = o.s || 1, f = o.f ?? 0, r = clamp(o.rise ?? 1), sq = o.sq || 1, side = f || 1, t = o.t || 0, front = f === 0;
  const sd = (o.seed || 0) + (o.col || '').length * 1.7;
  X.save(); X.translate(o.x, o.y); X.scale(s, s);
  const toL = (p) => p ? [(p[0] - o.x) / s, (p[1] - o.y) / s] : null;       // world -> local
  // walk cycle from the distance walked, so feet never slide
  const ph = o.walk ? (o.x / (120 * s)) * Math.PI * 2 : 0, bob = o.walk ? -3 * Math.abs(Math.cos(ph)) : 0;
  const hipY = lerp(-FIG.SEAT, -FIG.HIP, ease(r)) + bob + (o.drop || 0), hipX = front ? 0 : lerp(-24 * side, 0, ease(r));
  const lean = (o.lean || 0) * side;
  const body = o.only !== 'arms';
  // legs
  if (body) for (const k of [-1, 1]) {
    let fx = front ? k * 12 : k * 15, fy = 0;
    if (o.walk) { const a = ph + (k > 0 ? 0 : Math.PI); fx = Math.sin(a) * 24 * side; fy = -Math.max(0, Math.cos(a)) * 12; }
    const hx = hipX + (front ? k * 9 : k * 5);
    let kx, ky;
    if (front) { const mx = (hx + fx) / 2, my = (hipY + fy) / 2; kx = lerp(hx, mx, r); ky = lerp(hipY + 8, my, r); }   // seated front: thigh points at camera
    else[kx, ky] = ik2(hx, hipY, fx, fy - 4, FIG.THIGH, FIG.SHIN, -side);
    limb(hx, hipY, kx, ky, fx, fy - 4, 5.5, o.legCol || '#2b2f3a');
    ell(fx + (front ? 0 : 6 * side), fy - 4, 11, 6); fs(o.shoe || '#2a2a2a', 2.5);
  }
  // body
  if (body) { X.save(); X.translate(hipX, hipY); X.rotate(lean); X.scale(1 / Math.sqrt(sq), sq);
  const breathe = Math.sin(t * 2.2 + sd) * 1.2, bw = 62, bh = FIG.TORSO + breathe;
  rr(-bw / 2, -bh, bw, bh + 6, 22); fs(o.col || '#3d5a80');
  if (o.col2) { X.beginPath(); X.moveTo(-12, -bh + 2); X.lineTo(0, -bh + 28); X.lineTo(12, -bh + 2); X.closePath(); fs(o.col2, 2); }
  X.restore(); }
  const nx = hipX + Math.sin(lean) * FIG.TORSO * sq, ny = hipY - Math.cos(lean) * FIG.TORSO * sq;
  // arms
  for (const [k, tg] of [[-1, toL(o.L)], [1, toL(o.R)]]) {
    if (!body && !tg) continue; // seated pass-2: hanging arms stay BEHIND the desk, never poke through it!
    const sx = nx + (front ? k * 22 : k * 8 * side), sy = ny + 14;
    const hang = [sx + (front ? k * 10 : 6 * side + k * 6) + Math.sin(t * 1.3 + sd + k) * 1.5, sy + 70 + (o.walk ? 0 : 0)];
    if (o.walk && !tg) { const a = ph + (k > 0 ? Math.PI : 0); hang[0] = sx + Math.sin(a) * 20 * side; }
    const [hx, hy] = tg || hang;
    let [ex, ey] = ik2(sx, sy, hx, hy, FIG.UARM, FIG.FARM, front ? -k : side);
    if (o.elbow != null) { ex = lerp((sx + hx) / 2, ex, o.elbow); ey = lerp((sy + hy) / 2, ey, o.elbow); }
    const reach = Math.hypot(hx - sx, hy - sy), L2 = FIG.UARM + FIG.FARM, ux = reach > L2 ? sx + (hx - sx) * L2 / reach : hx, uy = reach > L2 ? sy + (hy - sy) * L2 / reach : hy;
    limb(sx, sy, ex, ey, ux, uy, 5.5, INK); circ(ux, uy, 8.5); fs(FIG.HEAD, 2.5);
    if (k === 1 && o.holdR) o.holdR(ux, uy);
  }
  if (!body) { X.restore(); return; }
  // head
  const R = FIG.R, hx = nx, hy = ny - R + 4, look = o.look ?? f, ex0 = look * 14, hc = o.hairCol || '#2a2a2a';
  X.save(); X.translate(hx, hy); X.rotate(lean * 0.4 + Math.sin(t * 0.8 + sd) * 0.03);
  if (o.hair === 'bob') { rr(-R - 6, -R - 4, 2 * R + 12, 2 * R - 4, 30); fs(hc); }
  circ(0, 0, R); fs(FIG.HEAD);
  if (o.hair === 'curly') for (let i = 0; i < 7; i++) { circ(-R * 0.8 + i * R * 0.27, -R * 0.78 + (i % 2) * 6, 17); fs(hc, 2); }
  else if (o.hair === 'bob') { X.beginPath(); X.arc(0, 0, R + 2, Math.PI, Math.PI * 2); X.lineTo(R + 2, -8); X.quadraticCurveTo(0, -R * 0.2, -R - 2, -8); fs(hc); }
  else { X.beginPath(); X.arc(0, 0, R, Math.PI * 1.05, Math.PI * 1.95); X.quadraticCurveTo(o.hair === 'side' ? 20 * side : 0, -R * 0.55, -R * 0.98, -10); fs(hc); }
  const blink = ((t + sd) % 3.3) < 0.1, e = blink && o.eyes !== 'wide' ? 'shut' : (o.eyes || 'dot');
  for (const k of [-1, 1]) { const x = ex0 + k * 18, y = -2;
    if (e === 'shut') line(x - 6, y, x + 6, y, 3);
    else if (e === 'wide') { circ(x, y, 9); fs('#fff', 2); circ(x + look * 2, y, 4); fs(INK, 0); }
    else if (e === 'down') { ell(x, y + 4, 4.5, 4); fs(INK, 0); }
    else { ell(x, y, 4.5, 6); fs(INK, 0); }
    if (o.glasses) { circ(x, y, 12); fs(null, 3); } }
  if (o.glasses) line(ex0 - 6, -2, ex0 + 6, -2, 3);
  const m = o.mouth || '', my = 26;
  if (m === 'smile') { X.beginPath(); X.arc(ex0, my - 8, 10, 0.2 * Math.PI, 0.8 * Math.PI); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); }
  if (m === 'flat') line(ex0 - 7, my, ex0 + 7, my, 3);
  if (m === 'o') { ell(ex0, my, 6, 8); fs('#5a2a2a', 2.5); }
  if (m === 'talk') { const h = 2 + 6 * Math.abs(Math.sin(t * 11 + sd)); ell(ex0, my, 7, h); fs('#5a2a2a', 2.5); }
  X.restore(); X.restore();
}
