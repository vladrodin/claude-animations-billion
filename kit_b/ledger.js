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
  if (ledgerIsIO(entries, o)) return ledgerIO(c, t, entries, o);                    // vid5+: RAISED / EARNED / OUT / CASH LEFT rows (below)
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
function ledgerEvents(entries, o = {}) { if (ledgerIsIO(entries, o)) return ledgerIOEvents(entries, o); const ev = []; for (const e of entries.slice(1)) { ev.push([e.t + 0.3, 'marker-line', o.gain ?? -12]); if (o.click) ev.push([e.t + 0.1, o.click, -14]); } return ev; }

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

// ======================= IN/OUT mode (vid5 on; owner approved 4 Dec 2026, "yes to all") =======================
// The ledger as a small card in the top-right corner: rows RAISED / EARNED / OUT, a rule, CASH LEFT ("$ ???" in pencil until a
// sourced total arrives), and a pencil PROMISED strip under it that is never added in. ledger() switches to this mode by itself when
// any value starts with a row name, so the @counter chain is read as written: each value = "ROW + newest entry", e.g.
//   'RAISED +$1B Microsoft (2019)'   'OUT $20.92B operating loss, 2025 (reported)'   'CASH LEFT $100B+ (Sep 2026, reported)'
// Rows are never summed. A row shows its newest entry (amount in marker, the words and the label small under it); its earlier
// entries stay on the ledger as pencil tally marks, and are spelled out when the ledger is big. Labels (reported / committed /
// our maths / projected / expected / pledged) show small, in coral caps, on the entry. Values that name no row ('(empty)', '$0') are
// skipped. The ledger appears (0.3 s pop) at its first entry or first promise, whichever is first.
//   o.promised = [{ t, v: '$1B (pledge)' }, ...]  the pencil strip (v may also start with 'PROMISED'); from the script's @mark lines
//   o.big = { at, dur: 0.9, x: 960, y: 470, s: 1.9, back }  slides from the corner to (x, y) and grows (end_cash, once); back = return time
//   o.seed (8), o.mode = 'io' forces this mode
// colour code (owner, 4 Dec): money in is green, money out is red; CASH LEFT stays ink on a marigold swipe; labels are purple so red
// only ever means money spent. Each row sits on a faint band of its colour; the row that just moved gets a stronger swipe.
const LIO_COL = { RAISED: '#23874D', EARNED: '#23874D', OUT: '#D23B2F', 'CASH LEFT': '#2B2B2B' }, LIO_BAND = { RAISED: '#DCF2E3', EARNED: '#DCF2E3', OUT: '#FCE1DD' },
  LIO_HI = { RAISED: '#9ADBB2', EARNED: '#9ADBB2', OUT: '#F6AFA6', 'CASH LEFT': '#F7B32B' }, LIO_LABEL = '#6A55A6';
const LIO = { w: 480, x1: W - 28, y0: 28, s: 0.8, amtX: 150, pencil: '#8C8780', card: '#FFFDF6',
  labels: ['our maths', 'reported', 'committed', 'projected', 'expected', 'pledged', 'pledge'] };
const LIO_RE = /^\s*(RAISED|EARNED|OUT|CASH LEFT|PROMISED)\b[:\s]*(.*)$/i, LIO_ROWS = ['RAISED', 'EARNED', 'OUT', 'CASH LEFT'];
function ledgerIsIO(entries, o = {}) { return o.mode === 'io' || (o.mode == null && entries.some(e => LIO_RE.test(e.v || ''))); }
// 'OUT $20.92B operating loss, 2025 (reported)' -> { row: 'OUT', amt: '$20.92B', desc: 'operating loss, 2025', note: '', labels: ['REPORTED'] }
function ledgerParse(v) {
  const m = String(v || '').match(LIO_RE); if (!m) return null;
  let body = m[2].trim(), note = ''; const p = body.match(/\(([^()]*)\)\s*$/); if (p) { note = p[1].trim(); body = body.slice(0, p.index).trim(); }
  const a = body.match(/^([+\-−]?\s?\$\s?(?:\?\?\?|[\d.,]+\s?[KMBT]?\+?))\s*(.*)$/i), labels = [];
  let amt = a ? a[1].replace(/\s+/g, '') : body, desc = a ? a[2].replace(/^[,\s]+/, '') : '';
  if (amt === '$???') amt = '$ ???';
  if (m[1].toUpperCase() === 'OUT' && /^\$/.test(amt)) amt = '−' + amt;                              // money out reads as a minus
  const pull = s => { const hit = [];                                                    // labels keep the order they are written in
    for (const L of LIO.labels) { const re = new RegExp('(^|[\\s,;·])' + L + '(?=$|[\\s,;·])', 'i'), m2 = s.match(re); if (m2) { hit.push([m2.index, (L === 'pledge' ? 'pledged' : L).toUpperCase()]); s = s.replace(re, '$1'); } }
    hit.sort((a, b) => a[0] - b[0]).forEach(([, u]) => { if (!labels.includes(u)) labels.push(u); });
    return s.replace(/\s*[,;·]\s*[,;·]\s*/g, ', ').replace(/^[\s,;·]+|[\s,;·]+$/g, '').replace(/\s{2,}/g, ' '); };
  desc = pull(desc); note = pull(note);
  return { row: m[1].toUpperCase(), amt, desc, note, labels };
}
const lioSmall = q => [q.desc, q.note].filter(Boolean).join(' · ');
function ledgerIOState(entries, o) {
  const tt = e => e.t ?? -1e9, all = entries.map(e => ({ t: tt(e), q: ledgerParse(e.v) })).filter(e => e.q && e.q.row !== 'PROMISED');
  const prom = (o.promised || []).map(e => ({ t: tt(e), q: ledgerParse(LIO_RE.test(e.v) ? e.v : 'PROMISED ' + e.v) })).filter(e => e.q);
  for (const e of entries) { const q = ledgerParse(e.v); if (q && q.row === 'PROMISED') prom.push({ t: tt(e), q }); }
  prom.sort((a, b) => a.t - b.t); return { all, prom, tApp: Math.min(...all.map(e => e.t), ...prom.map(e => e.t)) };
}
function ledgerIO(c, t, entries, o = {}) {
  const { all, prom, tApp } = ledgerIOState(entries, o); if (!isFinite(tApp) || t < tApp) return;
  const sb = o.seed ?? 8, w = LIO.w, B = o.big, last = all.filter(e => t >= e.t).pop();
  const bp = B ? E(since(t, B.at, B.dur ?? 0.9)) * (B.back != null ? 1 - E(since(t, B.back, 0.6)) : 1) : 0, hist = clamp((bp - 0.55) / 0.45);
  const pp = prom.filter(e => t >= e.t), stripP = pp.length ? E(since(t, pp[0].t, 0.3)) : 0;
  const hx = 26 * bp, g = 62 + hx, rowY = r => 46 + r * g, ruleY = rowY(2) + 30 + hx, cashY = ruleY + 46, stripY = cashY + 66 + hx, h = lerp(cashY + 34 + hx, stripY + 40 + hx, stripP);   // hx: room for the history lines when big
  const s = lerp(LIO.s, B?.s ?? 1.9, bp), tx = lerp(LIO.x1 - w * LIO.s, (B?.x ?? 960) - w * s / 2, bp), ty = lerp(LIO.y0, (B?.y ?? 470) - h * s / 2, bp);
  const ap = tApp < -1e8 ? 1 : pop(since(t, tApp, 0.3)); if (ap <= 0) return;
  const amp0 = BOIL_AMP; c.save(); BOIL_AMP = amp0 / Math.max(1, s);
  c.translate(tx + w * s, ty); c.scale(s * ap, s * ap); c.translate(-w, 0);                // pops from its top-right corner
  layoutRec(c, 'counter', 'ledger', 0, 0, w, h, t - tApp > 0.35);
  mshape(c, q => q.rect(0, 0, w, h), LIO.card, { seed: sb + 40, dx: 6, dy: 5, lw: 3 });
  const fitSize = (str, size, maxW, min = 11) => { c.save(); c.font = `${size}px "Marker Felt"`; const wd = c.measureText(str).width; c.restore(); return wd > maxW ? Math.max(min, size * maxW / wd) : size; };
  const textW = (str, size) => { c.save(); c.font = `${size}px "Marker Felt"`; const wd = c.measureText(str).width; c.restore(); return wd; };
  // one entry: amount (writes on at t + 0.3, 28 letters/s), then its small line (words in pencil + labels in coral caps)
  const entry = (e, y, size, o2 = {}) => { const x = LIO.amtX, n = e.t < -1e8 ? e.q.amt.length : Math.floor(since(t, e.t + 0.3, e.q.amt.length / 28) * e.q.amt.length + 0.001);
    const sz = fitSize(e.q.amt, size, w - x - 16);
    if (o2.hi && n > 0) { const aw = textW(e.q.amt, sz); c.save(); c.globalAlpha = 0.6; c.fillStyle = o2.hiCol || PB.marigold; c.beginPath(); wobble(c, [[x - 10, y - sz * 0.78], [x + aw + 12, y - sz * 0.86], [x + aw + 16, y + 8], [x - 8, y + 12], [x - 10, y - sz * 0.78]], sb + 60, 2); c.fill(); c.restore(); }
    if (n > 0) mtext(c, e.q.amt.slice(0, n), x, y, sz, o2.fill || null, { seed: sb + 3 + (o2.k || 0), align: 'left', ink: o2.ink });
    const tSmall = (e.t < -1e8 ? -1e9 : e.t + 0.3 + e.q.amt.length / 28), small = lioSmall(e.q), lab = e.q.labels.join(' · ');
    if (!small && !lab) return; const ns = since(t, tSmall, 0.25); if (ns <= 0) return;
    const full = small + (small && lab ? '   ' : '') + lab, ss = fitSize(full, 17, w - x - 14, 10), sw = small ? textW(small + (lab ? '   ' : ''), ss) : 0;
    c.save(); c.globalAlpha = ns;
    if (small) mtext(c, small, x, y + 23, ss, null, { seed: sb + 7 + (o2.k || 0), align: 'left', ink: o2.small || LIO.pencil, passes: 1 });
    if (lab) mtext(c, lab, x + sw, y + 23, ss, null, { seed: sb + 9 + (o2.k || 0), align: 'left', ink: o2.labCol || LIO_LABEL, passes: 1 });
    c.restore(); };
  const name = (s2, y, ink) => mtext(c, s2, 18, y - 4, 20, null, { seed: sb + 20, align: 'left', ink: ink || PB.ink, passes: 1 });
  const band = (R, y) => { if (!LIO_BAND[R]) return; c.save(); c.globalAlpha = 0.75; c.fillStyle = LIO_BAND[R]; c.beginPath(); wobble(c, [[8, y - 35], [w - 8, y - 36], [w - 8, y + 23 + hx], [8, y + 23 + hx], [8, y - 35]], sb + 90 + R.length, 1); c.fill(); c.restore(); };
  const tally = (k, y, ink) => { c.save(); c.strokeStyle = ink || LIO.pencil; c.lineWidth = 2.2; c.lineCap = 'round'; for (let j = 0; j < Math.min(k, 10); j++) { const x = 20 + j * 8 + (j >= 5 ? 6 : 0); c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x + 1.5, y + 20); c.stroke(); } c.restore(); };
  const history = (list, y) => { if (hist <= 0 || !list.length) return; const str = list.map(e => e.q.amt + (e.q.desc ? ' ' + e.q.desc : '')).join('  ·  '); c.save(); c.globalAlpha = hist;
    mtext(c, str, LIO.amtX, y + 46, fitSize(str, 16, w - LIO.amtX - 14, 9), null, { seed: sb + 30, align: 'left', ink: LIO.pencil, passes: 1 }); c.restore(); };
  // the three rows, the rule, CASH LEFT
  LIO_ROWS.forEach((R, r) => { const y = R === 'CASH LEFT' ? cashY : rowY(r), list = all.filter(e => e.q.row === R && t >= e.t), cur = list[list.length - 1], prev = list[list.length - 2];
    band(R, y); name(R, y, LIO_COL[R]);
    const empty = () => mtext(c, R === 'CASH LEFT' ? '$ ???' : '—', LIO.amtX, y, R === 'CASH LEFT' ? 40 : 34, null, { seed: sb + 11 + r, align: 'left', ink: LIO.pencil, passes: 1 });
    if (!cur) { empty(); return; }
    if (!prev && cur.t > -1e8 && t < cur.t + 0.3) { const d = since(t, cur.t, 0.28); c.save(); c.globalAlpha = 1 - d; c.translate(0, -12 * E(d)); empty(); c.restore(); }   // the placeholder lifts away too
    tally(list.length - 1, y, LIO_COL[R]);
    if (prev && t < cur.t + 0.3) { const d = since(t, cur.t, 0.28); c.save(); c.globalAlpha = 1 - d; c.translate(0, -12 * E(d)); entry(prev, y, 36, { k: r, ink: LIO_COL[R] }); c.restore(); }   // the old entry lifts away
    entry(cur, y, R === 'CASH LEFT' ? 44 : 36, { k: r, hi: cur === last, hiCol: LIO_HI[R], ink: R === 'CASH LEFT' ? null : LIO_COL[R], fill: R === 'CASH LEFT' ? PB.marigold : null });
    history(list.slice(0, -1), y); });
  c.save(); c.strokeStyle = PB.ink; c.lineWidth = 3; c.beginPath(); wobble(c, [[14, ruleY], [w - 14, ruleY + 2]], sb + 50, 1.2); c.stroke(); c.restore();
  // the PROMISED strip: pencil, dashed, never added in
  if (stripP > 0) { const y = stripY, cur = pp[pp.length - 1], prev = pp[pp.length - 2]; c.save(); c.globalAlpha = stripP;
    c.strokeStyle = LIO.pencil; c.lineWidth = 2; c.setLineDash([9, 7]); c.beginPath(); wobble(c, [[10, y - 36], [w - 10, y - 37], [w - 10, y + 30 + hx], [10, y + 30 + hx], [10, y - 36]], sb + 70, 1.2); c.stroke(); c.setLineDash([]);
    name('PROMISED', y, LIO.pencil); tally(pp.length - 1, y);
    if (prev && t < cur.t + 0.3) { const d = since(t, cur.t, 0.28); c.save(); c.globalAlpha = 1 - d; entry(prev, y, 32, { k: 7, ink: LIO.pencil }); c.restore(); }
    entry(cur, y, 32, { k: 7, ink: LIO.pencil });
    mtext(c, 'not added in', w - 16, y - 12, 13, null, { seed: sb + 80, align: 'right', ink: LIO.pencil, passes: 1 });
    history(pp.slice(0, -1), y - 4); c.restore(); }
  c.restore(); BOIL_AMP = amp0;
}
// sounds: a pop when the card appears, a marker squeak per entry and per promise, a swoosh when it goes big
function ledgerIOEvents(entries, o = {}) { const { all, prom, tApp } = ledgerIOState(entries, o), ev = [], g = o.gain ?? -12;
  if (isFinite(tApp) && tApp > -1e8) ev.push([tApp, SND.pop, -16]);
  for (const e of [...all, ...prom]) if (e.t > -1e8) ev.push([e.t + 0.3, 'marker-line', g]);
  if (o.big) { ev.push([o.big.at, SND.swoosh, -12]); if (o.big.back != null) ev.push([o.big.back, SND.swoosh, -14]); }
  return ev.sort((a, b) => a[0] - b[0]); }

// ======================= the runway clock (vid5: open_stakes, c5_cliff plant it empty; end_cash runs it) =======================
// runwayClock(c, t, x, y, r, o): a big hand-drawn clock face centred on (x, y), radius r.
//   o.t0     the face writes itself on (0.6 s: the rim, then 12 ticks); null = already there
//   o.hands  when the hands pop on (null = an empty face, no hands: the plant). From then on a marigold "cash" disc fills the face
//            and the tag (o.tag, 'OUR MATHS · NOT A FORECAST', F57) pops under the clock
//   o.run = [t0, t1]  the hands spin down (fast, then slowing), the cash disc empties clockwise and the month window rolls from
//            o.from to o.to; at t1 it stops on o.stop ('JULY 2028') with Finn's kick, in coral
//   o.from = [2026, 9], o.to = [2028, 7]   (year, month 1-12); o.seed
const RC_MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUNE', 'JULY', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const rcEase = x => 1 - Math.pow(1 - clamp(x), 3);
function runwayClockMonths(o) { const [y0, m0] = o.from || [2026, 9], [y1, m1] = o.to || [2028, 7]; return (y1 - y0) * 12 + (m1 - m0); }
function runwayClock(c, t, x, y, r, o = {}) {
  const sb = o.seed ?? 300, fp = o.t0 == null ? 1 : since(t, o.t0, 0.6); if (fp <= 0) return;
  c.save(); c.translate(x, y); layoutRec(c, 'counter', 'clock', -r - 10, -r - 10, r + 10, r + 10, fp >= 1);
  const rim = densify(Array.from({ length: 41 }, (_, i) => { const a = -Math.PI / 2 + i / 40 * Math.PI * 2 + 0.06; return [Math.cos(a) * r, Math.sin(a) * r]; }), 3);
  c.save(); c.globalAlpha = 0.9 * E(clamp(fp * 1.4)); c.fillStyle = LIO.card; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.restore();
  const hasH = o.hands != null && t >= o.hands, run = o.run || [Infinity, Infinity], q = rcEase(since(t, run[0], run[1] - run[0])), stopped = t >= run[1];
  if (hasH) { const left = 1 - q, hp = pop(since(t, o.hands, 0.3)); if (left > 0.001) { c.save(); c.globalAlpha = 0.65 * hp; c.fillStyle = PB.marigold; c.beginPath(); c.moveTo(0, 0);
      c.arc(0, 0, r * 0.93, -Math.PI / 2 + q * Math.PI * 2, Math.PI * 1.5); c.closePath(); c.fill(); c.restore(); } }
  strokePart(c, rim, E(clamp(fp * 1.25)), PB.ink, Math.max(6, r * 0.045));
  for (let i = 0; i < 12; i++) { const tp = clamp((fp - 0.55 - i * 0.03) / 0.08); if (tp <= 0) continue; const a = i / 12 * Math.PI * 2 - Math.PI / 2, L = i % 3 ? 0.1 : 0.17;
    c.save(); c.globalAlpha = tp; c.strokeStyle = PB.ink; c.lineCap = 'round'; c.lineWidth = Math.max(3, r * (i % 3 ? 0.018 : 0.03)); c.beginPath(); c.moveTo(Math.cos(a) * r * (0.9 - L), Math.sin(a) * r * (0.9 - L)); c.lineTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9); c.stroke(); c.restore(); }
  if (hasH) { const hp = pop(since(t, o.hands, 0.3)), months = runwayClockMonths(o), mA = -Math.PI / 2 + q * months * Math.PI * 2, hA = -Math.PI / 2 + q * Math.PI * 2;
    // the month window under the centre
    const [y0, m0] = o.from || [2026, 9], k = stopped ? months : Math.floor(q * months + 1e-6), mi = (m0 - 1 + k) % 12, yr = y0 + Math.floor((m0 - 1 + k) / 12);
    const lab = stopped ? (o.stop || `${RC_MON[mi]} ${yr}`) : `${RC_MON[mi]} ${yr}`, ks = stopped ? kick(t - run[1]) : 1, ws = r * 0.15;
    c.save(); c.translate(0, r * 0.45); c.scale(hp * ks, hp * ks); c.save(); c.font = `${ws}px "Marker Felt"`; const lw = c.measureText(lab).width; c.restore();
    mshape(c, qq => qq.rect(-lw / 2 - 16, -ws * 0.95, lw + 32, ws * 1.35), stopped ? '#FFE9E4' : LIO.card, { seed: sb + 5, dx: 4, dy: 3, lw: 3 });
    mtext(c, lab, 0, 0, ws, null, { seed: sb + 6, ink: stopped ? PB.coral : PB.ink }); c.restore();
    const hand = (a, L, lw2, col) => { c.save(); c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = lw2; c.beginPath(); c.moveTo(-Math.cos(a) * r * 0.08, -Math.sin(a) * r * 0.08); c.lineTo(Math.cos(a) * L * hp, Math.sin(a) * L * hp); c.stroke(); c.restore(); };
    if (!stopped && t >= run[0] && q < 0.85) { c.save(); c.globalAlpha = 0.25; for (let j = 1; j <= 3; j++) hand(mA - j * 0.12 * (1 - q), r * 0.78, r * 0.03, PB.ink); c.restore(); }   // spin smear
    hand(hA, r * 0.5, r * 0.055, PB.ink); hand(mA, r * 0.78, r * 0.032, stopped ? PB.coral : PB.ink);
    c.fillStyle = PB.coral; c.beginPath(); c.arc(0, 0, r * 0.045 * hp, 0, 7); c.fill(); }
  else { c.fillStyle = PB.ink; c.beginPath(); c.arc(0, 0, r * 0.025, 0, 7); c.fill(); }
  c.restore();
  if (hasH && o.tag !== false) { const tag = o.tag || 'OUR MATHS · NOT A FORECAST', sz = o.tagSize || Math.max(26, r * 0.12); c.save(); c.font = `${sz}px "Marker Felt"`; const tw = c.measureText(tag).width; c.restore();
    swipeLabel(c, t, o.hands + 0.25, x - tw / 2, y + r + sz * 1.3, tag, { size: sz, col: PB.lavender, seed: sb + 9 }); }
}
// sounds: a marker squeak as the face writes on, a pop for the hands, one clock tick per month as the hands pass 12 (they bunch
// up, then slow), a soft impact when it stops
function runwayClockEvents(o = {}) { const ev = []; if (o.t0 != null) ev.push([o.t0, 'marker-line', -14]); if (o.hands != null) ev.push([o.hands, SND.pop, -14]);
  if (o.run) { const [a, b] = o.run, n = runwayClockMonths(o); for (let k = 1; k < n; k++) ev.push([+(a + (b - a) * (1 - Math.cbrt(1 - k / n))).toFixed(3), 'wall-clock-tick', -16]); ev.push([b, 'drum-impact-subtle', -8]); }
  return ev; }

// ======================= the burn meter (vid5's running gag, @gag burn-meter; the host never names it) =======================
// A taxi-style meter in the bottom-left corner, above the subtitle band, ticking at cfg.rate dollars a second (F58: $1,427/s,
// our maths) from the moment it clicks on. Draw it every frame from the overlay: burnMeter(c, t, cfg). cfg (one per video):
//   on      the word it clicks on (the cold open's "someone pays"): pops in, the flag flips down, the digits start at $0.00
//   rate    dollars a second (1427)
//   race    [[t0, t1], ...]  racing: the whole body shakes, every digit blurs, speed lines (c2_demo, c5_meter). The value stays true.
//   sticky  [t0, t1]  a yellow sticky note (cfg.stickyText, 'LATER') is slapped over it at t0 and peeled off at t1 (c2_demo -> c5_meter)
//   bolted  [t0, t1]  the corner is empty: the scene draws it bolted to the podium with burnMeter(c, t, cfg, { scene: true, x, y, s, bolts: true })
//   big     t  it grows 1.7x in its corner (end_meter, "now huge in the corner")
//   final   t  a receipt pops above it with the reading for the whole video: rate x end (cfg.end = the final runtime, END)
// The value shown is always rate x (t - on), so the end reading is the real runtime x rate; the spoken line says only
// "over a million dollars". burnTotal(cfg) / burnShort(v) give the receipt's figure to anything else that needs it.
const BURN = { rate: 1427, x: 36, y: 948, w: 330, h: 112, bigS: 1.7 };
const burnValue = (t, cfg) => Math.max(0, t - cfg.on) * (cfg.rate ?? BURN.rate), burnTotal = cfg => (cfg.end ?? END) * (cfg.rate ?? BURN.rate);
const burnMoney = v => '$' + Math.floor(v).toLocaleString('en-US') + '.' + String(Math.floor(v * 100) % 100).padStart(2, '0');
const burnShort = v => v >= 1e6 ? '$' + (v / 1e6).toFixed(2) + 'M' : v >= 1e3 ? '$' + (v / 1e3).toFixed(1) + 'K' : '$' + Math.round(v);
const inWin = (t, w) => w && t >= w[0] && t < w[1];
function burnMeter(c, t, cfg, o = {}) {
  if (t < cfg.on) return; if (!o.scene && inWin(t, cfg.bolted)) return;
  const rate = cfg.rate ?? BURN.rate, sb = o.seed ?? 500, ap = pop(since(t, cfg.on, 0.3)), race = (cfg.race || []).find(w => inWin(t, w));
  const bg = cfg.big != null && !o.scene ? E(since(t, cfg.big, 0.5)) : 0, s = (o.s ?? 1) * lerp(1, cfg.bigS ?? BURN.bigS, bg) * ap;
  const x = o.x ?? BURN.x, y = o.y ?? BURN.y, w = BURN.w, h = BURN.h, [shx, shy] = race ? shake(t - race[0] + 0.3, 3.5) : [0, 0];
  c.save(); c.translate(x + shx, y + shy); c.scale(s, s); c.translate(0, -h);                     // anchored at its bottom-left corner
  if (!o.scene) layoutRec(c, 'counter', 'burn meter', -4, -34, w + 4, h + 4, t - cfg.on > 0.35);
  // the flag on its pole (up until it clicks on, then flips down)
  // the body (taxi yellow) and the dark window
  mshape(c, q => rrect(q, 0, 0, w, h, 16), PB.marigold, { seed: sb + 2, dx: 7, dy: 5, lw: 4 });
  mshape(c, q => rrect(q, 16, 18, w - 32, h - 40, 9), '#2E2E36', { seed: sb + 3, dx: 0, dy: 0, lw: 3 });
  for (const bx of [w * 0.3, w * 0.5, w * 0.7]) { c.fillStyle = PB.ink; c.beginPath(); c.arc(bx, h - 11, 4, 0, 7); c.fill(); }           // three little buttons
  const fp = E(since(t, cfg.on + 0.18, 0.15));                                                     // the flag: up until it clicks on, then flips out to the right
  c.save(); c.translate(w - 22, 4); c.rotate(fp * Math.PI / 2); c.strokeStyle = PB.ink; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -46); c.stroke();
  mshape(c, q => q.rect(-1, -48, 30, 22), PB.coral, { seed: sb + 1, dx: 3, dy: 2, lw: 3 }); c.restore();
  // the digits: an odometer in fixed cells, right-aligned; digits that change faster than ~18 a second blur
  const v = burnValue(t, cfg), str = burnMoney(v), cw = 23, x1 = w - 24, by = h - 40, ds = 44;
  c.save(); c.beginPath(); c.rect(18, 20, w - 36, h - 44); c.clip(); c.font = `${ds}px "Avenir Next Condensed", "Avenir Next", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  let p = -2, cx0 = x1; const chars = str.split('').reverse();                                   // commas and the point take half a cell
  chars.forEach(ch => { const cwi = /[,.]/.test(ch) ? cw * 0.5 : cw, cx = cx0 - cwi / 2; cx0 -= cwi; if (cx0 < 16) return;
    if (!/\d/.test(ch)) { c.fillStyle = PB.coral; c.fillText(ch, cx, by); return; }
    const pw = Math.pow(10, p), fast = rate / pw > 18 || race, xv = v / pw, f = xv - Math.floor(xv), d = Math.floor(xv) % 10; p++;
    c.fillStyle = PB.coral;
    if (fast) { c.save(); for (let k = -2; k <= 2; k++) { c.globalAlpha = k ? 0.16 : 0.75; c.fillText(String((d + k + 10) % 10), cx, by + k * ds * 0.12); } c.restore(); return; }   // a short vertical smear
    const roll = clamp((f - 0.88) / 0.12); c.fillText(String(d), cx, by - roll * ds); if (roll > 0) c.fillText(String((d + 1) % 10), cx, by + (1 - roll) * ds); });
  c.restore();
  if (race) { c.save(); c.strokeStyle = PB.ink; c.lineWidth = 3; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { const yy = 24 + k * 30, ln = 26 + 10 * Math.sin(t * 40 + k * 2);
      c.beginPath(); c.moveTo(w + 12, yy); c.lineTo(w + 12 + ln, yy); c.stroke(); } c.restore(); }
  if (o.bolts) for (const [bx, by2] of [[10, 10], [w - 10, 10], [10, h - 10], [w - 10, h - 10]]) { c.fillStyle = '#B8B8C0'; c.strokeStyle = PB.ink; c.lineWidth = 2.5; c.beginPath(); c.arc(bx, by2, 8, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(bx - 5, by2 - 5); c.lineTo(bx + 5, by2 + 5); c.stroke(); }
  // the sticky note: slapped on (from 1.25x, a little turn), peeled off from its top-left corner
  if (cfg.sticky && t >= cfg.sticky[0]) { const [s0, s1] = cfg.sticky, sp = since(t, s0, 0.16), pe = E(since(t, s1, 0.35));
    if (pe < 1) { c.save(); c.translate(w * 0.5, h * 0.5); const sc = lerp(1.25, 1, E(sp)) * kick(t - s0 - 0.16); c.rotate(-0.05 - pe * 0.9); c.translate(-pe * 120, -pe * 160); c.scale(sc, sc); c.globalAlpha = sp > 0 ? 1 - pe * pe : 0;
      mshape(c, q => q.rect(-w * 0.5 - 8, -h * 0.5 - 6, w + 16, h + 12), '#FCE77D', { seed: sb + 7, dx: 6, dy: 5, lw: 3 });
      mtext(c, cfg.stickyText || 'LATER', 0, 16, 52, null, { seed: sb + 8 }); c.restore(); } }
  // the final receipt
  if (cfg.final != null && t >= cfg.final && !o.scene) { const rq = pop(since(t, cfg.final, 0.3)), txt = burnShort(burnTotal(cfg)); c.save(); c.translate(18, -40); c.scale(rq, rq);
    mshape(c, q => q.rect(0, -112, 300, 112), '#FFFFFF', { seed: sb + 9, dx: 4, dy: 3, lw: 3 });
    mtext(c, 'THIS VIDEO', 150, -78, 24, null, { seed: sb + 10, ink: LIO.pencil, passes: 1 });
    mtext(c, '≈ ' + txt, 150, -36, 46, PB.coral, { seed: sb + 11 });
    mtext(c, 'OUR MATHS', 150, -10, 17, null, { seed: sb + 12, ink: PB.coral, passes: 1 }); c.restore(); }
  c.restore();
}
// sounds: the click-on (flag), the sticky slap and peel, a reel spin for each race, a pop when it grows, a coin ding for the receipt
function burnMeterEvents(cfg) { const ev = [[cfg.on + 0.18, 'typewriter-click', -10]];
  for (const r of cfg.race || []) ev.push([r[0], 'slot-machine-wheel', -16]);
  if (cfg.sticky) { ev.push([cfg.sticky[0] + 0.12, 'paper-flick', -10]); ev.push([cfg.sticky[1], 'paper-slide', -12]); }
  if (cfg.big != null) ev.push([cfg.big, SND.pop, -14]); if (cfg.final != null) ev.push([cfg.final, 'coin-ding', -10]);
  return ev.sort((a, b) => a[0] - b[0]); }
