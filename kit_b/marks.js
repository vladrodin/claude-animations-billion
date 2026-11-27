// Billion Counter kit B · marks.js: Finn's graphics kit redrawn in marker (PIPELINE_HOST.md §5). Everything writes or pops on
// as it is named, at Finn's speeds (rules-2d/STAGING.md: ~28 letters a second, 34 for short tags; pops 0.3 s; never a plain fade).
// Every function takes (c, t, t0, ...): t = frame time, t0 = the word it lands on. Nothing is drawn before t0.
// Sounds for each mark: SND in stage.js (marker squeak on every write-on, pop on tags, thud on stamps).

// ---------- drawing primitives ----------
// stroke the first fraction p of a polyline (a line drawing itself on)
function strokePart(c, P, p, col, lw) { const n = Math.max(1, Math.floor(P.length * p)); c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < n; i++) c.lineTo(P[i][0], P[i][1]); c.stroke(); c.restore(); }
// a hand-drawn loop around (cx, cy): starts upper left, overshoots its start a little (a real marker circle)
function circlePts(cx, cy, rx, ry, seed) { const r = rng(seed), P = []; for (let i = 0; i <= 80; i++) { const a = -2.6 + i / 80 * Math.PI * 2.15; P.push([cx + Math.cos(a) * (rx + r() * 8), cy + Math.sin(a) * (ry + r() * 6)]); } return P; }
// a polyline made dense (n steps per segment) so strokePart draws it on smoothly
function densify(P, n = 8) { const Q = []; for (let j = 0; j < P.length - 1; j++) for (let s = 0; s < n; s++) Q.push([lerp(P[j][0], P[j + 1][0], s / n), lerp(P[j][1], P[j + 1][1], s / n)]); Q.push(P[P.length - 1]); return Q; }
// pop something in at (x, y): translate, optional rotate, back-ease scale. o: dur (0.3), rot, until (hide from this time)
function popIn(c, t, t0, x, y, draw, o = {}) { const q = pop(since(t, t0, o.dur || 0.3)); if (q <= 0 || (o.until != null && t >= o.until)) return 0;
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(q, q); draw(c, q); c.restore(); return q; }

// ---------- write-ons ----------
// hand lettering that writes on letter by letter. o: rate (letters/s, 28; 34 for short tags), pop (true: pops in as it types,
// drawn at 0,0 after a translate to x,y), size, fill, and any mtext option (seed, align, lw)
function writeOn(c, t, t0, s, x, y, size, fill, o = {}) { const rate = o.rate || 28, n = Math.floor(since(t, t0, s.length / rate) * s.length + 0.001); if (n <= 0) return 0;
  if (o.pop) { const q = pop(since(t, t0, 0.3)); c.save(); c.translate(x, y); c.scale(q, q); mtext(c, s.slice(0, n), 0, 0, size, fill, o); c.restore(); }
  else mtext(c, s.slice(0, n), x, y, size, fill, o);
  return n; }
// a marker loop drawn around something (a number, a desk, a person). o: dur (0.38), col (coral), lw (9), until, seed
function circleOn(c, t, t0, cx, cy, rx, ry, o = {}) { const p = since(t, t0, o.dur || 0.38); if (p <= 0 || (o.until != null && t >= o.until)) return;
  strokePart(c, circlePts(cx, cy, rx, ry, o.seed || 21), E(p), o.col || PB.coral, o.lw || 9); }
// a polyline drawn on (a doodle, an arrow shaft, a chart line). o: dur, col (ink), lw (5)
function drawOn(c, t, t0, P, o = {}) { const p = since(t, t0, o.dur || 0.42); if (p > 0) strokePart(c, P, E(p), o.col || PB.ink, o.lw || 5); return p; }
// a marker underline that swipes left to right in 0.2 s (slightly wavy, a touch of upward slope)
function underlineOn(c, t, t0, x0, x1, y, o = {}) { const p = since(t, t0, o.dur || 0.2); if (p <= 0) return;
  const r = rng(o.seed || 31), P = []; for (let i = 0; i <= 24; i++) P.push([lerp(x0, x1, i / 24), y - (o.slope ?? 4) * i / 24 + Math.sin(i * 0.9 + r() * 6) * 1.6]);
  strokePart(c, P, E(p), o.col || PB.coral, o.lw || 7); }
// marks that pile onto a board one after another ("one very busy whiteboard"): marks = [[colour, polyline], ...]. o: step (0.11), dur (0.16), lw (5)
function fillMarks(c, t, t0, marks, o = {}) {
  marks.forEach(([col, P], i) => { const p = since(t, t0 + i * (o.step ?? 0.11), o.dur || 0.16); if (p > 0) strokePart(c, densify(P), p, col, o.lw || 5); }); }

// ---------- tags, labels, numbers ----------
// a numbered badge popping over each head, one after another ("four people"). heads = [[x, y], ...]. o: step (0.15), until, seed (80), r (30)
function countHeads(c, t, t0, heads, o = {}) { const s0 = o.seed ?? 80;
  heads.forEach(([hx, hy], i) => { const q = pop(since(t, t0 + i * (o.step ?? 0.15), 0.3)); if (q <= 0 || (o.until != null && t > o.until)) return;
    c.save(); c.translate(hx, hy - 40); c.scale(q, q); mshape(c, cc => cc.arc(0, 0, o.r || 30, 0, 7), o.col || PB.marigold, { seed: s0 + i, dx: 3, dy: 2, lw: 3 }); mtext(c, String(i + 1), 0, 14, 40, null, { seed: s0 + 10 + i }); c.restore(); }); }
// a hand-lettered label on a highlighter swipe that pops in ("CHAIRS: 0"). The swipe fits the text unless o.box = [x0, y0, x1, y1]
// (in the label's own frame, text drawn at x = o.tx). o: col (lavender), alpha (0.75), rot, size (48), seed
function swipeLabel(c, t, t0, x, y, text, o = {}) { const size = o.size || 48; if (labelsHidden()) return popIn(c, t, t0, x, y, () => {}, { rot: o.rot, until: o.until });
  return popIn(c, t, t0, x, y, cc => { let [x0, y0, x1, y1] = o.box || [];
    if (!o.box) { cc.save(); cc.font = `${size}px "Marker Felt"`; const w = cc.measureText(text).width; cc.restore(); x0 = -14; x1 = w + 14; y0 = -size * 0.92; y1 = size * 0.33; }
    layoutRec(cc, 'label', text, x0, y0, x1, y1, t - t0 > 0.35);
    const tx = o.tx ?? (x0 + x1) / 2;
    cc.save(); cc.globalAlpha = o.alpha ?? 0.75; cc.fillStyle = o.col || PB.lavender; cc.beginPath(); wobble(cc, [[x0 + 4, y0 + 6], [x1 - 6, y0], [x1, y1 - 4], [x0, y1], [x0 + 4, y0 + 6]], o.wseed ?? 9, 2); cc.fill(); cc.restore();
    mtext(cc, text, tx, 0, size, null, { seed: o.seed || 95 }); }, { rot: o.rot, until: o.until }); }
// a pointer tag: a marker arrow draws itself from the tag to the thing (0.2 s), then the caps pop in on a highlighter swipe.
// from = [x, y] of the tag, to = [x, y] of the thing. o: col (marigold swipe), size (44), seed
function arrowTag(c, t, t0, from, to, text, o = {}) {
  const [fx, fy] = from, [tx, ty] = to, a = Math.atan2(ty - fy, tx - fx), L = Math.hypot(tx - fx, ty - fy), r = rng(o.seed || 41);
  const sx = fx + Math.cos(a) * 30, sy = fy + Math.sin(a) * 30, ex = tx - Math.cos(a) * 18, ey = ty - Math.sin(a) * 18, bend = (r() - 0.5) * L * 0.25;
  const P = []; for (let i = 0; i <= 30; i++) { const u = i / 30; P.push([lerp(sx, ex, u) - Math.sin(a) * bend * Math.sin(u * Math.PI), lerp(sy, ey, u) + Math.cos(a) * bend * Math.sin(u * Math.PI)]); }
  const p = drawOn(c, t, t0, P, { dur: 0.2, lw: 5 });
  if (p >= 1) { const ha = Math.atan2(P[30][1] - P[27][1], P[30][0] - P[27][0]);
    strokePart(c, [[ex - Math.cos(ha - 0.5) * 26, ey - Math.sin(ha - 0.5) * 26], [ex, ey], [ex - Math.cos(ha + 0.5) * 26, ey - Math.sin(ha + 0.5) * 26]], 1, PB.ink, 5); }
  swipeLabel(c, t, t0 + 0.12, fx, fy + (o.size || 44) * 0.3, text.toUpperCase(), { size: o.size || 44, col: o.col || PB.marigold, alpha: 0.8, rot: o.rot ?? -0.03, seed: (o.seed || 41) + 1 }); }
// the date / place header, hand-lettered at the top of the page ("NOV 2021 · SAN FRANCISCO") with a marker underline under it
function header(c, t, t0, text, o = {}) { const x = o.x ?? 120, y = o.y ?? 120, size = o.size || 56, rate = o.rate || 34; if (labelsHidden()) return;
  const n = writeOn(c, t, t0, text, x, y, size, null, { rate, align: 'left', seed: o.seed || 51 }); if (n <= 0) return;
  c.save(); c.font = `${size}px "Marker Felt"`; const w = c.measureText(text).width; c.restore(); layoutRec(c, 'header', text, x - 6, y - size * 0.9, x + w + 10, y + 26, n >= text.length);
  underlineOn(c, t, t0 + text.length / rate, x - 6, x + w + 10, y + 18, { col: o.col || PB.coral, lw: 7, seed: (o.seed || 51) + 1 }); }
// a number that writes on, then gets circled o.circle s later (big jumps go to the ledger instead)
function numberOn(c, t, t0, s, x, y, size, o = {}) { writeOn(c, t, t0, s, x, y, size, o.fill ?? PB.teal, { rate: o.rate || 25, seed: o.seed || 3, lw: o.lw || size * 0.033 });
  if (o.circle != null) { c.save(); c.font = `${size}px "Marker Felt"`; const w = c.measureText(s).width; c.restore();
    circleOn(c, t, t0 + o.circle, x, y - size * 0.36, w * 0.62 + 30, size * 0.62 + 20, { seed: (o.seed || 3) + 18 }); } }

// ---------- verdicts ----------
// a coral scribble-out: three fast strokes over the box [x0, y0, x1, y1] (Finn's red X), 0.08 s each
function scribbleOut(c, t, t0, box, o = {}) { const [x0, y0, x1, y1] = box, r = rng(o.seed || 61), col = o.col || PB.coral, lw = o.lw || 10;
  const strokes = [[[x0, y0 + (y1 - y0) * 0.3], [x1, y0 + (y1 - y0) * 0.15]], [[x1, y0 + (y1 - y0) * 0.35], [x0, y0 + (y1 - y0) * 0.75]], [[x0, y1 - (y1 - y0) * 0.1], [x1, y0 + (y1 - y0) * 0.6]]];
  strokes.forEach(([a, b], i) => { const p = since(t, t0 + i * 0.08, 0.08); if (p <= 0) return; const P = [];
    for (let k = 0; k <= 16; k++) P.push([lerp(a[0], b[0], k / 16) + (r() - 0.5) * 6, lerp(a[1], b[1], k / 16) + (r() - 0.5) * 6]); strokePart(c, P, p, col, lw); }); }
// a coral rubber stamp slammed on: drops from 2.2x in 0.12 s, then Finn's kick 1 + 0.1 e^(-10d) cos(22d); ink is slightly patchy.
// Put a stamp in an open margin, never over text (STAGING.md). Sound: SND.stamp on t0 + 0.12, plus a page shake (stampShake)
function stamp(c, t, t0, x, y, text, o = {}) { const d = t - t0; if (d < 0) return; const size = o.size || 64, col = o.col || PB.coral;
  const s = d < 0.12 ? lerp(2.2, 1, ease(d / 0.12)) : kick(d - 0.12);
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.12); c.scale(s, s); c.globalAlpha = clamp(d / 0.06) * 0.92;
  c.font = `${size}px "Marker Felt"`; const w = c.measureText(text).width + size * 0.7, h = size * 1.45, r = rng(o.seed || 71);
  c.lineJoin = 'round'; c.strokeStyle = col; c.lineWidth = size * 0.09; c.beginPath(); rrect(c, -w / 2, -h / 2, w, h, size * 0.16); c.stroke();
  c.lineWidth = size * 0.035; c.beginPath(); rrect(c, -w / 2 + size * 0.14, -h / 2 + size * 0.14, w - size * 0.28, h - size * 0.28, size * 0.1); c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.fillText(text, 0, size * 0.34);
  c.globalCompositeOperation = 'destination-out'; c.fillStyle = 'rgba(0,0,0,0.55)'; for (let i = 0; i < 90; i++) c.fillRect(-w / 2 + r() * w, -h / 2 + r() * h, 2 + r() * 7, 1.5 + r() * 3);   // patchy ink
  c.restore(); }
// the page shake a stamp (or a slam) gives the frame: apply as a translate before drawing the world
const stampShake = (t, t0, A = 9) => shake(t - t0 - 0.12, A);
// a full-width highlighter banner swiping in left to right (0.25 s), with hand lettering writing on over it
function banner(c, t, t0, y, text, o = {}) { const p = E(since(t, t0, 0.25)); if (p <= 0) return; const hh = o.h || 110, x0 = o.x0 ?? 60, x1 = lerp(x0, o.x1 ?? W - 60, p);
  c.save(); c.globalAlpha = o.alpha ?? 0.8; c.fillStyle = o.col || PB.marigold; c.beginPath(); wobble(c, [[x0, y - hh / 2 + 8], [x1, y - hh / 2], [x1 + 6, y + hh / 2 - 4], [x0 - 4, y + hh / 2], [x0, y - hh / 2 + 8]], o.seed || 81, 3); c.fill(); c.restore();
  writeOn(c, t, t0 + 0.15, text, W / 2, y + (o.size || 72) * 0.33, o.size || 72, null, { rate: o.rate || 28, seed: (o.seed || 81) + 1 }); }

// ---------- bubbles and pops ----------
// a hand-drawn speech bubble (kind 'say') or thought cloud ('think') that pops in; words only for the host and unnamed
// people (CHANNEL.md: real people never speak). tail = [x, y] the speaker's mouth or head. o: size (40), until, seed
function bubble(c, t, t0, x, y, text, tail, o = {}) { const size = o.size || 40, kind = o.kind || 'say';
  popIn(c, t, t0, x, y, cc => { cc.save(); cc.font = `${size}px "Marker Felt"`; const w = Math.max(cc.measureText(text).width + size * 1.1, size * 2), h = size * 1.9; cc.restore();
    const [txl, tyl] = [tail[0] - x, tail[1] - y], fill = o.fill || '#FFFFFF', sd = o.seed || 91;
    if (kind === 'think') {   // trail of shrinking dots toward the thinker's head, lobes outlined first, then a plain fill hides the inner seams
      for (let i = 0; i < 3; i++) { const u = 0.5 + i * 0.16, rr = (3 - i) * size * 0.1; mshape(cc, q => { q.moveTo(txl * u + rr, tyl * u); q.arc(txl * u, tyl * u, rr, 0, 7); }, fill, { seed: sd + i, dx: 2, dy: 2, lw: 2.6 }); }
      const lr = h * 0.34; mshape(cc, q => { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, lx = Math.cos(a) * w * 0.56, ly = Math.sin(a) * h * 0.5; q.moveTo(lx + lr, ly); q.arc(lx, ly, lr, 0, 7); } }, fill, { seed: sd, dx: 4, dy: 3 });
      cc.save(); cc.fillStyle = fill; cc.beginPath(); cc.ellipse(0, 0, w * 0.6, h * 0.55, 0, 0, 7); cc.fill(); cc.restore(); }
    else { const a = Math.atan2(tyl, txl), bx = Math.cos(a) * w * 0.32, by = Math.sin(a) * h * 0.32;
      mshape(cc, q => { q.ellipse(0, 0, w / 2, h / 2, 0, 0, 7); q.moveTo(bx - Math.sin(a) * size * 0.35, by + Math.cos(a) * size * 0.35); q.lineTo(txl * 0.8, tyl * 0.8); q.lineTo(bx + Math.sin(a) * size * 0.35, by - Math.cos(a) * size * 0.35); }, fill, { seed: sd, dx: 4, dy: 3 });
      cc.save(); cc.fillStyle = fill; cc.beginPath(); cc.ellipse(0, 0, w / 2 - 4, h / 2 - 4, 0, 0, 7); cc.fill(); cc.restore(); }   // hide the seam where the tail joins
    mtext(cc, text, 0, size * 0.34, size, null, { seed: sd + 5 }); }, { until: o.until }); }
// a "?" or "!" popping beside a head (also "!!", "?!"), in coral with an ink outline
function exclaim(c, t, t0, x, y, s = '!', o = {}) { return popIn(c, t, t0, x, y, cc => mtext(cc, s, 0, 0, o.size || 64, o.col || PB.coral, { seed: o.seed || 61, lw: o.lw }), { rot: o.rot ?? 0.12, until: o.until }); }
// short ink dashes around a shout ("HEY!"): segs = [[x0, y0, x1, y1], ...] drawn while `on`
function shoutLines(c, segs, on, o = {}) { c.save(); c.strokeStyle = o.col || PB.ink; c.lineWidth = o.lw || 4; c.lineCap = 'round'; for (const [a, b, d, e] of segs) { if (on) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); } } c.restore(); }
