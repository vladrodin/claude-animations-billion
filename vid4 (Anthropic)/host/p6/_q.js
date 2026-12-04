// node loader for p6 (framing check + sanity): node chk.js [frames]
const fs = require('fs'), vm = require('vm'); const ctx = { console, Math, document: { createElement: () => ({ getContext: () => ({}) }), fonts: { load: () => Promise.resolve() }, getElementById: () => ({ getContext: () => ({}) }) }, location: { search: '' }, window: {} };
vm.createContext(ctx); const K = '../../../kit_b/';
for (const f of ['core.js', 'paper.js', 'rig.js', 'marks.js', 'ledger.js', 'stage.js', 'places.js', 'host_outside.js', 'checks.js', 'sound_lufs.js', 'acting.js']) vm.runInContext(fs.readFileSync(K + f, 'utf8'), ctx, { filename: f });
for (const f of ['voice/talk.js', 'timeline.js', 'p6.js', 'p6_filing.js', 'p6_summer.js', 'p6_breakout.js', 'p6_pentagon.js', 'p6_books.js', 'p6_votes.js', 'p6_ipo.js', 'p6_open.js', 'p6_protest.js', 'p6_close.js', 'p6_slide.js', 'p6_ftx.js', 'p6_answer.js', 'p6_ticker.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
vm.runInContext(process.argv[2], ctx);
