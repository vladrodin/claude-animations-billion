// Billion Counter kit B · ledger.js: the value counter as a ledger written in marker in the top-right corner (CHANNEL.md;
// look test 25 Nov). Each new value goes under the old one, which is struck through in coral, so the page keeps the money
// history. Two rows fit the safe corner (x > 1440, y < 188): on the third value the column lifts one row (0.25 s), the
// oldest row leaves off the top by shrinking, and the new value writes onto the highlighter the old one just left.
//   entries = [{ v: '$0' }, { v: '$40,000', t: 1.85 }, ...]  t = the word the move lands on (@counter "phrase")
//   per move: the old value is struck at t + 0.1 (0.22 s), the new one writes on at t + 0.3 (28 letters a second)
//   entry.strike = [x0, x1] fixes the strike line's ends (else: the text width + 16 px each side)
// The host reacts to it with a visible action, never a narrated metaphor (owner 25 Nov): counterReaction() below.
const LEDGER = { x: 1700, rows: [84, 164], sizes: [50, 58], out: 4, maxW: 400 };   // maxW: long values shrink to fit 1500-1900
function ledger(c, t, entries, o = {}) {
  const cx = o.x ?? LEDGER.x, [Y0, Y1] = LEDGER.rows, [S0, S1] = LEDGER.sizes, sb = o.seed ?? 8;
  let k = 0; for (let i = 1; i < entries.length; i++) if (t >= entries[i].t) k = i;
  const sc = k >= 2 ? E(since(t, entries[k].t, 0.25)) : 1;                          // the column lifting one row
  const fit = (v, size) => { c.save(); c.font = `${size}px "Marker Felt"`; const w = c.measureText(v).width; c.restore(); return w > LEDGER.maxW ? size * LEDGER.maxW / w : size; };
  const row = (j, y, size0, alpha = 1) => { const e = entries[j], size = fit(e.v, size0); c.save(); if (alpha < 1) c.globalAlpha = alpha; mtext(c, e.v, cx, y, size, null, { seed: sb + j });
    const nx = entries[j + 1]; if (nx && t >= nx.t) { const sp = since(t, nx.t + 0.1, 0.22);
      if (sp > 0) { let [x0, x1] = e.strike || []; if (!e.strike) { c.font = `${size}px "Marker Felt"`; const w = c.measureText(e.v).width; x0 = cx - w / 2 - 16; x1 = cx + w / 2 + 16; }
        c.strokeStyle = PB.coral; c.lineWidth = 8 * size / S0; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y - 14 * size / S0); c.lineTo(lerp(x0, x1, E(sp)), y - 18 * size / S0); c.stroke(); } }
    c.restore(); };
  if (k >= 2 && sc < 1) row(k - 2, lerp(Y0, LEDGER.out, sc), lerp(S0, S0 * 0.6, sc), 1 - sc * sc);   // leaves off the top, shrinking (ease-in)
  if (k >= 1) row(k - 1, lerp(Y1, Y0, sc), lerp(S1, S0, sc)); else row(0, Y0, S0);
  if (k === 0) return;
  const v = entries[k].v, n = v.length, wn = Math.floor(since(t, entries[k].t + 0.3, n / 28) * n + 0.001), s1 = fit(v, S1);
  if (wn > 0 || k >= 2) { const hw = s1 < S1 ? LEDGER.maxW / 2 + 10 : 140; c.save(); c.globalAlpha = 0.7; c.fillStyle = PB.marigold; c.beginPath(); wobble(c, [[cx - hw, Y1 - 24], [cx + hw, Y1 - 32], [cx + hw + 6, Y1 + 4], [cx - hw - 4, Y1 + 10], [cx - hw, Y1 - 24]], 6, 2); c.fill(); c.restore(); }
  if (wn > 0) mtext(c, v.slice(0, wn), cx, Y1, s1, null, { seed: sb + k });
  if (wn > 0 || k >= 2) layoutRec(c, 'counter', v, cx - (s1 < S1 ? LEDGER.maxW / 2 + 16 : 146), Y0 - S0 * 0.9, cx + (s1 < S1 ? LEDGER.maxW / 2 + 16 : 146), Y1 + 12, true);
}
// the ledger's sounds: a marker squeak as each value writes on (the look test's mix). No pen-cap click exists in
// _shared/sound-pack yet (PIPELINE_HOST.md §2 wants one), so o.click adds one only when a file is named.
function ledgerEvents(entries, o = {}) { const ev = []; for (const e of entries.slice(1)) { ev.push([e.t + 0.3, 'marker-line', o.gain ?? -12]); if (o.click) ev.push([e.t + 0.1, o.click, -14]); } return ev; }

// ---------- the host's reactions to a counter move (@counter ... | host: look | double-take | writes-it | wince | none) ----------
// counterReaction(kind, tv, back) -> { keys, at(t, o) }: add `keys` to the host's act() keys (sorted by time), and pass
// his figure options through at(t, o) to get the look direction, hop/shake offset and pen. back = { expr, pose } to return to.
function counterReaction(kind, tv, back) {
  const K = { look: [[tv, 'thinking', back.pose], [tv + 0.9, back.expr, back.pose]],
    'double-take': [[tv, back.expr, back.pose], [tv + 0.5, 'shocked', 'whoa'], [tv + 1.6, back.expr, back.pose]],
    'writes-it': [[tv - 0.15, 'grin', 'write'], [tv + 0.3 + 0.4, 'smirk', 'write'], [tv + 1.2, back.expr, back.pose]],
    wince: [[tv + 0.3, 'cringe', 'cringe'], [tv + 1.3, back.expr, back.pose]], none: [] }[kind];
  if (!K) throw new Error('unknown counter reaction: ' + kind);
  const at = (t, o) => { const d = t - tv, up = 0.95, r = { ...o };
    if (kind === 'look' && d >= 0 && d < 0.9) r.look = up;
    if (kind === 'double-take') { if (d >= 0 && d < 0.25) r.look = up; if (d >= 0.5 && d < 1.6) { r.look = up; r.hop = -0.035 * o.H * Math.max(0, Math.sin(clamp((d - 0.5) / 0.3) * Math.PI)); } }
    if (kind === 'writes-it' && d >= -0.15 && d < 1.2) { r.look = up; r.prop = penProp; }
    if (kind === 'wince') { const [sx] = shake(d - 0.3, 0.012 * o.H); r.x = o.x + sx; }
    return r; };
  return { keys: K, at };
}
// a marker pen in the right hand (hostParts calls o.prop(feats, x, y, angle, H) at the hand)
function penProp(feats, x, y, a, H) { const L = 0.075 * H, dx = Math.cos(a - 0.6) * L, dy = Math.sin(a - 0.6) * L;
  feats.push({ kind: 'stroke', mat: 'ink', lw: 0.016 * H, path: c => { c.moveTo(x - dx * 0.3, y - dy * 0.3); c.lineTo(x + dx, y + dy); } });
  feats.push({ kind: 'stroke', mat: 'pop', lw: 0.018 * H, path: c => { c.moveTo(x + dx * 0.78, y + dy * 0.78); c.lineTo(x + dx * 1.05, y + dy * 1.05); } }); }
