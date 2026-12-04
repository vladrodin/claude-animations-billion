// Anthropic (vid4) thumbnail options, 27 Nov 2026. Drawn in code with the episode's marker kit (kit_b), pushed toward a poster:
// a big cropped foreground figure, one frozen story moment, dramatic light, a white sticker cut-out edge and a little colour split
// (the Historically lessons: one moment, one emotion, almost no words). No logos; SBF never shown; numbers from facts.json.
// drawThumb('A'|'B'|'C'|'D') on a 1920x1080 canvas; shoot.py saves PNGs.

// ---------- the episode cast (copied from host/p1/p1.js so the faces match the video) ----------
Object.assign(CAST, {
  dario: { skin: '#EBC1A0', hair: '#3B2A22', top: '#2F4A7A', legs: '#4A4A57' }, daniela: { skin: '#F0C6A8', hair: '#7A5236', top: '#9B8BC4', legs: '#4A4A57' } });
Object.assign(CAST, { sbf: { skin: '#2E2B2A', top: '#3A3A44', legs: '#3A3A44' } });
Object.assign(CASTDEF, { dario: { outfit: 'sweater', hair: 'curly', glasses: true }, daniela: { outfit: 'sweater', hair: 'long', build: 'petite' }, sbf: { outfit: 'suit', faceless: true, tie: false } });
// where a hand lands on screen / the pose that puts a hand on a screen point (rig.js geometry: shoulder = ys + 0.04 H, sx = B.sx H)
function shoulderL(o, side) { const H = o.H, B = BUILD[o.build || 'slim'], k = side === 'l' ? -1 : 1, r = 0.2 * H, cy = -H + r; return [k * B.sx * H, cy + r * 0.82 + 0.04 * H]; }
function poseFor(o, side, X, Y, hand = 'fist') { const [sx, sy] = shoulderL(o, side), a = o.rot || 0, dx = X - o.x, dy = Y - o.y;
  const lx = (dx * Math.cos(a) + dy * Math.sin(a)) / (o.f || 1), ly = -dx * Math.sin(a) + dy * Math.cos(a); return [(lx - sx) / o.H, (ly - sy) / o.H, hand]; }

// ---------- poster tools ----------
const X = () => document.getElementById('c').getContext('2d');
function tint(src, col) { const L = layer(), t = L.getContext('2d'); t.drawImage(src, 0, 0); t.globalCompositeOperation = 'source-in'; t.fillStyle = col; t.fillRect(0, 0, W, H); return L; }
// draws fn into a layer, then onto c with a white sticker edge (w px), an optional colour split and a soft drop shadow
function sticker(c, fn, o = {}) { const L = layer(), l = L.getContext('2d'); l.lineJoin = 'round'; fn(l);
  const w = o.w ?? 12;
  if (o.shadow !== false) { c.save(); c.globalAlpha = o.shadowA ?? 0.35; c.filter = `blur(${o.blur ?? 14}px)`; c.drawImage(tint(L, '#000'), o.sx ?? 14, o.sy ?? 18); c.restore(); }
  if (w > 0) { const Wt = tint(L, o.edge || '#FFFFFF'); for (let i = 0; i < 24; i++) c.drawImage(Wt, Math.cos(i / 24 * 6.283) * w, Math.sin(i / 24 * 6.283) * w); }
  if (o.split) { c.save(); c.globalAlpha = 0.85; c.drawImage(tint(L, o.split[0]), -o.split[2], 0); c.drawImage(tint(L, o.split[1]), o.split[2], 0); c.restore(); }
  c.drawImage(L, 0, 0); return L; }
function glow(c, x, y, r, col, a = 1) { c.save(); c.globalAlpha = a; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
function vgrad(c, stops) { const g = c.createLinearGradient(0, 0, 0, H); stops.forEach(([p, col]) => g.addColorStop(p, col)); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function vignette(c, a = 0.55, inner = 0.45) { const g = c.createRadialGradient(W / 2, H / 2, W * inner * 0.5, W / 2, H / 2, W * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,8,20,${a})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
// halftone dots, bigger toward (fx, fy) falloff; clipped by caller
function halftone(c, col, step = 22, fn = () => 0.5) { c.save(); c.fillStyle = col; for (let y = 0; y < H + step; y += step) for (let x = (y / step % 2) * step / 2; x < W + step; x += step) { const s = fn(x, y); if (s > 0.03) { c.beginPath(); c.arc(x, y, s * step * 0.5, 0, 7); c.fill(); } } c.restore(); }
// paper tooth over everything so it still feels like the sketchbook
function paperTooth(c, seed = 9, a = 0.06) { grain(c, 30000, `rgba(255,245,225,${a})`, seed, 1.6); grain(c, 20000, `rgba(60,40,20,${a})`, seed + 1, 1.4); }
// big hand lettering: thick ink outline, coloured fill, offset shadow
function poster(c, s, x, y, size, fill, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.font = `${size}px ${o.font || '"Marker Felt"'}`; c.textAlign = o.align || 'center'; c.lineJoin = 'round';
  c.fillStyle = o.shade || '#1A1626'; c.fillText(s, size * 0.05, size * 0.06);
  c.lineWidth = size * (o.lwk ?? 0.16); c.strokeStyle = o.ink || '#1A1626'; c.strokeText(s, 0, 0);
  c.fillStyle = fill; c.fillText(s, 0, 0);
  if (o.hi) { c.save(); c.globalAlpha = 0.35; c.fillStyle = '#FFFFFF'; c.fillText(s, -size * 0.02, -size * 0.025); c.restore(); c.fillStyle = fill; c.globalAlpha = 0.6; c.fillText(s, 0, size * 0.01); }
  c.restore(); }
function sparks(c, x, y, n, R, seed, cols = ['#FFE27A', '#FFFFFF', '#F7B32B']) { const r = rng(seed); c.save(); c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d0 = R * (0.2 + r() * 0.5), d1 = d0 + R * (0.15 + r() * 0.5); c.strokeStyle = cols[i % cols.length]; c.lineWidth = 3 + r() * 6;
    c.beginPath(); c.moveTo(x + Math.cos(a) * d0, y + Math.sin(a) * d0); c.lineTo(x + Math.cos(a) * d1, y + Math.sin(a) * d1); c.stroke(); } c.restore(); }
function bill(c, x, y, rot, s, seed) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => rrect(q, -70, -34, 140, 68, 6), '#9ED9A0', { seed, dx: 3, dy: 2, lw: 3 });
  mshape(c, q => q.ellipse(0, 0, 20, 22, 0, 0, 7), '#6CBF7A', { seed: seed + 1, dx: 1, dy: 1, lw: 2.4 }); mtext(c, '$', 0, 11, 30, null, { seed: seed + 2, passes: 1 }); c.restore(); }
// a figure at any size; the line boil scales down for big figures (as host_outside.js drawBig does)
function fig(c, k, o, seed = 11) { const a0 = BOIL_AMP; BOIL_AMP = Math.min(1, 440 / o.H);
  if (k === 'host') drawFig(c, host(o), PB, seed); else { const [F, pal] = person(k, o); drawFig(c, F, pal, seed); } BOIL_AMP = a0; }
// custom poses (hand targets per shoulder in units of H; screen-left arm first)
Object.assign(POSE, {
  yank:   { l: [0.2, 0.02, 'fist'], r: [0.12, 0.04, 'fist'] },                     // both fists on a lever in front, pulling back
  glass:  { l: [-0.03, 0.28, 'fist'], r: [-0.06, -0.12, 'fist'] },                // a magnifier up at his face
  lookup: { l: [-0.22, -0.05, 'open'], r: [0.24, -0.1, 'open'] },
  guard:  { l: [0.13, 0.12, 'fist'], r: [-0.13, 0.15, 'fist'] },
});

// ---------- props ----------
function leverBig(c, bx, by, tx, ty, s = 1) { // base at bx,by; knob at tx,ty
  mshape(c, q => rrect(q, bx - 150 * s, by - 20 * s, 300 * s, 90 * s, 14 * s), '#4A4A57', { seed: 501, dx: 4, dy: 3, lw: 5 });
  mshape(c, q => q.ellipse(bx, by - 10 * s, 60 * s, 30 * s, 0, 0, 7), '#8A8A92', { seed: 502, dx: 3, dy: 2, lw: 5 });
  mshape(c, q => capsule(q, bx, by - 10 * s, tx, ty, 22 * s, 18 * s), '#C9CED6', { seed: 503, dx: 4, dy: 3, lw: 5 });
  mshape(c, q => q.arc(tx, ty, 62 * s, 0, 7), '#F0453A', { seed: 504, dx: 5, dy: 4, lw: 6 });
  c.save(); c.globalAlpha = 0.55; c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(tx - 20 * s, ty - 24 * s, 20 * s, 12 * s, -0.6, 0, 7); c.fill(); c.restore(); }
function chatWindow(c, x, y, w, h, seed = 600) { mshape(c, q => rrect(q, x, y, w, h, 18), '#FFFFFF', { seed, lw: 5 });
  mshape(c, q => rrect(q, x, y, w, 56, 18), '#9B8BC4', { seed: seed + 1, dx: 3, dy: 2, lw: 5 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.arc(x + 30 + i * 30, y + 28, 8, 0, 7), '#FFFFFF', { seed: seed + 2 + i, dx: 0, dy: 0, lw: 2.4 });
  [[x + 28, y + 90, w * 0.55, '#8FD1B0'], [x + w - 28 - w * 0.45, y + 150, w * 0.45, '#D9EEF3'], [x + 28, y + 210, w * 0.4, '#8FD1B0']].forEach(([bx, by, bw, col], i) => {
    if (by + 40 < y + h) mshape(c, q => rrect(q, bx, by, bw, 40, 16), col, { seed: seed + 6 + i, dx: 2, dy: 1, lw: 3 }); }); }
function padlockBig(c, x, y, s, seed = 620) {
  mshape(c, q => { q.moveTo(x - 42 * s, y - 10 * s); q.lineTo(x - 42 * s, y - 60 * s); q.arc(x, y - 60 * s, 42 * s, Math.PI, 0); q.lineTo(x + 42 * s, y - 10 * s); }, null, { seed, lw: 18 * s });
  mshape(c, q => { q.moveTo(x - 42 * s, y - 10 * s); q.lineTo(x - 42 * s, y - 60 * s); q.arc(x, y - 60 * s, 42 * s, Math.PI, 0); q.lineTo(x + 42 * s, y - 10 * s); }, null, { seed: seed + 9, lw: 9 * s, ink: '#B8BEC8' });
  mshape(c, q => rrect(q, x - 70 * s, y - 24 * s, 140 * s, 112 * s, 14 * s), '#F7B32B', { seed: seed + 1, dx: 4, dy: 3, lw: 6 });
  mshape(c, q => { q.arc(x, y + 22 * s, 13 * s, 0, 7); q.moveTo(x, y + 30 * s); q.lineTo(x, y + 60 * s); }, null, { seed: seed + 2, lw: 8 * s }); }
function chain(c, P, seed, s = 1) { for (let i = 0; i < P.length; i++) { const [x, y, a] = P[i];
  c.save(); c.translate(x, y); c.rotate(a + (i % 2) * 0); mshape(c, q => { q.ellipse(0, 0, 30 * s, i % 2 ? 9 * s : 16 * s, 0, 0, 7); }, null, { seed: seed + i, lw: 7 * s, ink: '#2B2B2B' });
  mshape(c, q => { q.ellipse(0, 0, 30 * s, i % 2 ? 9 * s : 16 * s, 0, 0, 7); }, null, { seed: seed + 40 + i, lw: 3 * s, ink: '#C9CED6' }); c.restore(); } }
function chainLine(x0, y0, x1, y1, n) { const a = Math.atan2(y1 - y0, x1 - x0), P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([lerp(x0, x1, u), lerp(y0, y1, u) + Math.sin(u * Math.PI) * 30, a]); } return P; }
function coinPile(c, cx, base, w, h, seed) { const r = rng(seed); // a mountain of coins and bills
  mshape(c, q => { q.moveTo(cx - w, base); q.quadraticCurveTo(cx - w * 0.5, base - h * 0.9, cx, base - h); q.quadraticCurveTo(cx + w * 0.5, base - h * 0.9, cx + w, base); q.closePath(); }, '#F2BE3A', { seed, dx: 6, dy: 4, lw: 6 });
  for (let i = 0; i < 70; i++) { const u = r() * 2 - 1, yy = base - h * (1 - u * u) * r() * 0.95, xx = cx + u * w * 0.92; if (yy > base - 10) continue;
    const s = 0.7 + r() * 0.5; if (r() < 0.25) bill(c, xx, yy, (r() - 0.5) * 1.2, 0.6 * s, seed + 100 + i);
    else { mshape(c, q => q.ellipse(xx, yy, 34 * s, 16 * s, (r() - 0.5) * 0.5, 0, 7), r() < 0.5 ? '#FFD45C' : '#F7B32B', { seed: seed + 200 + i, dx: 2, dy: 2, lw: 3.4 }); } } }
function priceTag(c, x, y, w, h, rot, seed = 700, col = '#FFF3D6') { c.save(); c.translate(x, y); c.rotate(rot);
  mshape(c, q => { q.moveTo(-w / 2 + 70, -h / 2); q.lineTo(w / 2, -h / 2); q.lineTo(w / 2, h / 2); q.lineTo(-w / 2 + 70, h / 2); q.lineTo(-w / 2, 0); q.closePath(); }, col, { seed, dx: 6, dy: 5, lw: 7 });
  mshape(c, q => q.arc(-w / 2 + 62, 0, 20, 0, 7), '#3B2A22', { seed: seed + 1, dx: 0, dy: 0, lw: 5 });
  mshape(c, q => q.arc(-w / 2 + 62, 0, 30, 0, 7), null, { seed: seed + 2, lw: 4 }); c.restore(); }
function scribbleThrough(c, x0, y, x1, seed, col = '#E0352B', lw = 9) { const r = rng(seed); c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y + 4);
  for (let x = x0; x < x1; x += 26) c.lineTo(x + 13, y - 10 + r() * 6), c.lineTo(x + 26, y + 10 + r() * 6); c.stroke(); c.restore(); }
function magnifier(c, x, y, R, ang, seed = 800) { const hx = x + Math.cos(ang) * R * 1.05, hy = y + Math.sin(ang) * R * 1.05;
  mshape(c, q => capsule(q, hx, hy, hx + Math.cos(ang) * R * 1.3, hy + Math.sin(ang) * R * 1.3, R * 0.17, R * 0.2), '#7A4A2A', { seed, dx: 4, dy: 3, lw: 6 });
  mshape(c, q => { q.arc(x, y, R * 1.08, 0, 7); q.moveTo(x + R * 0.92, y); q.arc(x, y, R * 0.92, 0, 7, true); }, '#2E2B2A', { seed: seed + 1, dx: 2, dy: 2, lw: 5 }); }
function pinCard(c, x, y, w, h, rot, seed, inner) { c.save(); c.translate(x, y); c.rotate(rot);
  c.save(); c.globalAlpha = 0.3; c.fillStyle = '#000'; c.filter = 'blur(8px)'; c.fillRect(-w / 2 + 10, -h / 2 + 14, w, h); c.restore();
  mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#FFFDF6', { seed, dx: 0, dy: 0, lw: 4 });
  c.save(); c.beginPath(); c.rect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 70); c.clip(); inner(c, w - 32, h - 70); c.restore();
  mshape(c, q => q.rect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 70), null, { seed: seed + 3, lw: 3 });
  mshape(c, q => q.arc(0, -h / 2 + 6, 13, 0, 7), '#E0352B', { seed: seed + 4, dx: 1, dy: 1, lw: 3 }); c.restore(); }

// ---------- layout check (owner, 27 Nov: "elements overlap, not centered, not ergonomic") ----------
// Each option registers the boxes of its key elements. LAYOUT() reports: a box outside the 56 px safe margin, a key element in
// YouTube's timestamp corner (bottom-right 250x110), and two boxes that overlap without being listed as allowed to touch.
const SAFE = 56, STAMP = [1920 - 250, 1080 - 110, 1920, 1080];
let BOXES = [], BOXDX = 0, PADROWS = [];   // BOXDX: the scene's sideways shift, so the layout check sees where things really are
const box = (name, x0, y0, x1, y1, o = {}) => BOXES.push({ name, b: [x0 + BOXDX, y0, x1 + BOXDX, y1], ...o });   // o.edge: may bleed off the frame; o.touch: [names]; o.stamp: may sit in the corner
const ov = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
function LAYOUT() { const rows = [];
  for (const e of BOXES) { const [x0, y0, x1, y1] = e.b;
    if (!e.edge && (x0 < SAFE || y0 < SAFE || x1 > W - SAFE || y1 > H - SAFE)) rows.push(`${e.name}: outside the safe margin [${e.b.map(Math.round)}]`);
    if (!e.stamp && ov(e.b, STAMP) > 0) rows.push(`${e.name}: in the timestamp corner`); }
  for (let i = 0; i < BOXES.length; i++) for (let j = i + 1; j < BOXES.length; j++) { const a = BOXES[i], b = BOXES[j];
    if ((a.touch || []).includes(b.name) || (b.touch || []).includes(a.name)) continue;
    if (ov(a.b, b.b) > 0) rows.push(`${a.name} overlaps ${b.name}`); }
  return rows; }
function centreOf(name) { const e = BOXES.find(b => b.name === name); return [(e.b[0] + e.b[2]) / 2, (e.b[1] + e.b[3]) / 2]; }
function fitSize(c, txt, maxW, size) { c.font = `${size}px "Marker Felt"`; const w = c.measureText(txt).width * 1.08; return w > maxW ? Math.floor(size * maxW / w) : size; }
function radial(c, x, y, R, stops) { const g = c.createRadialGradient(x, y, 0, x, y, R); stops.forEach(([p, col]) => g.addColorStop(p, col)); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function rays(c, x, y, n, col, a, seed) { const r = rng(seed); c.save(); c.globalAlpha = a; c.fillStyle = col; for (let i = 0; i < n; i++) { const t = i / n * 6.283 + r() * 0.1, s = 0.05 + r() * 0.04;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(t) * 2600, y + Math.sin(t) * 2600); c.lineTo(x + Math.cos(t + s) * 2600, y + Math.sin(t + s) * 2600); c.fill(); } c.restore(); }
const SPLIT = ['#FF3D8B', '#2EE6FF', 5];
let V = 1;   // colour variant of an option (A1, A2, A3 ...), set by drawThumb
// a figure's head box on screen (rig.js: r = 0.2 H, head centre at y - 0.8 H, rotated about the feet)
function headBox(o, pad = 0) { const r = 0.2 * o.H, a = o.rot || 0, d = 0.8 * o.H, hx = o.x + Math.sin(a) * d, hy = o.y - Math.cos(a) * d, k = (o.hair === 'curly' || CASTDEF[o.k]?.hair === 'curly') ? 1.22 : 1.08;
  return [hx - r * k - pad, hy - r * k - pad, hx + r * k + pad, hy + r * 1.02 + pad]; }

// ================= A · THE BRAKE: he pulls the brake, the price rockets anyway =================
// grid: Dario + lever in the left half, the rocket line on the right third line, the price label in the clear right column
function thumbA(c) {
  const SUN = [1390, 70];
  const K = ({ 1: { plate: '#0E1D3D', two: '#FFD54A', tril: '#FFFFFF', vig: 0.35 },            // navy into an orange-yellow burst
               2: { plate: '#0E1D3D', two: '#FFD54A', tril: '#FFFFFF', vig: 0.12 },            // yellow pop: flat hot yellow, orange rays
               3: { plate: '#E8322B', two: '#FFFFFF', tril: '#FFFFFF', vig: 0.5 } })[V];          // noir: black, the green line is the only light
  if (V === 1) { c.fillStyle = '#0E1D3D'; c.fillRect(0, 0, W, H);
    radial(c, SUN[0], SUN[1], 1500, [[0, '#FFF6CF'], [0.16, '#FFD54A'], [0.38, '#FF8F2E'], [0.6, '#D8343F'], [0.82, '#3A1F4F'], [1, '#0E1D3D']]);
    rays(c, SUN[0], SUN[1], 26, '#FFF6CF', 0.16, 31);
    clipDo(c, q => q.rect(0, 0, W, H), () => halftone(c, 'rgba(14,29,61,0.35)', 24, (x, y) => clamp(Math.hypot(x - SUN[0], y - SUN[1]) / 1500 - 0.35) * 1.4)); }
  if (V === 2) { c.fillStyle = '#FFC21A'; c.fillRect(0, 0, W, H); radial(c, SUN[0], SUN[1], 1300, [[0, '#FFFBE6'], [0.3, '#FFE066'], [1, '#FFB000']]);
    rays(c, SUN[0], SUN[1], 26, '#FF8A00', 0.28, 31);
    clipDo(c, q => q.rect(0, 0, W, H), () => halftone(c, 'rgba(230,90,0,0.35)', 24, (x, y) => clamp(Math.hypot(x - SUN[0], y - SUN[1]) / 1500 - 0.3) * 1.3)); }
  if (V === 3) { c.fillStyle = '#06070D'; c.fillRect(0, 0, W, H); radial(c, SUN[0], SUN[1], 1250, [[0, '#B8FFD6'], [0.12, '#2FD36F'], [0.4, '#0B3D24'], [1, '#06070D']]);
    rays(c, SUN[0], SUN[1], 26, '#7DFFB0', 0.1, 31);
    clipDo(c, q => q.rect(0, 0, W, H), () => halftone(c, 'rgba(40,220,120,0.12)', 24, (x, y) => clamp(1 - Math.hypot(x - SUN[0], y - SUN[1]) / 1400) * 1.1)); }
  // the price line: low jogs, then nearly straight up out of the top (right third line, x ~1280-1400)
  const P = [[1240, 975], [1280, 925], [1310, 948], [1335, 830], [1360, 852], [1378, 640], [1392, 420], [1402, 200], [1408, -60]];
  sticker(c, l => { l.strokeStyle = '#0E1D3D'; l.lineWidth = 70; l.lineCap = 'round'; l.lineJoin = 'round'; l.beginPath(); wobble(l, P, 4, 1); l.stroke();
    l.strokeStyle = '#3DFF8A'; l.lineWidth = 46; l.beginPath(); wobble(l, P, 4, 1); l.stroke();
    l.strokeStyle = 'rgba(255,255,255,0.65)'; l.lineWidth = 10; l.beginPath(); wobble(l, P.map(([x, y]) => [x - 9, y - 4]), 4, 1); l.stroke(); }, { w: 10, split: SPLIT });
  box('line', 1205, -60, 1445, 1010, { edge: true });
  sparks(c, SUN[0], 150, 30, 250, 5, ['#FFFFFF', '#FFF2A8', '#FFD54A']);
  // bills only around the top of the line, clear of the label
  [[1190, 190, -0.45], [1600, 160, 0.35], [1175, 410, 0.5], [1620, 345, -0.25]].forEach(([x, y, a], i) => { sticker(c, l => bill(l, x, y, a, 1.1, 900 + i * 10), { w: 6, shadowA: 0.25 });
    box('bill' + i, x - 85, y - 55, x + 85, y + 55, { touch: ['line'] }); });
  // the label: dark plate, white + yellow type (two lines, centred in the right column, 100+ px from the line)
  const LB = [1480, 470, 1850, 720];
  sticker(c, l => { l.save(); l.translate((LB[0] + LB[2]) / 2, (LB[1] + LB[3]) / 2); l.rotate(-0.05); mshape(l, q => rrect(q, -185, -125, 370, 250, 26), K.plate, { seed: 77, dx: 6, dy: 5, lw: 7 }); l.restore();
    poster(l, '$2', 1665, 600, 150, K.two, { rot: -0.05, lwk: 0.1 }); poster(l, 'TRILLION', 1665, 688, 76, K.tril, { rot: -0.05, lwk: 0.12 }); }, { w: 12 });
  box('label', ...LB);
  // Dario on the brake: whole head in frame (left third), right fist on the knob, the lever base and its plate fully visible
  const D = { k: 'dario', x: 505, y: 1345, H: 1100, f: 1, expr: 'cringe', look: 0.9, rot: -0.08 }, KN = [800, 700], BASE = [990, 930];
  POSE.yankA = { l: [0.11, 0.07, 'fist'], r: poseFor(D, 'r', KN[0] - 8, KN[1] + 8) };
  sticker(c, l => { leverBig(l, BASE[0], BASE[1] - 40, KN[0], KN[1], 1.15);
    fig(l, 'dario', { ...D, pose: 'yankA' }, 21); }, { w: 14, split: SPLIT });
  sticker(c, l => { l.save(); l.translate(BASE[0], BASE[1] + 30); mshape(l, q => rrect(q, -130, -36, 260, 72, 12), '#FFD54A', { seed: 505, dx: 3, dy: 2, lw: 5 }); mtext(l, 'BRAKE', 0, 18, 52, null, { seed: 506 }); l.restore(); }, { w: 8 });
  box('dario', ...headBox(D)); box('lever', 700, 600, 1150, 900, { touch: ['dario', 'plate'] }); box('plate', BASE[0] - 140, BASE[1] - 10, BASE[0] + 140, BASE[1] + 72);
  // pull marks off the knob's back
  c.save(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 9; c.lineCap = 'round'; for (const [x0, y0, x1, y1] of [[885, 600, 940, 555], [905, 660, 975, 640]]) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } c.restore();
  vignette(c, K.vig); paperTooth(c, 3, 0.04);
}

// ================= B · THE PRICE TAG: every price crossed out, the last one huge =================
// grid: host in the left third (head fully in), the tag centred in the right two-thirds; deep teal behind the cream tag
function thumbB(c) {
  const K = ({ 1: { bg: ['#2FA3A0', '#17666E', '#0A2E38'], ray: '#BFF5EC', dot: 'rgba(4,24,30,0.4)', tag: '#FFF3D6', num: '#16B35A', str: '#0A2E38' },   // deep teal, cream tag
               2: { bg: ['#FF5A3C', '#C41E2A', '#5E0A14'], ray: '#FFD9CF', dot: 'rgba(60,0,10,0.4)', tag: '#FFF3D6', num: '#0FA04E', str: '#5E0A14' },  // hot red behind the green number
               3: { bg: ['#5A48E0', '#2D2290', '#120C3A'], ray: '#D9D2FF', dot: 'rgba(8,4,40,0.45)', tag: '#FFD54A', num: '#0B6B34', str: '#120C3A' } })[V];  // royal blue, yellow tag
  c.fillStyle = K.bg[2]; c.fillRect(0, 0, W, H);
  radial(c, 1260, 540, 1150, [[0, K.bg[0]], [0.45, K.bg[1]], [1, K.bg[2]]]);
  rays(c, 1260, 540, 24, K.ray, 0.12, 41);
  clipDo(c, q => q.rect(0, 0, W, H), () => halftone(c, K.dot, 24, (x, y) => clamp(Math.hypot(x - 1260, y - 540) / 1100 - 0.3) * 1.3));
  const TG = { x: 1275, y: 545, w: 940, h: 700, rot: -0.04 };
  sticker(c, l => { l.save(); l.strokeStyle = K.str; l.lineWidth = 8; l.beginPath(); l.moveTo(930, -20); l.quadraticCurveTo(900, 300, 845, 560); l.stroke(); l.restore();
    priceTag(l, TG.x, TG.y, TG.w, TG.h, TG.rot, 710, K.tag);
    l.save(); l.translate(TG.x + 40, TG.y); l.rotate(TG.rot);   // writing area: x -400..+400 (the hole end is on the left)
    const old = ['$5B', '$18B', '$61.5B', '$183B', '$350B', '$965B'];
    old.forEach((s, i) => { const xx = -240 + (i % 3) * 240, yy = -205 + Math.floor(i / 3) * 105; mtext(l, s, xx, yy, 68, null, { seed: 720 + i, ink: '#4A4A57' }); l.save(); l.strokeStyle = '#E8322B'; l.lineWidth = 9; l.lineCap = 'round'; l.beginPath(); l.moveTo(xx - 95, yy - 16); l.lineTo(xx + 95, yy - 30); l.stroke(); l.restore(); });
    { const g1 = 24, s1 = 290, s2 = fitSize(l, 'TRILLION', 400 - 0 - 30, 120); l.font = `${s1}px "Marker Felt"`; const w1 = l.measureText('$2').width; l.font = `${s2}px "Marker Felt"`; const w2 = l.measureText('TRILLION').width, x0 = -(w1 + g1 + w2) / 2;
      poster(l, '$2', x0 + w1 / 2, 215, s1, K.num, { lwk: 0.09 }); poster(l, 'TRILLION', x0 + w1 + g1, 175, s2, K.num, { lwk: 0.12, align: 'left' }); }
    l.save(); l.strokeStyle = '#E8322B'; l.lineWidth = 12; l.lineCap = 'round'; l.beginPath(); l.moveTo(-370, 262); l.quadraticCurveTo(0, 240, 370, 252); l.stroke(); l.restore();
    l.restore(); }, { w: 14, split: SPLIT, sx: 22, sy: 26, shadowA: 0.45 });
  box('tag', TG.x - TG.w / 2 - 15, TG.y - TG.h / 2 - 25, TG.x + TG.w / 2 + 15, TG.y + TG.h / 2 + 25);
  const Ho = { k: 'host', x: 420, y: 1725, H: 1250, f: 1, expr: 'shocked', look: 1, rot: 0.02 };
  POSE.whoaB = { l: [-0.13, -0.2, 'open'], r: [0.12, -0.2, 'open'] };
  sticker(c, l => fig(l, 'host', { ...Ho, pose: 'whoaB' }, 23), { w: 14, split: SPLIT });
  box('host', ...headBox(Ho));
  box('hostHand', Ho.x + 0.112 * Ho.H + 0.12 * Ho.H - 60, Ho.y - 0.596 * Ho.H - 0.2 * Ho.H - 60, Ho.x + 0.112 * Ho.H + 0.12 * Ho.H + 60, Ho.y - 0.596 * Ho.H - 0.2 * Ho.H + 60, { touch: ['host'] });
  vignette(c, 0.4); paperTooth(c, 4, 0.04);
}

// ================= C · LOCKED AWAY: the chatbot they locked up sits on a mountain of money =================
// grid: symmetric. Banner, window, padlock on the centre line; the founders' heads at the same height on the two third lines' outsides
function thumbC(c) {
  const K = ({ 1: { bg: '#080C1F', cone: '255,226,140', glow: '255,205,80', dot: 'rgba(60,80,160,0.22)', ban: '#E8322B', banT: '#FFFFFF', vig: 0.55 },   // night navy + gold
               2: { bg: '#03221B', cone: '255,236,170', glow: '255,215,90', dot: 'rgba(40,160,110,0.22)', ban: '#E8322B', banT: '#FFFFFF', vig: 0.5 },  // emerald vault
               3: { bg: '#1E0306', cone: '255,120,90', glow: '255,90,60', dot: 'rgba(200,40,40,0.2)', ban: '#FFD54A', banT: '#E8322B', vig: 0.55 } })[V];  // alarm red
  c.fillStyle = K.bg; c.fillRect(0, 0, W, H);
  c.save(); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(${K.cone},0.6)`); g.addColorStop(1, `rgba(${K.cone},0.08)`); c.fillStyle = g;
  c.beginPath(); c.moveTo(860, -10); c.lineTo(1060, -10); c.lineTo(1420, H); c.lineTo(500, H); c.closePath(); c.fill(); c.restore();
  radial(c, 960, 520, 760, [[0, `rgba(${K.glow},0.55)`], [1, `rgba(${K.glow},0)`]]);
  clipDo(c, q => q.rect(0, 0, W, H), () => halftone(c, K.dot, 24, (x, y) => clamp(Math.abs(x - 960) / 960 - 0.25) * 1.2));
  sticker(c, l => coinPile(l, 960, 1125, 840, 420, 1300), { w: 10 });
  box('pile', 120, 705, 1800, 1080, { edge: true, stamp: true, touch: ['dario', 'daniela', 'window', 'lock'] });
  const WN = [690, 255, 1230, 575];
  sticker(c, l => { chatWindow(l, WN[0], WN[1], WN[2] - WN[0], WN[3] - WN[1], 640);
    chain(l, chainLine(WN[0] - 10, WN[1] + 40, WN[2] + 10, WN[3] - 10, 12), 1400, 1.05); chain(l, chainLine(WN[2] + 10, WN[1] + 40, WN[0] - 10, WN[3] - 10, 12), 1450, 1.05);
    padlockBig(l, 960, 610, 1.35, 1500); }, { w: 14, split: SPLIT });
  box('window', WN[0] - 30, WN[1], WN[2] + 30, WN[3] + 40, { touch: ['lock'] }); box('lock', 960 - 100, 610 - 150, 960 + 100, 610 + 125);
  sparks(c, 960, 420, 18, 420, 9, ['#FFE27A', '#FFFFFF']);
  const BN = [960, 140];
  sticker(c, l => { mshape(l, q => rrect(q, BN[0] - 220, BN[1] - 62, 440, 124, 18), K.ban, { seed: 1600, dx: 5, dy: 4, lw: 6 }); poster(l, 'LOCKED', BN[0], BN[1] + 34, 96, K.banT, { lwk: 0.13 }); }, { w: 10 });
  box('banner', BN[0] - 235, BN[1] - 75, BN[0] + 235, BN[1] + 75);
  const Dl = { k: 'dario', x: 335, y: 1450, H: 1080, f: 1, expr: 'deadpan', look: 0.8 }, Dn = { k: 'daniela', x: 1590, y: 1450, H: 1080, f: -1, expr: 'deadpan', look: 0.8, hair: 'long' };
  sticker(c, l => { fig(l, 'dario', { ...Dl, pose: 'guard' }, 25); fig(l, 'daniela', { ...Dn, pose: 'guard' }, 27); }, { w: 14, split: SPLIT });
  box('dario', ...headBox(Dl)); box('daniela', ...headBox(Dn));
  vignette(c, K.vig); paperTooth(c, 5, 0.04);
}

// ================= D · THE PUZZLE: the host's clue board, red string to one price tag =================
// grid: board on the left two-thirds (2x2 cards, the tag, HOW?!), the host on the right third in front of the board's edge
function thumbD(c) {
  const K = ({ 1: ['#4A3028', '#14101A', '255,230,160'], 2: ['#1F5A8F', '#081A30', '200,230,255'], 3: ['#D63A2A', '#4A0906', '255,225,170'] })[V];   // brown study, blue wall, red wall
  c.fillStyle = K[1]; c.fillRect(0, 0, W, H); radial(c, 640, 300, 1400, [[0, K[0]], [1, K[1]]]);
  const BD = [70, 60, 1340, 1020];
  sticker(c, l => { l.fillStyle = '#FFF7E6'; l.fillRect(BD[0], BD[1], BD[2] - BD[0], BD[3] - BD[1]); l.fillStyle = '#EADCC0';
    for (let y = BD[1] + 24; y < BD[3]; y += 48) for (let x = BD[0] + 24; x < BD[2]; x += 48) { l.beginPath(); l.arc(x, y, 2.4, 0, 7); l.fill(); } }, { w: 0, sx: 18, sy: 22, shadowA: 0.6, blur: 20 });
  radial(c, 600, 260, 1100, [[0, `rgba(${K[2]},0.35)`], [1, `rgba(${K[2]},0)`]]);
  const CW = 280, CH = 300, cols = [235, 565], rows = [255, 655];
  const cards = [
    [cols[0], rows[0], -0.05, 'THE BRAKE', '#7FE0B0', (l, w, h) => leverBig(l, 0, 110, 55, -75, 0.52)],
    [cols[1], rows[0], 0.05, '$500M', '#B9A9F2', (l, w, h) => fig(l, 'sbf', { x: 0, y: 260, H: 360, f: 1, expr: 'deadpan', pose: 'hang' }, 31)],
    [cols[0], rows[1], 0.05, 'COURT', '#FFC98A', (l, w, h) => { [[0, 75, '#E8322B'], [0, 35, '#2E8B8B'], [0, -5, '#FFD54A']].forEach(([x, y, col], i) => mshape(l, q => rrect(q, x - 95, y - 20, 190, 40, 6), col, { seed: 1700 + i, dx: 2, dy: 2, lw: 3 }));
      l.save(); l.translate(25, -65); l.rotate(-0.5); mshape(l, q => { q.rect(-80, -22, 110, 44); q.rect(30, -8, 70, 16); }, '#9A6A3A', { seed: 1710, dx: 3, dy: 2, lw: 3 }); l.restore(); }],
    [cols[1], rows[1], -0.04, 'PENTAGON', '#9CC9F5', (l, w, h) => { const pg = (R) => q => { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; i ? q.lineTo(Math.cos(a) * R, Math.sin(a) * R) : q.moveTo(Math.cos(a) * R, Math.sin(a) * R); } q.closePath(); };
      mshape(l, pg(100), '#E9EEF4', { seed: 1720, dx: 3, dy: 2, lw: 4 }); mshape(l, pg(42), '#7A8290', { seed: 1721, dx: 2, dy: 2, lw: 3 }); }],
  ];
  const TG = { x: 1000, y: 365, w: 430, h: 270, rot: 0.06 }, HOLE = [TG.x + Math.cos(TG.rot) * (-TG.w / 2 + 62), TG.y + Math.sin(TG.rot) * (-TG.w / 2 + 62)];
  sticker(c, l => { cards.forEach(([x, y, rot, lab, bg, inner], i) => { pinCard(l, x, y, CW, CH, rot, 1800 + i * 10, (q, iw, ih) => { q.fillStyle = bg; q.fillRect(-iw, -ih, 2 * iw, 2 * ih); q.save(); q.translate(0, -27); inner(q, iw / 2, ih / 2); q.restore(); });
      l.save(); l.translate(x, y); l.rotate(rot); mtext(l, lab, 0, CH / 2 - 18, 36, null, { seed: 1850 + i }); l.restore(); });
    priceTag(l, TG.x, TG.y, TG.w, TG.h, TG.rot, 1900); poster(l, '$2T', TG.x + 40, TG.y + 50, 140, '#16B35A', { rot: TG.rot, lwk: 0.1 });
    l.save(); l.strokeStyle = '#E8322B'; l.lineWidth = 7; l.lineCap = 'round';
    cards.forEach(([x, y, rot]) => { const px = x + Math.sin(rot) * CH / 2, py = y - Math.cos(rot) * CH / 2 + 6; l.beginPath(); l.moveTo(px, py); l.quadraticCurveTo((px + HOLE[0]) / 2, Math.min(py, HOLE[1]) - 30, HOLE[0], HOLE[1]); l.stroke(); }); l.restore();
    poster(l, 'HOW?!', 990, 850, 165, '#E8322B', { rot: -0.06, lwk: 0.12 }); }, { w: 0, shadow: false });
  cards.forEach(([x, y, , lab]) => box('card ' + lab, x - CW / 2 - 12, y - CH / 2 - 12, x + CW / 2 + 12, y + CH / 2 + 12));
  box('tag', TG.x - TG.w / 2 - 15, TG.y - TG.h / 2 - 25, TG.x + TG.w / 2 + 15, TG.y + TG.h / 2 + 25); box('HOW', 750, 715, 1230, 890);
  // the host, right third, magnifier held to his eye
  const Hd = { k: 'host', x: 1575, y: 1790, H: 1300, f: -1, expr: 'thinking', look: 1 }, rr = 0.2 * Hd.H, ecy = Hd.y - 0.8 * Hd.H, EYE = [Hd.x - 0.46 * rr, ecy - 0.02 * rr], R = 112, ang = 1.95;
  const hand = [EYE[0] + Math.cos(ang) * R * 2.05, EYE[1] + Math.sin(ang) * R * 2.05];
  POSE.glassD = { l: POSE.hang.l, r: poseFor(Hd, 'r', hand[0], hand[1]) };
  sticker(c, l => { fig(l, 'host', { ...Hd, pose: 'hang' }, 33); magnifier(l, EYE[0], EYE[1], R, ang, 1950);
    const F2 = host({ ...Hd, pose: 'glassD' }); F2.parts = F2.parts.slice(F2.armStart); F2.armStart = 0; F2.feats = []; drawFig(l, F2, PB, 33); }, { w: 14, split: SPLIT });
  c.save(); c.beginPath(); c.arc(EYE[0], EYE[1], R * 0.92, 0, 7); c.clip(); c.fillStyle = '#FFFFFF'; c.fillRect(EYE[0] - R, EYE[1] - R, 2 * R, 2 * R);
  c.fillStyle = 'rgba(200,235,255,0.35)'; c.fillRect(EYE[0] - R, EYE[1] - R, 2 * R, 2 * R);
  c.fillStyle = '#1A1626'; c.beginPath(); c.ellipse(EYE[0] - 6, EYE[1] - 10, 42, 50, 0, 0, 7); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(EYE[0] - 20, EYE[1] - 28, 12, 0, 7); c.fill();
  c.strokeStyle = '#1A1626'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(EYE[0] - 66, EYE[1] - 88); c.lineTo(EYE[0] + 58, EYE[1] - 76); c.stroke(); c.restore();
  c.save(); c.globalAlpha = 0.55; c.strokeStyle = '#FFFFFF'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.arc(EYE[0], EYE[1], R * 0.72, 3.6, 4.3); c.stroke(); c.restore();
  box('host', ...headBox(Hd), { touch: ['board'], stamp: true });
  vignette(c, 0.5); paperTooth(c, 6, 0.04);
}

// ---------- crowd cast (as in host/p1/p1.js) ----------
Object.assign(CAST, { c1: { skin: '#C68A5E', hair: '#2B1E1A', top: '#8FD1B0', legs: '#4A4A57' }, c2: { skin: '#F5CBA7', hair: '#8A3B22', top: '#F26B5B', legs: '#3E3A52' },
  c3: { skin: '#8D5A3B', top: '#F7B32B', legs: '#4A4A57' }, c4: { skin: '#E0A27E', top: '#2E8B8B', legs: '#4A4A57', hat: '#9B8BC4' }, c5: { skin: '#B87452', hair: '#1E1717', top: '#D9B98A', legs: '#3E3A52' } });
Object.assign(CASTDEF, { c1: { outfit: 'hoodie', hair: 'short' }, c2: { outfit: 'tee', hair: 'bun', build: 'petite' }, c3: { outfit: 'sweater', hair: 'none', beard: true }, c4: { outfit: 'hoodie', hair: 'cap' }, c5: { outfit: 'dress', hair: 'long', build: 'petite' } });
const pentPath = (cx, cy, R, sq = 0.5) => q => { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R * sq; i ? q.lineTo(x, y) : q.moveTo(x, y); } q.closePath(); };

// ================= E · RED LINES: Dario holds his ground in front of the Pentagon; two red lines on the ground between them =================
// grid: Dario on the left third, the Pentagon centred on the right two-thirds, the two red lines running from the viewer to it
function thumbE(c) {
  const K = ({ 1: ['#0A1230', '#1E3170', '170,200,255'] })[1];
  vgrad(c, [[0, K[0]], [0.62, K[1]], [0.63, '#2A2F45'], [1, '#141726']]);
  // searchlights crossing above the building
  c.save(); c.globalAlpha = 0.16; c.fillStyle = `rgb(${K[2]})`; for (const [x, a] of [[1050, -0.35], [1550, 0.35]]) { c.beginPath(); c.moveTo(x, 620); c.lineTo(x + Math.sin(a - 0.08) * -1200, -100); c.lineTo(x + Math.sin(a + 0.08) * -1200, -100); c.closePath(); c.fill(); } c.restore();
  clipDo(c, q => q.rect(0, 0, W, 680), () => halftone(c, 'rgba(170,200,255,0.12)', 24, (x, y) => clamp(1 - y / 680) * 0.8));
  // the building, seen from above at an angle: outer ring, inner ring, courtyard
  const PC = [1300, 560];
  sticker(c, l => { mshape(l, pentPath(PC[0], PC[1] + 26, 440, 0.42), '#5C6478', { seed: 2001, dx: 0, dy: 0, lw: 6 });
    mshape(l, pentPath(PC[0], PC[1], 440, 0.42), '#B7C0D0', { seed: 2002, dx: 5, dy: 3, lw: 6 });
    mshape(l, pentPath(PC[0], PC[1], 300, 0.42), '#98A2B5', { seed: 2003, dx: 4, dy: 3, lw: 5 });
    mshape(l, pentPath(PC[0], PC[1], 150, 0.42), '#5E8F5A', { seed: 2004, dx: 3, dy: 2, lw: 5 });
    l.save(); l.strokeStyle = 'rgba(40,46,64,0.55)'; l.lineWidth = 3; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; l.beginPath(); l.moveTo(PC[0] + Math.cos(a) * 150, PC[1] + Math.sin(a) * 63); l.lineTo(PC[0] + Math.cos(a) * 440, PC[1] + Math.sin(a) * 185); l.stroke(); } l.restore();
    for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + i / 26 * 6.283; l.fillStyle = '#FFE9A0'; l.fillRect(PC[0] + Math.cos(a) * 370 - 6, PC[1] + Math.sin(a) * 155 - 4, 12, 8); } }, { w: 10, split: SPLIT });
  box('pentagon', PC[0] - 450, PC[1] - 200, PC[0] + 450, PC[1] + 220);
  // two red lines painted on the ground from the viewer toward the building (perspective)
  sticker(c, l => { for (const [x0, x1] of [[820, 1200], [1340, 1360]]) { l.fillStyle = '#E8322B'; l.beginPath(); l.moveTo(x0 - 75, 1090); l.lineTo(x0 + 75, 1090); l.lineTo(x1 + 18, 790); l.lineTo(x1 - 18, 790); l.closePath(); l.fill();
      l.strokeStyle = '#1A1626'; l.lineWidth = 5; l.stroke(); } }, { w: 0, shadow: false });
  box('lines', 740, 790, 1420, 1090, { edge: true, stamp: true, touch: ['pentagon'] });
  // Dario, arms crossed, chin up, at the start of the lines
  const D = { k: 'dario', x: 430, y: 1430, H: 1080, f: 1, expr: 'deadpan', look: 0.95 };
  sticker(c, l => fig(l, 'dario', { ...D, pose: 'crossed' }, 41), { w: 14, split: SPLIT });
  box('dario', ...headBox(D));
  // the title word, top left, clear of everyone
  sticker(c, l => { l.save(); l.translate(430, 150); l.rotate(-0.04); mshape(l, q => rrect(q, -270, -62, 540, 124, 18), '#E8322B', { seed: 2010, dx: 5, dy: 4, lw: 6 }); l.restore(); poster(l, '2 RED LINES', 430, 183, 84, '#FFFFFF', { rot: -0.04, lwk: 0.13 }); }, { w: 10 });
  box('title', 430 - 285, 150 - 75, 430 + 285, 150 + 75);
  vignette(c, 0.5); paperTooth(c, 7, 0.04);
}

// ================= F · THE ROCKET: a BRAKE parachute that doesn't slow it down =================
function rocket(c, x, y, a, L, Wd, seed, col = {}) { const acc = col.acc || '#E8322B', body = col.body || '#F4F1EA', band = col.band || '#5C6478'; c.save(); c.translate(x, y); c.rotate(a);
  // fins
  for (const k of [-1, 1]) mshape(c, q => { q.moveTo(-L * 0.42, k * Wd * 0.42); q.lineTo(-L * 0.62, k * Wd * 0.95); q.lineTo(-L * 0.5, k * Wd * 0.95); q.lineTo(-L * 0.2, k * Wd * 0.45); q.closePath(); }, acc, { seed: seed + (k > 0), dx: 4, dy: 3, lw: 6 });
  mshape(c, q => { q.moveTo(-L * 0.5, -Wd / 2); q.lineTo(L * 0.22, -Wd / 2); q.quadraticCurveTo(L * 0.46, -Wd * 0.45, L * 0.5, 0); q.quadraticCurveTo(L * 0.46, Wd * 0.45, L * 0.22, Wd / 2); q.lineTo(-L * 0.5, Wd / 2); q.closePath(); }, body, { seed: seed + 2, dx: 5, dy: 4, lw: 7 });
  mshape(c, q => { q.moveTo(L * 0.3, -Wd * 0.47); q.quadraticCurveTo(L * 0.46, -Wd * 0.45, L * 0.5, 0); q.quadraticCurveTo(L * 0.46, Wd * 0.45, L * 0.3, Wd * 0.47); q.closePath(); }, acc, { seed: seed + 3, dx: 3, dy: 2, lw: 6 });
  mshape(c, q => q.rect(-L * 0.54, -Wd * 0.4, L * 0.06, Wd * 0.8), band, { seed: seed + 4, dx: 2, dy: 2, lw: 5 });
  c.restore(); }
function flame(c, x, y, a, L, Wd, seed) { c.save(); c.translate(x, y); c.rotate(a);   // a smooth layered teardrop pointing back along -x, with two side tongues
  const tear = (Lk, w, off = 0) => q => { q.moveTo(0, -w + off); q.quadraticCurveTo(-Lk * 0.3, -w * 1.45 + off, -Lk, off * 2); q.quadraticCurveTo(-Lk * 0.3, w * 1.45 + off, 0, w + off); q.closePath(); };
  for (const [s2, off] of [[0.55, -0.32], [0.5, 0.34]]) mshape(c, tear(L * s2, Wd * 0.2, Wd * off), '#FF5A1F', { seed: seed + 20 + s2 * 10, dx: 0, dy: 0, lw: 4 });
  mshape(c, tear(L, Wd * 0.44), '#FF5A1F', { seed, dx: 0, dy: 0, lw: 5 });
  mshape(c, tear(L * 0.72, Wd * 0.32), '#FFB020', { seed: seed + 1, dx: 0, dy: 0, line: false });
  mshape(c, tear(L * 0.42, Wd * 0.2), '#FFF3B0', { seed: seed + 2, dx: 0, dy: 0, line: false });
  c.restore(); }
// a proper drogue chute: six gores, scalloped hem, apex vent; mouth faces `to`; styles yellow | stripe | red (red has a rip and a streaming shred)
function chuteBig(c, CAN, to, style, seed) {
  const rot = Math.atan2(to[1] - CAN[1], to[0] - CAN[0]) - Math.PI / 2, cr = Math.cos(rot), sr = Math.sin(rot), Wp = (x, y) => [CAN[0] + x * cr - y * sr, CAN[1] + x * sr + y * cr];
  const pal = { yellow: ['#FFD54A', '#F2B32E'], stripe: ['#E8322B', '#F4F1EA'], red: ['#E8322B', '#C21F2A'], yellowT: ['#FFD54A', '#F2B32E'], orangeT: ['#FF8A1F', '#FFF3E0'], hazard: ['#FFD54A', '#24222E'] }[style], N = 6, HW = 235, HY = 40, AP = -205;
  const hx = i => -HW + i * 2 * HW / N, riser = [CAN[0] + (to[0] - CAN[0]) * 0.5, CAN[1] + (to[1] - CAN[1]) * 0.5];
  sticker(c, l => {
    l.save(); l.strokeStyle = '#1A1626'; l.lineCap = 'round'; l.lineWidth = 4;
    for (let i = 0; i <= N; i++) { const p = Wp(hx(i), HY + 4); l.beginPath(); l.moveTo(p[0], p[1]); l.lineTo(riser[0], riser[1]); l.stroke(); }
    l.lineWidth = 8; l.beginPath(); l.moveTo(riser[0], riser[1]); l.lineTo(to[0], to[1]); l.stroke(); l.restore();
    l.save(); l.translate(CAN[0], CAN[1]); l.rotate(rot);
    // mouth: the dark inside of the canopy seen through the hem
    mshape(l, q => q.ellipse(0, HY + 2, HW * 0.98, 30, 0, 0, 7), '#5A2330', { seed: seed + 40, dx: 0, dy: 0, lw: 5 });
    for (let i = 0; i < N; i++) { const x0 = hx(i), x1 = hx(i + 1);
      mshape(l, q => { q.moveTo(0, AP); q.quadraticCurveTo(x0 * 0.92, AP + 10 - Math.abs(x0) * 0.05, x0, HY); q.quadraticCurveTo((x0 + x1) / 2, HY + 36, x1, HY); q.quadraticCurveTo(x1 * 0.92, AP + 10 - Math.abs(x1) * 0.05, 0, AP); q.closePath(); }, pal[i % 2], { seed: seed + i, dx: 4, dy: 3, lw: 6 }); }
    // light on the upper-left gores, vent at the apex
    l.save(); l.globalAlpha = 0.35; l.strokeStyle = '#FFFFFF'; l.lineWidth = 12; l.lineCap = 'round'; l.beginPath(); l.moveTo(-150, -30); l.quadraticCurveTo(-140, -150, -40, -180); l.stroke(); l.restore();
    mshape(l, q => q.ellipse(0, AP + 8, 28, 10, 0, 0, 7), '#1A1626', { seed: seed + 9, dx: 0, dy: 0, lw: 3 });
    if (['red', 'yellowT', 'orangeT', 'hazard'].includes(style)) { // a ragged tear by the hem, sky through it, two flaps blown loose
      mshape(l, q => { q.moveTo(120, 44); q.lineTo(130, -6); q.lineTo(150, 10); q.lineTo(160, -30); q.lineTo(178, -2); q.lineTo(196, -22); q.lineTo(204, 40); q.closePath(); }, '#2A7FE0', { seed: seed + 11, dx: 1, dy: 1, lw: 4 });
      for (const [x, k] of [[128, -1], [200, 1]]) mshape(l, q => { q.moveTo(x, 40); q.quadraticCurveTo(x + k * 22, 70, x + k * 8, 100); q.lineTo(x + k * 26, 92); q.quadraticCurveTo(x + k * 30, 62, x + k * 14, 36); q.closePath(); }, pal[1], { seed: seed + 12 + x, dx: 1, dy: 1, lw: 4 }); }
    l.restore();
    poster(l, 'BRAKE', ...Wp(0, -62), 92, { yellow: '#E8322B', yellowT: '#E8322B', stripe: '#FFD54A', orangeT: '#16306B' }[style] || '#FFFFFF', { rot, lwk: 0.15 });
  }, { w: 10, split: SPLIT });
  const pts = [[-HW, HY + 40], [HW, HY + 40], [-HW, AP], [HW, AP], [0, AP - 10]].map(([x, y]) => Wp(x, y));
  box('chute', Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))); }
// ---------- TO THE MOON label styles (owner 27 Nov: try moon / no moon / colours / moon styles). Key F9 + letter, e.g. F9c ----------
let MS = '';
function moonDisc(l, x, y, r, fill, shade, crater, seed) { mshape(l, q => q.arc(x, y, r, 0, 7), fill, { seed, dx: 5, dy: 4, lw: 7 });
  l.save(); l.beginPath(); l.arc(x, y, r, 0, 7); l.clip(); l.fillStyle = shade; l.beginPath(); l.arc(x + r * 0.38, y + r * 0.33, r, 0, 7); l.arc(x - r * 0.22, y - r * 0.22, r * 1.02, 0, 7, true); l.fill(); l.restore();
  for (const [dx, dy, k] of [[-0.58, -0.52, 0.14], [0.52, -0.6, 0.1], [-0.66, 0.52, 0.12], [0.66, 0.55, 0.165], [0.11, 0.77, 0.08]]) mshape(l, q => q.arc(x + dx * r, y + dy * r, k * r, 0, 7), crater, { seed: seed + 1 + k * 100, dx: 1, dy: 1, lw: 3 }); }
function twoLines(l, x, y, top, bot, sTop, sBot, cTop, cBot, rot = -0.08, o = {}) { poster(l, top, x, y, sTop, cTop, { rot, lwk: 0.16, ...o }); poster(l, bot, x + 4, y + sBot * 0.95, sBot, cBot, { rot, lwk: 0.13, ...o }); }
function sparkle(l, x, y, r, col = '#FFF3B0') { mshape(l, q => { q.moveTo(x, y - r); q.quadraticCurveTo(x, y, x + r, y); q.quadraticCurveTo(x, y, x, y + r); q.quadraticCurveTo(x, y, x - r, y); q.quadraticCurveTo(x, y, x, y - r); q.closePath(); }, col, { seed: 900 + x, dx: 0, dy: 0, lw: 3 }); }
function moonLabel(c, M) {
  const S = { w: 12, split: SPLIT };
  if (M === '' || M === 'e' || M === 'g') {   // lettering on the moon: cream (F9), gold (e), silver (g)
    const [fill, shade, crater, glowC, cT, cB] = { '': ['#FFF6D2', 'rgba(240,200,110,0.35)', '#F6DE9C', 'rgba(255,240,190,0.55)', '#FFFFFF', '#E8322B'],
      e: ['#FFD54A', 'rgba(220,130,20,0.35)', '#F2B32E', 'rgba(255,210,90,0.6)', '#FFFFFF', '#FF3D8B'], g: ['#EEF2FA', 'rgba(150,170,210,0.4)', '#CBD5E8', 'rgba(220,235,255,0.6)', '#2E7BE6', '#E8322B'] }[M];
    const MO = [1682, 285], MR = 182; glow(c, MO[0], MO[1], MR * 2.1, glowC);
    sticker(c, l => { moonDisc(l, MO[0], MO[1], MR, fill, shade, crater, 80); twoLines(l, MO[0], MO[1] - 22, 'TO THE', 'MOON!', 66, 104, cT, cB); }, S);
    return box('label', MO[0] - MR, MO[1] - MR, MO[0] + MR, MO[1] + MR); }
  if (M === 'a') {   // a red ribbon banner across the lower part of a cream moon
    const MO = [1690, 250], MR = 160; glow(c, MO[0], MO[1], MR * 2.2, 'rgba(255,240,190,0.55)');
    sticker(c, l => { moonDisc(l, MO[0], MO[1], MR, '#FFF6D2', 'rgba(240,200,110,0.35)', '#F6DE9C', 80);
      const y = MO[1] + 110, x0 = 1478, x1 = 1862, h = 116;
      for (const [a, b, d] of [[x0, x0 + 60, 1], [x1 - 60, x1, -1]]) mshape(l, q => { q.moveTo(a, y - h / 2 + 22); q.lineTo(b, y - h / 2 + 22); q.lineTo(b, y + h / 2 + 22); q.lineTo(a, y + h / 2 + 22); q.lineTo(d > 0 ? a + 22 : b - 22, y + 22); q.closePath(); }, '#A81C26', { seed: 85 + d, dx: 2, dy: 2, lw: 5 });
      mshape(l, q => { q.moveTo(x0 + 26, y - h / 2); q.quadraticCurveTo((x0 + x1) / 2, y - h / 2 - 16, x1 - 26, y - h / 2); q.lineTo(x1 - 26, y + h / 2); q.quadraticCurveTo((x0 + x1) / 2, y + h / 2 - 16, x0 + 26, y + h / 2); q.closePath(); }, '#E8322B', { seed: 87, dx: 3, dy: 2, lw: 6 });
      const sz = fitSize(l, 'TO THE MOON!', x1 - x0 - 50, 84); poster(l, 'TO THE MOON!', (x0 + x1) / 2, y + sz * 0.34, sz, '#FFFFFF', { lwk: 0.15 }); }, S);
    return box('label', 1478, MO[1] - MR, 1862, MO[1] + 110 + 80); }
  if (M === 'b') {   // just the words, big, on the sky (no moon, no sparkles): the approved thumbnail, F9b
    sticker(c, l => { const sB = fitSize(l, 'MOON!', 400, 170); twoLines(l, 1658, 200, 'TO THE', 'MOON!', 88, sB, '#FFFFFF', '#FFD54A', -0.1, { hi: true });
    }, S);   // owner 27 Nov: no sparkles
    return box('label', 1470, 90, 1860, 440); }
  if (M === 'c') {   // a glowing yellow crescent in the corner, words under it
    const CX = 1745, CY = 175, CR = 112; glow(c, CX, CY, CR * 2.6, 'rgba(255,225,120,0.55)');
    sticker(c, l => { mshape(l, q => q.arc(CX, CY, CR, 0, 7), '#FFD54A', { seed: 90, dx: 4, dy: 3, lw: 7 });
      l.save(); l.globalCompositeOperation = 'destination-out'; l.beginPath(); l.arc(CX + 52, CY - 38, CR * 0.9, 0, 7); l.fill(); l.restore();
      l.save(); l.beginPath(); l.arc(CX, CY, CR + 6, 0, 7); l.clip(); l.strokeStyle = '#1A1626'; l.lineWidth = 7; l.beginPath(); l.arc(CX + 52, CY - 38, CR * 0.9, 0, 7); l.stroke(); l.restore();
      twoLines(l, 1650, 345, 'TO THE', 'MOON!', 70, 118, '#FFFFFF', '#FFD54A', -0.08); sparkle(l, 1560, 150, 22); sparkle(l, 1850, 330, 16); }, S);
    return box('label', 1480, CY - CR, 1862, 470); }
  if (M === 'd') {   // a huge moon peeking in from the top-right corner, navy sign over its lower edge
    const MO = [1880, 70], MR = 330; glow(c, MO[0], MO[1], MR * 1.7, 'rgba(255,240,200,0.5)');
    sticker(c, l => moonDisc(l, MO[0], MO[1], MR, '#FFF6D2', 'rgba(240,200,110,0.35)', '#F6DE9C', 92), { w: 12, split: SPLIT });
    const PB2 = [1490, 300, 1862, 480];
    sticker(c, l => { mshape(l, q => rrect(q, PB2[0], PB2[1], PB2[2] - PB2[0], PB2[3] - PB2[1], 22), '#0E1D3D', { seed: 95, dx: 4, dy: 3, lw: 7 });
      poster(l, 'TO THE', (PB2[0] + PB2[2]) / 2, 362, 54, '#FFFFFF', { lwk: 0.14 }); poster(l, 'MOON!', (PB2[0] + PB2[2]) / 2, 458, 100, '#FFD54A', { lwk: 0.11 }); }, S);
    return box('label', ...PB2); }
  if (M === 'f') {   // a green road sign on a pole: TO THE MOON with an arrow up-right
    const SG = [1488, 96, 1860, 376];
    sticker(c, l => { mshape(l, q => q.rect(1612, SG[3] - 10, 24, 990 - SG[3]), '#8A93A6', { seed: 96, dx: 2, dy: 2, lw: 5 });
      l.save(); l.translate((SG[0] + SG[2]) / 2, (SG[1] + SG[3]) / 2); l.rotate(-0.04); const w = SG[2] - SG[0], h = SG[3] - SG[1];
      mshape(l, q => rrect(q, -w / 2, -h / 2, w, h, 26), '#1F7A3E', { seed: 97, dx: 4, dy: 3, lw: 7 });
      l.strokeStyle = '#FFFFFF'; l.lineWidth = 6; l.beginPath(); rrect(l, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 16); l.stroke();
      mshape(l, q => { q.moveTo(70, -82); q.lineTo(132, -82); q.lineTo(132, -20); q.lineTo(112, -40); q.lineTo(72, 0); q.lineTo(52, -20); q.lineTo(92, -60); q.closePath(); }, '#FFFFFF', { seed: 98, dx: 1, dy: 1, lw: 4 });
      poster(l, 'TO THE', -50, -36, 64, '#FFFFFF', { lwk: 0.12 }); poster(l, 'MOON', 0, 92, 120, '#FFFFFF', { lwk: 0.1 }); l.restore(); }, S);
    return box('label', SG[0], SG[1], SG[2], SG[3]); }
}
// ---------- other BRAKE objects (owner 27 Nov: "maybe another element instead of the parachute"). Key F9b + digit: 1 yellow torn chute, 2 orange/white torn, 3 hazard torn, 4 anchor, 5 ball and chain ----------
let BR = '';
function chainLink(l, A, B, seed) { const d = Math.hypot(B[0] - A[0], B[1] - A[1]), a = Math.atan2(B[1] - A[1], B[0] - A[0]), n = Math.round(d / 44);
  l.save(); l.lineCap = 'round';
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = A[0] + (B[0] - A[0]) * t, y = A[1] + (B[1] - A[1]) * t, ry = i % 2 ? 6 : 15;
    for (const [w, col] of [[13, '#1A1626'], [6, '#A9B2C4']]) { l.strokeStyle = col; l.lineWidth = w; l.beginPath(); l.ellipse(x, y, 27, ry, a, 0, 7); l.stroke(); } }
  l.restore(); }
function brakeAlt(c, P, to, kind, seed) {
  const th = Math.atan2(to[1] - P[1], to[0] - P[0]), rot = th + Math.PI / 2, cr = Math.cos(rot), sr = Math.sin(rot), SC = kind === 'anchor' ? 1.25 : 1, Wp = (x, y) => [P[0] + (x * cr - y * sr) * SC, P[1] + (x * sr + y * cr) * SC];
  let pts;
  sticker(c, l => {
    if (kind === 'ball') {   // a big iron ball on a chain, BRAKE across it
      const R = 172, ring = Wp(0, -R - 26); chainLink(l, ring, to, seed);
      l.save(); l.strokeStyle = '#1A1626'; l.lineWidth = 16; l.beginPath(); l.arc(ring[0], ring[1], 30, 0, 7); l.stroke(); l.strokeStyle = '#A9B2C4'; l.lineWidth = 7; l.stroke(); l.restore();
      mshape(l, q => q.arc(P[0], P[1], R, 0, 7), '#2C2A3A', { seed, dx: 4, dy: 3, lw: 7 });
      l.save(); l.globalAlpha = 0.35; l.fillStyle = '#FFFFFF'; l.beginPath(); l.ellipse(P[0] - 55, P[1] - 62, 46, 26, -0.6, 0, 7); l.fill(); l.restore();
      poster(l, 'BRAKE', P[0], P[1] + 34, 96, '#FFD54A', { rot: -0.12, lwk: 0.14, ink: '#0E0C14' });
      pts = [[P[0] - R, P[1] - R], [P[0] + R, P[1] + R], ring];
    } else {   // a heavy anchor dragged on a chain, BRAKE on its wooden stock
      const ring = Wp(0, -205); chainLink(l, ring, to, seed);
      l.save(); l.translate(P[0], P[1]); l.rotate(rot); l.scale(SC, SC); const G = '#66708A';
      mshape(l, q => q.rect(-24, -185, 48, 340), G, { seed: seed + 1, dx: 3, dy: 2, lw: 6 });
      mshape(l, q => { q.moveTo(-205, 20); q.quadraticCurveTo(0, 270, 205, 20); q.lineTo(160, 34); q.quadraticCurveTo(0, 210, -160, 34); q.closePath(); }, G, { seed: seed + 2, dx: 3, dy: 2, lw: 6 });
      for (const k of [-1, 1]) mshape(l, q => { q.moveTo(k * 240, 54); q.lineTo(k * 190, -44); q.lineTo(k * 140, 50); q.closePath(); }, G, { seed: seed + 3 + k, dx: 2, dy: 2, lw: 6 });
      l.strokeStyle = '#1A1626'; l.lineWidth = 22; l.beginPath(); l.arc(0, -205, 30, 0, 7); l.stroke(); l.strokeStyle = G; l.lineWidth = 11; l.stroke();
      mshape(l, q => rrect(q, -175, -158, 350, 78, 14), '#9A6534', { seed: seed + 6, dx: 3, dy: 2, lw: 6 });
      l.save(); l.globalAlpha = 0.3; l.strokeStyle = '#FFFFFF'; l.lineWidth = 8; l.lineCap = 'round'; l.beginPath(); l.moveTo(-10, -170); l.lineTo(-10, 120); l.stroke(); l.restore();
      poster(l, 'BRAKE', 0, -143, 68, '#FFFFFF', { lwk: 0.15, rot: Math.PI }); l.restore();
      pts = [[-240, 60], [240, 60], [-175, -160], [175, -160], [0, 240], [0, -240]].map(([x, y]) => Wp(x, y));
    } }, { w: 10, split: SPLIT });
  box('chute', Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))); }
// a straight bank of big round clouds filling the bottom of the frame: a pale back row and a white front row
function cloudBank(c) {
  const row = (B, hMin, hMax, step, fill, seed, x0) => sticker(c, l => {
    mshape(l, q => { const r = rng(seed); q.moveTo(-60, H + 40); q.lineTo(-60, B); let x = x0; q.lineTo(x, B);
      while (x < W + 60) { const w = step * (0.8 + r() * 0.4), h = hMin + r() * (hMax - hMin); q.bezierCurveTo(x, B - h * 1.33, x + w, B - h * 1.33, x + w, B); x += w; }
      q.lineTo(W + 60, H + 40); q.closePath(); }, fill, { seed, dx: 0, dy: 0, lw: 6 }); }, { w: 0, shadow: false });
  row(955, 62, 90, 190, '#DCEBFA', 62, -120); row(1000, 50, 74, 165, '#FFFFFF', 63, -60); }   // owner 27 Nov: smaller
// ---------- jealous Sam Altman in the top-left (owner 27 Nov). Key F9b5 + letter: a peeks in green, b sputtering mini rocket, c sulking behind a cloud, d = a + name tag ----------
let SA = '';
EXPR.jealous = { brows: [[-0.06, -0.38], [-0.06, 0.38]], eyes: 'side', mouth: 'frown', extra: 'steam' };
function nameTag(l, x, y, w, txt, seed = 360) { mshape(l, q => rrect(q, x, y, w, 64, 14), '#FFFFFF', { seed, dx: 2, dy: 2, lw: 6 }); poster(l, txt, x + w / 2, y + 47, fitSize(l, txt, w - 30, 46), '#16306B', { lwk: 0.08 }); }
function bubble(l, x, y, w, h, tx, ty, txt, seed = 370) { mshape(l, q => { rrect(q, x, y, w, h, 26); }, '#FFFFFF', { seed, dx: 2, dy: 2, lw: 6 });
  mshape(l, q => { const bx = Math.min(Math.max(tx, x + 40), x + w - 40); q.moveTo(bx - 22, y + h - 3); q.lineTo(tx, ty); q.lineTo(bx + 22, y + h - 3); q.closePath(); }, '#FFFFFF', { seed: seed + 1, dx: 1, dy: 1, lw: 6 });
  l.fillStyle = '#FFFFFF'; l.fillRect(x + 8, y + h - 14, w - 16, 10); poster(l, txt, x + w / 2, y + h / 2 + 18, fitSize(l, txt, w - 34, 54), '#E8322B', { lwk: 0.12 }); }
function envyGlow(c, x, y, r) { glow(c, x, y, r, 'rgba(110,235,80,0.95)'); glow(c, x, y, r * 0.7, 'rgba(160,255,120,0.6)'); }
Object.assign(CAST, { sam: { skin: '#F1C9A8', hair: '#5A3E2B', top: '#6B7280', legs: '#3E3A52' }, samG: { skin: '#B6DA94', hair: '#5A3E2B', top: '#6B7280', legs: '#3E3A52' } });
Object.assign(CASTDEF, { sam: { outfit: 'sweater', hair: 'short' }, samG: { outfit: 'sweater', hair: 'short' } });
function puff(l, x, y, r, col = '#C9CED8', seed = 1) { mshape(l, q => { q.arc(x, y, r, 0, 7); }, col, { seed, dx: 1, dy: 1, lw: 4 }); }
// Sam Altman caricature (owner 27 Nov: recognisable without a label): slim face, tousled swept-up brown hair, big wide eyes in a side-eye glare, grey crewneck.
// drawn at r = 100 and scaled; o: tilt, bust (neck + shoulders), arms (crossed), mouth 'pout' | 'teeth', steam, look (-1..1)
function samHead(l, x, y, r, o = {}) { const SK = '#F3CDB0', HR = '#5A3D29', SW = '#757B88', look = o.look ?? 1, ink = '#1A1626';
  l.save(); l.translate(x, y); l.rotate(o.tilt || 0); l.scale(r / 100, r / 100);
  if (o.bust) { mshape(l, q => q.rect(-24, 70, 48, 70), SK, { seed: 401, dx: 1, dy: 1, lw: 6 });
    mshape(l, q => { q.moveTo(-150, 260); q.quadraticCurveTo(-150, 140, -60, 128); q.quadraticCurveTo(0, 150, 60, 128); q.quadraticCurveTo(150, 140, 150, 260); q.closePath(); }, SW, { seed: 402, dx: 3, dy: 2, lw: 6 });
    mshape(l, q => { q.moveTo(-46, 128); q.quadraticCurveTo(0, 168, 46, 128); }, null, { seed: 403, lw: 6 });
    if (o.arms) { mshape(l, q => rrect(q, -130, 175, 220, 56, 28), SW, { seed: 404, dx: 2, dy: 2, lw: 6 }); mshape(l, q => rrect(q, -90, 200, 220, 56, 28), '#6A707D', { seed: 405, dx: 2, dy: 2, lw: 6 });
      mshape(l, q => q.ellipse(-112, 222, 26, 22, 0, 0, 7), SK, { seed: 406, dx: 1, dy: 1, lw: 5 }); mshape(l, q => q.ellipse(118, 205, 26, 22, 0, 0, 7), SK, { seed: 407, dx: 1, dy: 1, lw: 5 }); } }
  for (const k of [-1, 1]) mshape(l, q => q.ellipse(k * 86, 10, 15, 24, 0, 0, 7), SK, { seed: 410 + k, dx: 1, dy: 1, lw: 5 });
  mshape(l, q => q.ellipse(0, 4, 84, 102, 0, 0, 7), SK, { seed: 412, dx: 2, dy: 2, lw: 6 });
  // hair: full on top, a messy fringe pushed up and forward, short at the sides
  mshape(l, q => { q.moveTo(-90, 0); q.quadraticCurveTo(-104, -88, -40, -116); q.quadraticCurveTo(-30, -138, -6, -124); q.quadraticCurveTo(14, -142, 34, -122); q.quadraticCurveTo(58, -130, 62, -106);
    q.quadraticCurveTo(100, -82, 90, 0); q.lineTo(80, -34); q.quadraticCurveTo(72, -64, 44, -58); q.quadraticCurveTo(34, -84, 8, -64); q.quadraticCurveTo(-10, -86, -32, -62); q.quadraticCurveTo(-54, -80, -66, -54); q.quadraticCurveTo(-84, -48, -90, 0); q.closePath(); }, HR, { seed: 413, dx: 2, dy: 2, lw: 6 });
  l.save(); l.globalAlpha = 0.3; l.strokeStyle = '#FFFFFF'; l.lineWidth = 6; l.lineCap = 'round'; l.beginPath(); l.moveTo(-50, -98); l.quadraticCurveTo(-20, -112, 12, -104); l.stroke(); l.restore();
  // big eyes, iris to the side, heavy upper lids = glare
  for (const k of [-1, 1]) { const ex = k * 35, ey = 12;
    mshape(l, q => q.ellipse(ex, ey, 22, 24, 0, 0, 7), '#FFFFFF', { seed: 420 + k, dx: 0, dy: 0, lw: 4 });
    l.save(); l.beginPath(); l.ellipse(ex, ey, 22, 24, 0, 0, 7); l.clip();
    l.fillStyle = '#4F8FA8'; l.beginPath(); l.arc(ex + 9 * look, ey + 3, 13, 0, 7); l.fill(); l.fillStyle = ink; l.beginPath(); l.arc(ex + 10 * look, ey + 3, 7, 0, 7); l.fill();
    l.fillStyle = '#FFFFFF'; l.beginPath(); l.arc(ex + 13 * look, ey - 1, 3, 0, 7); l.fill();
    l.fillStyle = SK; l.beginPath(); l.moveTo(ex - 30, ey - 30); l.lineTo(ex + 30, ey - 30); l.lineTo(ex + 30, ey + 1 - k * 5); l.lineTo(ex - 30, ey + 1 + k * 5); l.closePath(); l.fill(); l.restore();
    l.strokeStyle = ink; l.lineWidth = 6; l.lineCap = 'round'; l.beginPath(); l.moveTo(ex - 23, ey + 1 + k * 5); l.lineTo(ex + 23, ey + 1 - k * 5); l.stroke();
    l.strokeStyle = HR; l.lineWidth = 9; l.beginPath(); l.moveTo(ex - k * 24, ey - 16); l.lineTo(ex + k * 24, ey - 34); l.stroke(); }
  l.strokeStyle = ink; l.lineWidth = 5; l.beginPath(); l.moveTo(-3, 22); l.quadraticCurveTo(-12, 46, 2, 48); l.stroke();
  if (o.mouth === 'teeth') { mshape(l, q => rrect(q, -24, 62, 48, 20, 6), '#FFFFFF', { seed: 430, dx: 0, dy: 0, lw: 4 }); l.lineWidth = 3; l.beginPath(); l.moveTo(-24, 72); l.lineTo(24, 72); for (const x of [-12, 0, 12]) { l.moveTo(x, 62); l.lineTo(x, 82); } l.stroke(); }
  else { l.lineWidth = 6; l.beginPath(); l.moveTo(-20, 74); l.quadraticCurveTo(0, 62, 20, 74); l.stroke(); }
  l.restore();
  if (o.steam) for (const [dx, dy, rr] of [[0.95, -1.05, 0.2], [1.2, -1.3, 0.15], [1.05, -1.5, 0.12]]) puff(l, x + dx * r, y + dy * r, rr * r, '#FFFFFF', 440 + dx * 10); }
function samJealous(c, kind) {
  if (kind === 'a' || kind === 'd') {   // leaning in from the left edge, green with envy, steaming
    const HX = 120, HY = 200, Hs = 540;
    sticker(c, l => { l.save(); l.translate(HX, HY); l.rotate(0.66); fig(l, 'samG', { x: 0, y: 0.8 * Hs, H: Hs, f: 1, expr: 'fedup', pose: 'hang', look: 1 }, 300); l.restore(); }, { w: 10, split: SPLIT });
    box('sam', 60, HY - 112, HX + 112, HY + 112);   // leans in from the frame edge (body cut by the frame on purpose)
    if (kind === 'd') { sticker(c, l => { mshape(l, q => rrect(q, 268, 78, 270, 58, 12), '#FFFFFF', { seed: 310, dx: 2, dy: 2, lw: 5 }); poster(l, 'SAM ALTMAN', 403, 120, 36, '#16306B', { lwk: 0.08 }); }, { w: 0 });
      box('tag', 268, 78, 538, 136); }
  } else if (kind === 'e') {   // his own little grey rocket, sputtering; his face fills the porthole
    const A = 0.26, C = [370, 205], L = 470, Wd = 170, ca = Math.cos(A), sa = Math.sin(A), tail = [C[0] - ca * L * 0.54, C[1] - sa * L * 0.54];
    sticker(c, l => { [[-70, -18, 30], [-115, -40, 24], [-150, -5, 20], [-100, 20, 18]].forEach(([dx, dy, r], i) => puff(l, tail[0] + dx * ca * 0.6 + 10, tail[1] + dy + dx * sa * 0.6, r, i % 2 ? '#B9BFCC' : '#D6DAE2', 320 + i));
      flame(l, tail[0], tail[1], A, 70, 46, 330); rocket(l, C[0], C[1], A, L, Wd, 340, { acc: '#7D879E', body: '#E4E0D6', band: '#4A4F5E' });
      const P = [C[0] + ca * L * 0.12, C[1] + sa * L * 0.12], R = 88;
      mshape(l, q => q.arc(P[0], P[1], R + 12, 0, 7), '#8A93A6', { seed: 345, dx: 1, dy: 1, lw: 6 });
      l.save(); l.beginPath(); l.arc(P[0], P[1], R, 0, 7); l.clip(); l.fillStyle = '#BFE8FF'; l.fillRect(P[0] - R, P[1] - R, 2 * R, 2 * R);
      samHead(l, P[0] + 2, P[1] + 6, 64, { bust: true, mouth: 'teeth' }); l.restore();
      l.save(); l.globalAlpha = 0.45; l.strokeStyle = '#FFFFFF'; l.lineWidth = 8; l.lineCap = 'round'; l.beginPath(); l.arc(P[0], P[1], R * 0.78, 3.7, 4.3); l.stroke(); l.restore();
      mshape(l, q => q.arc(P[0], P[1], R, 0, 7), null, { seed: 347, lw: 6 }); }, { w: 10, split: SPLIT });
    box('sam', 100, 70, 640, 370);
  } else if (kind === 'f') {   // riding a paper airplane: his "rocket" is made of paper
    sticker(c, l => { l.save(); l.strokeStyle = 'rgba(255,255,255,0.8)'; l.lineWidth = 7; l.lineCap = 'round'; for (const [y, w] of [[205, 70], [255, 90], [300, 60]]) { l.beginPath(); l.moveTo(70, y); l.lineTo(70 + w, y + 12); l.stroke(); } l.restore();
      samHead(l, 318, 158, 66, { bust: true, mouth: 'teeth', steam: true });
      mshape(l, q => { q.moveTo(600, 300); q.lineTo(120, 196); q.lineTo(300, 262); q.closePath(); }, '#FFFFFF', { seed: 380, dx: 2, dy: 2, lw: 6 });
      mshape(l, q => { q.moveTo(600, 300); q.lineTo(300, 262); q.lineTo(150, 340); q.closePath(); }, '#DDE4EF', { seed: 381, dx: 2, dy: 2, lw: 6 }); }, { w: 10, split: SPLIT });
    box('sam', 90, 60, 610, 345);
  } else if (kind === 'g') {   // big face leaning in from the left edge, side-eye glare
    sticker(c, l => { l.save(); l.beginPath(); l.rect(0, 0, W, H); l.moveTo(300 + 206, 570); l.arc(300, 570, 206, 0, 6.2832, true); l.clip('evenodd'); samHead(l, 140, 190, 104, { bust: true, tilt: 0.5, mouth: 'teeth', steam: true }); l.restore(); }, { w: 10, split: SPLIT });   // sweater trimmed clear of the ball
    box('sam', 60, 60, 280, 330);
  } else if (kind === 'h') {   // sulking over his own cloud, arms crossed, a little storm cloud raining on him
    sticker(c, l => { l.save(); l.beginPath(); l.rect(0, 0, W, 330); l.clip(); samHead(l, 255, 222, 74, { bust: true, arms: true, mouth: 'pout' }); l.restore();
      mshape(l, q => { q.moveTo(70, 380); q.bezierCurveTo(40, 325, 100, 290, 140, 315); q.bezierCurveTo(150, 250, 260, 245, 280, 300); q.bezierCurveTo(310, 255, 410, 265, 405, 325); q.bezierCurveTo(460, 320, 470, 380, 440, 380); q.closePath(); }, '#FFFFFF', { seed: 355, dx: 0, dy: 0, lw: 6 });
      mshape(l, q => { q.moveTo(160, 112); q.bezierCurveTo(140, 80, 180, 58, 205, 72); q.bezierCurveTo(215, 40, 285, 40, 295, 72); q.bezierCurveTo(330, 60, 360, 90, 340, 112); q.closePath(); }, '#6E7891', { seed: 390, dx: 0, dy: 0, lw: 6 });
      l.save(); l.strokeStyle = '#7FC4FF'; l.lineWidth = 5; l.lineCap = 'round'; for (const x of [185, 225, 265, 305]) { l.beginPath(); l.moveTo(x, 122); l.lineTo(x - 8, 140); l.stroke(); } l.restore();
      mshape(l, q => { q.moveTo(250, 110); q.lineTo(234, 140); q.lineTo(250, 138); q.lineTo(240, 162); q.lineTo(266, 128); q.lineTo(250, 130); q.lineTo(262, 110); q.closePath(); }, '#FFD54A', { seed: 391, dx: 1, dy: 1, lw: 4 }); }, { w: 10, split: SPLIT });
    box('sam', 60, 56, 470, 382);
  } else if (kind === 'b') {   // his own little grey rocket, sputtering smoke, chasing
    const A = 0.26, C = [370, 200], L = 470, Wd = 170, ca = Math.cos(A), sa = Math.sin(A), tail = [C[0] - ca * L * 0.54, C[1] - sa * L * 0.54];
    sticker(c, l => { [[-70, -18, 30], [-115, -40, 24], [-150, -5, 20], [-100, 20, 18]].forEach(([dx, dy, r], i) => puff(l, tail[0] + dx * ca * 0.6 + 10, tail[1] + dy + dx * sa * 0.6, r, i % 2 ? '#B9BFCC' : '#D6DAE2', 320 + i));
      flame(l, tail[0], tail[1], A, 70, 46, 330); rocket(l, C[0], C[1], A, L, Wd, 340, { acc: '#7D879E', body: '#E4E0D6', band: '#4A4F5E' });
      const P = [C[0] + ca * L * 0.12, C[1] + sa * L * 0.12], R = 78;
      mshape(l, q => q.arc(P[0], P[1], R + 10, 0, 7), '#8A93A6', { seed: 345, dx: 1, dy: 1, lw: 5 });
      l.save(); l.beginPath(); l.arc(P[0], P[1], R, 0, 7); l.clip(); l.fillStyle = '#BFE8FF'; l.fillRect(P[0] - R, P[1] - R, 2 * R, 2 * R);
      fig(l, 'sam', { x: P[0] + 4, y: P[1] + 0.8 * 370 - 4, H: 370, f: 1, expr: 'jealous', pose: 'hang', look: 1 }, 346); l.restore();
      mshape(l, q => q.arc(P[0], P[1], R, 0, 7), null, { seed: 347, lw: 5 });
      l.save(); l.translate(C[0] - ca * L * 0.3, C[1] - sa * L * 0.3); l.rotate(A); poster(l, 'SAM ALTMAN', -18, 13, 34, '#16306B', { lwk: 0.1 }); l.restore(); }, { w: 10, split: SPLIT });
    box('sam', 100, 70, 620, 370, { touch: ['bubble'] });
    sticker(c, l => bubble(l, 640, 90, 270, 96, 560, 230, 'NO FAIR!'), { w: 10 }); box('bubble', 640, 90, 910, 186, { touch: ['sam', 'rocket'] });
  } else if (kind === 'c') {   // sulking behind a little cloud, arms crossed, green, steaming
    const X = 240, Hs = 520, HY = 180;
    sticker(c, l => { l.save(); l.beginPath(); l.rect(0, 0, W, 300); l.clip(); fig(l, 'sam', { x: X, y: HY + 0.8 * Hs, H: Hs, f: 1, expr: 'jealous', pose: 'crossed', look: 1 }, 350); l.restore();
      mshape(l, q => { q.moveTo(70, 335); q.bezierCurveTo(40, 280, 100, 240, 140, 268); q.bezierCurveTo(150, 200, 260, 195, 280, 250); q.bezierCurveTo(310, 205, 410, 215, 405, 280); q.bezierCurveTo(460, 275, 470, 335, 440, 335); q.closePath(); }, '#FFFFFF', { seed: 355, dx: 0, dy: 0, lw: 6 });
      poster(l, 'SAM ALTMAN', 262, 318, 42, '#16306B', { lwk: 0.1 });
      bubble(l, 470, 70, 280, 100, 350, 190, 'NO FAIR!'); }, { w: 10, split: SPLIT });
    box('sam', 60, HY - 110, 470, 335, { touch: ['bubble'] }); box('bubble', 470, 70, 750, 170, { touch: ['sam', 'rocket'] });
  } }
// final (owner 27 Nov: "remove the brake, have Sam Altman glide on a paper plane looking at Dario, jealous"): his "rocket" is a paper plane
const SAMP = { head: [416, 213], r: 90, nose: [830, 510], wing: [203, 364], fold: [454, 456], keel: [247, 566] };
function samPlane(c) { const { head, r, nose: N, wing: Tw, fold: F, keel: Tk } = SAMP;
  sticker(c, l => {
    l.save(); l.strokeStyle = 'rgba(255,255,255,0.85)'; l.lineWidth = 8; l.lineCap = 'round'; for (const [y, w] of [[400, 50], [460, 64], [520, 42]]) { l.beginPath(); l.moveTo(Tw[0] - 10, y); l.lineTo(Tw[0] - 10 - w, y - 12); l.stroke(); } l.restore();
    samHead(l, head[0], head[1], r, { bust: true, arms: true, mouth: 'teeth', steam: true, look: 1 });   // sat in his paper plane, arms crossed, glaring right at Dario
    mshape(l, q => { q.moveTo(...N); q.lineTo(...F); q.lineTo(...Tk); q.closePath(); }, '#D5DDEA', { seed: 381, dx: 2, dy: 2, lw: 6 });
    mshape(l, q => { q.moveTo(...N); q.lineTo(...Tw); q.lineTo(...F); q.closePath(); }, '#FFFFFF', { seed: 380, dx: 2, dy: 2, lw: 6 });
    l.save(); l.strokeStyle = 'rgba(26,22,38,0.35)'; l.lineWidth = 4; l.setLineDash([14, 12]); l.beginPath(); l.moveTo(N[0] - 40, N[1] - 6); l.lineTo((Tw[0] + F[0]) / 2 + 20, (Tw[1] + F[1]) / 2 + 4); l.stroke(); l.restore();
  }, { w: 10, split: SPLIT });
  box('sam', Tw[0] - 76, 70, N[0] + 10, Tk[1] + 10); }
// ---------- brake ideas (owner 27 Nov: "the ball is not very telling"): 6 the lever snaps off, 7 brake lights + skid marks, 8 Dario drags his feet. Keys F9b6, F9b7, F9b8 ----------
EXPR.strain = { brows: [[0.08, -0.3], [0.08, 0.3]], eyes: 'squeeze', mouth: 'teeth', extra: 'sweat' };
POSE.hangup = { l: [-0.1, -0.25, 'fist'], r: [0.1, -0.25, 'fist'] };
function tread(l, pts, w, seed) {   // a tyre skid mark along a polyline: dark band + tread ticks
  l.save(); l.lineCap = 'round'; l.lineJoin = 'round'; l.strokeStyle = 'rgba(26,22,38,0.85)'; l.lineWidth = w; l.beginPath(); pts.forEach(([x, y], i) => i ? l.lineTo(x, y) : l.moveTo(x, y)); l.stroke();
  l.strokeStyle = 'rgba(255,255,255,0.35)'; l.lineWidth = 3; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 16);
    for (let j = 0; j < n; j++) { const t = j / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; l.beginPath(); l.moveTo(x - 4, y - w * 0.35); l.lineTo(x + 4, y + w * 0.35); l.stroke(); } } l.restore(); }
function brakePre(c, CH, g) {
  if (CH === 'lights') {   // skid marks scorched along the cloud tops up to where the tail touches them, smoke where they end
    sticker(c, l => { for (const [dy, s0] of [[0, 1], [34, 2]]) { const r = rng(500 + s0), pts = []; for (let x = 60; x <= 610; x += 40) pts.push([x, 968 + dy + Math.sin(x / 70 + s0) * 5 + r() * 3]); tread(l, pts, 26, s0); }
      [[630, 960, 34], [670, 932, 26], [600, 995, 24]].forEach(([x, y, r], i) => puff(l, x, y, r, i % 2 ? '#B9BFCC' : '#D6DAE2', 510 + i)); }, { w: 0, shadow: false });
  }
  if (CH === 'feet') {   // the furrow his feet have dug through the clouds behind him
    sticker(c, l => { l.save(); l.strokeStyle = 'rgba(120,150,190,0.8)'; l.lineWidth = 14; l.lineCap = 'round'; l.beginPath(); l.moveTo(160, 942); l.bezierCurveTo(500, 930, 800, 950, 1110, 928); l.stroke();
      l.strokeStyle = 'rgba(255,255,255,0.9)'; l.lineWidth = 6; l.beginPath(); l.moveTo(160, 932); l.bezierCurveTo(500, 920, 800, 940, 1110, 918); l.stroke(); l.restore(); }, { w: 0, shadow: false });
  } }
function brakePost(c, CH, g) {
  const { A, C, L, Wd, ca, sa } = g, nUL = [sa, -ca], ax = t => [C[0] + ca * L * t, C[1] + sa * L * t];
  if (CH === 'lever') {   // a BRAKE lever on the hull; Dario has yanked it so hard it snapped off in his hand
    const base = ax(-0.22), B0 = [base[0] + nUL[0] * Wd * 0.5, base[1] + nUL[1] * Wd * 0.5], stub = [B0[0] + nUL[0] * 44, B0[1] + nUL[1] * 44];
    const P = ax(0.08), rim = [P[0] + nUL[0] * 112, P[1] + nUL[1] * 112], hand = [830, 290], end = [742, 560];
    sticker(c, l => {
      l.save(); l.translate(B0[0], B0[1]); l.rotate(A); mshape(l, q => rrect(q, -48, -30, 96, 40, 8), '#5C6478', { seed: 600, dx: 2, dy: 2, lw: 6 }); l.restore();
      mshape(l, q => { const p = (u, v) => [B0[0] + nUL[0] * v + ca * u, B0[1] + nUL[1] * v + sa * u]; const pts = [p(-11, 0), p(-11, 40), p(-4, 50), p(3, 38), p(11, 48), p(11, 0)]; q.moveTo(...pts[0]); pts.slice(1).forEach(pt => q.lineTo(...pt)); q.closePath(); }, '#E8322B', { seed: 601, dx: 1, dy: 1, lw: 5 });
      sparks(l, stub[0], stub[1], 12, 80, 602);
      // the snapped-off lever: red stick, black knob, jagged broken end
      const dx = end[0] - hand[0], dy = end[1] - hand[1], len = Math.hypot(dx, dy), an = Math.atan2(dy, dx);
      l.save(); l.translate(hand[0], hand[1]); l.rotate(an);
      mshape(l, q => { q.moveTo(-10, -28); q.lineTo(len, -28); q.lineTo(len + 14, -12); q.lineTo(len - 4, 0); q.lineTo(len + 12, 14); q.lineTo(len - 2, 28); q.lineTo(-10, 28); q.closePath(); }, '#E8322B', { seed: 603, dx: 2, dy: 2, lw: 6 });
      l.save(); l.translate(len * 0.56, 0); l.rotate(Math.PI); poster(l, 'BRAKE', 0, 15, fitSize(l, 'BRAKE', len * 0.56, 44), '#FFFFFF', { lwk: 0.16 }); l.restore();
      mshape(l, q => q.arc(-48, 0, 42, 0, 7), '#24222E', { seed: 604, dx: 1, dy: 1, lw: 5 }); l.restore();
      l.save(); l.globalAlpha = 0.4; l.fillStyle = '#FFFFFF'; l.beginPath(); l.arc(hand[0] + Math.cos(an) * -40, hand[1] + Math.sin(an) * -40, 9, 0, 7); l.fill(); l.restore();
      // Dario's arm out of the porthole, fist round the lever
      mshape(l, q => { const a2 = Math.atan2(hand[1] - rim[1], hand[0] - rim[0]), nx = -Math.sin(a2) * 26, ny = Math.cos(a2) * 26; q.moveTo(rim[0] + nx, rim[1] + ny); q.lineTo(hand[0] + nx, hand[1] + ny); q.lineTo(hand[0] - nx, hand[1] - ny); q.lineTo(rim[0] - nx, rim[1] - ny); q.closePath(); }, '#2F4A7A', { seed: 605, dx: 2, dy: 2, lw: 6 });
      mshape(l, q => q.arc(hand[0], hand[1], 36, 0, 7), '#EBC1A0', { seed: 606, dx: 1, dy: 1, lw: 5 });
      l.save(); l.strokeStyle = '#FFFFFF'; l.lineWidth = 7; l.lineCap = 'round'; for (const [r0, a0, a1] of [[150, 3.5, 4.2], [190, 3.6, 4.15]]) { l.beginPath(); l.arc(end[0] + 40, end[1] + 60, r0, a0, a1); l.stroke(); } l.restore();
    }, { w: 10, split: SPLIT });
    box('lever', 660, 200, 1000, 700, { touch: ['rocket', 'snap'] });
    sticker(c, l => poster(l, 'SNAP!', 370, 520, 130, '#FFD54A', { rot: -0.15, lwk: 0.14 }), { w: 12, split: SPLIT }); box('snap', 170, 390, 580, 565, { touch: ['lever'] });
  }
  if (CH === 'lights') {   // glowing red brake lights on the fins and the tail band, and SCREECH!
    const lights = [];
    for (const k of [-1, 1]) { lights.push([-0.555, k * 0.9, 'bar']); lights.push([-0.54, k * 0.24, 'dot']); }
    const W2 = ([u, v]) => [C[0] + ca * L * u - sa * Wd * v, C[1] + sa * L * u + ca * Wd * v];
    for (const [u, v] of lights) { const [x, y] = W2([u, v]); glow(c, x, y, 150, 'rgba(255,30,30,0.5)'); }
    sticker(c, l => { l.save(); l.translate(C[0], C[1]); l.rotate(A);
      for (const [u, v, kind] of lights) if (kind === 'bar') mshape(l, q => rrect(q, L * u - 60, Wd * v - 22, 120, 44, 12), '#FF2A2A', { seed: 620 + v * 10, dx: 1, dy: 1, lw: 5 }); else mshape(l, q => q.arc(L * u, Wd * v, 34, 0, 7), '#FF2A2A', { seed: 630 + v * 10, dx: 1, dy: 1, lw: 5 });
      l.fillStyle = 'rgba(255,255,255,0.7)'; for (const [u, v, kind] of lights) { l.beginPath(); l.arc(L * u - (kind === 'bar' ? 18 : 6), Wd * v - 5, 6, 0, 7); l.fill(); } l.restore(); }, { w: 0, shadow: false });
    sticker(c, l => poster(l, 'SCREECH!', 330, 360, fitSize(l, 'SCREECH!', 520, 130), '#FFFFFF', { rot: -0.12, lwk: 0.14 }), { w: 12, split: SPLIT });
    box('screech', 70, 250, 590, 410);
  }
  if (CH === 'feet') {   // Dario hanging under the rocket, leaning back, heels ploughing the clouds
    const hp = [C[0] - ca * L * 0.12 + (-sa) * Wd * 0.5, C[1] - sa * L * 0.12 + ca * Wd * 0.5], Hd = 520, th = -0.4, up = 52;
    sticker(c, l => { l.save(); l.translate(hp[0], hp[1]); l.rotate(th); fig(l, 'dario', { x: 0, y: 0.846 * Hd - up, H: Hd, f: 1, expr: 'strain', pose: 'hangup', look: 0.6 }, 700); l.restore(); }, { w: 10, split: SPLIT });
    const ft = [hp[0] - Math.sin(th) * (0.846 * Hd - up), hp[1] + Math.cos(th) * (0.846 * Hd - up)];
    sticker(c, l => { [[30, -10, 40], [80, -40, 30], [120, -5, 26], [60, 25, 34], [-10, 20, 30], [150, -50, 18]].forEach(([dx, dy, r], i) => puff(l, ft[0] + dx, ft[1] + dy, r, '#FFFFFF', 710 + i));
      l.save(); l.strokeStyle = '#FFFFFF'; l.lineWidth = 7; l.lineCap = 'round'; for (const [dx, dy, w2] of [[180, -70, 50], [200, -20, 60], [170, 30, 40]]) { l.beginPath(); l.moveTo(ft[0] + dx, ft[1] + dy); l.lineTo(ft[0] + dx + w2, ft[1] + dy - 6); l.stroke(); } l.restore(); }, { w: 4, shadow: false });
    box('dario', hp[0] - 90, hp[1] - 30, ft[0] + 120, Math.min(ft[1] + 40, 1024), { touch: ['rocket'] });
  } }
// a rising green stock-chart arrow that runs up behind the TO THE MOON lettering and out past it (owner 27 Nov)
function stockArrow(c) { const P = [[1505, 650], [1565, 570], [1612, 605], [1680, 450], [1735, 330], [1895, 128]];
  const end = P[P.length - 1], prev = P[P.length - 2], an = Math.atan2(end[1] - prev[1], end[0] - prev[0]);
  sticker(c, l => { l.save(); l.lineCap = 'round'; l.lineJoin = 'round';
    for (const [w, col] of [[44, '#1A1626'], [28, '#2BD46A']]) { l.strokeStyle = col; l.lineWidth = w; l.beginPath(); P.slice(0, -1).forEach(([x, y], i) => i ? l.lineTo(x, y) : l.moveTo(x, y)); l.lineTo(end[0] - Math.cos(an) * 40, end[1] - Math.sin(an) * 40); l.stroke(); }
    l.restore(); l.save(); l.translate(end[0], end[1]); l.rotate(an);
    mshape(l, q => { q.moveTo(30, 0); q.lineTo(-60, -52); q.lineTo(-60, 52); q.closePath(); }, '#2BD46A', { seed: 650, dx: 2, dy: 2, lw: 7 }); l.restore(); }, { w: 10, split: SPLIT });
  box('arrow', 1840, 66, 1930, 190, { touch: ['label'] }); }
// bill spacing (owner 27 Nov: "the money needs to be better padded against other elements, except clouds"):
// each bill is a circle of radius 80*k; obstacles are segments (capsules) or boxes; any clear gap under GAP px is reported
const GAP = 30;
function segDist(px, py, [ax, ay], [bx, by]) { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(px - ax - t * dx, py - ay - t * dy); }
function billPad(bills, obs) { bills.forEach(([x, y, , k], i) => { const r = 80 * k;
  for (const o of obs) { const d = o.seg ? segDist(x, y, o.seg[0], o.seg[1]) - o.r : Math.hypot(Math.max(o.b[0] - x, 0, x - o.b[2]), Math.max(o.b[1] - y, 0, y - o.b[3]));
    if (d - r < GAP) PADROWS.push(`bill ${i} at ${x},${y}: only ${Math.round(d - r)} px from ${o.name}`); }
  bills.forEach(([x2, y2, , k2], j) => { if (j > i) { const g = Math.hypot(x2 - x, y2 - y) - r - 80 * k2; if (g < GAP) PADROWS.push(`bill ${i} and bill ${j}: only ${Math.round(g)} px apart`); } }); }); }
// the final's bills (x, y, angle, size) and everything they must keep clear of, in scene coordinates
const LEVER_BILLS = [[1800, 560, -0.4, 0.9], [1780, 770, 0.35, 0.95], [1560, 830, 0.55, 0.95], [1330, 900, 0.25, 0.9], [1060, 120, -0.2, 0.85],
  [620, 120, 0.3, 0.85], [270, 220, -0.3, 0.85], [300, 700, 0.5, 0.95]];
const PLANE_BILLS = [[1800, 560, -0.4, 0.9], [1780, 770, 0.35, 0.95], [1560, 830, 0.55, 0.95], [1330, 900, 0.25, 0.9], [1060, 120, -0.2, 0.85],
  [700, 130, 0.3, 0.85], [260, 720, -0.3, 0.9], [330, 920, 0.5, 0.95]];
function finalObstacles({ A, C, L, Wd, ca, sa }, CH = 'lever') { const P = t => [C[0] + ca * L * t, C[1] + sa * L * t], off = ([x, y], u, v) => [x + ca * u - sa * v, y + sa * u + ca * v], nUL = [sa, -ca];
  const tail = P(-0.54), port = P(0.08), rim = [port[0] + nUL[0] * 112, port[1] + nUL[1] * 112], base = P(-0.22), stub = [base[0] + nUL[0] * (Wd * 0.5 + 44), base[1] + nUL[1] * (Wd * 0.5 + 44)];
  const AP = [[1505, 650], [1565, 570], [1612, 605], [1680, 450], [1735, 330], [1895, 128]], o = [];
  o.push({ name: 'rocket body', seg: [tail, P(0.5)], r: Wd / 2 + 14 }, { name: 'porthole', seg: [port, port], r: 144 });
  for (const k of [-1, 1]) o.push({ name: 'fin', seg: [off(C, -0.42 * L, k * 0.42 * Wd), off(C, -0.62 * L, k * 0.95 * Wd)], r: 34 });
  o.push({ name: 'flame', seg: [tail, [tail[0] - ca * 380, tail[1] - sa * 380]], r: 110 });
  if (CH === 'lever') o.push({ name: 'lever', seg: [[830, 290], [742, 560]], r: 48 }, { name: 'arm', seg: [rim, [830, 290]], r: 40 }, { name: 'knob', seg: [[858, 245], [858, 245]], r: 56 }, { name: 'sparks', seg: [stub, stub], r: 70 });
  if (CH === 'plane') { const { head, r, nose, wing, keel, fold } = SAMP; o.push({ name: 'Sam', seg: [[head[0], head[1] - 20], [head[0], head[1] + 110]], r: r * 1.3 }, { name: 'paper plane', seg: [wing, nose], r: 20 }, { name: 'paper plane', seg: [keel, nose], r: 20 }, { name: 'paper plane', seg: [fold, fold], r: 70 }, { name: 'Sam steam', seg: [[head[0] + 96, head[1] - 104], [head[0] + 96, head[1] - 104]], r: 30 }); }
  for (let i = 1; i < AP.length; i++) o.push({ name: 'arrow', seg: [AP[i - 1], AP[i]], r: i === AP.length - 1 ? 40 : 32 });
  if (CH === 'lever') o.push({ name: 'SNAP!', b: [170, 390, 580, 565] }); o.push({ name: 'TO THE MOON', b: [1470, 90, 1860, 440] });
  return o; }
function thumbF(c) {
  if (V > 1 && V < 8) return rocketShot(c, FV[V]);
  const CH = BR ? { 1: 'yellowT', 2: 'orangeT', 3: 'hazard', 4: 'anchor', 5: 'ball', 6: 'lever', 7: 'lights', 8: 'feet', 9: 'plane' }[BR] : { 1: 'yellow', 8: 'stripe', 9: 'red' }[V];
  vgrad(c, [[0, '#071B4D'], [0.6, '#1466D6'], [1, '#55C8FF']]);
  rays(c, 1500, 120, 22, '#BFE8FF', 0.12, 61);
  clipDo(c, q => q.rect(0, 0, W, H), () => halftone(c, 'rgba(255,255,255,0.1)', 24, (x, y) => clamp(1 - y / 900) * 0.7));
  cloudBank(c);   // owner 27 Nov: clouds on one straight line, bigger, filling down to the bottom
  const FIN = CH === 'lever' || CH === 'plane', OX = FIN ? -70 : 0; c.save(); c.translate(OX, 0); BOXDX = OX;   // owner 27 Nov: the final scene sits a bit further left
  const G0 = CH === 'feet' ? { A: -0.3, C: [1030, 470], L: 760, Wd: 200 } : { A: -0.85, C: [1060, 560], L: 880, Wd: 230 };   // idea 4 flies low and flat so his feet reach the clouds
  const A = G0.A, C = G0.C, L = G0.L, Wd = G0.Wd, ca = Math.cos(A), sa = Math.sin(A), tail = [C[0] - ca * L * 0.54, C[1] - sa * L * 0.54], NEWB = ['lever', 'lights', 'feet'].includes(CH), GG = { A, C, L, Wd, ca, sa, tail };
  // the parachute: a real inflated canopy, mouth open toward the rocket's tail, lines gathered into one riser
  const CAN = [385, 455]; if (SA) samJealous(c, SA);   // Sam behind the brake
  if (CH === 'plane') samPlane(c); else if (CH === 'anchor' || CH === 'ball') brakeAlt(c, CH === 'ball' ? (SA ? [300, 570] : [330, 430]) : [360, 420], tail, CH, 64); else if (!NEWB && CH !== 'plane') chuteBig(c, CAN, tail, CH, 64);
  if (NEWB) brakePre(c, CH, GG);
  sticker(c, l => { flame(l, tail[0], tail[1], A, 420, 210, 66); rocket(l, C[0], C[1], A, L, Wd, 70);
    // Dario in the porthole
    const P = [C[0] + ca * L * 0.08, C[1] + sa * L * 0.08], R = 112 * Wd / 230;
    mshape(l, q => q.arc(P[0], P[1], R + 18, 0, 7), '#8A93A6', { seed: 75, dx: 2, dy: 2, lw: 6 });
    l.save(); l.beginPath(); l.arc(P[0], P[1], R, 0, 7); l.clip(); l.fillStyle = '#BFE8FF'; l.fillRect(P[0] - R, P[1] - R, 2 * R, 2 * R);
    if (CH !== 'feet') fig(l, 'dario', { x: P[0] + 6, y: P[1] + 0.8 * 520 - 6, H: 520, f: 1, expr: CH === 'lever' ? 'shocked' : CH === 'plane' ? 'excited' : 'cringe', pose: 'hang', look: 0.6 }, 76); l.restore();
    l.save(); l.globalAlpha = 0.5; l.strokeStyle = '#FFFFFF'; l.lineWidth = 9; l.lineCap = 'round'; l.beginPath(); l.arc(P[0], P[1], R * 0.75, 3.7, 4.4); l.stroke(); l.restore();
    mshape(l, q => q.arc(P[0], P[1], R, 0, 7), null, { seed: 77, lw: 7 }); }, { w: 14, split: SPLIT });
  if (CH === 'feet') box('rocket', 600, 250, 1440, 720, { touch: ['dario'] }); else box('rocket', 640, 160, 1440, 960, { touch: ['chute', 'lever', 'sam'] });
  if (NEWB) brakePost(c, CH, GG);
  // speed lines along the body
  c.save(); c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineCap = 'round'; c.lineWidth = 8; for (const [o, l0] of [[-170, 260], [170, 320], [-250, 180]].filter(([o]) => !(CH === 'feet' && o > 0) && !(FIN && o < 0))) { const px = C[0] - sa * o, py = C[1] + ca * o; c.beginPath(); c.moveTo(px - ca * 120, py - sa * 120); c.lineTo(px - ca * (120 + l0), py - sa * (120 + l0)); c.stroke(); } c.restore();
  if (FIN) stockArrow(c);
  moonLabel(c, MS);   // TO THE MOON (owner 27 Nov: no price tag); styles in moonLabel
  // cash everywhere: bills swirling around the rocket and in its wake
  const BILLS = CH === 'plane' ? PLANE_BILLS : CH === 'lever' ? LEVER_BILLS : [CH === 'lever' ? [1780, 720, 0.35, 1.0] : [1520, 600, 0.35, 1.05], [1790, 580, -0.4, 0.9], CH === 'lever' ? [1500, 900, -0.2, 1.0] : [1400, 790, -0.2, 1.1],   // final: bills kept off the stock arrow
   [1640, 760, 0.55, 0.95], CH === 'feet' ? [1330, 980, 0.25, 0.9] : [1220, 880, 0.25, 0.9], [1000, 240, -0.5, 1.0],
   [950, 110, 0.3, 0.85], [1180, 110, -0.15, 0.8], CH === 'lights' ? [520, 690, 0.6, 1.0] : [440, 930, 0.6, 1.0], CH === 'lights' ? [330, 560, -0.35, 0.8] : [600, 980, -0.35, 0.8], [1830, 860, 0.2, 0.75]];
  BILLS.forEach(([x, y, a, k], i) => sticker(c, l => bill(l, x, y, a, k, 2100 + i * 10), { w: 6, shadowA: 0.2 }));
  if (FIN) billPad(BILLS, finalObstacles(GG, CH));
  c.restore(); BOXDX = 0;
  vignette(c, 0.3); paperTooth(c, 8, 0.04);
}

// ---------- rocket variations (owner, 27 Nov: "I like the rocket, it's pretty funny" -> other layouts, simpler ones, colour accents) ----------
// o: bg(c), A (axis angle), C (centre), L, Wd, col (rocket colours), chute { d (back along the axis), up (sideways), s, col, text }, side (+1/-1 which side the chute goes),
//    label { x, y, w, h, plate, two, tril, one } | null, paint (words on the fuselage), bills [[x, y, a]], speed, clouds, coin { x, y, r }, vig, split:false
function rocketShot(c, o) {
  o.bg(c);
  if (o.coin) { const { x, y, r } = o.coin; glow(c, x, y, r * 1.9, 'rgba(255,214,90,0.35)');
    sticker(c, l => { mshape(l, q => q.arc(x, y, r, 0, 7), '#FFC21A', { seed: 3001, dx: 6, dy: 5, lw: 8 }); mshape(l, q => q.arc(x, y, r * 0.8, 0, 7), '#FFD54A', { seed: 3002, dx: 4, dy: 3, lw: 5 });
      poster(l, '$2T', x, y + r * 0.2, r * 0.62, '#E89B00', { lwk: 0.08 }); }, { w: 10 }); box('coin', x - r - 10, y - r - 10, x + r + 10, y + r + 10); }
  if (o.clouds) sticker(c, l => { const r = rng(62); for (let i = 0; i < 9; i++) { const x = 100 + i * 230 + r() * 60, y = 1010 + r() * 40, s2 = 120 + r() * 60; mshape(l, q => { q.arc(x, y, s2, Math.PI, 0); q.arc(x + s2 * 0.9, y + 10, s2 * 0.7, Math.PI, 0); q.closePath(); }, '#FFFFFF', { seed: 63 + i, dx: 0, dy: 0, lw: 5 }); } }, { w: 0, shadow: false });
  const { A, C, L, Wd } = o, ca = Math.cos(A), sa = Math.sin(A), ax = [ca, sa], up = [sa * (o.side || 1), -ca * (o.side || 1)], tail = [C[0] - ca * L * 0.54, C[1] - sa * L * 0.54], nose = [C[0] + ca * L * 0.5, C[1] + sa * L * 0.5];
  const split = o.split === false ? null : SPLIT;
  // the parachute: behind the tail and off to one side, its dome turned away from the rocket
  const ch = o.chute, CAN = [tail[0] - ax[0] * ch.d + up[0] * ch.up, tail[1] - ax[1] * ch.d + up[1] * ch.up], dv = [CAN[0] - tail[0], CAN[1] - tail[1]], rot = Math.atan2(dv[1], dv[0]) + Math.PI / 2, cr = 230 * ch.s;
  sticker(c, l => { l.save(); l.strokeStyle = '#1A1626'; l.lineWidth = 4; for (const k of [-0.95, -0.4, 0.4, 0.95]) { const px = CAN[0] + Math.cos(rot) * k * cr, py = CAN[1] + Math.sin(rot) * k * cr; l.beginPath(); l.moveTo(px, py); l.lineTo(tail[0], tail[1]); l.stroke(); } l.restore();
    l.save(); l.translate(CAN[0], CAN[1]); l.rotate(rot); l.scale(ch.s, ch.s);
    mshape(l, q => { q.moveTo(-230, 40); q.quadraticCurveTo(-200, -190, 0, -200); q.quadraticCurveTo(200, -190, 230, 40); q.quadraticCurveTo(115, 0, 0, 40); q.quadraticCurveTo(-115, 0, -230, 40); q.closePath(); }, ch.col || '#FFD54A', { seed: 64, dx: 5, dy: 4, lw: 7 / ch.s });
    for (const x of [-110, 0, 110]) mshape(l, q => { q.moveTo(x, -190 + Math.abs(x) * 0.2); q.quadraticCurveTo(x * 1.1, -60, x, 22); }, null, { seed: 65 + x, lw: 4 / ch.s });
    poster(l, 'BRAKE', 0, -70, 72, ch.text || '#E8322B', { lwk: 0.13 }); l.restore(); }, { w: 10, split });
  box('chute', CAN[0] - cr - 15, CAN[1] - cr - 15, CAN[0] + cr + 15, CAN[1] + cr + 15);
  sticker(c, l => { flame(l, tail[0], tail[1], A, o.flame || 420, Wd * 0.9, 66); rocket(l, C[0], C[1], A, L, Wd, 70, o.col || {});
    if (o.paint) { const pt = o.paintAt ?? -0.22; l.save(); l.translate(C[0] + ca * L * pt, C[1] + sa * L * pt); l.rotate(A); poster(l, o.paint, 0, Wd * 0.2 * (o.paintK ?? 1), Wd * 0.56 * (o.paintK ?? 1), (o.col || {}).acc || '#E8322B', { lwk: 0.1 }); l.restore(); }
    const P = [C[0] + ca * L * 0.1, C[1] + sa * L * 0.1], R = Wd * 0.49;
    mshape(l, q => q.arc(P[0], P[1], R + Wd * 0.08, 0, 7), (o.col || {}).rim || '#8A93A6', { seed: 75, dx: 2, dy: 2, lw: 6 });
    l.save(); l.beginPath(); l.arc(P[0], P[1], R, 0, 7); l.clip(); l.fillStyle = (o.col || {}).glass || '#BFE8FF'; l.fillRect(P[0] - R, P[1] - R, 2 * R, 2 * R);
    const Hd = R * 4.65; fig(l, 'dario', { x: P[0] + R * 0.05, y: P[1] + 0.8 * Hd - R * 0.05, H: Hd, f: 1, expr: 'cringe', pose: 'hang', look: 0.6 }, 76); l.restore();
    l.save(); l.globalAlpha = 0.5; l.strokeStyle = '#FFFFFF'; l.lineWidth = Math.max(6, R * 0.08); l.lineCap = 'round'; l.beginPath(); l.arc(P[0], P[1], R * 0.75, 3.7, 4.4); l.stroke(); l.restore();
    mshape(l, q => q.arc(P[0], P[1], R, 0, 7), null, { seed: 77, lw: 7 }); }, { w: 14, split });
  const xs = [nose[0], tail[0]], ys = [nose[1], tail[1]];
  box('rocket', Math.min(...xs) - Wd * 0.5, Math.min(...ys) - Wd * 0.5, Math.max(...xs) + Wd * 0.5, Math.max(...ys) + Wd * 0.5, { edge: true, stamp: true, touch: ['chute', 'coin'] });
  if (o.speed) { c.save(); c.strokeStyle = o.speedCol || 'rgba(255,255,255,0.8)'; c.lineCap = 'round'; c.lineWidth = 8;
    for (const [k, l0] of [[-0.85, 260], [0.85, 320], [-1.15, 180], [1.15, 200]]) { const px = C[0] + up[0] * Wd * k, py = C[1] + up[1] * Wd * k; c.beginPath(); c.moveTo(px - ca * L * 0.15, py - sa * L * 0.15); c.lineTo(px - ca * (L * 0.15 + l0), py - sa * (L * 0.15 + l0)); c.stroke(); } c.restore(); }
  if (o.label) { const b = o.label; sticker(c, l => { mshape(l, q => rrect(q, b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, 24), b.plate, { seed: 78, dx: 5, dy: 4, lw: 7 });
      if (b.one) poster(l, b.one, b.x, b.y + b.h * 0.22, b.h * 0.62, b.two, { lwk: 0.1 });
      else { poster(l, '$2', b.x, b.y + b.h * 0.07, b.h * 0.56, b.two, { lwk: 0.1 }); poster(l, 'TRILLION', b.x, b.y + b.h * 0.38, b.h * 0.28, b.tril, { lwk: 0.12 }); } }, { w: 12 });
    box('label', b.x - b.w / 2, b.y - b.h / 2, b.x + b.w / 2, b.y + b.h / 2); }
  (o.bills || []).forEach(([x, y, a], i) => { sticker(c, l => bill(l, x, y, a, 1.0, 2100 + i * 10), { w: 6, shadowA: 0.2 }); box('bill' + i, x - 85, y - 55, x + 85, y + 55, { touch: ['rocket'] }); });
  vignette(c, o.vig ?? 0.3); paperTooth(c, 8, 0.04);
}
function starsBg(c, top, bot, seed) { vgrad(c, [[0, top], [1, bot]]); const r = rng(seed); for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * H, s2 = r() < 0.15 ? 4 : 2; c.fillStyle = r() < 0.2 ? '#FFE9A0' : '#FFFFFF'; c.globalAlpha = 0.5 + r() * 0.5; c.fillRect(x, y, s2, s2); } c.globalAlpha = 1; }
const FV = {
  // F2 · vertical hero: the rocket stands nearly upright on the right third, the chute hangs off its left, the price top left. Night navy, white rocket.
  2: { bg: c => { starsBg(c, '#060B24', '#16285C', 91); radial(c, 1200, 420, 700, [[0, 'rgba(90,150,255,0.35)'], [1, 'rgba(90,150,255,0)']]); },
       A: -1.42, C: [1250, 620], L: 980, Wd: 260, chute: { d: -380, up: 560, s: 0.85 }, side: 1, speed: true,
       label: { x: 430, y: 220, w: 400, h: 260, plate: '#FFD54A', two: '#E8322B', tril: '#1A1626' } },
  // F3 · simplest: one huge rocket corner to corner, the chute and nothing else. Yellow pop, navy trim.
  3: { bg: c => { c.fillStyle = '#FFC21A'; c.fillRect(0, 0, W, H); radial(c, 1700, 160, 1300, [[0, '#FFF7D6'], [0.35, '#FFD54A'], [1, '#FF9F00']]); rays(c, 1700, 160, 24, '#FF7A00', 0.22, 92); },
       A: -0.45, C: [1220, 520], L: 1300, Wd: 300, chute: { d: 120, up: 330, s: 0.85 }, side: 1, speed: true, speedCol: 'rgba(255,255,255,0.9)', vig: 0.12,
       col: { acc: '#1E3A8A', rim: '#1E3A8A' } },
  // F4 · porthole close-up: the hull fills the right, Dario's face big, $2T painted on the hull; the chute small and far. Cyan sky, pink trim.
  4: { bg: c => { vgrad(c, [[0, '#0A6E9C'], [1, '#43D6FF']]); rays(c, 300, 120, 22, '#FFFFFF', 0.12, 93); clipDo(c, q => q.rect(0, 0, W, H), () => halftone(c, 'rgba(255,255,255,0.12)', 24, (x, y) => clamp(1 - x / 1400) * 0.7)); },
       A: -1.0, C: [1360, 500], L: 1700, Wd: 520, chute: { d: -660, up: 860, s: 0.7 }, side: 1, speed: true, paint: '$2T', paintAt: -0.2, paintK: 0.8, flame: 300,
       col: { acc: '#FF3D8B', rim: '#2B2B2B' } },
  // F5 · into space: the rocket heads for a giant gold coin moon stamped $2T. Deep purple space.
  5: { bg: c => { starsBg(c, '#12062E', '#3A0E6B', 95); radial(c, 1580, 260, 900, [[0, 'rgba(255,170,60,0.25)'], [1, 'rgba(255,170,60,0)']]); },
       A: -0.55, C: [960, 650], L: 820, Wd: 220, chute: { d: 140, up: 330, s: 0.68 }, side: 1, coin: { x: 1610, y: 270, r: 200 }, speed: true },
  // F6 · flat and minimal: one red, a white rocket with navy trim, a yellow chute, one word. No rays, no dots, no colour split.
  6: { bg: c => { c.fillStyle = '#E8322B'; c.fillRect(0, 0, W, H); },
       A: -0.95, C: [1160, 560], L: 900, Wd: 240, chute: { d: 40, up: 330, s: 0.8, text: '#0E1D3D' }, side: 1, vig: 0.15, split: false,
       col: { acc: '#0E1D3D', rim: '#0E1D3D' }, label: { x: 400, y: 200, w: 380, h: 170, plate: '#FFFFFF', two: '#E8322B', one: '$2T' } },
  // F7 · F1's layout re-coloured: sunset sky (purple to magenta to orange), teal trim, navy label.
  7: { bg: c => { vgrad(c, [[0, '#3A0E6B'], [0.55, '#E8325B'], [1, '#FFB000']]); rays(c, 1500, 120, 22, '#FFE7B0', 0.14, 97); clipDo(c, q => q.rect(0, 0, W, H), () => halftone(c, 'rgba(40,0,60,0.25)', 24, (x, y) => clamp(1 - y / 900) * 0.7)); },
       A: -0.85, C: [1060, 560], L: 880, Wd: 230, chute: { d: 60, up: 460, s: 0.95 }, side: 1, clouds: true, speed: true, col: { acc: '#14A3A0' },
       label: { x: 1680, y: 210, w: 360, h: 240, plate: '#0E1D3D', two: '#FFD54A', tril: '#FFFFFF' }, bills: [[1660, 470, 0.4], [1440, 520, -0.3]] },
};

// ================= G · THE ROLLERCOASTER: $83 -> $111.50 at the open -> under $83 five days later (F32, F33, F36) =================
function thumbG(c) {
  vgrad(c, [[0, '#2B0B6B'], [0.55, '#8A1E9E'], [1, '#FF4F7B']]);
  radial(c, 560, 260, 700, [[0, 'rgba(255,214,90,0.55)'], [1, 'rgba(255,214,90,0)']]);
  clipDo(c, q => q.rect(0, 0, W, H), () => halftone(c, 'rgba(20,0,50,0.3)', 24, (x, y) => clamp(y / 1080) * 0.9));
  const ty = y => 360 + y * 0.68, Y83 = ty(690);   // the track drawn lower so the rider on the crest stays in frame
  // the track: from the $83 line up to the peak, then a steep drop to just under the line
  const T = [[-40, 690], [160, 694], [330, 600], [470, 360], [600, 250], [720, 240], [830, 300], [960, 520], [1080, 760], [1200, 830], [1360, 790], [1520, 730], [1700, 740], [1960, 735]].map(([x, y]) => [x, ty(y)]);
  const curve = (q, off = 0) => { q.moveTo(T[0][0], T[0][1] + off); for (let i = 1; i < T.length - 1; i++) q.quadraticCurveTo(T[i][0], T[i][1] + off, (T[i][0] + T[i + 1][0]) / 2, (T[i][1] + T[i + 1][1]) / 2 + off); q.lineTo(T[T.length - 1][0], T[T.length - 1][1] + off); };
  sticker(c, l => { for (let x = 100; x < 1900; x += 140) { let y = 2000; for (let i = 0; i < T.length - 1; i++) if (x >= T[i][0] && x <= T[i + 1][0]) y = lerp(T[i][1], T[i + 1][1], (x - T[i][0]) / (T[i + 1][0] - T[i][0])); mshape(l, q => q.rect(x - 9, y + 20, 18, 1100 - y), '#3B2A6B', { seed: 2200 + x, dx: 0, dy: 0, lw: 4 }); }
    l.strokeStyle = '#1A1626'; l.lineCap = 'round'; l.lineJoin = 'round'; l.lineWidth = 46; l.beginPath(); curve(l, 8); l.stroke();
    l.strokeStyle = '#FFFFFF'; l.lineWidth = 30; l.beginPath(); curve(l, 8); l.stroke();
    l.strokeStyle = '#E8322B'; l.lineWidth = 12; l.setLineDash([22, 26]); l.beginPath(); curve(l, 8); l.stroke(); l.setLineDash([]); }, { w: 8 });
  box('track', -40, ty(230), 1960, 1080, { edge: true, stamp: true, touch: ['cart', 'peak', 'sticker'] });
  // the $83 level, dashed across
  c.save(); c.strokeStyle = '#FFD54A'; c.lineWidth = 7; c.setLineDash([26, 20]); c.beginPath(); c.moveTo(60, Y83 - 30); c.lineTo(1860, Y83 - 30); c.stroke(); c.restore();
  // the cart on the drop with the host, arms up
  const CT = [770, ty(262) - 4], ang = 0.2;
  sticker(c, l => { l.save(); l.translate(CT[0], CT[1]); l.rotate(ang); fig(l, 'host', { x: 0, y: -45, H: 470, f: 1, expr: 'excited', pose: 'cheer', look: 0.6 }, 2300);
    mshape(l, q => { q.moveTo(-150, -175); q.lineTo(150, -175); q.lineTo(132, -40); q.lineTo(-132, -40); q.closePath(); }, '#E8322B', { seed: 2301, dx: 4, dy: 3, lw: 6 });
    for (const x of [-70, 70]) mshape(l, q => q.arc(x, -30, 22, 0, 7), '#3B3B48', { seed: 2302 + x, dx: 2, dy: 2, lw: 5 }); l.restore(); }, { w: 12, split: SPLIT });
  box('cart', CT[0] - 170, CT[1] - 330, CT[0] + 200, CT[1] + 40, { touch: ['track', 'peak'] });
  // labels: the opening price at the peak, the $83 sticker at the start
  sticker(c, l => { l.save(); l.translate(1120, 330); l.rotate(-0.05); mshape(l, q => rrect(q, -170, -56, 340, 112, 18), '#16B35A', { seed: 2310, dx: 5, dy: 4, lw: 6 }); l.restore(); poster(l, '$111.50', 1120, 358, 78, '#FFFFFF', { rot: -0.05, lwk: 0.13 }); }, { w: 10 });
  box('peak', 1120 - 185, 330 - 70, 1120 + 185, 330 + 70);
  sticker(c, l => { l.save(); l.translate(230, 640); l.rotate(-0.12); mshape(l, q => q.arc(0, 0, 118, 0, 7), '#FFD54A', { seed: 2320, dx: 5, dy: 4, lw: 7 }); l.restore(); poster(l, '$83', 230, 676, 104, '#E8322B', { rot: -0.12, lwk: 0.12 }); }, { w: 12 });
  box('sticker', 230 - 130, 640 - 130, 230 + 130, 640 + 130, { touch: ['track'] });
  // the end, under the line: a small red down arrow
  sticker(c, l => { mshape(l, q => { q.moveTo(1460, 880); q.lineTo(1540, 880); q.lineTo(1540, 920); q.lineTo(1590, 920); q.lineTo(1500, 1010); q.lineTo(1410, 920); q.lineTo(1460, 920); q.closePath(); }, '#E8322B', { seed: 2330, dx: 4, dy: 3, lw: 6 }); }, { w: 10 });
  box('arrow', 1400, 870, 1600, 1015, { touch: ['track'] });
  vignette(c, 0.35); paperTooth(c, 9, 0.04);
}

// ================= H · IPO DAY: the bell rings on one side, the crowd protests on the other (F32, F35) =================
function bellBig(c, x, y, s, rot, seed) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => { q.moveTo(-74, 40); q.quadraticCurveTo(-70, -60, 0, -70); q.quadraticCurveTo(70, -60, 74, 40); q.lineTo(88, 56); q.lineTo(-88, 56); q.closePath(); }, '#FFC21A', { seed, dx: 4, dy: 3, lw: 5 });
  c.save(); c.globalAlpha = 0.5; c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(-34, -20, 12, 34, 0.3, 0, 7); c.fill(); c.restore();
  mshape(c, q => q.arc(0, 66, 16, 0, 7), '#4A4A57', { seed: seed + 1, dx: 1, dy: 1, lw: 4 }); mshape(c, q => { q.moveTo(0, -70); q.lineTo(0, -100); }, null, { seed: seed + 2, lw: 8 }); c.restore(); }
function thumbH(c) {
  // diagonal split: warm gold left, cold blue right
  c.fillStyle = '#0D1B3D'; c.fillRect(0, 0, W, H); radial(c, 1500, 520, 900, [[0, '#2C4E8C'], [1, '#0D1B3D']]);
  clipDo(c, q => { q.moveTo(0, 0); q.lineTo(1080, 0); q.lineTo(860, H); q.lineTo(0, H); q.closePath(); }, () => { c.fillStyle = '#FFB000'; c.fillRect(0, 0, W, H); radial(c, 480, 300, 900, [[0, '#FFF6CF'], [0.4, '#FFD54A'], [1, '#FF8A00']]); rays(c, 480, 300, 24, '#FFFFFF', 0.22, 81); });
  c.save(); c.strokeStyle = '#1A1626'; c.lineWidth = 10; c.beginPath(); c.moveTo(1080, -10); c.lineTo(860, H + 10); c.stroke(); c.restore();
  // confetti on the warm side
  clipDo(c, q => { q.moveTo(0, 0); q.lineTo(1060, 0); q.lineTo(840, H); q.lineTo(0, H); q.closePath(); }, () => { const r = rng(82); for (let i = 0; i < 70; i++) { c.save(); c.translate(r() * 1050, r() * 1080); c.rotate(r() * 6); c.fillStyle = ['#E8322B', '#16B35A', '#2E8BFF', '#FFFFFF', '#9B4DFF'][i % 5]; c.fillRect(-12, -6, 24, 12); c.restore(); } });
  // the bell and Dario ringing it
  const BL = [620, 250], D = { k: 'dario', x: 420, y: 1420, H: 1020, f: 1, expr: 'grin', look: 0.8 };
  POSE.ringH = { l: [-0.03, 0.26, 'fist'], r: poseFor(D, 'r', BL[0] - 60, BL[1] + 250) };
  sticker(c, l => { l.save(); l.strokeStyle = '#7A4A2A'; l.lineWidth = 9; l.beginPath(); l.moveTo(BL[0], BL[1] + 130); l.quadraticCurveTo(BL[0] - 10, BL[1] + 200, BL[0] - 60, BL[1] + 250); l.stroke(); l.restore();
    bellBig(l, BL[0], BL[1], 1.7, 0.18, 2400); fig(l, 'dario', { ...D, pose: 'ringH' }, 2410); }, { w: 14, split: SPLIT });
  sparks(c, BL[0], BL[1], 22, 300, 83, ['#FFFFFF', '#FFF2A8']);
  box('bell', BL[0] - 170, BL[1] - 180, BL[0] + 170, BL[1] + 130); box('dario', ...headBox(D), { touch: ['bell'] });
  // the crowd on the cold side, placards up (blank, the chant is not quoted on the thumbnail)
  const crowd = [['c1', 1195, 1, 0.02], ['c5', 1435, -1, -0.02], ['c3', 1675, -1, 0.02]];
  sticker(c, l => crowd.forEach(([k, x, f, rot], i) => { const o = { x, y: 1360 + (i % 2) * 30, H: 720, f, expr: i % 2 ? 'fedup' : 'shocked', look: -0.5 * f, rot };
      const top = [x + f * 20, o.y - 0.8 * o.H - 330 - (i % 2) * 20];
      l.save(); l.strokeStyle = '#7A4A2A'; l.lineWidth = 12; l.beginPath(); l.moveTo(top[0], top[1] + 60); l.lineTo(top[0], top[1] + 300); l.stroke(); l.restore();
      mshape(l, q => rrect(q, top[0] - 95, top[1] - 70, 190, 140, 10), '#FFFFFF', { seed: 2500 + i, dx: 4, dy: 3, lw: 6 });
      mshape(l, q => { q.moveTo(top[0] - 45, top[1] - 35); q.lineTo(top[0] + 45, top[1] + 35); q.moveTo(top[0] + 45, top[1] - 35); q.lineTo(top[0] - 45, top[1] + 35); }, null, { seed: 2510 + i, lw: 16, ink: '#E8322B' });
      POSE['plac' + i] = { l: [-0.03, 0.26, 'fist'], r: poseFor(o, 'r', top[0], top[1] + 220) }; fig(l, k, { ...o, pose: 'plac' + i }, 2520 + i);
      box('person' + i, ...headBox(o), { touch: ['person' + (i - 1), 'person' + (i + 1)] }); }), { w: 12, split: SPLIT });
  vignette(c, 0.4); paperTooth(c, 10, 0.04);
}

function drawThumb(k) { const c = X(); BOIL = 0; BOXES = []; BOXDX = 0; PADROWS = []; V = +(k[1] || 1); MS = k[2] || ''; BR = k[3] || ''; SA = k[4] || ''; k = k[0]; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); ({ A: thumbA, B: thumbB, C: thumbC, D: thumbD, E: thumbE, F: thumbF, G: thumbG, H: thumbH })[k](c); window.LAYOUT_ROWS = LAYOUT().concat(PADROWS); }
