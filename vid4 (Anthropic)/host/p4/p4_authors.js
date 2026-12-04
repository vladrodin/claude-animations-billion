// Part 4 block C: AUTHORS (claude_reads .. summons), script shot a4_authors, {aim: tension}. Edit ONLY this file for these views;
// every top-level name starts with ar. The same day office as block B (officeView, view 'city'), summer 2024; a HARD CUT from block B's
// two_below at 36.30 (a clear size change). Block B pushes the ONE office bed over [leaderboard, summons]: this block pushes no bed.
// Tension: no background gag, no host. One wordless "hmph" (au3) in the gap after "books." (grey_books).
// Cause -> effect, every beat on Kai's voice (T / wd / V0 / V1 only):
//   claude_reads  close on the wall screen (a clear size change from two_below): the Claude chat window reads through a tall stack of
//                 books: one after another the top book lifts off, flies into the chat, flips open (pages flick) and a reply bubble pops
//                 in; on "expensive" a $$$ price tag drops onto the stack and swings; the reading goes on in the pause.
//   authors_in    medium-wide on the room's left half, panning with them: summer, months after block B's March; Dario types at desk 1.
//                 AUGUST 2024 on the bottom margin on "summer"; the three authors walk in from the left in single file, each hugging
//                 their own book; Dario looks up at them on "authors"; on "sues" they plant their feet, chins up (set jaws), he winces.
//   author_close  close (hand-held) on au2 with au1 beside her: on "They" she lifts her book up beside her face (blank cover), shakes
//                 it on "Anthropic" (au1 nods), and on "Claude" glares back over her shoulder at the wall screen.
//   grey_books    the wide: on "pirated" the grey mountain of pirated copies (p4.js greyMountain, seed 4300) rises behind them row by
//                 row (the frame thumps as the last rows land); they turn to it, au2 lowering her book; Dario jumps behind his desk;
//                 au3 hmphs in the gap after "books."; on "The copies" one copy slides off the top and lands at the mountain's foot.
//   shadow_site   an insert (drawn at page scale): a dark website on a monitor; on "shadow" its padlock cracks open (the camera jolts),
//                 SHADOW LIBRARIES slaps on the wall beside it; grey books start pouring out of the screen and pile up on the desk;
//                 on "websites" two more dark tabs pop into its tab strip.
//   summons       top-down on desk 1 (Part 3's desk: mug, pen): an author's hand (au1's lavender sleeve) slaps a SUMMONS down on "books",
//                 slides it forward on "without" and lets go; in the gap after "permission." a SUED stamp slams onto it (THE BIG BEAT):
//                 the camera jolts, the mug and the pen hop, ink dashes.

// ---------- the voice: every time below comes from these words ----------
const arV0 = V0('claude_reads'), arWBut = wd('But', arV0 - 0.2), arWList = wd('list', arWBut[2]), arWExp = wd('expensive', arWList[2]);
const arWThat = wd('That', V0('authors_in') - 0.1), arWSummer = wd('summer', arWThat[1]), arWGroup = wd('group', arWSummer[2]), arWAuth = wd('authors', arWGroup[2]), arWSues = wd('sues', arWAuth[2]);
const arWThey = wd('They', V0('author_close') - 0.1), arWAnth = wd('Anthropic', arWThey[2]), arWTrained = wd('trained', arWAnth[2]), arWClaude = wd('Claude', arWTrained[2]);
const arWPir = wd('pirated', arWClaude[2]), arWBooks = wd('books', arWPir[2]), arWCopies2 = wd('copies', arWBooks[2]), arWFrom = wd('from', arWCopies2[2]);
const arWShadow = wd('shadow', arWFrom[2]), arWLib = wd('libraries', arWShadow[2]), arWWeb = wd('websites', arWLib[2]), arWShare = wd('share', arWWeb[2]);
const arWBooks2 = wd('books', arWShare[2]), arWWithout = wd('without', arWBooks2[2]), arWPerm = wd('permission', arWWithout[2]);
const arLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                          // a sound levelled by its measured loudness (as p3_launch laLv)

// ---------- helpers (p3_launch's, copied with this block's prefix) ----------
// a point moving through keys [[t0, [x, y], dur], ...]: holds the first point, then eases to each next one over its dur
function arPath(t, keys) { let p = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, q, d = 0.25] = keys[i]; if (t <= k0) break; const u = E(clamp((t - k0) / d)); p = [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; } return p; }
// a story person in passes: 'all' minus the arms in S, or 'arms' = only the arms in S (so a prop sits between the body and the hand)
const arArmP = (p, S) => S.some(s => p.g === 'arm' + s || p.g === 'hand' + s);
function arPaint(c, k, p, tc, mode = 'all', S = []) { if (!castOn(k)) return; const L = life(SEED[k], tc, 0), [F, pal] = person(k, p);
  F.T.sy = L.sy * (p.syR || 1); F.T.rot = (p.rot || 0) + L.rot; if (L.blink) F.feats = host({ ...CASTDEF[k], ...p, blink: true }).feats;
  if (mode === 'arms') { if (S.length) drawFig(c, { ...F, parts: F.parts.filter(q => arArmP(q, S)), armStart: 0, feats: [] }, pal, SEED[k]); return; }
  shadowE(c, p.x, p.y + 4, 70, 10, 0.1); drawFig(c, S.length ? { ...F, parts: F.parts.filter(q => !arArmP(q, S)) } : F, pal, SEED[k]); }
// an arm seen from above (p3_launch laTopArm): the hand at (hx, hy), the sleeve running off toward ang; shape 'flat' | 'grip'
function arTopArm(c, P, hx, hy, ang, shape, seed, side = 1) { const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36, wy = hy + uy * 36, L = 1300, w0 = 40, w1 = 54;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + ux * 14 + nx * w0, wy + uy * 14 + ny * w0); q.lineTo(wx + ux * 14 - nx * w0, wy + uy * 14 - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });
  const fing = (d, len, i) => { const bx = hx + fx * 22 + nx * d, by = hy + fy * 22 + ny * d; mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8, 7), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'grip') [-18, -6, 6, 18].forEach((d, i) => fing(d, [16, 20, 20, 14][i], i));
  mshape(c, q => q.ellipse(hx, hy, 40, 34, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });
  mshape(c, q => q.ellipse(hx + nx * 32 * side + fx * 6, hy + ny * 32 * side + fy * 6, 15, 10, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 }); }
const arMugTop = (c, x, y, dy = 0) => { mshape(c, q => q.rect(x + 36, y - 11 + dy, 30, 22), '#FFFFFF', { seed: 3171, dx: 1, dy: 1, lw: 2.6 }); mshape(c, q => q.arc(x, y + dy, 44, 0, 7), '#FFFFFF', { seed: 3172, dx: 2, dy: 1, lw: 3 }); mshape(c, q => q.arc(x, y + dy, 32, 0, 7), '#7A5236', { seed: 3173, dx: 1, dy: 1, lw: 2 }); };
// the brake as Part 3 left it (CONTINUITY: upright, the RELEASE button lit, a slow pulse)
const arBrake = (c, t) => { const tc = twos(t); releasePedestal(c, ...BRK.button, 0.9 + 0.1 * Math.sin(tc * 5)); lever(c, ...BRK.lever, 0, { L: BRK.L }); };
// an open book in flight (cover colour col), centre (x, y), size s, open 0..1, pages fluttering on t
function arOpenBook(c, x, y, s, open, col, t, sd) { const a = 0.15 + 0.85 * open, w = 46 * s, h = 60 * s; c.save(); c.translate(x, y);
  for (const k of [-1, 1]) mshape(c, q => { q.moveTo(0, h / 2); q.lineTo(k * w * a, h / 2 - 8 * s * a); q.lineTo(k * w * a, -h / 2 - 8 * s * a); q.lineTo(0, -h / 2); q.closePath(); }, col, { seed: sd + (k > 0 ? 1 : 0), dx: 1, dy: 1, lw: 2.2 });
  for (const k of [-1, 1]) mshape(c, q => { q.moveTo(0, h / 2 - 3 * s); q.lineTo(k * w * a * 0.9, h / 2 - 9 * s * a); q.lineTo(k * w * a * 0.9, -h / 2 - 5 * s * a); q.lineTo(0, -h / 2 + 3 * s); q.closePath(); }, '#FFFFFF', { seed: sd + 2 + (k > 0 ? 1 : 0), dx: 1, dy: 1, lw: 1.8 });
  if (open > 0.4) { const fl = Math.sin(t * 40 + sd) * 0.5 + 0.5; mshape(c, q => { q.moveTo(0, -h / 2 + 3 * s); q.quadraticCurveTo(w * a * 0.4 * (fl - 0.5) * 2, -h / 2 - 22 * s, w * a * 0.8 * (fl - 0.5) * 2, -h / 2 - 4 * s); }, null, { seed: sd + 4, lw: 1.8 }); }
  c.restore(); }

// ---------- claude_reads: the wall screen = the Claude chat window reading through a tall stack of books ----------
const AR_FLY = 0.34, AR_STACK0 = 11;
const arBK = [arWBut[1] + 0.02, arWBut[1] + 0.44, arWBut[1] + 0.86, arWBut[1] + 1.28, arWBut[1] + 1.7, arWExp[2] + 0.28, arWExp[2] + 0.7, V1('claude_reads') + 0.1];   // launch times (one per book read; the last flies on past the cut, unseen)
const arTAG = arWExp[1] + 0.04;                                               // the $$$ tag drops onto the stack on "expensive"
const arBookCol = i => BOOK_COLS[(i * 5 + 2) % BOOK_COLS.length];
function arReadPic(t) { return (c, x, y, w, h) => { const tc = twos(t);
  mshape(c, q => q.rect(x, y, w, 44), PB.lavender, { seed: 4401, dx: 2, dy: 1 });
  for (let i = 0; i < 3; i++) mshape(c, q => q.arc(x + 22 + i * 24, y + 22, 6.5, 0, 7), '#FFFFFF', { seed: 4402 + i, dx: 0, dy: 0, lw: 2 });
  mtext(c, 'CLAUDE', x + 104, y + 33, 30, null, { align: 'left', seed: 4405 });
  mshape(c, q => { q.moveTo(x + w * 0.64, y + 54); q.lineTo(x + w * 0.64, y + h - 10); }, null, { seed: 4406, lw: 2, ink: '#C9C2D6' });   // the chat | the reading pile
  // the chat: a reply bubble pops in at the bottom as each book lands; older ones scroll up (clipped to the chat side)
  const land = arBK.map(b => b + AR_FLY), n = land.filter(b => b <= tc).length;
  if (n) { const RH = 34, y1 = y + h - 12, up = E(clamp((tc - land[n - 1]) / 0.15)), cw = w * 0.64;
    c.save(); c.beginPath(); c.rect(x, y + 48, cw, h - 48); c.clip();
    for (let i = n - 1; i >= Math.max(0, n - 7); i--) { const k = n - 1 - i, by = y1 - 28 - k * RH + (1 - up) * RH * (k ? 1 : 0), left = i % 2 === 1, bw = cw * (left ? 0.62 : 0.5), bx = left ? x + 14 : x + cw - 14 - bw;
      const s = k === 0 ? pop(clamp((tc - land[i]) / 0.22)) : 1; if (s <= 0.01) continue; c.save(); c.translate(bx + bw / 2, by + 13); c.scale(s, s);
      mshape(c, p => rrect(p, -bw / 2, -13, bw, 26, 12), left ? PB.mint : PT.sky, { seed: 4410 + (i % 7), dx: 2, dy: 1, lw: 2.2 });
      const P = []; for (let j = 0; j <= 10; j++) P.push([-bw / 2 + 14 + j * (bw - 34) / 10, Math.sin(j * 2.1 + i) * 2]); strokePart(c, P, 1, '#5B5763', 2.6); c.restore(); }
    c.restore(); }
  // the reading pile: a tall stack of books on the right; the top one lifts off, flies into the chat and flips open
  const launched = arBK.filter(b => b <= tc).length, left = AR_STACK0 - launched, sx = x + w * 0.82, by = y + h - 8, bh = 17;
  for (let i = 0; i < left; i++) { const bw = 96 + ((i * 37) % 23); book(c, sx - bw / 2 + ((i * 13) % 9) - 4, by - i * bh, bw, bh + 2, arBookCol(i), { seed: 4430 + i * 3, lw: 2 }); }
  for (let i = 0; i < arBK.length; i++) { const u = (tc - arBK[i]) / AR_FLY; if (u < 0 || u >= 1) continue; const j = AR_STACK0 - 1 - i;
    const p0 = [sx, by - j * bh - bh / 2], p1 = [x + w * 0.32, y + h * 0.42], e = E(u), px = lerp(p0[0], p1[0], e), py = lerp(p0[1], p1[1], e) - Math.sin(u * Math.PI) * 60;
    if (u < 0.25) { const bw = 96 + ((j * 37) % 23); c.save(); c.translate(px, py); c.rotate(-0.3 * u / 0.25); book(c, -bw / 2, bh / 2, bw, bh + 2, arBookCol(j), { seed: 4430 + j * 3, lw: 2 }); c.restore(); }
    else arOpenBook(c, px, py, 1.1 - 0.5 * E((u - 0.25) / 0.75), E((u - 0.25) / 0.4), arBookCol(j), tc, 4470 + i * 5); }
  // the price tag drops in on its string onto the stack and swings
  if (tc >= arTAG) { const d = tc - arTAG, drop = d < 0.16 ? -170 * (1 - E(d / 0.16)) : 0, sw = 0.3 * Math.exp(-2.4 * d) * Math.sin(9 * d), Y = by - (AR_STACK0 - arBK.filter(b => b <= arTAG).length) * bh - 102 + drop;
    mshape(c, q => { q.moveTo(sx + 6, y - 4); q.lineTo(sx + 6, Y); }, null, { seed: 4495, lw: 2 });
    priceTag(c, sx + 6, Y, { text: '$$$', s: 0.62, size: 40, rot: sw, seed: 4490 }); } }; }

// ---------- shadow_site: a dark website on a monitor (an insert drawn at page scale: the office wall, a desk) ----------
const AR_CRACK = arWShadow[1] + 0.03, AR_POUR = AR_CRACK + 0.16, AR_TABS = [arWWeb[1] + 0.02, arWWeb[1] + 0.2];
const AR_SCR = { x: 230, y: 195, w: 900, h: 490 }, AR_DESK = 800;               // the monitor's screen (inside its bezel), the desk top's line
const AR_PI = 0.075, arPourN = t => Math.max(0, Math.floor((t - AR_POUR) / AR_PI) + 1);   // books out so far (one every 0.075 s)
const arPourBook = k => { const r = rng(4600 + k * 7); return { x: AR_SCR.x + 96 + Math.floor(r() * 6) * 142, y: AR_SCR.y + 380 + (r() - 0.5) * 60, w: 90 + r() * 30, rot: (r() - 0.5) * 3, col: BOOK_GREY[k % 4], dx: (r() - 0.5) * 200 }; };
function arPadlock(c, x, y, t, s = 1) { const d = t - AR_CRACK, open = d >= 0 ? E(d / 0.12) : 0, col = d >= 0 ? PB.coral : '#8C8C96';
  c.save(); c.translate(x, y); c.scale(s, s); c.save(); c.translate(10, -10); c.rotate(-0.9 * open); c.translate(-10, 10);
  mshape(c, q => { q.moveTo(-10, -10); q.lineTo(-10, -22); q.arc(0, -22, 10, Math.PI, 0); q.lineTo(10, -10); }, null, { seed: 4511, lw: 4, ink: '#C9C9D1' }); c.restore();
  mshape(c, q => q.rect(-16, -12, 32, 26), col, { seed: 4512, dx: 1, dy: 1, lw: 2.4 });
  if (d >= 0) { mshape(c, q => { q.moveTo(-3, -12); q.lineTo(3, -4); q.lineTo(-4, 3); q.lineTo(2, 14); }, null, { seed: 4513, lw: 2.6, ink: '#2B2B2B' });
    if (d < 0.25) shoutLines(c, [[-26, -26, -40, -38], [0, -40, 0, -56], [26, -26, 40, -38]], true, { lw: 3, col: '#FFFFFF' }); }
  c.restore(); }
function arSite(c, t) { const tc = twos(t), { x, y, w, h } = AR_SCR;
  paperB(c, 4500); spiral(c); mshape(c, q => q.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, AR_DESK - ROOM.top), PT.mint, { seed: 4501, dx: 9 });
  mshape(c, q => q.rect(ROOM.x0, AR_DESK, ROOM.x1 - ROOM.x0, 46), WOOD, { seed: 4502, dx: 6 }); mshape(c, q => q.rect(ROOM.x0, AR_DESK + 46, ROOM.x1 - ROOM.x0, ROOM.fl - AR_DESK - 46), PB.marigold, { seed: 4503, dx: 6 });
  // the monitor: a foot and neck on the desk, the bezel, the dark page
  mshape(c, q => q.ellipse(x + w / 2, AR_DESK + 12, 150, 20, 0, 0, 7), PT.steelDk, { seed: 4504, dx: 2, dy: 1 }); mshape(c, q => q.rect(x + w / 2 - 34, y + h + 10, 68, AR_DESK - y - h), PT.steelDk, { seed: 4505, dx: 2, dy: 1 });
  mshape(c, q => q.rect(x - 20, y - 20, w + 40, h + 40), PT.slate, { seed: 4506 }); mshape(c, q => q.rect(x, y, w, h), '#24232C', { seed: 4507, dx: 0, dy: 0, lw: 2.4 });
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  mshape(c, q => q.rect(x, y, w, 50), '#3A3946', { seed: 4508, dx: 0, dy: 0, lw: 2 });                                    // the tab strip
  const tabs = [[x + 20, 0], [x + 220, AR_TABS[0]], [x + 410, AR_TABS[1]]];
  tabs.forEach(([tx, t0], i) => { const s = t0 ? pop(clamp((tc - t0) / 0.22)) : 1; if (s <= 0.01) return; c.save(); c.translate(tx + 90, y + 30); c.scale(s, s);
    mshape(c, q => rrect(q, -90, -18, 180, 36, 8), i ? '#34333E' : '#4A4956', { seed: 4520 + i, dx: 1, dy: 1, lw: 2 });
    strokePart(c, [[-66, 0], [-20, 2], [30, -1], [60, 1]], 1, '#77768A', 4); c.restore(); });
  mshape(c, q => rrect(q, x + 20, y + 62, w - 40, 40, 14), '#4A4956', { seed: 4509, dx: 1, dy: 1, lw: 2 });              // the address bar
  strokePart(c, [[x + 84, y + 82], [x + 200, y + 84], [x + 320, y + 80], [x + 430, y + 83]], 1, '#77768A', 5);              // its address: a scribble, never a real site
  arPadlock(c, x + 50, y + 86, tc);
  // the page: a big padlock (the site's badge) cracks open on "shadow"; a scribbled site name; a row of grey book covers
  arPadlock(c, x + 110, y + 196, tc, 2.6); strokePart(c, [[x + 200, y + 180], [x + 330, y + 183], [x + 470, y + 178], [x + 560, y + 181]], 1, '#77768A', 9); strokePart(c, [[x + 200, y + 222], [x + 320, y + 224], [x + 400, y + 221]], 1, '#55546A', 6);
  for (let i = 0; i < 6; i++) { const bx = x + 40 + i * 142, byy = y + 292;
    mshape(c, q => q.rect(bx, byy, 112, 150), BOOK_GREY[i % 4], { seed: 4530 + i, dx: 1, dy: 1, lw: 2.2 });
    strokePart(c, [[bx + 18, byy + 40], [bx + 56, byy + 42], [bx + 92, byy + 39]], 1, '#6E6E75', 4); strokePart(c, [[bx + 22, byy + 64], [bx + 70, byy + 66]], 1, '#6E6E75', 3); }
  c.restore();
  // the pile on the desk grows as the books pour out (rows bottom-up), then the books still in the air
  const n = arPourN(tc), rise = clamp((n - 4) / 24); if (rise > 0) greyMountain(c, x + w / 2, AR_DESK + 30, 940, 300, { seed: 4330, rise });
  for (let k = Math.max(0, n - 9); k < n; k++) { const b = arPourBook(k), d = tc - (AR_POUR + k * AR_PI), em = E(d / 0.16), fall = Math.max(0, d - 0.14);
    const yy = b.y + 1800 * fall * fall, xx = b.x + b.dx * fall * 2; if (yy > AR_DESK + 10) continue;
    c.save(); c.translate(xx, yy); c.rotate(b.rot * fall); c.scale(0.5 + 0.9 * em, 0.5 + 0.9 * em); book(c, -b.w / 2, 16, b.w, 32, b.col, { grey: true, seed: 4640 + k }); c.restore(); }
  cue(c, t, arWShadow[1], 'SHADOW LIBRARIES', 1480, 380, { size: 58, seed: 4550 }); }

// ---------- summons: top-down on desk 1 (Part 3's desk: Dario's side is the top edge); au1's hand brings the summons; SUED ----------
const AR_S = { in: V0('summons') + 0.04, slap: arWBooks2[1] + 0.03, push: arWWithout[1] + 0.02, let: arWPerm[1] + 0.05, out: arWPerm[1] + 0.12 };
const AR_SUED = arWPerm[2] + 0.5;                                                  // THE BIG BEAT: the stamp slams in the gap after "permission."
const AR_SW = 470, AR_SH = 600, AR_LAND = [1000, 600], AR_TOP = [1000, 540];
const AR_AU1 = { top: CAST.au1.top, skin: CAST.au1.skin };
function arSumAt(tc) { if (tc < AR_S.slap) { const u = E(clamp((tc - AR_S.in) / (AR_S.slap - AR_S.in))); return { x: lerp(1620, AR_LAND[0], u), y: lerp(1250, AR_LAND[1], u), s: lerp(1.14, 1, u * u), rot: 0.24 * (1 - u) - 0.04 }; }
  const u = E(clamp((tc - AR_S.push) / 0.24)); return { x: lerp(AR_LAND[0], AR_TOP[0], u), y: lerp(AR_LAND[1], AR_TOP[1], u), s: 1, rot: -0.04 }; }
function arSummons(c, q) { c.save(); c.translate(q.x, q.y); c.rotate(q.rot); c.scale(q.s, q.s); const w = AR_SW, h = AR_SH;
  mshape(c, p => p.rect(-w / 2 + 10, -h / 2 - 16, w - 20, 30), '#BFD7EA', { seed: 4570, dx: 2, dy: 1, lw: 2.4 });          // the blue backing, peeking out at the top
  mshape(c, p => p.rect(-w / 2, -h / 2, w, h), '#FFFFFF', { seed: 4571, dx: 2, dy: 1, lw: 2.8 });
  mtext(c, 'SUMMONS', 0, -h / 2 + 92, 54, null, { seed: 4572 });
  for (let i = 0; i < 7; i++) { const yy = -h / 2 + 150 + i * 40, L = i === 6 ? 0.5 : 0.82 - (i % 3) * 0.1; strokePart(c, [[-w / 2 + 50, yy], [-w / 2 + 50 + (w - 100) * L * 0.5, yy + 2], [-w / 2 + 50 + (w - 100) * L, yy - 1]], 1, '#9A958C', 4); }
  mshape(c, p => { p.moveTo(w / 2 - 210, h / 2 - 60); p.lineTo(w / 2 - 50, h / 2 - 60); }, null, { seed: 4573, lw: 2.4 });
  c.restore(); }
function arDesk(c, t) { const tc = twos(t), q = arSumAt(tc), d = t - AR_SUED, hop = d >= 0 && d < 0.22 ? -16 * Math.sin(Math.PI * d / 0.22) : 0;
  deskTop(c, PB.marigold, 2980); arMugTop(c, 470, 610, hop);
  c.save(); c.translate(0, hop * 0.6); mshape(c, p => { p.moveTo(470, 862); p.lineTo(610, 828); }, null, { seed: 3175, lw: 9 }); mshape(c, p => { p.moveTo(470, 862); p.lineTo(492, 857); }, null, { seed: 3176, lw: 9, ink: PB.coral }); c.restore();
  if (tc >= AR_S.in - 0.02) arSummons(c, q);
  // the hand on the summons' lower right corner: carries it in, slaps it down, slides it forward, lets go and slides back off the desk
  const hc = [q.x + (AR_SW / 2 - 46) * q.s, q.y + 70 * q.s], off = E(clamp((tc - AR_S.out) / 0.36)), hx = hc[0] + 700 * off, hy = hc[1] + 560 * off;
  if (tc >= AR_S.in - 0.02 && off < 1) arTopArm(c, AR_AU1, hx, hy, 0.68, tc < AR_S.slap - 0.06 ? 'grip' : 'flat', 4580, -1);
  stamp(c, t, AR_SUED, AR_TOP[0], AR_TOP[1] + 40, 'SUED', { size: 130, rot: -0.12, seed: 4590 });
  if (d >= 0 && d < 0.17) { const cx = AR_TOP[0], cy = AR_TOP[1] + 40; shoutLines(c, [[cx - 300, cy - 40, cx - 360, cy - 70], [cx - 300, cy + 40, cx - 360, cy + 70], [cx + 300, cy - 40, cx + 360, cy - 70], [cx + 300, cy + 40, cx + 360, cy + 70]], true, { lw: 5 }); } }

// ---------- the authors (p4.js au1-au3, unnamed and generic), each hugging their own book; Dario and Daniela at the desks ----------
// Summer 2024 (months after block B's March): Dario types at desk 1 (block B's mark for him: LB_M.dario); desk 2 is empty today. The three authors walk in from the left
// along the front of the room and stop in front of the wall screen (au3, au1 left of the RELEASE button, au2 between it and the lever).
const AR_M = { au3: [240, 915, 445], au1: [470, 915, 430], au2: [740, 915, 400] }, AR_TM = { dario: [1230, 880, 440] };
const AR_BOOKC = { au1: PB.coral, au2: PB.teal, au3: '#2F4A7A' };
const arAIn = V0('authors_in');
// single file at one brisk pace (700 px/s), 260-310 px apart so they never overlap; au3 arrives last, just before "sues"
const AR_WK = { au2: { x1: AR_M.au2[0], t1: arWAuth[2] - 0.2 }, au1: { x1: AR_M.au1[0], t1: arWAuth[2] - 0.25 }, au3: { x1: AR_M.au3[0], t1: arWSues[1] - 0.06 } };
Object.keys(AR_WK).forEach(k => Object.assign(AR_WK[k], { x0: -170, H: AR_M[k][2], t0: AR_WK[k].t1 - (AR_WK[k].x1 + 170) / 700 }));
// the beats: they plant their feet on "sues"; au2 lifts her book on "They", shakes it on "Anthropic", glares at the wall screen on "Claude";
// the grey mountain rises behind them on "pirated", they turn to it; au3's hmph in the gap after "books."; a copy slides off on "copies"
const AR_A = { look: arWAuth[1] + 0.02, plant: arWSues[1] + 0.03, up: arWThey[1] + 0.02, shake: arWAnth[1] + 0.02, nod: arWAnth[1] + 0.1, glare: arWClaude[1] + 0.02 };
const AR_MT0 = arWPir[1] + 0.03, AR_MT1 = arWBooks[2] - 0.22;            // the mountain rises row by row between these
const AR_G = { au3: AR_MT0 + 0.14, au1: AR_MT0 + 0.26, au2: AR_MT0 + 0.4, dario: AR_MT0 + 0.2, hmph: arWBooks[2] + 0.08, slide: arWCopies2[1] + 0.04 };
AR_G.land = AR_G.slide + 0.42; AR_G.peek = AR_G.land + 0.06;
// the grey mountain of pirated copies (p4.js greyMountain, seed 4300; blocks F and H reuse the same call): base centre (470, 752) on the floor
// in front of the wall, 900 wide, 420 tall; it rises row by row behind the authors
const AR_MT = [470, 752, 900, 420];
const AR_MTROWS = Math.max(3, Math.round(AR_MT[3] / 30));                       // greyMountain's own row count
const arRise = t => clamp((t - AR_MT0) / (AR_MT1 - AR_MT0));
EXPR.arFed = { ...EXPR.fedup, extra: null };                                  // fed up without the steam puffs (p3_launch laFed): set jaws, not cartoon anger
POSE.arHug = { l: [0.08, 0.08, 'fist'], r: [-0.08, 0.1, 'fist'] };            // both arms round a book held to the chest
// a book seen from the front (cover to us, blank: no title), centre (x, y), w x h; the spine on the left, page edges on the right
function arBookFront(c, x, y, w, h, col, rot, sd) { c.save(); c.translate(x, y); if (rot) c.rotate(rot);
  mshape(c, q => q.rect(-w / 2 + w * 0.06, -h / 2 + 3, w * 0.96, h - 6), '#FFFFFF', { seed: sd + 2, dx: 1, dy: 1, lw: 2 });   // the page block, showing at the side
  mshape(c, q => q.rect(-w / 2, -h / 2, w * 0.94, h), col, { seed: sd, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => q.rect(-w / 2, -h / 2, w * 0.14, h), hexMix(col, PB.ink, 0.25), { seed: sd + 1, dx: 1, dy: 1, lw: 2.2 });
  c.restore(); }
const arBookWH = k => [AR_M[k][2] * 0.2, AR_M[k][2] * 0.27];
// an author's options at time t (authors_in .. grey_books)
function arAuO(k, t) { const tc = twos(t), [mx, my, H] = AR_M[k], w = walkAt(tc, AR_WK[k]), o = { x: w.x, y: my, H, f: 1, look: 0.5, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}) };
  if (w.moving) Object.assign(o, { hop: w.bob, rot: w.rot, walk: w.ph });
  const eyes = tc < AR_A.plant ? 0.5 : 0.3; o.look = eyes;
  const turnT = AR_G[k], turned = tc >= turnT;
  if (turned) Object.assign(o, turnAt(tc, turnT, 1, k === 'au3' ? 1 : -1, k === 'au3' ? -0.2 : 0.6));
  if (k === 'au2') { reachPose('arUp', { ...o, x: mx }, 'r', [mx + 0.27 * H, my - 0.74 * H], 'fist', 'hang');
    return { ...o, ...act([[0, 'deadpan', 'arHug'], [AR_A.plant, 'arFed', 'arHug'], [AR_A.up, 'arFed', 'arUp'], [AR_A.glare, 'arFed', 'arUp'], [turnT, 'worried', 'arHug']], tc), look: tc >= AR_A.glare && tc < turnT ? -0.85 : o.look }; }
  return { ...o, ...act([[0, 'deadpan', 'arHug'], [AR_A.plant, 'arFed', 'arHug'], [turnT, 'worried', 'arHug']], tc), look: k === 'au1' && tc >= AR_G.peek ? 0.2 : o.look }; }
const AR_R = { au3: [['raise', AR_A.plant, { vox: false, expr: 'arFed' }], ['hmph', AR_G.hmph, { pose: 'arHug' }]], au1: [['raise', AR_A.plant + 0.04, { vox: false, expr: 'arFed' }], ['nod', AR_A.nod, { vox: false, expr: 'arFed' }]],
  au2: [['raise', AR_A.plant + 0.02, { vox: false, expr: 'arFed' }]] };
// where an author's book is: hugged (between the hands, a little up) or held up in au2's near hand (its bottom edge in her fist)
function arBookAt(k, p) { const [bw, bh] = arBookWH(k), hl = handOf(k, p, 'l'), hr = handOf(k, p, 'r'), hug = [(hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2 - bh * 0.12];
  if (k !== 'au2') return [...hug, 0]; const up = [hr[0], hr[1] - bh / 2 + 8], b = p.pose2 === 'arUp' ? (p.pb ?? 1) : p.pose === 'arUp' ? 1 - (p.pb ?? 1) : 0;
  return [lerp(hug[0], up[0], b), lerp(hug[1], up[1], b), 0.06 * b]; }
function arAuthor(c, k, t) { if (!castOn(k)) return; const tc = twos(t), p = perform(arAuO(k, t), AR_R[k], tc), [bw, bh] = arBookWH(k);
  let [bx, by, br] = arBookAt(k, p); if (k === 'au2' && tc >= AR_A.shake && tc < AR_A.shake + 0.4) br += 0.12 * Math.sin((tc - AR_A.shake) * 30) * (1 - (tc - AR_A.shake) / 0.4);
  arPaint(c, k, p, tc, 'all', ['l', 'r']); arBookFront(c, bx, by, bw, bh, AR_BOOKC[k], br, 4700 + SEED[k]); arPaint(c, k, p, tc, 'arms', ['l', 'r']); }
// Dario (desk 1) types; on "authors" he looks up at the three; on "sues" he winces; the mountain makes him jump
function arTeamO(k, t) { const tc = twos(t), [x, y, H] = AR_TM[k], o = { x, y, H, f: -1, look: 0.6, ...(CASTDEF[k].build ? { build: CASTDEF[k].build } : {}) };
  const up = AR_A.look;
  if (tc < up) return { ...o, ...busy('type', tc, k === 'dario' ? 61 : 62, H) };
  return { ...o, pose: 'hang', expr: tc < AR_A.plant ? 'raised' : tc < AR_G[k] ? 'worried' : 'shocked', look: 0.7 }; }
const AR_TR = { dario: [['raise', AR_A.look + 0.02, { vox: false }], ['worry', AR_A.plant + 0.05, { vox: false }], ['surprise', AR_G.dario, { vox: false, pose: 'whoa1' }]] };
const arTeam = (c, t) => { for (const k of ['dario']) whoR(c, k, arTeamO(k, t), t, AR_TR[k]); };
const arAuthors = (c, t) => { for (const k of ['au3', 'au1', 'au2']) arAuthor(c, k, t); };
// the grey mountain + the one copy that slides off its top on "The copies" and lands on the floor at its foot
function arMountain(c, t) { const tc = twos(t), r = arRise(tc); if (r <= 0) return; const [mx, my, mw, mh] = AR_MT;
  greyMountain(c, mx, my, mw, mh, { seed: 4300, rise: r });
  if (tc < AR_G.slide) return; const u = clamp((tc - AR_G.slide) / (AR_G.land - AR_G.slide)), x = lerp(mx + 20, 620, E(u)), y = lerp(my - mh + 10, my + 8, u * u), rot = 1.6 * u;
  c.save(); c.translate(x, y); c.rotate(tc >= AR_G.land ? 1.57 : rot); book(c, -45, 14, 90, 28, BOOK_GREY[1], { grey: true, seed: 4750 }); c.restore(); }
// (the framing check's people: positions only, no act(): chk.js declares its own top-level `act`, so act() is unusable inside ppl there)
// (a 5th field true = walking in through the frame edge: chk.js lets a walker cross the edge)
const arPplAuth = t => ['au3', 'au1', 'au2'].map(k => { const w = walkAt(twos(t), AR_WK[k]); return [...P2(w.x, AR_M[k][1], AR_M[k][2], k), w.moving]; });
const arPplAll = t => [...arPplAuth(t), P2(...AR_TM.dario, 'dario')];

// ---------- the office (block B's day office, as CONTINUITY: the brake upright, the button lit) ----------
const arOffice = (c, t, pic, far, near) => officeView(c, t, { far: cc => far && far(cc), near: cc => { arBrake(cc, t); near && near(cc); } }, { draw: pic, steam: false });

const arDate = (c, t) => swipeLabel(c, t, arWSummer[1], 120, 975, 'AUGUST 2024', { size: 40, seed: 4760 });

// ---------- the views ----------
Object.assign(VIEWS, {
  // close on the wall screen, hand-held (a clear size change from block B's two_below); nobody in frame
  claude_reads: { mv: MOVE.hand([2.9, 814, 312], { hand: 1.2 }), draw: (c, t) => arOffice(c, t, arReadPic(t)) },
  // medium-wide on the room's left half (the screen, the button, the lever, Dario at desk 1): the three walk in from the left; AUGUST 2024
  // on the bottom margin on "summer" (no word says August: the summer the suit was filed)
  authors_in: { mv: { a: [1.25, 768, 590], b: [1.25, 820, 594] }, draw: (c, t) => { arOffice(c, t, arReadPic(t), cc => arTeam(cc, t), cc => arAuthors(cc, t)); arDate(c, t); }, ppl: t => [...arPplAuth(t), P2(...AR_TM.dario, 'dario')] },
  // close (hand-held) on au2 holding up her book, au1 beside her, the lever behind
  author_close: { mv: MOVE.hand([2.7, 712, 636], { hand: 1.3 }), draw: (c, t) => arOffice(c, t, arReadPic(t), cc => arTeam(cc, t), cc => arAuthors(cc, t)), ppl: t => arPplAuth(t).filter(p => p[3] !== 'au3') },
  // the wide: the grey mountain rises behind them (the frame thumps as its last rows land)
  grey_books: { mv: { a: [1.0, 960, 540], b: [1.04, 940, 548], hits: [[AR_MT1, 4], [AR_G.land, 2]] }, draw: (c, t) => { arOffice(c, t, arReadPic(t), cc => { arMountain(cc, t); arTeam(cc, t); }, cc => arAuthors(cc, t)); arDate(c, t); }, ppl: arPplAll },
  // the dark website (an insert at page scale); the frame jolts as the padlock cracks, then eases in on the pouring books
  shadow_site: { mv: { a: [1.04, 960, 540], b: [1.1, 930, 556], hits: [[AR_CRACK, 6]] }, draw: (c, t) => arSite(c, t) },
  // top-down on desk 1; the frame jolts on the SUED stamp
  summons: { mv: { a: [1.2, 990, 560], b: [1.26, 1000, 548], hits: [[AR_SUED, 9]] }, draw: (c, t) => arDesk(c, t) } });


// ---------- sounds (block B's office bed runs under the office views; no bed of our own). One per visible action ----------
// BIG BEAT: the SUED stamp slams onto the summons at AR_SUED (~52.12 s, in the gap after "permission."): anchor 'wood-hard-hit'
// (the contact, a 5 ms attack), body 'stamp-thud' + 'impact-blow' (weight; dry, no tails), a 'quick-swoosh-accent' on the way down
// 0.1 s before; the camera jolts; the mug's clack as it lands from its hop is the only tail.
EVENT_BLOCKS.push((add, ev, S) => {
  // claude_reads: each book lands in the chat (a page flick) and a reply bubble pops; the $$$ tag drops onto the stack (a ding)
  arBK.forEach(b => { if (b + AR_FLY < V1('grey_books')) { add(b + AR_FLY, 'paper-flick', b + AR_FLY < V1('claude_reads') ? -22 : -30); add(b + AR_FLY + 0.02, 'message-pop', arLv('message-pop', b + AR_FLY < V1('claude_reads') ? -31 : -36)); } });
  add(arTAG, 'quick-swoosh-accent', -24); add(arTAG + 0.16, 'coin-ding', arLv('coin-ding', -26));
  // authors_in: their footsteps, AUGUST 2024, Dario looks up, the stamp of feet on "sues"
  for (const k of ['au2', 'au1', 'au3']) ev.push(...stepEvents(AR_WK[k].t0, AR_WK[k].t1, AR_WK[k].x1 - AR_WK[k].x0, { gain: -24 }));
  add(arWSummer[1], S.badge, -14); ev.push(...busyEvents('type', arAIn, AR_A.look, 61, { gain: -30 }));
  add(AR_A.look + 0.02, 'sweep-small', -28); add(AR_A.plant, 'wood-porch-step', -16); add(AR_A.plant + 0.02, 'sweep-small', -26); add(AR_A.plant + 0.05, 'quick-swoosh-accent', -30);
  // author_close: she lifts her book, shakes it, au1 nods, she glares at the screen
  add(AR_A.up, 'quick-swoosh-accent', -22); add(AR_A.up + 0.05, 'paper-flick', -26); add(AR_A.shake, 'paper-flick', -20); add(AR_A.nod + 0.02, 'sweep-small', -30); add(AR_A.glare, 'quick-swoosh-accent', -26);
  // grey_books: the mountain lands row by row (the last row heaviest), they turn to it, Dario jumps, au3's hmph (gap), a copy slides off
  for (let j = 0; j < AR_MTROWS; j++) { const tj = AR_MT0 + (j / AR_MTROWS) * (AR_MT1 - AR_MT0); add(tj, 'drum-impact-subtle', -28); if (j % 2 === 0) add(tj + 0.01, 'paper-page-big', -22); }
  add(AR_MT1, 'wood-plank-pile', -20);
  for (const k of ['au3', 'au1', 'au2']) add(AR_G[k], 'quick-swoosh-accent', -28); add(AR_G.au2 + 0.06, 'paper-flick', -28);
  ev.push(...reactEvents(AR_TR.dario.slice(2)).map(e => [e[0], e[1], e[2] - 6]));
  ev.push(...voxEvents([AR_R.au3[1]], 'm')); add(AR_G.hmph + 0.06, 'sweep-small', -30);
  add(AR_G.slide, 'quick-swoosh-accent', -28); add(AR_G.land, 'paper-page-big', -22); add(AR_G.land + 0.01, 'drum-impact-subtle', -26);
  // shadow_site: SHADOW LIBRARIES, the padlock cracks, the books start pouring (a flick every third book), two more tabs pop in
  ev.push(...cueEvents([{ t: arWShadow[1] }])); add(AR_CRACK, 'lock-tap', -14); add(AR_CRACK + 0.01, 'glass-break-hammer', arLv('glass-break-hammer', -36));
  add(AR_POUR, 'papers-moving', -20); for (let k = AR_POUR + 0.3; k < V1('shadow_site'); k += 0.3) add(k, 'paper-flick', -26);
  AR_TABS.forEach(x => add(x, S.badge, -18));
  // summons: the hand brings it in, slaps it down, slides it forward, lets go; THE SUED STAMP; the mug lands from its hop
  add(AR_S.in, 'quick-swoosh-accent', -22); add(AR_S.slap, PROP_SND.paper, -14); add(AR_S.slap + 0.01, 'drum-impact-subtle', -22);
  add(AR_S.push, S.slide, -16); add(AR_S.out, 'sweep-small', -26);
  add(AR_SUED - 0.1, 'quick-swoosh-accent', -16); add(AR_SUED, 'wood-hard-hit', -3); add(AR_SUED, 'stamp-thud', -6); add(AR_SUED, 'impact-blow', -10); add(AR_SUED + 0.22, 'key-single', -22);
});
