// node loader for p5 (framing check + sanity): node chk.js [frames]
const fs = require('fs'), vm = require('vm'); const ctx = { console, Math, document: { createElement: () => ({ getContext: () => ({}) }), fonts: { load: () => Promise.resolve() }, getElementById: () => ({ getContext: () => ({}) }) }, location: { search: '' }, window: {} };
vm.createContext(ctx); const K = '../../../kit_b/';
for (const f of ['core.js', 'paper.js', 'rig.js', 'marks.js', 'ledger.js', 'stage.js', 'places.js', 'host_outside.js', 'checks.js', 'sound_lufs.js', 'acting.js']) vm.runInContext(fs.readFileSync(K + f, 'utf8'), ctx, { filename: f });
for (const f of ['voice/talk.js', 'timeline.js', 'p5.js', 'p5_seriesG.js', 'p5_rsp.js', 'p5_lines.js', 'p5_raid.js', 'p5_demand.js', 'p5_side.js', 'p5_trump.js', 'p5_court.js', 'p5_mythos.js', 'p5_seriesH.js', 'p5_clue.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
vm.runInContext(process.argv[2], ctx);
