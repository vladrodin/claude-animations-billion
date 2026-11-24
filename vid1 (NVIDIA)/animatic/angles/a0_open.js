// a0: cold open + title (shots cold_1, cold_2, title). The worked example for the other angle files.
// Shared sets defined here (use them, never redefine): op_stage(t, {lights, logo}) the keynote stage; op_booth(t) the Denny's booth with its three cups.

function op_stage(t, o = {}) {          // front-on keynote stage: big screen, logo, spotlights. o.lights 0..1 (how many spotlights are on), o.logo 0..1 glow
  const L = o.lights ?? 1; X.fillStyle = '#0b0d12'; X.fillRect(-300, -300, 1880, 1320);
  rr(200, 50, 880, 400, 12); fs('#05070a', 5); X.fillStyle = '#141824'; X.fillRect(-300, 560, 1880, 500); line(-300, 560, 1580, 560, 4, '#2a2f3d');
  rr(160, 540, 960, 24, 4); fs('#1f2430', 3);
  if (o.logo !== 0) { const g = o.logo ?? 1; glow(640, 250, 460, 'rgba(118,185,0,A)', 0.55 * g); otxt(640, 250, 'NVIDIA', 140, g > 0.3 ? '#ffffff' : '#555', 'center', 12); }
  for (let i = 0; i < 6; i++) { const on = clamp(L * 6 - i), x = 120 + i * 208, sw = Math.sin(t * 0.9 + i * 1.7) * 60;
    if (on <= 0) continue; X.save(); X.globalAlpha = 0.09 * on; X.fillStyle = '#fff'; poly([[x - 18, -20], [x + 18, -20], [x + sw + 170, 560], [x + sw - 170, 560]]); X.fill(); X.restore();
    ell(x + sw, 560, 150, 18); X.fillStyle = `rgba(255,255,255,${0.08 * on})`; X.fill(); }
  for (let i = 0; i < 6; i++) { rr(100 + i * 208, -10, 40, 30, 6); fs(clamp(L * 6 - i) > 0 ? '#e9e4c8' : '#333', 3); }
}
function op_booth(t) { BG.booth(t); boothTable(); for (const x of [470, 615, 760]) mug(x, 372, 1.1, t); }

// --- cold_1 ---
def('cold_1:stage_wide', c => {           // low and wide on the empty stage; spotlights sweep; slow push
  op_stage(c.t, { lights: 1, logo: 0.8 + 0.2 * Math.sin(c.t * 2) });
  tag(170, 110, 'OCTOBER 2026', c.tc / 0.35, 30);
}, { push: [1.0, 1.07], focus: [640, 320] });
def('cold_1:stage_screen', c => {         // the giant screen; an arrow swings up toward the counter in the corner on "corner"
  op_stage(c.t, { lights: 1, logo: 0.25 });
  const u = ease(clamp(c.since('corner') / 0.6)), a = lerp(Math.PI * 0.5, -Math.PI * 0.18, u);
  X.save(); X.translate(640, 300); X.rotate(a); rr(-14, -16, 200, 32, 8); fs(GOLD, 4); poly([[186, -46], [256, 0], [186, 46]]); fs(GOLD, 4); X.restore();
  if (c.since('value') > 0) tag(640, 470, 'THE VALUE OF ONE COMPANY', c.since('value') / 0.35, 30);
}, { push: [1.12, 1.18], focus: [640, 300] });
def('cold_1:stage_logo', c => {           // close on the logo at full light while the counter rolls up
  op_stage(c.t, { lights: 1, logo: 1 }); glow(640, 250, 300, 'rgba(255,255,255,A)', 0.2 + 0.1 * Math.sin(c.t * 5));
}, { push: [1.45, 1.55], focus: [640, 250] });
def('cold_1:stage_lights', c => {         // the spotlights switch off row by row, one on each beat
  op_stage(c.t, { lights: 1 - ease(clamp(c.tc / (c.dur * 0.9))), logo: 1 - 0.7 * clamp(c.since('trillion') / 1) });
  if (c.since('gone') > 0) tag(640, 470, '- $2 TRILLION', c.since('gone') / 0.35, 36, '#7a1f1f');
}, { push: [1.0, 1.03] });
def('cold_1:stage_mic', c => {            // an empty mic stand in the last light; the light goes out on "too"
  op_stage(c.t, { lights: 0, logo: 0 }); const off = clamp(c.since('too') / 0.5);
  X.save(); X.globalAlpha = 0.16 * (1 - off); X.fillStyle = '#fff'; poly([[620, -20], [660, -20], [800, 560], [480, 560]]); X.fill(); X.restore();
  ell(640, 560, 120, 16); X.fillStyle = `rgba(255,255,255,${0.12 * (1 - off)})`; X.fill();
  line(640, 556, 640, 380, 6, '#5a5f6a'); ell(640, 558, 40, 8); fs('#3a3f4a', 3); X.save(); X.translate(640, 372); X.rotate(-0.3); rr(-8, -26, 16, 34, 7); fs('#2b2f3a', 3); X.restore();
}, { push: [1.35, 1.45], focus: [640, 440] });

// --- cold_2 ---
def('cold_2:rewind', c => {               // the stage smears sideways like a rewinding tape; calendar years fly back 2026 -> 1993
  op_stage(c.t, { lights: 0.3, logo: 0 }); const u = c.u;
  X.save(); X.globalAlpha = 0.6; for (let i = 0; i < 24; i++) { const y = (i * 31 + c.t * 900) % 720; X.fillStyle = i % 2 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.35)'; X.fillRect(0, y, 1280, 8); } X.restore();
  const yr = Math.round(lerp(2026, 1993, ease(clamp(u * 1.15))));
  rr(500, 200, 280, 260, 14); fs('#fbf7ee', 5); rr(500, 200, 280, 70, 14); fs('#c0392b', 5); txt(640, 236, 'YEAR', 30, '#fff'); txt(640, 370, String(yr), 110, INK);
  for (let k = 0; k < 3; k++) { const p = (c.t * 3 + k / 3) % 1; X.save(); X.translate(640 + p * 700, 330 - p * 260); X.rotate(p * 4); X.globalAlpha = 1 - p; rr(-70, -60, 140, 120, 8); fs('#fbf7ee', 3); X.restore(); }
}, { push: [1.0, 1.0], whipIn: 1 });
def('cold_2:dennys_ext', c => {           // the Denny's at night: glowing sign, a car's lights pass
  nightSky('#0d1424', '#26324a', 30); X.fillStyle = '#1a1e28'; X.fillRect(-100, 560, 1480, 300);
  rr(260, 300, 760, 260, 8); fs('#c9b48a', 4); rr(240, 280, 800, 34, 6); fs('#8a3b2a', 4);
  for (let i = 0; i < 5; i++) { rr(300 + i * 140, 360, 110, 120, 4); fs('#ffd98a', 3); glow(355 + i * 140, 420, 120, 'rgba(255,200,110,A)', 0.25); }
  line(150, 560, 150, 250, 10, '#555'); rr(60, 160, 180, 110, 18); fs('#f2c230', 5); glow(150, 215, 200, 'rgba(255,210,60,A)', 0.4); txt(150, 215, "DENNY'S", 40, '#c0392b');
  const cx = lerp(-300, 1600, (c.tc / 3) % 1); X.save(); X.globalAlpha = 0.9; ell(cx, 610, 120, 20); X.fillStyle = 'rgba(255,240,180,.25)'; X.fill(); X.restore(); rr(cx - 90, 580, 180, 44, 12); fs('#3a4a6a', 3);
  for (const k of [-55, 55]) { circ(cx + k, 626, 14); fs('#111', 3); }
}, { push: [1.0, 1.05], focus: [640, 330] });
def('booth_wide', c => {                  // shared: the empty booth, three cups steaming (used by cold_2, title, a1_teen, a1_meet, a1_found)
  op_booth(c.t);
}, { push: [1.0, 1.05], focus: [615, 340] });
def('cold_2:booth_cups', c => {           // close on the three cups and a few crumpled bills; "$40,000" pops on "forty"
  op_booth(c.t); cash(560, 360, 2); cash(680, 362, 3);
  if (c.since('forty') > 0) tag(615, 230, 'ABOUT $40,000', c.since('forty') / 0.35, 30);
}, { push: [1.5, 1.6], focus: [615, 350] });
def('cold_2:booth_window', c => {         // the booth window at night; a little arrow nudges toward the counter as it pulses
  op_booth(c.t); const p = 0.5 + 0.5 * Math.sin(c.t * 6);
  if (c.since('number') > 0) { X.save(); X.translate(1000, 190); X.rotate(-0.5); rr(-10, -12, 120, 24, 6); fs(GOLD, 3); poly([[108, -30], [150, 0], [108, 30]]); fs(GOLD, 3); X.restore(); glow(1140, 70, 160, 'rgba(255,216,74,A)', 0.25 * p); }
}, { push: [1.15, 1.2], focus: [700, 260] });

// --- title ---
def('title:title_strip', c => {           // a strip of small charts slides past: one shoots up, one crashes
  X.fillStyle = '#10141c'; X.fillRect(0, 0, 1280, 720); const off = -c.tc * 160;
  for (let i = 0; i < 6; i++) { const x = 80 + i * 330 + off, up = i % 2 === 0; rr(x, 200, 290, 260, 10); fs('#1c2230', 3);
    X.beginPath(); for (let k = 0; k <= 10; k++) { const yy = up ? 420 - k * k * 2.2 : 260 + k * k * 1.8; k ? X.lineTo(x + 20 + k * 25, yy) : X.moveTo(x + 20, yy); }
    X.lineWidth = 8; X.strokeStyle = up ? GREEN : '#e74c3c'; X.stroke(); txt(x + 145, 230, up ? 'RISE' : 'CRASH', 26, up ? '#a6e35a' : '#ff7b7b'); }
}, { push: [1.0, 1.0] });
def('title:booth_pad', c => {             // a waitress's order pad on the table; the pen ticks a score mark on "score"
  op_booth(c.t); X.save(); X.translate(615, 360); X.rotate(-0.06); rr(-90, -70, 180, 120, 6); fs('#fffdf3', 3); txt(0, -48, 'SCORE', 22, '#c0392b');
  const n = c.since('score') > 0 ? 5 : 4; for (let i = 0; i < Math.min(n, 4); i++) line(-50 + i * 20, -20, -50 + i * 20, 30, 4, '#2b6cb0');
  if (n === 5) { const u = clamp(c.since('score') / 0.3); line(-62, 26, lerp(-62, 28, u), lerp(26, -16, u), 4, '#2b6cb0'); } X.restore();
  const u = clamp(c.since('score') / 0.3); X.save(); X.translate(lerp(560, 650, u), lerp(330, 345, u)); X.rotate(0.7); rr(-6, -60, 12, 70, 4); fs('#2b2f3a', 2.5); X.restore();
}, { push: [1.7, 1.78], focus: [615, 350] });
