// p5_rsp.js: Part 5 block B "RSP" (the safety pledge is rewritten). Prefix rp. Aim: tension. Host off.
// Anthropic's day office (p5.js officeView, view 'city'), lever upright + RELEASE lit wherever in frame. The pledge frame is this block's own prop:
// the office's `pledge` option takes the bookcase's place and this file paints over it (the frame while it hangs, then the paler patch of wall
// it leaves behind, then the longer rewritten one). Ten views: pledge_wall, pledge_cu, checklist, pledge_down, time_page2, roadmap, realistic
// (holds the folded `kaplan` beat: the camera leaves the note and pulls to Kaplan by the empty frame on "Jared Kaplan"), quote_kaplan, runners, new_frame.
// BIG BEAT: GONE stamps onto the magazine photo of the empty wall in the pause after "gone." (RP_GONE, ~32.24 s): anchor 'wood-hard-hit' + 'stamp-thud'.

// ---------- words (all action times come from the voice) ----------
const rpW = (w, after) => wd(w, after);
const rpBrake = rpW('brake', V0('pledge_wall')), rpChange = rpW('change', rpBrake[1]), rp2023 = rpW('2023', rpChange[1]), rpAnth = rpW('Anthropic', rp2023[1]);
const rpPromise = rpW('promise', rpAnth[1]), rpNever = rpW('never', V0('pledge_cu') - 0.1), rpWithout = rpW('without', rpNever[1]);
const rpSafety = rpW('safety', V0('checklist') - 0.1), rpMeasures = rpW('measures', rpSafety[1]), rpGood = rpW('good', rpMeasures[1]), rpEnough = rpW('enough', rpGood[1]);
const rpLate = rpW('late', T('a5_rsp', 'In late February') - 0.05), rpFeb = rpW('February', rpLate[1]);
const rpPromise2 = rpW('promise', V0('time_page2') - 0.2), rpGone = rpW('gone', rpPromise2[1]);
const rpAnth2 = rpW('Anthropic', V0('roadmap')), rpPublic = rpW('public', rpAnth2[1]), rpSafety2 = rpW('safety', rpPublic[1]), rpRoadmaps = rpW('roadmaps', rpSafety2[1]);
const rpRegular = rpW('regular', rpRoadmaps[1]), rpRisk = rpW('risk', rpRegular[1]), rpReports = rpW('reports', rpRisk[1]);
const rpMore = rpW('more', V0('realistic') - 0.1), rpReal = rpW('realistic', rpMore[1]), rpCo = rpW('Co', rpReal[1]), rpJared = rpW('Jared', rpCo[1]), rpKap = rpW('Kaplan', rpJared[1]), rpSays = rpW('says', rpKap[1]);
const rpWouldnt = rpW("wouldn't", V0('quote_kaplan') - 0.1), rpHelp = rpW('help', rpWouldnt[1]), rpAnyone = rpW('anyone', rpHelp[1]);
const rpKeep = rpW('keep', V0('runners') - 0.1), rpIsnt = rpW("isn't", V0('new_frame') - 0.1), rpU = rpW('U', rpIsnt[1]), rpTurnW = rpW('turn', rpU[1]);

// ---------- timings ----------
const RP_PULSE = rpBrake[1] + 0.02, RP_RATTLE = rpChange[1] + 0.04, RP_2023 = rp2023[1], RP_SIGN = rpAnth[1] + 0.1, RP_GLINT = rpPromise[2] + 0.06;
const RP_UL = rpNever[1] + 0.07, RP_CIRC = rpWithout[1] + 0.05;                                       // pledge_cu: underline the first line, loop SAFEGUARDS
const RP_TICK1 = rpMeasures[1] + 0.02, RP_TICK2 = rpGood[1] + 0.03, RP_UNLOCK = rpEnough[2] + 0.05;   // checklist: two ticks, the padlock springs
const RP_DATE = T('a5_rsp', 'In late February'), RP_DN = { in: V0('pledge_down') + 0.03, grip: rpLate[1] + 0.06, lift: rpFeb[1] + 0.08 };   // the frame comes off
const RP_MAGIN = V0('time_page2') + 0.02, RP_TTAG = RP_MAGIN + 0.2, RP_MCIRC = rpPromise2[1] + 0.04, RP_GONE = rpGone[2] + 0.04;   // GONE lands in the pause
const RP_GONE_T0 = RP_GONE - 0.12, RP_FLUT = RP_GONE + 0.75;                                          // the stamp drops from 2.2x over 0.12 s; the page's corner flutters
const RP_ATAG = rpAnth2[1] + 0.02, RP_S1 = { in: V0('roadmap') + 0.02, land: V0('roadmap') + 0.28 }, RP_PATH = rpRoadmaps[1] + 0.02;
const RP_S2 = { in: rpRegular[1] + 0.02, land: rpRisk[1] + 0.03 }, RP_BARS = rpReports[1] + 0.02, RP_BEHIND = rpReports[2] + 0.35;
const RP_NOTE = rpMore[1] + 0.02, RP_SAYS = rpReal[1] + 0.12, RP_SAYS_OUT = rpCo[1] - 0.2;
const RP_PAN0 = rpCo[1], RP_PAN1 = rpKap[2] - 0.05, RP_NAME = rpJared[1] + 0.03, RP_ROLE = RP_NAME + 0.18, RP_KTURN = rpKap[1] + 0.02, RP_SHRUG = rpSays[1] + 0.06;
const RP_CIN = V0('quote_kaplan') + 0.02, RP_CLAND = RP_CIN + 0.2, RP_L1 = RP_CIN + 0.04, RP_L2 = RP_CIN + 0.14, RP_UNDER = RP_CIN + 0.23;   // preview fix 1 Dec: typed in ~0.35 s so the finished card holds 1.5 s (was 0.5 s)
const RP_RUN0 = V0('runners') - 0.35, RP_KEEP = rpKeep[1];
const RP_NF = { in: V0('new_frame') + 0.05, land: rpU[1] + 0.02 }, RP_LET = RP_NF.land + 0.16, RP_CUE = rpTurnW[1] + 0.02, RP_SHAKE = rpIsnt[1] + 0.02, RP_NOD = rpTurnW[2] + 0.1;
const rpLv = (f, at) => at - (SFX_LUFS[f] ?? -20);                                                    // a sound levelled by its measured loudness

// ---------- the camera inside a view (realistic + pledge_wall hold, then move on the words): keys [[t, z, fx, fy], ...] ----------
// The view's mv is { a: first key, b: last key } (so chk.js sees the real start and end framings); draw() corrects the kit's eased
// in-between to these keys (the world is redrawn through the key framing; the counter and overlays stay where they are on screen).
function rpKey(keys, t) { if (t <= keys[0][0]) return keys[0].slice(1); for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, ...a] = keys[i - 1], [t1, ...b] = keys[i], u = E((t - t0) / (t1 - t0)); return a.map((v, j) => lerp(v, b[j], u)); } return keys[keys.length - 1].slice(1); }
const rpCamDraw = (id, keys, fn) => (c, t) => { const k = shotCam(VIEWS[id].mv, VW(id), t), [z, fx, fy] = rpKey(keys, t);
  c.save(); c.translate(k.fx, k.fy); c.scale(z / k.z, z / k.z); c.translate(-fx, -fy); fn(c, t); c.restore(); };
// is a person [x, y, H] inside the key framing at t (for ppl: a person the real camera does not show is not listed)
const rpSeen = (keys, t, [x, y, H]) => { const [z, fx, fy] = rpKey(keys, t), hw = W / 2 / z, hh = H / 2 / z; return x + 0.24 * H > fx - hw && x - 0.24 * H < fx + hw && y > fy - hh && y - 1.03 * H < fy + hh; };

// ---------- the pledge frame (own prop), the patch it leaves, the nail ----------
const RP_OLD = [1170, 250, 280, 380], RP_NEW = [1170, 196, 280, 440], RP_NAIL = [1310, 172];
const RP_PATCH = hexMix(PT.mint, '#FFFFFF', 0.42);
// the faded patch the frame leaves: slightly paler hatched wallpaper, a soft darker dust line on all four sides, the nail, a faint shadow under it (one function for every view of the wall)
const RP_PBOX = [1162, 238, 296, 394];
function rpPatch(c) { const [x, y, w, h] = RP_PBOX, dust = hexMix(PT.mint, PB.ink, 0.28);
  c.save(); c.fillStyle = RP_PATCH; c.beginPath(); wobble(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], 5031, 1.2); c.fill(); c.clip();
  hair(c, q => { for (let i = -8; i < 24; i++) { q.moveTo(x - 10 + i * 16, y + h + 10); q.lineTo(x + 130 + i * 16, y - 10); } }, 5033, { lw: 2, ink: hexMix(PT.mint, PB.ink, 0.12) });   // hatching
  c.restore();
  c.save(); c.globalAlpha = 0.55; mshape(c, q => { wobble(q, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], 5034, 1.6); }, null, { seed: 5034, lw: 3.4, ink: dust }); c.restore();   // dust line
  c.save(); c.globalAlpha = 0.4; hair(c, q => { q.moveTo(x + 8, y + h + 7); q.lineTo(x + w - 8, y + h + 7); q.moveTo(x + 24, y + h + 13); q.lineTo(x + w - 30, y + h + 13); }, 5035, { lw: 4, ink: PT.slate }); c.restore();   // shadow line
  c.save(); c.globalAlpha = 0.35; hair(c, q => { q.moveTo(RP_NAIL[0], RP_NAIL[1] + 8); q.lineTo(RP_NAIL[0] + 2, y); }, 5036, { lw: 2.4, ink: dust }); c.restore();
  mshape(c, q => q.arc(RP_NAIL[0], RP_NAIL[1], 6, 0, 7), PT.steelDk, { seed: 5032, dx: 1, dy: 1, lw: 2.4 }); }
function rpFrame(c, t, fr, kind, dy = 0, o = {}) { const [x, y0, w, h] = fr, y = y0 + dy, sd = kind === 'old' ? 5040 : 5060;
  if (!dy) mshape(c, q => { q.moveTo(x + 46, y - 14); q.lineTo(RP_NAIL[0], RP_NAIL[1]); q.lineTo(x + w - 46, y - 14); }, null, { seed: sd + 9, lw: 2.4 });   // the wire on the nail
  mshape(c, q => q.rect(x - 14, y - 14, w + 28, h + 28), PT.woodDk, { seed: sd });
  mshape(c, q => q.rect(x, y, w, h), PT.cream, { seed: sd + 1, dx: 3, dy: 2 });
  mtext(c, 'OUR PLEDGE', x + w / 2, y + 50, 32, null, { seed: sd + 2 });
  const sig = kind === 'old' ? since(t, RP_SIGN, 0.8) : 1;
  if (kind === 'old') { mtext(c, 'NO TRAINING WITHOUT', x + w / 2, y + 106, 23, PB.ink, { seed: sd + 3 }); mtext(c, 'SAFEGUARDS FIRST', x + w / 2, y + 138, 23, PB.ink, { seed: sd + 4 });
    hair(c, q => { for (let i = 0; i < 5; i++) { const ly = y + 186 + i * 30; q.moveTo(x + 30, ly); q.lineTo(x + w - 30 - (i === 4 ? 90 : (i * 37) % 40), ly); } }, sd + 5, { lw: 3, ink: PT.slate }); }
  else hair(c, q => { for (let i = 0; i < 13; i++) { const ly = y + 86 + i * 22; q.moveTo(x + 26, ly); q.lineTo(x + w - 26 - (i === 12 ? 110 : (i * 29) % 46), ly); } }, sd + 5, { lw: 2.6, ink: PT.slate });
  if (sig > 0) { const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; P.push([x + w * (0.5 + 0.38 * u), y + h - 34 - Math.abs(Math.sin(u * 17)) * 16]); } strokePart(c, P, sig, PB.ink, 3); }
  if (o.glint != null) { const d = t - o.glint; if (d > 0 && d < 0.5) { const gx = x - 80 + (w + 160) * (d / 0.5); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.globalAlpha = 0.55; c.fillStyle = '#FFFFFF';
      c.beginPath(); c.moveTo(gx, y); c.lineTo(gx + 46, y); c.lineTo(gx - 34, y + h); c.lineTo(gx - 80, y + h); c.closePath(); c.fill(); c.restore(); } } }
// an arm reaching in from off-frame (p4_authors.js arTopArm, copied): hand at (hx, hy), the arm runs off along ang; 'grip' or 'flat'
const RP_ARM = { top: '#7E8794', skin: '#E0A27E' };
function rpArm(c, hx, hy, ang, shape, seed, side = 1) { const P = RP_ARM, ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, fx = -ux, fy = -uy, wx = hx + ux * 36, wy = hy + uy * 36, L = 1300, w0 = 40, w1 = 54;
  mshape(c, q => { q.moveTo(wx + nx * w0, wy + ny * w0); q.lineTo(wx + ux * L + nx * w1, wy + uy * L + ny * w1); q.lineTo(wx + ux * L - nx * w1, wy + uy * L - ny * w1); q.lineTo(wx - nx * w0, wy - ny * w0); q.closePath(); }, P.top, { seed, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => { q.moveTo(wx + ux * 14 + nx * w0, wy + uy * 14 + ny * w0); q.lineTo(wx + ux * 14 - nx * w0, wy + uy * 14 - ny * w0); }, null, { seed: seed + 1, lw: 2.4 });
  const fing = (d, len, i) => { const bx = hx + fx * 22 + nx * d, by = hy + fy * 22 + ny * d; mshape(c, q => capsule(q, bx, by, bx + fx * len, by + fy * len, 8, 7), P.skin, { seed: seed + 5 + i, dx: 1, dy: 1, lw: 2.4 }); };
  if (shape === 'flat') [-21, -7, 7, 21].forEach((d, i) => fing(d, [34, 42, 40, 30][i], i));
  if (shape === 'grip') [-18, -6, 6, 18].forEach((d, i) => fing(d, [16, 20, 20, 14][i], i));
  mshape(c, q => q.ellipse(hx, hy, 40, 34, ang, 0, 7), P.skin, { seed: seed + 2, dx: 1, dy: 1, lw: 3 });
  mshape(c, q => q.ellipse(hx + nx * 32 * side + fx * 6, hy + ny * 32 * side + fy * 6, 15, 10, ang + 0.5 * side, 0, 7), P.skin, { seed: seed + 3, dx: 1, dy: 1, lw: 2.4 }); }
// two hands holding a frame by its sides at height gy: they slide in along their arms (p 0..1), hold, then slide out (q 0..1)
const RP_AL = -1.8, RP_AR = -1.4;   // preview fix 1 Dec: the right arm nearer the vertical (it passed the counter as the frame lifted)
function rpHands(c, fr, dy, gy, pin, pout, shape = 'grip') { const [x, , w] = fr, off = (1 - pin + pout) * 520; if (pin <= 0 || pout >= 1) return;
  rpArm(c, x - 22 + Math.cos(RP_AL) * off, gy + dy + Math.sin(RP_AL) * off, RP_AL, shape, 5080, -1);
  rpArm(c, x + w + 22 + Math.cos(RP_AR) * off, gy + dy + Math.sin(RP_AR) * off, RP_AR, shape, 5090, 1); }
const rpOldDy = t => t < RP_DN.lift ? 0 : -E((t - RP_DN.lift) / 0.5) * 700;
const rpNewDy = t => t < RP_NF.in ? -760 : t < RP_NF.land ? -760 * (1 - E((t - RP_NF.in) / (RP_NF.land - RP_NF.in))) : 5 * Math.exp(-12 * (t - RP_NF.land)) * Math.sin(34 * (t - RP_NF.land));
// the wall: the frame while it hangs, the patch after, the new frame on "U-turn"
function rpWall(c, t, view) { rpPatch(c);
  if (t < RP_DN.lift + 0.6) { const dy = rpOldDy(t); rpFrame(c, t, RP_OLD, 'old', dy, { glint: RP_GLINT });
    if (view === 'pledge_down') rpHands(c, RP_OLD, dy, 350, E((t - RP_DN.in) / (RP_DN.grip - RP_DN.in)), 0); }
  if (t >= RP_NF.in) { const dy = rpNewDy(t); rpFrame(c, t, RP_NEW, 'new', t >= RP_NF.land ? 0 : dy);
    if (view === 'new_frame') rpHands(c, RP_NEW, t >= RP_NF.land ? 0 : dy, 330, 1, E((t - RP_LET) / 0.35), t < RP_LET ? 'grip' : 'flat'); } }

// ---------- the brake (lever upright, RELEASE lit) with its checklist board and padlock ----------
const RP_HOOK = [930, 690], RP_BD = [808, 714, 244, 124];
const rpRattle = t => { const d = t - RP_RATTLE; return d < 0 || d > 0.8 ? 0 : 0.022 * Math.exp(-6 * d) * Math.sin(34 * d); };
const rpSwing = t => { const d = t - RP_RATTLE; return d < 0 || d > 1.6 ? 0 : 0.07 * Math.exp(-3.5 * d) * Math.sin(11 * d); };
function rpBoard(c, t) { const [bx, by, bw, bh] = RP_BD, a = rpSwing(t); c.save(); c.translate(...RP_HOOK); c.rotate(a); c.translate(-RP_HOOK[0], -RP_HOOK[1]);
  mshape(c, q => { q.moveTo(bx + 30, by); q.lineTo(...RP_HOOK); q.lineTo(bx + bw - 30, by); }, null, { seed: 5101, lw: 2.4 });
  mshape(c, q => q.rect(bx, by, bw, bh), '#FFFDF6', { seed: 5102, dx: 2, dy: 1, lw: 3 });
  checklist(c, t, bx + 14, by + 50, [{ t: -100, text: 'SAFETY MEASURES', mark: 'tick', mt: RP_TICK1 }, { t: -100, text: 'GOOD ENOUGH', mark: 'tick', mt: RP_TICK2 }], { size: 23, gap: 1.6 });
  // the padlock under the board (its shackle through the board's lower edge, a chain to the lever's base): it springs open on the unlock
  const op = since(t, RP_UNLOCK, 0.14), lx = bx + bw / 2, ly = by + bh + 26, tl = op > 0 ? 0.25 * E(op) : 0;
  c.save(); c.translate(lx, ly); c.rotate(tl);
  mshape(c, q => { q.moveTo(-11, -4); q.lineTo(-11, -20 - 12 * op); q.arc(0, -20 - 12 * op, 11, Math.PI, 0); q.lineTo(11, -20 - 12 * op + (op > 0.5 ? -6 : 16)); }, null, { seed: 5103, lw: 5 });
  mshape(c, q => rrect(q, -20, -6, 40, 32, 6), op > 0 ? PB.marigold : '#8C8C96', { seed: 5104, dx: 1, dy: 1, lw: 2.6 });
  mshape(c, q => q.arc(0, 8, 4, 0, 7), PB.ink, { seed: 5105, dx: 0, dy: 0, lw: 1.6 }); c.restore();
  if (op <= 0) mshape(c, q => { q.moveTo(lx, ly + 26); q.lineTo(lx, 902); }, null, { seed: 5106, lw: 3, col: '#8C8C96' });
  c.restore(); }
function rpBrakeDraw(c, t) { const tc = twos(t), d = t - RP_PULSE; releasePedestal(c, ...BRK.button, 0.9 + 0.1 * Math.sin(tc * 5));
  if (d > 0 && d < 0.6) { c.save(); c.globalAlpha = 0.5 * (1 - d / 0.6); c.strokeStyle = '#5BD38A'; c.lineWidth = 6; c.beginPath(); c.arc(BRK.button[0], BRK.button[1] - 232, 44 + d * 140, 0, 7); c.stroke(); c.restore(); }
  lever(c, ...BRK.lever, rpRattle(tc), { L: BRK.L }); rpBoard(c, tc); }

// ---------- the whiteboard: SAFETY ROADMAP + RISK REPORTS pinned up, the MORE REALISTIC note below ----------
const RP_SH1 = [578, 230, 190, 232], RP_SH2 = [784, 258, 190, 214], RP_NT = [775, 498, 118, 100]; // fix 1 Dec: RISK REPORTS pinned lower and shorter (was 784,230 190x232), clear of the counter in runners
function rpPin(c, t, t0, x, y, sd) { if (t < t0) return; const k = pop(clamp((t - t0) / 0.2)); c.save(); c.translate(x, y); c.scale(k, k); mshape(c, q => q.arc(0, 0, 10, 0, 7), PB.coral, { seed: sd, dx: 1, dy: 1, lw: 2.4 }); c.restore(); }
// a sheet that swings in from below the frame along an arc and lands on its spot at `land`
function rpSheetAt(sh, s, t) { const [x, y] = sh, p = clamp((t - s.in) / (s.land - s.in)); if (t < s.in) return null; const [hx, hy, r] = handOver(t, s.in, s.land - s.in, [x + 60, y + 520], [x, y], 90); return [hx, hy, p < 1 ? r * 2 : 0]; }
function rpSheet1(c, t) { const at_ = rpSheetAt(RP_SH1, RP_S1, t); if (!at_) return; const [x, y, r] = at_, [, , w, h] = RP_SH1;
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(r); c.translate(-w / 2, -h / 2);
  mshape(c, q => q.rect(0, 0, w, h), '#FFFFFF', { seed: 5121, dx: 2, dy: 1, lw: 3 });
  mtext(c, 'SAFETY', w / 2, 40, 28, PB.teal, { seed: 5122 }); mtext(c, 'ROADMAP', w / 2, 72, 28, PB.teal, { seed: 5123 });
  const P = densify([[24, 200], [70, 170], [52, 136], [110, 118], [150, 150], [166, 104]], 8), p = since(t, RP_PATH, 0.5);   // a winding road with milestones and a flag
  if (p > 0) { c.save(); c.setLineDash([10, 8]); strokePart(c, P, E(p), PB.ink, 4); c.restore(); [[24, 200], [52, 136], [150, 150]].forEach(([mx, my], i) => { if (p > 0.25 + i * 0.25) mshape(c, q => q.arc(mx, my, 8, 0, 7), PB.marigold, { seed: 5124 + i, dx: 1, dy: 1, lw: 2.4 }); }); }
  popIn(c, t, RP_PATH + 0.45, 166, 104, cc => { mshape(cc, q => { q.moveTo(0, 0); q.lineTo(0, -46); }, null, { seed: 5128, lw: 3 }); mshape(cc, q => { q.moveTo(0, -46); q.lineTo(30, -36); q.lineTo(0, -26); q.closePath(); }, PB.coral, { seed: 5129, dx: 1, dy: 1, lw: 2.4 }); });
  c.restore(); if (t >= RP_S1.land) rpPin(c, t, RP_S1.land, x + w / 2, y + 12, 5130); }
function rpSheet2(c, t) { const at_ = rpSheetAt(RP_SH2, RP_S2, t); if (!at_) return; const [x, y, r] = at_, [, , w, h] = RP_SH2;
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(r); c.translate(-w / 2, -h / 2);
  const bh = t >= RP_BEHIND ? E((t - RP_BEHIND) / 0.25) : 0;                                           // a second report peeks out behind ("regular")
  if (bh > 0) mshape(c, q => q.rect(10 + 8 * bh, 10 + 8 * bh, w, h), '#F4F1EA', { seed: 5140, dx: 2, dy: 1, lw: 2.6 });
  mshape(c, q => q.rect(0, 0, w, h), '#FFFFFF', { seed: 5141, dx: 2, dy: 1, lw: 3 });
  mtext(c, 'RISK', w / 2, 40, 28, PB.coral, { seed: 5142 }); mtext(c, 'REPORTS', w / 2, 72, 28, PB.coral, { seed: 5143 });
  [[34, 0.45, PB.teal], [80, 0.75, PB.marigold], [126, 0.35, PB.coral]].forEach(([bx, hh, col], i) => { const g = pop(clamp((t - RP_BARS - i * 0.12) / 0.3)); if (g <= 0) return; const H = 96 * hh * g;
    mshape(c, q => q.rect(bx, 206 - H, 32, H), col, { seed: 5144 + i, dx: 1, dy: 1, lw: 2.4 }); });
  mshape(c, q => { q.moveTo(22, 208); q.lineTo(w - 18, 208); }, null, { seed: 5148, lw: 2.6 });
  c.restore(); if (t >= RP_S2.land) rpPin(c, t, RP_S2.land, x + w / 2, y + 12, 5149); }
function rpNote(c, t) { if (t < RP_NOTE) return; const [x, y, w, h] = RP_NT, d = t - RP_NOTE, s = d < 0.1 ? lerp(1.5, 1, ease(d / 0.1)) : kick(d - 0.1);
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(-0.04); c.scale(s, s); c.translate(-w / 2, -h / 2);
  mshape(c, q => q.rect(0, 0, w, h), '#FFE89A', { seed: 5151, dx: 2, dy: 1, lw: 2.6 });
  writeOn(c, t, RP_NOTE + 0.05, 'MORE', w / 2, 44, 26, PB.ink, { rate: 30, seed: 5152 }); writeOn(c, t, rpReal[1], 'REALISTIC', w / 2, 78, 22, PB.ink, { rate: 30, seed: 5153 });
  c.restore(); rpPin(c, t, RP_NOTE + 0.08, x + w / 2, y + 8, 5154); }

// ---------- the window: a running track in front of the city; runners stream past while the competitors "keep going" ----------
const RP_WIN = [150, 230, 320, 270], RP_TRK = 440;
const RP_RUNC = [[PB.coral, '#E0A27E'], [PB.teal, '#8D5A3B'], [PB.marigold, '#F2CDB0'], [PB.lavender, '#C68A5E'], [PB.mint, '#F5CBA7'], ['#2F4A7A', '#B87452'], [PB.coral, '#F0C6A8']];
const rpRunX = (i, t) => 100 + (t - (RP_RUN0 + i * 0.45 + (i % 3) * 0.06)) * 360;
function rpRunner(c, x, y, H, ph, top, skin, sd) { const hip = [x - 0.03 * H, y - 0.45 * H], sh = [x + 0.05 * H, y - 0.76 * H], sw = Math.sin(ph);
  const limb = (a, b, s2) => mshape(c, q => { q.moveTo(...a); q.lineTo(...b); }, null, { seed: s2, lw: 3.4 });
  limb(sh, [sh[0] - 0.2 * H * sw, sh[1] + 0.2 * H], sd + 1); limb(hip, [hip[0] + 0.28 * H * sw, y - 0.02 * H], sd + 2); limb(hip, [hip[0] - 0.28 * H * sw, y - 0.06 * H], sd + 3);
  mshape(c, q => capsule(q, hip[0], hip[1], sh[0], sh[1], 0.09 * H, 0.1 * H), top, { seed: sd + 4, dx: 1, dy: 1, lw: 2.4 });
  limb(sh, [sh[0] + 0.2 * H * sw, sh[1] + 0.18 * H], sd + 5);
  mshape(c, q => q.arc(sh[0] + 0.04 * H, sh[1] - 0.15 * H, 0.11 * H, 0, 7), skin, { seed: sd + 6, dx: 1, dy: 1, lw: 2.4 }); }
function rpWindow(c, t, runners) { const [x, y, w, h] = RP_WIN; c.save(); c.beginPath(); c.rect(x + 3, y + 8, w - 6, h - 11); c.clip();
  mshape(c, q => q.rect(x, RP_TRK, w, y + h - RP_TRK), '#D98B6A', { seed: 5161, dx: 2, dy: 1, lw: 2.4 });
  hair(c, q => { q.moveTo(x, RP_TRK + 22); q.lineTo(x + w, RP_TRK + 22); q.moveTo(x, RP_TRK + 44); q.lineTo(x + w, RP_TRK + 44); }, 5162, { lw: 2.6, ink: '#FFFFFF' });
  if (runners) { const tc = twos(t); RP_RUNC.forEach(([top, skin], i) => { const rx = rpRunX(i, tc); if (rx < x - 40 || rx > x + w + 40) return; rpRunner(c, rx, RP_TRK + 30 + (i % 2) * 22, 62, rx / 22, top, skin, 5170 + i * 10); }); }
  c.restore(); mshape(c, q => { q.moveTo(x + w / 2, y); q.lineTo(x + w / 2, y + h); q.moveTo(x, y + h / 2); q.lineTo(x + w, y + h / 2); }, null, { seed: 151 }); }

// ---------- Jared Kaplan (p5.js `kaplan`, silent, generic): beside the empty frame, in front of desk 2 ----------
const RP_K = [1565, 880, 430];   // preview fix 1 Dec: 925 -> 880 (feet always below the frame), so he sits higher in his framings, cut below the chest
const rpKBase = () => ({ x: RP_K[0], y: RP_K[1], H: RP_K[2], f: -1 });
const RP_KR1 = [['raise', RP_KTURN + 0.04, { vox: false }]];
const rpK1 = t => { const tc = twos(t); return { ...rpKBase(), ...act([[0, 'deadpan', 'hang'], [RP_SHRUG, 'sympathetic', 'shrug']], tc), look: snapTo(0.7, 0, tc, RP_KTURN) }; };
const RP_KR2 = [['shake', RP_SHAKE], ['nod', RP_NOD, { pose: 'present', vox: 'vox-mmhmm' }]];
const rpK2 = t => { const tc = twos(t); return { ...rpKBase(), ...act([[0, 'smirk', 'hang']], tc), look: tc >= RP_NF.land + 0.1 && tc < RP_NOD ? 0.8 : 0 }; };

// ---------- the office ----------
const RP_OFF = { pledge: 'OUR PLEDGE', board: false, steam: false };
// preview fix 1 Dec: p5.js officeView writes the ANTHROPIC wall sign at 1680,302, under the counter ring and on the frame edge in this block's
// framings. This block repaints that patch of wall (the office's back layer + this block's wall props, clipped to the sign's box) and hangs the
// name as a plate over the door instead (in the far layer, so the hands pass in front of it).
const RP_SIGN_BOX = [1540, 244, 304, 74], RP_PLATE = [1513, 333, 144, 30];
function rpPlate(c) { const [x, y, w, h] = RP_PLATE; mshape(c, q => q.rect(x, y, w, h), '#FFFDF6', { seed: 5401, dx: 1, dy: 1, lw: 2.6 });
  mtext(c, 'ANTHROPIC', x + w / 2, y + h / 2 + 9, 24, PB.teal, { seed: 5402 }); }
function rpUnsign(c, t, view) { const [x, y, w, h] = RP_SIGN_BOX; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  PLACES.office.back(c, t, placeO({ ...OFFO2, ...RP_OFF }, {})); rpWall(c, t, view); c.restore(); }
function rpOffice(c, t, view, o = {}) {
  officeView(c, t, { far: cc => { rpPlate(cc); rpWindow(cc, t, view === 'runners'); rpWall(cc, t, view); rpSheet1(cc, t); rpSheet2(cc, t); rpNote(cc, t); },
    near: cc => { rpBrakeDraw(cc, t); if (o.kap) whoR(cc, 'kaplan', o.kap(t), t, o.kapR || []); } }, RP_OFF); rpUnsign(c, t, view); }

// ---------- the desk top: the magazine page (TIME, no masthead), the GONE stamp, Kaplan's quote card ----------
const RP_MAG = [680, 206, 480, 668];
function rpMag(c, t) { const [x0, y, w, h] = RP_MAG, x = x0 + (1 - snapOut(clamp((t - RP_MAGIN) / 0.3))) * 1100, fl = t > RP_FLUT && t < RP_FLUT + 0.5 ? 14 * Math.sin((t - RP_FLUT) * 20) * (1 - (t - RP_FLUT) / 0.5) : 0;
  c.save(); c.translate(x, y); c.rotate((x - x0) * 0.0002);
  mshape(c, q => { q.moveTo(0, 0); q.lineTo(w, 0); q.lineTo(w, h - 40 + fl); q.lineTo(w - 40, h); q.lineTo(0, h); q.closePath(); }, '#FFFFFF', { seed: 5201, dx: 2, dy: 1, lw: 3 });
  mshape(c, q => q.rect(0, 0, w, 42), PB.coral, { seed: 5202, dx: 2, dy: 1, lw: 2.6 });                                       // a plain colour band (no masthead)
  hair(c, q => { q.moveTo(30, 92); q.lineTo(400, 92); q.moveTo(30, 126); q.lineTo(300, 126); }, 5203, { lw: 11, ink: PB.ink });   // headline scribble
  mshape(c, q => q.rect(30, 160, w - 60, 250), PT.mint, { seed: 5204, dx: 2, dy: 1, lw: 2.6 });                                // the photo: the office wall, a paler patch where the frame hung
  c.save(); c.fillStyle = RP_PATCH; c.fillRect(170, 200, 140, 180); c.restore(); mshape(c, q => q.arc(240, 186, 5, 0, 7), PT.steelDk, { seed: 5205, dx: 0, dy: 0, lw: 2 });
  mshape(c, q => { q.moveTo(70, 410); q.lineTo(70, 330); }, null, { seed: 5206, lw: 4 }); mshape(c, q => q.arc(70, 324, 14, 0, 7), PB.coral, { seed: 5207, dx: 1, dy: 1, lw: 2.4 });   // the lever's knob, in the photo
  hair(c, q => { for (let i = 0; i < 8; i++) { const ly = 448 + i * 24; q.moveTo(30, ly); q.lineTo(220 - (i * 17) % 40, ly); q.moveTo(250, ly); q.lineTo(450 - (i * 23) % 50, ly); } }, 5208, { lw: 2.6, ink: PT.slate });
  c.restore(); }
const RP_CARD = [670, 330, 520, 420];
function rpCard(c, t) { const d = t - RP_CIN; if (d < 0) return; const [cx, cy, w, h] = RP_CARD, off = (1 - snapOut(clamp(d / 0.2))) * 900, rot = -0.02 + 0.04 * (1 - clamp(d / 0.2));
  c.save(); c.translate(cx + w / 2 + off, cy + h / 2); c.rotate(rot); c.translate(-w / 2, -h / 2);
  mshape(c, q => q.rect(0, 0, w, h), '#FFFDF6', { seed: 5221, dx: 3, dy: 2, lw: 3.4 });
  mshape(c, q => q.rect(0, 0, w, 48), PB.teal, { seed: 5222, dx: 2, dy: 1, lw: 3 });
  c.save(); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(28 + i * 26, 24, 7, 0, 7); c.fill(); } c.restore();
  const LX = 36; writeOn(c, t, RP_L1, "WOULDN'T ACTUALLY", LX, 136, 44, null, { rate: 120, align: 'left', seed: 5223 });
  writeOn(c, t, RP_L2, 'HELP ANYONE', LX, 214, 58, PB.coral, { rate: 120, align: 'left', seed: 5224 });
  if (t >= RP_UNDER) underlineOn(c, t, RP_UNDER, LX - 4, LX + textW(c, 'HELP ANYONE', 58) + 8, 232, { col: PB.coral, lw: 7, seed: 5225, dur: 0.12 });
  mtext(c, 'JARED KAPLAN', LX, 318, 30, null, { align: 'left', seed: 5226 }); mtext(c, 'TIME, FEBRUARY 2026', LX, 362, 26, PT.slate, { align: 'left', seed: 5227 });
  c.restore(); }
const rpDesk = (c, t, o = {}) => { deskTop(c, WOOD, 5200); rpMag(c, t);
  if (o.gone !== false) stamp(c, t, RP_GONE_T0, RP_MAG[0] + 240, RP_MAG[1] + 290, 'GONE', { size: 74, col: PB.coral, rot: -0.12, seed: 5210 });
  if (o.card) rpCard(c, t); };

// ---------- the views ----------
const RP_WALLK = [[V0('pledge_wall'), 1.5, 1155, 515], [rpChange[2] + 0.05, 1.53, 1158, 512],   // preview fix 1 Dec: opens wide on the brake AND the pledge (was 3 s on the lever alone, RELEASE clipped)
                   [RP_2023 - 0.05, 1.9, 1300, 442], [V1('pledge_wall'), 1.95, 1300, 440]];
const RP_REALK = [[V0('realistic'), 3.2, 830, 545], [RP_PAN0, 3.26, 832, 545], [RP_PAN1, 1.71, 1275, 470], [V1('realistic'), 1.71, 1275, 470]]   // preview fix 1 Dec: Kaplan framed higher (the sign is now a door plate)   // main chat 1 Dec: fy 470 -> 440, the office's ANTHROPIC wall sign clear of the counter;
const RP_KAP = P2(...RP_K, 'kaplan');
Object.assign(VIEWS, {
  // medium on the brake (lever + RELEASE + its checklist board), the frame at the right; the button pulses on "brake", the lever shudders on
  // "change" (its board swings); 2023 on "In 2023"; the camera moves onto the frame; its signature writes on as "Anthropic made a promise"; a glint
  pledge_wall: { mv: { a: RP_WALLK[0].slice(1), b: RP_WALLK[3].slice(1) }, ppl: () => [],
    draw: rpCamDraw('pledge_wall', RP_WALLK, (c, t) => { rpOffice(c, t, 'pledge_wall'); swipeLabel(c, t, RP_2023, 1012, 420, '2023', { size: 34, seed: 5301 }); }) },
  // close on the frame's first line (hand-held): a coral underline on "never train", a loop round SAFEGUARDS on "without"
  pledge_cu: { mv: MOVE.hand([3.0, 1190, 380], { hand: 1.1 }), ppl: () => [],
    draw: (c, t) => { rpOffice(c, t, 'pledge_cu'); const [x, y, w] = RP_OLD;
      underlineOn(c, t, RP_UL, x + w / 2 - textW(c, 'NO TRAINING WITHOUT', 23) / 2 - 4, x + w / 2 + textW(c, 'NO TRAINING WITHOUT', 23) / 2 + 4, y + 116, { col: PB.coral, lw: 5, seed: 5302 });
      circleOn(c, t, RP_CIRC, x + w / 2, y + 130, textW(c, 'SAFEGUARDS FIRST', 23) / 2 + 16, 20, { lw: 4, seed: 5303 }); } },
  // insert on the board hanging on the lever: SAFETY MEASURES ticks, GOOD ENOUGH ticks, then the padlock springs open (a small jolt)
  checklist: { mv: { a: [2.7, 860, 720], b: [2.78, 860, 716], hits: [[RP_UNLOCK + 0.05, 3]] }, ppl: () => [], draw: (c, t) => rpOffice(c, t, 'checklist') },
  // medium (hand-held): LATE FEBRUARY 2026 on the clean whiteboard; two hands reach in, grip the frame and lift it off the wall: a paler patch and the nail are left
  pledge_down: { mv: MOVE.hand([1.6, 1238, 470], { hand: 1.2 }), ppl: () => [],
    draw: (c, t) => { rpOffice(c, t, 'pledge_down'); swipeLabel(c, t, RP_DATE, 690, 300, 'LATE FEBRUARY 2026', { size: 30, seed: 5304 }); } },
  // the office desk top: a magazine page slides in (TIME tag); a loop round its photo of the empty wall on "promise"; GONE stamps on in the pause (BIG BEAT)
  time_page2: { mv: { a: [1.42, 960, 540], b: [1.47, 960, 540], hits: [[RP_GONE, 10]] }, ppl: () => [],
    draw: (c, t) => { rpDesk(c, t); circleOn(c, t, RP_MCIRC, RP_MAG[0] + 240, RP_MAG[1] + 290, 120, 112, { lw: 6, seed: 5305 });
      arrowTag(c, t, RP_TTAG, [1330, 470], [RP_MAG[0] + RP_MAG[2] + 8, 392], 'TIME', { size: 40, seed: 5306 }); } },
  // close on the whiteboard (hand-held): ANTHROPIC tag; SAFETY ROADMAP swings up and is pinned (its road draws on), then RISK REPORTS (bars rise, a second one behind)
  roadmap: { mv: MOVE.hand([2.2, 958, 400], { hand: 1.1 }), ppl: () => [],
    draw: (c, t) => { rpOffice(c, t, 'roadmap'); arrowTag(c, t, RP_ATAG, [606, 566], [672, 470], 'ANTHROPIC', { size: 24, seed: 5307 }); } },
  // close on the note (MORE REALISTIC slaps up; ANTHROPIC SAYS beside it, out before the move); on "Co-founder Jared Kaplan" the camera pulls
  // right to Kaplan by the EMPTY frame (the folded `kaplan` view): JARED KAPLAN / CO-FOUNDER on the patch; he turns to us, then a small shrug on "says"
  realistic: { mv: { a: RP_REALK[0].slice(1), b: RP_REALK[3].slice(1) }, ppl: t => rpSeen(RP_REALK, t, RP_K) ? [RP_KAP] : [],
    draw: rpCamDraw('realistic', RP_REALK, (c, t) => { rpOffice(c, t, 'realistic', { kap: rpK1, kapR: RP_KR1 });
      if (t < RP_SAYS_OUT + 0.15) { const s = t > RP_SAYS_OUT ? 1 - E((t - RP_SAYS_OUT) / 0.15) : 1; c.save(); c.translate(585, 552); c.scale(s, s); c.translate(-585, -552);
        swipeLabel(c, t, RP_SAYS, 585, 552, 'ANTHROPIC SAYS', { size: 20, seed: 5308 }); c.restore(); }
      swipeLabel(c, t, RP_NAME, 1180, 478, 'JARED KAPLAN', { size: 34, seed: 5309 }); swipeLabel(c, t, RP_ROLE, 1180, 536, 'CO-FOUNDER', { size: 28, seed: 5310 }); }) },
  // the desk again, closer: Kaplan's quote card slides in over the magazine and types on (his exact words), source under it
  quote_kaplan: { mv: MOVE.push([1.7, 930, 540]), ppl: () => [], draw: (c, t) => rpDesk(c, t, { card: true }) },
  // the window (panning with them): runners stream past on a track outside; KEEP GOING on "keep"
  runners: { mv: { a: [2.0, 560, 410], b: [2.06, 600, 410] }, ppl: () => [],
    draw: (c, t) => { rpOffice(c, t, 'runners'); cue(c, t, RP_KEEP, 'KEEP GOING', 310, 615, { size: 34, seed: 5311 }); } },
  // back on Kaplan by the patch (the realistic end framing): he shakes his head on "isn't"; two hands bring the longer pledge down onto the nail
  // on "U-turn" (a bump), U-TURN? pops beside it; he looks up at it, then nods and opens a hand to it ("mm-hmm" in the gap)
  new_frame: { mv: { a: [1.71, 1275, 470], b: [1.74, 1275, 468], hits: [[RP_NF.land, 4]] }, ppl: () => [RP_KAP],
    draw: (c, t) => { rpOffice(c, t, 'new_frame', { kap: rpK2, kapR: RP_KR2 }); cue(c, t, RP_CUE, 'U-TURN?', 1078, 515, { size: 30, seed: 5312 }); } } });
BEDS.push(['office-ambience', V0('pledge_wall'), V1('new_frame')]);   // ONE office bed across the block (the desk inserts are the office's desk): never restarts at a cut

// ---------- sounds: one per visible action, none without one ----------
// BIG BEAT: the GONE stamp at RP_GONE (~32.24 s), in the 1.2 s pause after "that promise is gone.": a swoosh as it comes down, then 'wood-hard-hit'
// (the contact) + 'stamp-thud' + 'impact-blow' (weight) + the page's paper flick, the camera jolt; the page's corner flutters after.
EVENT_BLOCKS.push((add, ev, S) => {
  // pledge_wall: the button's pulse, the lever's shudder (and its board swinging), 2023, the signature, the glint
  add(RP_PULSE, S.badge, -24); add(RP_RATTLE, 'metal-tap-pin', rpLv('metal-tap-pin', -28)); add(RP_RATTLE + 0.05, 'paper-flick', -28);
  add(RP_2023, S.badge, -14); add(RP_SIGN, 'pen-signing', -20); add(RP_GLINT, 'sparkle-arcade', rpLv('sparkle-arcade', -32));
  // pledge_cu: the underline, the loop
  add(RP_UL, S.write, -16); add(RP_CIRC, S.write, -16);
  // checklist: two ticks, the padlock springs (a lock clack + a key-like ping)
  add(RP_TICK1, S.write, -16); add(RP_TICK2, S.write, -16); add(RP_UNLOCK, 'gear-metal-lock', -16); add(RP_UNLOCK + 0.03, 'key-single', -22);
  // pledge_down: the date, the hands come in, they grip (a knock on the wood), the wire comes off the nail as the frame lifts away
  add(RP_DATE, S.badge, -14); add(RP_DN.in, 'whoosh-air', -26); add(RP_DN.grip, 'wood-hard-hit', -26); add(RP_DN.lift, 'key-single', -22); add(RP_DN.lift + 0.05, 'quick-swoosh-accent', -22);
  // time_page2: the page slides in, TIME, the loop, THE STAMP, the corner's flutter
  add(RP_MAGIN, 'paper-slide', -16); add(RP_TTAG, S.write, -16); add(RP_TTAG + 0.12, S.badge, -14); add(RP_MCIRC, S.write, -16);
  add(RP_GONE - 0.12, 'quick-swoosh-accent', -16); add(RP_GONE, 'wood-hard-hit', -4); add(RP_GONE, 'stamp-thud', -6); add(RP_GONE, 'impact-blow', -11); add(RP_GONE + 0.02, 'paper-flick', -20);
  add(RP_FLUT, 'paper-flick', -26);
  // roadmap: ANTHROPIC; each sheet swings up and is pinned (paper + pin), its title writes, the road draws (flag pops), the bars pop, a second report behind
  add(RP_ATAG, S.write, -16); add(RP_ATAG + 0.12, S.badge, -14);
  for (const s of [RP_S1, RP_S2]) { add(s.in, 'quick-swoosh-accent', -24); add(s.land, 'paper-flick', -22); add(s.land + 0.01, 'metal-tap-pin', rpLv('metal-tap-pin', -30)); }
  add(RP_PATH, S.write, -18); add(RP_PATH + 0.45, S.pop, -20); [0, 1, 2].forEach(i => add(RP_BARS + i * 0.12, S.badge, -24)); add(RP_BEHIND, 'paper-flick', -26);
  // realistic: the note slaps up (pinned), its words write, ANTHROPIC SAYS in and out, the name tags, Kaplan turns, the shrug
  add(RP_NOTE, 'paper-flick', -20); add(RP_NOTE + 0.08, 'metal-tap-pin', rpLv('metal-tap-pin', -30)); add(rpReal[1], S.write, -20);
  add(RP_SAYS, S.badge, -14); add(RP_SAYS_OUT, 'sweep-small', -32); add(RP_NAME, S.badge, -14); add(RP_ROLE, S.badge, -18);
  add(RP_KTURN, 'sweep-small', -28); add(RP_SHRUG, 'sweep-small', -28);
  // quote_kaplan: the card slides in, lands, each line types on, the underline
  add(RP_CIN, 'paper-slide', -16); add(RP_CLAND, 'paper-flick', -24); add(RP_L1, S.write, -16); add(RP_L2, S.write, -16); add(RP_UNDER, S.write, -14);
  // runners: each runner's footfalls while in the window (distant), KEEP GOING
  RP_RUNC.forEach((_, i) => { for (let k = V0('runners'); k < V1('runners'); k += 1 / 15) { const x = rpRunX(i, k); if (x >= RP_WIN[0] && x <= RP_WIN[0] + RP_WIN[2] && Math.floor(x / 69) !== Math.floor(rpRunX(i, k - 1 / 15) / 69)) add(k, 'grass-step', -32); } });
  ev.push(...cueEvents([{ t: RP_KEEP, kind: 'slap' }]));
  // new_frame: Kaplan's head shake, the hands bring the frame down (swoosh), it lands on the nail (knock + wire), U-TURN?, the hands let go, his nod + "mm-hmm" (gap after "turn.")
  add(RP_SHAKE, 'sweep-small', -30); add(RP_NF.in, 'whoosh-air', -22); add(RP_NF.land, 'wood-hard-hit', -12); add(RP_NF.land + 0.02, 'key-single', -22);
  ev.push(...cueEvents([{ t: RP_CUE, kind: 'slap' }])); add(RP_LET, 'quick-swoosh-accent', -26); add(RP_NF.land + 0.12, 'sweep-small', -32); add(RP_NOD, 'sweep-small', -28);
  ev.push(...voxEvents(RP_KR2.filter(r => r[2] && r[2].vox), 'm'));
});
