// Billion Counter HOST look options (25 Nov 2026): three ways to paint the host + cast + sets. $0, all code.
//   A Bold Ink (thick ink outline, flat warm fills)   B Marker Sketchbook (fine-liner + offset marker fills, face = paper)
//   C Studio Show (walnut desk set, lamp light: outline + shading + rim)
// paintFig works for the host (host.js) and for story people (rig.js figParts), so the cast always matches the host.
const PA = { ink: '#16181D', legs: '#3A3D48', faceless: '#2E2B2A', scribble: '#121010', hat: '#2E8B8B', cream: '#F7EBD5', apricot: '#F4B183', tomato: '#E5533D', teal: '#3F7A7A', tealL: '#4B8884', sage: '#9DB67F', plum: '#6B3F5E', butter: '#F5D06F',
  head: '#F8F6F0', suit: '#3A3D48', shirt: '#FFFFFF', tie: '#E0A93A', shoes: '#1E2026', hand: '#2A2C33', mouth: '#7A2630', tongue: '#E5736A', sweat: '#8FD3E8', steam: '#FFFFFF', pop: '#E5533D',
  white: '#FFFFFF', shadow: '#16181D', rim: '#FFF3D6',
  skin: '#E9A77E', hair: '#3B2A22', top: '#9DB67F', bottom: '#4E5D7E', eye: '#16181D', blush: '#F08A6E', nose: '#D9906A', line: '#16181D' };
const PB = { ink: '#2B2B2B', legs: '#4A4A57', faceless: '#2E2B2A', scribble: '#121010', hat: '#2E8B8B', paper: '#FBF4E6', dot: '#E6D9C0', coral: '#F26B5B', marigold: '#F7B32B', teal: '#2E8B8B', lavender: '#9B8BC4', mint: '#8FD1B0',
  head: '#FBF4E6', suit: '#4A4A57', shirt: '#FBF4E6', tie: '#F7B32B', shoes: '#2E2E36', hand: '#3A3A46', mouth: '#B9473E', tongue: '#F29A8E', sweat: '#7FC8DD', steam: '#FBF4E6', pop: '#F26B5B',
  white: '#FFFFFF', shadow: '#2B2B2B', rim: '#FFFFFF',
  skin: '#F2B58F', hair: '#5A3B2E', top: '#9B8BC4', bottom: '#2E8B8B', eye: '#2B2B2B', blush: '#F28C7E', nose: '#E39C78', line: '#2B2B2B' };
const PC = { ink: '#1C1714', legs: '#3A3D48', faceless: '#2E2B2A', scribble: '#121010', hat: '#2E8B8B', teal: '#3F6E73', tealD: '#335A5E', brass: '#C8962E', brassL: '#E8C46A', burgundy: '#7E2E3A', walnut: '#6B4226', walnutL: '#8A5A36', walnutD: '#4A2C18', cream: '#F3E6CC', shade: '#2F6B4F',
  head: '#F6F1E6', suit: '#3A3D48', shirt: '#FFFFFF', tie: '#D4A23A', shoes: '#1E2026', hand: '#2A2C33', mouth: '#6E2430', tongue: '#E07A6E', sweat: '#8FD3E8', steam: '#FFFFFF', pop: '#C8962E',
  white: '#FFFFFF', shadow: '#2A1A12', rim: '#FFE3A6',
  skin: '#E3A27A', hair: '#2E211B', top: '#7E2E3A', bottom: '#3A4A5E', eye: '#1C1714', blush: '#E98A70', nose: '#CF8C66', line: '#1C1714' };

// a story person's colours on top of a style palette: { skin, hair, top, legs, shoes, tie, hat }
const castPal = (base, p) => ({ ...base, head: p.skin, hand: p.skin, hair: p.hair || base.hair, suit: p.top, legs: p.legs || p.top, shoes: p.shoes || base.shoes, tie: p.tie || base.tie, hat: p.hat || base.hat, shirt: p.shirt || '#FFFFFF' });
let BOIL = 0;   // line-boil step: hand-drawn lines re-roll their wobble each step (stills use 0)
// ---------- figure painter ----------
function groupsOf(list) { const g = []; for (const p of list) { const last = g[g.length - 1]; if (p.g && last && last[0].g === p.g) last.push(p); else g.push([p]); } return g; }
function setT(c, T) { c.translate(T.x, T.y); if (T.rot) c.rotate(T.rot); c.scale(T.f, T.sy || 1); }
function featsDraw(c, F, pal, mode, r) {
  for (const ft of F.feats) {
    if (ft.kind === 'text') { const [px, py] = F.popAt; c.save(); c.translate(px, py); c.scale(F.T.f, 1); c.rotate(0.12);
      c.font = mode === 'marker' ? `${F.r * 0.9}px "Marker Felt"` : `${F.r * 0.85}px Anton`; c.textAlign = 'center'; c.lineJoin = 'round';
      c.lineWidth = F.olw * 1.6; c.strokeStyle = pal.ink; c.strokeText(ft.lw, 0, 0); c.fillStyle = pal.pop; c.fillText(ft.lw, 0, 0); c.restore(); continue; }
    c.save(); if (mode === 'marker') c.translate((r() - 0.5) * 2, (r() - 0.5) * 2);
    c.beginPath(); ft.path(c);
    if (ft.kind === 'fill') { c.fillStyle = pal[ft.mat]; c.fill(); if (ft.mat === 'steam' || ft.mat === 'sweat') { c.lineWidth = F.olw * 0.5; c.strokeStyle = pal.ink; c.stroke(); } }
    else { c.lineWidth = ft.lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = pal[ft.mat]; c.stroke(); }
    c.restore();
  }
}
function streaks(c, fill, seed) { const r = rng(seed); c.save(); c.globalAlpha = 0.5; lines(c, -0.42, 11, 0, hexMix(fill, '#000000', 0.13), () => r() < 0.35 ? 1 + r() * 6 : 0); c.restore();
  c.save(); c.globalAlpha = 0.35; lines(c, -0.42, 23, 0, hexMix(fill, '#FFFFFF', 0.25), () => r() < 0.3 ? 2 + r() * 5 : 0); c.restore(); }
// mode: 'bold' | 'marker' | 'lit'.  opt.light points TOWARD the light.
function paintFig(c, F, pal, mode = 'bold', opt = {}) {
  const olw = F.olw || F.h * 0.07, as = F.armStart ?? F.parts.length, r = rng(opt.seed || 7), light = opt.light || [-1, -0.6];
  const body = groupsOf(F.parts.slice(0, as)), arms = groupsOf(F.parts.slice(as));
  if (mode === 'marker') {
    // work on a canvas just around the figure (much faster than full-frame layers); line jitter re-rolls with BOIL
    const HH = F.H || F.h * 5, bx = Math.floor(F.T.x - 0.75 * HH), by = Math.floor(F.T.y - 1.45 * HH), bw = Math.ceil(1.5 * HH), bh = Math.ceil(1.6 * HH);
    const lay = () => { const q = document.createElement('canvas'); q.width = bw; q.height = bh; return q; }, LT = cc => { cc.translate(-bx, -by); setT(cc, F.T); };
    const M2 = lay(), l2 = M2.getContext('2d'); l2.lineJoin = 'round'; l2.lineCap = 'round'; const rj = rng((opt.seed || 7) + BOIL * 101);
    const dx = olw * 1.3, dy = olw * 0.9, mk = gs => { for (const g of gs) {
      l2.save(); LT(l2); l2.translate(dx, dy); l2.beginPath(); for (const p of g) p.path(l2); l2.fillStyle = pal[g[0].mat]; l2.fill('nonzero');
      l2.clip(); l2.setTransform(1, 0, 0, 1, 0, 0); streaks(l2, pal[g[0].mat], (opt.seed || 7) + g.length); l2.restore();
      // fine-liner: the group's UNION outline (no joint circles), twice, a little off-register
      const T = lay(), t = T.getContext('2d'); t.save(); LT(t); t.beginPath(); for (const p of g) p.path(t); t.fillStyle = '#000'; t.fill(); t.restore();
      for (let k = 0; k < 2; k++) { const w = olw * (k ? 0.42 : 0.62), jx = (rj() - 0.5) * olw * 0.6, jy = (rj() - 0.5) * olw * 0.6, O = lay(), o = O.getContext('2d');
        for (let i = 0; i < 12; i++) o.drawImage(T, jx + Math.cos(i / 12 * 6.283) * w, jy + Math.sin(i / 12 * 6.283) * w);
        o.globalCompositeOperation = 'destination-out'; o.drawImage(T, jx * 0.5, jy * 0.5); o.globalCompositeOperation = 'source-in'; o.fillStyle = pal.ink; o.fillRect(0, 0, bw, bh); l2.drawImage(O, 0, 0); } } };
    mk(body); l2.save(); LT(l2); featsDraw(l2, F, pal, mode, rj); l2.restore(); mk(arms);
    c.drawImage(M2, bx, by); return;
  }
  const L = layer(), l = L.getContext('2d'); l.lineJoin = 'round'; l.lineCap = 'round';
  // bold / lit: an outer ink outline under everything, then each group stroked + filled in draw order
  l.save(); setT(l, F.T); l.strokeStyle = pal.ink; l.lineWidth = olw * 2.2; for (const p of F.parts) { l.beginPath(); p.path(l); l.stroke(); }
  const bf = gs => { for (const g of gs) { l.beginPath(); for (const p of g) p.path(l); l.lineWidth = olw * 1.5; l.strokeStyle = pal.ink; l.stroke(); l.fillStyle = pal[g[0].mat]; l.fill(); } };
  bf(body); featsDraw(l, F, pal, mode, r); bf(arms); l.restore();
  // fill-only mask -> far-side shadow band (+ rim on the light side for 'lit')
  const M = layer(), m = M.getContext('2d'); m.save(); setT(m, F.T); m.fillStyle = '#000'; for (const p of F.parts) { m.beginPath(); p.path(m); m.fill(); } m.restore();
  const d = (opt.band || 0.16) * F.h, edge = (dist, col, alpha) => { const B = layer(), b = B.getContext('2d'); b.drawImage(M, 0, 0); b.globalCompositeOperation = 'destination-out';
    b.drawImage(M, dist * light[0], dist * light[1]); b.globalCompositeOperation = 'source-in'; b.fillStyle = col; b.fillRect(0, 0, W, H);
    l.save(); l.globalCompositeOperation = 'source-atop'; l.globalAlpha = alpha; l.drawImage(B, 0, 0); l.restore(); };
  edge(d, pal.shadow, mode === 'lit' ? 0.34 : 0.2);
  if (mode === 'lit') edge(-0.035 * F.h, pal.rim, 0.8);
  c.drawImage(L, 0, 0);
}

// ---------- shape helpers per style ----------
function bshape(c, path, fill, lw = 6, ink = PA.ink) { c.save(); c.beginPath(); path(c); if (fill) { c.fillStyle = fill; c.fill(); } c.lineJoin = 'round'; c.lineCap = 'round'; c.lineWidth = lw; c.strokeStyle = ink; c.stroke(); c.restore(); }
function mshape(c, path, fill, o = {}) {
  const r = rng((o.seed || 3) + BOIL * 101), dx = o.dx ?? 7, dy = o.dy ?? 5;
  if (fill) { c.save(); c.translate(dx, dy); c.beginPath(); path(c); c.fillStyle = fill; c.fill(); c.clip(); c.setTransform(1, 0, 0, 1, 0, 0); streaks(c, fill, o.seed || 3); c.restore(); }
  if (o.line !== false) for (let k = 0; k < 2; k++) { c.save(); c.translate((r() - 0.5) * 3, (r() - 0.5) * 3); c.beginPath(); path(c); c.strokeStyle = o.ink || PB.ink;
    c.lineWidth = (o.lw || 3.4) * (k ? 0.6 : 1); c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); c.restore(); }
}
function mtext(c, s, x, y, size, fill, o = {}) { const r = rng((o.seed || 5) + BOIL * 101); c.save(); c.font = `${size}px "Marker Felt"`; c.textAlign = o.align || 'center'; c.lineJoin = 'round';
  if (fill) { c.fillStyle = fill; c.fillText(s, x + size * 0.045, y + size * 0.035); }
  for (let k = 0; k < (o.passes ?? 2); k++) { c.strokeStyle = o.ink || PB.ink; c.lineWidth = (o.lw || size * 0.03) * (k ? 0.6 : 1); c.strokeText(s, x + (r() - 0.5) * 2.5, y + (r() - 0.5) * 2.5); }
  if (!fill) { c.fillStyle = o.ink || PB.ink; c.fillText(s, x, y); } c.restore(); }
function wobble(c, pts, seed, amp = 2) { const r = rng(seed); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
  c.quadraticCurveTo((ax + bx) / 2 + (r() - 0.5) * amp * 3, (ay + by) / 2 + (r() - 0.5) * amp * 3, bx, by); } }
function paperB(c, seed = 1) { c.fillStyle = PB.paper; c.fillRect(0, 0, W, H); c.fillStyle = PB.dot; for (let y = 24; y < H; y += 48) for (let x = 24; x < W; x += 48) { c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill(); }
  grain(c, 26000, 'rgba(120,90,50,0.05)', seed, 1.4);
  const g = c.createLinearGradient(W - 140, 0, W, 0); g.addColorStop(0, 'rgba(120,90,50,0)'); g.addColorStop(1, 'rgba(120,90,50,0.12)'); c.fillStyle = g; c.fillRect(W - 140, 0, 140, H); }
const shadowE = (c, x, y, rx, ry, a = 0.25, col = '0,0,0') => { c.save(); c.fillStyle = `rgba(${col},${a})`; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); c.restore(); };

// ---------- counters (all inside the safe corner x>1440, y<188) ----------
function clickerA(c, val) {
  bshape(c, cc => { cc.arc(1466, 111, 19, 0, 7); }, null, 8);
  bshape(c, cc => rrect(cc, 1798, 24, 48, 40, 9), PA.tomato, 6);
  bshape(c, cc => rrect(cc, 1482, 50, 384, 122, 42), PA.butter, 7);
  bshape(c, cc => rrect(cc, 1508, 76, 284, 72, 14), PA.ink, 4);
  const n = val.length, bw = 268 / n; c.save(); c.font = '56px Anton'; c.textAlign = 'center'; c.fillStyle = PA.cream;
  for (let i = 0; i < n; i++) { const x = 1516 + i * bw; if (i) { c.fillStyle = '#3A3D48'; c.fillRect(x - 1.5, 80, 3, 64); c.fillStyle = PA.cream; } c.fillText(val[i], x + bw / 2, 134); }
  c.restore(); bshape(c, cc => cc.arc(1828, 112, 14, 0, 7), PA.cream, 5);
}
function columnB(c, vals) {
  const [old, now] = vals; mtext(c, old, 1700, 84, 50, null, { seed: 8 });
  c.save(); c.strokeStyle = PB.coral; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); wobble(c, [[1608, 70], [1700, 64], [1794, 60]], 4, 2); c.stroke(); c.restore();
  c.save(); c.globalAlpha = 0.7; c.fillStyle = PB.marigold; c.beginPath(); wobble(c, [[1560, 140], [1840, 132], [1846, 168], [1556, 174], [1560, 140]], 6, 2); c.fill(); c.restore();
  mtext(c, now, 1700, 164, 58, null, { seed: 9 });
}
function flipC(c, val, o = {}) {
  const s = o.s || 1, x0 = o.x ?? 1462, y0 = o.y ?? 30, w = 420 * s, h = 140 * s;
  c.save(); const g = c.createLinearGradient(x0, y0, x0, y0 + h); g.addColorStop(0, PC.brassL); g.addColorStop(0.5, PC.brass); g.addColorStop(1, '#8E6618');
  c.beginPath(); rrect(c, x0, y0, w, h, 16 * s); c.fillStyle = g; c.fill(); c.lineWidth = 5 * s; c.strokeStyle = PC.ink; c.stroke();
  c.fillStyle = PC.ink; c.font = `${18 * s}px "EB Garamond"`; c.letterSpacing = `${5 * s}px`; c.textAlign = 'center'; c.font = `700 ${18 * s}px "EB Garamond"`; c.fillText('VALUE', x0 + w / 2, y0 + 26 * s);
  c.letterSpacing = '0px'; for (const [sx, sy] of [[14, 14], [w - 14 * s, 14], [14, h - 14 * s], [w - 14 * s, h - 14 * s]]) { c.beginPath(); c.arc(x0 + (sx === 14 ? 14 * s : sx), y0 + (sy === 14 ? 14 * s : sy), 4 * s, 0, 7); c.fillStyle = '#7A5A1E'; c.fill(); }
  const n = val.length, cw = (w - 40 * s) / n;
  for (let i = 0; i < n; i++) { const x = x0 + 20 * s + i * cw, y = y0 + 38 * s, ch = h - 52 * s;
    c.beginPath(); rrect(c, x + 2 * s, y, cw - 4 * s, ch, 6 * s); c.fillStyle = '#231B16'; c.fill();
    c.fillStyle = '#F3E6CC'; c.font = `${64 * s}px Anton`; c.fillText(val[i], x + cw / 2, y + ch * 0.82);
    c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(x + 2 * s, y + ch / 2 - 1.5 * s, cw - 4 * s, 3 * s); c.fillStyle = 'rgba(255,255,255,0.07)'; c.fillRect(x + 2 * s, y, cw - 4 * s, ch / 2); }
  c.restore();
}
