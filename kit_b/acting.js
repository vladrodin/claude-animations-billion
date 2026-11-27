// Billion Counter kit B · acting.js (26 Nov 2026, owner notes on vid4 Part 1: "still vibe" + "remove the subtitles").
// Two tool sets that make a shot ALIVE (memory billion-counter-alive-not-stills; Crayon / Paper Billions measured 26 Nov):
//   1. ACTING: people react, gesture and touch each other and props, with hold-then-snap timing; background people keep busy.
//   2. WORD CUES: short words that slap onto the scene as they are said ("$124M", "ALL SLICES?", "QUIT"), ticks / crosses,
//      a Crayon-style checklist. They replace burned-in subtitles (no subtitles in Crayon or PB either).
// Load after core, paper, rig, marks, stage (and places / host_outside when used). A new file: nothing in it changes how an
// existing page draws (the look test does not load it), so frame_hash stays clean by construction.
// Every helper is a pure function of the frame time; pass twos(t) for people (they move on twos like the rest of the cast).

// ---------- timing ----------
// hold, then snap: 0 until t0, then a fast back-ease to 1 over dur (overshoots ~8% and settles). The core of "hold-then-snap".
const snapOut = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
const snap = (t, t0, dur = 0.16) => snapOut(clamp((t - t0) / dur));
// a value that holds a, then snaps to b at t0 (look direction, a head turn, an arm going up)
const snapTo = (a, b, t, t0, dur = 0.16) => lerp(a, b, snap(t, t0, dur));

// ---------- faces and poses added for acting (new keys only: the look test's EXPR / POSE stay as they were) ----------
EXPR.raised = { brows: [[0.34, 0.12], [0.34, -0.12]], eyes: 'wide', mouth: 'flat' };          // eyebrows up: "wait, what?"
EXPR.worried = { brows: [[0.16, -0.32], [0.16, 0.32]], eyes: 'dot', mouth: 'wavy' };            // brows knit up in the middle
EXPR.asleep = { brows: [[-0.06, 0], [-0.06, 0]], eyes: 'closed', mouth: 'osmall' };            // with o.blink = true only the shut-eye lines draw ('closed' has no open-eye shape)
EXPR.proud = { brows: [[0.08, 0.05], [0.08, -0.05]], eyes: 'arcs', mouth: 'grin' };            // a pleased, eyes-closed smile
POSE.facepalm = { l: [-0.03, 0.28, 'fist'], r: [-0.1, -0.2, 'open'] };
POSE.nudge = { l: [-0.03, 0.28, 'fist'], r: [0.15, 0.06, 'fist'] };                             // elbow out to the side
POSE.give = { l: [-0.03, 0.28, 'fist'], r: [0.26, 0.02, 'open'] };                              // a flat hand held out (offering)
POSE.headscratch = { l: [-0.03, 0.28, 'fist'], r: [-0.04, -0.3, 'fist'] };
POSE.whoa1 = { l: [-0.03, 0.28, 'fist'], r: [0.2, -0.12, 'open'] };                         // a one-hand whoa: the near hand stays down when someone stands close
POSE.flick = { l: [-0.03, 0.28, 'fist'], r: [0.15, -0.1, 'open'] };                         // a throw's follow-through: open hand out, stops short of a neighbour (present reaches their face)

// ---------- reactions: [kind, t0, opts] keyed on the word or the event that causes them ----------
// Each returns overrides for a figure's options over its duration D: an anticipation (squash) before the snap, the hold, a settle.
// perform(o, list, t) puts them on top of a figure's base options o (x, y, H, f and act(...)'s expr / pose / pose2 / pb).
const REACT = {
  surprise: { D: 1.2, expr: 'shocked', pose: 'whoa', at: 0.1, fx: (d, H) => ({ sy: d < 0.1 ? 0.95 : 1 + 0.03 * Math.exp(-8 * (d - 0.1)), hop: -0.06 * H * Math.sin(clamp((d - 0.1) / 0.32) * Math.PI) }) },
  raise:    { D: 1.1, expr: 'raised', at: 0.06, fx: (d, H) => ({ hop: -0.012 * H * snap(d, 0.06) * (1 - E((d - 0.8) / 0.3)) }) },
  worry:    { D: 1.6, expr: 'worried', pose: 'cringe', at: 0.12, fx: (d) => ({ sy: 1 - 0.03 * E(d / 0.2), rot: 0.008 * Math.sin(d * 40) * (1 - E((d - 1) / 0.5)) }) },
  laugh:    { D: 1.4, expr: 'laughing', pose: 'chest', at: 0.08, fx: (d, H, f) => ({ hop: -Math.abs(Math.sin(d * 13)) * 0.018 * H, rot: 0.03 * f * Math.sin(d * 13) }) },
  shake:    { D: 1.0, expr: 'deadpan', at: 0.05, fx: (d) => ({ look: 0.7 * Math.sin(d * 16) * (1 - d), rot: 0.012 * Math.sin(d * 16) * (1 - d) }) },   // a head shake: eyes and face swing side to side
  nod:      { D: 0.8, expr: 'grin', at: 0.05, fx: (d, H) => ({ hop: 0.014 * H * Math.abs(Math.sin(d * 9)) }) },
  flinch:   { D: 0.6, expr: 'cringe', at: 0.0, fx: (d, H, f) => ({ rot: -0.07 * f * Math.exp(-6 * d), hop: -0.015 * H * Math.exp(-8 * d) }) },
  nudged:   { D: 0.5, at: 0.0, fx: (d, H, f, o) => ({ rot: 0.06 * (o.dir || 1) * Math.exp(-7 * d) * Math.cos(18 * d) }) },                         // jolted by an elbow
  slump:    { D: 1.5, expr: 'deadpan', at: 0.1, fx: (d, H, f) => ({ sy: 1 - 0.05 * E(d / 0.3), rot: 0.03 * f * E(d / 0.3), hop: 0.01 * H * E(d / 0.3) }) },
  facepalm: { D: 1.4, expr: 'cringe', pose: 'facepalm', at: 0.08, fx: (d) => ({ sy: 1 - 0.02 * E(d / 0.2) }) },
  scratch:  { D: 1.4, expr: 'confused', pose: 'headscratch', at: 0.1, fx: (d) => ({ rot: 0.01 * Math.sin(d * 25) }) },
  cheer:    { D: 1.2, expr: 'excited', pose: 'cheer', at: 0.08, fx: (d, H) => ({ hop: -0.05 * H * Math.abs(Math.sin(clamp(d / 0.9) * Math.PI * 2)) }) },
  angry:    { D: 1.5, expr: 'fedup', pose: 'crossed', at: 0.08, fx: (d, H) => ({ sy: 1 + 0.03 * snap(d, 0.08) * (1 - E((d - 1.1) / 0.3)), rot: 0.01 * Math.sin(d * 34) * (1 - E((d - 0.6) / 0.4)) }) },   // puffs up, steam, arms crossed
  hmph:     { D: 1.3, expr: 'deadpan', pose: 'crossed', at: 0.06, fx: (d, H, f) => ({ look: -0.7, hop: -0.01 * H * snap(d, 0.06), rot: -0.02 * f * snap(d, 0.06) }) },                     // crosses arms, chin up, looks away
  wake:     { D: 1.0, expr: 'shocked', pose: 'whoa', at: 0.0, fx: (d, H) => ({ hop: -0.07 * H * Math.sin(clamp(d / 0.3) * Math.PI), look: d < 0.5 ? 0.7 * Math.sin(d * 20) : 0 }) },   // jolts awake, looks around
};
// o: the figure's options; list: [[kind, t0, opts], ...] (opts: D, expr, pose, dir); t: the figure's time (twos(t))
function perform(o, list, t) { let out = { ...o };
  const cur = (o.pose2 && (o.pb ?? 1) >= 0.5) ? o.pose2 : (o.pose || 'hang');
  for (const [kind, t0, op = {}] of list || []) { const R = REACT[kind]; if (!R) throw new Error('perform: no reaction ' + kind); const D = op.D || R.D, d = t - t0;
    if (d < 0 || d >= D) continue;
    const pose = op.pose || R.pose, expr = op.expr || R.expr, x = R.fx(d, o.H, o.f || 1, op);
    if (pose) { const settle = D - 0.3; out = d < settle ? { ...out, pose: cur, pose2: pose, pb: snap(d, R.at, 0.18) } : { ...out, pose, pose2: cur, pb: E((d - settle) / 0.3) }; }
    if (expr && d >= R.at * 0.5 && d < D - 0.12) out.expr = expr;
    if (x.hop) out.hop = (out.hop || 0) + x.hop; if (x.rot) out.rot = (out.rot || 0) + x.rot; if (x.sy) out.syR = (out.syR || 1) * x.sy; if (x.look != null) out.look = x.look; }
  return out; }
// the foley a reaction makes (the body moving); the wordless voice it makes is VOX below
const REACT_SND = { surprise: ['sweep-small', -16, 0.1], flinch: ['whoosh-air', -20, 0], nudged: ['quick-swoosh-accent', -22, 0], cheer: ['sweep-small', -18, 0.08], facepalm: ['paper-flick', -24, 0.2], wake: ['sweep-small', -16, 0] };
// EMOTION SOUNDS (owner 27 Nov: "sounds that humans do when they go through an emotion"; anyone may make them, real people too,
// but never a word). Per reaction, a male (m) and female (f) sound; opts.vox picks another file or false for none.
const VOX = { surprise: { m: 'gasp-male', f: 'gasp-female-surprised' }, laugh: { m: 'laugh-nasal', f: 'giggle' }, worry: { m: 'vox-sigh', f: 'vox-sigh' },
  slump: { m: 'vox-sigh', f: 'vox-sigh' }, facepalm: { m: 'vox-ugh', f: 'vox-ugh' }, scratch: { m: 'vox-hmm', f: 'vox-hmm' }, flinch: { m: 'ow-male', f: 'ow-female' },
  nod: { m: 'vox-mmhmm', f: 'vox-mmhmm' }, cheer: { m: 'vox-ooh', f: 'vox-ooh' }, angry: { m: 'vox-grumble', f: 'vox-hmph' }, hmph: { m: 'vox-hmph', f: 'vox-hmph' },
  wake: { m: 'gasp-cartoon', f: 'gasp-cartoon' } };
// every emotion sound at the same loudness (default -24 LUFS before the mix: ~10 dB under the narration, ~15 dB over the room tone)
const voxGain = (file, at = -24) => at - (SFX_LUFS[file] ?? -15);
// list: [[kind, t0, opts], ...] (same list as perform); voice 'm' | 'f' (opts.voice wins)
function voxEvents(list, voice = 'm', at) { const ev = [];
  for (const [kind, t0, op = {}] of list) { if (op.vox === false) continue; const file = op.vox || (VOX[kind] || {})[op.voice || voice]; if (!file) continue;
    ev.push([t0 + (REACT[kind] ? REACT[kind].at : 0) + (op.voxAt || 0), file, voxGain(file, at)]); }
  return ev; }
const reactEvents = list => list.filter(r => REACT_SND[r[0]]).map(([k, t0]) => [t0 + REACT_SND[k][2], REACT_SND[k][0], REACT_SND[k][1]]);

// a story person drawn with reactions: castFig plus perform (o.syR squashes on top of the breathing)
function actFig(c, k, o, seed, t, list) { const p = perform(o, list, t); if (p.syR && p.syR !== 1) { const L = life(seed, t, 0), [F, pal] = person(k, p);
    F.T.sy = L.sy * p.syR; F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
    const [rx, ry] = p.shadow || [70, 10]; shadowE(c, p.x, p.y + 4, rx, ry, 0.1); drawFig(c, F, pal, seed); return p; }
  castFig(c, k, p, seed, t); return p; }

// ---------- turning ----------
// turn to look: faces f0, then snaps round to f1 at t0 (a 0.1 s squash sells it); returns { f, syR, look }
function turnAt(t, t0, f0, f1, look1) { if (t < t0) return { f: f0 }; const d = t - t0; return { f: f1, syR: d < 0.1 ? 0.96 : 1, ...(look1 != null ? { look: look1 } : {}) }; }

// ---------- hands and touching (interaction) ----------
// where a figure's hand is on the page for its current pose (pose / pose2 / pb, tapL / tapR, hop, rot, f, sy, build)
function handPos(o, side) { const B = BUILD[o.build || 'slim'], H = o.H, f = o.f || 1, k = side === 'l' ? -1 : 1;
  const P1 = POSE[o.pose || 'hang'][side], P2 = o.pose2 ? POSE[o.pose2][side] : null, b = o.pb ?? 1, tg = P2 ? [lerp(P1[0], P2[0], b), lerp(P1[1], P2[1], b)] : [P1[0], P1[1]];
  const tap = side === 'l' ? (o.tapL || 0) : (o.tapR || 0), r = 0.2 * H, sy = -H + r + (o.hop || 0) + r * 0.82 + 0.04 * H;
  let lx = k * B.sx * H + tg[0] * H, ly = sy + (tg[1] + tap) * H; const L = Math.hypot(lx - k * B.sx * H, ly - sy), M = 0.285 * H;    // the arm can't stretch past its length
  if (L > M) { lx = k * B.sx * H + (lx - k * B.sx * H) * M / L; ly = sy + (ly - sy) * M / L; }
  const X = f * lx, Y = ly * (o.syR || 1), a = o.rot || 0; return [o.x + X * Math.cos(a) - Y * Math.sin(a), o.y + X * Math.sin(a) + Y * Math.cos(a)]; }
const handOf = (k, o, side) => handPos({ ...CASTDEF[k], ...o }, side);
// a pose whose `side` hand lands ON a page point (a grab, a tap, taking a cheque); the other arm keeps `rest` (a POSE key)
function reachPose(name, o, side, pt, shape = 'open', rest = 'hang') { const B = BUILD[o.build || 'slim'], H = o.H, f = o.f || 1, k = side === 'l' ? -1 : 1, a = -(o.rot || 0);
  const dx = pt[0] - o.x, dy = pt[1] - o.y, X = dx * Math.cos(a) - dy * Math.sin(a), Y = (dx * Math.sin(a) + dy * Math.cos(a)) / (o.syR || 1);
  const r = 0.2 * H, sy = -H + r + (o.hop || 0) + r * 0.82 + 0.04 * H; let tx = (X / f - k * B.sx * H) / H, ty = (Y - sy) / H; const L = Math.hypot(tx, ty);
  if (L > 0.285) { tx *= 0.285 / L; ty *= 0.285 / L; }
  POSE[name] = { l: POSE[rest].l, r: POSE[rest].r }; POSE[name][side] = [tx, ty, shape]; return name; }
// a prop handed from one point to another: at p0 until t0, then along a small arc to p1 over dur, then at p1. -> [x, y, rot]
function handOver(t, t0, dur, p0, p1, arc = 50) { const p = E(clamp((t - t0) / dur)), x = lerp(p0[0], p1[0], p), y = lerp(p0[1], p1[1], p) - Math.sin(p * Math.PI) * arc;
  return [x, y, Math.sin(p * Math.PI) * 0.12 * Math.sign(p1[0] - p0[0])]; }
// a prop that slides across a table to a stop (a cheque, a folder): x from x0 to x1 over dur, a little overshoot
const slideTo = (t, t0, dur, x0, x1) => lerp(x0, x1, snapOut(clamp((t - t0) / dur)));

// ---------- background business: people who aren't the focus keep doing something ----------
// busy(kind, t, seed) -> overrides; kinds: type (typing, with pauses to glance up), write (pen hand moving), read (hold + glance),
// glance (looks left / right now and then), sip (lifts a mug to the mouth every few seconds), nodalong (small nods while listening)
function busy(kind, t, seed = 1, H = 420) { const r = rng(seed * 131 + 7), per = 2.6 + r() * 1.6, off = r() * per, ph = (t + off) % per;
  if (kind === 'type') { const up = ph > per - 0.7; return { pose: 'type', pose2: 'type', pb: 1, tapL: up ? 0 : 0.012 * Math.max(0, Math.sin(t * 23)), tapR: up ? 0 : 0.012 * Math.max(0, Math.sin(t * 23 + 1.7)), look: up ? -0.6 : 0.5, expr: 'deadpan' }; }
  if (kind === 'write') return { pose: 'hold', pose2: 'hold', pb: 1, tapR: 0.008 * Math.sin(t * 17) + 0.004 * Math.sin(t * 7), look: 0.6, expr: 'thinking' };
  if (kind === 'read') return { pose: 'hold', pose2: 'hold', pb: 1, look: ph > per - 0.8 ? -0.6 : 0.6, expr: 'deadpan' };
  if (kind === 'sleep') return { expr: 'asleep', blink: true, pose: 'type', pose2: 'type', pb: 1, hop: 0.035 * H + 0.008 * H * Math.sin(t * 2.2), rot: 0.09 + 0.015 * Math.sin(t * 2.2), look: 0.3 };   // slumped at the desk, eyes shut, slow breathing (draw zzz() over the head; snoreEvents)
  if (kind === 'glance') return { look: ph < per / 2 ? 0.6 : -0.6 };
  if (kind === 'sip') { const up = ph > per - 1.0; return { pose: 'hang', pose2: 'whisper', pb: up ? E((ph - (per - 1.0)) / 0.25) * (1 - E((ph - (per - 0.3)) / 0.3)) : 0 }; }
  if (kind === 'nodalong') return { hop: ph < 0.5 ? 0.012 * H * Math.abs(Math.sin(ph * 12)) : 0 };
  throw new Error('busy: no kind ' + kind); }
// the sounds of a busy person between t0 and t1 (typing comes in bursts with the pauses; others are silent)
function busyEvents(kind, t0, t1, seed = 1, o = {}) { if (kind === 'sleep') { const ev = []; for (let k = t0 + 0.3; k < t1 - 1.2; k += 2.2) ev.push([k, 'snore-man', voxGain('snore-man', o.at ?? -30)]); return ev; }
  if (kind !== 'type') return []; const r = rng(seed * 131 + 7), per = 2.6 + r() * 1.6, off = r() * per, ev = [];
  for (let k = Math.floor((t0 + off) / per) * per - off; k < t1; k += per) { const s = Math.max(t0, k); if (k + per - 0.7 > s + 0.3) ev.push([s, SND.typing, o.gain ?? -26]); } return ev; }

// ---------- BACKGROUND GAGS (owner 27 Nov: "have fun with the environment": coworkers messing about, a cat, a mug) ----------
// A gag is a small set-up -> payoff that plays in the BACKGROUND of a light shot: never on a story beat, never in a {serious} shot,
// never at a real person's misfortune. Its pieces: props here, people via perform / busy, sounds via voxEvents / PROP_SND.
// floating Z's over a sleeper's head (x, y = top of the head): three letters rise, sway and shrink away, one every 0.7 s
function zzz(c, t, x, y, o = {}) { for (let i = 0; i < 3; i++) { const u = ((t + i * 0.7) % 2.1) / 2.1, s = (o.size || 40) * (0.6 + 0.6 * u) * (1 - E((u - 0.75) / 0.25));
    if (s <= 1) continue; mtext(c, 'Z', x + 30 * u + Math.sin(u * 9 + i) * 10, y - 140 * u, s, '#FFFFFF', { seed: 750 + i, lw: s * 0.06 }); } }
// a folded paper plane: nose along +x after rot; s = size (1 = 70 px long)
function paperPlane(c, x, y, rot = 0, s = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  mshape(c, q => { q.moveTo(36, 0); q.lineTo(-34, -22); q.lineTo(-20, 0); q.closePath(); }, '#FFFFFF', { seed: 760, dx: 2, dy: 2, lw: 2.4 });
  mshape(c, q => { q.moveTo(36, 0); q.lineTo(-34, 16); q.lineTo(-20, 0); q.closePath(); }, '#EDE6D6', { seed: 761, dx: 2, dy: 2, lw: 2.4 }); c.restore(); }
// a thrown thing: from p0 at t0 along an arc to p1 (hits at t0 + dur), then drops to the floor y over 0.45 s, spinning.
// -> { x, y, rot, flying, hit (time of the hit), down (on the floor) } ; null before t0
function thrown(t, t0, dur, p0, p1, floor, o = {}) { if (t < t0) return null; const d = t - t0, hit = t0 + dur, arc = o.arc ?? 90;
  if (d < dur) { const p = d / dur, x = lerp(p0[0], p1[0], p), y = lerp(p0[1], p1[1], p) - Math.sin(p * Math.PI) * arc, dy = (p1[1] - p0[1]) / dur - Math.cos(p * Math.PI) * Math.PI * arc / dur;
    return { x, y: y + Math.sin(d * 18) * 4, rot: Math.atan2(dy, (p1[0] - p0[0]) / dur), flying: true, hit }; }
  const q = clamp((d - dur) / 0.45), dir = Math.sign(p1[0] - p0[0]) || 1;
  return { x: p1[0] - dir * 40 * q, y: lerp(p1[1], floor, q * q), rot: Math.PI * 0.8 * q * -dir + 0.3, flying: false, hit, down: q >= 1 }; }
// a sitting cat in marker (x, y = feet, facing f), with tail swish; o.pounce 0..1 stretches it forward; o.col
function cat(c, t, x, y, o = {}) { const f = o.f || 1, s = o.s || 1, col = o.col || '#E8A15A', pn = o.pounce || 0; c.save(); c.translate(x, y); c.scale(f * s, s);
  const sw = Math.sin(t * 3) * 0.4; mshape(c, q => { q.moveTo(-40, -10); q.quadraticCurveTo(-90, -30 + sw * 30, -80, -80 + sw * 20); }, null, { seed: 770, lw: 9 });
  mshape(c, q => q.ellipse(10 * pn, -38, 48 + 20 * pn, 36 - 8 * pn, 0, 0, 7), col, { seed: 771, dx: 3, dy: 2 });
  const hx = 40 + 40 * pn, hy = -78 + 30 * pn; mshape(c, q => { q.moveTo(hx - 22, hy - 14); q.lineTo(hx - 16, hy - 44); q.lineTo(hx - 2, hy - 20); q.lineTo(hx + 12, hy - 44); q.lineTo(hx + 22, hy - 12); q.arc(hx, hy, 28, -0.3, Math.PI + 0.3); q.closePath(); }, col, { seed: 772, dx: 2, dy: 2 });
  c.fillStyle = PB.ink; for (const ex of [-8, 10]) { c.beginPath(); c.ellipse(hx + ex, hy - 2, 3.5, o.wide ? 7 : 5, 0, 0, 7); c.fill(); }
  c.restore(); }

// ---------- the "is it alive?" check (owner, 26-27 Nov: something happens about every second) ----------
// Every visible action has a sound, so a long gap in the events list inside a shot is a stretch where nothing happens.
// aliveCheck(events, shots, o) -> rows { shot, from, to, gap } for every gap over o.maxGap (1.8 s) inside a shot; the page lists
// deliberate holds in o.quiet = { shotId: 'why' } (a serious beat, a held look). Wrap it as CHECK_ALIVE() (precheck.py runs it).
function aliveCheck(events, shots, o = {}) { const mx = o.maxGap ?? 1.8, quiet = o.quiet || {}, rows = [], T = events.map(e => e[0]).sort((a, b) => a - b);
  for (const [id, a, b] of shots) { if (quiet[id] || b - a < mx) continue; const ts = [a, ...T.filter(x => x > a && x < b), b];
    for (let i = 1; i < ts.length; i++) if (ts[i] - ts[i - 1] > mx) rows.push({ shot: id, from: +ts[i - 1].toFixed(2), to: +ts[i].toFixed(2), gap: +(ts[i] - ts[i - 1]).toFixed(2) }); }
  return rows; }

// ---------- WORD CUES (in place of subtitles) ----------
// cue(c, t, t0, text, x, y, o): a short word slaps onto the scene on its word. Styles (o.style):
//   'slap' (default) drops from 1.7x in 0.1 s then Finn's kick, a highlighter swipe behind it; 'pop' a back-ease pop;
//   'write' writes on letter by letter (28 a second). o: size (96), col (text fill, coral), swipe (false / colour, marigold),
//   rot (-0.05), until (pops back out over 0.15 s; never a plain fade), seed. Keep cues to 1–3 words, never a sentence.
function cue(c, t, t0, text, x, y, o = {}) { if (t < t0 || (o.until != null && t >= o.until + 0.15)) return 0; const size = o.size || 96, d = t - t0, st = o.style || 'slap', sd = o.seed || 701;
  let s = st === 'slap' ? (d < 0.1 ? lerp(1.7, 1, ease(d / 0.1)) : kick(d - 0.1)) : st === 'pop' ? pop(clamp(d / 0.3)) : 1;
  if (o.until != null && t > o.until) s *= 1 - E((t - o.until) / 0.15); if (s <= 0) return 0; if (labelsHidden()) return s;
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -0.05); c.scale(s, s);
  if (LAYOUT) { c.save(); c.font = `${size}px "Marker Felt"`; const lw = c.measureText(text).width; c.restore(); layoutRec(c, 'cue', text, -lw / 2 - 22, -size * 0.7, lw / 2 + 22, size * 0.56, d > 0.3 && (o.until == null || t < o.until)); }
  const n = st === 'write' ? Math.floor(clamp(d / (text.length / 28)) * text.length + 0.001) : text.length;
  if (o.swipe !== false) { c.save(); c.font = `${size}px "Marker Felt"`; const w = c.measureText(text).width; c.restore(); const sp = st === 'write' ? clamp(d / 0.2) : 1;
    c.save(); c.globalAlpha = 0.85; c.fillStyle = o.swipe || PB.marigold; c.beginPath(); const x0 = -w / 2 - 22, x1 = lerp(x0, w / 2 + 22, sp);
    wobble(c, [[x0 + 4, -size * 0.62], [x1 - 6, -size * 0.7], [x1, size * 0.5], [x0, size * 0.56], [x0 + 4, -size * 0.62]], sd + 3, 2.4); c.fill(); c.restore(); }
  mtext(c, text.slice(0, n), 0, size * 0.33, size, o.col || PB.coral, { seed: sd, lw: size * 0.05 }); c.restore(); return s; }
// a hand-drawn tick (teal) or cross (coral) drawing itself on in 0.16 s; s = size in px
function tick(c, t, t0, x, y, s = 60, o = {}) { const P = densify([[x - 0.5 * s, y - 0.05 * s], [x - 0.12 * s, y + 0.38 * s], [x + 0.55 * s, y - 0.6 * s]], 10);
  return drawOn(c, t, t0, P, { dur: o.dur || 0.16, col: o.col || PB.teal, lw: o.lw || s * 0.17 }); }
function cross(c, t, t0, x, y, s = 60, o = {}) { const col = o.col || PB.coral, lw = o.lw || s * 0.16;
  drawOn(c, t, t0, densify([[x - 0.45 * s, y - 0.45 * s], [x + 0.45 * s, y + 0.45 * s]], 10), { dur: 0.09, col, lw });
  return drawOn(c, t, t0 + 0.09, densify([[x + 0.45 * s, y - 0.45 * s], [x - 0.45 * s, y + 0.45 * s]], 10), { dur: 0.09, col, lw }); }
// a Crayon-style checklist: rows tick in one by one. items = [{ t, text, mark: 'tick'|'cross'|'q'|null, mt (mark time, default t + 0.45) }]
// o: size (64), gap (1.4 x size), box (true: a square before each row), until
function checklist(c, t, x, y, items, o = {}) { const size = o.size || 64, gap = (o.gap || 1.4) * size; if (o.until != null && t >= o.until) return;
  items.forEach((it, i) => { if (t < it.t) return; const yy = y + i * gap, bs = size * 0.78, bx = x + bs / 2, mt = it.mt ?? it.t + 0.45;
    if (o.box !== false) popIn(c, t, it.t, bx, yy - size * 0.3, cc => mshape(cc, q => q.rect(-bs / 2, -bs / 2, bs, bs), '#FFFFFF', { seed: 720 + i, dx: 3, dy: 2, lw: 3 }));
    writeOn(c, t, it.t + 0.1, it.text, x + bs + size * 0.35, yy, size, null, { rate: 34, align: 'left', seed: 730 + i });
    if (it.mark === 'tick') tick(c, t, mt, bx, yy - size * 0.32, bs * 1.1);
    if (it.mark === 'cross') cross(c, t, mt, bx, yy - size * 0.3, bs * 0.9);
    if (it.mark === 'q') popIn(c, t, mt, bx, yy - size * 0.3, cc => mtext(cc, '?', 0, size * 0.3, size, PB.coral, { seed: 740 + i })); }); }
// the sounds for a page's cues: CUES = [{ t, kind: 'slap'|'pop'|'write'|'tick'|'cross'|'list' (items) }]
function cueEvents(list) { const ev = [];
  for (const q of list) { const k = q.kind || q.style || 'slap';
    if (k === 'slap') ev.push([q.t, 'pop-hard', -14], [q.t + 0.02, 'paper-flick', -20]);
    else if (k === 'pop') ev.push([q.t, SND.pop, -12]);
    else if (k === 'write') ev.push([q.t, SND.write, -16]);
    else if (k === 'tick' || k === 'cross') ev.push([q.t, SND.write, -18]);
    else if (k === 'list') for (const it of q.items) { ev.push([it.t, SND.badge, -16]); if (it.mark) ev.push([it.mt ?? it.t + 0.45, it.mark === 'q' ? SND.pop : SND.write, -16]); } }
  return ev; }

// ---------- prop sounds (every visible action gets one; owner note 7, 26 Nov) ----------
const PROP_SND = { cheque: 'paper-slide', paper: 'paper-flick', papers: 'papers-moving', pen: 'pen-writing', sign: 'pen-signing', coin: 'coins-clink',
  coins: 'coins-handling', coinbag: 'money-bag-drop', box: 'wood-plank-pile', boxdown: 'body-fall-sand', step: SND.step, door: 'door-hard-shut', key: 'key-single',
  bell: 'service-bell', tap: 'metal-tap-pin', grab: 'quick-swoosh-accent', drop: 'drum-impact-subtle', ding: 'correct-ding', whoosh: 'whoosh-air',
  throw: 'quick-swoosh-accent', bonk: 'paper-flick', meow: 'cat-meow-cartoon', hiss: 'cat-meow-angry', yelp: 'cat-meow-pain', throat: 'throat-clear', yawn: 'yawn-male' };
