// Direction 2 — "OVERPRINT" (v2, warm): the story is a riso print on cream paper, now with five warm inks
// (tomato, marigold, teal, plum, peach) instead of two. Halftone dots for every tone, new colours where inks cross,
// each ink plate a few pixels out of register (they shift on twos). The value is a price-gun sticker.
// v1 had only blue + pink; the owner (25 Nov) asked for warmth and fuller palettes.
const T2 = { paper: '#F8EDD8', inks: { pe: '#FFAF86', ma: '#FFB000', to: '#F2542D', te: '#00838A', pl: '#6B2D5C' },
  shift: { pe: [0, 0], ma: [3, -2], to: [-3, 2], te: [2, 3], pl: [0, 0] } };
const SIZE2 = { chibi: 340, cartoon: 470, normal: 580 };

function htone(c, density, ang = 0.26, cell = 10) {   // halftone dots on the page grid over the current clip
  if (density <= 0) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(W / 2, H / 2); c.rotate(ang); c.fillStyle = '#000';
  const r = cell * 0.62 * Math.sqrt(clamp(density)), R = Math.hypot(W, H) / 2;
  for (let y = -R; y < R; y += cell) for (let x = -R; x < R; x += cell) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  c.restore();
}
const ANG = { pe: 0.1, ma: 0.0, to: 0.78, te: 0.26, pl: 1.3 };
// paint one shape: knock it out of every plate (unless over), then fill the named plates ('solid' or a halftone density)
function ink(L, path, spec, opts = {}) {
  for (const k in L) {
    const c = L[k];
    if (!opts.over) { c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); path(c); c.fill(); c.restore(); }
    const s = spec[k]; if (s == null) continue;
    if (s === 'solid') { c.beginPath(); path(c); c.fillStyle = '#000'; c.fill(); }
    else clipDo(c, path, () => htone(c, s, ANG[k]));
  }
}
const strokeInk = (c, lw, fn) => { c.save(); c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#000'; c.beginPath(); fn(c); c.stroke(); c.restore(); };
function text2(c, s, x, y, font, align = 'center', ls = '0px') { c.save(); c.font = font; c.letterSpacing = ls; c.textAlign = align; c.fillStyle = '#000'; c.fillText(s, x, y); c.restore(); }

function sticker(L, cx, cy, w, h, rot, lines2, opt = {}) {   // price-gun label, perforated ends, plum type
  const path = p => { p.save(); p.translate(cx, cy); p.rotate(rot); rrect(p, -w / 2, -h / 2, w, h, 10); p.restore(); };
  ink(L, path, opt.pale ? { pe: 'solid' } : { ma: 'solid' });
  for (const k in L) { const c = L[k]; c.save(); c.translate(cx, cy); c.rotate(rot); c.globalCompositeOperation = 'destination-out';
    for (const sx of [-1, 1]) for (let j = -2; j <= 2; j++) { c.beginPath(); c.arc(sx * w / 2, j * h / 5.5, 6, 0, 7); c.fill(); }
    c.restore(); }
  L.pl.save(); L.pl.translate(cx, cy); L.pl.rotate(rot);
  for (const [s, y, font, ls] of lines2) text2(L.pl, s, 0, y, font, 'center', ls || '0px');
  L.pl.restore();
}
// print renderer for the shared rig: each material maps to plates; a plum halftone shadow on the far side
const PRINT_MAT = { skin: { pe: 'solid' }, hair: { pl: 'solid' }, top: { to: 'solid' }, shirt: { ma: 'solid' }, bottom: { te: 'solid' }, shoes: { pl: 'solid' } };
function renderPrint(L, F, lx = 1) {   // lx: +1 light from the right, -1 from the left
  for (const k in L) { L[k].save(); applyT(L[k], F.T); }
  for (const p of F.parts) ink(L, p.path, PRINT_MAT[p.mat]);
  for (const k in L) L[k].restore();
  // far-side shadow band: figure mask minus the mask moved away from the light, filled with plum dots
  const A = layer(), a = A.getContext('2d'); a.save(); applyT(a, F.T); a.fillStyle = '#000'; for (const p of F.parts) { a.beginPath(); p.path(a); a.fill(); } a.restore();
  const B = layer(), b = B.getContext('2d'); htone(b, 0.32, ANG.pl, 8); b.globalCompositeOperation = 'destination-in'; b.drawImage(A, 0, 0);
  b.globalCompositeOperation = 'destination-out'; b.drawImage(A, lx * F.h * 0.16, -F.h * 0.06);   // removes pixels whose neighbour away from the light is inside: what stays is the far-side edge
  L.pl.drawImage(B, 0, 0);
  // face: plum features, paper-white eye shine (knocked out of every plate), tomato blush
  for (const k in L) { L[k].save(); applyT(L[k], F.T); }
  for (const ft of F.feats) {
    if (ft.mat === 'white') { for (const k in L) { const c = L[k]; c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); ft.path(c); c.fill(); c.restore(); } continue; }
    const plate = ft.mat === 'blush' || ft.mat === 'nose' ? 'to' : 'pl';
    if (ft.kind === 'fill') ink(L, ft.path, { [plate]: ft.mat === 'nose' ? 0.55 : 'solid' }, { over: true });
    else strokeInk(L[plate], ft.lw, ft.path);
  }
  for (const k in L) L[k].restore();
}

function drawOverprint(t = 0, opt = {}) {
  const model = opt.model || 'normal';
  const L = {}; for (const k in T2.inks) L[k] = layer().getContext('2d');
  // wall: marigold dots = warm yellow
  clipDo(L.ma, p => p.rect(0, 0, W, 800), () => htone(L.ma, 0.24, ANG.ma));   // one ink only on big areas, so the dots never ripple
  // garage door: peach panel, teal ribs
  ink(L, p => p.rect(120, 170, 690, 630), { pe: 0.5 });
  for (let y = 210; y < 800; y += 52) ink(L, p => p.rect(120, y, 690, 7), { te: 'solid' }, { over: true });
  strokeInk(L.pl, 14, c => { c.moveTo(108, 800); c.lineTo(108, 158); c.lineTo(822, 158); c.lineTo(822, 800); });
  // ceiling lamp + marigold light cone
  strokeInk(L.pl, 5, c => { c.moveTo(980, 0); c.lineTo(980, 96); });
  ink(L, p => { p.moveTo(940, 120); p.lineTo(1020, 120); p.lineTo(1000, 96); p.lineTo(960, 96); p.closePath(); }, { pl: 'solid' });
  ink(L, p => { p.moveTo(950, 122); p.lineTo(1010, 122); p.lineTo(1320, 800); p.lineTo(640, 800); p.closePath(); }, { ma: 0.3 }, { over: true });
  // pegboard (tomato dots) with teal, plum and marigold tools
  ink(L, p => p.rect(1330, 190, 430, 300), { to: 0.28, pe: 0.3 });
  ink(L, p => p.rect(1380, 230, 22, 200), { te: 'solid' }, { over: true });
  ink(L, p => p.rect(1360, 222, 62, 30), { pl: 'solid' }, { over: true });
  ink(L, p => capsule(p, 1480, 240, 1480, 420, 11, 11), { ma: 'solid' }, { over: true });
  ink(L, p => p.arc(1600, 330, 60, 0, 7), { te: 0.7 }, { over: true });
  ink(L, p => p.rect(1680, 230, 40, 180), { pl: 'solid' }, { over: true });
  // floor: tomato + marigold + a little plum
  ink(L, p => p.rect(0, 800, W, 280), { to: 0.34, pl: 0.12, ma: 0.2 });
  ink(L, p => p.rect(0, 796, W, 8), { pl: 'solid' }, { over: true });
  // paint cans
  ink(L, p => rrect(p, 1675, 680, 110, 120, 8), { te: 'solid' }); ink(L, p => p.rect(1675, 726, 110, 36), { ma: 'solid' });
  ink(L, p => rrect(p, 1795, 704, 90, 96, 8), { to: 'solid' }); ink(L, p => p.rect(1795, 740, 90, 28), { pl: 'solid' });
  // workbench + the first machine
  const bx = 1010, by = 640;
  ink(L, p => p.rect(bx + 30, by + 30, 26, 170), { pl: 'solid' }); ink(L, p => p.rect(bx + 600, by + 30, 26, 170), { pl: 'solid' });
  ink(L, p => p.rect(bx + 40, by + 120, 580, 14), { pl: 0.6 });
  ink(L, p => p.rect(bx, by, 660, 32), { pl: 'solid' });
  ink(L, p => rrect(p, 1070, 410, 250, 230, 10), { pe: 'solid', ma: 0.2 });
  strokeInk(L.te, 6, c => rrect(c, 1070, 410, 250, 230, 10));
  for (let y = 560; y < 620; y += 14) strokeInk(L.te, 5, c => { c.moveTo(1100, y); c.lineTo(1290, y); });
  ink(L, p => p.rect(1250, 440, 44, 10), { to: 'solid' }, { over: true });
  sticker(L, 1188, 494, 196, 78, -0.07, [['$40,000', 18, '50px Anton']]);
  ink(L, p => p.ellipse(1340, 846, 340, 16, 0, 0, 7), { pl: 0.5 }, { over: true });
  // the founder, pointing at the machine (body type = opt.model)
  const fx = { chibi: 900, cartoon: 840, normal: 770 }[model], Hh = SIZE2[model];
  ink(L, p => p.ellipse(fx + 6, 882, Hh * 0.22, 16, 0, 0, 7), { pl: 0.6 }, { over: true });
  renderPrint(L, figParts({ model, x: fx, y: 880, H: Hh, f: 1, P: opt.P || [1080, Math.max(500, 880 - Hh * POINT_AT[model])] }));
  // tag: a sticker with a pointer line
  const tag = opt.tag || '1993 · DAY ONE', tn = opt.tagN ?? 99;
  strokeInk(L.pl, 5, c => { c.moveTo(1112, 418); c.lineTo(1000, 300); }); ink(L, p => p.arc(1112, 418, 10, 0, 7), { pl: 'solid' }, { over: true });
  sticker(L, 880, 268, 300, 72, -0.04, [[typed(tag, tn), 16, '44px Anton', '3px']]);
  // the counter: a pile of price stickers, newest on top
  sticker(L, 1640, 122, 400, 112, 0.09, [['$0', 22, '64px Anton']], { pale: true });
  sticker(L, 1660, 108, 420, 116, -0.05, [['COMPANY VALUE', -24, '22px Anton', '5px'], [opt.value || '$40,000', 40, '62px Anton', '2px']]);
  // ink speckle: tiny gaps in each plate, like a real drum print
  let sd = 3; for (const k in L) { const c = L[k], r = rng(sd += 6); c.save(); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 7000; i++) { c.globalAlpha = .4 + r() * .6; c.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2); } c.restore(); }
  // print: each plate in its ink, multiplied onto the paper, slightly out of register
  X.fillStyle = T2.paper; X.fillRect(0, 0, W, H); grain(X, 30000, 'rgba(110,70,30,0.06)', 4, 1.4);
  const j = opt.jit || 0;
  for (const k of ['pe', 'ma', 'to', 'te', 'pl']) {
    const tmp = layer(), tc = tmp.getContext('2d'); tc.fillStyle = T2.inks[k]; tc.fillRect(0, 0, W, H);
    tc.globalCompositeOperation = 'destination-in'; tc.drawImage(L[k].canvas, 0, 0);
    X.save(); X.globalCompositeOperation = 'multiply'; X.globalAlpha = 0.94; X.drawImage(tmp, T2.shift[k][0] + j, T2.shift[k][1] - j); X.restore();
  }
  if (opt.sub !== '') subtitle(X, opt.sub || 'Day one, the price tag reads $40,000.');
}
