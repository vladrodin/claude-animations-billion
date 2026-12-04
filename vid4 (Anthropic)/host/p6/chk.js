// node loader for p6 (framing check + sanity): node chk.js [frames]
const fs = require('fs'), vm = require('vm'); const ctx = { console, Math, document: { createElement: () => ({ getContext: () => ({}) }), fonts: { load: () => Promise.resolve() }, getElementById: () => ({ getContext: () => ({}) }) }, location: { search: '' }, window: {} };
vm.createContext(ctx); const K = '../../../kit_b/';
for (const f of ['core.js', 'paper.js', 'rig.js', 'marks.js', 'ledger.js', 'stage.js', 'places.js', 'host_outside.js', 'checks.js', 'sound_lufs.js', 'acting.js']) vm.runInContext(fs.readFileSync(K + f, 'utf8'), ctx, { filename: f });
for (const f of ['voice/talk.js', 'timeline.js', 'p6.js', 'p6_filing.js', 'p6_summer.js', 'p6_breakout.js', 'p6_pentagon.js', 'p6_books.js', 'p6_votes.js', 'p6_ipo.js', 'p6_open.js', 'p6_protest.js', 'p6_close.js', 'p6_slide.js', 'p6_ftx.js', 'p6_answer.js', 'p6_ticker.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
vm.runInContext(`
const e = events(); console.log(e.events.length, 'events;', 'beds', JSON.stringify(e.beds));
console.log('views without drawing:', SHOTS.filter(s => !s[0].includes(':') && !VIEWS[s[0]]).map(s => s[0]));
// framing check (check_frames pattern): every story person, at the view's start, middle, end
let fails = 0; const kinds = [];
for (const s of SHOTS) { if (s[0].includes(':')) continue; const v = VIEWS[s[0]]; if (s[2] - s[1] < 1.85 - 1e-6) { fails++; console.log('SHORT', s[0], (s[2] - s[1]).toFixed(2)); }
  if (v.ppl) for (const u of [0.01, 0.5, 0.99]) { const t = s[1] + u * (s[2] - s[1]), k = shotCam(v.mv, s, t), P = v.ppl(t), cuts = frameCuts([k.z, k.fx, k.fy], P.map(p => p.slice(0, 3)));
    cuts.filter(c => !P[c.i][4]).forEach(c => { fails++; console.log('CUT', s[0], 'at', u, P[c.i][3], c.why); }); }
  const mv = v.mv, active = mv.hand || mv.tilt || mv.whip || (mv.hits && mv.hits.length) || mv.ots || mv.a[1] !== mv.b[1] || mv.a[2] !== mv.b[2];
  kinds.push({ id: s[0], active: !!active, sig: active ? 'active' : 'push', z: Math.round(mv.a[0] * 4) / 4 }); }
const nAct = kinds.filter(k => k.active).length; let run = 1, maxRun = 1, at = '';
for (let j = 1; j < kinds.length; j++) { run = kinds[j].sig === 'push' && kinds[j - 1].sig === 'push' ? run + 1 : 1; if (run > maxRun) { maxRun = run; at = kinds[j].id; } }
const sizes = new Set(kinds.map(k => k.z < 1.2 ? 'wide' : k.z < 1.7 ? 'full' : k.z < 2.3 ? 'medium' : k.z < 2.8 ? 'close' : 'insert'));
console.log('views', kinds.length, '| active', nAct, '(' + Math.round(100 * nAct / kinds.length) + '%) | longest plain-push run', maxRun, at, '| framings', [...sizes].join(' '));
if (nAct / kinds.length < 0.4) { fails++; console.log('FAIL: under 40% active'); } if (maxRun >= 4) { fails++; console.log('FAIL: 4+ pushes in a row'); } if (sizes.size < 5) { fails++; console.log('FAIL: under 5 framings'); }
// host on screen: in frame (his figure box inside the camera window, at the view's middle) on his pages, + the host-over views
const inFrame = (v, s, o) => { const k = shotCam(v.mv, s, (s[1] + s[2]) / 2), hw = W / 2 / k.z, hh = H / 2 / k.z, x0 = o.x - 0.24 * o.H, x1 = o.x + 0.24 * o.H, y0 = o.y - 1.03 * o.H;
  const ox = Math.max(0, Math.min(x1, k.fx + hw) - Math.max(x0, k.fx - hw)) / (x1 - x0), oy = Math.max(0, Math.min(o.y, k.fy + hh) - Math.max(y0, k.fy - hh)) / (o.y - y0); return ox * oy > 0.25; };
let hostT = 0; const hv = [];
for (const s of SHOTS) { const id = s[0], d = s[2] - s[1]; if (id.includes(':')) continue; const v = VIEWS[id], src = v.draw.toString();
  if (HOSTS[id]) { const x = HOSTS[id].kind === 'A' ? d : Math.max(0, HOSTS[id].tOut - HOSTS[id].tIn + 0.3); hostT += x; hv.push(id + ' ' + x.toFixed(1)); continue; }
  const o = src.includes('cluePage') ? CP : (src.includes('hostPage') || src.includes('cornerPeek')) ? HP : null; if (o && inFrame(v, s, o)) { hostT += d; hv.push(id + ' ' + d.toFixed(1)); } }
console.log('host on screen', hostT.toFixed(1), 's of', END.toFixed(1), '(' + Math.round(100 * hostT / END) + '%):', hv.join(', '));
console.log(fails ? fails + ' FAILED' : '0 failed');
`, ctx);
