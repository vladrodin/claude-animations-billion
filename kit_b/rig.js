// Billion Counter kit B · rig.js: the host and the story cast (one build, owner 25 Nov 2026), the marker figure painter
// and the acting helpers (acting keys, breathing/blinks, talking nod, mouth, waving). Moved verbatim from channel/look_v2/host.js,
// host_styles.js (paintFig marker branch) and host_scenes.js (CAST), and from the look test (act/life/fig).
//   hostParts({x, y, H, f, expr, pose, pose2, pb, look, talk, walk, hop, outfit, hair, build, ...}) -> { parts, feats, T, h, olw }
// 12 expressions (EXPR) and a pose set (POSE). Owner, 25 Nov: each emotion has its own face AND body.
const EXPR = {
  smirk:       { brows: [[0, 0], [0.1, -0.35]], eyes: 'dot', mouth: 'smirk' },
  grin:        { brows: [[0.06, 0.1], [0.06, -0.1]], eyes: 'dot', mouth: 'grin' },
  excited:     { brows: [[0.16, 0.12], [0.16, -0.12]], eyes: 'wide', mouth: 'open' },
  shocked:     { brows: [[0.26, 0.2], [0.26, -0.2]], eyes: 'ring', mouth: 'o', extra: '!' },
  deadpan:     { brows: [[-0.04, 0], [-0.04, 0]], eyes: 'half', mouth: 'flat' },
  cringe:      { brows: [[0.08, -0.3], [0.08, 0.3]], eyes: 'squeeze', mouth: 'teeth', extra: 'sweat' },
  confused:    { brows: [[0.18, 0.2], [-0.04, 0.25]], eyes: 'dot', mouth: 'wavy', extra: '?' },
  thinking:    { brows: [[0.14, 0.15], [0.02, 0]], eyes: 'up', mouth: 'pout' },
  fedup:       { brows: [[-0.06, -0.38], [-0.06, 0.38]], eyes: 'dot', mouth: 'frown', extra: 'steam' },
  laughing:    { brows: [[0.14, 0.1], [0.14, -0.1]], eyes: 'arcs', mouth: 'open', extra: 'tears' },
  sympathetic: { brows: [[0.08, -0.3], [0.08, 0.3]].map(([a, b]) => [a, -b]), eyes: 'dot', mouth: 'soft' },
  whisper:     { brows: [[0.1, 0.1], [0.02, -0.15]], eyes: 'side', mouth: 'osmall' },
};
// hand targets relative to each shoulder, in units of H (screen-left arm first); hand shapes: fist, open, point, thumb
const POSE = {
  hang:     { l: [-0.03, 0.28, 'fist'], r: [0.03, 0.28, 'fist'] },
  wave:     { l: [-0.03, 0.28, 'fist'], r: [0.13, -0.24, 'open'] },
  hips:     { l: [-0.03, 0.235, 'fist'], r: [0.03, 0.235, 'fist'] },
  thumbs:   { l: [-0.03, 0.28, 'fist'], r: [0.2, 0.02, 'thumb'] },
  cheer:    { l: [-0.12, -0.25, 'fist'], r: [0.12, -0.25, 'fist'] },
  whoa:     { l: [-0.2, -0.12, 'open'], r: [0.2, -0.12, 'open'] },
  crossed:  { l: [0.13, 0.12, 'fist'], r: [-0.13, 0.15, 'fist'] },
  chin:     { l: [-0.03, 0.28, 'fist'], r: [-0.14, -0.03, 'fist'] },
  cringe:   { l: [0.09, 0.03, 'fist'], r: [-0.09, 0.03, 'fist'] },
  shrug:    { l: [-0.21, 0.02, 'open'], r: [0.21, 0.02, 'open'] },
  clap:     { l: [0.13, 0.08, 'open'], r: [-0.13, 0.08, 'open'] },
  chest:    { l: [-0.03, 0.28, 'fist'], r: [-0.15, 0.1, 'open'] },
  whisper:  { l: [-0.03, 0.28, 'fist'], r: [-0.11, -0.08, 'open'] },
  present:  { l: [-0.03, 0.28, 'fist'], r: [0.28, 0.07, 'open'] },
  point:    { l: [-0.03, 0.28, 'fist'], r: [0.28, -0.04, 'point'] },
  hold:     { l: [-0.03, 0.28, 'fist'], r: [0.2, 0.12, 'fist'] },
  pointup:  { l: [-0.03, 0.28, 'fist'], r: [0.19, -0.2, 'point'] },
  type:     { l: [0.04, 0.2, 'fist'], r: [-0.04, 0.2, 'fist'] },
  carry:    { l: [0.03, 0.15, 'fist'], r: [-0.03, 0.15, 'fist'] },
};
// builds (owner 25 Nov: the host is slim, "less buffy"); the story cast uses the same rig with other builds
const BUILD = { slim: { sh: 0.13, wa: 0.112, aw: 0.022, lw: 0.024, sx: 0.112, hr: 0.037 },
  wide: { sh: 0.165, wa: 0.175, aw: 0.027, lw: 0.03, sx: 0.14, hr: 0.04 },
  petite: { sh: 0.112, wa: 0.098, aw: 0.02, lw: 0.021, sx: 0.098, hr: 0.034 } };
// hostParts also draws the CAST: o.outfit suit|tee|sweater|hoodie|dress, o.hair none|short|long|bun|curly|cap,
// o.glasses, o.beard, o.faceless (people under allegations), o.build slim|wide|petite. Colours come from the palette
// passed to paintFig (castPal gives each person their skin / hair / clothes).
function hostParts(o) {
  const H = o.H, f = o.f || 1, E = EXPR[o.expr || 'smirk'], Pz = POSE[o.pose || 'hang'], lx = o.look ?? 0.4;
  const B = BUILD[o.build || 'slim'], fit = o.outfit || 'suit', hair = o.hair || 'none';
  const r = 0.2 * H, cy = -H + r + (o.hop || 0), ys = cy + r * 0.82, yh = -0.33 * H, sw = B.sh * H, ww = B.wa * H;
  const parts = [], feats = [], P = (mat, path, g) => parts.push({ mat, path, g }), F = (kind, mat, path, lw) => feats.push({ kind, mat, path, lw });
  // legs + shoes
  for (const k of [-1, 1]) {
    const lift = o.walk == null ? 0 : Math.max(0, Math.sin(o.walk + (k > 0 ? Math.PI : 0))) * 0.05 * H, fx = k * 0.05 * H + (o.walk == null ? 0 : Math.cos(o.walk + (k > 0 ? Math.PI : 0)) * 0.025 * H);
    P('legs', c => capsule(c, k * 0.045 * H, yh, fx, -0.03 * H - lift, B.lw * H, B.lw * H * 0.9));
    P('shoes', c => { c.moveTo(fx + k * 0.008 * H + 0.052 * H, -0.02 * H - lift); c.ellipse(fx + k * 0.008 * H, -0.02 * H - lift, 0.052 * H, 0.024 * H, 0, 0, 7); });
  }
  if (hair === 'long') P('hair', c => { c.moveTo(-r * 1.1, cy); c.arc(0, cy, r * 1.1, Math.PI, 0); c.lineTo(r * 1.12, cy + r * 1.0); c.quadraticCurveTo(0, cy + r * 1.22, -r * 1.12, cy + r * 1.0); c.closePath(); });
  if (fit === 'hoodie') P('suit', c => { c.moveTo(r * 0.95, cy + r * 0.72); c.ellipse(0, cy + r * 0.72, r * 0.95, r * 0.48, 0, 0, 7); });
  // torso (jacket / tee / sweater / hoodie / dress top)
  const top = c => { c.moveTo(-sw, ys + 0.05 * H); c.quadraticCurveTo(-sw, ys, -sw + 0.05 * H, ys - 0.005 * H); c.lineTo(sw - 0.05 * H, ys - 0.005 * H);
    c.quadraticCurveTo(sw, ys, sw, ys + 0.05 * H); c.lineTo(ww, yh + 0.035 * H); c.quadraticCurveTo(0, yh + 0.055 * H, -ww, yh + 0.035 * H); c.closePath(); };
  P('suit', top);
  if (fit === 'dress') P('suit', c => { c.moveTo(-ww * 0.95, yh + 0.02 * H); c.lineTo(ww * 0.95, yh + 0.02 * H); c.lineTo(ww * 1.45, -0.13 * H); c.quadraticCurveTo(0, -0.11 * H, -ww * 1.45, -0.13 * H); c.closePath(); });
  if (fit === 'suit') {
    P('shirt', c => { c.moveTo(-0.05 * H, ys - 0.004 * H); c.lineTo(0.05 * H, ys - 0.004 * H); c.lineTo(0, ys + 0.14 * H); c.closePath(); });
    if (o.tie !== false) P('tie', c => { c.moveTo(-0.018 * H, ys); c.lineTo(0.018 * H, ys); c.lineTo(0.01 * H, ys + 0.022 * H); c.lineTo(0.024 * H, ys + 0.16 * H); c.lineTo(0, ys + 0.185 * H); c.lineTo(-0.024 * H, ys + 0.16 * H); c.lineTo(-0.01 * H, ys + 0.022 * H); c.closePath(); });
    F('stroke', 'ink', c => { c.moveTo(-0.06 * H, ys); c.lineTo(-0.028 * H, ys + 0.1 * H); c.lineTo(-0.012 * H, ys + 0.15 * H); c.moveTo(0.06 * H, ys); c.lineTo(0.028 * H, ys + 0.1 * H); c.lineTo(0.012 * H, ys + 0.15 * H); }, 0.008 * H);
  }
  if (fit === 'sweater') P('shirt', c => { c.moveTo(-0.05 * H, ys - 0.004 * H); c.lineTo(0, ys + 0.03 * H); c.lineTo(-0.012 * H, ys + 0.055 * H); c.closePath(); c.moveTo(0.05 * H, ys - 0.004 * H); c.lineTo(0, ys + 0.03 * H); c.lineTo(0.012 * H, ys + 0.055 * H); c.closePath(); });
  if (fit === 'tee' || fit === 'dress') F('stroke', 'ink', c => { c.moveTo(-0.045 * H, ys); c.quadraticCurveTo(0, ys + 0.045 * H, 0.045 * H, ys); }, 0.008 * H);
  if (fit === 'hoodie') F('stroke', 'ink', c => { c.moveTo(-0.02 * H, ys + 0.01 * H); c.lineTo(-0.024 * H, ys + 0.1 * H); c.moveTo(0.02 * H, ys + 0.01 * H); c.lineTo(0.024 * H, ys + 0.1 * H); }, 0.007 * H);
  // head (the round head of the avatar; the host's is white, the cast's is their skin tone)
  if (hair === 'bun') P('hair', c => { c.moveTo(r * 0.32, cy - r * 1.02); c.arc(0, cy - r * 1.02, r * 0.32, 0, 7); });
  if (hair === 'curly') P('hair', c => { for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.95 + i / 8 * 1.1), x = Math.cos(a) * r * 0.98, y = cy + Math.sin(a) * r * 0.98; c.moveTo(x + r * 0.27, y); c.arc(x, y, r * 0.27, 0, 7); } });
  P(o.faceless ? 'faceless' : 'head', c => { c.moveTo(r, cy); c.arc(0, cy, r, 0, 7); });
  if (o.beard) P('hair', c => { c.moveTo(-r * 0.9, cy + r * 0.42); c.quadraticCurveTo(-r * 0.6, cy + r * 0.62, -r * 0.3, cy + r * 0.6); c.quadraticCurveTo(0, cy + r * 0.52, r * 0.3, cy + r * 0.6); c.quadraticCurveTo(r * 0.6, cy + r * 0.62, r * 0.9, cy + r * 0.42); c.arc(0, cy, r, 0.48, Math.PI - 0.48); c.closePath(); });
  const cap = (depth, fr) => c => { c.moveTo(-r * 1.03, cy + r * depth); c.arc(0, cy, r * 1.03, Math.PI - 0.12, Math.PI * 2 + 0.12); c.lineTo(r * 1.0, cy - r * 0.15);
    c.quadraticCurveTo(r * 0.45 * fr, cy - r * 0.66, -r * 0.15 * fr, cy - r * 0.52); c.quadraticCurveTo(-r * 0.75, cy - r * 0.48, -r * 1.03, cy + r * depth); c.closePath(); };
  if (hair === 'short' || hair === 'bun' || hair === 'long') P('hair', cap(hair === 'long' ? 0.25 : 0.0, 1));
  if (hair === 'curly') P('hair', cap(-0.05, 0.6));
  if (hair === 'cap') { P('hat', c => { c.moveTo(-r * 1.04, cy - r * 0.32); c.arc(0, cy, r * 1.04, Math.PI + 0.32, -0.32); c.closePath(); });
    P('hat', c => { const d = lx >= 0 ? 1 : -1; c.moveTo(d * r * 0.2, cy - r * 0.36); c.quadraticCurveTo(d * r * 1.25, cy - r * 0.42, d * r * 1.45, cy - r * 0.28); c.lineTo(d * r * 0.2, cy - r * 0.26); c.closePath(); }); }
  // face
  const ex = k => k * 0.3 * r + lx * 0.16 * r, ey = cy - 0.02 * r, ink = 0.055 * r;
  E.brows.forEach(([raise, tilt], i) => { const k = i ? 1 : -1, bx = ex(k), by = Math.max(cy - 0.33 * r - raise * r, o.hair === 'cap' ? cy - 0.25 * r : -1e9), hl = 0.17 * r;   // under a cap the brows stay below the brim
    F('stroke', 'ink', c => { c.moveTo(bx - hl, by + tilt * hl * -k); c.lineTo(bx + hl, by - tilt * hl * -k); }, ink * 1.15); });
  const eyes = o.blink && !['arcs', 'squeeze'].includes(E.eyes) ? 'shut' : E.eyes;
  for (const k of [-1, 1]) { const x = ex(k);
    if (eyes === 'shut') F('stroke', 'ink', c => { c.moveTo(x - 0.1 * r, ey + 0.01 * r); c.quadraticCurveTo(x, ey + 0.05 * r, x + 0.1 * r, ey + 0.01 * r); }, ink);
    if (E.eyes === 'dot') F('fill', 'ink', c => c.ellipse(x, ey, 0.085 * r, 0.1 * r, 0, 0, 7));
    if (E.eyes === 'wide') { F('fill', 'ink', c => c.ellipse(x, ey, 0.11 * r, 0.13 * r, 0, 0, 7)); F('fill', 'white', c => c.arc(x + 0.035 * r, ey - 0.04 * r, 0.035 * r, 0, 7)); }
    if (E.eyes === 'ring') { F('fill', 'white', c => c.arc(x, ey, 0.14 * r, 0, 7)); F('stroke', 'ink', c => c.arc(x, ey, 0.14 * r, 0, 7), ink * 0.8); F('fill', 'ink', c => c.arc(x, ey, 0.045 * r, 0, 7)); }
    if (E.eyes === 'half') { F('fill', 'ink', c => c.ellipse(x, ey + 0.03 * r, 0.085 * r, 0.07 * r, 0, 0, 7)); F('stroke', 'ink', c => { c.moveTo(x - 0.13 * r, ey - 0.03 * r); c.lineTo(x + 0.13 * r, ey - 0.03 * r); }, ink); }
    if (E.eyes === 'squeeze') F('stroke', 'ink', c => { c.moveTo(x - k * 0.1 * r, ey - 0.08 * r); c.lineTo(x + k * 0.08 * r, ey); c.lineTo(x - k * 0.1 * r, ey + 0.08 * r); }, ink);
    if (E.eyes === 'up') F('fill', 'ink', c => c.ellipse(x + 0.04 * r, ey - 0.07 * r, 0.08 * r, 0.095 * r, 0, 0, 7));
    if (E.eyes === 'side') F('fill', 'ink', c => c.ellipse(x + 0.09 * r, ey, 0.08 * r, 0.095 * r, 0, 0, 7));
    if (E.eyes === 'arcs') F('stroke', 'ink', c => { c.moveTo(x - 0.11 * r, ey + 0.03 * r); c.quadraticCurveTo(x, ey - 0.12 * r, x + 0.11 * r, ey + 0.03 * r); }, ink);
  }
  const mx = lx * 0.12 * r, my = cy + 0.38 * r, M = (o.talk || 0) > 0.12 ? 'talk' : E.mouth;
  if (M === 'talk') { const d = 0.07 + 0.24 * Math.min(1, o.talk), w = 0.17 + 0.05 * Math.min(1, o.talk);
    F('fill', 'mouth', c => c.ellipse(mx, my + d * r * 0.4, w * r, d * r * 0.62, 0, 0, 7)); F('fill', 'tongue', c => c.ellipse(mx, my + d * r * 0.72, w * r * 0.55, d * r * 0.22, 0, 0, 7));
    F('stroke', 'ink', c => c.ellipse(mx, my + d * r * 0.4, w * r, d * r * 0.62, 0, 0, 7), ink * 0.8); }
  if (M === 'smirk') F('stroke', 'ink', c => { c.moveTo(mx - 0.22 * r, my); c.quadraticCurveTo(mx, my + 0.12 * r, mx + 0.22 * r, my - 0.07 * r); c.lineTo(mx + 0.27 * r, my - 0.13 * r); }, ink);
  if (M === 'grin' || M === 'open') { const d = M === 'open' ? 0.3 : 0.2;
    F('fill', 'mouth', c => { c.moveTo(mx - 0.25 * r, my - 0.04 * r); c.lineTo(mx + 0.25 * r, my - 0.04 * r); c.quadraticCurveTo(mx + 0.24 * r, my + d * r, mx, my + d * r); c.quadraticCurveTo(mx - 0.24 * r, my + d * r, mx - 0.25 * r, my - 0.04 * r); c.closePath(); });
    F('fill', 'white', c => c.rect(mx - 0.2 * r, my - 0.04 * r, 0.4 * r, 0.06 * r));
    if (M === 'open') F('fill', 'tongue', c => c.ellipse(mx, my + d * r * 0.78, 0.12 * r, 0.06 * r, 0, Math.PI, 0));
    F('stroke', 'ink', c => { c.moveTo(mx - 0.25 * r, my - 0.04 * r); c.lineTo(mx + 0.25 * r, my - 0.04 * r); c.quadraticCurveTo(mx + 0.24 * r, my + d * r, mx, my + d * r); c.quadraticCurveTo(mx - 0.24 * r, my + d * r, mx - 0.25 * r, my - 0.04 * r); }, ink * 0.8); }
  if (M === 'o') { F('fill', 'mouth', c => c.ellipse(mx, my + 0.04 * r, 0.08 * r, 0.11 * r, 0, 0, 7)); F('stroke', 'ink', c => c.ellipse(mx, my + 0.04 * r, 0.08 * r, 0.11 * r, 0, 0, 7), ink * 0.8); }
  if (M === 'osmall') { F('fill', 'mouth', c => c.ellipse(mx + 0.12 * r, my, 0.05 * r, 0.06 * r, 0, 0, 7)); F('stroke', 'ink', c => c.ellipse(mx + 0.12 * r, my, 0.05 * r, 0.06 * r, 0, 0, 7), ink * 0.7); }
  if (M === 'flat') F('stroke', 'ink', c => { c.moveTo(mx - 0.16 * r, my); c.lineTo(mx + 0.16 * r, my); }, ink);
  if (M === 'teeth') { F('fill', 'white', c => rrect(c, mx - 0.24 * r, my - 0.06 * r, 0.48 * r, 0.14 * r, 0.04 * r)); F('stroke', 'ink', c => { rrect(c, mx - 0.24 * r, my - 0.06 * r, 0.48 * r, 0.14 * r, 0.04 * r); c.moveTo(mx - 0.24 * r, my + 0.01 * r); c.lineTo(mx + 0.24 * r, my + 0.01 * r); for (const t of [-0.12, 0, 0.12]) { c.moveTo(mx + t * r, my - 0.06 * r); c.lineTo(mx + t * r, my + 0.08 * r); } }, ink * 0.7); }
  if (M === 'wavy') F('stroke', 'ink', c => { c.moveTo(mx - 0.2 * r, my); c.quadraticCurveTo(mx - 0.1 * r, my - 0.07 * r, mx, my); c.quadraticCurveTo(mx + 0.1 * r, my + 0.07 * r, mx + 0.2 * r, my); }, ink);
  if (M === 'pout') F('stroke', 'ink', c => { c.moveTo(mx + 0.02 * r, my + 0.02 * r); c.lineTo(mx + 0.2 * r, my - 0.02 * r); }, ink);
  if (M === 'frown') F('stroke', 'ink', c => { c.moveTo(mx - 0.2 * r, my + 0.07 * r); c.quadraticCurveTo(mx, my - 0.08 * r, mx + 0.2 * r, my + 0.07 * r); }, ink);
  if (M === 'soft') F('stroke', 'ink', c => { c.moveTo(mx - 0.14 * r, my + 0.04 * r); c.quadraticCurveTo(mx, my - 0.03 * r, mx + 0.14 * r, my + 0.04 * r); }, ink * 0.9);
  if (o.glasses) F('stroke', 'ink', c => { for (const k of [-1, 1]) { c.moveTo(ex(k) + r * 0.17, ey); c.arc(ex(k), ey, r * 0.17, 0, 7); } c.moveTo(ex(-1) + r * 0.17, ey); c.lineTo(ex(1) - r * 0.17, ey); }, ink * 0.75);
  // extras
  if (E.extra === 'sweat') F('fill', 'sweat', c => { c.moveTo(r * 0.78, cy - r * 0.55); c.quadraticCurveTo(r * 0.92, cy - r * 0.3, r * 0.82, cy - r * 0.24); c.arc(r * 0.78, cy - r * 0.3, r * 0.065, 0.6, Math.PI + 0.9); c.closePath(); });
  if (E.extra === 'tears') for (const k of [-1, 1]) F('fill', 'sweat', c => c.ellipse(ex(k) + k * 0.16 * r, ey + 0.1 * r, 0.04 * r, 0.06 * r, 0, 0, 7));
  if (E.extra === 'steam') F('fill', 'steam', c => { for (const [px, py, pr] of [[0.78, -0.95, 0.2], [1.02, -1.12, 0.16], [0.6, -1.15, 0.14], [0.86, -1.32, 0.12]]) { c.moveTo(r * px + r * pr, cy + r * py); c.arc(r * px, cy + r * py, r * pr, 0, 7); } });
  if (E.extra === '!' || E.extra === '?') F('text', 'pop', null, E.extra);
  // arms last (hands can cover the face: facepalm, whisper, chin)
  if (o.faceless) { feats.length = 0; F('stroke', 'scribble', c => { const q = rng(7); for (let i = 0; i < 14; i++) { const a = q() * 6.28, b = q() * 6.28; c.moveTo(Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8); c.lineTo(Math.cos(b) * r * 0.8, cy + Math.sin(b) * r * 0.8); } }, r * 0.06); }
  const ua = 0.15 * H, fa = 0.14 * H, aw = B.aw * H, armStart = parts.length;
  [['l', -1], ['r', 1]].forEach(([side, k]) => {
    const P2 = o.pose2 ? POSE[o.pose2][side] : null, bl = o.pb || 0, t0 = Pz[side], tap = side === 'l' ? (o.tapL || 0) : (o.tapR || 0);
    const tgt = P2 ? [lerp(t0[0], P2[0], bl), lerp(t0[1], P2[1], bl) + tap, bl > 0.5 ? P2[2] : t0[2]] : [t0[0], t0[1] + tap, t0[2]], sx = k * B.sx * H, sy = ys + 0.04 * H, hx = sx + tgt[0] * H, hy = sy + tgt[1] * H;
    const E1 = ik2(sx, sy, hx, hy, ua, fa, 1), E2 = ik2(sx, sy, hx, hy, ua, fa, -1), sc = e => e[1] + k * e[0] * 0.6, [ex2, ey2] = sc(E1) >= sc(E2) ? E1 : E2;   // elbow low and out
    P('suit', c => capsule(c, sx, sy, ex2, ey2, aw, aw * 0.92), 'arm' + side);
    P('suit', c => capsule(c, ex2, ey2, hx, hy, aw * 0.92, aw * 0.85), 'arm' + side);
    const hr = B.hr * H, a = Math.atan2(hy - ey2, hx - ex2), ca = Math.cos(a), sa = Math.sin(a), hs = tgt[2];
    const cxh = hx + ca * hr * 0.5, cyh = hy + sa * hr * 0.5;
    if (hs === 'open') P('hand', c => { c.moveTo(cxh + hr * 1.15, cyh); c.ellipse(cxh, cyh, hr * 1.15, hr * 0.95, a, 0, 7); }, 'hand' + side);
    else P('hand', c => { c.moveTo(cxh + hr, cyh); c.arc(cxh, cyh, hr, 0, 7); }, 'hand' + side);
    if (hs === 'point') P('hand', c => capsule(c, cxh + ca * hr * 0.6, cyh + sa * hr * 0.6, cxh + ca * hr * 2.1, cyh + sa * hr * 2.1, hr * 0.34, hr * 0.3), 'hand' + side);
    if (hs === 'thumb') P('hand', c => capsule(c, cxh, cyh - hr * 0.4, cxh + hr * 0.1, cyh - hr * 1.9, hr * 0.45, hr * 0.4), 'hand' + side);
    if (hs === 'open') { let nx = -sa, ny = ca; if (ny > 0 || (Math.abs(ny) < 0.2 && nx * k < 0)) { nx = -nx; ny = -ny; }   // thumb on the upper side
      P('hand', c => capsule(c, cxh + nx * hr * 0.6, cyh + ny * hr * 0.6, cxh + nx * hr * 1.4 + ca * hr * 0.25, cyh + ny * hr * 1.4 + sa * hr * 0.25, hr * 0.34, hr * 0.3), 'hand' + side); }
    if (side === 'r' && o.prop) o.prop(feats, cxh, cyh, a, H);
  });
  return { parts, feats, armStart, T: { x: o.x, y: o.y, f }, h: r * 2, H, olw: Math.max(3, 0.017 * H), cy, r, popAt: [r * 0.95, cy - r * 0.95] };
}

// extra poses for the counter reactions (ledger.js): the host reaches up toward the ledger corner to write the value in
POSE.write = { l: [-0.03, 0.28, 'fist'], r: [0.21, -0.27, 'fist'] };
const host = o => hostParts(o);

// ---------- the story cast: built like the host (owner 25 Nov), told apart by skin, hair, clothes and build ----------
const CAST = { founder: { skin: '#F2C7A5', hair: '#6B4A2E', top: '#2E8B8B', legs: '#4A4A57' }, engineer: { skin: '#8D5A3B', hair: '#2B1E1A', top: '#8FD1B0', legs: '#4A4A57' },
  investor: { skin: '#E0A27E', hair: '#A39A92', top: '#3C4A6B', tie: '#F26B5B' }, reporter: { skin: '#F5CBA7', hair: '#8A3B22', top: '#F26B5B', legs: '#F5CBA7', shoes: '#7A2E28' },
  intern: { skin: '#C68A5E', top: '#F7B32B', legs: '#2E8B8B', hat: '#9B8BC4' }, banker: { skin: '#B87452', hair: '#1E1717', top: '#9B8BC4', tie: '#F7B32B', legs: '#3E3A52' },
  accused: { skin: '#2E2B2A', top: '#6E6A72' } };
const CASTDEF = { founder: { outfit: 'sweater', hair: 'short', glasses: true }, engineer: { outfit: 'hoodie', hair: 'curly' }, investor: { outfit: 'suit', hair: 'none', beard: true, build: 'wide' },
  reporter: { outfit: 'dress', hair: 'long', build: 'petite' }, intern: { outfit: 'tee', hair: 'cap', build: 'petite' }, banker: { outfit: 'suit', hair: 'bun' }, accused: { outfit: 'suit', faceless: true, tie: false } };
const person = (k, o) => [host({ ...CASTDEF[k], ...o }), castPal(PB, CAST[k])];

// ---------- the figure painter ----------
function groupsOf(list) { const g = []; for (const p of list) { const last = g[g.length - 1]; if (p.g && last && last[0].g === p.g) last.push(p); else g.push([p]); } return g; }
function setT(c, T) { c.translate(T.x, T.y); if (T.rot) c.rotate(T.rot); c.scale(T.f, T.sy || 1); }
function featsDraw(c, F, pal, mode, r) {
  for (const ft of F.feats) {
    if (ft.kind === 'text') { const [px, py] = F.popAt; c.save(); c.translate(px, py); c.scale(F.T.f, 1); c.rotate(0.12);
      c.font = mode === 'marker' ? `${F.r * 0.9}px "Marker Felt"` : `${F.r * 0.85}px Anton`; c.textAlign = 'center'; c.lineJoin = 'round';
      c.lineWidth = F.olw * 1.6; c.strokeStyle = pal.ink; c.strokeText(ft.lw, 0, 0); c.fillStyle = pal.pop; c.fillText(ft.lw, 0, 0); c.restore(); continue; }
    c.save(); if (mode === 'marker') c.translate((r() - 0.5) * 2, (r() - 0.5) * 2);
    c.beginPath(); ft.path(c);
    if (ft.kind === 'fill') { c.fillStyle = pal[ft.mat]; c.fill(); if (ft.mat === 'steam' || ft.mat === 'sweat') { c.lineWidth = F.olw * 0.5; c.strokeStyle = pal.ink; c.stroke(); } }
    else { c.lineWidth = ft.lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = pal[ft.mat]; c.stroke(); }
    c.restore();
  }
}
// style B paints figures in 'marker' mode only (the bold/lit painters of the look review stay in channel/look_v2).
function paintFig(c, F, pal, mode = 'marker', opt = {}) {
  const olw = F.olw || F.h * 0.07, as = F.armStart ?? F.parts.length, r = rng(opt.seed || 7), light = opt.light || [-1, -0.6];
  const body = groupsOf(F.parts.slice(0, as)), arms = groupsOf(F.parts.slice(as));
  if (mode === 'marker') {
    // work on a canvas just around the figure (much faster than full-frame layers); line jitter re-rolls with BOIL
    const HH = F.H || F.h * 5, bx = Math.floor(F.T.x - 0.75 * HH), by = Math.floor(F.T.y - 1.45 * HH), bw = Math.ceil(1.5 * HH), bh = Math.ceil(1.6 * HH);
    const lay = () => { const q = document.createElement('canvas'); q.width = bw; q.height = bh; return q; }, LT = cc => { cc.translate(-bx, -by); setT(cc, F.T); };
    const M2 = lay(), l2 = M2.getContext('2d'); l2.lineJoin = 'round'; l2.lineCap = 'round'; const rj = rng((opt.seed || 7) + BOIL * 101);
    const dx = olw * 1.3, dy = olw * 0.9, mk = gs => { for (const g of gs) {
      l2.save(); LT(l2); l2.translate(dx, dy); l2.beginPath(); for (const p of g) p.path(l2); l2.fillStyle = pal[g[0].mat]; l2.fill('nonzero');
      l2.clip(); l2.setTransform(1, 0, 0, 1, 0, 0); streaks(l2, pal[g[0].mat], (opt.seed || 7) + g.length); l2.restore();
      // fine-liner: the group's UNION outline (no joint circles), twice, a little off-register
      const T = lay(), t = T.getContext('2d'); t.save(); LT(t); t.beginPath(); for (const p of g) p.path(t); t.fillStyle = '#000'; t.fill(); t.restore();
      for (let k = 0; k < 2; k++) { const w = olw * (k ? 0.42 : 0.62), jx = (rj() - 0.5) * olw * 0.6 * BOIL_AMP, jy = (rj() - 0.5) * olw * 0.6 * BOIL_AMP, O = lay(), o = O.getContext('2d');
        for (let i = 0; i < 12; i++) o.drawImage(T, jx + Math.cos(i / 12 * 6.283) * w, jy + Math.sin(i / 12 * 6.283) * w);
        o.globalCompositeOperation = 'destination-out'; o.drawImage(T, jx * 0.5, jy * 0.5); o.globalCompositeOperation = 'source-in'; o.fillStyle = pal.ink; o.fillRect(0, 0, bw, bh); l2.drawImage(O, 0, 0); } } };
    mk(body); l2.save(); LT(l2); featsDraw(l2, F, pal, mode, rj); l2.restore(); mk(arms);
    c.drawImage(M2, bx, by); return;
  }
  throw new Error('kit_b paints style B only: paintFig(..., \'marker\')');
}


const drawFig = (c, F, pal, seed) => paintFig(c, F, pal, 'marker', { seed });

// ---------- acting ----------
// timeline of [time, expr, pose] keys for a figure; poses blend over 0.35 s, the face switches on the key
function act(keys, t) { let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
  const k = keys[i], prev = i ? keys[i - 1] : k, b = i ? E((t - k[0]) / 0.35) : 1; return { expr: k[1], pose: prev[2], pose2: k[2], pb: b }; }
// breathing, sway, blinks on the figure's own clock; w (0..1, from talkW) fades the talking nod in and out with the line
function life(seed, t, w = 0) {
  const r = rng(seed * 7919 + 3), per = 2.7 + r() * 1.5, off = r() * per, ph = (t + off) % per;
  return { sy: 1 + 0.009 * Math.sin(2.3 * t + seed), rot: 0.012 * Math.sin(2.1 * t + seed) * (1 - w) + w * (0.02 * Math.sin(7 * t) + 0.012 * Math.sin(11.3 * t)), blink: ph < 0.14 };
}
// the host's voiced lines as [[start s, TALK mouth-openness array at 30 fps], ...] (voice/talk.js)
function talkW(t, lines) { let w = 0; for (const [a, T] of lines) { const b = a + T.length / 30; w = Math.max(w, Math.min(clamp((t - a + 0.1) / 0.25), clamp((b + 0.15 - t) / 0.25))); } return ease(w); }
function mouthAt(t, lines) { for (const [a, T] of lines) { const i = Math.floor((t - a) * 30); if (i >= 0 && i < T.length) return T[i]; } return 0; }
// the host built at time t (pass the on-twos time): life on `seed`, talking nod weight w; a 'wave' key waves the open hand
// (the look test's host does not blink: life() computes blinks but only the cast uses them)
function hostFig(o, t, seed, w = 0) {
  if (o.pose2 === 'wave' && o.pb >= 1) { const wv = Math.sin(t * 11) * 0.035; POSE.wave2 = { l: POSE.wave.l, r: [POSE.wave.r[0] + wv, POSE.wave.r[1], 'open'] }; o = { ...o, pose2: 'wave2' }; }
  const L = life(seed, t, w), F = host(o); F.T.sy = L.sy; F.T.rot = (o.rot || 0) + L.rot; return F; }
// a story person (key into CAST) at time t: breathing, blinks, a contact shadow (o.shadow = [rx, ry], default [70, 10]), painted
function castFig(c, k, o, seed, t) { const L = life(seed, t, 0), [F, pal] = person(k, o); F.T.sy = L.sy; F.T.rot = (o.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...o, blink: true }).feats;
  const [rx, ry] = o.shadow || [70, 10]; shadowE(c, o.x, o.y + 4, rx, ry, 0.1); drawFig(c, F, pal, seed); }
// a walk across x0 -> x1 between t0 and t1 at height Hh: x, foot phase (1.5 leg lengths a step = 180 px at H 400), |sin| bob, rock
function walkAt(t, w) { const x = lerp(w.x0, w.x1, clamp((t - w.t0) / (w.t1 - w.t0))), moving = t >= w.t0 && t < w.t1, ph = (x - w.x0) / (w.stride || 180) * Math.PI;
  return { x, moving, ph, bob: moving ? -Math.abs(Math.sin(ph)) * 0.022 * w.H : 0, rot: moving ? 0.035 * Math.sin(ph) : 0 }; }
