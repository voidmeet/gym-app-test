// The form score of one rep, 0 to 100. First version, by rules: full range, steady pace, still body.
// Not yet checked against a coach's marks.
(function (root) {
const LOWER_FIRST = ['squat', 'push-up', 'bench press', 'romanian deadlift', 'tricep dips'], FREE = ['sit-up', 'jumping jack', 'russian twist', 'leg raises'], STEADY = ['bicep curl', 'lateral raise', 'front raise', 'tricep pushdown', 'lat pulldown', 'shoulder press'];
const mid = (a, q) => a[Math.min(a.length - 1, Math.floor(a.length * q))];
root.Grade = function (s, r, all, name) {
  let v = 100; const cut = (x, most) => { v -= Math.max(0, Math.min(most, x)); }, amps = all.map((q) => q.amp).sort((a, b) => a - b), full = mid(amps, .7) || r.amp;
  if (all.length > 2) cut((.95 - r.amp / full) * 110, 40); // shorter than your own usual rep
  const up = r.up, back = r.t1 - r.tTop, slow = LOWER_FIRST.includes(name) ? up : back, quick = slow === back ? up : back;
  if (!FREE.includes(name)) { cut((1.2 - slow) * 24, 25); cut((.6 - quick) * 30, 10); } // the weight dropped or jerked
  const W = s.reps.S.filter((q) => q.t >= r.t0 && q.t <= r.t1).map((q) => q.row);
  if (W.length > 4) { const L = W.map((q) => q.lean).sort((a, b) => a - b), sway = mid(L, .95) - mid(L, .05);
    if (STEADY.includes(name)) cut((sway - (name === 'lat pulldown' ? 10 : 6)) * 1.3, 25); // body swing
    if (name === 'squat') { cut(Math.min(...W.map((q) => Math.min(...q.kn))) - 92, 25); cut(mid(L, .95) - 50, 15); } // depth, chest up
    if (name === 'push-up') cut((Math.min(...W.map((q) => Math.min(...q.el))) - 108) * .7, 20); }
  return Math.round(Math.max(30, v)); };
})(typeof self !== 'undefined' ? self : globalThis);
