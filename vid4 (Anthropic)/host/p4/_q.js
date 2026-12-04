// node loader for p4 (framing check + sanity): node chk.js [frames]
const fs = require('fs'), vm = require('vm'); const ctx = { console, Math, document: { createElement: () => ({ getContext: () => ({}) }), fonts: { load: () => Promise.resolve() }, getElementById: () => ({ getContext: () => ({}) }) }, location: { search: '' }, window: {} };
vm.createContext(ctx); const K = '../../../kit_b/';
for (const f of ['core.js', 'paper.js', 'rig.js', 'marks.js', 'ledger.js', 'stage.js', 'places.js', 'host_outside.js', 'checks.js', 'sound_lufs.js', 'acting.js']) vm.runInContext(fs.readFileSync(K + f, 'utf8'), ctx, { filename: f });
for (const f of ['voice/talk.js', 'timeline.js', 'p4.js', 'p4_estate.js', 'p4_board.js', 'p4_authors.js', 'p4_seriesE.js', 'p4_code.js', 'p4_ruling.js', 'p4_reddit.js', 'p4_seriesF.js', 'p4_hack.js', 'p4_350.js', 'p4_clue.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
vm.runInContext(process.argv[2], ctx);
