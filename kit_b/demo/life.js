// kit_b life check: each place with its life on (extras walking, place motion), plus the quiet states that must stay still.
// View i is drawn from t = i*100 to i*100+99 (local time = t % 100), so stills at i*100+2 and i*100+6 show two moments of view i:
//   .venv/bin/python "2D/Billion Counter/kit_b/render.py" "2D/Billion Counter/kit_b/demo/life.html" --stills 2 6 102 106 ... --out <dir>
// The host stands at the left mark and the founder at the right, so extras can be checked against the story people.
const VIEWS = [...Object.keys(PLACES).map(n => [n, n === 'stage' ? { crowd: true } : {}]),
  ['office', { night: true, screens: false }], ['exchange', { state: 'dark', taped: true, chair: 1250, table: false }], ['trading', { tone: 'off' }], ['street', { life: false }]];
const END = VIEWS.length * 100;
function draw(t) { BOIL = 0; X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H);
  const i = Math.min(VIEWS.length - 1, Math.floor(t / 100)), lt = t - i * 100, [name, vo] = VIEWS[i], sp = Object.entries(PLACES[name].spots);
  const L = sp.reduce((a, b) => b[1][0] < a[1][0] ? b : a), R = sp.reduce((a, b) => b[1][0] > a[1][0] ? b : a);
  const fig = layer => c => [[L, 'founder'], [R, 'engineer']].forEach(([[m, [x, y, h, l]], k], j) => { if (l !== layer) return;
    castFig(c, k, { x, y, H: h, f: j ? -1 : 1, expr: 'smirk', pose: 'hang', look: 0.4 }, 70 + j, 0); });
  drawPlace(X, name, lt, vo, { far: fig('far'), near: fig('near') });
  mtext(X, `${name.toUpperCase()} ${JSON.stringify(vo).slice(0, 60)}  t=${lt.toFixed(1)}`, 140, 120, 34, null, { seed: 8, align: 'left' }); }
function events() { return { events: [], beds: [] }; }
