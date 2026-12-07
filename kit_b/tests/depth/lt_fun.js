// The 'fun' camera test (6 Dec 2026, owner: "can you have more fun with it? And also, think of how we could populate the
// background ... and the use case for that", then "Yes, render it"). Loaded after lt_depth.js when window.CAM = 'fun'.
// 7 Dec round 2 (owner: "Keep all of it, fix the clipped plus sign"; the art "a bit meh", the counters "feel extra" in 3D, "Feels
// all over the place", cues "appear too fast": then "Add the pauses"): beats inserted at four silences of the take, every move
// short and smooth, holds with a slow drift (never frozen), the ledger and burn meter fade out in 3D, ink outlines on the 3D
// props, flatter light, no tilt-shift blur, a dotted lower page under the torn edge.
// 7 Dec round 4, CALM (owner: "the pauses should be removed because the problem is not the narration, it's how fast certain visual
// cues move ... adjust the timing and spacing of the visuals according to it"; then "Drop chapter cards"): the take's own timing
// (fun.html sets window.CALM, no PAUSES). One view per phrase, four in all, each reached by one slow move or a cut; entrances
// ~1.6x slower; nothing arrives within ~0.8 s of the last thing (cues on one phrase rise together). Views (move -> hold):
//   15.1 the 2D page; "Now take" 15.18: it tips back (1.0 s) and the camera rises with it; "burn" 16.47: ONE slow move down to a
//        three-quarter view of the bars (16.5-18.1) as the 2026 + 2027 bars rise together, the dashed 2028 bar on "2028" 17.37;
//        REPORTED on "as reported" 18.33   (15.1-19.2)
//   "With no new money" 19.28: a slow push to him (19.2-20.4), + NEW MONEY rises beside him (19.4), crossed out on "coming in"
//        (20.35); a gentle vertigo to the cut; the sign stays crossed out (no fall: one thing less)   (19.2-21.4)
//   "cash runs out" 21.47: CUT to the torn edge; the bills slide off and tumble, slower   (21.4-22.65)
//   "late July 2028" 22.70: CUT onto the clock; the month hand slows and stops, the jolt on "2028" 23.62; the camera rolls with the
//        hand a little as it slows (no spinning world); slow pull back to him (right of the clock), "That's our maths" 25.0
//        (22.65-26.17)
// The populated page: the timeline road (chapter landmarks 2015 -> now) that runs out at a torn page edge, the $500B compute
// promises as pencil-dashed outlines on the horizon (promised, not built, never added in; seen in the vertigo and the crane only),
// and desk props at the edges (a giant pencil, an eraser, a coffee ring, the sticky note). No floor shadow (owner: "No shadow").

const FUN = { XE: 16.5, road: { x0: -47, z: 3.0, d: 2.8 }, host: [1.0, 2.8], billsAt: [12.0, 4.1],
  drops: [5, 4, 3, 2, 1, 0].map(k => 21.5 + 0.12 * k),   // bill i slides at drops[i]: the top one (i = 5) first, on "cash runs out"
  // the sign rises as the push starts, is crossed out on "coming in" (20.35) and stays crossed out to the cut (no fall)
  money: { x: -1.5, z: 1.4, up: 19.4, cross: 20.35, fall: 99 }, clockC: [4.2, (1128 - 470) / 120, -0.4], clockR: 380 / 120 };
// the cuts: to the torn edge in the second beat, just before "cash runs out"; onto the month hand 0.62 s before the stop on "2028"
const FCUT = { push: 19.2, edge: 21.4, clock: 22.65, off: 24.2, back: 25.6, end: 26.17 };
CLK.run = [19.6, 23.62];   // the countdown starts as the clock stands up behind him (19.25) and stops on "2028" (23.62): slow by the cut
CLK.hands = 15.9;   // the clock card stands up with the set as the page tips (not 0.15 s before + NEW MONEY)
BARS[1].at = 16.62;   // 2026 + 2027 rise together on "burn" (one group, 0.15 s apart); the dashed 2028 on "2028" (17.37)
POPS[0].t1 = 19.6;   // REPORTED (on "as reported", 18.33) stays into the push, then fades
Object.assign(CAP, { on: 23.62, pop: 23.68, w1: 23.8, w2: 24.85, off: FCUT.end });
CNT_A = t => t < 15.25 ? 1 : t < 15.75 ? 1 - E((t - 15.25) / 0.5) : t < 26.17 ? 0 : E(clamp((t - 26.17) / 0.5));   // counters: gone in 3D
// STYLE (7 Dec, owner: "Show me options"): 'base' = round 2; 'ink' = hand-drawn: every surface unlit (its exact 2D colours, like
// the presenter) and outlined in marker; 'warm' = storybook light: a warm low key, cool fill, cast shadows, vignette and grain
const STYLE = window.STYLE || 'base';
const FUN_LIGHT = STYLE === 'warm' ? { key: '#FFC98A', keyI: 3.8, fill: '#B9CCF5', fillI: 0.45, sky: '#FFE9CC', ground: '#A8865A', skyI: 0.65 }
  : { keyI: 1.7, fillI: 0.95, skyI: 1.6, sky: '#FFFAF0', ground: '#EADBC0' };   // base: flatter, brighter: closer to the 2D page
function styleBuild(G) { const { THREE } = window.POP3D, S = G.S; if (STYLE !== 'ink') return;
  const basic = m => m.isMeshBasicMaterial ? m : new THREE.MeshBasicMaterial({ map: m.map || null, color: m.color ? m.color.clone() : 0xffffff, transparent: m.transparent, opacity: m.opacity,
    depthWrite: m.depthWrite, side: m.side, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, fog: true });
  S.scene.traverse(o => { if (o.isMesh && o.material) o.material = Array.isArray(o.material) ? o.material.map(basic) : basic(o.material); });
  [...G.bars, G.clock, ...G.bills, ...G.marks, G.money, G.sheet].forEach(g => inkHull(g.userData.body, 0.11)); G.host.userData.face.material.color.set('#FFFFFF');
  S.scene.background = new THREE.Color(PB.paper); S.scene.fog.color.set(PB.paper); }   // ink: bold marker outlines, the page's own paper colour, no haze tint
function funPost(c) { if (STYLE !== 'warm') return; const W = c.canvas.width, H = c.canvas.height; c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.35, W / 2, H / 2, H * 1.05); g.addColorStop(0, 'rgba(90,50,20,0)'); g.addColorStop(1, 'rgba(80,40,15,0.5)');
  c.fillStyle = g; c.fillRect(0, 0, W, H); grain(c, 26000, 'rgba(80,50,20,0.06)', 4, 1.2); c.restore(); }
const NOTILT = { band: [0, 1], blur: 0 };
const LANDMARKS = [{ x: -42, yr: '2015', name: 'THE PROMISE', icon: 'scroll' }, { x: -35.5, yr: '2022', name: 'THE BUTTON', icon: 'enter' },
  { x: -29, yr: '2023', name: 'FIVE DAYS', icon: 'calendar' }, { x: -22.5, yr: '2024', name: 'THE FIGHT', icon: 'papers' }, { x: -16, yr: '2026', name: 'LAST RESORT', icon: 'ad' }];

const fTex = cv => { const { THREE } = window.POP3D, T = new THREE.CanvasTexture(cv); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 8; return T; };
const fCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const fRnd = i => { const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };
const tornX = sy => FUN.XE + 0.3 * Math.sin(sy * 0.83 + 1.1) + 0.18 * Math.sin(sy * 2.71 + 0.3) + 0.16 * (fRnd(Math.round(sy * 5)) - 0.5) + 0.07 * (fRnd(Math.round(sy * 5) + 999) - 0.5);   // a torn, irregular edge

function landmarkDraw(q, L, W, H) { mshape(q, p => rrect(p, 10, 10, W - 20, H - 20, 22), '#FFFDF6', { seed: 4000 + L.x * 3, lw: 7 });
  const cx = W / 2, cy = H * 0.44;
  if (L.icon === 'scroll') { mshape(q, p => rrect(p, cx - 120, cy - 110, 240, 200, 10), '#F3E6C8', { seed: 4010, lw: 5 });
    for (let i = 0; i < 4; i++) hair(q, p => { p.moveTo(cx - 90, cy - 60 + i * 34); p.lineTo(cx + 90, cy - 60 + i * 34); }, 4011 + i, { lw: 4 });
    mshape(q, p => p.arc(cx + 80, cy + 70, 34, 0, 7), PB.coral, { seed: 4016, lw: 4 }); mtext(q, 'NON-PROFIT', cx, cy - 78, 34, null, { seed: 4017 }); }
  else if (L.icon === 'enter') { mshape(q, p => rrect(p, cx - 130, cy - 100, 260, 190, 26), '#E7E2DA', { seed: 4020, lw: 6 });
    mshape(q, p => rrect(p, cx - 108, cy - 88, 216, 150, 18), '#FFFFFF', { seed: 4021, lw: 4 }); mtext(q, 'ENTER', cx - 10, cy - 20, 44, null, { seed: 4022 });
    hair(q, p => { p.moveTo(cx + 60, cy - 50); p.lineTo(cx + 60, cy + 20); p.lineTo(cx - 40, cy + 20); p.moveTo(cx - 20, cy); p.lineTo(cx - 42, cy + 20); p.lineTo(cx - 20, cy + 40); }, 4023, { lw: 7 }); }
  else if (L.icon === 'calendar') { for (let i = 0; i < 5; i++) { const x = cx - 150 + i * 60; mshape(q, p => p.rect(x, cy - 50, 54, 80), '#FFFFFF', { seed: 4030 + i, lw: 4 });
      hair(q, p => { p.moveTo(x + 8, cy - 40); p.lineTo(x + 46, cy + 20); p.moveTo(x + 46, cy - 40); p.lineTo(x + 8, cy + 20); }, 4040 + i, { ink: PB.coral, lw: 6 }); }
    mtext(q, 'NOV', cx, cy - 72, 40, null, { seed: 4049 }); }
  else if (L.icon === 'papers') { for (let i = 0; i < 4; i++) mshape(q, p => p.rect(cx - 110 + i * 6, cy + 50 - i * 34, 220, 40), '#FFFFFF', { seed: 4050 + i, lw: 4 });
    mtext(q, 'LAWSUIT', cx + 10, cy - 74, 40, null, { seed: 4055, ink: PB.coral }); }
  else { mshape(q, p => rrect(p, cx - 120, cy - 90, 240, 150, 30), '#FFE9A8', { seed: 4060, lw: 6 }); mtext(q, 'AD', cx, cy + 20, 96, null, { seed: 4061 }); }
  mtext(q, L.name, cx, H - 92, 54, null, { seed: 4070 + L.x }); mtext(q, L.yr, cx, H - 38, 40, null, { seed: 4080 + L.x, ink: PB.coral }); }

function promiseDraw(q, W, H, label, s) { q.save(); q.strokeStyle = '#7E74A8'; q.lineWidth = 7; q.setLineDash([26, 18]); q.lineJoin = 'round';
  const box = (x, y, w, h) => q.strokeRect(x, y, w, h), base = H - 20;
  box(40, base - 300, W - 80, 300); box(140, base - 420, W - 400, 120); box(W - 230, base - 560, 90, 260);   // the hall, its upper tier, a cooling tower
  for (let i = 0; i < 4; i++) { q.beginPath(); q.arc(190 + i * 120, base - 450, 36, 0, 7); q.stroke(); }   // roof fans
  for (let i = 0; i < 8; i++) box(80 + i * ((W - 160) / 8), base - 210, (W - 160) / 8 - 30, 90);   // server-hall windows
  q.restore(); if (label) { mtext(q, label, W / 2, base - 40, 86, null, { seed: s, ink: '#6A5F96' }); } }

// a marker outline round a solid 3D prop (inverted hull: the back faces, pushed out along the normals, in ink)
function inkHull(mesh, w = 0.06) { const { THREE } = window.POP3D, m = new THREE.MeshBasicMaterial({ color: PB.ink, side: THREE.BackSide });
  m.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = vec3(position) + normalize(normal) * ${w.toFixed(3)};`); };
  const h = new THREE.Mesh(mesh.geometry, m); mesh.add(h); return h; }
function funBuild(G) { const { THREE, paperMat } = window.POP3D, S = G.S;
  S.floor.visible = false;
  // the page as a thick sheet that ENDS: a torn right edge at x = XE (the runway runs out), a lower page far below in the haze
  const tile = S.floor.material.map, top = tile.clone(); top.repeat.set(1 / 12, 1 / 12); top.wrapS = top.wrapT = THREE.RepeatWrapping; top.needsUpdate = true;
  const sh = new THREE.Shape(); sh.moveTo(-400, -400); sh.lineTo(FUN.XE, -400); for (let sy = -90; sy <= 90; sy += 0.2) sh.lineTo(tornX(sy), sy); sh.lineTo(FUN.XE, 400); sh.lineTo(-400, 400); sh.closePath();
  const slab = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false }), [paperMat({ map: top }), paperMat({ color: '#E6D6B8' })]);
  slab.rotation.x = -Math.PI / 2; slab.position.y = -0.502; slab.receiveShadow = true; S.scene.add(slab);
  const lowT = tile.clone(); lowT.repeat.set(900 / 12, 900 / 12); lowT.wrapS = lowT.wrapT = THREE.RepeatWrapping; lowT.needsUpdate = true;
  const below = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), paperMat({ map: lowT, color: '#D8C6A4' })); below.rotation.x = -Math.PI / 2; below.position.y = -45; S.scene.add(below);   // a lower page: dotted paper, a shade darker
  // the torn edge inked: a marker line along the top of the tear
  const ev = []; for (let sy = -90; sy <= 90; sy += 0.2) { const x = tornX(sy); ev.push(x - 0.11, 0.004, -sy, x + 0.015, 0.004, -sy); }
  const eg = new THREE.BufferGeometry(), idx = []; for (let i = 0; i + 1 < ev.length / 6; i++) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  eg.setAttribute('position', new THREE.Float32BufferAttribute(ev, 3)); eg.setIndex(idx); S.scene.add(new THREE.Mesh(eg, new THREE.MeshBasicMaterial({ color: PB.ink, side: THREE.DoubleSide })));
  // the page that tips back: at the start it fills the frame exactly (the 2D shot: a sketchbook page, its border just inside the
  // frame, its spiral binding along the top), then it falls back like the page of a pop-up book and lies on the bigger page
  const SW = 18.4, SH = 10.6, PP = 120, sc = fCanvas(SW * PP, SH * PP), sq = sc.getContext('2d'); sq.fillStyle = PB.paper; sq.fillRect(0, 0, sc.width, sc.height); sq.fillStyle = PB.dot;
  for (let y = 72; y < sc.height; y += 144) for (let x = 72; x < sc.width; x += 144) { sq.beginPath(); sq.arc(x, y, 6.6, 0, 7); sq.fill(); }
  grain(sq, 9000, 'rgba(120,90,50,0.05)', 20, 3);
  hair(sq, p => p.rect(40, 40, sc.width - 80, sc.height - 80), 4090, { lw: 14 });
  for (let x = 150; x < sc.width - 100; x += 150) { sq.save(); sq.strokeStyle = '#5A5A62'; sq.lineWidth = 14; sq.beginPath(); sq.ellipse(x, 52, 24, 44, 0, 0, 7); sq.stroke(); sq.restore(); }
  G.sheet = S.card({ canvas: sc, w: SW, h: SH, thick: 0.05, side: '#E2D0AE' }); G.sheet.position.set(1.0, 0, 1.5); G.sheet.userData.showFlat = true;
  // the timeline road, printed on the page: chapter years, NOW, THE RUNWAY; it stops short of the torn edge
  const R = FUN.road, len = FUN.XE - 0.9 - R.x0, PPU = 60, rc = fCanvas(Math.round(len * PPU), Math.round(R.d * PPU)), rq = rc.getContext('2d'), RX = x => (x - R.x0) * PPU;
  mshape(rq, p => p.rect(4, 6, rc.width - 8, rc.height - 12), '#E9DCC4', { seed: 4100, lw: 5 });
  for (let x = R.x0 + 1; x < FUN.XE - 2; x += 2.2) { rq.fillStyle = '#FFFDF6'; rq.fillRect(RX(x), rc.height / 2 - 4, 0.9 * PPU, 8); }
  LANDMARKS.forEach(L => mtext(rq, L.yr, RX(L.x), rc.height - 22, 50, null, { seed: 4110 + L.x, ink: PB.ink }));
  mtext(rq, 'NOW', RX(3.4), rc.height - 22, 46, null, { seed: 4120, ink: PB.coral }); mtext(rq, 'THE RUNWAY →', RX(9.0), rc.height - 22, 46, null, { seed: 4121 });
  S.decal({ canvas: rc, w: len, d: R.d, x: R.x0 + len / 2, z: R.z });
  // the chapter landmarks along the road (the story so far), each a pop-up card behind it
  G.marks = LANDMARKS.map(L => { const cv = fCanvas(600, 520); landmarkDraw(cv.getContext('2d'), L, 600, 520);
    const g = S.card({ canvas: cv, shape: 'round', w: 6.0, h: 5.2, r: 0.3, side: '#B9A684' }); g.position.set(L.x, 0, -1.6); g.rotation.y = 0.12; return g; });
  // the $500B promises on the horizon: pencil-dashed outlines, never built, washed by the haze
  G.promises = [[-26, 'PROMISED'], [-6, '$500B'], [7, null]].map(([x, lab], i) => { const cv = fCanvas(1280, 760); promiseDraw(cv.getContext('2d'), 1280, 760, lab, 4200 + i);
    const m = new THREE.MeshBasicMaterial({ map: fTex(cv), transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide }), geo = new THREE.PlaneGeometry(17, 10.1); geo.translate(0, 5.05, 0);
    const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, 0, -44 - i * 3); S.scene.add(mesh); return mesh; });
  // desk props: a giant pencil, an eraser, a coffee ring, the sticky note from ch 2
  const pencil = new THREE.Group(), body = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 22, 6), paperMat({ color: '#F2B640' }));
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2.4, 6), paperMat({ color: '#E9C9A0' })); tip.position.y = 12.2;
  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.85, 6), paperMat({ color: '#3B3B3B' })); lead.position.y = 13.0;
  const fer = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.74, 1.4, 12), paperMat({ color: '#B9B4A8' })); fer.position.y = -11.7;
  const rub = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 1.4, 12), paperMat({ color: '#EE8F95' })); rub.position.y = -13.1;
  pencil.add(body, tip, lead, fer, rub); [body, tip, fer, rub].forEach(m => inkHull(m, 0.07)); pencil.traverse(o => { o.castShadow = true; o.receiveShadow = true; }); pencil.rotation.set(0, 0.42, Math.PI / 2); pencil.position.set(-62, 0.7, 6); S.scene.add(pencil);
  const eraser = new THREE.Mesh(new THREE.BoxGeometry(5, 1.6, 2.6), [paperMat({ color: '#EE8F95' }), paperMat({ color: '#EE8F95' }), paperMat({ color: '#F4A9AE' }), paperMat({ color: '#EE8F95' }), paperMat({ color: '#8FB3E0' }), paperMat({ color: '#EE8F95' })]);
  eraser.position.set(-49, 0.8, 7); eraser.rotation.y = -0.5; eraser.castShadow = true; S.scene.add(eraser); inkHull(eraser, 0.07);
  const ring = fCanvas(512, 512), rg = ring.getContext('2d'); rg.strokeStyle = 'rgba(140,92,48,0.38)'; rg.lineWidth = 26; rg.beginPath(); rg.arc(256, 256, 200, 0.3, 6.0); rg.stroke();
  rg.lineWidth = 9; rg.strokeStyle = 'rgba(140,92,48,0.22)'; rg.beginPath(); rg.arc(262, 250, 222, 0, 7); rg.stroke(); S.decal({ canvas: ring, w: 9, d: 9, x: 10, z: -10 });
  const st = fCanvas(300, 300), stq = st.getContext('2d'); stq.fillStyle = '#FFE27A'; stq.fillRect(0, 0, 300, 300); hair(stq, p => { p.moveTo(50, 150); for (let i = 0; i < 6; i++) p.quadraticCurveTo(70 + i * 35, 90 + (i % 2) * 120, 85 + i * 35, 150); }, 4300, { lw: 7 });
  const sticky = S.card({ canvas: st, w: 3, h: 3, thick: 0.03, side: '#E8C24E' }); setHinge0(sticky, 0); sticky.userData.showFlat = true; sticky.visible = true; sticky.position.set(7.5, 0.01, 8.2);
  // "+ NEW MONEY": stands up behind him, is crossed out, falls back flat (and is gone)
  // on a post, so the sign sits at his head height in the vertigo shot (a floor card stays below the frame there); the whole sign
  // swings up from the floor and falls back to it about the post's foot
  G.moneyCv = fCanvas(620, 300); G.money = S.card({ canvas: G.moneyCv, shape: 'round', w: 4.4, h: 2.13, r: 0.14, side: '#9BC7AE' });
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.4, 0.12), paperMat({ color: '#B08A5C' })); post.position.set(0, 1.7, -0.1); post.castShadow = true; inkHull(post, 0.04);
  G.moneySign = new THREE.Group(); G.moneySign.position.set(FUN.money.x, 0, FUN.money.z); S.scene.add(G.moneySign); G.moneySign.add(post, G.money); G.money.position.set(0, 3.2, 0);
  // the bills: a stack lying on the runway near the edge; each sits in a parent that slides and tumbles it off the page
  G.billP = G.bills.map((g, i) => { const P = new THREE.Group(); S.scene.add(P); P.add(g); g.position.set(0, 0, 0); g.userData.body.material[0].color.set('#A9D6BB');   // a note's back is green too, not kraft (it shows as it tumbles)
    g.rotation.set(-Math.PI / 2, 0, 0); return P; });
  G.bars.forEach(g => { g.userData.showFlat = false; }); styleBuild(G); }
const setHinge0 = (g, p) => window.POP3D.setHinge(g, p);

function moneyDraw(G, t) { const q = G.moneyCv.getContext('2d'), L0 = LAYOUT; LAYOUT = null; q.reset();
  mshape(q, p => rrect(p, 10, 10, 600, 280, 26), '#FFFDF6', { seed: 3110, lw: 6 }); mtext(q, '+ NEW MONEY', 310, 178, 74, null, { seed: 3111, ink: PB.green || '#2F7A54' });
  const g = E(clamp((t - FUN.money.cross) / 0.5)); if (g > 0) { q.save(); q.strokeStyle = PB.coral; q.lineWidth = 16; q.lineCap = 'round'; q.beginPath(); q.moveTo(50, 210); q.lineTo(50 + 520 * g, 210 - 120 * g); q.stroke(); q.restore(); }
  LAYOUT = L0; window.POP3D.refresh(G.money); }

function funUpdate(G, t) { const { setHinge } = G, M = FUN.money;
  // the page tips back from standing (the 2D frame) to lying flat, a small bounce, then it is the floor
  const fu = clamp((t - 15.25) / 1.0), bounce = t > 16.25 && t < 16.6 ? 0.035 * Math.sin(Math.PI * (t - 16.25) / 0.35) : 0;
  setHinge(G.sheet, t < 16.6 ? Math.max(0, 1 - fu * fu) + bounce : 0);   // it stays, lying on the page
  // + NEW MONEY
  if (t >= M.up - 0.05 && t < M.fall + 0.6) moneyDraw(G, t);
  const mp = t < M.fall ? flapRise((t - M.up) * CK, 0.45) : Math.max(0, 1 - ((t - M.fall) / 0.34) ** 2); G.moneySign.rotation.x = -(1 - mp) * Math.PI / 2; G.moneySign.visible = mp > 0.001; setHinge(G.money, 1);
  // landmarks stand; bills: lying in a stack, the top one goes first, slides to the torn edge, tips and tumbles off
  G.marks.forEach(g => setHinge(g, 1)); G.promises.forEach(m => { m.visible = t > 19.0 && t < FCUT.edge; });   // the $500B outlines: behind him in the push and vertigo   // the $500B outlines: vertigo and crane only
  G.bills.forEach((g, i) => { const P = G.billP[i], d = t - FUN.drops[i], [bx, bz] = FUN.billsAt; g.rotation.set(-Math.PI / 2, 0, 0); g.visible = true;
    const y0 = 0.07 + i * 0.072; if (d < 0) { P.position.set(bx + (i % 2) * 0.25 - 0.1, y0, bz - i * 0.06); P.rotation.set(0, (i % 3 - 1) * 0.04, 0); return; }
    const sl = 0.45, slide = 4.3 * clamp(d / sl) ** 2; if (d < sl) { P.position.set(bx + slide, y0, bz - i * 0.06); P.rotation.set(0, 0, 0); return; }
    const s = d - sl; P.position.set(bx + 4.3 + 6.0 * s, y0 - 9 * s * s, bz - i * 0.06 + 0.9 * s); P.rotation.set(0.6 * s, 0.4 * s * (i % 2 ? 1 : -1), -Math.min(1.5, s * 3.2) - 1.6 * s);   // slower: a drift and tumble, not a drop
    g.visible = P.position.y > -30; }); }

// ---------- the camera ----------
const fP = (tg, D, pitch, yaw) => polar(tg, D, pitch, yaw);
const fLerpK = (a, b, u) => ({ pos: V3(a.pos, b.pos, u), tg: V3(a.tg, b.tg, u), fov: lerp(a.fov, b.fov, u) });
const fSmooth = u => u * u * u * (u * (u * 6 - 15) + 10);
function handAng(t) { const run = CLK.run, q = rcEase(since(t, run[0], run[1] - run[0])); return -Math.PI / 2 + q * runwayClockMonths(CLK) * Math.PI * 2; }
// the camera rolls a little with the month hand as it slows (at most ~35 deg) (CALM: the hand spins ~22 turns; a world that spins with it is a blur)
function rollAng(t) { const aF = handAng(CLK.run[1] + 1), X0 = 0.6; return aF - X0 * Math.tanh((aF - handAng(t)) / X0); }
function rideAt(t, D) { const [cx, cy, cz] = FUN.clockC, a = rollAng(t), dir = [Math.cos(a), -Math.sin(a), 0], r = FUN.clockR * 0.22, tg = [cx + dir[0] * r, cy + dir[1] * r, cz + 0.05];
  const sh = t > CLK.run[1] ? 0.12 * Math.exp(-(t - CLK.run[1]) * 9) * Math.sin((t - CLK.run[1]) * 50) : 0;   // the jolt on "2028", softer
  return { pos: [tg[0] + sh, tg[1] + sh * 0.6, tg[2] + D], tg: [tg[0] + sh, tg[1] + sh * 0.6, tg[2]], fov: 44, up: dir }; }
const HEAD = [0.45, 4.0, FUN.host[1]];   // framed a little left of his head, so the whole "+ NEW MONEY" sign fits beside him
const drift = (K, t, t0, d = 0.04) => ({ ...K, pos: V3(K.pos, K.tg, d * clamp((t - t0) / 2)) });   // a slow push on a hold: never frozen
const fLerpU = (a, b, u) => ({ ...fLerpK(a, b, u), up: V3(a.up || [0, 1, 0], b.up || [0, 1, 0], u) });
function funCam(t) { const K = funCam0(t); return { ...K, tilt: NOTILT }; }   // no tilt-shift blur anywhere (7 Dec art pass)
function funCam0(t) { const T = NOTILT, k = (pos, tg, fov, tilt = T, up) => ({ pos, tg, fov, tilt, up });
  const face = k([1.0, 4.0, 20.8], [1.0, 4.0, 2.8], 28);
  if (t < 15.25) return face;
  const crane = { tg: [-2.5, 2.4, 1.2], D: 25, pitch: 16, yaw: 6 };   // a low rise (owner, 7 Dec: from too high the page looks empty)
  if (t < 16.5) { const u = E((t - 15.25) / 1.25), tg = V3(face.tg, crane.tg, u);   // the page falls away; the camera rises with it
    return k(fP(tg, lerp(18, crane.D, u), lerp(0, crane.pitch, u), lerp(0, crane.yaw, u)), tg, 28); }
  const cr = k(fP(crane.tg, crane.D, crane.pitch, crane.yaw), crane.tg, 28);
  const frT = [-3.0, 3.1, 1.4], fr = k(fP(frT, 21, 6, 16), frT, 31);   // a low three-quarter view: the bars, him, room for REPORTED
  if (t < 18.1) return fLerpK(cr, fr, fSmooth((t - 16.5) / 1.6));   // ONE slow move down to the bars as they rise
  if (t < FCUT.push) return drift(fr, t, 18.1);   // HOLD: the three bars, him, REPORTED
  const vD0 = 6.5, vD1 = 10, vYaw = -16, vPitch = 5, hTan = vD0 * Math.tan(20 * RAD), vert = D => k(fP(HEAD, D, vPitch, vYaw), HEAD, 2 * Math.atan(hTan / D) / RAD);
  const frEnd = drift(fr, FCUT.push, 18.1), P1 = FCUT.push + 1.2;
  if (t < P1) return fLerpK(frEnd, vert(vD0), fSmooth((t - FCUT.push) / 1.2));   // a slow push to him
  if (t < FCUT.edge) return vert(lerp(vD0, vD1, ease((t - P1) / (FCUT.edge - P1))));   // HOLD (a gentle vertigo): + NEW MONEY crossed out, the clock behind
  const e0 = k([24.0, 4.5, 12.5], [14.5, 0.0, 3.0], 34), e1 = k([23.4, 3.9, 11.4], [16.2, -2.5, 3.2], 36);   // from out over the void: the torn edge as a cliff
  if (t < FCUT.clock) return fLerpK(e0, e1, ease((t - FCUT.edge) / (FCUT.clock - FCUT.edge)));   // CUT in; HOLD (leaning over a little): the bills go
  const rideD = t => lerp(8.0, 8.5, E((t - FCUT.clock) / (FCUT.off - FCUT.clock)));
  if (t < FCUT.off) return { ...rideAt(t, rideD(t)), tilt: T };   // CUT in; HOLD: the hand slows and stops, the jolt on "2028"
  // the end (owner, 7 Dec: "Drop chapter cards"): a slow pull back to him beside the stopped clock, on "That's our maths"
  const R = { ...rideAt(FCUT.off, rideD(FCUT.off)), tilt: T }, enT = [6.8, 4.3, 1.3], EN = k(fP(enT, 18.5, 6, 8), enT, 36);   // the clock and him, right of it
  if (t < FCUT.back) return fLerpU(R, EN, fSmooth((t - FCUT.off) / (FCUT.back - FCUT.off)));
  return drift(EN, t, FCUT.back, 0.03); }   // HOLD: him and the clock, JULY 2028

// the haze follows the camera height (a far crane must not fog the page; a lens-level camera needs the paper horizon)
function funFog(S) { const y = Math.max(0, S.camera.position.y), n = Math.max(45, 1.6 * y + 20); S.scene.fog.near = n; S.scene.fog.far = n + 80; }

function funEvents() { return [[15.25, SND.turn, -14], [16.25, 'paper-slide', -16], [16.5, SND.swoosh, -26], [FCUT.push, 'whoosh-air', -24],
  [FUN.money.up, 'paper-flick', -16], [FUN.money.cross, SND.write, -16], 
  ...FUN.drops.map(d => [d, 'paper-slide', -20]), [FUN.drops[5] + 0.2, 'cartoon-falling-whistle', -30], [FCUT.off, 'short-wind-swoosh', -28]]; }
