// The form score of one rep, 0 to 100, and what it is made of. By rules: full range, steady pace, still body, depth.
// Checked on 980 clips of 26 people that were filmed as good or bad form: a good set scores above a bad one in
// about 3 of 4 pairs for squat and curl, 2 of 3 for rows and presses, and no better than chance for push-ups.
(function (root) {
const LOWER_FIRST = ['squat', 'push-up', 'bench press', 'romanian deadlift', 'tricep dips', 'front squat', 'goblet squat', 'sumo squat', 'overhead squat', 'pistol squat', 'lunge', 'side lunge', 'curtsy lunge', 'split squat', 'good morning', 'single leg deadlift', 'bench dip', 'incline bench press', 'decline bench press', 'pike push-up', 'knee push-up', 'incline push-up', 'close push-up', 'dumbbell fly', 'dumbbell pullover', 'skull crusher', 'ab wheel rollout', 'ball slam'], FREE = ['sit-up', 'jumping jack', 'russian twist', 'leg raises', 'jump squat', 'box jump', 'kettlebell swing', 'arm circles', 'bicycle crunch', 'flutter kicks', 'mountain climber', 'dead bug', 'bird dog', 'heel taps', 'plank shoulder taps', 'plank jack', 'standing knee crunch', 'burpee', 'high knees', 'butt kicks', 'jump rope', 'battle ropes', 'thruster', 'power clean', 'snatch', 'ball slam', 'skater jump', 'punches', 'running', 'rowing machine', 'exercise bike', 'inchworm', 'tuck jump', 'wood chop', 'v-up', 'toe touches', 'crunch'], STEADY = ['bent over row', 'overhead tricep extension', 'bicep curl', 'lateral raise', 'front raise', 'tricep pushdown', 'lat pulldown', 'shoulder press', 'preacher curl', 'concentration curl', 'tricep kickback', 'upright row', 'seated cable row', 'one-arm row', 'straight-arm pulldown', 'face pull', 'reverse fly', 'shrug', 'arnold press', 'cable crossover', 'standing kickback', 'standing side leg raise', 'standing leg curl', 'calf raise'];
// the usual size of a full rep in real sets, in the engine's own units: half a rep is not a good rep even if every rep is the same
const FULL = { 'bent over row': .78, 'overhead tricep extension': .78, 'side bend': .7,  'bicep curl': .77, 'bench press': .75, 'front raise': .9, 'hip thrust': .85, 'jumping jack': .95, 'lat pulldown': .95, 'lateral raise': .92, 'leg extension': .7, 'leg raises': 1.1, 'pull up': .95, 'push-up': 1.1, 'romanian deadlift': 1.1, deadlift: 1.2, 'russian twist': .42, 'shoulder press': .78, 'sit-up': .8, squat: 1.15, 't bar row': .5, 'tricep pushdown': .78, 'tricep dips': 1.1, 'chest fly machine': 1.1 };
const mid = (a, q) => a[Math.min(a.length - 1, Math.floor(a.length * q))];
const parts = (s, r, all, name) => {
  const lost = { range: 0, tempo: 0, steady: 0 }, cut = (k, x, most) => { lost[k] += Math.max(0, Math.min(most, x)); }, amps = all.map((q) => q.amp).sort((a, b) => a - b), full = mid(amps, .7) || r.amp;
  const flat = s.reps.bad; // one arm seen only flat in the picture: its size is less certain, so only a clearly short rep loses marks
  if (all.length > 2) cut('range', ((flat ? .7 : .95) - r.amp / full) * 110, 40); // shorter than your own usual rep
  if (FULL[name] && !flat) cut('range', (.85 - r.amp / FULL[name]) * 80, 30);
  const up = r.up, back = r.t1 - r.tTop, slow = LOWER_FIRST.includes(name) ? up : back, quick = slow === back ? up : back;
  if (!FREE.includes(name)) { cut('tempo', (1.2 - slow) * 24, 25); cut('tempo', (.6 - quick) * 30, 10); } // the weight dropped or jerked
  const W = s.reps.S.filter((q) => q.t >= r.t0 && q.t <= r.t1).map((q) => q.row);
  if (W.length > 4) { const L = W.map((q) => q.lean).sort((a, b) => a - b), sway = mid(L, .95) - mid(L, .05);
    if (STEADY.includes(name)) cut('steady', (sway - (name === 'lat pulldown' ? 10 : 6)) * 1.3, 25); // body swing
    if (name === 'squat') { cut('range', Math.min(...W.map((q) => Math.min(...q.kn))) - 92, 25); cut('steady', mid(L, .95) - 50, 15); } // depth, chest up
    if (name === 'push-up') cut('range', (Math.min(...W.map((q) => Math.min(...q.el))) - 108) * .7, 20); }
  return { lost, v: Math.round(Math.max(30, 100 - lost.range - lost.tempo - lost.steady)) }; };
root.Grade = (s, r, all, name) => parts(s, r, all, name).v;
root.Grade.parts = parts;
root.Grade.lowerFirst = (n) => LOWER_FIRST.includes(n);
// the measured facts of one rep for the screen: JOINTS picks elbow, knee, hip or shoulder
const SIDE = ['el', 'kn', 'hp', 'sh'], SEE = ['arms', 'legs', 'body', 'arms'];
root.Grade.facts = (s, r, name, joint) => {
  const W = s.reps.S.filter((q) => q.t >= r.t0 && q.t <= r.t1).map((q) => q.row); if (W.length < 4) return null;
  const span = (a) => { const b = a.slice().sort((x, y) => x - y); return mid(b, .97) - mid(b, .03); }, k = SIDE[joint], first = r.up, second = r.t1 - r.tTop, lf = LOWER_FIRST.includes(name);
  const L = span(W.map((q) => q[k][0])), R = span(W.map((q) => q[k][1])), two = W.filter((q) => q.both[SEE[joint]] > .5).length > W.length * .7;
  const one = s.reps.arm; return { range: Math.round(span(W.map((q) => one != null && joint === 0 ? q.arm[one][s.reps.bad ? 'flat' : 'elbow'] : one != null && joint === 3 ? q.arm[one].shoulder : q.x[joint]))), lift: lf ? second : first, lower: lf ? first : second, sway: Math.round(span(W.map((q) => q.lean))), even: one == null && two && Math.max(L, R) > 15 ? Math.round(100 * Math.min(L, R) / Math.max(L, R)) : null }; };
})(typeof self !== 'undefined' ? self : globalThis);
