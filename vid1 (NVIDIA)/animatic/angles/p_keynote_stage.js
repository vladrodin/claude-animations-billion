// keynote_stage plate overrides (colour pass test, 20 Nov). Only cold_1's five views; op_stage (a4_*, end_recap) is untouched.
// Measured on art/img/keynote_stage.jpg in 1280x720 units:
const KS = {
  screen: [182, 102, 918, 336],           // inner blank screen (frame outer 170..1112 x 92..448); centre 641,270
  cans: [230, 384, 541, 737, 897, 1050],  // 6 spotlight lens centres on the truss, lens y 64 (rx ~14, ry ~9)
  lensY: 64,
  floorBack: 468, floorFront: 538,        // stage floor: back edge y 468, front lip y 538 (lip face to ~555); seats from y 605
  pool: 505,                              // where the beams land (mid-depth on the stage floor)
  mic: [640, 515],                        // mic stand base, centre stage, mid-depth (stand ~125 px: a person here would be ~155)
};
const ksClip = () => { const [x, y, w, h] = KS.screen; X.beginPath(); X.rect(x, y, w, h); X.clip(); };
// the logo lives ON the painted screen (clipped to it)
function ks_logo(g) { if (!(g > 0)) return; X.save(); ksClip(); X.fillStyle = `rgba(20,40,0,${0.35 * g})`; X.fillRect(...KS.screen);
  glow(641, 268, 460, 'rgba(118,185,0,A)', 0.55 * g); otxt(641, 268, 'NVIDIA', 140, g > 0.3 ? '#ffffff' : '#555', 'center', 12); X.restore(); }
// one beam from painted can i to floor point fx; on 0..1
function ks_beam(i, fx, on, a = 0.09) { if (on <= 0) return; const x = KS.cans[i], y = KS.lensY + 6;
  X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = a * on; X.fillStyle = '#fff6dc';
  poly([[x - 12, y], [x + 12, y], [fx + 110, KS.pool], [fx - 110, KS.pool]]); X.fill(); X.restore();
  ell(fx, KS.pool, 110, 14); X.fillStyle = `rgba(255,246,220,${0.1 * on})`; X.fill(); }
function ks_lens(i, on) { if (on <= 0) return; const x = KS.cans[i]; glow(x, KS.lensY, 46, 'rgba(255,240,200,A)', 0.55 * on);
  ell(x, KS.lensY, 13, 9); X.fillStyle = `rgba(255,248,225,${on})`; X.fill(); }
function ks_mic(lit = 0) { const [x, y] = KS.mic; X.save(); X.filter = `brightness(${0.75 + 0.3 * lit}) saturate(0.9)`;
  ell(x, y + 2, 34, 6); fs('#3a3f4a', 3); line(x, y, x, y - 118, 5, '#5a5f6a');
  X.translate(x, y - 124); X.rotate(-0.3); rr(-7, -22, 14, 30, 6); fs('#2b2f3a', 3); X.restore(); }
// the painted stage with o.lights 0..1 (cans go off right to left like op_stage), o.logo glow, room dims as lights go
function ks_stage(t, o = {}) { const L = o.lights ?? 1; plBg('keynote_stage', 1, 640, 360, 0, 0.42 * (1 - L));
  ks_logo(o.logo ?? 1);
  for (let i = 0; i < 6; i++) { const on = clamp(L * 6 - i), sw = Math.sin(t * 0.9 + i * 1.7) * 60;
    ks_beam(i, KS.cans[i] + (640 - KS.cans[i]) * 0.12 + sw, on); ks_lens(i, on); }
  if (o.mic !== false) ks_mic(0); }

// --- cold_1 ---
def('cold_1:stage_wide', c => {
  ks_stage(c.t, { lights: 1, logo: 0.8 + 0.2 * Math.sin(c.t * 2) });
  tag(170, 110, 'OCTOBER 2026', c.tc / 0.35, 30);
}, { push: [1.0, 1.07], focus: [640, 320] });
def('cold_1:stage_screen', c => {
  ks_stage(c.t, { lights: 1, logo: 0.25 });
  const u = ease(clamp(c.since('corner') / 0.6)), a = lerp(Math.PI * 0.5, -Math.PI * 0.18, u);
  X.save(); ksClip(); X.translate(640, 290); X.rotate(a); rr(-14, -16, 200, 32, 8); fs(GOLD, 4); poly([[186, -46], [256, 0], [186, 46]]); fs(GOLD, 4); X.restore();
  if (c.since('value') > 0) tag(640, 470, 'THE VALUE OF ONE COMPANY', c.since('value') / 0.35, 30);
}, { push: [1.12, 1.18], focus: [640, 300] });
def('cold_1:stage_logo', c => {
  ks_stage(c.t, { lights: 1, logo: 1 }); X.save(); ksClip(); glow(641, 268, 300, 'rgba(255,255,255,A)', 0.2 + 0.1 * Math.sin(c.t * 5)); X.restore();
}, { push: [1.45, 1.55], focus: [640, 250] });
def('cold_1:stage_lights', c => {
  ks_stage(c.t, { lights: 1 - ease(clamp(c.tc / (c.dur * 0.9))), logo: 1 - 0.7 * clamp(c.since('trillion') / 1) });
  if (c.since('gone') > 0) tag(640, 470, '- $2 TRILLION', c.since('gone') / 0.35, 36, '#7a1f1f');
}, { push: [1.0, 1.03] });
def('cold_1:stage_mic', c => {            // one last light from the first can (the last to go off) finds the mic; it goes out on "too"
  ks_stage(c.t, { lights: 0, logo: 0, mic: false }); const off = 1 - clamp(c.since('too') / 0.5), [mx, my] = KS.mic;
  X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = 0.16 * off; X.fillStyle = '#fff6dc';
  poly([[KS.cans[0] - 12, KS.lensY + 6], [KS.cans[0] + 12, KS.lensY + 6], [mx + 120, my], [mx - 120, my]]); X.fill(); X.restore();
  ell(mx, my, 120, 16); X.fillStyle = `rgba(255,246,220,${0.12 * off})`; X.fill();
  ks_mic(off);
}, { push: [1.35, 1.45], focus: [640, 440] });
