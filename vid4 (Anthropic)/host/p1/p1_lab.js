// Part 1 block: LAB (turn:lab_desk .. trust_card): the night lab, 2020. Edit ONLY this file for these views.
// Rework 27 Nov (REWORK_BRIEF.md, owner notes 1/4/5/6/7): every view acts, cause -> effect, each action heard:
//   lab_desk..cash_rain (light): Dario types, pushes his glasses, turns to us, GPT-3 writes by itself, he draws the rule; BACKGROUND GAG:
//     a night-owl researcher asleep at the back desk (Z's, soft snores); the marker squeak of the climbing line wakes him, he gives the
//     board a groggy eyes-shut thumbs-up and slumps back to sleep (lab_desk sets it up, line_up pays it off; sounds 8 dB under the story).
//   worried..scale_tip (serious, no gag, no vox on Dario): the scale card pops onto the window behind him; the money bag drops IN the 0.3 s
//     pause before a1_dario_5 (owner), he flinches and turns to it; MARKET PRESSURE on its word; the SAFETY shield flies off on "safety"
//     and is shoved off the card on "pushed aside" while he crosses his arms.
//   boxes -> walk_out (owner note 4): ONE continuous wide, the exact same framing across the cut (the camera move continues), the walk
//     simply goes on. The seven drop a last thing into their boxes, Daniela puts a hand on Dario's shoulder, sighs, a look back, grip, go.
//   door: Dario takes a last look, turns, nudges the door open with his box and goes out through it; it swings shut and the lab lights
//     click off. trust_card: the quote writes fast on "trust" and the finished card holds 1.5 s (owner note 5; watch fix 30 Nov).
// Watch fixes 30 Nov: dario_med is a close-up and name_tag a wider full shot (the cut was a same-size slide); cash_rain 1.55 / worried 2.4 /
//   scale_tip 1.58 so each cut is a clear size change; the scale card sits ON the window at 0.85 size so worried shows it whole; tags moved
//   off Dario's curls and inside the frame; the bills' tail falls out at the start of worried; the bar is CHIPS (the voice says "chips").
// The whole block sits in one function scope (27 Nov): five block files share the page's globals, so nothing here may leak a name. `act` is bound at load
// time because node chk.js declares its own top-level `act` (the views' ppl() call act through sevenAt).
((act) => {
const D_DESK = [1400, 880, 440], D_BOARD = [1190, 910, 450], D_DOOR = [1730, 905, 420];
const tVP = T('a1_dario', 'vice president'), tGPT = T('a1_dario', 'GPT-3'), tRes = T('a1_dario', 'one of the researchers'), tMore = T('a1_dario', 'more data'), tBetter = T('a1_dario', 'keep getting better');
const tAdd = T('a1_dario', 'just add money'), tWorry = T('a1_dario', 'exactly what worries him'), tMarket = T('a1_dario', 'market pressure'), tAside = T('a1_dario', 'pushed aside'), tMS = T('a1_dario', 'Microsoft put a billion');
const wordAt = (w, after) => { const x = WORDS.find(a => a[0] === w && a[1] >= after); if (!x) throw new Error('no word ' + w); return x[1]; };
const tChips = wordAt('chips,', tMore), tSafe = wordAt('safety', tMarket), t2019 = wordAt('2019.', tMS), tOpenAI = wordAt('OpenAI', tMS), tQuit = WORDS.find(a => a[0] === 'quit.' && a[1] > 62)[2], tWalkGap = WORDS.find(a => a[0] === 'walkout.' && a[1] > 62)[2];   // ends of "quit." / "walkout.": the sighs go in the gaps after them
const tHimEnd = WORDS.find(a => a[0] === 'him.' && a[1] > tWorry)[2];            // 54.89: the narration pause runs from here to VO.a1_dario_5 (55.68)
const GB = -8;                                                                    // the background gag sits ~8 dB under the story's sounds

// ---------- the board: DATA and CHIPS bars (DATA shoots up on "more data", CHIPS on "more chips"), then a line that climbs off the board ----------
function boardMarks(c, t) {
  if (t < tRes) return; const g0 = 0.25 + 0.2 * E(since(t, tRes + 0.3, 2.4));
  for (const [x, lab, col, s, tj] of [[690, 'DATA', PB.teal, 1401, tMore], [810, 'CHIPS', PB.coral, 1405, tChips - 0.15]]) { const hh = 250 * (g0 + 0.55 * E(since(t, tj, 0.5)));
    mshape(c, q => q.rect(x, 520 - hh, 80, hh), col, { seed: s, dx: 3, dy: 2 }); writeOn(c, t, tRes + (x > 700 ? 0.5 : 0.2), lab, x + 40, 532 + 0, 26, null, { rate: 30, seed: s + 1 }); }
  mshape(c, q => { q.moveTo(670, 520); q.lineTo(930, 520); }, null, { seed: 1410, lw: 4 });
  if (t >= tBetter) { const P = [[940, 500], [990, 470], [1030, 420], [1070, 380], [1100, 320], [1130, 250], [1150, 200], [1168, 150], [1180, 110]]; strokePart(c, densify(P, 6), E(since(t, tBetter, 0.9)), '#2F9E5B', 9); } }

// ---------- the scale card on the window (behind Dario: drawn in the far layer) ----------
const tCard = WORDS.find(a => a[0] === 'him.' && a[1] > tWorry)[1] - 0.02, tLand = tHimEnd + 0.33, tFall = tLand - 0.22;   // card pops on "him", the bag lands IN the pause
const SC = { x: 1430, y: 440, k: 0.78, cx: 1430, cy: 335 };                      // the scale's post foot and its scale on the card; the card's centre
// watch fix 30 Nov: the card is drawn at 0.85 size centred on the window (1300-1560 x 230-450): it sits ON the window and the close
// `worried` view shows it whole above Dario's head (at full size its top was cut off). CT maps the card's own coordinates to the page.
const CT = { x: 1440, y: 350, s: 0.85 }, cardPt = ([x, y]) => [CT.x + CT.s * (x - SC.cx), CT.y + CT.s * (y - SC.cy)];
const scaleTilt = t => { const d = t - tLand; return d <= 0 ? 0 : -0.42 * E(d / 0.2) + 0.06 * Math.exp(-7 * d) * Math.sin(d * 24); };
const panPage = (t, side) => { const a = scaleTilt(t), bw = 110, s = side === 'l' ? -1 : 1, px = SC.x + s * Math.cos(a) * bw, py = SC.y - 150 + s * Math.sin(a) * bw + 60;
  return cardPt([SC.x + (px - SC.x) * SC.k, SC.y + (py - SC.y) * SC.k]); };       // a pan's centre on the page (after the card has popped)
function shield(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  mshape(c, q => { q.moveTo(0, -24); q.quadraticCurveTo(16, -18, 22, -20); q.quadraticCurveTo(22, 10, 0, 24); q.quadraticCurveTo(-22, 10, -22, -20); q.quadraticCurveTo(-16, -18, 0, -24); q.closePath(); }, PB.teal, { seed: 1417, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => { q.moveTo(-9, 0); q.lineTo(-2, 8); q.lineTo(10, -8); }, null, { seed: 1418, lw: 3.4, ink: '#FFFFFF' }); c.restore(); }
function scaleCard(c, t) { if (t < tCard) return; const q = pop(since(t, tCard, 0.3)), bagY = t >= tLand ? 0 : -180 * (1 - Math.pow(clamp((t - tFall) / (tLand - tFall)), 2));   // falls with gravity
  c.save(); c.translate(CT.x, CT.y); c.scale(q * CT.s, q * CT.s); c.translate(-SC.cx, -SC.cy); mshape(c, p => p.rect(1290, 215, 285, 245), '#FFFFFF', { seed: 1416 });
  for (const [tx, a] of [[1300, -0.6], [1565, 0.6]]) { c.save(); c.globalAlpha = 0.7; c.fillStyle = PB.marigold; c.translate(tx, 218); c.rotate(a); c.fillRect(-30, -11, 60, 22); c.restore(); }
  c.translate(SC.x, SC.y); c.scale(SC.k, SC.k); c.translate(-SC.x, -SC.y);
  scale(c, SC.x, SC.y, scaleTilt(t), (cc, x, y) => { if (t >= tFall) coinBag(cc, x, y + 6 + bagY, 1); },
    (cc, x, y) => { if (t < tSafe) shield(cc, x, y - 18, 1); });
  c.restore(); }
// in front: the shield flies off its pan on "safety" (the word pops beside it), then is shoved off the card on "pushed aside" and falls away
// (watch fix 30 Nov: it hovers 110 px right of its pan, clear of the card's tape, so SAFETY sits on the bare wall above the door)
function safetyFly(c, t) { if (t < tSafe) return; const [x0, y0] = panPage(tSafe, 'r'), u = E(since(t, tSafe, 0.3)), d = Math.max(0, t - tAside);
  const x = x0 + 110 * u + 330 * E(d / 0.45), y = y0 - 18 * SC.k * CT.s - 100 * u + 900 * d * d, rot = -0.25 * u + 2.2 * d;
  if (y > 1300) return; c.save(); c.translate(x, y); c.rotate(rot); shield(c, 0, 0, 0.95 * CT.s); c.restore();
  swipeLabel(c, t, tSafe + 0.04, x + 30, y + 10, 'SAFETY', { size: 34, col: PB.coral, alpha: 0.7, rot: -0.06 + 0.4 * Math.min(d, 1), seed: 1415 }); }

// ---------- the lab, with the night-owl's desk at the back left (all lab wides, so the room stays the same) ----------
Object.assign(CAST, { nightowl: { skin: '#D9A27E', hair: '#5A3A2A', top: '#9DB4C0', legs: '#4A4A57' } });
Object.assign(CASTDEF, { nightowl: { outfit: 'hoodie', hair: 'short' } });
const OWL = { x: 245, y: 880, H: 410, f: 1 }, OWL_SEED = 431, TW = tBetter + 0.85;   // TW: the line's marker squeak has just finished: he wakes
function owlDesk(c) { PROPS.desk(c, 270, 925, { w: 300, h: 200, col: PT.woodLt, seed: 1960 }); PROPS.laptopBack(c, 300, 725, { seed: 1961, glow: true }); PROPS.mug(c, 175, 721, { seed: 1962, col: PB.lavender }); }
// the sleeper (a background person: drawn only with the extras, so the cover / contact checks treat him as one). wake: true in line_up
function owl(c, t, wake) { if (!R_().extras) return; const tc = twos(t), sl = busy('sleep', tc, 7, OWL.H), d = tc - TW; let o;
  if (!wake || d < 0) o = { ...OWL, ...sl };
  else if (d < 1.1) { const k = act([[0, 'shocked', 'whoa'], [0.5, 'proud', 'thumbs']], d); o = { ...OWL, ...k, hop: -0.06 * OWL.H * Math.sin(clamp(d / 0.3) * Math.PI), look: d < 0.5 ? 0.7 * Math.sin(d * 20) : 0.6, blink: d >= 0.5 }; }
  else { const b = E((d - 1.1) / 0.3); o = { ...OWL, ...sl, pose: 'thumbs', pose2: 'type', pb: b, hop: sl.hop * b, rot: sl.rot * b }; }
  castFig(c, 'nightowl', o, OWL_SEED, tc);
  if (!wake || d < 0 || d > 1.35) zzz(c, t, OWL.x - 5, OWL.y - OWL.H + 70, { size: 30 }); }
const owlEvents = add => { const sn = f => voxGain('snore-man', -32);
  add(V0('lab_desk') + 0.3, 'snore-man', sn()); add(V0('line_up') + 0.15, 'snore-man', sn());
  add(TW, 'gasp-cartoon', voxGain('gasp-cartoon', -32)); add(TW + 0.02, 'sweep-small', -16 + GB); add(TW + 0.55, 'quick-swoosh-accent', -22 + GB); add(TW + 1.15, 'paper-flick', -20 + GB); };

const LIGHTS_OFF = V1('door') - 0.26;                                             // the last one out switches the lab lights off
function lightsOff(c, t) { const p = clamp((t - LIGHTS_OFF) / 0.06); if (p <= 0) return; const { x0, x1, top, hz, fl } = ROOM;   // the room only (wall + floor), never the page around it
  c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, hz - top + 1); c.moveTo(x0, hz); c.lineTo(x1, hz); c.lineTo(x1 + 60, fl); c.lineTo(x0 - 60, fl); c.closePath(); c.clip();
  c.globalAlpha = 0.4 * p; c.fillStyle = '#141A33'; c.fillRect(0, 0, W, H); c.restore(); }
function labView(c, t, o, cast) { drawPlace(c, 'lab', t, placeO({ ...LABO, ...o }, { formula: ' ' }), { far: cc => { if (cast.owl) cast.owl(cc); owlDesk(cc); if (cast.far) cast.far(cc); }, near: cc => cast.near && cast.near(cc) }); }

// ---------- Dario (story person: castOn) ----------
const typing = (k, t) => (k.pose2 === 'type' && k.pb >= 1) ? { tapL: 0.012 * Math.max(0, Math.sin(t * 23)), tapR: 0.012 * Math.max(0, Math.sin(t * 23 + 1.7)) } : {};
// at his desk (far layer): keys = act keys (page times), list = reactions, turn(tc) -> { f, syR }
function darioDeskFig(c, t, keys, list = [], turn) { if (!castOn('dario')) return null; const tc = twos(t), k = act(keys, tc);
  return actFig(c, 'dario', { x: D_DESK[0], y: D_DESK[1], H: D_DESK[2], f: 1, look: 0.5, ...k, ...typing(k, tc), ...(turn ? turn(tc) : {}) }, SEED.dario, tc, list); }
const DESK_BASE = { x: D_DESK[0], y: D_DESK[1], H: D_DESK[2], f: 1 };
reachPose('dGlass', DESK_BASE, 'r', [D_DESK[0] + 0.05 * D_DESK[2], D_DESK[1] - 0.79 * D_DESK[2]], 'point', 'type');   // a finger pushes his glasses up
// at the board (near layer), pen in hand; dx steps him back from the board
function darioBoardFig(c, t, keys, list = [], o = {}) { if (!castOn('dario')) return null; const tc = twos(t), k = act(keys, tc);
  return actFig(c, 'dario', { x: D_BOARD[0] + (o.dx ? o.dx(tc) : 0), y: D_BOARD[1], H: D_BOARD[2], f: -1, look: 0.5, prop: penProp, ...k, ...(o.turn ? o.turn(tc) : {}) }, SEED.dario, tc, list); }
reachPose('dTap', { x: D_BOARD[0], y: D_BOARD[1], H: D_BOARD[2], f: -1 }, 'r', [1092, 528], 'fist');   // the pen tapped on the board's lower edge, by the bars
const STEPBACK = tc => 30 * E((tc - V0('worried')) / 0.5);

// ---------- the seven pack and walk out (boxes -> walk_out: one continuous wide) ----------
const SEV_X = SEVEN.map((k, i) => 190 + i * 250), tWalk = V0('walk_out') - 0.3, tB = V0('boxes');
const ITEM = { dario: 'papers', daniela: 'plant', c1: 'mug', c2: 'books', c3: 'plant', c4: 'mug', c5: 'papers' };
const DROP = SEVEN.map((k, i) => tB + [0.1, 0.25, 0.45, 0.6, 0.8, 1.0, 1.15][i]), GRIP = SEVEN.map((k, i) => tB + 2.4 + i * 0.05);
POSE.boxI = { l: [0.08, 0.27, 'fist'], r: [0.2, 0.16, 'fist'] };                   // the box held low on the far hand (hip height, clear of the face), the last thing in the near hand
POSE.boxR = { l: [0.08, 0.27, 'fist'], r: [0.1, 0.26, 'fist'] };                   // the near hand back on the box's front edge
POSE.carryL = { l: [-0.04, 0.27, 'fist'], r: [0.04, 0.27, 'fist'] };               // both hands on the box's sides at the hips (the kit's 'carry' holds it at the chest, over the mouth)
const D_TOUCH = [tB + 1.15, tB + 1.95];                                             // Daniela's hand on Dario's shoulder (lands ~0.3 s after the first)
const danX = tc => tc < tB + 0.85 ? 440 : tc < D_TOUCH[1] + 0.15 ? lerp(440, 400, E((tc - tB - 0.85) / 0.3)) : lerp(400, 440, E((tc - D_TOUCH[1] - 0.15) / 0.3));
const REACT7 = { dario: [['nod', D_TOUCH[0] + 0.45, { vox: false, expr: 'sympathetic' }]], c1: [['worry', tB + 1.85, { pose: 'boxR', vox: false }]], c3: [['slump', tWalkGap - 0.08]],
  c4: [], c5: [['shake', tB + 1.75]], c2: [], daniela: [] };
const tHitch = V0('walk_out') + 0.46;                                              // c2 hitches her box up mid-walk
const WALK_R = { c2: [], c1: [['slump', tQuit + 0.01, { D: 1.2 }]], c3: REACT7.c3 };   // in the walk: c3's sigh carries on over the cut into the walk, c1 sighs after "quit."
function sevenAt(t, k, i) { const H0 = SEV_H[k], tc = twos(t);
  if (tc >= tWalk) { const d = tc - tWalk, x = SEV_X[i] + 330 * d, ph = x / (H0 * 0.42) * Math.PI, hitch = k === 'c2' ? -0.03 * H0 * Math.sin(Math.PI * clamp((tc - tHitch) / 0.25)) : 0;
    return { o: { x, y: 915, H: H0, f: 1, expr: k === 'dario' ? 'sympathetic' : 'deadpan', pose: 'carryL', hop: -Math.abs(Math.sin(ph)) * 0.022 * H0 + hitch, walk: ph, rot: 0.035 * Math.sin(ph), look: k === 'daniela' && tc > tHitch + 0.2 && tc < tHitch + 0.85 ? -0.7 : 0.5 }, list: WALK_R[k] || [], item: 'box', walking: true }; }
  const x = k === 'daniela' ? danX(tc) : SEV_X[i], base = { x, y: 915, H: H0, f: 1 };
  let f = 1, turn = {};
  if (k === 'daniela') turn = tc < D_TOUCH[0] - 0.3 ? { f: 1 } : tc < D_TOUCH[1] + 0.15 ? turnAt(tc, D_TOUCH[0] - 0.3, 1, -1) : turnAt(tc, D_TOUCH[1] + 0.15, -1, 1);
  if (k === 'c4') turn = tc < tB + 2.5 ? turnAt(tc, tB + 1.95, 1, -1, -0.4) : turnAt(tc, tB + 2.5, -1, 1);
  f = turn.f ?? 1;
  reachPose('drop_' + k, { ...base, f }, 'r', [x + f * 0.05 * H0, 915 - 0.56 * H0], 'open', 'boxI');
  const keys = [[0, k === 'dario' ? 'sympathetic' : 'deadpan', 'boxI'], [DROP[i], k === 'dario' ? 'sympathetic' : 'deadpan', 'drop_' + k], [DROP[i] + 0.45, k === 'dario' ? 'sympathetic' : 'deadpan', 'boxR']];
  if (k === 'daniela') { reachPose('touchD', { ...base, f: -1 }, 'r', [SEV_X[0] + 0.15 * SEV_H.dario, 915 - 0.55 * SEV_H.dario], 'open', 'boxR'); keys.push([D_TOUCH[0], 'sympathetic', 'touchD'], [D_TOUCH[1], 'sympathetic', 'boxR']); }
  keys.push([GRIP[i], keys[keys.length - 1][1], 'carryL']);
  const k2 = act(keys, tc), o = { ...base, look: k === 'dario' && tc > D_TOUCH[0] ? 0.7 : 0.5, ...k2, ...turn };
  const st = tc < DROP[i] + 0.3 ? 'hand' : tc < DROP[i] + 0.45 ? 'fall' : 'box';
  return { o, list: REACT7[k] || [], item: st, fall: clamp((tc - DROP[i] - 0.3) / 0.15), walking: false }; }
// the open cardboard box: flaps, the thing inside (peeking out), the front. cx, by = bottom centre
function packItem(c, kind, x, y, s = 1, seed = 1500) { c.save(); c.translate(x, y); c.scale(s, s);
  if (kind === 'papers') { mshape(c, q => q.rect(-26, -66, 52, 66), '#FFFFFF', { seed, dx: 2, dy: 1, lw: 2.2 }); for (let k = 0; k < 3; k++) mshape(c, q => { q.moveTo(-16, -52 + k * 12); q.lineTo(14, -52 + k * 12); }, null, { seed: seed + 1 + k, lw: 1.8 }); }
  else if (kind === 'plant') { for (const [a, l] of [[-0.5, 52], [0.1, 66], [0.6, 50]]) { c.save(); c.translate(0, -30); c.rotate(a); mshape(c, q => q.ellipse(0, -l / 2, 11, l / 2, 0, 0, 7), '#6CBF84', { seed: seed + 5 + l, dx: 1, dy: 1, lw: 2.2 }); c.restore(); }
    mshape(c, q => { q.moveTo(-20, -34); q.lineTo(20, -34); q.lineTo(15, 0); q.lineTo(-15, 0); q.closePath(); }, '#D9774B', { seed: seed + 9, dx: 1, dy: 1, lw: 2.2 }); }
  else if (kind === 'mug') PROPS.mug(c, 0, 0, { seed, col: PB.lavender });
  else if (kind === 'books') { mshape(c, q => q.rect(-24, -62, 20, 62), PB.teal, { seed, dx: 1, dy: 1, lw: 2.2 }); mshape(c, q => q.rect(-2, -56, 22, 56), PB.coral, { seed: seed + 1, dx: 1, dy: 1, lw: 2.2 }); }
  c.restore(); }
function openBox(c, cx, by, HH, seed, inside) { const w = HH * 0.3, h = HH * 0.2, x0 = cx - w / 2, x1 = cx + w / 2, y0 = by - h;
  mshape(c, q => { q.moveTo(x0, y0); q.lineTo(x0 - w * 0.16, y0 - h * 0.32); q.lineTo(x0 + w * 0.3, y0 - h * 0.26); q.lineTo(x0 + w * 0.36, y0); q.closePath(); }, '#C9A774', { seed: seed + 1, dx: 1, dy: 1, lw: 2.2 });
  mshape(c, q => { q.moveTo(x1, y0); q.lineTo(x1 + w * 0.16, y0 - h * 0.32); q.lineTo(x1 - w * 0.3, y0 - h * 0.26); q.lineTo(x1 - w * 0.36, y0); q.closePath(); }, '#C9A774', { seed: seed + 2, dx: 1, dy: 1, lw: 2.2 });
  if (inside) inside(c, by - 0.1 * HH); mshape(c, q => q.rect(x0, y0, w, h), PT.box, { seed, dx: 2, dy: 1, lw: 2.4 });
  mshape(c, q => { q.moveTo(cx - w * 0.1, y0 + 4); q.lineTo(cx + w * 0.1, y0 + 4); }, null, { seed: seed + 3, lw: 2, ink: '#A88A5A' }); }
// where the box sits: on the far forearm (boxI / boxR) or between both hands (carry), blended with the pose
function boxAt(k, p) { const H0 = p.H, f = p.f || 1, l = handOf(k, p, 'l'), r = handOf(k, p, 'r'), one = [l[0] + f * 0.04 * H0, l[1] + 0.035 * H0], two = [(l[0] + r[0]) / 2, Math.max(l[1], r[1]) + 0.045 * H0];
  const w = p.pose2 === 'carryL' ? (p.pb ?? 1) : p.pose === 'carryL' ? (p.pose2 ? 1 - (p.pb ?? 1) : 1) : 0; return [lerp(one[0], two[0], w), lerp(one[1], two[1], w)]; }
function sevenDraw(c, t) { panelClip(c, () => SEVEN.forEach((k, i) => { if (!castOn(k)) return; const s = sevenAt(t, k, i), tc = twos(t), H0 = SEV_H[k];
  const p = actFig(c, k, { look: 0.5, ...s.o }, SEED[k], tc, s.list), [bx, by] = boxAt(k, p), is = H0 / 440 * 0.65, sd = 1520 + i * 20;
  const inside = (cc, yb) => { if (s.item === 'box' || s.item === 'fall') { const hy = handOf(k, p, 'r')[1] + 0.06 * H0; packItem(cc, ITEM[k], bx, s.item === 'fall' ? lerp(hy, yb, s.fall * s.fall) : yb, is, sd + 10); } };
  openBox(c, bx, by, H0, sd, inside);
  if (s.item === 'hand') { const [hx, hy] = handOf(k, p, 'r'); packItem(c, ITEM[k], hx, hy + 0.06 * H0, is, sd + 10); } })); }
const sevenPpl = t => SEVEN.map((k, i) => { const s = sevenAt(t, k, i); return [s.o.x, 915, s.o.H, k, s.walking]; });

// ---------- other props of this block ----------
// o.fall / o.g: the shower's tail (worried, watch fix 30 Nov): from o.fall each bill speeds up (o.g px/s²) and drops out of the box, so the
// bills carry on across the cut and clear before the card pops; o.minX skips the few bills left of it (they would cross the A WORRY tag)
function bills(c, t, t0, box, n, seed, o = {}) { const [x0, y0, x1, y1] = box, r = rng(seed); if (t < t0) return; c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
  const g = o.fall != null ? 0.5 * (o.g || 1000) * Math.max(0, t - o.fall) ** 2 : 0;
  for (let i = 0; i < n; i++) { const st = t0 + r() * 1.2, sx = x0 + r() * (x1 - x0), sp = 160 + r() * 120, d = t - st; if (d < 0) { r(); continue; } const y = y0 - 40 + d * sp + g, x = sx + Math.sin(d * 3 + i) * 30, a = Math.sin(d * 4 + i) * 0.6;
    if (y > y1 + 40 || (o.minX != null && sx < o.minX)) continue; c.save(); c.translate(x, y); c.rotate(a); mshape(c, q => q.rect(-30, -15, 60, 30), '#BFE3C0', { seed: seed + i, dx: 1, dy: 1, lw: 2.2 }); mtext(c, '$', 0, 9, 22, null, { seed: seed + i + 50 }); c.restore(); }
  c.restore(); }
// one bill that flutters down right past Dario's glasses (he flinches): -> [x, y, rot] or null
const tBill = tAdd + 0.25;
function billPast(t) { const d = t - (tBill - 0.7); if (d < 0 || d > 1.6) return null; return [1150 + Math.sin(d * 5) * 40, 300 + d * 210, Math.sin(d * 6) * 0.5]; }
function magazine(c, x, y, w, h, rot, o = {}) { c.save(); c.translate(x, y); c.rotate(rot); const op = o.open || 0, L = -w / 2;
  // the inside page under the cover (lines of text), then the cover swinging open about its left spine (back of the cover once past 90°)
  if (op > 0) { mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#FFFFFF', { seed: 1175 }); for (let i = 0; i < 9; i++) mshape(c, q => { q.moveTo(-w * 0.4, -h * 0.38 + i * h * 0.085); q.lineTo(w * (0.4 - (i % 3) * 0.08), -h * 0.38 + i * h * 0.085); }, null, { seed: 1176 + i, lw: 3, ink: '#C9C2B2' }); }
  const sx = Math.cos(op * Math.PI); c.save(); c.translate(L, 0); c.scale(sx, 1); c.translate(-L, 0);
  if (sx >= 0) { mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#FFFFFF', { seed: 1170 }); mshape(c, q => q.rect(-w / 2, -h / 2, w, h * 0.18), PB.coral, { seed: 1171, dx: 2, dy: 1 });
    mshape(c, q => { q.moveTo(-w * 0.38, -h * 0.41); q.lineTo(w * 0.3, -h * 0.41); }, null, { seed: 1172, lw: 6, ink: '#FFFFFF' });
    mshape(c, q => q.rect(-w * 0.38, -h * 0.22, w * 0.76, h * 0.42), PB.sky || '#D9EEF3', { seed: 1173, dx: 2, dy: 1 });
    for (let i = 0; i < 3; i++) mshape(c, q => { q.moveTo(-w * 0.38, h * 0.3 + i * h * 0.06); q.lineTo(w * (0.38 - i * 0.1), h * 0.3 + i * h * 0.06); }, null, { seed: 1174 + i, lw: 3 }); }
  else mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#F4EFE4', { seed: 1179 });
  c.restore(); c.restore(); }
// the TIME quote card (owner note 5: readable while on screen). The quote types at 52 a second, the byline LEFT to right from a fixed start
// (right-aligned text that grows jumps left every letter and smears in the motion blur: the old byline was unreadable), "trust" underlined.
// o: qAt / qRate (letters a second, 52), byAt / byRate (50), ulAt / ulDur (0.3 s), popDur (0.3 s)
function quoteCard(c, t, t0, x, y, w, h, quote, by, o = {}) { const q = pop(since(t, t0, o.popDur || 0.3)); if (q <= 0) return; c.save(); c.translate(x + w / 2, y + h / 2); c.scale(q, q); c.rotate(-0.015); c.translate(-w / 2, -h / 2);
  mshape(c, p => p.rect(0, 0, w, h), '#FFFFFF', { seed: 1180 }); for (const [tx, a] of [[30, -0.5], [w - 30, 0.5]]) { c.save(); c.globalAlpha = 0.7; c.fillStyle = PB.marigold; c.translate(tx, 0); c.rotate(a); c.fillRect(-40, -14, 80, 28); c.restore(); }
  const n = Math.floor(clamp((t - o.qAt) * (o.qRate || 52), 0, quote.length)); if (n > 0) mtext(c, quote.slice(0, n), 40, 92, 46, null, { seed: 1181, align: 'left' });
  c.save(); c.font = '34px "Marker Felt"'; const bw = c.measureText(by).width; c.font = '46px "Marker Felt"'; const u0 = 40 + c.measureText(quote.slice(0, quote.indexOf('trust'))).width, u1 = u0 + c.measureText('trust').width; c.restore();
  const nb = Math.floor(clamp((t - o.byAt) * (o.byRate || 50), 0, by.length)); if (nb > 0) mtext(c, by.slice(0, nb), w - 40 - bw, h - 36, 34, PB.teal, { seed: 1189, align: 'left' });
  if (t >= o.ulAt) strokePart(c, densify([[u0 - 4, 108], [u1 + 6, 104]], 8), E(since(t, o.ulAt, o.ulDur || 0.3)), PB.coral, 6);
  c.restore(); }
const marginNote = (c, t, t0, x, y, s, o = {}) => writeOn(c, t, t0, s, x, y, o.size || 44, o.fill ?? PB.coral, { rate: 34, seed: o.seed || 1200, align: 'left' });
// GPT-3 streaming words on the desk monitor, faster and faster
function gptStream(c, t) { const t0 = tGPT - 0.2; if (t < t0) return; const x = 1152 + 8, y = 575 + 8, n = Math.floor(6 * (t - t0) + 4 * (t - t0) ** 2), words = 'the cat sat on a mat and then wrote a poem about the sea while the lab slept'.split(' ');
  c.save(); c.beginPath(); c.rect(x, y, 160, 96); c.clip(); c.fillStyle = '#F4FBF8'; c.fillRect(x, y, 160, 96); c.fillStyle = PB.ink; c.font = '13px "Marker Felt"';
  // lay the words out first, then scroll the whole block up once so the newest line stays in the box (no overprint)
  const placed = []; let lx = x + 4, ly = y + 15; for (let i = 0; i < n; i++) { const w = words[i % words.length] + ' ', ww = c.measureText(w).width; if (lx + ww > x + 156) { lx = x + 4; ly += 16; } placed.push([w, lx, ly]); lx += ww; }
  const up = Math.max(0, ly - (y + 92)); for (const [w, px, py] of placed) if (py - up > y - 4) c.fillText(w, px, py - up); c.restore(); }

// ---------- timing of the acting (page times; sounds in the events block below use the same constants) ----------
// dario_med (watch fix 30 Nov): the glasses push comes earlier so his hand is settled back at his chin 0.2 s before the cut (name_tag opens
// on that same pose; before, the cut caught the hand halfway down from the glasses and it popped to the chin)
const tType1 = V0('lab_desk') + 1.25, tChin = V0('dario_med') + 0.6, tGlass = V0('dario_med') + 1.05;
const tTurnIn = V0('name_tag') + 0.06, tTurnBack = tGPT - 0.85, tLift = tGPT + 0.5, tHmm = wordAt('3,', tGPT) + 0.66, tLean = V1('gpt_screen') - 0.55;
const tTap = wordAt('simple', T('a1_dario', 'one of the researchers')),   // he taps the board on "simple rule"
      tGive = wordAt('Give', tRes) - 0.05;
const tLookUp = V0('cash_rain') + 0.2, tLookBack = V1('cash_rain') - 0.45;
const tTurnScale = tLand + 0.18, tCross = tAside + 0.15;
const tLast = V0('door') + 0.75, tLeave = V0('door') + 1.35;
// the way out (watch fix 30 Nov: he used to walk off through the right wall): he turns to the door behind him, walks back to it (smaller
// with depth), nudges it open with his box as he reaches it, steps through into the dark corridor (clipped to the doorway, the dark
// swallowing him), and the door swings shut behind him before the lights click off
const DOORWAY = { x: 1620, y: 320, w: 170, h: 420 };                                // the lab's door leaf (places.js lab back: PROPS.door 1620, 320, 170, 420)
const DOOR_GO = { t0: tLeave + 0.12, t1: tLeave + 0.58, t2: tLeave + 0.8, step: 0.22 };  // walk starts / reaches the threshold / gone into the dark
const tDoorOpen = tLeave + 0.44, tDoorShut = DOOR_GO.t2 + 0.02;                    // it opens as his box reaches it (he is in front of the swinging leaf)
const doorOpen = t => t < tDoorShut ? E(since(t, tDoorOpen, 0.2)) : 1 - E(since(t, tDoorShut, 0.13));
function doorPos(tc) { const [x0, y0, H0] = D_DOOR, G = DOOR_GO;
  if (tc < G.t0) return { x: x0, y: y0, H: H0, dark: 0, moving: false, ph: 0 };
  const ph = (tc - G.t0) / G.step * Math.PI;
  if (tc < G.t1) { const u = (tc - G.t0) / (G.t1 - G.t0); return { x: lerp(x0, 1700, u), y: lerp(y0, 742, u), H: lerp(H0, 380, u), dark: 0, moving: true, ph }; }
  const v = clamp((tc - G.t1) / (G.t2 - G.t1)); return { x: 1700, y: lerp(742, 722, v), H: lerp(380, 360, v), dark: v, moving: tc < G.t2, ph, inside: true, gone: tc >= G.t2 }; }
// the open door (far layer, behind him): the dark corridor through the doorway and the leaf swung inward on its left hinge
function doorLeaf(c, t) { const op = doorOpen(t); if (op <= 0) return; const { x, y, w, h } = DOORWAY, th = op * 1.38, xe = x + w * Math.cos(th), s = Math.sin(th);
  c.save(); c.fillStyle = '#252A3D'; c.fillRect(x, y, w + 7, h + 5); c.restore();   // + the closed door's print offset (mshape dx 7, dy 5), so no coral sliver shows
  const col = hexMix(PB.coral, '#141A33', 0.3 * s);
  mshape(c, q => { q.moveTo(x, y); q.lineTo(xe, y + 16 * s); q.lineTo(xe, y + h - 10 * s); q.lineTo(x, y + h); q.closePath(); }, col, { seed: 1971 });
  const lp = (u, Y) => { const yt = y + 16 * s * u, yb = y + h - 10 * s * u; return [x + w * u * Math.cos(th), yt + (Y - y) / h * (yb - yt)]; };   // a point of the closed leaf, on the swung leaf
  const g0 = y + 34, g1 = y + 34 + h * 0.26, G = [lp(0.22, g0), lp(0.78, g0), lp(0.78, g1), lp(0.22, g1)];
  if (Math.cos(th) > 0.12) mshape(c, q => { q.moveTo(...G[0]); for (const p of G.slice(1)) q.lineTo(...p); q.closePath(); }, PT.glass, { seed: 1972, dx: 1, dy: 1, lw: 2.4 });
  const [kx, ky] = lp(1 - 26 / w, y + h * 0.55); mshape(c, q => q.ellipse(kx, ky, 8 * Math.max(0.3, Math.cos(th)), 8, 0, 0, 7), PB.marigold, { seed: 1973, dx: 1, dy: 1, lw: 2.4 }); }
const tFlip = V1('mag_cover') - 1.3;

Object.assign(HOSTS, {
  line_up: { kind: 'B', x: 1650, H: 900, f: -1, tIn: 0.12, tOut: V1('line_up') - V0('line_up') - 0.55, aim: [900, 360], keys: [[0, 'thinking', 'chin'], [VO.a1_dario_3 - V0('line_up') - 0.1, 'excited', 'thumbs']], keep: [[640, 110, 1200, 540, 'the whiteboard']] },
  door: { kind: 'B', x: 360, H: 900, f: 1, tIn: 0.12, tOut: V1('door') - V0('door') - 0.55, aim: [1700, 560], keys: [[0, 'deadpan', 'hang'], [0.35, 'deadpan', 'crossed']], keep: [] } });
Object.assign(B_FOCUS, { gpt_screen: [1152, 575, 1328, 687, 'the monitor'] });
const BOX_MV = LEVEL.high([1.0, 960, 540]);
Object.assign(VIEWS, {
  lab_desk: { mv: LEVEL.high([1.0, 960, 540]), draw: (c, t) => { labView(c, t, {}, { owl: cc => owl(cc, t, false), far: cc => darioDeskFig(cc, t, [[0, 'thinking', 'chin'], [tType1 - 0.2, 'thinking', 'type']]) });
    header(c, t, V0('lab_desk') + 0.1, 'CLUE 1 · THE RULE', { size: 54, x: 168, y: 118, seed: 1801 }); swipeLabel(c, t, V0('lab_desk') + 0.7, 820, 112, '2020', { size: 54, seed: 1802 }); }, ppl: t => [P2(...D_DESK, 'dario')] },
  // he types on, rubs his chin, pushes his glasses up (a bust close-up: the cut to name_tag is a clear size change, 2.9 -> 1.6)
  dario_med: { mv: MOVE.push(F('lab', 'close', D_DESK)), draw: (c, t) => labView(c, t, {}, { far: cc => darioDeskFig(cc, t, [[0, 'thinking', 'type'], [tChin - 0.15, 'thinking', 'chin'], [tGlass - 0.2, 'thinking', 'dGlass'], [tGlass + 0.25, 'smirk', 'chin']]) }), ppl: t => [P2(...D_DESK, 'dario')] },
  // he turns to us as his name pops up, then turns back to his screen and types. A wider shot (desk, board and window) kept inside the room
  // (x 620-1820, y 242-917); the name tags sit wholly on the empty whiteboard (they used to cross its edge)
  name_tag: { mv: MOVE.hand([1.6, 1220, 580], { hand: 1.5 }), draw: (c, t) => { labView(c, t, {}, { far: cc => darioDeskFig(cc, t, [[0, 'smirk', 'chin'], [tTurnIn, 'smirk', 'hang'], [tTurnBack + 0.15, 'thinking', 'type']], [], tc => tc < tTurnBack ? turnAt(tc, tTurnIn, 1, -1) : turnAt(tc, tTurnBack, -1, 1)) });
    swipeLabel(c, t, tVP + 0.05, 860, 400, 'DARIO AMODEI', { size: 44, seed: 1803 }); swipeLabel(c, t, tVP + 0.4, 860, 458, 'VP OF RESEARCH, OPENAI', { size: 30, col: PB.mint, seed: 1804 }); }, ppl: t => [P2(...D_DESK, 'dario')] },
  // the screen starts writing on its own: his hands come off the keys, eyebrows up ("hmm" in the pause), then he leans in, chin on fist
  gpt_screen: { mv: MOVE.push([3, 1240, 600]), draw: (c, t) => { labView(c, t, {}, { far: cc => darioDeskFig(cc, t, [[0, 'thinking', 'type'], [tLift, 'raised', 'hang'], [tLean, 'thinking', 'chin']], [['raise', tLift]]) }); gptStream(c, t); swipeLabel(c, t, tGPT + 0.1, 1038, 524, 'GPT-3', { size: 40, seed: 1805 }); }, ppl: t => [P2(...D_DESK, 'dario')] },
  // he presents the bars, taps the board with his pen on "rule", then opens his hand to them on "Give"
  whiteboard: { mv: MOVE.pan([1.9, 900, 420], { d: 60 }), draw: (c, t) => { labView(c, t, {}, { owl: cc => owl(cc, t, false), near: cc => darioBoardFig(cc, t, [[0, 'excited', 'present'], [tTap - 0.3, 'thinking', 'dTap'], [tGive - 0.25, 'excited', 'present']]) }); boardMarks(c, t); }, ppl: t => [P2(...D_BOARD, 'dario')] },
  bars_grow: { mv: MOVE.push([2.8, 700, 390]), draw: (c, t) => { labView(c, t, {}, { owl: cc => owl(cc, t, false), near: cc => darioBoardFig(cc, t, [[0, 'excited', 'present']]) }); boardMarks(c, t); }, ppl: t => [P2(...D_BOARD, 'dario')] },
  line_up: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => { labView(c, t, { lifeOff: 5 }, { owl: cc => owl(cc, t, true), near: cc => darioBoardFig(cc, t, [[0, 'excited', 'pointup']]) }); boardMarks(c, t); marginNote(c, t, tBetter + 0.1, 130, 118, 'MORE DATA + MORE CHIPS = BETTER AI'); }, host: true, ppl: t => [P2(...D_BOARD, 'dario')] },
  // bills flutter past the window: he turns to look, one brushes past his glasses (flinch), he turns back to the board, brows down
  // (watch fix 30 Nov: 1.55 so the cuts either side are clear size changes, and kept inside the room: at 1.7 its right edge showed the page)
  cash_rain: { mv: MOVE.hand([1.55, 1205, 540], { hand: 2 }), draw: (c, t) => { labView(c, t, {}, { near: cc => darioBoardFig(cc, t, [[0, 'thinking', 'chin'], [tLookUp, 'raised', 'hold'], [tLookBack, 'sympathetic', 'hold']], [['flinch', tBill, { vox: false }]], { turn: tc => tc < tLookBack ? turnAt(tc, tLookUp, -1, 1) : turnAt(tc, tLookBack, 1, -1) }) });
    boardMarks(c, t); bills(c, t, V0('cash_rain'), [1080, 150, 1840, 740], 26, 1830); const b = billPast(t); if (b) { c.save(); c.translate(b[0], b[1]); c.rotate(b[2]); mshape(c, q => q.rect(-30, -15, 60, 30), '#BFE3C0', { seed: 1890, dx: 1, dy: 1, lw: 2.2 }); mtext(c, '$', 0, 9, 22, null, { seed: 1891 }); c.restore(); } }, ppl: t => [P2(...D_BOARD, 'dario')] },
  // close on Dario with the window over his shoulder: he steps back, brows knit; the scale card pops on "him"; the bag drops IN the pause, he flinches and turns to it
  // (watch fix 30 Nov: 2.4, framed high enough that the whole card shows above his head; the last of the bills fall out at the start; A WORRY
  //  (32, was 36) sits on the bare wall under the board, pointing at his face; the frame's left edge clears the board's base line)
  worried: { mv: MOVE.hand([2.4, 1336, 426], { hand: 1.6 }), draw: (c, t) => { labView(c, t, {}, { far: cc => scaleCard(cc, t), near: cc => darioBoardFig(cc, t, [[0, 'worried', 'hold']], [['flinch', tLand + 0.02, { vox: false }]], { dx: STEPBACK, turn: tc => turnAt(tc, tTurnScale, -1, 1, 0.6) }) });
    boardMarks(c, t); bills(c, t, V0('cash_rain'), [1080, 150, 1840, 740], 26, 1830, { fall: V0('worried'), g: 2000, minX: 1190 });
    arrowTag(c, t, tWorry + 0.1, [970, 612], [1125, 576], 'A WORRY', { size: 32, seed: 1806 }); }, ppl: t => [P2(D_BOARD[0] + 30, D_BOARD[1], D_BOARD[2], 'dario')] },
  // wider: Dario and the tipped scale; MARKET PRESSURE on its word, SAFETY flies off and is shoved away, he crosses his arms
  // (watch fix 30 Nov: 1.58 and kept inside the room (it showed the blank page at the right); MARKET PRESSURE moved right, clear of his curls,
  //  on the bare wall between the card and the small f(x) board, its arrow up to the money bag)
  scale_tip: { mv: MOVE.push([1.58, 1215, 495]), draw: (c, t) => { labView(c, t, {}, { far: cc => scaleCard(cc, t), near: cc => darioBoardFig(cc, t, [[0, 'worried', 'hold'], [tCross - 0.2, 'thinking', 'crossed']], [], { dx: () => 30, turn: () => ({ f: 1, look: 0.6 }) }) });
    boardMarks(c, t); arrowTag(c, t, tMarket, [1360, 490], [1370, 395], 'MARKET PRESSURE', { size: 26, seed: 1809 }); safetyFly(c, t); }, ppl: t => [P2(D_BOARD[0] + 30, D_BOARD[1], D_BOARD[2], 'dario')] },
  // the billion-dollar cheque slides in, the amount writes, a signature signs itself on "OpenAI", the date 2019 on its word
  cheque: { mv: MOVE.whip([2.0, 960, 640]), draw: (c, t) => { drawPlace(c, 'boardroom', t, { view: 'city' }, {}); const p = E(since(t, tMS + 0.02, 0.6)), x = lerp(1500, 760, p);
    cheque(c, x, 505, 420, 200, '$1,000,000,000', { t, at: tMS + 0.45, sign: tOpenAI, seed: 1840 }); writeOn(c, t, t2019, '2019', x + 420 * 0.8, 505 + 200 * 0.36, 30, PB.coral, { rate: 20, seed: 1841 }); swipeLabel(c, t, tMS + 0.15, 830, 470, 'MICROSOFT', { size: 44, seed: 1807 }); } },
  // ONE continuous wide (owner note 4): boxes and walk_out share the framing, the camera move simply continues across the cut
  boxes: { mv: BOX_MV, draw: (c, t) => labView(c, t, { lifeOff: 8 }, { near: cc => sevenDraw(cc, t) }), ppl: sevenPpl, touch: [['daniela', 'dario']] },
  walk_out: { mv: { a: BOX_MV.b, b: [BOX_MV.b[0] * 1.015, BOX_MV.b[1], BOX_MV.b[2] + 3], tilt: BOX_MV.tilt }, draw: (c, t) => { labView(c, t, { lifeOff: 8 }, { near: cc => sevenDraw(cc, t) });
    countHeads(c, t, T('a1_leave', 'six senior colleagues'), SEVEN.map((k, i) => { const o = sevenAt(t, k, i).o; return [o.x, o.y - o.H * 1.08]; }).slice(1).reverse(), { step: 0.12 }); }, ppl: t => sevenPpl(t).filter(p => p[0] < 1840 + 100) },
  // the magazine drops, then its cover swings open onto the page (mag_quote is that page, close)
  mag_cover: { mv: MOVE.push([1.25, 960, 560]), draw: (c, t) => { deskTop(c, PT.woodLt || WOOD, 1850); const d = t - T('a1_leave', 'Fortune magazine'), y = d < 0.25 ? lerp(-400, 560, E(clamp(d / 0.25))) : 560, k = kick(d - 0.25);
    c.save(); c.translate(960, y); c.scale(k, k); c.translate(-960, -y); magazine(c, 960, y, 420, 560, -0.06, { open: E(since(t, tFlip, 0.45)) }); c.restore();
    const tagS = 1 - E(since(t, tFlip, 0.15)); if (tagS > 0) { c.save(); c.translate(1180, 215); c.scale(tagS, tagS); c.translate(-1180, -215); arrowTag(c, t, T('a1_leave', 'Fortune magazine') + 0.4, [1180, 215], [1130, 320], 'FORTUNE · BUSINESS MAGAZINE', { size: 30, seed: 1808 }); c.restore(); } } },
  mag_quote: { mv: MOVE.pan([1.6, 960, 560], { d: 80 }), draw: (c, t) => { deskTop(c, PT.woodLt || WOOD, 1850); mshape(c, q => q.rect(300, 190, 1320, 700), '#FFFFFF', { seed: 1851 }); for (let i = 0; i < 9; i++) for (const cx of [340, 990]) mshape(c, q => { q.moveTo(cx, 250 + i * 66); q.lineTo(cx + 580 - (i % 3) * 70, 250 + i * 66); }, null, { seed: 1852 + i, lw: 3, ink: '#C9C2B2' });
    // (watch fix 30 Nov: the highlight and the circle fit the words (~910 px) and stay inside the panning frame, 332-1508 to 412-1588; they ran off both edges)
    const t0 = T('a1_leave', 'strategy and culture'); c.save(); c.globalAlpha = 0.6; c.fillStyle = PB.marigold; c.fillRect(490, 470, 940 * E(since(t, t0, 0.4)), 110); c.restore(); writeOn(c, t, t0 + 0.05, 'STRATEGY AND CULTURE', 960, 550, 92, null, { rate: 28, seed: 1860 });
    circleOn(c, t, wordAt('culture.', t0) + 0.25, 960, 522, 510, 110, { lw: 8, seed: 1861 }); } },
  // Dario last at the door: hitches his box, one long look back at the lab, turns to the door, nudges it open and goes out through it;
  // it swings shut behind him and the lights click off
  // (he is drawn in the far layer: from his mark (feet 905, behind the desk front at 925) back to the door he is behind the desk and its
  //  monitors, which now cover him where they overlap; at his mark nothing overlaps, so the view's first frame is unchanged)
  door: { mv: MOVE.push([1.0, 960, 540]), draw: (c, t) => { labView(c, t, { lifeOff: 2 }, { far: cc => { doorLeaf(cc, t); if (!castOn('dario')) return; const tc = twos(t), w = doorPos(tc); if (w.gone) return;
      const hitch = -0.025 * D_DOOR[2] * Math.sin(Math.PI * clamp((tc - V0('door') - 0.15) / 0.25)), bob = w.moving ? -Math.abs(Math.sin(w.ph)) * 0.022 * w.H : 0;
      if (w.inside) { cc.save(); cc.beginPath(); cc.rect(DOORWAY.x, DOORWAY.y, DOORWAY.w, DOORWAY.h + 2); cc.clip(); }   // through the doorway: only what the opening shows
      const p = actFig(cc, 'dario', { x: w.x, y: w.y, H: w.H, ...turnAt(tc, tLeave, -1, 1), expr: 'sympathetic', pose: 'carryL', look: tc < tLast ? 0.2 : tc < tLeave ? lerp(0.2, -0.7, E((tc - tLast) / 0.5)) : 0.5, hop: bob + hitch, rot: w.moving ? 0.035 * Math.sin(w.ph) : 0, walk: w.moving ? w.ph : null }, SEED.dario, tc, []);
      const [bx, by] = boxAt('dario', p); openBox(cc, bx, by, w.H, 1520, (q, yb) => packItem(q, 'papers', bx, yb, w.H / 440 * 0.65, 1530));
      if (w.inside) { cc.globalAlpha = E(w.dark); cc.fillStyle = '#252A3D'; cc.fillRect(DOORWAY.x, DOORWAY.y, DOORWAY.w, DOORWAY.h + 2); cc.restore(); } } }); lightsOff(c, t); },
    host: true, ppl: t => { const w = doorPos(twos(t)); return [[w.x, w.y, w.H, 'dario', twos(t) >= DOOR_GO.t0]]; } },
  // (watch fix 30 Nov: the view cannot be longer, so the card is finished 0.48 s in, on "trust", and holds 1.5 s: the quote writes in 0.23 s,
  //  the byline in 0.27 s, the underline goes under "trust" as the word ends; before, the byline was readable only ~0.6 s)
  trust_card: { mv: MOVE.push(F('lab', 'insert', 'board')), draw: (c, t) => { labView(c, t, {}, {}); lightsOff(c, t); const a = V0('trust_card');   // no boardMarks: the card is taped over the board (the bars half-peeked under it: owner 27 Nov layout note)
    quoteCard(c, t, a, 600, 265, 660, 220, '"It all comes down to trust"', 'DARIO AMODEI, TIME, 2024', { popDur: 0.25, qAt: a + 0.04, qRate: 120, byAt: a + 0.2, byRate: 90, ulAt: a + 0.28, ulDur: 0.2 }); } } });

EVENT_BLOCKS.push((add, ev, S) => {
  // lab_desk / dario_med / name_tag: header, 2020, typing, chin, glasses, the turn to us and back
  add(V0('lab_desk') + 0.1, S.write, -12); add(V0('lab_desk') + 0.7, S.badge, -14); add(tType1, S.typing, -22); add(V0('dario_med') + 0.04, S.typing, -24);
  add(tChin, 'sweep-small', -26); add(tGlass, 'quick-swoosh-accent', -24);
  add(tTurnIn, 'quick-swoosh-accent', -22); add(tVP + 0.05, S.badge, -14); add(tVP + 0.4, S.badge, -16); add(tTurnBack, 'quick-swoosh-accent', -24); add(tTurnBack + 0.35, S.typing, -24);
  // gpt_screen: the screen types by itself, faster and faster; his hands lift; a wordless "hmm" in the pause after "GPT-3"; he leans in
  add(tGPT, 'typewriter-soft', -16); add(tGPT + 0.1, S.badge, -14); add(tLift, 'sweep-small', -22); add(tHmm, 'vox-hmm', voxGain('vox-hmm')); add(tGPT + 1.9, 'typewriter-soft', -16); add(tGPT + 2.9, 'typewriter-soft', -15); add(tLean, 'sweep-small', -26);
  // whiteboard / bars_grow / line_up: labels write, pen tap, DATA then COMPUTE shoot up, the line climbs, the margin note
  add(tRes + 0.2, 'marker-line', -14); add(tRes + 0.5, 'marker-line', -16); add(tTap, PROP_SND.tap, -16); add(tGive, 'sweep-small', -24);
  add(tMore, 'sweep-small', -14); add(tMore + 0.45, S.pop, -16); add(tChips - 0.15, 'sweep-small', -14); add(tChips + 0.3, S.pop, -16);
  add(tBetter, 'marker-line', -12); add(tBetter + 0.1, 'pen-writing', -16); add(V0('line_up') + 0.12, 'whoosh-air', -14); add(VO.a1_dario_3 - 0.1 + 0.15, 'quick-swoosh-accent', -20);
  owlEvents(add);
  // cash_rain: bills, he turns to look, a bill past his glasses (flinch), he turns back
  add(V0('cash_rain') + 0.04, 'papers-moving', -14); add(V0('cash_rain') + 0.1, 'coins-handling', -20); add(tLookUp, 'quick-swoosh-accent', -24); add(tBill - 0.05, 'paper-flick', -18); ev.push(...reactEvents([['flinch', tBill]])); add(tLookBack, 'quick-swoosh-accent', -24);
  add(wordAt('money.', V0('cash_rain')) - 0.1, 'kids-yay', -12);   // owner 27 Nov: kids cheering at 0:53, on "just add money" as the bills rain (the ironic cheer before "But")
  // worried / scale_tip: step back, A WORRY, the card pops, the bag drops IN the pause (54.89-55.68), flinch, turn; MARKET PRESSURE; SAFETY flies, is shoved; arms cross
  add(V0('worried') + 0.08, SND.step, -22); add(tWorry + 0.1, S.badge, -14); add(tCard, S.pop, -16); add(tLand, 'money-bag-drop', -10); add(tLand + 0.03, 'coin-bag-touch', -18); ev.push(...reactEvents([['flinch', tLand + 0.02]]));
  add(tTurnScale, 'quick-swoosh-accent', -24); add(tMarket, S.badge, -16); add(tSafe, 'whoosh-air', -14); add(tSafe + 0.04, S.pop, -14); add(tAside, 'quick-swoosh-accent', -16); add(tCross, 'sweep-small', -26);
  // cheque
  add(V0('cheque') - 0.02, S.swoosh, -8); add(tMS + 0.03, S.slide, -10); add(tMS + 0.15, S.badge, -16); add(tMS + 0.45, S.write, -12); add(tMS + 0.92, 'gold-coin-prize', -16); add(tOpenAI, PROP_SND.sign, -14); add(t2019, S.write, -14);
  // boxes -> walk_out: the last thing dropped in each box, Daniela's steps and hand on his shoulder, a sigh, a look back, the grip, the walk, the count
  SEVEN.forEach((k, i) => add(DROP[i] + 0.45, ITEM[k] === 'papers' ? 'paper-flick' : ITEM[k] === 'books' ? 'body-fall-sand' : 'coin-bag-touch', ITEM[k] === 'books' ? -24 : -20));
  add(tB + 0.9, SND.step, -22); add(D_TOUCH[0] + 0.3, PROP_SND.grab, -24); add(D_TOUCH[1] + 0.2, SND.step, -22);
  ev.push(...voxEvents(REACT7.c3, 'm')); add(tB + 1.95, 'quick-swoosh-accent', -24); add(tB + 2.5, 'quick-swoosh-accent', -26);
  add(GRIP[0] + 0.05, 'papers-moving', -16); add(GRIP[3], 'quick-swoosh-accent', -24);
  ev.push(...stepEvents(tWalk + 0.2, V1('walk_out'), 600, { stride: 120, gain: -20 }));
  for (let i = 0; i < 6; i++) add(T('a1_leave', 'six senior colleagues') + i * 0.12, S.badge, -22);
  add(tHitch + 0.03, 'papers-moving', -22); ev.push(...voxEvents(WALK_R.c1, 'm'));
  // mag_cover / mag_quote
  add(T('a1_leave', 'Fortune magazine'), 'paper-flick', -8); add(T('a1_leave', 'Fortune magazine') + 0.42, S.badge, -16); add(tFlip, 'paper-page-big', -14);
  add(T('a1_leave', 'strategy and culture') + 0.02, 'marker-line', -16); add(T('a1_leave', 'strategy and culture') + 0.08, S.write, -12); add(wordAt('culture.', 70) + 0.25, 'marker-line', -14);
  // door: host pops up, the box hitched, the turn, steps to the door (on each foot plant), the door swings open, the last step in the dark, it shuts, the light switch
  add(V0('door') + 0.1, 'whoosh-air', -12); add(V0('door') + 0.15, 'papers-moving', -20); add(tLeave, 'quick-swoosh-accent', -24);
  [-20, -21, -27].forEach((g, k) => add(DOOR_GO.t0 + (k + 1) * DOOR_GO.step, SND.step, g)); add(tDoorOpen, 'whoosh-air', -24); add(tDoorShut + 0.1, 'door-hard-shut', -18); add(LIGHTS_OFF, 'light-switch', -14);
  // trust_card: the card pops on "trust", the quote writes, the byline, the underline under "trust" (all done 0.48 s in: the card then holds 1.5 s)
  add(V0('trust_card'), S.badge, -12); add(V0('trust_card') + 0.04, 'typewriter-soft', -16); add(V0('trust_card') + 0.2, 'pen-writing', -20); add(V0('trust_card') + 0.28, 'marker-line', -14);
});
})(act);

// layout check: SAFETY rides the shield as it is shoved off the card ("pushed aside"): it leaves the frame on purpose
Object.assign(LAYOUT_OK, { scale_tip: { SAFETY: 'flies off with the shield on "pushed aside" (a deliberate exit)' } });
