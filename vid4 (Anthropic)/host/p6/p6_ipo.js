// Part 6 block G: IPO (slide:tower_eve .. record), script shot a6_ipo ({aim: awe}), Kai's final voice v2.3. Edit ONLY this file for these views;
// every top-level name starts with ip. THE tower at night (p6.js towerView = kit `tower`, time 'night', extras off: no kit passer-by, its car on).
// G is the first block to draw the tower; H open / J close / K slide match what is written here and in CONTINUITY.md:
//   the crowd at the tower's foot (block-local generic people, never likenesses), feet on the pavement: ipC1 (cap, coral tee, phone in his right hand)
//   640, 900, H 425, facing right (turns left in share_stack and stays so); ipC2 (lilac sweater) 880, 905, H 430, facing right; two suits with
//   briefcases, facing left: ipS1 1500, 908, H 420 (case in his right hand) and ipS2 1730, 912, H 425 (case in her left hand). The pavement 1000..1450 stays clear so the
//   $83 sticker (kit spot 1150, 640) always shows. (The sticker close frames ipC1 + ipC2 as busts and the suits out; the medium frames the suits only.)
//   tower_eve   wide, hand-held [1.0, 960, 540]: board '$ ???'; NOVEMBER 18, 2026 on "November"; gag: ipC1 photographs the board, his flash bounces
//               off the glass into his own eyes (he flinches, rubs his eyes); ipC2 points up at the board on "big day"; the suits check watches, nod
//   sticker_slap close on the glass [2.2, 960, 450] (board + sticker spot): the board's tiles spin from "eighty-three", an $83 sticker flies in
//               and SLAPS onto the glass as every tile lands on '$83.00' (THE BIG BEAT, 0.45 s after "share."); ipC1 + ipC2 jump (busts)
//   big_buyers  medium on the two suits, hand-held [2.5, 1456 -> 1450, 570] (heads below the counter): they look up at the board ("ooh" in the gap), BIG INVESTMENT FIRMS on "big"
//   share_stack medium pan [1.6, 680 -> 740, 500] (board below the counter): a mover (ipM1) pushes a cart stacked with share certificates along the far pavement;
//               the cart bumps a slab, the stacks wobble; ipC1 turns to watch it (no cue: no clear space)
//   cash_mountain insert (own drawing at the tower's foot): a dump cart tips bundles of cash onto a growing mountain; $81.3 BILLION on "eighty"
//   record      wide [1.0 -> 1.03], hits on the rings: the host pops up LEFT (B), yanks his RECORD bell's rope on "biggest" (the cold open's bell,
//               recBell, over the sky left of the tower), RECORD tag, excited cheer; shocked point at the bell on "The ones who pulled the brake";
//               he grabs the rope again and rings it after "record.", then sinks. The crowd cheers each ring.
// Bed: road-traffic (the tower's), ONE bed from the slide's end to V1('value_2t'): it runs on under H's views across the night -> morning cut.

// ---------- the voice: every time below comes from these words ----------
const ipBigDay = wd('big', V0('tower_eve') - 0.3), ipNov = wd('November', V0('tower_eve')),
  ipEighty = wd('eighty', V0('sticker_slap') - 0.05), ipShare = wd('share', ipEighty[1]),
  ipPay = wd('pay', V0('big_buyers') - 0.05), ipBig2 = wd('big', ipPay[1]),
  ipBil = wd('billion', V0('share_stack') - 0.05), ipEighty2 = wd('eighty', V0('cash_mountain') - 0.05),
  ipBiggest = wd('biggest', V0('record') - 0.05), ipEver = wd('ever', ipBiggest[1]), ipThe = wd('The', ipEver[2]), ipHold = wd('hold', ipThe[1]), ipRec = wd('record', ipHold[1]);
const IP = {
  w0: V0('tower_eve'), watch1: V0('tower_eve') + 0.3, point: ipBigDay[1] + 0.02, ph: V0('tower_eve') + 1.5, raise3: V0('tower_eve') + 2.42,
  flash: ipNov[1] + 0.6, nod2: V1('tower_eve') - 0.9,
  spin: ipEighty[1] + 0.12, hit: ipShare[2] + 0.45,                          // THE BIG BEAT: 0.45 s after "share." (190.10 -> 190.55), before "That's" (190.66)
  watch2: V0('big_buyers') + 0.2, ooh: ipPay[2] + 0.02, tie: V0('big_buyers') + 2.32, nod1: V0('big_buyers') + 3.42,
  bump: V0('share_stack') + 1.25, turn1: V0('share_stack') + 1.45,
  c0: V0('cash_mountain') + 0.3, c1: V1('cash_mountain') - 0.7,
  r1: ipBiggest[2] + 0.07, r2: ipRec[2] + 0.08, ahh: ipEver[2] + 0.03, ptAt: ipThe[1] - 0.1, grab: ipHold[1] - 0.25,
  nod3: V0('record') + 1.4, raise4: V0('record') + 4.1, nod4: V0('record') + 4.8 };
IP.fly = IP.hit - 0.24;

// ---------- the crowd (generic, block-local) ----------
Object.assign(CAST, {
  ipC1: { skin: '#C68A5E', hair: '#2B1E1A', top: '#F26B5B', legs: '#3E3A52', hat: '#2E8B8B' },
  ipC2: { skin: '#F5CBA7', hair: '#7A5236', top: '#9B8BC4', legs: '#4A4A57' },
  ipS1: { skin: '#F2C7A5', hair: '#A39A92', top: '#2B2B33', tie: '#F26B5B', legs: '#2B2B33' },
  ipS2: { skin: '#8D5A3B', hair: '#1E1717', top: '#3C4A6B', tie: '#F7B32B', legs: '#3C4A6B' },
  ipM1: { skin: '#B87452', top: '#8A8F99', legs: '#3E3A52', hat: '#F7B32B' } });
Object.assign(CASTDEF, { ipC1: { outfit: 'tee', hair: 'cap' }, ipC2: { outfit: 'sweater', hair: 'long', build: 'petite' },
  ipS1: { outfit: 'suit', hair: 'short', glasses: true }, ipS2: { outfit: 'suit', hair: 'bun', build: 'petite' },
  ipM1: { outfit: 'tee', hair: 'cap' } });
Object.assign(SEED, { ipC1: 6211, ipC2: 6212, ipS1: 6213, ipS2: 6214, ipM1: 6216 });
POSE.ipPhoto = { l: [-0.03, 0.28, 'fist'], r: [0.1, -0.3, 'fist'] };       // phone held up high toward the board
POSE.ipWatch = { l: [0.12, 0.0, 'fist'], r: [0.03, 0.28, 'fist'] };        // left wrist up in front: a glance at the watch
POSE.ipTie = { l: [0.02, -0.1, 'fist'], r: [0.03, 0.28, 'fist'] };         // left hand at the knot of the tie
const IP_P = {
  ipC1: { x: 640, y: 900, H: 425, f: 1, turn: IP.turn1, f1: -1, keys: [[0, 'grin', 'hang'], [IP.ph, 'excited', 'ipPhoto'], [IP.flash + 1.3, 'grin', 'hang']],
    re: [['flinch', IP.flash], ['facepalm', IP.flash + 0.4, { D: 1.0 }], ['surprise', IP.hit + 0.06, { pose: 'chest' }], ['cheer', IP.r1 + 0.15], ['nod', IP.nod4], ['cheer', IP.r2 + 0.1]] },
  ipC2: { x: 880, y: 905, H: 430, f: 1, keys: [[0, 'smirk', 'hang'], [IP.point, 'excited', 'pointup'], [IP.point + 1.6, 'grin', 'hang']],
    re: [['surprise', IP.hit + 0.08, { pose: 'whoa1' }], ['cheer', IP.r1 + 0.2], ['cheer', IP.ahh, { vox: 'vox-ahh', voice: 'f' }], ['cheer', IP.r2 + 0.14]] },
  ipS1: { x: 1500, y: 908, H: 420, hand: 'r', f: -1, keys: [[0, 'deadpan', 'hang'], [IP.watch1, 'thinking', 'ipWatch'], [IP.watch1 + 1.1, 'deadpan', 'hang'], [IP.tie, 'smirk', 'ipTie'], [IP.tie + 0.7, 'smirk', 'hang']],
    re: [['raise', IP.raise3], ['raise', IP.ooh], ['raise', IP.r1 + 0.25], ['raise', IP.raise4]] },
  ipS2: { x: 1730, y: 912, H: 425, hand: 'l', f: -1, keys: [[0, 'smirk', 'hang']],
    re: [['nod', IP.watch2], ['nod', IP.nod2], ['raise', IP.ooh + 0.04, { vox: 'vox-ooh' }], ['nod', IP.nod1], ['raise', IP.r1 + 0.3], ['nod', IP.nod3]] } };
const IP_ORDER = ['ipC1', 'ipC2', 'ipS1', 'ipS2'];
// a crowd member's options at t (acting keys + turn), before reactions
function ipBase(k, t) { const P = IP_P[k], tc = twos(t), a = act(P.keys, tc); let o = { x: P.x, y: P.y, H: P.H, f: P.f, ...a };
  if (P.turn != null) { const tu = turnAt(tc, P.turn, P.f, P.f1); o = { ...o, f: tu.f, ...(tu.syR ? { syR: tu.syR } : {}) }; } return o; }
// ipC1's phone: (x, y) = his fist, the phone stands up out of it; flash = 0..1 the burst
function ipPhone(c, x, y, rot, flash) { at(c, x, y, 1, q => { q.rotate(rot); mshape(q, p => rrect(p, -12, -50, 24, 52, 6), PT.slate, { seed: 6220, dx: 1, dy: 1, lw: 2.4 });
  q.save(); q.fillStyle = PB.teal; q.fillRect(-7, -44, 14, 36); q.restore();
  if (flash > 0 && flash < 1) { q.save(); q.globalAlpha = 1 - flash; q.fillStyle = '#FFFFFF'; q.beginPath(); q.arc(0, -52, 16 + 40 * flash, 0, 7); q.fill();
    q.strokeStyle = '#FFFFFF'; q.lineWidth = 5; q.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r0 = 26 + 50 * flash; q.beginPath(); q.moveTo(Math.cos(a) * r0, -52 + Math.sin(a) * r0); q.lineTo(Math.cos(a) * (r0 + 26), -52 + Math.sin(a) * (r0 + 26)); q.stroke(); } q.restore(); } }); }
const ipStar = (c, x, y, r, sd, col = PB.marigold) => mshape(c, q => { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4, rr = i % 2 ? r * 0.34 : r; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } q.closePath(); }, col, { seed: sd, dx: 1, dy: 1, lw: 2.4 });
function ipCrowd(c, t) { const tc = twos(t);
  for (const k of IP_ORDER) { const P = IP_P[k], o = ipBase(k, t), p = perform({ look: 0.5, ...o }, P.re, tc);
    if (castOn(k)) { if (k === 'ipC1') { const [hx, hy] = handOf(k, p, 'r'), fl = clamp((t - IP.flash) / 0.18); ipPhone(c, hx, hy + 6, 0.2 * p.f + (p.rot || 0), t >= IP.flash ? fl : 0); }
      else if (k !== 'ipC2') { const [hx, hy] = handOf(k, p, P.hand); PROPS.briefcase(c, hx, hy + 44, { s: 0.5, seed: 6230 + IP_ORDER.indexOf(k) * 3, col: k === 'ipS2' ? '#8A3B22' : PT.wood }); } }
    whoR(c, k, o, t, P.re); }
  // the gag's pay-off: the flash bounces off the tower's glass (a white glint right above him), into his eyes
  const g = (t - IP.flash - 0.03) / 0.35; if (g > 0 && g < 1) { c.save(); c.globalAlpha = 1 - g; ipStar(c, 760, 590, 26 + 18 * g, 6225, '#FFFFFF'); c.restore(); } }
const ipCrowdPpl = () => IP_ORDER.map(k => P2(IP_P[k].x, IP_P[k].y, IP_P[k].H, k));

// ---------- sticker_slap: the board spins from "eighty-three" and lands on $83.00 as the sticker slaps on ----------
const IP_BD = { x: 700, y: 300, w: 520, h: 110, n: 8 }, IP_OLD = ' $ ???  ', IP_NEW = ' $83.00 ';   // the kit's 8-cell wrap board (pad 1, as the kit centres them)
const ipLand = i => IP.hit - (IP_BD.n - 1 - i) * 0.035;
function ipBoardSpin(c, t) { if (t < IP.spin || t >= IP.hit + 0.05) return; const B = IP_BD, tw = (B.w - 24) / B.n, ty = B.y + 12, th = B.h - 24, tt = ptw(t);
  for (let i = 0; i < B.n; i++) { const tx = B.x + 12 + i * tw, s0 = IP.spin + i * 0.04, l0 = ipLand(i), spinning = tt >= s0 && tt < l0;
    const ch = tt < s0 ? IP_OLD[i] : tt >= l0 ? IP_NEW[i] : '0123456789$'[Math.floor(Math.abs(Math.sin(i * 12.9898 + Math.floor(tt * 15) * 78.233) * 43758.5453) % 1 * 11)];
    c.save(); c.fillStyle = '#2E2E36'; c.fillRect(tx + 3, ty, tw - 6, th);
    if (ch !== ' ') { c.font = `${th * 0.78}px "Marker Felt"`; c.textAlign = 'center'; c.fillStyle = PB.marigold; c.fillText(ch, tx + tw / 2, ty + th * 0.8); }
    if (spinning) { const f = (tt * 15 + i * 0.37) % 1; c.fillStyle = '#4A4A57'; c.fillRect(tx + 3, ty + th * 0.5 * f, tw - 6, th * 0.5 * (1 - f)); }
    c.strokeStyle = '#121010'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 3, ty + th / 2); c.lineTo(tx + tw - 3, ty + th / 2); c.stroke(); c.restore(); } }
// the sticker (the kit's own shape, seeds 1735 / 1737) flying in from the top right, spinning, before it lands on the kit's spot
function ipStickerAt(c, x, y, s, rot) { at(c, x, y, s, q => { q.rotate(rot - 0.12); mshape(q, pp => pp.rect(-90, -40, 180, 80), PB.coral, { seed: 1735 });
  mtext(q, '$83', 0, 16, 48, '#FFFFFF', { seed: 1737, passes: 1 }); }); }
function ipSlapFx(c, t) { if (t >= IP.fly && t < IP.hit) { const u = clamp((t - IP.fly) / (IP.hit - IP.fly)), p = u * u;
    ipStickerAt(c, lerp(1400, 1150, p), lerp(230, 640, p) - Math.sin(u * Math.PI) * 40, lerp(1.7, 1, p), (1 - p) * 4.2); }
  const d = t - IP.hit; if (d >= 0 && d < 0.3) { c.save(); c.strokeStyle = PB.ink; c.lineWidth = 5; c.lineCap = 'round'; c.globalAlpha = 1 - d / 0.3;
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + 0.2, r0 = 118 + 60 * E(d / 0.25), L = 30 * (1 - d / 0.3); c.beginPath(); c.moveTo(1150 + Math.cos(a) * r0, 640 + Math.sin(a) * r0 * 0.6); c.lineTo(1150 + Math.cos(a) * (r0 + L), 640 + Math.sin(a) * (r0 + L) * 0.6); c.stroke(); } c.restore(); } }
const ipPopS = t => { const d = t - IP.hit; return d < 0 ? 0 : 0.3 * Math.exp(-9 * d) * Math.cos(20 * d); };
// the tower at night as each view needs it: before the slap '$ ???' and no sticker; after it '$83.00' + the $83 sticker
const ipTowerO = t => t < IP.spin ? { board: '$ ???' } : t < IP.hit + 0.05 ? { board: '        ', ...(t >= IP.hit ? { sticker: '$83', stickerPop: ipPopS(t) } : {}) } : { board: '$83.00', sticker: '$83', stickerPop: ipPopS(t) };
const ipTower = (c, t, near, far) => towerView(c, t, { near, far }, { time: 'night', extras: false, ...ipTowerO(t) });
// overlays in screen pixels (tags on zoomed views keep the channel's size): the view's camera undone
const ipScr = (c, fn) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); fn(c); c.restore(); };

// ---------- share_stack: a mover pushes a cart stacked with share certificates along the far pavement ----------
const IP_MV = { x0: 170, x1: 400, y: 815, H: 384 };
const ipMoverX = t => walkAt(twos(t), { x0: IP_MV.x0, x1: IP_MV.x1, t0: V0('share_stack') - 0.5, t1: V1('share_stack') + 0.5, H: IP_MV.H, stride: IP_MV.H * 0.3 });
function ipCart(c, t, x, y) { const d = t - IP.bump, wob = j => d > 0 && d < 1.2 ? 8 * Math.exp(-4 * d) * Math.sin(d * 22) * j / 13 : 0, jolt = d > 0 && d < 0.2 ? -6 * Math.sin(d / 0.2 * Math.PI) : 0;
  mshape(c, q => { q.moveTo(x, y - 30 + jolt); q.lineTo(x - 8, y - 214 + jolt); }, null, { seed: 6240, lw: 7 });
  mshape(c, q => rrect(q, x - 24, y - 222 + jolt, 30, 14, 6), PB.ink, { seed: 6241, dx: 0, dy: 0, lw: 2 });
  for (const wx of [44, 296]) mshape(c, q => q.arc(x + wx, y - 13, 13, 0, 7), '#4A4A57', { seed: 6242 + wx, dx: 0, dy: 0, lw: 2.4 });
  mshape(c, q => q.rect(x, y - 44 + jolt, 340, 18), PT.slate, { seed: 6244, dx: 2, dy: 1, lw: 2.6 });
  [62, 170, 278].forEach((sx, s) => { const r = rng(6250 + s); for (let j = 0; j < 14; j++) shareCert(c, x + sx + (r() - 0.5) * 6 + wob(j), y - 44 - 34 - j * 8 + jolt, 0.34, { seed: 6300 + s * 20 + j, rot: (r() - 0.5) * 0.05 }); }); }
function ipMover(c, t) { const wk = ipMoverX(t), y = IP_MV.y, o = { x: wk.x, y: y + wk.bob, H: IP_MV.H, f: 1, walk: wk.ph, rot: wk.rot, expr: 'deadpan', look: 0.5 };
  const hx = wk.x + 104, hy = y - 214;
  ipCart(c, t, wk.x + 112, y); reachPose('ipPushR', o, 'r', [hx, hy], 'fist'); reachPose('ipPushL', o, 'l', [hx - 8, hy + 10], 'fist', 'ipPushR');
  whoR(c, 'ipM1', { ...o, pose: 'ipPushL' }, t, []); }

// ---------- cash_mountain: an insert at the tower's foot (its dark glass and the pavement): a dump cart tips bundles onto a growing mountain ----------
const IP_PILE = (() => { const r = rng(6260), out = []; for (let row = 0; row < 12; row++) { const n = 12 - row; for (let i = 0; i < n; i++) out.push([1170 + (i - (n - 1) / 2) * 118 + (r() - 0.5) * 16, 1040 - row * 42 + (r() - 0.5) * 8, (r() - 0.5) * 0.14]); } return out; })();
const IP_N0 = 34, IP_STEP = (IP.c1 - IP.c0) / (IP_PILE.length - 1 - IP_N0), ipCLand = k => k < IP_N0 ? -1 : IP.c0 + (k - IP_N0) * IP_STEP;
const IP_TIP = { px: 440, py: 640 };
const ipTipA = t => 0.45 * E((t - V0('cash_mountain')) / 0.3);
const ipLip = t => { const a = ipTipA(t); return [IP_TIP.px + 170 * Math.sin(a) + 10, IP_TIP.py - 170 * Math.cos(a)]; };
function ipBundle(c, x, y, rot, sd, s = 1.3) { at(c, x, y, s, q => { q.rotate(rot); mshape(q, p => p.rect(-46, -16, 92, 32), '#BFE6CF', { seed: sd, dx: 2, dy: 1, lw: 2.2 });
  mshape(q, p => p.rect(-10, -17, 20, 34), PB.marigold, { seed: sd + 1, dx: 0, dy: 0, lw: 1.8 }); }); }
function ipCash(c, t) {
  mshape(c, q => q.rect(-20, -20, 1960, 600), '#5C6A8C', { seed: 6270 });
  hair(c, q => { for (const x of [300, 760, 1220, 1680]) { q.moveTo(x, 0); q.lineTo(x, 560); } }, 6271, { ink: 'rgba(255,255,255,0.6)', lw: 3 });
  mshape(c, q => q.rect(-20, 560, 1960, 40), '#3E4660', { seed: 6272 });
  mshape(c, q => q.rect(-20, 600, 1960, 500), PT.walk, { seed: 6273 });
  hair(c, q => { q.moveTo(-20, 780); q.lineTo(1940, 780); for (const x of [200, 700, 1500]) { q.moveTo(x, 604); q.lineTo(x - 60, 776); } }, 6274);
  // the dump cart: chassis + wheels on the pavement, its tray tipping about its right-bottom corner
  mshape(c, q => { q.moveTo(80, 660); q.lineTo(460, 660); q.moveTo(80, 660); q.lineTo(30, 560); }, null, { seed: 6275, lw: 8 });
  for (const wx of [150, 380]) mshape(c, q => q.arc(wx, 700, 34, 0, 7), '#4A4A57', { seed: 6276 + wx, dx: 1, dy: 1, lw: 2.6 });
  const a = ipTipA(t), left = IP_PILE.length - IP_PILE.filter((_, k) => ipCLand(k) - 0.42 <= t).length;
  c.save(); c.translate(IP_TIP.px, IP_TIP.py); c.rotate(a);
  for (let i = 0; i < Math.min(5, Math.ceil(left / 8)); i++) ipBundle(c, -320 + i * 66, -176, 0.12 * (i % 2 ? 1 : -1), 6400 + i * 2, 1);
  mshape(c, q => q.rect(-380, -170, 380, 170), PT.slate, { seed: 6280, dx: 2, dy: 1, lw: 3 });
  hair(c, q => { q.moveTo(-370, -110); q.lineTo(-10, -110); q.moveTo(-370, -50); q.lineTo(-10, -50); }, 6281, { lw: 2 }); c.restore();
  // the pile: landed bundles bottom-up, then the ones in flight from the cart's lip
  const lip = ipLip(t), fly = [];
  IP_PILE.forEach(([x, y, r], k) => { const L = ipCLand(k); if (L < 0 || t >= L) ipBundle(c, x, y, r, 6500 + k * 2); else if (t >= L - 0.42) fly.push([k, (t - (L - 0.42)) / 0.42]); });
  for (const [k, u] of fly) { const [x, y, r] = IP_PILE[k], cx = (lip[0] + x) / 2, cy = Math.min(lip[1], y) - 200, p = u * u * 0.4 + u * 0.6;
    const bx = (1 - p) * (1 - p) * lip[0] + 2 * (1 - p) * p * cx + p * p * x, by = (1 - p) * (1 - p) * lip[1] + 2 * (1 - p) * p * cy + p * p * y; ipBundle(c, bx, by, r + (1 - p) * 5, 6500 + k * 2); }
  // the last bundle lands on the peak: a sparkle; then one loose note flutters off the top
  const pk = IP_PILE[IP_PILE.length - 1], sd = t - IP.c1; if (sd > 0 && sd < 0.45) { const s = pop(clamp(sd / 0.2)) * (1 - E((sd - 0.25) / 0.2)); if (s > 0.02) { ipStar(c, pk[0] - 70, pk[1] - 40, 26 * s, 6290); ipStar(c, pk[0] + 80, pk[1] - 60, 18 * s, 6291); } }
  const nu = (t - IP.c1 - 0.25) / 0.7; if (nu > 0) { const u = Math.min(nu, 1), x = lerp(pk[0] + 30, pk[0] + 280, u), y = lerp(pk[1] - 10, 990, u * u) + Math.sin(u * 9) * 14;
    at(c, x, y, 1, q => { q.rotate(Math.sin(u * 12) * 0.5); mshape(q, p => p.rect(-34, -14, 68, 28), '#BFE6CF', { seed: 6292, dx: 1, dy: 1, lw: 2 }); }); }
  swipeLabel(c, t, ipEighty2[1], 110, 150, '$81.3 BILLION', { size: 60, seed: 6293 }); }

// ---------- record: the host (B pop-up LEFT) rings the cold open's RECORD bell by its rope, over the sky left of the tower ----------
const IP_BELL = [500, 262];
POSE.ipPtUp = { l: [-0.03, 0.28, 'fist'], r: [0.1, -0.27, 'point'] };   // pointing up at the bell, the arm clear of the crowd
POSE.ipRope = { l: [-0.03, 0.28, 'fist'], r: [0.17, -0.12, 'fist'] }; POSE.ipYank = { l: [-0.03, 0.28, 'fist'], r: [0.16, 0.0, 'fist'] };
const IP_HK = v => [[0, 'excited', 'ipRope'], [IP.r1 - 0.3 - v, 'excited', 'ipYank'], [IP.r1 + 0.05 - v, 'excited', 'cheer'], [IP.ptAt - v, 'shocked', 'ipPtUp'],
  [IP.grab - v, 'excited', 'ipRope'], [IP.r2 - 0.3 - v, 'excited', 'ipYank']];
Object.assign(HOSTS, {
  record: { kind: 'B', x: 230, H: 1050, f: 1, tIn: 0.02, tOut: IP.r2 + 0.12 - V0('record'), aim: [IP_BELL[0], IP_BELL[1] - 20], keys: IP_HK(V0('record')),
    keep: [[412, 150, 588, 345, 'the bell'], [700, 300, 1220, 410, 'the board'], [1060, 590, 1240, 690, 'the sticker'], [116, 170, 330, 232, 'the RECORD tag']] } });
const ipRing = t => { let r = 0; for (const k of [IP.r1, IP.r2]) { const d = t - k; if (d > 0) r += 0.3 * Math.exp(-2.2 * d) * Math.sin(d * 16); } return r; };
// the host's right hand on the page (hostOutside's own sums: pop-up height, acting keys, the AIM pose), or null while the checks hide him
function ipHostHand(t) { if (typeof RENDER !== 'undefined' && RENDER && !RENDER.host) return null; const h = HOSTS.record, a = V0('record'), d = t - a, tc = twos(t);
  const o = { x: h.x, y: HY + (1 - popUp(d, h.tIn, h.tOut)) * 640, H: h.H, f: h.f };
  if (!POSE.HAIM_record) aimPose('HAIM_record', o, 'r', h.aim, 'point');
  const k = act(atT(a, h.keys.map(x => x[2] === 'AIM' ? [x[0], x[1], 'HAIM_record'] : x)), tc), [sx, sy] = handPos({ ...o, ...k }, 'r'),
    cam = shotCam(VIEWS.record.mv, VW('record'), t); return [(sx - W / 2 - cam.ox) / cam.z + cam.fx, (sy - H / 2 - cam.oy) / cam.z + cam.fy]; }
function ipBellRope(c, t) { const v = V0('record'); if (t < v + 0.06) return; const q = pop(clamp((t - v - 0.06) / 0.3)), ring = ipRing(t), [bx, by] = IP_BELL;
  const top = [bx - 152 * Math.sin(ring), by - 70 + 152 * Math.cos(ring)];
  const rel = IP.r1 + 0.05, gd = IP.grab, sw = d => d > 0 ? 40 * Math.exp(-1.5 * d) * Math.sin(d * 7) : 0, rest = [bx - 60 + sw(t - rel), 600];   // the free end hangs behind the host's head, clear of ipC1
  let end = rest; const hand = ipHostHand(t);
  if (hand) { if (t < rel) end = hand; else if (t < gd) { const h0 = ipHostHand(rel), u = E((t - rel) / 0.35); end = [lerp(h0[0], rest[0], u), lerp(h0[1], rest[1], u)]; }
    else { const u = E((t - gd) / 0.35); end = [lerp(rest[0], hand[0], u), lerp(rest[1], hand[1], u)]; } }
  c.save(); c.translate(bx, by); c.scale(q, q); c.translate(-bx, -by);
  if (q > 0.9) { mshape(c, p => { p.moveTo(top[0], top[1]); p.quadraticCurveTo((top[0] + end[0]) / 2 + 14, (top[1] + end[1]) / 2 + 20, end[0], end[1]); }, null, { seed: 6295, lw: 5 });
    mshape(c, p => p.arc(end[0], end[1] + 14, 15, 0, 7), null, { seed: 6296, lw: 5 }); }   // a rope ring (a dot under the line read as a "!")
  recBell(c, bx, by, ring); c.restore();
  for (const k of [IP.r1, IP.r2]) { const d = t - k; if (d > 0 && d < 1.6) recWob(c, bx, by - 40, (d % 0.4) / 0.4, 1310); }
  swipeLabel(c, t, IP.r1 + 0.25, 130, 214, 'RECORD', { size: 40, col: PB.marigold, seed: 1304 }); }

// ---------- the views ----------
Object.assign(VIEWS, {
  // the whole tower at night, hand-held; the crowd at its foot; the date on the top margin; the gag (ipC1's flash) left of centre
  tower_eve: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.6 }), draw: (c, t) => { ipTower(c, t, cc => ipCrowd(cc, t)); swipeLabel(c, t, ipNov[1], 190, 118, 'NOVEMBER 18, 2026', { size: 52, seed: 6201 }); }, ppl: ipCrowdPpl },
  // close on the glass: the board above, the sticker spot below (busts of ipC1 + ipC2 at the bottom left); a jolt on the slap
  sticker_slap: { mv: { a: [2.2, 960, 450], b: [2.25, 960, 452], hits: [[IP.hit + 0.01, 9]] }, draw: (c, t) => ipTower(c, t, cc => { ipBoardSpin(cc, t); ipCrowd(cc, t); ipSlapFx(cc, t); }), ppl: ipCrowdPpl },
  // medium on the two suits at the front, hand-held; their tag on the dark glass above the sticker. Fix 1 Dec: framed 85 px higher in the world
  // (was y 655) so ipS2's bun (top ~245 px) and the yellow billboard (top ~265 px) sit below the counter (its text ends ~190 px)
  big_buyers: { mv: { a: [2.5, 1456, 570], b: [2.5, 1450, 570], hand: 1.2 }, draw: (c, t) => { ipTower(c, t, cc => ipCrowd(cc, t));
    ipScr(c, q => swipeLabel(q, t, ipBig2[1], 56, 330, 'BIG INVESTMENT FIRMS', { size: 52, seed: 6202 })); }, ppl: ipCrowdPpl },
  // a slow pan along the pavement with the cart. Fix 1 Dec: framed 140 px higher in the world (was y 640: the counter hid the board's last 0),
  // so the whole board ($83.00, top ~220 px) sits below the counter (its text ends ~190 px); same zoom and pan (the paper's edge and ipS1 stay out)
  share_stack: { mv: { a: [1.6, 680, 500], b: [1.6, 740, 500] }, draw: (c, t) => { ipTower(c, t, cc => ipCrowd(cc, t), cc => ipMover(cc, t));
 },
    ppl: t => [...ipCrowdPpl(), P2(ipMoverX(t).x, IP_MV.y, IP_MV.H, 'ipM1')] },
  // the insert: the cash mountain grows, a slow push
  cash_mountain: { mv: { a: [1.0, 960, 540], b: [1.04, 960, 556] }, draw: ipCash },
  // the whole tower again (the record): a rise of 3%, a jolt on each ring; the host B pop-up left
  record: { mv: { a: [1.0, 960, 540], b: [1.03, 960, 528], hits: [[IP.r1 + 0.01, 4], [IP.r2 + 0.01, 4]] }, draw: (c, t) => { ipTower(c, t, cc => ipCrowd(cc, t)); ipBellRope(c, t); }, host: true, ppl: ipCrowdPpl } });

// ---------- sounds: every visible action, nothing else ----------
// Bed: the tower's road-traffic at the part's level, ONE bed from the slide's end through H's views to V1('value_2t') (never restarted at the night -> morning cut).
BEDS.push(['road-traffic', V0('tower_eve'), V1('value_2t')]);
// Big beat: the $83 sticker slaps on the glass at IP.hit (190.55, 0.45 s after "share." 190.10, before "That's" 190.66) as the board's last tiles land:
// 'splash-small' (the wet slap) + a dry low 'drum-impact-subtle' + 'paper-flick', 'key-single' tile landings, the camera jolt.
EVENT_BLOCKS.push((add, ev, S) => {
  // tower_eve: watch, point, the gag (phone up, shutter, flinch, eye-rub: ~8 dB under), the date tag, glances
  add(IP.watch1 + 0.02, 'sweep-small', -30); add(IP.point, 'sweep-small', -28); add(IP.ph, 'sweep-small', -34);
  add(IP.raise3 + 0.04, 'sweep-small', -32); add(ipNov[1], S.badge, -14);
  add(IP.flash, 'camera-shutter', -30); add(IP.flash + 0.02, 'whoosh-air', -34); add(IP.flash + 0.6, 'paper-flick', -36);
  add(IP.nod2 + 0.05, 'sweep-small', -32);
  // sticker_slap: the tiles spin, the sticker flies in, THE HIT, the busts jump
  add(IP.spin, 'slot-machine-wheel', -24); add(IP.spin + 0.75, 'slot-machine-wheel', -27); add(IP.fly, 'quick-swoosh-accent', -16);
  add(IP.hit, 'splash-small', -14); add(IP.hit, 'drum-impact-subtle', -10); add(IP.hit + 0.01, 'paper-flick', -16);
  for (const i of [4, 5, 6]) add(ipLand(i) - 0.005, 'key-single', -20);
  add(IP.hit + 0.16, 'sweep-small', -26);
  // big_buyers: a watch, the look up ("ooh" in the gap after "pay,"), the tag, a tie, a nod
  add(IP.watch2 + 0.02, 'sweep-small', -30); add(IP.ooh + 0.06, 'sweep-small', -28); ev.push(...voxEvents([IP_P.ipS2.re[2]], 'm'));
  add(ipBig2[1], S.badge, -14); add(IP.tie + 0.05, 'sweep-small', -30); add(IP.nod1 + 0.05, 'sweep-small', -32);
  // share_stack: the mover's steps, the cart's rattle, the cue, the bump + the stacks' rustle, ipC1 turns
  ev.push(...stepEvents(V0('share_stack') + 0.05, V1('share_stack'), 230, { stride: 70, gain: -28 }));
  add(V0('share_stack') + 0.08, 'rattle-shaker', -32); add(IP.bump, 'wood-hard-hit', -30); add(IP.bump + 0.05, 'papers-moving', -26);
  add(IP.turn1, 'sweep-small', -30);
  // cash_mountain: the tray tips, the bundles pour (rustle + soft drops), the tag, the top bundle + sparkle, the loose note
  const cv = V0('cash_mountain'); add(cv + 0.04, 'creak-ship-hull', -30); add(cv + 0.3, 'metal-plate-drop', -32);
  add(IP.c0 - 0.1, 'papers-moving', -20); add(IP.c0 + 0.6, 'papers-moving', -22); add(IP.c0 + 1.2, 'papers-moving', -22);
  add(IP.c0 + 0.3, 'money-bag-drop', -26); add(IP.c0 + 0.95, 'money-bag-drop', -26); add(ipEighty2[1], S.badge, -14);
  add(IP.c1, 'money-bag-drop', -24); add(IP.c1 + 0.02, 'coin-ding', -24); add(IP.c1 + 0.08, 'sparkle-magic', -28); add(IP.c1 + 0.3, 'paper-flick', -28);
  // record: the host pops up, the bell pops on; ring 1 (yank, bell, jolt), the crowd + host cheer, RECORD; the ahh in the gap after "ever.";
  // the shocked point; he grabs the rope again; ring 2 after "record."; he sinks
  const rv = V0('record'); add(rv + 0.04, 'whoosh-air', -12); add(rv + 0.06, S.pop, -12);
  add(IP.r1 - 0.12, 'sweep-small', -28); add(IP.r1, 'service-bell', -12); add(IP.r1 + 0.18, 'sweep-small', -20); add(IP.r1 + 0.25, S.badge, -14);
  add(IP.r1 + 0.1, 'quick-swoosh-accent', -30); add(IP.r1 + 0.32, 'sweep-small', -30); add(IP.nod3 + 0.05, 'sweep-small', -32);
  add(IP.ahh + 0.08, 'sweep-small', -24); ev.push(...voxEvents([IP_P.ipC2.re[2]], 'f'));
  add(IP.ptAt + 0.05, 'quick-swoosh-accent', -28); add(IP.raise4 + 0.04, 'sweep-small', -32); add(IP.grab + 0.2, 'sweep-small', -30); add(IP.nod4 + 0.05, 'sweep-small', -32);
  add(IP.r2 - 0.12, 'sweep-small', -28); add(IP.r2, 'service-bell', -12); add(IP.r2 + 0.2, 'sweep-small', -22); add(IP.r2 + 0.14, 'whoosh-air', -24); });
