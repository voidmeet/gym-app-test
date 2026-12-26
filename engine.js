// Gym detection engine. Plain JavaScript with no dependencies: the same file runs in a browser,
// in React Native on iPhone and Android, and in node for the tests.
// Input per frame: { t: seconds, aspect: width/height, poses: [{ lm, wl, hist? }] } in MediaPipe's 33-point layout.
// lm = [x, y, z, visibility] in 0..1 of the picture, wl = [x, y, z] in metres.
(function (root) {
const SH = [11, 12], EL = [13, 14], WR = [15, 16], HI = [23, 24], KN = [25, 26], AN = [27, 28];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
const len = (a) => Math.hypot(a[0], a[1], a[2]) || 1e-6, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a) => { const l = len(a); return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const angle = (a, b, c) => Math.acos(Math.max(-1, Math.min(1, dot(unit(sub(a, b)), unit(sub(c, b)))))) * 180 / Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------------------------------------------------------------- who is the member
function box(p, aspect) {
  let x0 = 9, y0 = 9, x1 = -9, y1 = -9, vis = 0;
  for (const q of p.lm) { vis += q[3]; if (q[3] < .3) continue; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  if (x1 < x0) return null;
  const s = mid(p.lm[11], p.lm[12]), h = mid(p.lm[23], p.lm[24]);
  // world size over picture size gives a scale that does not change when the body folds
  let pw = 0, ww = 0; const B = [[11, 12], [23, 24], [11, 23], [12, 24], [23, 25], [24, 26], [25, 27], [26, 28], [11, 13], [12, 14]];
  for (const [a, b] of B) { pw += Math.hypot((p.lm[a][0] - p.lm[b][0]) * aspect, p.lm[a][1] - p.lm[b][1]); ww += Math.hypot(p.wl[a][0] - p.wl[b][0], p.wl[a][1] - p.wl[b][1]); }
  return { x: (s[0] + h[0]) / 2 * aspect, y: (s[1] + h[1]) / 2, m: pw / (ww || 1e-6), area: (x1 - x0) * aspect * (y1 - y0), vis: vis / 33 };
}
class Tracker {
  constructor() { this.reset(); }
  reset() { this.tracks = []; this.id = null; this.home = null; this.next = 1; this.since = null; this.state = 'looking'; }
  // returns the member's pose, or null while they are covered or gone
  update(f) {
    const dets = [];
    f.poses.forEach((p) => { const b = box(p, f.aspect); if (!b || b.vis < .35) return; // two skeletons on one body: keep the clearer one
      const d = dets.findIndex((e) => Math.hypot(e.b.x - b.x, e.b.y - b.y) < .22 * b.m && Math.abs(Math.log(e.b.m / b.m)) < .3);
      if (d < 0) dets.push({ p, b }); else if (dets[d].b.vis < b.vis) dets[d] = { p, b }; });
    const pairs = [];
    this.tracks.forEach((k) => dets.forEach((d) => { const dt = Math.min(.5, f.t - k.t), gap = f.t - k.t;
      const dist = Math.hypot(d.b.x - k.b.x - k.vx * dt, d.b.y - k.b.y - k.vy * dt) / k.b.m, sc = Math.abs(Math.log(d.b.m / k.b.m)), look = k.hist && d.p.hist ? hdist(k.hist, d.p.hist) : 0;
      if (dist < .55 + Math.min(.5, gap * .3) && sc < (dist < .3 ? .6 : .4) && (look < .62 || (gap < .3 && dist < .3))) pairs.push([dist + sc + look * .8, k, d]); }));
    pairs.sort((a, b) => a[0] - b[0]); const usedK = new Set(), usedD = new Set();
    for (const [, k, d] of pairs) { if (usedK.has(k) || usedD.has(d)) continue; usedK.add(k); usedD.add(d);
      const dt = Math.max(1e-3, f.t - k.t), a = .5; k.vx = clamp(k.vx * a + (d.b.x - k.b.x) / dt * (1 - a), -3, 3); k.vy = clamp(k.vy * a + (d.b.y - k.b.y) / dt * (1 - a), -3, 3);
      const m = k.b.m * .9 + d.b.m * .1; k.path += Math.abs(d.b.x - k.b.x) / k.b.m; k.b = { ...d.b, m }; k.t = f.t; k.n++; k.p = d.p; k.area = k.area * .9 + d.b.area * .1;
      if (d.p.hist) k.hist = k.hist ? k.hist.map((v, i) => v * .97 + d.p.hist[i] * .03) : Array.from(d.p.hist); }
    dets.forEach((d) => { if (!usedD.has(d)) this.tracks.push({ id: this.next++, b: d.b, vx: 0, vy: 0, t: f.t, t0: f.t, n: 1, path: 0, p: d.p, area: d.b.area, hist: d.p.hist ? Array.from(d.p.hist) : null }); });
    this.tracks = this.tracks.filter((k) => k.id === this.id ? f.t - k.t < 8 : f.t - k.t < 1);
    if (this.since == null) this.since = f.t;
    let me = this.tracks.find((k) => k.id === this.id);
    // the member dropped out, but somebody is staying put on the same spot: that is still the member, not a passer-by
    if (me && f.t - me.t > .35) {
      const gone = f.t - me.t; let best = null, bs = 9;
      for (const k of this.tracks) { if (k === me || k.t !== f.t || k.t0 < me.t - .1 || f.t - k.t0 < .3) continue; // was not already standing there
        const age = f.t - k.t0, walk = k.path / age, dist = Math.hypot(k.b.x - me.b.x, k.b.y - me.b.y) / me.b.m, sc = Math.abs(Math.log(k.b.m / me.b.m)), look = k.hist && me.hist ? hdist(k.hist, me.hist) : 0;
        if (walk > .45 || dist > .6 + Math.min(.9, gone * .2) || sc > .8 || (look > .55 && gone < 1.2)) continue; const c = dist + sc + look; if (c < bs) { bs = c; best = k; } }
      if (best) { best.id = me.id; this.tracks = this.tracks.filter((k) => k !== me); me = best; } }
    // home is where the member trains. If the lock has been carried off by somebody walking past while a person
    // still stands at home, that person is the member.
    if (me && this.home && this.home.id === this.id) { const H = this.home, far = (k) => Math.hypot(k.b.x - H.x, (k.b.y - H.y) * .6) / H.m, size = (k) => Math.abs(Math.log(k.b.m / H.m)), like = (k) => H.hist && k.hist ? hdist(H.hist, k.hist) : 0, here = me.t === f.t, away = here ? far(me) : 9;
      if (!here || away > .75) { let best = null, bs = 9; for (const k of this.tracks) { if (k === me || k.t !== f.t || f.t - k.t0 < .25) continue; const d = far(k), z = size(k), l = like(k); if (d > .6 || z > .5 || l > .6 || Math.abs(k.vx) / H.m > .9) continue; const c = d + z + l; if (c < bs) { bs = c; best = k; } }
        if (best) { const old = me.id; me.id = this.next++; best.id = old; me = best; me.vx = me.vy = 0; } }
      if (me.t === f.t) { if (far(me) < .75) { const a = Math.min(1, (f.t - H.t) / 4); H.x += (me.b.x - H.x) * a; H.y += (me.b.y - H.y) * a; H.m += (me.b.m - H.m) * a; if (me.hist && H.hist) H.hist = H.hist.map((v, i) => v + (me.hist[i] - v) * a * .5); H.t = H.ok = f.t; } else { H.t = f.t; if (f.t - H.ok > 4) this.home = null; } } }
    if (me && !this.home) this.home = { id: this.id, x: me.b.x, y: me.b.y, m: me.b.m, hist: me.hist && me.hist.slice(), t: f.t, ok: f.t };
    if (this.id != null && !me) { this.id = null; this.since = f.t; }
    if (this.id == null) { // the member is the biggest, most central person who stays put, not whoever walks through
      let best = null, bs = 0;
      for (const k of this.tracks) { if (k.t !== f.t) continue; const c = 1 - Math.min(.8, Math.abs(k.b.x / f.aspect - .5) * 1.4), walk = k.path / Math.max(.4, f.t - k.t0), s = k.area * c * k.b.vis / (1 + walk * 2); if (s > bs) { bs = s; best = k; } }
      if (best && f.t - this.since >= .5) { this.id = best.id; me = best; this.home = null; } else { this.state = 'looking'; this.others = 0; return best && f.t - this.since < .5 ? best.p : null; }
    }
    this.others = this.tracks.filter((k) => k.id !== this.id && k.t === f.t).length;
    if (me.t !== f.t) { this.state = f.t - me.t > .25 ? 'covered' : 'tracking'; return null; }
    this.state = 'tracking'; return me.p;
  }
  // person tapped at x,y (0..1)
  choose(x, y, aspect) { let b = null, d = 9; for (const k of this.tracks) { const q = Math.hypot(k.b.x - x * aspect, k.b.y - y); if (q < d) { d = q; b = k; } } if (b) { this.id = b.id; this.home = null; } return !!b; }
}
const hdist = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.sqrt(Math.max(0, a[i]) * Math.max(0, b[i])); return Math.sqrt(Math.max(0, 1 - s)); };

// ---------------------------------------------------------------- steady the points
class Smooth { // one-euro filter: steady when still, quick when moving
  constructor(min = 1.6, beta = 1.2) { this.min = min; this.beta = beta; this.x = null; }
  run(v, t) { if (!this.x || t - this.t > .5) { this.x = v.map((p) => p.slice()); this.d = v.map((p) => p.map(() => 0)); this.t = t; return this.x.map((p) => p.slice()); }
    const dt = Math.max(1e-3, t - this.t), al = (c) => 1 / (1 + 1 / (2 * Math.PI * c * dt)); this.t = t; const ad = al(1);
    for (let i = 0; i < v.length; i++) for (let k = 0; k < 3; k++) { const dx = (v[i][k] - this.x[i][k]) / dt; this.d[i][k] += ad * (dx - this.d[i][k]); this.x[i][k] += al(this.min + this.beta * Math.abs(this.d[i][k])) * (v[i][k] - this.x[i][k]); }
    return v.map((p, i) => [...this.x[i], ...p.slice(3)]); }
}

// ---------------------------------------------------------------- body measurements for one frame
const NAMES = ['elbow', 'knee', 'hip', 'shoulder', 'torsoUp', 'upperArmUp', 'forearmUp', 'thighUp', 'shankUp', 'wristH', 'elbowH', 'wristGap', 'elbowGap', 'ankleGap', 'kneeGap', 'wristChest', 'chestUp', 'chestCam', 'shY', 'hipY', 'wrY', 'anY', 'elbowDiff', 'shoulderDiff', 'kneeDiff', 'wristFwd', 'elbowFwd', 'wristSide', 'picTorsoUp', 'picTorsoSide', 'picWristH', 'picElbowH', 'picThighUp', 'picThighSide', 'picKneeH', 'picWristOut'];
// the arm that is working right now, for sets where the arms take turns
const LEAD = ['elbowMin', 'wristTop', 'armTop'], KEYS = [...NAMES, ...LEAD], lead = (a, o, f) => o[0] < .5 * o[1] ? a[1] : o[1] < .5 * o[0] ? a[0] : f(a[0], a[1]);
const INPIC = .3; // how clearly a joint must be seen in the picture to count as moving
function measure(p, aspect) {
  const w = p.wl, v = p.lm, S = mid(w[11], w[12]), H = mid(w[23], w[24]), T = sub(S, H), tl = len(T), up = unit(T), sx = unit(sub(w[11], w[12])), n = unit(cross(sx, up)); // n: out of the chest
  const side = (fn) => { const a = [0, 1].map(fn); return a; }, vis = (ids) => [0, 1].map((s) => ids.reduce((m, i) => Math.min(m, v[i[s]][3]), 1) + .05);
  const avg = (a, o) => (a[0] * o[0] + a[1] * o[1]) / (o[0] + o[1]);
  const va = vis([SH, EL, WR]), vu = vis([SH, EL]), vl = vis([HI, KN, AN]), vt = vis([SH, HI, KN]);
  const el = side((s) => angle(w[SH[s]], w[EL[s]], w[WR[s]])), kn = side((s) => angle(w[HI[s]], w[KN[s]], w[AN[s]])), hp = side((s) => angle(w[SH[s]], w[HI[s]], w[KN[s]])), sh = side((s) => angle(w[HI[s]], w[SH[s]], w[EL[s]]));
  const upy = (a, b, o) => avg(side((s) => -unit(sub(w[b[s]], w[a[s]]))[1]), o);
  const rel = (ids, o, ax) => avg(side((s) => dot(sub(w[ids[s]], S), ax)), o) / tl, gap = (ids) => len(sub(w[ids[0]], w[ids[1]])) / tl;
  let pw = 0, ww = 0; for (const [a, b] of [[11, 23], [12, 24], [11, 12], [23, 24], [23, 25], [24, 26]]) { pw += Math.hypot((v[a][0] - v[b][0]) * aspect, v[a][1] - v[b][1]); ww += Math.hypot(w[a][0] - w[b][0], w[a][1] - w[b][1]); }
  const m = pw / (ww || 1e-6) || 1, iy = (ids, o) => -avg(side((s) => v[ids[s]][1]), o) / m;
  const legs = Math.min(1, (vl[0] + vl[1]) / 1.2);
  const x = [avg(el, va), avg(kn, vl), avg(hp, vt), avg(sh, vu), -up[1], upy(SH, EL, vu), upy(EL, WR, va), upy(HI, KN, vt), upy(KN, AN, vl),
    -avg(side((s) => w[WR[s]][1] - S[1]), va) / tl, -avg(side((s) => w[EL[s]][1] - S[1]), vu) / tl, gap(WR), gap(EL), gap(AN), gap(KN),
    avg(side((s) => len(sub(w[WR[s]], S))), va) / tl, -n[1], Math.abs(n[2]), iy(SH, vu), iy(HI, vt), iy(WR, va), iy(AN, vl), el[0] - el[1], sh[0] - sh[1], kn[0] - kn[1], Math.abs(rel(WR, va, n)), Math.abs(rel(EL, vu, n)), dot(sub(mid(w[15], w[16]), S), sx) / tl];
  // the same body as seen flat in the picture, which stays right when the depth guess is wrong
  const P = (i) => [v[i][0] * aspect, v[i][1]], m2 = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], pS = m2(P(11), P(12)), pH = m2(P(23), P(24)), sz = m * tl || 1, py = (ids, o) => avg(side((s) => (pS[1] - P(ids[s])[1]) / sz), o), px = (ids, o) => avg(side((s) => Math.abs(P(ids[s])[0] - pS[0]) / sz), o);
  x.push((pH[1] - pS[1]) / sz, Math.abs(pH[0] - pS[0]) / sz, py(WR, va), py(EL, vu), avg(side((s) => (P(HI[s])[1] - P(KN[s])[1]) / sz), vt), avg(side((s) => Math.abs(P(HI[s])[0] - P(KN[s])[0]) / sz), vt), py(KN, vt), px(WR, va), lead(el, va, Math.min), lead(side((s) => S[1] - w[WR[s]][1]), va, Math.max) / tl, lead(sh, vu, Math.max));
  return { x, P: [WR, EL, SH, HI, KN, AN].flatMap((g) => g.map((i) => v[i][3] > INPIC && v[i][0] > 0 && v[i][0] < 1 && v[i][1] > 0 && v[i][1] < 1 ? [v[i][0] * aspect, v[i][1]] : null)), sz, vis: { elbows: Math.max(...vu), arms: Math.max(...va), legs: Math.max(...vl), body: Math.max(...vt) }, both: { arms: Math.min(...va), legs: Math.min(...vl), body: Math.min(...vt) }, legs, el, kn, hp, sh, lean: Math.acos(clamp(-up[1], -1, 1)) * 180 / Math.PI };
}
const ABS = new Set(['shY', 'hipY', 'wrY', 'anY']), DEG = new Set(['elbow', 'knee', 'hip', 'shoulder', 'elbowDiff', 'shoulderDiff', 'kneeDiff']);
// Joints outside the picture are only guessed by the body tracker. What rests on a guess is left out (null), never judged.
const GROUP = { legs: ['knee', 'shankUp', 'ankleGap', 'anY', 'kneeDiff'], body: ['hip', 'thighUp', 'kneeGap', 'picThighUp', 'picThighSide', 'picKneeH', 'hipY'] };
const SEEN = .45, seenPart = (rows, g) => rows.reduce((a, r) => a + (r.vis[g] > SEEN), 0) / (rows.length || 1);
// numbers that describe the last few seconds
function describe(rows) {
  const out = [], n = rows.length, col = NAMES.map((_, k) => rows.map((r) => DEG.has(NAMES[k]) ? r.x[k] / 90 : r.x[k])), mean = [], sd = [], off = new Set(); for (const g in GROUP) if (seenPart(rows, g) < .5) GROUP[g].forEach((k) => off.add(k));
  col.forEach((c, k) => { const s = c.slice().sort((a, b) => a - b), q = (z) => s[Math.min(n - 1, Math.floor(z * n))], m = c.reduce((a, b) => a + b, 0) / n, d = Math.sqrt(c.reduce((a, b) => a + (b - m) ** 2, 0) / n); mean.push(m); sd.push(d);
    const add = ABS.has(NAMES[k]) ? [d, q(.92) - q(.08)] : [m, d, q(.08), q(.92)]; out.push(...(off.has(NAMES[k]) ? add.map(() => null) : add)); });
  const cor = (a, b) => { let s = 0; for (let i = 0; i < n; i++) s += (col[a][i] - mean[a]) * (col[b][i] - mean[b]); return s / n / ((sd[a] + .03) * (sd[b] + .03)); }, ix = (s) => NAMES.indexOf(s);
  for (const [a, b] of [['elbow', 'shoulder'], ['elbow', 'wristH'], ['knee', 'hip'], ['shY', 'wrY'], ['shY', 'hipY'], ['elbow', 'shY'], ['hip', 'shY'], ['torsoUp', 'hip'], ['elbow', 'hip'], ['knee', 'shY'], ['shoulder', 'wristH'], ['elbow', 'knee']]) out.push(off.has(a) || off.has(b) ? null : cor(ix(a), ix(b)));
  out.push(rows.reduce((a, r) => a + r.legs, 0) / n); return out;
}
const moving = (rows) => { const r = (k) => { const c = rows.map((x) => x.x[k]).sort((a, b) => a - b); return c[Math.floor(c.length * .95)] - c[Math.floor(c.length * .05)]; }; return Math.max(r(0), r(1), r(2), r(3), r(36), r(29) * 110); } // the last one: the whole body leaning to a side;

// ---------------------------------------------------------------- name the exercise
class Classifier {
  constructor(m) { this.m = m; }
  // 1 = as strange as the strangest 5% of real windows of this exercise
  odd(x, n) { const e = this.m.env && this.m.env[this.m.classes.indexOf(n)]; if (!e) return 0; let s = 0, k = 0; x.forEach((v, i) => { if (v == null) return; const z = Math.min(5, Math.abs(v - e.m[i]) / e.s[i]); s += z * z; k++; }); return s / (k || 1) / e.cut; }
  run(x) { const m = this.m, P = new Array(m.classes.length).fill(0);
    for (const net of m.nets) { let a = x.map((v, i) => v == null ? 0 : clamp((v - m.mean[i]) / m.std[i], -6, 6)); net.forEach(({ W, b }, l) => { const o = b.slice(); for (let i = 0; i < a.length; i++) { const ai = a[i], Wi = W[i]; if (ai) for (let j = 0; j < o.length; j++) o[j] += ai * Wi[j]; } a = l < net.length - 1 ? o.map((v) => v > 0 ? v : 0) : o; });
      const mx = Math.max(...a), e = a.map((v) => Math.exp((v - mx) / (m.temp || 1))), s = e.reduce((q, r) => q + r, 0); e.forEach((v, i) => P[i] += v / s / m.nets.length); }
    return P; }
}

// ---------------------------------------------------------------- count reps
// Each exercise is followed by a blend of body signals, so one badly seen joint cannot spoil the count.
// [measurement, change over one full rep]: the blend goes from 0 to about 1 as the rep is done.
const MOVES = {
  'lat pulldown': { sig: [['elbow', -80], ['wrY', -.5], ['wristH', -1]] }, 'pull up': { sig: [['shY', .42], ['shY', .42], ['shoulder', -100]] }, squat: { sig: [['knee', -85], ['shY', -.42], ['hip', -75]] },
  deadlift: { sig: [['hip', 75], ['shY', .45]] }, 'romanian deadlift': { sig: [['hip', -65], ['shY', -.4]] },
  'push-up': { sig: [['shY', -.24], ['shY', -.24], ['elbow', -75]] }, 'bench press': { sig: [['elbow', -75], ['wristChest', -.55], ['wrY', -.35]] }, 'shoulder press': { sig: [['elbow', 85], ['wrY', .45], ['wristH', 1]] },
  'bicep curl': { sig: [['elbowMin', -90], ['wristTop', .9]] }, 'lateral raise': { sig: [['shoulder', 65], ['wristH', 1]] }, 'front raise': { sig: [['armTop', 70], ['wristTop', 1.1]] },
  'tricep pushdown': { sig: [['elbow', 70], ['wristH', -.6]] }, 'tricep dips': { sig: [['shY', -.24], ['elbow', -65]] }, 'leg extension': { sig: [['knee', 65]] }, 'leg raises': { sig: [['hip', -70], ['thighUp', 1]] },
  'hip thrust': { sig: [['hip', 50], ['hipY', .25]] }, 't bar row': { sig: [['elbow', -70], ['wristH', .7]] }, 'bent over row': { sig: [['elbow', -62], ['wristH', .6]] }, 'overhead tricep extension': { sig: [['elbow', 58], ['wristH', .45]] }, 'side bend': { sig: [['picTorsoSide', .4], ['torsoUp', -.25]] }, 'chest fly machine': { sig: [['wristGap', -1.5]] }, 'russian twist': { sig: [['wristSide', 1.1]] },
  'sit-up': { sig: [['torsoUp', .85], ['hip', -60]] }, 'jumping jack': { sig: [['shoulder', 110], ['wristH', 1.6]] }, plank: { hold: true } };
const TRY = { lk: .45, alone: 10, e0: .12, e1: .5, eo: 1.5, n3: .5, look: 1, max: 9, sure: .62, lead: .25, neg: .3, min: 2, env: .8, ls: .8, long: 10, tiny: .55, lm: .45, lt: 2 };
// the part of the body that has to be in the picture before the app may name or count an exercise
const NEED = { 'overhead tricep extension': 'elbows',  'side bend': 'body',  squat: 'body', deadlift: 'body', 'romanian deadlift': 'body', 'leg extension': 'legs', 'leg raises': 'body', 'hip thrust': 'body', 'sit-up': 'body', plank: 'body', 'russian twist': 'arms' }, need = (n) => NEED[n] || 'arms';
// size of a small but real rep (1 = a full textbook rep), measured on real sets: smaller swings are fidgeting
const SMALL = { 'bent over row': .4, 'overhead tricep extension': .4, 'side bend': .4,  'bicep curl': .4, 'bench press': .35, 'front raise': .4, 'hip thrust': .45, 'jumping jack': .45, 'lat pulldown': .65, 'lateral raise': .6, 'leg extension': .4, 'leg raises': .65, 'pull up': .5, 'push-up': .45, 'romanian deadlift': .65, deadlift: .65, 'russian twist': .28, 'shoulder press': .5, 'sit-up': .4, squat: .6, 't bar row': .3, 'tricep pushdown': .5, 'tricep dips': .55, 'chest fly machine': .65 };
// two neighbouring reps of about the same size and pace: that is a set, not a gesture
const regular = (R, n, times = 1, small = 1, same = .6) => { let k = 0; for (let i = 1; i < R.length; i++) { const a = R[i - 1], b = R[i], gap = b.tTop - a.tTop, lo = Math.min(a.amp, b.amp), hi = Math.max(a.amp, b.amp); k = lo >= (SMALL[n] || .4) * small && lo / hi >= same && gap > .6 && gap < 7 ? k + 1 : 0; if (k >= times) return true; } return false; };
// how many matching reps in a row are going on right now
const row3 = (R, n, t) => { if (!R.length || t - R[R.length - 1].tTop > 6) return 0; let k = 0; for (let i = R.length - 1; i > 0 && regular([R[i - 1], R[i]], n, 1, .8, .55); i--) k++; return k; };
// how far the seen joints really moved in the picture, in torso lengths
const travel = (rows) => { let most = 0; const z = rows.map((r) => r.sz).sort((a, b) => a - b)[rows.length >> 1] || 1; for (let j = 0; j < 12; j++) { const X = [], Y = []; for (const r of rows) if (r.P[j]) { X.push(r.P[j][0]); Y.push(r.P[j][1]); } if (X.length < rows.length * .5) continue; const R = (a) => { a.sort((p, q) => p - q); return a[Math.floor(a.length * .95)] - a[Math.floor(a.length * .05)]; }; most = Math.max(most, Math.hypot(R(X), R(Y))); } return most / z; };
const Q = 1;
const LEAST = .22; // smallest swing that can be a rep
// The count is worked out again from the whole recent movement on every picture. Reps look alike, so the usual size of
// a swing decides what counts: sitting down or grabbing the bar at the start does not spoil the rest of the set.
// One lone swing is somebody reaching for a phone. Reps come in a row, so a swing with no neighbour is not counted.

const together = (R) => R.filter((r, i) => (i && r.tTop - R[i - 1].tTop <= TRY.alone) || (R[i + 1] && R[i + 1].tTop - r.tTop <= TRY.alone));
class Reps {
  constructor(mv, gate) { this.mv = mv; this.gate = gate; this.least = Math.max(LEAST, TRY.lk * (SMALL[Object.keys(MOVES).find((k) => MOVES[k] === mv)] || 0)); this.ks = (mv.sig || []).map(([n, w]) => [KEYS.indexOf(n), w]); this.S = []; this.kept = []; this.reps = []; this.f = 0; }
  // listen most to the signal that moves smoothly: a joint that jitters is badly seen
  blend(S) { const n = S.length, st = n > 160 ? 2 : 1, W = this.ks.map((_, k) => { let d = 0, m = 0; const v = []; for (let i = st; i < n - st; i += st) { d += Math.abs(S[i].c[k] - (S[i - st].c[k] + S[i + st].c[k]) / 2); m++; v.push(S[i].c[k]); } if (m < 8) return 1; v.sort((a, b) => a - b); const r = d / m / (v[Math.floor(m * .9)] - v[Math.floor(m * .1)] + .12); return 1 / (r + .02) ** Q; }), sum = W.reduce((a, b) => a + b, 0); for (const q of S) { let x = 0; for (let k = 0; k < W.length; k++) x += q.c[k] * W[k]; q.s = x / sum; } }
  static turns(S, h) { // highs and lows that stand out by at least h
    const out = []; let lo = 0, hi = 0, up = null;
    for (let i = 1; i < S.length; i++) { const v = S[i].s; if (S[i].cut) { if (out.length || up != null) out.push({ i, cut: true }); lo = hi = i; up = null; continue; }
      if (v > S[hi].s) hi = i; if (v < S[lo].s) lo = i;
      if (up !== true && v - S[lo].s >= h) { out.push({ i: lo, top: false }); up = true; hi = i; } else if (up !== false && S[hi].s - v >= h) { out.push({ i: hi, top: true }); up = false; lo = i; } }
    out.open = { up, lo, hi }; return out; }
  static peaks(S, h) { const T = Reps.turns(S, h), out = []; for (let j = 0; j < T.length; j++) { if (!T[j].top || j === 0 || T[j - 1].cut) continue; const p = T[j].i, a = T[j - 1].i, nx = T[j + 1], z = nx && !nx.cut ? nx.i : nx ? nx.i - 1 : T.open.lo > p ? T.open.lo : S.length - 1; out.push({ a, p, z, up: S[p].s - S[a].s, dn: S[p].s - S[z].s, closed: !!nx }); } return out; }
  push(row) { if (this.mv.hold) return null; this.add(row); return this.work(row.t); }
  // all the rows at once, for looking back
  static scan(mv, rows, gate) { const r = new Reps(mv, gate); if (mv.hold || !rows.length) return r; for (const q of rows) r.add(q); r.work(rows[rows.length - 1].t); return r; }
  add(row) { const t = row.t; const raw = this.ks.map(([k, w]) => row.x[k] / w), gap = this.tl == null ? 9 : t - this.tl;
    const al = gap > .6 ? 1 : 1 - Math.exp(-gap / .07); this.c = raw.map((v, i) => al === 1 ? v : this.c[i] + (v - this.c[i]) * al); this.tl = t; this.S.push({ t, s: 0, c: this.c, row, cut: gap > 1.6 });
    while (this.S[0].t < t - 40) this.S.shift(); }
  work(t) { const S = this.S; this.blend(S); this.f = S[S.length - 1].s;
    const first = Reps.peaks(S, this.least), amps = first.map((q) => Math.min(q.up, q.closed ? q.dn : q.up)).filter((v) => v >= this.least).sort((x, y) => x - y); let sum = amps.reduce((x, y) => x + y, 0) / 2, ref = 0; for (const v of amps) { sum -= v; if (sum <= 0) { ref = v; break; } }
    const h = Math.max(this.least, ref * .55), P = ref ? Reps.peaks(S, h) : [], keepT = S[0].t + 6; // reps older than the window stay as they were
    const old = this.kept.filter((r) => r.tTop < keepT && S[0].t > this.t00()), from = old.length ? old[old.length - 1].tTop + .25 : -1, now = P.filter((q) => S[q.p].t > from && S[q.z].t - S[q.a].t > .4 && (!this.gate || this.gate(S[q.p].t))).map((q) => ({ t0: S[q.a].t, tTop: S[q.p].t, t1: S[q.z].t, up: S[q.p].t - S[q.a].t, amp: q.up, back: q.dn, closed: q.closed || t - S[q.z].t > .7, a: q.a, z: q.z }));
    const before = this.reps.length, seen = new Set(this.reps.filter((r) => r.seen).map((r) => r.tTop)); this.reps = together(old.concat(now)); this.reps.forEach((r, i) => { r.n = i + 1; if (seen.has(r.tTop)) r.seen = true; }); this.kept = this.reps;
    this.final = null; const r = this.reps.find((q) => q.closed && !q.seen); if (r) { r.seen = true; if (r.a != null) this.final = { ...r, rows: S.slice(r.a, r.z + 1).map((q) => q.row) }; }
    return this.reps.length > before ? this.reps[this.reps.length - 1] : null; }
  t00() { return this.zero ?? (this.zero = this.S[0].t); }
}

// ---------------------------------------------------------------- one live set: who, what, how many, and one spoken fix
const TRAVEL = .3; // and torso lengths of real movement in the picture
const STILL = 22; // degrees of movement below which nobody is lifting
class Session {
  constructor(model, opt = {}) { this.clf = new Classifier(model); this.opt = opt; this.tr = new Tracker(); this.reset(); }
  reset() { const id = this.tr.id; this.sw = new Smooth(); this.sl = new Smooth(); this.rows = []; this.hist = []; this.looks = []; this.name = null; this.ask = null; this.sure = 0; this.cand = null; this.reps = null; this.lastEval = -9; this.start = null; this.against = 0; this.lastMove = null; this.locked = false; this.coach = new Coach(); this.holdT = 0; this.maybe = null; this.top = null; this.conf = 0; this.seenN = 0; this.pre = false; this.open = true; }
  choose(x, y, a) { const ok = this.tr.choose(x, y, a); if (ok) this.reset(); return ok; }
  setName(n, pre) { this.locked = true; this.pre = !!pre; this.open = !pre; this.lock(n); } // the member told us, in the middle of a set or (pre) before it began
lock(n) { this.name = n; this.ask = null; this.against = 0; const mv = MOVES[n]; this.reps = new Reps(mv, (t) => this.fits(t)); if (!mv.hold) { const g = this.reps.gate; this.reps = Reps.scan(mv, this.rows.filter((r) => r.vis[need(n)] > .3), g); } this.reps.reps.forEach((r) => r.seen = true); }
  // a rep only counts while the movement looks like the named exercise, so walking up to the bar is not a rep
  fits(t, n = this.name) { if (this.locked) return !this.pre || this.busy(t); let m = null; for (const q of this.hist) if (q.t0 <= t && q.t >= t) { const v = q.still ? 0 : q.p[n] || 0; if (m == null || v > m) m = v; } return m == null || m >= .15; }
  // chosen before the set: count real exercise only, not sitting down or picking up the phone
  busy(t) { let m = null; for (const q of this.hist) if (q.t0 <= t && q.t >= t) { const v = q.still ? 0 : 1 - q.p.negative; if (m == null || v > m) m = v; } return m == null || m >= .2; }
  push(f) {
    if (f.img && this.clf.m.img) { this.looks.push(this.clf.look(f.img)); if (this.looks.length > 10) this.looks.shift(); }
    const p = this.tr.update(f), out = { state: this.tr.state, others: this.tr.others || 0, name: this.name, ask: null, rep: null, cue: null, pose: null, m: null };
    if (p) {
      const q = { lm: this.sl.run(p.lm, f.t), wl: this.sw.run(p.wl, f.t) }, row = { t: f.t, ...measure(q, f.aspect) }; this.rows.push(row); while (this.rows[0].t < f.t - 45) this.rows.shift();
      out.pose = q; out.m = row;
      if (this.name && !MOVES[this.name].hold && row.vis[need(this.name)] > .3) { const r = this.reps.push(row); if (r) { out.rep = r; this.lastMove = f.t; } out.done = this.reps.final; }
    }
    if (f.t - this.lastEval >= .25 && this.rows.length > 12) { this.lastEval = f.t; this.think(f.t); }
    out.maybe = this.name ? null : this.maybe; out.name = this.name; out.ask = this.ask; out.count = this.reps ? this.reps.reps.length : 0; out.hold = this.holdT; out.p = this.hist.length ? this.hist[this.hist.length - 1].p : null;
    if (!this.open && this.reps && !MOVES[this.name].hold) { const R = this.reps.reps; this.open = regular(R, this.name, 1) || regular(R, this.name, 2, .8, .45); if (!this.open) { out.count = 0; out.rep = null; } } // two matching reps start the count
    out.top = this.top; out.quiet = this.quiet; out.conf = this.conf;
    if (this.name && this.open && out.pose) out.cue = this.coach.see(this, out, f.t);
    return out;
  }
  think(t) {
    const get = (W) => this.rows.filter((r) => r.t > t - W), w1 = get(3.2), w2 = get(2.2); if (w2.length < 12 || w2[w2.length - 1].t - w2[0].t < 1.7) return;
    const far = travel(w1), still = moving(w1) < STILL || far < TRAVEL, C = this.clf.m.classes; const d2 = describe(w2); let P = this.clf.run(d2); if (w1[w1.length - 1].t - w1[0].t > 2.7) this.clf.run(describe(w1)).forEach((v, i) => P[i] = (P[i] + v) / 2);
    P = this.clf.mix(P, this.looks, this.opt.look ?? TRY.look);
    const p = {}; C.forEach((c, i) => p[c] = P[i]); this.hist.push({ t, t0: w2[0].t, p, still }); if (this.hist.length > 200) this.hist.shift();
    this.quiet = still; if (still && !this.name) this.top = null;
    if (still) { // only a plank is an exercise without movement
      if ((p.plank || 0) > .6) { this.sure = this.cand === 'plank' ? this.sure + 1 : 1; this.cand = 'plank'; if (this.sure >= 6 && !this.name) this.lock('plank'); if (this.name === 'plank') this.holdT += .25; } else if (this.cand === 'plank') this.sure = 0;
      return; }
    this.lastMove = t; if (this.start == null) this.start = t;
    // the last couple of seconds together, so one odd moment does not decide
    const rec = this.hist.filter((h) => h.t > t - 2 && !h.still), avg = {}; for (const c of C) avg[c] = rec.reduce((a, h) => a + h.p[c], 0) / rec.length;
    // The set itself is the best witness: an exercise whose reps can be seen, one after the other and all alike, beats a guess from posture.
    const raw = avg.negative, near = this.rows.filter((r) => r.t > t - 16); let runs = 0, sum = 0;
    for (const c of C) { if (c === 'negative' || c === 'plank' || avg[c] < .04) continue; const R = Reps.scan(MOVES[c], near.filter((q) => q.vis[need(c)] > .3)).reps, k = seenPart(w1, need(c)) < .6 ? 0 : row3(R, c, t); runs = Math.max(runs, k); avg[c] *= [TRY.e0, TRY.e1, .8, 1][Math.min(3, k)] * Math.exp(-TRY.eo * Math.max(0, this.clf.odd(d2, c) - .6)); }
    avg.negative *= runs > 2 ? TRY.n3 : 1; for (const c of C) sum += avg[c]; for (const c of C) avg[c] /= sum || 1;
    { const L = C.filter((c) => c !== 'negative' && c !== 'plank').sort((a, b) => avg[b] - avg[a]).slice(0, 4); this.top = raw > .6 && runs < 1 ? null : L.map((c) => [c, avg[c]]); if (this.name && this.name !== 'plank') { const v = avg[this.name] / ((1 - avg.negative) || 1); this.conf = this.conf ? this.conf * .85 + v * .15 : v; } }
    const ord = C.slice().sort((a, b) => avg[b] - avg[a]), a = ord[0], b = ord[1], ok = a !== 'negative' && a !== 'plank' && avg[a] > TRY.sure && avg[a] - avg[b] > TRY.lead && avg.negative < TRY.neg && rec.length >= 3 && seenPart(w1, need(a)) >= .6;
 const far2 = this.clf.odd(d2, a), odd = far2 > TRY.env || raw > .12; // looks unusual: ask for one more rep before believing it
    this.maybe = !this.name && a !== 'negative' && a !== 'plank' && avg[a] > .5 ? { name: a, hidden: seenPart(w1, need(a)) < .6 ? need(a) : null, reps: 0 } : null;
    if (!this.name) {
      if (ok && this.cand === a) this.sure++; else this.sure = ok ? 1 : 0; this.cand = a;
      if (this.sure >= 3 && far2 < TRY.max) { const r = Reps.scan(MOVES[a], this.rows.filter((q) => q.vis[need(a)] > .3), (t) => this.fits(t, a)); if (r.reps.filter((q) => q.closed).length >= TRY.min - 1 && r.reps.length >= TRY.min && (regular(r.reps, a, odd ? 2 : 1) || regular(r.reps, a, TRY.lt, TRY.ls, TRY.lm) || (this.sure >= TRY.long && avg[a] > .85 && !odd && regular(r.reps, a, 3, TRY.tiny, .5)))) { this.lock(a); this.maybe = null; return; } if (this.maybe) this.maybe.reps = 1; }
      const ex = ord.filter((c) => c !== 'negative' && c !== 'plank'); this.ask = t - this.start > 7 && avg.negative < .4 && avg[ex[0]] > .3 ? ex.slice(0, 2) : null;
    } else if (!this.locked) { // change our mind only on strong, lasting evidence
      if (ok && a !== this.name && avg[a] > .75 && avg[this.name] < .15) this.against++; else this.against = Math.max(0, this.against - 1);
      if (ok && a !== this.name && this.against >= (this.reps.reps.length < 3 ? 6 : 12)) { const r = Reps.scan(MOVES[a], this.rows); if (r.reps.length >= 2 && regular(r.reps, a)) { this.lock(a); this.coach = new Coach(); } }
    }
  }
}

// ---------------------------------------------------------------- one short spoken fix at a time
class Coach {
  constructor() { this.last = -99; this.said = {}; this.bad = {}; this.seen = 0; }
  see(s, out, t) {
    const cues = [], R = s.reps && s.reps.reps, mv = MOVES[s.name];
    if (out.done) { const r = out.done, rows = r.rows, good = R.filter((q) => q.n < r.n).map((q) => q.amp).sort((a, b) => a - b), best = good.length ? good[Math.floor(good.length * .7)] : 0; this.seen++;
      const get = (fn) => rows.map(fn), rng = (a) => Math.max(...a) - Math.min(...a), leanR = rng(get((q) => q.lean)), down = r.t1 - r.tTop;
      const add = (id, bad, say, show) => { this.bad[id] = bad ? (this.bad[id] || 0) + 1 : 0; if (bad) cues.push({ id, say, show, n: this.bad[id] }); };
      if (best && R.length > 2) add('range', r.amp < best * .72, RANGE[s.name] || 'Go through the full movement', 'Shorter than your earlier reps');
      if (['lat pulldown', 'tricep pushdown', 'bicep curl', 'lateral raise', 'front raise', 'leg extension', 'chest fly machine', 't bar row', 'bent over row', 'overhead tricep extension'].includes(s.name)) add('fast', down < .55 && r.up > 0, 'Slow the return', `Return took ${down.toFixed(1)} seconds`);
      if (s.name === 'bicep curl') { add('swing', leanR > 14, 'Stand still, no swinging', `Back moved ${Math.round(leanR)}°`); add('elbow', rng(get((q) => Math.min(...q.sh))) > 38, 'Keep your elbows by your sides', 'Elbows drifted forward'); }
      if (s.name === 'lateral raise' || s.name === 'front raise') add('swing', leanR > 14, 'Stand still, no swinging', `Back moved ${Math.round(leanR)}°`);
      if (s.name === 'tricep pushdown') add('elbow', rng(get((q) => Math.min(...q.sh))) > 30, 'Pin your elbows to your sides', 'Elbows moved');
      if (s.name === 'bent over row' || s.name === 't bar row') add('swing', leanR > 22, 'Keep your back still', `Back moved ${Math.round(leanR)}°`);
      if (s.name === 'overhead tricep extension') add('elbow', rng(get((q) => Math.max(...q.sh))) > 40, 'Keep your upper arms still', 'Elbows moved forward');
      if (s.name === 'lat pulldown') add('swing', leanR > 20, 'Sit tall, stop leaning back', `Back moved ${Math.round(leanR)}°`);
      if (s.name === 'squat') { const d = Math.min(...get((q) => Math.min(...q.kn))); add('depth', d > 105, 'Go a little lower', `Knee reached ${Math.round(d)}°`); add('lean', Math.max(...get((q) => q.lean)) > 58, 'Chest up', 'Leaning far forward'); }
      if (s.name === 'push-up') { const d = Math.min(...get((q) => Math.min(...q.el))), h = get((q) => Math.max(...q.hp)).sort((a, b) => a - b)[rows.length >> 1]; add('depth', d > 110, 'Lower your chest', `Elbow reached ${Math.round(d)}°`); add('hips', h < 148, 'Straight line, lift your hips', 'Hips out of line'); }
      if (s.name === 'shoulder press') add('lock', Math.max(...get((q) => Math.max(...q.el))) < 140, 'Press all the way up', 'Arms not straight at the top'); }
    if (t - this.last < 5) return null;
    const c = cues.filter((q) => (q.n >= 2 || q.id === 'range') && t - (this.said[q.id] || -99) > 14).sort((a, b) => b.n - a.n)[0]; if (!c) return null;
    this.last = t; this.said[c.id] = t; return c; }
}
const RANGE = { 'bent over row': 'Pull to your waist', 'overhead tricep extension': 'Straighten your arms', 'side bend': 'Bend a little further',  'lat pulldown': 'Pull a little lower', 'pull up': 'Pull a little higher', squat: 'Go a little lower', 'push-up': 'Lower your chest', 'bench press': 'Bring the bar lower', 'bicep curl': 'Curl all the way up', 'shoulder press': 'Press all the way up', 'tricep pushdown': 'Straighten your arms', 'leg extension': 'Straighten your legs' };
// what the machine or bar around the member looks like: a second opinion that tells twins such as pulldown and shoulder press apart
Classifier.prototype.look = function (e) { const g = this.m.img; let n = 0; for (const v of e) n += v * v; n = Math.sqrt(n) || 1; const o = g.b.slice(); for (let i = 0; i < e.length; i++) { const v = e[i] / n, W = g.W[i]; if (v) for (let j = 0; j < o.length; j++) o[j] += v * W[j]; } const mx = Math.max(...o), x = o.map((v) => Math.exp(v - mx)), s = x.reduce((a, b) => a + b, 0); const L = x.map((v) => Math.log(v / s + 1e-3)); if (!g.classes) return L; const top = Math.max(...L) - .7; return this.m.classes.map((c) => { const k = g.classes.indexOf(c); return k < 0 ? top : L[k]; }); };
Classifier.prototype.mix = function (P, looks, w) { if (!looks.length) return P; const C = this.m.classes, n = C.indexOf('negative'), o = P.map((v, c) => c === n ? -99 : Math.log(v + 1e-3) + w * looks.reduce((a, l) => a + l[c], 0) / looks.length), mx = Math.max(...o), x = o.map((v) => Math.exp(v - mx)), s = x.reduce((a, b) => a + b, 0) - x[n]; return x.map((v, c) => c === n ? P[n] : v / s * (1 - P[n])); };
// the square of picture around the member that the second opinion looks at, as x0, y0, x1, y1 in 0..1
const around = (p, a) => { let q = p.filter((v) => v[3] > .3); if (q.length < 6) q = p; const X = q.map((v) => v[0] * a), Y = q.map((v) => v[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), s = Math.max(x1 - x0, y1 - y0) * .75, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 - (y1 - y0) * .08; return [Math.max(0, cx - s) / a, Math.max(0, cy - s), Math.min(a, cx + s) / a, Math.min(1, cy + s)]; };
const api = { around, GROUP, NEED, seenPart, travel, Tracker, Smooth, measure, describe, moving, Classifier, Reps, Session, Coach, MOVES, NAMES, angle, hdist };
if (typeof module !== 'undefined') module.exports = api; else root.Engine = api;
})(typeof self !== 'undefined' ? self : this);
