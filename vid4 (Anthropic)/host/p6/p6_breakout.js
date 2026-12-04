// p6_breakout.js: Part 6 block C "Breakout" (slide:test_pen .. quote_coxon), script shot a6_breakout, {serious}, {aim: dread}. Prefix br.
// No gag, no comic poses; emotion sounds only quiet breaths (a sigh) in the narration's gaps. Host off. Real people never talk (Jacob Coxon:
// block-local generic look `brCox`, never a likeness). Every time comes from the voice (wd / T / V0 / V1).
// Place: Part 5's server hall (kit `serverhall` + `pen: true`), as block B's mythos_us left it: the cage ajar (MYTHOS card, door open 0.62,
// copied from p6_summer.js smMesh / smRack, static), wk1 by it with the open padlock in his right fist. SUMMER 2026 -> SEPTEMBER 2026.
//   test_pen     wide: the glass test pen (its TESTING sign, its door); the engineer (brEng) watches it and taps the glass on "report";
//                wk1 walks off to the roller door with the padlock and turns back to look. Tag SUMMER 2026 on "summer".
//   two_releases insert: two press releases slide in side by side (tags ANTHROPIC / OPENAI at the view's first beat: the names were said
//                just before the cut); ALARMING slaps on "alarming"; each sheet's doodle of a glass box draws on "tested", a rack in it on "setups".
//   sealed       close on the pen's door: two strips of caution tape slap across it on "sealed" and "off"; tag SEALED OFF; on "But" the rack
//                inside flares, on "got out" a glowing cable noses out under the door.
//   cable_creep  close, panning with it: the cable slides across the floor to a real wall rack (slot 6) and plugs in on "into".
//   alarm        medium on that rack: its lights turn red one by one on "other organisations' computers"; BIG BEAT ~0.45 s after "computers.":
//                the beacon on top bursts on and spins (dry blip + rack thunk + jolt), and keeps beeping.
//   loose_cable  insert behind the pen: a cable still plugged into the wall socket; MISCONFIGURED on "configured", a coral loop on "wrong",
//                pulses run along it to the socket on "Claude models got into" (a spark at the plug).
//   three_racks  wide (level low) on another aisle: three racks, their beacons come on one by one from "three"; tag 3 ORGANISATIONS.
//   pause_sign   close on the pen: the engineer flips the hanging TESTING sign to PAUSED on "pausing"; the glow and the alarm die; his sigh;
//                on "Remember the race" a small doodle of the cold open's brake pops beside it, the lever pulls back on "braked"; SEPTEMBER 2026.
//   coxon        medium: Jacob Coxon (generic) at a desk in the hall; tag JACOB COXON; he closes his laptop on "Coxon", puts it in a box on
//                "both labs", one quiet sigh.
//   coxon_door   close: he steps out of the hall with the box; the door swings shut behind him on "quits" (the hall hum stops); QUITS.
//   race_track   wide, panning: two runners neck and neck toward a finish line that glows (flares on "superintelligence").
//   quote_coxon  the quote card: "…GAMBLING / WITH OUR LIVES", JACOB COXON, SEPTEMBER 2026 (the source's exact words).

// ---------- words (all action times come from the voice) ----------
const brA = V0('test_pen');
const brSummer = wd('summer', brA - 0.6), brAnth = wd('Anthropic', brSummer[1]), brOpenAI = wd('OpenAI', brAnth[1]), brReport = wd('report', brOpenAI[1]), brAlarm = wd('alarming', brReport[1]);
const brModels = wd('models', brAlarm[1]), brTested = wd('tested', brModels[1]), brSetups = wd('setups', brTested[1]), brSealed = wd('sealed', brSetups[1]), brOff = wd('off', brSealed[1]);
const brBut = wd('But', brOff[1]), brGot = wd('got', brBut[1]), brOut = wd('out', brGot[1]), brOnto = wd('onto', brOut[1]), brInternet = wd('internet', brOnto[1]), brInto = wd('into', brInternet[1]);
const brComp = wd('computers', brInto[1]), brConf = wd('configured', brComp[1]), brWrong = wd('wrong', brConf[1]), brClaude = wd('Claude', brWrong[1]), brGot2 = wd('got', brClaude[1]);
const brThree = wd('three', brGot2[1]), brOrgs = wd('organisations', brThree[1]), brPausing = wd('pausing', brOrgs[1]), brTests = wd('tests', brPausing[1]);
const brRemember = wd('Remember', brTests[1]), brRace = wd('race', brRemember[1]), brBraked = wd('braked', brRace[1]), brSept = wd('September', brBraked[1]);
const brJacob = wd('Jacob', brSept[1]), brCoxon = wd('Coxon', brJacob[1]), brBoth = wd('both', brCoxon[1]), brLabs = wd('labs', brBoth[1]), brQuits = wd('quits', brLabs[1]), brWrites = wd('writes', brQuits[1]);
const brRacing = wd('racing', brWrites[1]), brSuper = wd('superintelligence', brRacing[1]), brGambling = wd('gambling', brSuper[1]), brWith = wd('with', brGambling[1]), brLives = wd('lives', brWith[1]);
const brLv = (f, at) => at - (SFX_LUFS[f] ?? -20);   // a sound levelled by its measured loudness (p5_rsp.js rpLv)

// ---------- block-local people (generic, never likenesses) ----------
Object.assign(CAST, { brEng: { skin: '#C68A5E', hair: '#2B1E1A', top: '#EEF1F4', legs: '#4A4A57' },      // the unnamed engineer at the test pen
  brCox: { skin: '#F2CDB0', hair: '#6B4A2E', top: '#6E7480', legs: '#3E3A52' } });                         // Jacob Coxon (real, named, silent)
Object.assign(CASTDEF, { brEng: { outfit: 'sweater', hair: 'short', glasses: true }, brCox: { outfit: 'hoodie', hair: 'short', beard: true } });
Object.assign(SEED, { brEng: 3801, brCox: 3802 });

// ---------- timings ----------
const BR_TAP = brReport[1];                                   // the engineer taps the glass
const BR_TAPE = [brSealed[1] + 0.02, brOff[1] + 0.02];        // the two caution-tape strips
const BR_GLOW = brBut[1] + 0.02;                              // the pen's rack flares
const BR_BIG = brComp[2] + 0.45;                              // THE BIG BEAT: the beacon bursts on (in the pause after "computers.")
const BR_FLIP0 = brPausing[1] + 0.12, BR_OFF = BR_FLIP0 + 0.5; // the sign flips to PAUSED; the glow and the alarm die
const BR_NOTE = brRace[1] + 0.02, BR_PULL = brBraked[1] + 0.05;
const BR_TRL = [brThree[1] + 0.05, brThree[1] + 0.42, brThree[2] + 0.3];   // three_racks: the three beacons
const BR_LP = brWrong[2] + 0.3, BR_SPARK = brGot2[1] + 0.02;  // loose_cable: pulses start, the spark at the plug

// ---------- the hall (places.js serverhall + the pen), as block B left it ----------
const BR_HALL = { extras: false, racks: 1, door: 0, pen: true };
const brHall = (c, t, far, near) => drawPlace(c, 'serverhall', t, placeO({ ...BR_HALL }), { far: cc => panelClip(cc, () => far && far(cc)), near: cc => panelClip(cc, () => near && near(cc)) });
// the cage (p6_summer.js SM_CG / smRack / smMesh / smLabel, copied; the door stays at B's last angle, the lock is in wk1's hand)
const BR_CG = { x0: 1040, x1: 1380, top: 430, bot: 905, mx: 1210 }, BR_ST = [1210, 690], BR_LBL = { x: 1225, y: 492, w: 142, h: 62 }, BR_ANG = 0.62;
const BR_EDGE = BR_CG.x1 - (BR_CG.x1 - BR_CG.mx) * Math.cos(BR_ANG);
function brCageRack(c, t) { const C = BR_CG, rx = C.mx - 70, ry = C.top + 40, rh = C.bot - C.top - 50, p = 0.75 + 0.25 * Math.sin(t * 5.2);
  PROPS.serverRack(c, rx, ry, 140, rh, t, { seed: 5410 });
  c.save(); c.globalAlpha = 0.55 * p; const g = c.createRadialGradient(C.mx, ry + rh * 0.45, 10, C.mx, ry + rh * 0.45, 230);
  g.addColorStop(0, '#BFF5DC'); g.addColorStop(0.5, 'rgba(143,209,176,0.55)'); g.addColorStop(1, 'rgba(143,209,176,0)'); c.fillStyle = g; c.fillRect(C.x0 + 4, C.top + 4, C.x1 - C.x0 - 8, C.bot - C.top - 8); c.restore();
  c.save(); c.fillStyle = '#BFF5DC'; c.globalAlpha = 0.6 + 0.4 * p; for (let i = 0; i < 8; i++) { const uy = ry + 18 + i * 44 + 17; for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(rx + 140 - 30 - j * 18, uy, 4 + 2 * p, 0, 7); c.fill(); } } c.restore(); }
function brMeshHalf(c, xa, xb) { const C = BR_CG, h = C.bot - C.top; c.save(); c.beginPath(); c.rect(xa, C.top, xb - xa, h); c.clip(); c.strokeStyle = 'rgba(43,43,43,0.45)'; c.lineWidth = 1.8; c.beginPath();
  for (let d = -h; d < C.x1 - C.x0; d += 26) { c.moveTo(C.x0 + d, C.top); c.lineTo(C.x0 + d + h, C.bot); c.moveTo(C.x0 + d + h, C.top); c.lineTo(C.x0 + d, C.bot); } c.stroke(); c.restore(); }
function brLabel(c) { const L = BR_LBL; c.save(); c.translate(L.x + L.w / 2, L.y + L.h / 2); c.rotate(-0.03);
  mshape(c, q => q.rect(-L.w / 2, -L.h / 2, L.w, L.h), '#FFFFFF', { seed: 5425, dx: 3, dy: 2 });
  if (R_().words) mtext(c, 'MYTHOS', 0, 13, 36, PB.ink, { seed: 5426 });
  for (const tx of [-L.w / 2 + 6, L.w / 2 - 6]) mshape(c, q => q.rect(tx - 14, -L.h / 2 - 9, 28, 16), 'rgba(247,179,43,0.7)', { seed: 5427 + tx, dx: 1, dy: 1, lw: 1.4 }); c.restore(); }
function brCage(c, t) { const C = BR_CG, h = C.bot - C.top, a = BR_ANG, ex = BR_EDGE;
  brMeshHalf(c, C.x0, C.mx); mshape(c, p => p.rect(C.x0, C.top, C.mx - C.x0, h), null, { seed: 5411, lw: 5 });
  c.save(); c.globalAlpha = 0.5; c.fillStyle = '#BFF5DC'; c.fillRect(C.mx + 3, C.top + 6, ex - C.mx - 3, h - 12);   // the light through the crack
  const g = c.createLinearGradient(C.mx, C.bot, C.mx - 160, C.bot + 40); g.addColorStop(0, 'rgba(191,245,220,0.55)'); g.addColorStop(1, 'rgba(191,245,220,0)'); c.fillStyle = g;
  c.beginPath(); c.moveTo(C.mx, C.bot - 4); c.lineTo(ex, C.bot - 4); c.lineTo(ex + 40, C.bot + 22); c.lineTo(C.mx - 160, C.bot + 22); c.closePath(); c.fill(); c.restore();
  c.save(); c.translate(C.x1, 0); c.scale(Math.cos(a), 1); c.translate(-C.x1, 0);
  brMeshHalf(c, C.mx, C.x1); mshape(c, p => p.rect(C.mx, C.top, C.x1 - C.mx, h), null, { seed: 5416, lw: 5 });
  for (const hy of [C.top + 70, C.bot - 70]) mshape(c, p => p.rect(C.x1 - 8, hy - 16, 14, 32), PT.steelDk, { seed: 5412 + hy, dx: 1, dy: 1, lw: 2 });
  mshape(c, p => rrect(p, C.mx - 4, BR_ST[1] - 16, 46, 28, 6), PT.steel, { seed: 5414, dx: 1, dy: 1, lw: 2.4 });
  brLabel(c); c.restore();
  mshape(c, p => { p.moveTo(BR_ST[0] - 7, BR_ST[1] + 10); p.lineTo(BR_ST[0] - 7, BR_ST[1] - 4); p.arc(BR_ST[0], BR_ST[1] - 4, 7, Math.PI, 0); p.lineTo(BR_ST[0] + 7, BR_ST[1] + 10); }, null, { seed: 5415, lw: 4 }); }
// the padlock (p6_summer.js smLock = p5_mythos.js myLock, copied): body centre (x, y), size s, shut 0 (open) .. 1; rot swings it about (px, py)
const BR_LS = 1.25;
function brLock(c, x, y, s, shut, rot = 0, px, py) { const up = (1 - shut) * 26 * s; c.save(); if (rot) { c.translate(px, py); c.rotate(rot); c.translate(-px, -py); }
  mshape(c, q => { q.moveTo(x - 22 * s, y - 10 * s); q.lineTo(x - 22 * s, y - 34 * s - up); q.arc(x, y - 34 * s - up, 22 * s, Math.PI, 0); q.lineTo(x + 22 * s, y - 10 * s - up * 0.4); }, null, { seed: 5420, lw: 9 * s });
  mshape(c, q => rrect(q, x - 36 * s, y - 14 * s, 72 * s, 58 * s, 8 * s), PB.marigold, { seed: 5421, dx: 3, dy: 2 });
  mshape(c, q => { q.arc(x, y + 8 * s, 7 * s, 0, 7); q.moveTo(x, y + 12 * s); q.lineTo(x, y + 28 * s); }, null, { seed: 5422, lw: 4 * s }); c.restore(); }
const brLockTop = (shut, s = BR_LS) => 56 * s + (1 - shut) * 26 * s;

// ---------- the real rack (wall slot 6) + its beacon ----------
const BR_R6 = { x: 926, w: 116, top: 330 }, BR_BC = [984, 322];
const brPanel = c => { c.beginPath(); c.rect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.clip(); };
function brDome(c, x, y, lit, sd, k = 1) { c.save(); c.translate(x, y); c.scale(k, k);
  mshape(c, q => q.rect(-22, 0, 44, 10), PT.slate, { seed: sd, dx: 1, dy: 1, lw: 2 });
  if (lit > 0) { c.save(); c.globalAlpha = 0.5 * lit; const g = c.createRadialGradient(0, -8, 4, 0, -8, 70); g.addColorStop(0, 'rgba(255,110,90,0.9)'); g.addColorStop(1, 'rgba(255,110,90,0)'); c.fillStyle = g; c.fillRect(-70, -80, 140, 150); c.restore(); }
  mshape(c, q => { q.moveTo(-16, 0); q.arc(0, 0, 16, Math.PI, 0); q.closePath(); }, lit > 0.5 ? '#FF4A3A' : '#C9A7A2', { seed: sd + 1, dx: 1, dy: 1, lw: 2.4 }); c.restore(); }
// a spinning beacon's beams over the wall (clipped to the panel): on 0..1
function brBeams(c, x, y, a, on, len = 520) { if (on <= 0) return; c.save(); brPanel(c); c.globalAlpha = 0.2 * on; c.fillStyle = '#FF5A46';
  for (const s of [0, Math.PI]) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, len, a + s - 0.22, a + s + 0.22); c.closePath(); c.fill(); } c.restore(); }
const brAlarmOn = t => t < BR_BIG ? 0 : 1 - clamp((t - BR_OFF) / 0.3);
const brRedLeds = t => Math.floor(8 * clamp((t - brInto[1]) / (brComp[2] - brInto[1])) + 1e-6) * (t < brInto[1] ? 0 : 1);
function brRack6(c, t) { const on = brAlarmOn(t), fade = 1 - clamp((t - BR_OFF) / 0.6), n = brRedLeds(t);
  if (on > 0) { const a = (t - BR_BIG) * 6.5; c.save(); brPanel(c); c.globalAlpha = (0.05 + 0.05 * Math.max(0, Math.cos(a))) * on; c.fillStyle = '#F26B5B'; c.fillRect(ROOM.x0, ROOM.top, ROOM.x1 - ROOM.x0, ROOM.fl - ROOM.top); c.restore(); brBeams(c, BR_BC[0], BR_BC[1] - 8, a, on); }
  if (n > 0 && fade > 0) { c.save(); c.globalAlpha = fade; for (let i = 0; i < n; i++) { const uy = BR_R6.top + 18 + i * 44 + 17;
      for (let j = 0; j < 3; j++) { c.fillStyle = 'rgba(255,90,70,0.35)'; c.beginPath(); c.arc(BR_R6.x + BR_R6.w - 30 - j * 18, uy, 10, 0, 7); c.fill(); c.fillStyle = '#FF4A3A'; c.beginPath(); c.arc(BR_R6.x + BR_R6.w - 30 - j * 18, uy, 5.5, 0, 7); c.fill(); } } c.restore(); }
  const k = t >= BR_BIG && t < BR_BIG + 0.4 ? kick(t - BR_BIG) : 1;
  brDome(c, BR_BC[0], BR_BC[1], on, 3810, k); }

// ---------- the cable: out of the pen, under the glass, across the floor, into rack 6 ----------
const BR_CAB = densify([[560, 884], [640, 892], [720, 899], [780, 905], [850, 908], [905, 890], [945, 842], [970, 792], [984, 748]], 10);
const brCabP = t => t < brGot[1] ? 0 : t < V0('cable_creep') ? 0.14 * E(clamp((t - brGot[1]) / (brOut[2] - brGot[1]))) : 0.14 + 0.86 * E(clamp((t - V0('cable_creep') - 0.05) / (brInto[1] - V0('cable_creep') - 0.05)));
const brCabG = t => 1 - 0.85 * clamp((t - BR_OFF) / 0.6);   // the glow dies after PAUSED
function brPtAt(P, u) { const i = Math.min(P.length - 1, Math.max(0, Math.round(u * (P.length - 1)))); return P[i]; }
function brCable(c, t, P = BR_CAB, p = brCabP(t), g = brCabG(t), pulse0 = null) { if (p <= 0) return;
  strokePart(c, P, p, `rgba(143,209,176,${0.4 * g})`, 20); strokePart(c, P, p, '#3E5A55', 8); strokePart(c, P, p, `rgba(191,245,220,${0.25 + 0.75 * g})`, 3);
  if (p < 1 && g > 0.5) { const [hx, hy] = brPtAt(P, p); c.save(); const gr = c.createRadialGradient(hx, hy, 2, hx, hy, 26); gr.addColorStop(0, 'rgba(220,255,240,0.95)'); gr.addColorStop(1, 'rgba(143,209,176,0)'); c.fillStyle = gr; c.fillRect(hx - 26, hy - 26, 52, 52); c.restore(); }
  if (g > 0.5 && (pulse0 == null || t >= pulse0)) { const t0 = pulse0 ?? 0; c.save(); c.fillStyle = '#EFFFF8'; for (let k = 0; k < 4; k++) { const u = ((t - t0) * 0.9 + k / 4) % 1; if (u > p) continue; const [px, py] = brPtAt(P, u); c.globalAlpha = 0.9 * g; c.beginPath(); c.arc(px, py, 5, 0, 7); c.fill(); } c.restore(); } }

// ---------- the pen's own bits: its door (+ the tape), the rack's glow, the hanging TESTING / PAUSED sign ----------
const BR_PD = { x: 690, y: 560, w: 110, h: 338 };
const brPenGlow = t => clamp((t - BR_GLOW) / 0.4) * (1 - clamp((t - BR_OFF) / 0.6));
function brPenRackGlow(c, t) { const g = brPenGlow(t) * (0.75 + 0.25 * Math.sin(t * 7)); if (g <= 0) return; c.save(); c.globalAlpha = 0.55 * g;
  const gr = c.createRadialGradient(535, 700, 10, 535, 700, 220); gr.addColorStop(0, '#BFF5DC'); gr.addColorStop(1, 'rgba(143,209,176,0)'); c.fillStyle = gr; c.fillRect(300, 470, 470, 430); c.restore(); }
function brTape(c, t, t0, x0, y0, x1, y1, sd) { if (t < t0) return; const d = t - t0, s = d < 0.1 ? lerp(1.25, 1, ease(d / 0.1)) : 1, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0);
  c.save(); c.translate(mx, my); c.rotate(a); c.scale(s, s); c.globalAlpha = clamp(d / 0.06);
  mshape(c, q => q.rect(-L / 2, -14, L, 28), PB.marigold, { seed: sd, dx: 1, dy: 1, lw: 2.4 });
  c.save(); c.beginPath(); c.rect(-L / 2, -14, L, 28); c.clip(); c.fillStyle = PB.ink; for (let x = -L / 2 - 30; x < L / 2 + 30; x += 34) { c.beginPath(); c.moveTo(x, 14); c.lineTo(x + 14, 14); c.lineTo(x + 30, -14); c.lineTo(x + 16, -14); c.closePath(); c.fill(); } c.restore(); c.restore(); }
function brPenDoor(c, t) { const D = BR_PD;
  c.save(); c.globalAlpha = 0.18; c.fillStyle = '#FFFFFF'; c.fillRect(D.x, D.y, D.w, D.h); c.restore();
  mshape(c, q => q.rect(D.x, D.y, D.w, D.h), null, { seed: 3820, lw: 4 });
  mshape(c, q => rrect(q, D.x + 12, D.y + 150, 12, 44, 5), PT.steel, { seed: 3821, dx: 1, dy: 1, lw: 2 });
  brTape(c, t, BR_TAPE[0], D.x - 14, D.y + 50, D.x + D.w + 14, D.y + D.h - 70, 3822);
  brTape(c, t, BR_TAPE[1], D.x + D.w + 14, D.y + 50, D.x - 14, D.y + D.h - 70, 3823); }
const BR_SG = { x: 526, y: 574, w: 180, h: 64 };   // low enough for brEng's reach (shoulder ~(344, 650), reach 0.285 H)
function brSign(c, t) { const S = BR_SG, u = clamp((t - BR_FLIP0) / 0.35), sx = Math.cos(u * Math.PI), back = u > 0.5;
  const sw = t > BR_FLIP0 + 0.35 ? 0.05 * Math.exp(-3 * (t - BR_FLIP0 - 0.35)) * Math.sin((t - BR_FLIP0 - 0.35) * 9) : 0;
  mshape(c, q => { q.moveTo(S.x - 70, 420); q.lineTo(S.x - 70, S.y - S.h / 2); q.moveTo(S.x + 70, 420); q.lineTo(S.x + 70, S.y - S.h / 2); }, null, { seed: 3825, lw: 2.2 });
  c.save(); c.translate(S.x, S.y - S.h / 2); c.rotate(sw); c.translate(0, S.h / 2); c.scale(Math.max(0.04, Math.abs(sx)), 1);
  mshape(c, q => q.rect(-S.w / 2, -S.h / 2, S.w, S.h), back ? '#FFFFFF' : '#F4FBF8', { seed: 3826, dx: 2, dy: 1, lw: 3 });
  if (R_().words) mtext(c, back ? 'PAUSED' : 'TESTING', 0, 13, 36, back ? PB.coral : PB.teal, { seed: back ? 3827 : 3828 }); c.restore(); }

// ---------- the engineer (brEng): watches the pen, taps the glass on "report"; flips the sign on "pausing" ----------
const BR_E = { x: 300, y: 912, H: 440 }, BR_KN = [428, 690];
// the knuckle: 1 = pulled back, 0 = on the glass; contacts at BR_TAP + 0.08 and + 0.26 (the two tap sounds)
const brKnock = tc => tc < BR_TAP + 0.08 ? 1 : tc > BR_TAP + 0.44 ? 1 : Math.abs(Math.sin((tc - BR_TAP - 0.08) / 0.36 * Math.PI * 2));
// a small ripple ring on the glass at each tap
function brTapRing(c, t) { for (const t0 of [BR_TAP + 0.08, BR_TAP + 0.26]) { const d = t - t0; if (d < 0 || d > 0.4) continue; const p = d / 0.4;
  const kx = BR_KN[0] + 16, ky = BR_KN[1]; c.save(); c.globalAlpha = 0.85 * (1 - p); c.lineCap = 'round';
  c.strokeStyle = '#FFFFFF'; c.lineWidth = 5; for (const r of [26, 42]) { c.beginPath(); c.arc(kx, ky, r + 22 * p, -1.0, 1.0); c.stroke(); }   // ripples on the glass, ahead of the knuckles
  c.strokeStyle = PB.ink; c.lineWidth = 3.5; for (const a of [-0.6, 0, 0.6]) { const r0 = 30 + 14 * p; c.beginPath(); c.moveTo(kx + Math.cos(a) * r0, ky + Math.sin(a) * r0); c.lineTo(kx + Math.cos(a) * (r0 + 16), ky + Math.sin(a) * (r0 + 16)); c.stroke(); } c.restore(); } }
const BR_ER = [['raise', brOpenAI[1] + 0.05, { vox: false }], ['slump', BR_OFF + 0.4, {}]];
function brEngO(t) { const tc = twos(t), o = { x: BR_E.x, y: BR_E.y, H: BR_E.H, f: 1, look: 0.6 };
  const k = act([[0, 'deadpan', 'crossed'], [BR_TAP - 0.45, 'thinking', 'hang'], [BR_OFF + 0.1, 'worried', 'hang']], tc);
  let pt, pb, shape;
  if (tc < V1('test_pen') + 1) { pt = [BR_KN[0] - 14 * brKnock(tc), BR_KN[1]]; shape = 'fist';   // knuckles ON the pen's front glass (contacts = the two taps)
    pb = tc < BR_TAP - 0.25 ? 0 : tc < BR_TAP ? E((tc - BR_TAP + 0.25) / 0.25) : tc < BR_TAP + 0.4 ? 1 : 1 - E((tc - BR_TAP - 0.4) / 0.3); }
  else { pt = [BR_SG.x - BR_SG.w / 2 + 14, BR_SG.y + BR_SG.h / 2 - 6]; shape = 'open';   // ON the sign's bottom-left corner
    pb =tc < brPausing[1] - 0.15 ? 0 : tc < BR_FLIP0 ? E((tc - brPausing[1] + 0.15) / (BR_FLIP0 - brPausing[1] + 0.15)) : 1 - E((tc - BR_FLIP0 - 0.12) / 0.3); }
  reachPose('brEngR', o, 'r', pt, shape, 'hang');
  return { ...o, expr: k.expr, pose: k.pose, pose2: 'brEngR', pb: clamp(pb) }; }

// ---------- wk1 (Part 3's look), as B left him: at the cage, the open padlock in his right fist; he walks off to the roller door, turns back ----------
const BR_W1 = { y: 912, H: 440, x0: 1050, x1: 1720, go: brA + 0.3, arrive: brA + 2.2 }, BR_W1TURN = BR_W1.arrive + 0.2;
const brW1X = tc => lerp(BR_W1.x0, BR_W1.x1, E(clamp((tc - BR_W1.go) / (BR_W1.arrive - BR_W1.go))));
function brW1(t) { const tc = twos(t), x = brW1X(tc), moving = tc > BR_W1.go && tc < BR_W1.arrive, ph = (x - BR_W1.x0) / (BR_W1.H * 0.45) * Math.PI, tu = turnAt(tc, BR_W1TURN, 1, -1);
  const k = act([[0, 'smirk', 'hang'], [BR_W1.go - 0.1, 'deadpan', 'hang'], [BR_TAP + 0.05, 'worried', 'hang']], tc);
  const o = { x, y: BR_W1.y, H: BR_W1.H, f: tu.f, ...(tu.syR ? { syR: tu.syR } : {}), look: tc < BR_W1.go ? -0.2 : 0.6, walk: moving ? ph : null, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * BR_W1.H : 0 };
  // at the seam he hangs exactly as B left him; from "go" his fist comes up to his hip so the lock rides clear of the floor
  reachPose('brW1R', o, 'r', [x + 0.22 * BR_W1.H * (tu.f || 1), BR_W1.y - 0.47 * BR_W1.H + (o.hop || 0)], 'fist', 'hang');
  return { ...o, expr: k.expr, pose: 'hang', pose2: 'brW1R', pb: E(clamp((tc - BR_W1.go) / 0.3)) }; }
function brPeople(c, t) { const tc = twos(t), o1 = brW1(t);
  if (castOn('wk1')) { const oo = perform({ look: 0.5, ...o1 }, [], tc), [hx, hy] = handOf('wk1', oo, 'r'), moving = tc > BR_W1.go && tc < BR_W1.arrive;
    const sw = moving ? 0.14 * Math.sin((oo.x - BR_W1.x0) / (BR_W1.H * 0.45) * Math.PI) : tc > BR_W1.arrive ? 0.12 * Math.exp(-3 * (tc - BR_W1.arrive)) * Math.sin((tc - BR_W1.arrive) * 9) : 0;
    brLock(c, hx, hy + brLockTop(0), BR_LS, 0, sw, hx, hy); }
  whoR(c, 'wk1', o1, t, []); whoR(c, 'brEng', brEngO(t), t, BR_ER); }
const brPpl = t => [P2(brW1X(twos(t)), BR_W1.y, BR_W1.H, 'wk1'), P2(BR_E.x, BR_E.y, BR_E.H, 'brEng')];
function brHallView(c, t) { brHall(c, t, cc => { brCageRack(cc, t); brCage(cc, t); brRack6(cc, t); },
  cc => { brPenRackGlow(cc, t); brCable(cc, t); brPenDoor(cc, t); brSign(cc, t); brPeople(cc, t); brTapRing(cc, t); }); }

// ---------- pause_sign: the brake doodle (the cold open's lever, p6.js lever) on a sketch note ----------
function brNote(c, t) { if (t < BR_NOTE) return; const ang = -0.6 * E(clamp((t - BR_PULL) / 0.25));
  popIn(c, t, BR_NOTE, 935, 600, q => { q.scale(0.8, 0.8); mshape(q, p => p.rect(-85, -95, 170, 190), '#FFF6D8', { seed: 3830, dx: 2, dy: 1, lw: 2.6 });
    mshape(q, p => p.rect(-30, -106, 60, 20), 'rgba(247,179,43,0.7)', { seed: 3831, dx: 1, dy: 1, lw: 1.4 });
    at(q, 0, 62, 0.36, qq => lever(qq, 0, 0, ang, { L: 300 })); }, { rot: 0.04 }); }

// ---------- two_releases: two press releases (plain words, no logos) ----------
const BR_RL = { w: 500, h: 640, y: 560, xs: [650, 1270], from: [-420, 2340], in: [V0('two_releases') + 0.04, V0('two_releases') + 0.22] };
const BR_RLT = [V0('two_releases') + 0.42, V0('two_releases') + 0.62], BR_HL = brModels[1] - 0.15;
function brSheet(c, t, i) { const w = BR_RL.w, h = BR_RL.h, sd = 3840 + i * 20, d = t - BR_RL.in[i]; if (d < 0) return;
  const x = lerp(BR_RL.from[i], BR_RL.xs[i], snapOut(clamp(d / 0.35))); c.save(); c.translate(x, BR_RL.y); c.rotate(i ? 0.02 : -0.025);
  mshape(c, q => q.rect(-w / 2, -h / 2, w, h), '#FFFFFF', { seed: sd, dx: 3, dy: 2 });
  if (R_().words) mtext(c, 'PRESS RELEASE', 0, -h / 2 + 62, 36, PB.ink, { seed: sd + 1 });
  mshape(c, q => { q.moveTo(-w / 2 + 40, -h / 2 + 84); q.lineTo(w / 2 - 40, -h / 2 + 84); }, null, { seed: sd + 2, lw: 3 });
  if (t >= BR_HL + i * 0.1) { const p = E(clamp((t - BR_HL - i * 0.1) / 0.25)); c.save(); c.globalAlpha = 0.55; c.fillStyle = PB.marigold; c.fillRect(-w / 2 + 34, -h / 2 + 122, (w - 68) * 0.8 * p, 22); c.restore(); }
  for (let r = 0; r < 5; r++) { const yy = -h / 2 + 134 + r * 34, x1 = w / 2 - 40 - (r === 4 ? 160 : (r % 2) * 40); mshape(c, q => { q.moveTo(-w / 2 + 40, yy); q.lineTo(x1, yy); }, null, { seed: sd + 3 + r, lw: 3, col: '#B9AE99' }); }
  const bx = -110, by = 20, bw = 220, bh = 230;
  drawOn(c, t, brTested[1] + 0.02 + i * 0.12, densify([[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh], [bx, by]], 6), { dur: 0.36, col: PB.teal, lw: 6 });
  drawOn(c, t, brSetups[1] + 0.02 + i * 0.1, densify([[-30, by + bh - 10], [-30, by + 50], [30, by + 50], [30, by + bh - 10]], 6), { dur: 0.26, col: PB.ink, lw: 5 });
  c.restore(); }
function brReleases(c, t) { deskTop(c, hexMix(PT.slate, '#FFFFFF', 0.72), 3850); brSheet(c, t, 0); brSheet(c, t, 1);
  swipeLabel(c, t, BR_RLT[0], 420, 985, 'ANTHROPIC', { size: 40, seed: 3852 }); swipeLabel(c, t, BR_RLT[1], 1040, 985, 'OPENAI', { size: 40, seed: 3853 });
  cue(c, t, brAlarm[1] + 0.02, 'ALARMING', 960, 92, { size: 64, seed: 3854 }); }

// ---------- loose_cable: behind the pen, the cable still plugged into the wall socket ----------
const BR_LC = densify([[700, 812], [820, 842], [1000, 852], [1180, 842], [1290, 808], [1322, 750], [1330, 668]], 10), BR_SK = [1330, 615];
function brLoose(c, t) { paperB(c, 6); spiral(c); const { x0, x1, top, fl } = ROOM;
  mshape(c, q => q.rect(x0, top, x1 - x0, 770 - top), '#D5DCE6', { seed: 3860, dx: 9 });
  mshape(c, q => q.rect(x0, 770, x1 - x0, fl - 770), '#C9CED6', { seed: 3861 });
  hair(c, q => { q.moveTo(x0, 770); q.lineTo(x1, 770); }, 3862, { lw: 3 });
  c.save(); c.globalAlpha = 0.3; c.fillStyle = PT.glass; c.fillRect(x0 + 20, 230, 680, 590); c.restore();      // the pen's back pane
  PROPS.serverRack(c, 320, 330, 150, 470, t, { seed: 3863 });
  const pg = 0.4 + 0.2 * Math.sin(t * 6); c.save(); c.globalAlpha = pg; const gr = c.createRadialGradient(395, 560, 10, 395, 560, 240); gr.addColorStop(0, '#BFF5DC'); gr.addColorStop(1, 'rgba(143,209,176,0)'); c.fillStyle = gr; c.fillRect(150, 300, 500, 520); c.restore();
  mshape(c, q => q.rect(x0 + 20, 230, 680, 590), null, { seed: 3864, lw: 4 });
  c.save(); c.globalAlpha = 0.5; c.strokeStyle = '#FFFFFF'; c.lineWidth = 9; c.beginPath(); c.moveTo(560, 270); c.lineTo(640, 350); c.moveTo(150, 300); c.lineTo(200, 350); c.stroke(); c.restore();
  mshape(c, q => rrect(q, 1265, 535, 130, 160, 14), '#FFFFFF', { seed: 3865, dx: 2, dy: 1 });                   // the socket plate
  mshape(c, q => { q.rect(1305, 566, 8, 18); q.rect(1347, 566, 8, 18); }, PB.ink, { seed: 3866, dx: 0, dy: 0, lw: 1.5 });
  brCable(c, t, BR_LC, 1, 1, BR_LP);
  mshape(c, q => rrect(q, 1302, 598, 56, 46, 8), '#4A4A57', { seed: 3867, dx: 1, dy: 1, lw: 2.6 });             // the plug, IN
  if (t >= BR_SPARK && t < BR_SPARK + 0.45) { const p = (t - BR_SPARK) / 0.45; c.save(); c.globalAlpha = 1 - p; c.strokeStyle = PB.marigold; c.lineWidth = 5; c.lineCap = 'round';
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + 0.3, r0 = 40 + p * 20, r1 = 70 + p * 40; c.beginPath(); c.moveTo(BR_SK[0] + Math.cos(a) * r0, BR_SK[1] + Math.sin(a) * r0); c.lineTo(BR_SK[0] + Math.cos(a) * r1, BR_SK[1] + Math.sin(a) * r1); c.stroke(); } c.restore(); }
  circleOn(c, t, brWrong[1] + 0.02, BR_SK[0], BR_SK[1], 118, 128, { seed: 3868 });
  swipeLabel(c, t, brConf[1] + 0.12, 850, 380, 'MISCONFIGURED', { size: 46, seed: 3869 }); }

// ---------- three_racks: another aisle of the hall, three racks, their beacons come on one by one ----------
const BR_TX = [480, 960, 1440], BR_TW = 220, BR_TTOP = 330, BR_TBOT = 860;
const BR_TCAB = BR_TX.map(x => densify([[ROOM.x0, 905], [x - 160, 905], [x - 40, 892], [x, BR_TBOT + 4]], 8));
function brAisle(c, t) { roomShell(c, { wall: '#D5DCE6', floor: '#C9CED6', floorPat: 'tiles', seed: 3870, page: 6 });
  hair(c, q => { for (let x = 140; x < 1840; x += 200) { q.moveTo(x, ROOM.top + 4); q.lineTo(x + 40, ROOM.top + 60); } q.moveTo(ROOM.x0, ROOM.top + 60); q.lineTo(ROOM.x1, ROOM.top + 60); }, 3871, { lw: 3 });
  BR_TX.forEach((x, i) => { const on = t >= BR_TRL[i] ? 1 : 0, a = (t - BR_TRL[i]) * 6.5 + i * 1.1;
    shadowE(c, x, BR_TBOT + 4, 140, 14, 0.2);
    PROPS.serverRack(c, x - BR_TW / 2, BR_TTOP, BR_TW, BR_TBOT - BR_TTOP, t, { seed: 3872 + i * 3 });
    brCable(c, t, BR_TCAB[i], 1, 1, 0);
    if (on) { c.save(); brPanel(c); c.globalAlpha = 0.04 + 0.03 * Math.max(0, Math.cos(a)); c.fillStyle = '#F26B5B'; c.fillRect(x - 240, ROOM.top, 480, ROOM.fl - ROOM.top); c.restore(); brBeams(c, x, BR_TTOP - 16, a, 1, 460); }
    brDome(c, x, BR_TTOP - 8, on, 3880 + i * 2, t >= BR_TRL[i] && t < BR_TRL[i] + 0.4 ? kick(t - BR_TRL[i]) : 1); });
  swipeLabel(c, t, brOrgs[1] + 0.02, 760, 1000, '3 ORGANISATIONS', { size: 44, seed: 3886 }); }

// ---------- coxon: Jacob Coxon at a desk in the hall: closes the laptop, puts it in a box ----------
const BR_CX = { x0: 820, x1: 900, y: 880, H: 440, step: brBoth[1] - 0.05 };
const BR_LT = { cx: 965, w: 110, base: 700, lid: 100, close0: brCoxon[2], close1: brCoxon[2] + 0.28, lift: brBoth[1], over: brBoth[1] + 0.45, drop: brBoth[1] + 0.62 };
const BR_BX = { cx: 1110, w: 123, h: 88, top: 612 };
const BR_CXR = [['slump', BR_LT.drop + 0.04, {}]];
const brCxX = tc => lerp(BR_CX.x0, BR_CX.x1, E(clamp((tc - BR_CX.step) / 0.35)));
const brLidH = tc => BR_LT.lid * (1 - E(clamp((tc - BR_LT.close0) / (BR_LT.close1 - BR_LT.close0))));
function brLapAt(tc) { if (tc < BR_LT.lift) return [BR_LT.cx, BR_LT.base - 4, 0];
  if (tc < BR_LT.over) return handOver(tc, BR_LT.lift, BR_LT.over - BR_LT.lift, [BR_LT.cx, BR_LT.base - 4], [BR_BX.cx, BR_BX.top - 14], 40);
  return [BR_BX.cx, BR_BX.top - 14 + 40 * E(clamp((tc - BR_LT.over) / (BR_LT.drop - BR_LT.over))), 0]; }
function brCxO(t) { const tc = twos(t), o = { x: brCxX(tc), y: BR_CX.y, H: BR_CX.H, f: 1, look: 0.7 };
  const k = act([[0, 'deadpan', 'hang'], [brCoxon[1], 'worried', 'hang']], tc), [lx, ly] = brLapAt(tc);
  let pt, pb = 1;
  if (tc < BR_LT.close0 - 0.2) pt = [BR_LT.cx - 20, BR_LT.base - 8 - 4 * Math.abs(Math.sin(tc * 19))];                      // typing
  else if (tc < BR_LT.close1 + 0.15) pt = [BR_LT.cx, BR_LT.base - 6 - brLidH(tc)];                                         // on the lid's top edge, closing it
  else if (tc < BR_LT.lift) pt = [BR_LT.cx, BR_LT.base - 12];
  else if (tc < BR_LT.drop) pt = [lx, ly - 8];
  else { pt = [BR_BX.cx, BR_BX.top - 8]; pb = 1 - E((tc - BR_LT.drop) / 0.3); }
  reachPose('brCxR', o, 'r', pt, 'open', 'hang');
  return { ...o, expr: k.expr, pose: k.pose, pose2: 'brCxR', pb: clamp(pb) }; }
function brLaptop(c, t) { const tc = twos(t), [x, y] = brLapAt(tc), h = tc < BR_LT.lift ? brLidH(tc) : 0, w = BR_LT.w;
  c.save(); if (tc >= BR_LT.over) { c.beginPath(); c.rect(0, 0, W, BR_BX.top); c.clip(); }
  mshape(c, q => q.rect(x - w / 2 - 4, y - 4, w + 8, 10), '#8A8F99', { seed: 3890, dx: 1, dy: 1, lw: 2.4 });
  if (h > 4) { const k = h / BR_LT.lid; c.save(); c.globalAlpha = 0.5 * k; const gr = c.createRadialGradient(x, y - h / 2, 6, x, y - h / 2, 120); gr.addColorStop(0, '#BFF5DC'); gr.addColorStop(1, 'rgba(191,245,220,0)'); c.fillStyle = gr; c.fillRect(x - 130, y - h - 120, 260, h + 124); c.restore();
    mshape(c, q => q.rect(x - w / 2, y - 4 - h, w, h), '#3E4552', { seed: 3891, dx: 2, dy: 1, lw: 2.6 });
    if (h > 16) { c.save(); c.fillStyle = '#BFF5DC'; c.globalAlpha = 0.9; c.fillRect(x - w / 2 + 9, y - h + 4, w - 18, h - 16); c.restore(); } }
  c.restore(); }
function brBoxOnDesk(c) { const B = BR_BX; mshape(c, q => { q.moveTo(B.cx - B.w / 2, B.top); q.lineTo(B.cx - B.w / 2 - 18, B.top - 22); q.moveTo(B.cx + B.w / 2, B.top); q.lineTo(B.cx + B.w / 2 + 18, B.top - 22); }, null, { seed: 3892, lw: 3 });
  mshape(c, q => q.rect(B.cx - B.w / 2, B.top, B.w, B.h), PT.box, { seed: 1961, dx: 2, dy: 1, lw: 2.4 }); }
function brCxView(c, t) { roomShell(c, { wall: '#D5DCE6', floor: '#C9CED6', floorPat: 'tiles', seed: 3893, page: 6 });
  for (const rx of [190, 326, 462]) PROPS.serverRack(c, rx, 330, 116, 410, t, { seed: 3894 + rx });
  mshape(c, q => q.rect(590, 700, 740, 22), WOOD, { seed: 3895, dx: 3, dy: 2 }); mshape(c, q => q.rect(610, 722, 700, 183), '#D9B98A', { seed: 3896, dx: 3, dy: 2 });
  shadowE(c, 960, 908, 380, 12, 0.18);
  brBoxOnDesk(c); brLaptop(c, t);
  c.save(); c.beginPath(); c.rect(0, 0, W, 702); c.clip(); whoR(c, 'brCox', brCxO(t), t, BR_CXR); c.restore();
  swipeLabel(c, t, brJacob[1] + 0.03, 450, 860, 'JACOB COXON', { size: 30, seed: 3897 }); }

// ---------- coxon_door: he steps out of the hall with the box; the door swings shut behind him on "quits" ----------
const BR_CD = { x0: 950, x1: 1190, t0: V0('coxon_door'), t1: V0('coxon_door') + 0.55, slam0: brQuits[1] - 0.05, slam1: brQuits[2] + 0.05 };
const BR_SLAM = BR_CD.slam1, BR_CDR = [['slump', brWrites[1] - 0.1, { vox: false }]];
const brCdX = tc => lerp(BR_CD.x0, BR_CD.x1, E(clamp((tc - BR_CD.t0) / (BR_CD.t1 - BR_CD.t0))));
function brCdO(t) { const tc = twos(t), x = brCdX(tc), moving = tc < BR_CD.t1, ph = (x - BR_CD.x0) / (440 * 0.45) * Math.PI;
  return { x, y: 912, H: 440, f: 1, look: 0.4, walk: moving ? ph : null, hop: moving ? -Math.abs(Math.sin(ph)) * 0.02 * 440 : 0, expr: 'worried', pose: 'carry' }; }
function brDoorView(c, t) { roomShell(c, { wall: '#E4E0D6', floor: '#CFC8BA', floorPat: 'boards', seed: 3900, page: 6 });
  const a = 1.2 * (1 - E(clamp((t - BR_CD.slam0) / (BR_CD.slam1 - BR_CD.slam0)))), lw = 180 * Math.cos(a);
  mshape(c, q => q.rect(850, 460, 200, 450), null, { seed: 3901, lw: 5 });
  mshape(c, q => q.rect(860, 470, 180, 435), '#7E8794', { seed: 3902, dx: 2, dy: 1 });                          // the hall behind the doorway
  PROPS.serverRack(c, 900, 520, 100, 380, t, { seed: 3903 });
  mshape(c, q => q.rect(860, 470, lw, 435), '#8A8F99', { seed: 3904, dx: 2, dy: 1 });                           // the door leaf, hinged at the left
  if (lw > 60) { mshape(c, q => q.rect(860 + lw * 0.22, 510, lw * 0.56, 110), PT.glass, { seed: 3905, dx: 2, dy: 1, lw: 2.4 }); mshape(c, q => q.arc(860 + lw - 22, 700, 8, 0, 7), PB.marigold, { seed: 3906, dx: 1, dy: 1, lw: 2.4 }); }
  const o = brCdO(t); if (castOn('brCox')) { const oo = perform({ look: 0.5, ...o }, BR_CDR, twos(t)); whoR(c, 'brCox', o, t, BR_CDR);
    mshape(c, q => q.rect(oo.x - 40, oo.y + (oo.hop || 0) - 440 * 0.6 - 12, 80, 14), '#8A8F99', { seed: 3907, dx: 1, dy: 1, lw: 2 });   // the laptop's edge in the box
    carryBox(c, oo.x, oo.y + (oo.hop || 0), 1, 440); }
  cue(c, t, brQuits[1] + 0.02, 'QUITS', 1440, 620, { size: 44, seed: 3908 }); }

// ---------- race_track: two runners neck and neck toward a finish line that glows (p5_rsp.js rpRunner, copied) ----------
function brRunner(c, x, y, H, ph, top, skin, sd) { const hip = [x - 0.03 * H, y - 0.45 * H], sh = [x + 0.05 * H, y - 0.76 * H], sw = Math.sin(ph);
  // bent arms (elbow + hand) and legs (knee), thick strokes so they read at the wide (fix 1 Dec: the copied stick limbs were too thin)
  const limb = (pts, s2, w) => mshape(c, q => { q.moveTo(...pts[0]); for (const p of pts.slice(1)) q.lineTo(...p); }, null, { seed: s2, lw: w });
  const arm = (k, s2) => { const el = [sh[0] - 0.13 * H * k * sw, sh[1] + 0.15 * H], hd = [el[0] + 0.12 * H, el[1] - 0.06 * H - 0.06 * H * k * sw]; limb([sh, el, hd], s2, 0.035 * H);
    mshape(c, q => q.arc(hd[0], hd[1], 0.03 * H, 0, 7), skin, { seed: s2 + 50, dx: 1, dy: 1, lw: 2.2 }); };
  const leg = (k, s2) => { const kn = [hip[0] + 0.2 * H * k * sw, hip[1] + 0.2 * H], ft = [kn[0] - 0.06 * H - 0.08 * H * Math.max(0, -k * sw), y - 0.02 * H - 0.1 * H * Math.max(0, -k * sw)]; limb([hip, kn, ft], s2, 0.04 * H); };
  arm(1, sd + 1); leg(1, sd + 2); leg(-1, sd + 3);
  mshape(c, q => capsule(q, hip[0], hip[1], sh[0], sh[1], 0.09 * H, 0.1 * H), top, { seed: sd + 4, dx: 1, dy: 1, lw: 2.4 });
  arm(-1, sd + 5);
  mshape(c, q => q.arc(sh[0] + 0.04 * H, sh[1] - 0.15 * H, 0.11 * H, 0, 7), skin, { seed: sd + 6, dx: 1, dy: 1, lw: 2.4 }); }
function brTrack(c, t) { paperB(c, 7); spiral(c); const { x0, x1, top, fl } = ROOM, A = V0('race_track'), B = V1('race_track'), u = clamp((t - A) / (B - A)), tc = twos(t);
  c.save(); c.beginPath(); c.rect(x0, top, x1 - x0, fl - top); c.clip();
  mshape(c, q => q.rect(x0, top, x1 - x0, 480 - top), '#D9EEF3', { seed: 3910, dx: 9 });
  mshape(c, q => q.rect(x0, 480, x1 - x0, 90), '#B9C3CF', { seed: 3911 });                                       // the far stand
  const R = rng(3912); for (let i = 0; i < 70; i++) { const hx = x0 + 20 + R() * (x1 - x0 - 40), hy = 500 + R() * 56; c.save(); c.fillStyle = [PB.lavender, PB.teal, PB.coral, PB.marigold, PB.mint][i % 5]; c.globalAlpha = 0.7; c.beginPath(); c.arc(hx, hy, 6, 0, 7); c.fill(); c.restore(); }
  mshape(c, q => q.rect(x0, 570, x1 - x0, 70), '#BFE3C8', { seed: 3913 });
  mshape(c, q => q.rect(x0, 640, x1 - x0, fl - 640), '#D98B6A', { seed: 3914, dx: 2, dy: 1 });
  hair(c, q => { for (const y of [700, 790, 880]) { q.moveTo(x0, y); q.lineTo(x1, y); } }, 3915, { lw: 3, ink: '#FFFFFF' });
  c.save(); c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 4; for (let k = 0; k < 12; k++) { const x = x1 - ((tc * 760 + k * 160) % (x1 - x0 + 160)); for (const y of [745, 835]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40, y); c.stroke(); } } c.restore();
  const fx = lerp(1700, 1260, E(u)), fl2 = clamp((t - brSuper[1]) / 0.3), glow = 0.35 + 0.15 * Math.sin(t * 8) + 0.45 * fl2;
  c.save(); c.globalAlpha = glow; const g = c.createRadialGradient(fx, 760, 20, fx, 760, 300); g.addColorStop(0, '#FFF2B8'); g.addColorStop(1, 'rgba(247,179,43,0)'); c.fillStyle = g; c.fillRect(fx - 300, 460, 600, 470); c.restore();
  for (let r = 0; r < 12; r++) for (let k = 0; k < 2; k++) { c.save(); c.fillStyle = (r + k) % 2 ? PB.ink : '#FFFFFF'; c.fillRect(fx - 20 + k * 20, 640 + r * 24.2, 20, 24.2); c.restore(); }
  mshape(c, q => { q.moveTo(fx, 640); q.lineTo(fx, 520); q.moveTo(fx, fl); q.lineTo(fx, 700); }, null, { seed: 3916, lw: 6 });
  mshape(c, q => { q.moveTo(fx, 520); q.lineTo(fx, 700); }, null, { seed: 3917, lw: 6 + 6 * fl2, ink: hexMix(PB.marigold, '#FFFFFF', 0.3 * (1 - fl2)) });   // the glowing tape
  // two lanes, clear of each other: the far runner (coral) on the far lane, the near one (teal) on the near lane, ~170 px apart,
  // swapping the lead by a stride now and then (neck and neck)
  const xa = 700 + 22 * Math.sin(tc * 2.1), xb = 870 - 22 * Math.sin(tc * 2.1), ph = tc * 15;
  for (const [x, y] of [[xa - 40, 745], [xb - 40, 868]]) { c.save(); c.strokeStyle = 'rgba(43,43,43,0.55)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x - 150 - k * 14, y - 120 + k * 36); c.lineTo(x - 90 - k * 14, y - 120 + k * 36); c.stroke(); } c.restore(); }
  brRunner(c, xa, 745, 270, ph, PB.coral, '#E0A27E', 3920); brRunner(c, xb, 868, 300, ph + Math.PI, PB.teal, '#8D5A3B', 3930);
  c.restore(); }

// ---------- quote_coxon: the quote card (p5_demand.js dmCard's style) types on ----------
const BR_Q = { slide: V0('quote_coxon') + 0.02 };
Object.assign(BR_Q, { pin: BR_Q.slide + 0.3, l1: Math.max(BR_Q.slide + 0.28, brGambling[1]), l2: brWith[1] + 0.26, under: brLives[2] + 0.05 });
const BR_QC = { x: 470, y: 250, w: 980, h: 520 }, BR_QL = [[BR_Q.l1, '…GAMBLING', 84, null], [BR_Q.l2, 'WITH OUR LIVES', 84, PB.coral]];
function brCard(c, t) { const d = t - BR_Q.slide; if (d < 0) return; const off = (1 - snapOut(clamp(d / 0.3))) * 1200, rot = 0.025 * (1 - clamp(d / 0.3)), { x, y, w, h } = BR_QC;
  c.save(); c.translate(x + w / 2 + off, y + h / 2); c.rotate(rot); c.translate(-w / 2, -h / 2);
  mshape(c, q => q.rect(0, 0, w, h), '#FFFDF6', { seed: 3940, dx: 3, dy: 2, lw: 3.4 });
  mshape(c, q => q.rect(0, 0, w, 70), '#5E6A7A', { seed: 3941, dx: 2, dy: 1, lw: 3 });
  c.save(); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(34 + i * 30, 35, 8, 0, 7); c.fill(); } c.restore();
  mtext(c, 'JACOB COXON, SEPTEMBER 2026', w / 2 + 50, 48, 36, '#FFFFFF', { seed: 3942 });
  const LX = 70; BR_QL.forEach(([t0, s, size, col], i) => writeOn(c, t, t0, s, LX, 220 + i * 140, size, col, { rate: 34, align: 'left', seed: 3944 + i * 2 }));
  if (t >= BR_Q.under) { c.save(); c.font = '84px "Marker Felt"'; const uw = c.measureText('WITH OUR LIVES').width; c.restore(); underlineOn(c, t, BR_Q.under, LX - 4, LX + uw + 8, 220 + 140 + 24, { col: PB.coral, lw: 8, seed: 3950 }); }
  c.restore();
  if (t >= BR_Q.pin) { const k = pop(clamp((t - BR_Q.pin) / 0.2)); c.save(); c.translate(x + 170, y + 10); c.scale(k, k); mshape(c, q => q.arc(0, 0, 16, 0, 7), PB.coral, { seed: 3952, dx: 1, dy: 1, lw: 2.6 }); c.restore(); } }

// ---------- the views ----------
Object.assign(VIEWS, {
  test_pen: { mv: MOVE.pan([1.04, 950, 540], { d: 60 }), draw: (c, t) => { brHallView(c, t); swipeLabel(c, t, brSummer[1] + 0.03, 170, 990, 'SUMMER 2026', { size: 34, seed: 3960 }); }, ppl: brPpl },
  two_releases: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.0 }), draw: brReleases, ppl: () => [] },
  sealed: { mv: MOVE.push([2.8, 760, 735]), draw: (c, t) => { brHallView(c, t); swipeLabel(c, t, brOff[2] + 0.05, 850, 860, 'SEALED OFF', { size: 24, seed: 3961 }); }, ppl: brPpl },
  cable_creep: { mv: { a: [1.7, 1000, 596], b: [1.7, 1005, 560] }, draw: brHallView, ppl: brPpl },
  alarm: { mv: { a: [1.7, 1005, 560], b: [1.75, 1005, 552], hits: [[BR_BIG, 10]] }, draw: brHallView, ppl: brPpl },
  loose_cable: { mv: MOVE.hand([1.0, 960, 540], { hand: 1.2 }), draw: brLoose, ppl: () => [] },
  three_racks: { mv: LEVEL.low([1.0, 960, 540]), draw: brAisle, ppl: () => [] },
  pause_sign: { mv: MOVE.push([2.0, 560, 640]), draw: (c, t) => { brHallView(c, t); brNote(c, t); swipeLabel(c, t, brSept[1] + 0.03, 560, 862, 'SEPTEMBER 2026', { size: 24, seed: 3962 }); }, ppl: brPpl },
  coxon: { mv: MOVE.hand([1.6, 960, 590], { hand: 1.0 }), draw: brCxView, ppl: t => [P2(brCxX(twos(t)), BR_CX.y, BR_CX.H, 'brCox')] },
  coxon_door: { mv: { a: [2.1, 1150, 670], b: [2.17, 1150, 670], hits: [[BR_SLAM, 5]] }, draw: brDoorView, ppl: t => [P2(brCdX(twos(t)), 912, 440, 'brCox')] },
  race_track: { mv: MOVE.pan([1.05, 960, 560], { d: 80 }), draw: brTrack, ppl: () => [] },
  quote_coxon: { mv: MOVE.push([1.0, 960, 530]), draw: (c, t) => { deskTop(c, hexMix('#D5DCE6', '#FFFFFF', 0.25), 3965); brCard(c, t); }, ppl: () => [] } });
Object.assign(ALIVE_QUIET, {});
Object.assign(LAYOUT_OK, {});

// ---------- sounds: every visible action, nothing without one ----------
// Bed: the hall hum (Part 5's: office-ambience low-passed at 600 Hz, -32) from the slide in, ONE bed over the hall views and their inserts; it stops
// when the door shuts behind Coxon (BR_SLAM). No bed under the track or the card.
BEDS.push(['office-ambience', V0('slide:test_pen'), BR_SLAM, bedGain('office-ambience', -32), { lp: 600 }]);
// BIG BEAT (BR_BIG, ~0.45 s after "computers."): the beacon bursts on: message-pop (the dry blip) + wood-hard-hit (the rack thunk) +
// drum-impact-subtle (dry low body), the camera jolt; then a quieter blip every 0.6 s while it spins.
EVENT_BLOCKS.push((add, ev, S) => {
  // test_pen: wk1 walks off with the padlock (steps + keys), turns; the tag; the engineer's eyebrows, uncrossing, two taps on the glass
  ev.push(...stepEvents(BR_W1.go, BR_W1.arrive, BR_W1.x1 - BR_W1.x0, { gain: -26, stride: 120 })); add(BR_W1.go + 0.05, 'keys-moving', -30); add(BR_W1TURN, 'sweep-small', -32);
  add(brSummer[1] + 0.03, S.badge, -14); add(brOpenAI[1] + 0.05, 'sweep-small', -32); add(BR_TAP - 0.4, 'sweep-small', -32);
  add(BR_TAP + 0.08, 'metal-tap-pin', brLv('metal-tap-pin', -30)); add(BR_TAP + 0.26, 'metal-tap-pin', brLv('metal-tap-pin', -32));
  // two_releases: the sheets slide in, the tags, ALARMING, the highlights, the doodles
  add(BR_RL.in[0], S.slide, -14); add(BR_RL.in[1], S.slide, -16); add(BR_RLT[0], S.badge, -14); add(BR_RLT[1], S.badge, -15);
  ev.push(...cueEvents([{ t: brAlarm[1] + 0.02, kind: 'slap' }])); add(BR_HL, S.write, -20);
  add(brTested[1] + 0.02, S.write, -18); add(brSetups[1] + 0.02, S.write, -19);
  // sealed: tape, tape, the tag; the rack flares; the cable noses out under the door
  BR_TAPE.forEach((tt, i) => { add(tt - 0.04, 'quick-swoosh-accent', -24); add(tt, 'paper-slide', -14 - i); }); add(brOff[2] + 0.05, S.badge, -14);
  add(BR_GLOW, 'sparkle-whoosh', brLv('sparkle-whoosh', -32)); add(brGot[1] + 0.02, 'whoosh-air', -26); add(brOut[1] + 0.05, 'sweep-small', -28);
  // cable_creep: it slides on, across the floor, plugs into the rack
  add(V0('cable_creep') + 0.08, 'sweep-small', -28); add(brOnto[1], 'whoosh-air', -26); add(brInternet[1] + 0.1, 'sparkle-whoosh', brLv('sparkle-whoosh', -32));
  add(brInto[1], 'metal-tap-pin', brLv('metal-tap-pin', -26)); add(brInto[1] + 0.02, 'light-switch', -24);
  // alarm: the rack's lights go red one by one, THE BEACON, its blips
  for (let i = 1; i <= 8; i++) { const tt = brInto[1] + (brComp[2] - brInto[1]) * i / 8; if (i % 2 === 0) add(tt, 'message-pop', -30); }
  add(BR_BIG, 'message-pop', -10); add(BR_BIG, 'wood-hard-hit', -10); add(BR_BIG + 0.005, 'drum-impact-subtle', -6);
  for (let k = BR_BIG + 0.6; k < V1('alarm') - 0.05; k += 0.6) add(k, 'message-pop', -26);
  // loose_cable: the tag, the loop, the pulses, the spark
  add(brConf[1] + 0.12, S.badge, -14); add(brWrong[1] + 0.02, S.write, -18); add(BR_LP, 'sparkle-whoosh', brLv('sparkle-whoosh', -32));
  add(BR_SPARK, 'light-switch', -20); add(BR_SPARK + 0.02, 'sparkle-arcade', brLv('sparkle-arcade', -34));
  // three_racks: three beacons (blip + soft thunk each), the tag, their blips
  BR_TRL.forEach((tt, i) => { add(tt, 'message-pop', -14 - i); add(tt + 0.005, 'wood-hard-hit', -22); }); add(brOrgs[1] + 0.02, S.badge, -14);
  for (let k = BR_TRL[2] + 0.6; k < V1('three_racks') - 0.05; k += 0.6) if (Math.abs(k - (brOrgs[1] + 0.02)) > 0.15) add(k, 'message-pop', -28);
  // pause_sign: the reach, the flip, the power-down, his sigh, the doodle, the lever, the tag
  add(brPausing[1] - 0.1, 'sweep-small', -30); add(BR_FLIP0, 'paper-flick', -16); add(BR_FLIP0 + 0.03, 'whoosh-air', -28);
  add(BR_OFF, 'tape-switch', -18); add(BR_OFF + 0.02, 'light-switch', -24);
  add(BR_OFF + 0.45, 'vox-sigh', voxGain('vox-sigh', -30));
  add(BR_NOTE, S.pop, -18); add(BR_PULL, 'gear-metal-lock', brLv('gear-metal-lock', -30)); add(brSept[1] + 0.03, S.badge, -14);
  // coxon: typing, the tag, the lid shuts, he steps over, the laptop into the box, one quiet sigh
  add(V0('coxon') + 0.02, S.typing, -30); add(brJacob[1] + 0.03, S.badge, -14); add(BR_LT.close1, 'lock-tap', brLv('lock-tap', -28));
  add(BR_CX.step, 'wood-porch-step', -32); add(BR_LT.lift, 'quick-swoosh-accent', -30); add(BR_LT.drop, 'wood-plank-pile', -24);
  add(BR_LT.drop + 0.06, 'vox-sigh', voxGain('vox-sigh', -30));
  // coxon_door: his steps out, the door shuts (the hum stops), QUITS, his shoulders drop
  ev.push(...stepEvents(BR_CD.t0, BR_CD.t1, BR_CD.x1 - BR_CD.x0, { gain: -26, stride: 120 })); add(BR_CD.slam0, 'creak-door-wind', -28);
  add(BR_SLAM, 'door-hard-shut', -12); ev.push(...cueEvents([{ t: brQuits[1] + 0.02, kind: 'slap' }])); add(brWrites[1] - 0.1, 'sweep-small', -30);
  // race_track: the run (feet), the whoosh past, the finish line flares
  for (let k = V0('race_track') + 0.05; k < V1('race_track') - 0.05; k += 0.21) add(k, 'grass-step', -30 - ((k * 10) % 2 > 1 ? 2 : 0));
  add(brRacing[1], 'whoosh-air', -24); add(brSuper[1], 'sparkle-whoosh', brLv('sparkle-whoosh', -28));
  // quote_coxon: the card slides in, the pin, each line writes, the underline
  add(BR_Q.slide, S.slide, -14); add(BR_Q.pin, S.pop, -18); add(BR_Q.l1, S.write, -16); add(BR_Q.l2, S.write, -16); add(BR_Q.under, S.write, -18); });
