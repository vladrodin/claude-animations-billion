// Billion Counter look v2: ONE character rig, three body types (owner, 25 Nov: "characters have to be different model
// type: chibi, normal, cartoon"). The rig only builds shapes tagged by material; each direction paints them its own way.
//   figParts({model, x, y, H, f, P, look}) -> { parts:[{mat, path, shade}], feats:[{kind, mat, path, lw}], T:{x,y,s,f}, h }
//   model: 'chibi' (2.6 heads), 'cartoon' (4 heads), 'normal' (6.5 heads). H = full height in px. P = pointing target (world).
const MODELS = {
  chibi:   { heads: 2.6, neck: 0.0, torso: 0.82, headW: 1.18, shW: 0.98, waist: 0.9, legW: 0.25, armW: 0.21, ua: 0.44, fa: 0.4, hand: 0.17, eyes: 'big' },
  cartoon: { heads: 4.0, neck: 0.12, torso: 1.42, headW: 0.98, shW: 1.3, waist: 1.12, legW: 0.21, armW: 0.18, ua: 0.8, fa: 0.76, hand: 0.23, eyes: 'oval' },
  normal:  { heads: 6.0, neck: 0.22, torso: 2.05, headW: 0.82, shW: 1.62, waist: 1.08, legW: 0.34, armW: 0.27, ua: 1.18, fa: 1.08, hand: 0.17, eyes: 'small' },
};
function figParts(o) {
  const M = MODELS[o.model || 'normal'], h = o.H / M.heads, f = o.f || 1;
  const legLen = o.H - h * (1 + M.neck + M.torso), hipY = -legLen, shY = hipY - M.torso * h, cy = shY - M.neck * h - 0.5 * h;
  const hw = M.headW * h / 2, sw = M.shW * h / 2, ww = M.waist * h / 2, lw = M.legW * h / 2, aw = M.armW * h / 2;
  const parts = [], feats = [], P = (mat, path, shade = true) => parts.push({ mat, path, shade });
  const toL = p => p && [(p[0] - o.x) / f, p[1] - o.y];
  // back arm (hangs a little behind the body)
  const bsh = [-sw * 0.55, shY + aw * 1.2], bh = [bsh[0] - h * 0.06, bsh[1] + (M.ua + M.fa) * h * 0.92];
  const [bex, bey] = ik2(bsh[0], bsh[1], bh[0], bh[1], M.ua * h, M.fa * h, -1);
  P('top', c => { capsule(c, bsh[0], bsh[1], bex, bey, aw, aw * 0.9); });
  P('top', c => { capsule(c, bex, bey, bh[0], bh[1], aw * 0.9, aw * 0.8); });
  P('skin', c => { c.moveTo(bh[0] + M.hand * h * 0.55, bh[1] + h * 0.04); c.arc(bh[0], bh[1] + h * 0.04, M.hand * h * 0.55, 0, 7); });
  // legs + shoes
  for (const [k, mat] of [[-1, 'bottom'], [1, 'bottom']]) {
    const hx = k * ww * 0.48, fx = k * ww * 0.5 + (k > 0 ? h * 0.04 : -h * 0.02);
    P(mat, c => capsule(c, hx, hipY + lw * 0.6, fx, -lw * 0.9, lw * 1.05, lw * 0.85));
    P('shoes', c => { c.moveTo(fx + lw * 2.3, -lw * 0.55); c.ellipse(fx + lw * 0.8, -lw * 0.55, lw * 1.6, lw * 0.7, 0, 0, 7); }, false);
  }
  // neck first, so the jacket covers its lower edge
  if (M.neck > 0) P('skin', c => c.rect(-h * 0.1, shY - M.neck * h - h * 0.12, h * 0.22, M.neck * h + h * 0.18));
  // torso: jacket with rounded shoulders, open V showing the shirt
  const r = Math.min(sw, h * 0.35);
  P('top', c => { c.moveTo(-sw, shY + r); c.quadraticCurveTo(-sw, shY, -sw + r, shY); c.lineTo(sw - r, shY); c.quadraticCurveTo(sw, shY, sw, shY + r);
    c.lineTo(ww, hipY + h * 0.06); c.quadraticCurveTo(0, hipY + h * 0.14, -ww, hipY + h * 0.06); c.closePath(); });
  const vw = Math.min(sw * 0.36, h * 0.24), vd = M.torso * h * 0.42;
  P('shirt', c => { c.moveTo(-vw + sw * 0.12, shY); c.lineTo(vw + sw * 0.12, shY); c.lineTo(sw * 0.12, shY + vd); c.closePath(); }, false);
  // neck + head (three-quarter view, facing right)
  const head = c => {
    if (o.model === 'chibi') { c.ellipse(h * 0.03, cy, hw, h * 0.52, 0, 0, 7); }
    else if (o.model === 'cartoon') { c.moveTo(-hw, cy - h * 0.05); c.bezierCurveTo(-hw, cy - h * 0.62, hw * 1.05, cy - h * 0.62, hw * 1.02, cy - h * 0.02);
      c.bezierCurveTo(hw * 1.02, cy + h * 0.42, -hw * 0.9, cy + h * 0.5, -hw, cy - h * 0.05); c.closePath(); }
    else { c.moveTo(-hw, cy - h * 0.06); c.bezierCurveTo(-hw * 1.02, cy - h * 0.6, hw * 1.05, cy - h * 0.62, hw * 0.98, cy - h * 0.08);
      c.lineTo(hw * 1.1, cy + h * 0.1); c.lineTo(hw * 0.98, cy + h * 0.15); c.bezierCurveTo(hw * 0.95, cy + h * 0.38, hw * 0.55, cy + h * 0.5, hw * 0.1, cy + h * 0.48);
      c.bezierCurveTo(-hw * 0.6, cy + h * 0.45, -hw * 0.95, cy + h * 0.25, -hw, cy - h * 0.06); c.closePath(); }
  };
  P('skin', head);
  P('skin', c => { c.moveTo(-hw * 0.35 + h * 0.09, cy + h * 0.04); c.ellipse(-hw * 0.35, cy + h * 0.04, h * 0.09, h * 0.13, 0, 0, 7); });   // ear
  // hair: a swept cap, fuller at the back, with a fringe that lifts toward the face
  P('hair', c => { c.moveTo(-hw * 1.06, cy + h * 0.06); c.bezierCurveTo(-hw * 1.22, cy - h * 0.72, hw * 1.0, cy - h * 0.8, hw * 1.12, cy - h * 0.24);
    c.quadraticCurveTo(hw * 0.7, cy - h * 0.4, hw * 0.3, cy - h * 0.3); c.quadraticCurveTo(-hw * 0.1, cy - h * 0.42, -hw * 0.5, cy - h * 0.12);
    c.quadraticCurveTo(-hw * 0.7, cy + h * 0.02, -hw * 1.06, cy + h * 0.06); c.closePath(); });
  // face
  const ex1 = hw * 0.18, ex2 = hw * 0.66, ey = cy - h * 0.02;
  if (M.eyes === 'big') {
    for (const ex of [ex1, ex2]) { feats.push({ kind: 'fill', mat: 'eye', path: c => c.ellipse(ex, ey + h * 0.04, h * 0.075, h * 0.11, 0, 0, 7) });
      feats.push({ kind: 'fill', mat: 'white', path: c => c.arc(ex + h * 0.025, ey, h * 0.028, 0, 7) }); }
    feats.push({ kind: 'stroke', mat: 'eye', lw: h * 0.03, path: c => { c.moveTo(hw * 0.34, cy + h * 0.24); c.quadraticCurveTo(hw * 0.44, cy + h * 0.3, hw * 0.54, cy + h * 0.24); } });
    feats.push({ kind: 'fill', mat: 'blush', path: c => c.ellipse(hw * 0.86, cy + h * 0.17, h * 0.07, h * 0.04, 0, 0, 7) });
  } else if (M.eyes === 'oval') {
    for (const ex of [ex1, ex2]) { feats.push({ kind: 'fill', mat: 'white', path: c => c.ellipse(ex, ey, h * 0.085, h * 0.12, 0, 0, 7) });
      feats.push({ kind: 'stroke', mat: 'eye', lw: h * 0.018, path: c => c.ellipse(ex, ey, h * 0.085, h * 0.12, 0, 0, 7) });
      feats.push({ kind: 'fill', mat: 'eye', path: c => c.arc(ex + h * 0.03, ey + h * 0.02, h * 0.04, 0, 7) }); }
    for (const ex of [ex1, ex2]) feats.push({ kind: 'stroke', mat: 'hair', lw: h * 0.045, path: c => { c.moveTo(ex - h * 0.08, ey - h * 0.17); c.quadraticCurveTo(ex, ey - h * 0.22, ex + h * 0.08, ey - h * 0.16); } });
    feats.push({ kind: 'fill', mat: 'nose', path: c => c.ellipse(hw * 0.98, cy + h * 0.1, h * 0.12, h * 0.09, 0, 0, 7) });
    feats.push({ kind: 'stroke', mat: 'eye', lw: h * 0.03, path: c => { c.moveTo(hw * 0.3, cy + h * 0.28); c.quadraticCurveTo(hw * 0.55, cy + h * 0.38, hw * 0.78, cy + h * 0.26); } });
  } else {
    for (const ex of [ex1 + hw * 0.1, ex2]) { feats.push({ kind: 'fill', mat: 'eye', path: c => c.ellipse(ex, ey, h * 0.045, h * 0.032, 0, 0, 7) });
      feats.push({ kind: 'stroke', mat: 'hair', lw: h * 0.035, path: c => { c.moveTo(ex - h * 0.07, ey - h * 0.1); c.quadraticCurveTo(ex, ey - h * 0.13, ex + h * 0.07, ey - h * 0.09); } }); }
    feats.push({ kind: 'stroke', mat: 'line', lw: h * 0.022, path: c => { c.moveTo(hw * 0.88, cy - h * 0.02); c.lineTo(hw * 0.98, cy + h * 0.12); } });
    feats.push({ kind: 'stroke', mat: 'eye', lw: h * 0.025, path: c => { c.moveTo(hw * 0.42, cy + h * 0.28); c.quadraticCurveTo(hw * 0.6, cy + h * 0.33, hw * 0.78, cy + h * 0.26); } });
  }
  // front arm: two-bone IK to the pointing target, then a hand with one finger out
  const sh = [sw * 0.62, shY + aw * 1.2], reach = (M.ua + M.fa) * h * 0.98;
  let tg = toL(o.P) || [sw * 0.8, shY + reach * 0.85];
  const d = Math.hypot(tg[0] - sh[0], tg[1] - sh[1]);   // a pointing arm is nearly straight: put the hand at 94% of the reach toward the target
  tg = [sh[0] + (tg[0] - sh[0]) * reach * 0.94 / d, sh[1] + (tg[1] - sh[1]) * reach * 0.94 / d];
  const [ex, ey2] = ik2(sh[0], sh[1], tg[0], tg[1], M.ua * h, M.fa * h, 1);
  P('top', c => capsule(c, sh[0], sh[1], ex, ey2, aw, aw * 0.9));
  P('top', c => capsule(c, ex, ey2, tg[0], tg[1], aw * 0.9, aw * 0.8));
  const ang = Math.atan2(tg[1] - ey2, tg[0] - ex), hr = M.hand * h * 0.55, ca = Math.cos(ang), sa = Math.sin(ang);
  const hx = tg[0] + ca * hr * 0.6, hy = tg[1] + sa * hr * 0.6;
  P('skin', c => { c.moveTo(hx + hr, hy); c.arc(hx, hy, hr, 0, 7); });
  P('skin', c => capsule(c, hx + ca * hr * 0.4 - sa * -hr * 0.3, hy + sa * hr * 0.4 + ca * -hr * 0.3, hx + ca * hr * 2.1 - sa * -hr * 0.35, hy + sa * hr * 2.1 + ca * -hr * 0.35, hr * 0.34, hr * 0.3));
  P('skin', c => capsule(c, hx - sa * -hr * 0.75, hy + ca * -hr * 0.75, hx + ca * hr * 0.5 - sa * -hr * 1.05, hy + sa * hr * 0.5 + ca * -hr * 1.05, hr * 0.32, hr * 0.28));
  return { parts, feats, T: { x: o.x, y: o.y, f }, h, cy, hw, top: cy - h * 0.6 };
}
// a comfortable pointing height for each body type (fraction of full height above the feet: about shoulder level)
const POINT_AT = { chibi: 0.6, cartoon: 0.72, normal: 0.84 };
const applyT = (c, T) => { c.translate(T.x, T.y); c.scale(T.f, 1); };
// ENGRAVED renderer (Legal Tender): tinted fill, ink hatching on cloth and hair, hatching on the far side of skin, ink outline
function renderEngrave(c, F, pal) {
  c.save(); applyT(c, F.T); const lw = Math.max(2, F.h * 0.02);
  const HATCH = { top: [0.9, 5.2, 1.3], bottom: [0.9, 4.2, 1.5], hair: [1.3, 3.2, 1.2], shoes: [0.5, 3, 1.6] };
  for (const p of F.parts) {
    c.beginPath(); p.path(c); c.fillStyle = pal[p.mat]; c.fill();
    const hz = HATCH[p.mat];
    c.save(); c.beginPath(); p.path(c); c.clip();
    if (hz) lines(c, hz[0], hz[1], hz[2] * 0.7, pal.ink);
    c.beginPath(); c.rect(-F.hw * 6, -F.h * 12, F.hw * 5.6, F.h * 13); c.clip(); lines(c, -0.6, 5, 0.9, pal.ink);   // far-side shade
    c.restore();
    c.beginPath(); p.path(c); c.lineWidth = lw; c.strokeStyle = pal.ink; c.lineJoin = 'round'; c.stroke();
  }
  drawFeats(c, F, pal); c.restore();
}
// colour helpers
function hexMix(a, b, t) { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
// LIT renderer (used by Golden Hour; also a plain warm cartoon look): flat fills, a darker line of the fill's own colour,
// a shadow band on the side away from the light and a warm rim on the side facing it.
function renderLit(c, F, pal, light = [1, -0.4], opt = {}) {
  const A = layer(), a = A.getContext('2d');
  a.save(); applyT(a, F.T);
  for (const p of F.parts) { a.beginPath(); p.path(a); a.fillStyle = pal[p.mat]; a.fill(); a.lineWidth = Math.max(2, F.h * 0.022); a.strokeStyle = hexMix(pal[p.mat], pal.line, 0.55); a.lineJoin = 'round'; a.stroke(); }
  a.restore();
  const band = (dist, col, alpha, blur) => { const B = layer(), b = B.getContext('2d'); b.drawImage(A, 0, 0); b.globalCompositeOperation = 'destination-out';
    b.drawImage(A, dist * light[0], dist * light[1]); b.globalCompositeOperation = 'source-in'; b.fillStyle = col; b.fillRect(0, 0, W, H);
    const Cc = layer(), cc = Cc.getContext('2d'); cc.drawImage(A, 0, 0); cc.globalCompositeOperation = 'source-atop'; cc.globalAlpha = alpha; if (blur) cc.filter = `blur(${blur}px)`; cc.drawImage(B, 0, 0); return Cc; };
  const shadow = band(F.h * 0.16, pal.shadow, 0.42, 1.2);          // pixels whose light-side neighbour is outside = far side
  c.drawImage(shadow, 0, 0);
  // rim: pixels whose neighbour TOWARD the light is outside the figure
  const R = layer(), r = R.getContext('2d'); r.drawImage(A, 0, 0); r.globalCompositeOperation = 'destination-out'; r.drawImage(A, -light[0] * F.h * 0.035, -light[1] * F.h * 0.035);
  r.globalCompositeOperation = 'source-in'; r.fillStyle = pal.rim; r.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = opt.rimA ?? 0.85; c.drawImage(R, 0, 0); c.restore();
  c.save(); applyT(c, F.T); drawFeats(c, F, pal); c.restore();
}
function drawFeats(c, F, pal) {
  for (const ft of F.feats) { c.beginPath(); ft.path(c); if (ft.kind === 'fill') { c.fillStyle = pal[ft.mat]; c.fill(); } else { c.lineWidth = ft.lw; c.lineCap = 'round'; c.strokeStyle = pal[ft.mat]; c.stroke(); } }
}
