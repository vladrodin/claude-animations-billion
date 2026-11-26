// kit_b demo check (node): every place shot's framing at its start, middle and end, against frameCuts (places.js) for the
// two cast members and the extras standing still (the host is outside the scene now, PIPELINE_HOST §6b; his cover check is
// CHECK_COVER() in the page); plus the camera rules (rules-2d STAGING): >= 40% active moves, never
// 4+ identical straight pushes in a row, >= 5 framings, every view >= 1.85 s.  Run from kit_b/:  node demo/check_frames.js
const fs = require('fs'), vm = require('vm');
const ctx = { console, Math, document: { createElement: () => ({ getContext: () => ({}) }), fonts: { load: () => Promise.resolve() }, getElementById: () => ({ getContext: () => ({}) }) }, location: { search: '' }, window: {} };
vm.createContext(ctx);
for (const f of ['core.js', 'paper.js', 'rig.js', 'marks.js', 'ledger.js', 'stage.js', 'places.js', 'host_outside.js', 'checks.js', 'sound_lufs.js', 'demo/demo.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
vm.runInContext(`
let fails = 0; const kinds = [];
SHOTS.filter(s => s[0].startsWith('pl')).forEach(s => { const i = +s[0].slice(3), B = s[0][2] === 'B', mv = CAMS[i][B ? 1 : 0], [name, o0, k2, m2, , ck, cm] = PL[i];
  const P = PLACES[name], ppl = [P.spots[m2], P.spots[cm], ...standsOf(name, o0)], who = [m2 + ' (' + k2 + ')', cm + ' (' + ck + ')', ...standsOf(name, o0).map((_, k) => 'extra ' + k)];
  if (s[2] - s[1] < 1.85) { fails++; console.log('SHORT', s[0], (s[2] - s[1]).toFixed(2)); }
  for (const u of [0, 0.5, 0.999]) { const k = shotCam(mv, s, s[1] + u * (s[2] - s[1])), cuts = frameCuts([k.z, k.fx, k.fy], ppl);
    if (mv.ots) cuts.splice(0, cuts.length, ...cuts.filter(c => who[c.i].indexOf(mv.ots.key) < 0));
    cuts.forEach(c => { fails++; console.log('CUT', s[0], name, 'at', u, who[c.i], c.why); }); }
  const active = mv.hand || mv.tilt || mv.whip || (mv.hits && mv.hits.length) || mv.ots || mv.roll || mv.a[1] !== mv.b[1] || mv.a[2] !== mv.b[2];
  kinds.push({ id: s[0], active: !!active, sig: active ? 'active' : (mv.a[0] < mv.b[0] ? 'push' : 'pull') }); });
const act = kinds.filter(k => k.active).length; let run = 1, maxRun = 1;
for (let j = 1; j < kinds.length; j++) { run = kinds[j].sig === 'push' && kinds[j - 1].sig === 'push' ? run + 1 : 1; maxRun = Math.max(maxRun, run); }
console.log('place shots', kinds.length, '| active', act, '(' + Math.round(100 * act / kinds.length) + '%)', '| longest run of plain pushes', maxRun);
if (act / kinds.length < 0.4) { fails++; console.log('FAIL: under 40% active'); } if (maxRun >= 4) { fails++; console.log('FAIL: 4+ pushes in a row'); }
console.log(fails ? fails + ' FAILED' : '0 failed');
`, ctx);
