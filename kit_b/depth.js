// Billion Counter kit B · depth.js (6 Dec 2026, owner: "Test options 1 and 2"; option 1 of the papercraft depth review).
// OPT-IN: nothing here runs unless a page calls it, so every existing page (and the look-test fingerprints) stays identical.
// Load after stage.js (and after places.js / host_outside.js when the page uses them).
//
// The ideas come from xikhar/papercraft (MIT, reviewed 6 Dec): a scene reads as paper with depth when (1) its sheets sit at
// different heights and move apart when the camera moves (parallax), (2) every lifted sheet drops a short soft shadow in the
// scene's own warm colour (never black) and shows a pale edge on the side facing the light, (3) what is far from the subject
// is a little soft, and (4) cards rise on a hinge with a springy overshoot. All of it is redrawn in our marker look: the
// drawings themselves are unchanged, only how the sheets are stacked, lit and moved.
//
//   drawDepth(c, mv, shot, t, planes, o)   one shot drawn as stacked sheets, back to front. A plane is
//       { draw(q, k), p, lift, blur, alpha }   draw paints in page coordinates (exactly like drawShot's draw);
//       p      parallax: 1 = the focus plane (moves exactly as drawShot), < 1 farther (moves less: 0.7 the back wall),
//              > 1 nearer (moves more: 1.3 a person in front, 1.6 a foreground prop at the bottom edge)
//       lift   how far the sheet stands off the one below, in page px (0 = printed on it: no shadow, no edge). 6-14 for
//              people and furniture, 18-30 for a foreground card. The shadow falls away from the light (DEPTH.light).
//       blur   px of softness for this sheet (default from o.dof: dof x |p - focus| x zoom)
//   At the shot's first frame every plane lines up exactly as the flat drawing (the composition is authored flat, as now);
//   as the camera moves, the planes part. Handheld drift and impact shake part them too. tilt / ots / whip go on top.
//   o = { light, shadow, alpha, lip, lipCol, dof, focus } overrides DEPTH for this shot.
//   lifted(c, lift, fn, o)      an overlay (the ledger card, the burn meter) drawn as a sheet lifted off the page
//   flapRise(d, size), flapFall(d, size)   papercraft's FlapSpring (rise: fast, 8-15 % overshoot, a 4.5 Hz quiver, still by ~1 s;
//                                fall: a twitch, a soft drop, one small slap), as pure functions of time since the trigger
//   hingeUp(c, p, x, y, fn, o)   draws fn as a card standing up on a hinge at its base line y (p from flapRise / flapFall:
//                                0 = lying flat, 1 = standing), with its shadow growing as it rises
//   MOVE.truck(f, o)             a sideways camera move made for depth shots (a pan of 150 px with a little push)

const DEPTH = { light: [-0.55, -0.83], shadow: '74,46,24', alpha: 0.3, lip: 0.4, lipCol: '#FFF7E6', dof: 0, focus: 1 };

// the camera of one plane: the shot's camera with its movement since the shot began scaled by p (zoom as a power, so a far
// plane grows less in a push and a near one more)
function planeCam(mv, s, t, p) { const k = shotCam(mv, s, t), a = shotCam(mv, s, s[1]);
  return { z: a.z * Math.pow(k.z / a.z, p), fx: a.fx + (k.fx - a.fx) * p, fy: a.fy + (k.fy - a.fy) * p, ox: k.ox * p, oy: k.oy * p, rot: k.rot }; }

// the pale lip on the edges of M facing the light: M minus itself shifted away from the light, tinted
function lipBand(M, lx, ly, w, col) { const E = layer(), e = E.getContext('2d'); e.drawImage(M, 0, 0); e.globalCompositeOperation = 'destination-out';
  e.drawImage(M, -lx * w, -ly * w); e.globalCompositeOperation = 'source-in'; e.fillStyle = col; e.fillRect(0, 0, W, H); return E; }

// one sheet onto the stack: blur, the drop shadow (warm, soft, away from the light), the lit edge
function depthSheet(a, L, lift, blur, D, alpha) { const [lx, ly] = D.light;
  a.save(); if (blur > 0.3) a.filter = `blur(${blur.toFixed(2)}px)`;
  if (lift > 0.2) { a.shadowColor = `rgba(${D.shadow},${alpha ?? D.alpha})`; a.shadowBlur = 3 + lift * 0.4; a.shadowOffsetX = -lx * lift; a.shadowOffsetY = -ly * lift; }
  a.drawImage(L, 0, 0); a.restore();
  if (lift > 0.2 && D.lip > 0 && blur < 1.2) { a.save(); a.globalAlpha = D.lip; a.drawImage(lipBand(L, lx, ly, Math.min(3, 1.2 + lift * 0.08), D.lipCol), 0, 0); a.restore(); } }

function drawDepth(c, mv, s, t, planes, o = {}) { const D = { ...DEPTH, ...o }, amp = BOIL_AMP, sc0 = SHADOW_COL; SHADOW_COL = D.shadow;
  try { const A = layer(), a = A.getContext('2d');
    for (const P of planes) { const p = P.p ?? 1, k = planeCam(mv, s, t, p), L = layer(), q = L.getContext('2d');
      q.save(); q.translate(W / 2 + k.ox, H / 2 + k.oy); q.rotate(k.rot); q.scale(k.z, k.z); q.translate(-k.fx, -k.fy);
      BOIL_AMP = amp / k.z; P.draw(q, k); BOIL_AMP = amp; q.restore();
      const blur = P.blur ?? (D.dof ? D.dof * Math.abs(p - D.focus) * k.z : 0);
      depthSheet(a, L, (P.lift || 0) * k.z, blur, D, P.alpha); }
    const k = shotCam(mv, s, t);
    if (k.tilt) keystone(c, A, k.tilt); else c.drawImage(A, 0, 0);
    if (mv.ots) otsShoulder(c, mv.ots, t);
    const tc = t - s[1]; if (mv.whip && tc < 0.2) whipFx(c, 1 - tc / 0.2, mv.whip);
  } finally { SHADOW_COL = sc0; BOIL_AMP = amp; } }

// an overlay (screen space) as a lifted sheet: the ledger card, the burn meter, a tag card
function lifted(c, lift, fn, o = {}) { const D = { ...DEPTH, ...o }, L = layer(), q = L.getContext('2d'); fn(q);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); depthSheet(c, L, lift, 0, D, o.alpha); c.restore(); }

// ---------- papercraft's FlapSpring as pure functions of time (MIT, xikhar/papercraft assets/lib/paper-motion.js) ----------
// size = the card's size as a fraction of the hero's height there (0.12-0.7); bigger cards are slower and quiver longer
const FLAP_CACHE = new Map();
function flapSim(d, size, up) { if (d <= 0) return up ? 0 : 1; const key = (up ? 'u' : 'd') + size + ':' + Math.round(d * 240); if (FLAP_CACHE.has(key)) return FLAP_CACHE.get(key);
  const tt = clamp((size - 0.12) / 0.58), fs = 1.14 + (0.88 - 1.14) * tt, wob = 1 + tt, kUp = 62 * fs * fs, cUp = 5 * fs * (1 - 0.5 * tt), wL = 2 * Math.PI * 4.5,
    zL = 0.04 / Math.sqrt(wob), dragL = 3.5 / Math.sqrt(wob), fricL = 2.2 * fs * (1 + 0.8 * tt), kDn = 10 * fs * fs, cDn = 4.5 * fs, gDn = 5 * fs * fs, antic = 1.2 * fs, minB = 0.5 * fs;
  let p = up ? 0 : 1, v = up ? 0 : antic, locked = false, rest = false; const n = Math.round(d * 240), h = 1 / 240;
  for (let i = 0; i < n && !rest; i++) { let acc;
    if (up) { if (!locked && p >= 1) locked = true;
      acc = locked ? -wL * wL * (p - 1) - (2 * zL * wL + dragL * Math.abs(v) + fricL / (Math.abs(v) + 0.05)) * v : kUp * (1 - p) - cUp * v; }
    else { acc = -kDn * p - cDn * v - gDn; if (v > 0) acc -= cUp * v * Math.min(1, p); if (p > 1) acc -= wL * wL * (p - 1) + 2 * zL * wL * v; }
    v += acc * h; p += v * h;
    if (!up && p <= 0) { p = 0; v = v < -minB ? -v * 0.25 : 0; if (v === 0) rest = true; }
    if (up && Math.abs(p - 1) < 0.002 && Math.abs(v) < 0.024) { p = 1; rest = true; } }
  if (FLAP_CACHE.size > 20000) FLAP_CACHE.clear(); FLAP_CACHE.set(key, p); return p; }
const flapRise = (d, size = 0.4) => flapSim(d, size, true), flapFall = (d, size = 0.4) => flapSim(d, size, false);
// sound for a flap: the kit's paper sounds, quiet (papercraft: one per gesture, soft and low)
const flapEvents = (t0, kind = 'up', gain = -18) => [[t0, kind === 'up' ? SND.slide : 'paper-page-big', gain]];

// a card standing up on a hinge at base line y (page coordinates, inside a plane's draw): p 0 = flat, 1 = standing. Seen from the
// front and a little above, a rising card grows up from its base (never stretches past it: the overshoot leans it back, so it
// shortens a touch and its top darkens), and its shadow on the surface behind grows with it. o: { lift, shadow, w } (w = card width)
function hingeUp(c, p, x, y, fn, o = {}) { if (p <= 0.002) return; const lean = Math.max(0, p - 1), sy = Math.sin(Math.min(1, p) * Math.PI / 2) * (1 - lean * 0.35);
  const w = o.w || 200, sh = (o.lift ?? 10) * Math.min(1, p);
  if (sh > 0.5) { c.save(); c.fillStyle = `rgba(${SHADOW_COL === '0,0,0' ? DEPTH.shadow : SHADOW_COL},${0.16 * Math.min(1, p)})`; c.beginPath(); c.ellipse(x + sh * 0.6, y + 2, w * 0.52, 3 + sh * 0.4, 0, 0, 7); c.fill(); c.restore(); }
  const L = layer(), q = L.getContext('2d'); q.setTransform(c.getTransform()); q.translate(x, y); q.scale(1, Math.max(0.02, sy)); q.translate(-x, -y); fn(q);
  if (lean > 0.005) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = `rgba(60,40,20,${Math.min(0.18, lean * 1.6)})`; q.fillRect(0, 0, W, H); }
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(L, 0, 0); c.restore(); }

MOVE.truck = (f, o = {}) => { const d = (o.d ?? 150) * (o.dir || 1); return { a: [f[0] * 1.04, f[1] - d / 2, f[2]], b: [f[0] * 1.06, f[1] + d / 2, f[2]], ...o }; };
