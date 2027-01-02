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
const LEAD = ['elbowMin', 'wristTop', 'armTop', 'kneeMin', 'hipMin', 'thighTop', 'ankleTop', 'legOut', 'thighDiff', 'ankleDiff', 'wristDiff'], KEYS = [...NAMES, ...LEAD], lead = (a, o, f) => o[0] < .5 * o[1] ? a[1] : o[1] < .5 * o[0] ? a[0] : f(a[0], a[1]);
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
  x.push((pH[1] - pS[1]) / sz, Math.abs(pH[0] - pS[0]) / sz, py(WR, va), py(EL, vu), avg(side((s) => (P(HI[s])[1] - P(KN[s])[1]) / sz), vt), avg(side((s) => Math.abs(P(HI[s])[0] - P(KN[s])[0]) / sz), vt), py(KN, vt), px(WR, va), lead(el, va, Math.min), lead(side((s) => S[1] - w[WR[s]][1]), va, Math.max) / tl, lead(sh, vu, Math.max),
    lead(kn, vl, Math.min), lead(hp, vt, Math.min), lead(side((s) => -unit(sub(w[HI[s]], w[KN[s]]))[1]), vt, Math.min), lead(side((s) => H[1] - w[AN[s]][1]), vl, Math.max) / tl, lead(side((s) => Math.abs(dot(unit(sub(w[KN[s]], w[HI[s]])), sx))), vt, Math.max),
    unit(sub(w[KN[1]], w[HI[1]]))[1] - unit(sub(w[KN[0]], w[HI[0]]))[1], dot(sub(w[AN[0]], w[AN[1]]), up) / tl, dot(sub(w[WR[0]], w[WR[1]]), up) / tl);
  const flat = (a, b, c) => { const A = P(a), B = P(b), D = P(c), ux = A[0] - B[0], uy = A[1] - B[1], wx = D[0] - B[0], wy = D[1] - B[1]; return Math.acos(clamp((ux * wx + uy * wy) / (Math.hypot(ux, uy) * Math.hypot(wx, wy) + 1e-6), -1, 1)) * 180 / Math.PI; };
  const arm = side((s) => { const up3 = -(w[WR[s]][1] - S[1]) / tl, e2 = flat(SH[s], EL[s], WR[s]); return { elbow: el[s], elbowMin: el[s], shoulder: sh[s], armTop: sh[s], wristH: up3, wristTop: up3, wrY: -v[WR[s]][1] / m, wristChest: x[15], wristSide: x[27], flat: e2, wy: (P(SH[s])[1] - P(WR[s])[1]) / sz, wx: (P(WR[s])[0] - P(SH[s])[0]) / sz, see: Math.min(v[SH[s]][3], v[EL[s]][3], v[WR[s]][3]) }; });
  return { x, arm, P: [WR, EL, SH, HI, KN, AN].flatMap((g) => g.map((i) => v[i][3] > INPIC && v[i][0] > 0 && v[i][0] < 1 && v[i][1] > 0 && v[i][1] < 1 ? [v[i][0] * aspect, v[i][1]] : null)), sz, vis: { elbows: Math.max(...vu), arms: Math.max(...va), legs: Math.max(...vl), body: Math.max(...vt) }, both: { arms: Math.min(...va), legs: Math.min(...vl), body: Math.min(...vt) }, legs, el, kn, hp, sh, lean: Math.acos(clamp(-up[1], -1, 1)) * 180 / Math.PI };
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
const span = (a) => { if (a.length < 4) return 0; const c = a.slice().sort((p, q) => p - q); return c[Math.floor(c.length * .95)] - c[Math.floor(c.length * .05)]; };
// how far each elbow really bends in the picture, and which arm does the work when only one does
const armRange = (rows) => [0, 1].map((s) => { const a = rows.filter((r) => r.arm[s].see > .5); return a.length < rows.length * .6 ? 0 : span(a.map((r) => r.arm[s].flat)) * .8; });
const working = (rows) => { const R = [0, 1].map((s) => { const a = rows.filter((r) => r.arm[s].see > .3); return a.length < rows.length * .5 ? 0 : Math.hypot(span(a.map((r) => r.arm[s].wx)), span(a.map((r) => r.arm[s].wy))) + span(a.map((r) => r.arm[s].flat)) / 150; }); return Math.max(...R) < .4 ? null : R[0] > 2 * R[1] ? 0 : R[1] > 2 * R[0] ? 1 : null; };
// only one arm moves and the other is in view and resting: some exercises are hardly ever done that way
const oneArm = (rows) => { let one = 0, n = 0; for (let i = 0; i < rows.length;) { let k = i; while (k < rows.length && rows[k].t < rows[i].t + 3.2) k++; const r = rows.slice(i, k); i = k; if (r.length < 8) continue; const see = [0, 1].every((s) => r.filter((q) => q.arm[s].see > .5).length > r.length * .7); const w = see ? working(r) : null; if (w != null) one++; else if (!see || span(r.map((q) => q.arm[0].flat)) + span(r.map((q) => q.arm[1].flat)) > 60) n++; } return one > n * 1.5; };
// do both feet stay on the floor? In most stretches of three seconds the lower foot moves less than a twentieth of the standing height, shoulders to feet. Stepping aside once does not matter. null = the feet cannot be seen
const grounded = (rows, sec = 9) => { const near = rows.filter((q) => q.t > rows.at(-1).t - sec), r = near.filter((q) => q.foot != null), at = (v, p) => v.sort((a, b) => a - b)[Math.floor(v.length * p)]; if (r.length < 20 || r.length < .6 * near.length) return null; const tall = at(r.map((q) => q.tall), .95), up = [];
  for (let i = 0; i < r.length;) { let k = i; while (k < r.length && r[k].t < r[i].t + 3) k++; const f = r.slice(i, k).map((q) => q.foot); if (f.length > 14) up.push((at(f, .97) - at(f, .03)) / tall); i = k; } return up.length ? at(up, .5) < .05 : null; };
const JUMPS = { 'jump squat': 'squat', 'tuck jump': null, 'jump rope': null, 'box jump': null, 'skater jump': null, burpee: null };
const land = (p, C) => { for (const j in JUMPS) { const i = C.indexOf(j), k = JUMPS[j] ? C.indexOf(JUMPS[j]) : -1; if (i < 0) continue; if (k >= 0) p[k] += p[i] * .9; p[i] *= .1; } const s = p.reduce((a, b) => a + b, 0); return p.map((v) => v / s); };
const BOTH = { 'tricep pushdown': .04, 'bench press': .25, 'lat pulldown': .5, 'pull up': .1, 'push-up': .2, squat: .5, deadlift: .5, 'romanian deadlift': .3, 'hip thrust': .3, 'sit-up': .2, 'tricep dips': .2, 't bar row': .3, 'jumping jack': .2, 'shoulder press': .4, 'overhead tricep extension': .5 }; // from how often it was seen in 1,700 labelled clips, against a curl. One-arm pushdowns are lowered further: with the other hand free they are rare in a gym
const moving = (rows) => { const r = (k) => { const c = rows.map((x) => x.x[k]).sort((a, b) => a - b); return c[Math.floor(c.length * .95)] - c[Math.floor(c.length * .05)]; }; return Math.max(r(0), r(1), r(2), r(3), r(36), r(29) * 110, ...armRange(rows)); } // the last one: the whole body leaning to a side;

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

// ---------------------------------------------------------------- the movement model: 3.2 seconds of body points, 32 moments
const SJ = [0, 11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28], SL = 32, SDT = .1, med = (a) => { const s = a.slice().sort((x, y) => x - y), n = s.length; return n % 2 ? s[n >> 1] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const BONES = [[1, 3], [3, 5], [2, 4], [4, 6], [1, 7], [2, 8], [7, 9], [9, 11], [8, 10], [10, 12]], BENDS = [[1, 3, 5], [2, 4, 6], [3, 1, 7], [4, 2, 8], [1, 7, 9], [2, 8, 10], [7, 9, 11], [8, 10, 12]];
const joints = (p, aspect) => { const o = new Float32Array(78); SJ.forEach((j, i) => { const l = p.lm[j], w = p.wl[j]; o.set([l[0] * aspect, l[1], l[3], w[0], w[1], w[2]], i * 6); }); return o; };
// rows: [{ t, j }] in time order. Returns 32 x n numbers for the moments that end at time e
function sequence(rows, e) {
  const R = []; let k = 0; for (let i = 0; i < SL; i++) { const t = e - SDT * (SL - 1 - i); while (k < rows.length - 2 && rows[k + 1].t < t) k++; const a = rows[k], b = rows[Math.min(rows.length - 1, k + 1)], f = b.t > a.t ? clamp((t - a.t) / (b.t - a.t), 0, 1) : 0; const q = new Float32Array(78); for (let z = 0; z < 78; z++) q[z] = a.j[z] + (b.j[z] - a.j[z]) * f; R.push(q); }
  const P = (q, j, c) => q[j * 6 + c], W = (q, j, c) => q[j * 6 + 3 + c], mid2 = (q, i, j, c) => (P(q, i, c) + P(q, j, c)) / 2, midW = (q, i, j, c) => (W(q, i, c) + W(q, j, c)) / 2;
  const tl = med(R.map((q) => Math.hypot(mid2(q, 1, 2, 0) - mid2(q, 7, 8, 0), mid2(q, 1, 2, 1) - mid2(q, 7, 8, 1)))), sw = med(R.map((q) => Math.hypot(P(q, 1, 0) - P(q, 2, 0), P(q, 1, 1) - P(q, 2, 1)))), s = Math.max(tl, .9 * sw, .03);
  const c = [0, 1].map((z) => med(R.map((q) => (mid2(q, 1, 2, z) + mid2(q, 7, 8, z)) / 2))), tw = med(R.map((q) => Math.hypot(...[0, 1, 2].map((z) => midW(q, 1, 2, z) - midW(q, 7, 8, z))))) + 1e-3;
  const N = R.map((q) => { const p = [], w = []; for (let j = 0; j < 13; j++) { p.push([(P(q, j, 0) - c[0]) / s, (P(q, j, 1) - c[1]) / s]); w.push([0, 1, 2].map((z) => (W(q, j, z) - (midW(q, 1, 2, z) + midW(q, 7, 8, z)) / 2) / tw)); } return { p, w, v: q }; });
  const cosine = (a, b, d) => { let x = 0, m = 0, n = 0; for (let z = 0; z < d; z++) { x += a[z] * b[z]; m += a[z] * a[z]; n += b[z] * b[z]; } return x / (Math.sqrt(m) * Math.sqrt(n) + 1e-4); }, less = (a, b) => a.map((v, z) => v - b[z]);
  return N.map((q, i) => { const o = N[Math.max(0, i - 1)], x = []; for (const a of q.p) x.push(clamp(a[0], -5, 5), clamp(a[1], -5, 5)); q.p.forEach((a, j) => x.push(clamp((a[0] - o.p[j][0]) * 4, -2, 2), clamp((a[1] - o.p[j][1]) * 4, -2, 2))); for (const a of q.w) x.push(...a.map((v) => clamp(v, -4, 4))); q.w.forEach((a, j) => x.push(...a.map((v, z) => clamp((v - o.w[j][z]) * 3, -2, 2))));
    for (const [a, b] of BONES) { const d = less(q.p[b], q.p[a]), n = Math.hypot(d[0], d[1]) + .1; x.push(d[0] / n, d[1] / n); }
    for (const [a, b, z] of BENDS) x.push(cosine(less(q.w[a], q.w[b]), less(q.w[z], q.w[b]), 3), cosine(less(q.p[a], q.p[b]), less(q.p[z], q.p[b]), 2));
    for (let j = 0; j < 13; j++) x.push(P(q.v, j, 2) > .35 ? 1 : 0); return x; }).map(turnfree()); }
// The same movement measured from the body itself: left to right, up the spine, out of the chest, and where down is.
// These numbers stay the same from whichever side the camera looks.
function turnfree() {
  let M = null, last = null; return (x, i, all) => {
    const w = (r, j) => [r[52 + j * 3], r[53 + j * 3], r[54 + j * 3]];
    if (!M) { const lr = [0, 0, 0], sp = [0, 0, 0]; for (const r of all) for (let z = 0; z < 3; z++) { const a = w(r, 1)[z], b = w(r, 2)[z], c = w(r, 7)[z], d = w(r, 8)[z]; lr[z] += (a - b + c - d) / all.length; sp[z] += (a + b - c - d) / all.length; }
      const n1 = Math.hypot(...lr) + 1e-4, e1 = lr.map((v) => v / n1), k = dot(sp, e1), s2 = sp.map((v, z) => v - k * e1[z]), n2 = Math.hypot(...s2) + 1e-4, e2 = s2.map((v) => v / n2); M = [e1, e2, cross(e1, e2)]; }
    const b = []; for (let j = 0; j < 13; j++) { const v = w(x, j); for (const e of M) b.push(dot(v, e)); }
    const d = b.map((v, z) => last ? clamp((v - last[z]) * 3, -2, 2) : 0); last = b; return [...x, ...b.map((v) => clamp(v, -4, 4)), ...d, M[0][1], M[1][1], M[2][1]]; }; }
class Mover {
  constructor(m) { this.classes = m.classes; this.nets = m.nets.map((n) => Object.fromEntries(Object.entries(n).map(([k, { s, d, b }]) => { const t = atob(b), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); const q = new Int16Array(u.buffer), f = new Float32Array(q.length); for (let i = 0; i < q.length; i++) f[i] = q[i] * s; return [k, { d, f: k.startsWith('b.') && d.length === 3 ? Mover.turn(f, d[0]) : f }]; }))); }
  static turn(f, h) { const o = new Float32Array(f.length); for (let i = 0, n = 0; i < h; i++) for (let j = 0; j < h; j++) for (let k = 0; k < 5; k++) o[(k * h + i) * h + j] = f[n++]; return o; } // one moment after the other, so the sums run straight through memory
  static dense(x, W, b) { const [o, n] = W.d, y = new Float32Array(o); for (let i = 0; i < o; i++) { let a = b.f[i], r = i * n; for (let j = 0; j < n; j++) a += W.f[r + j] * x[j]; y[i] = a; } return y; }
  // log of how likely each exercise is, for one window
  run(X) { const C = this.classes.length, out = new Array(C).fill(0);
    for (const w of this.nets) { let x = X.map((r) => Mover.dense(r, w['a.weight'], w['a.bias']).map((v) => v > 0 ? v : 0)); const h = x[0].length;
      for (let l = 0; w[`b.${l}.weight`]; l++) { const F = w[`b.${l}.weight`].f, B = w[`b.${l}.bias`].f, g = w[`n.${l}.weight`].f, c = w[`n.${l}.bias`].f, T = x.length, y = []; for (let t = 0; t < T; t++) { const o = new Float32Array(h); for (let i = 0; i < h; i++) { let a = B[i]; for (let k = 0; k < 5; k++) { const q = x[t + k - 2]; if (!q) continue; const r = (k * h + i) * h; let b0 = 0, b1 = 0, b2 = 0, b3 = 0; for (let j = 0; j < h; j += 4) { b0 += F[r + j] * q[j]; b1 += F[r + j + 1] * q[j + 1]; b2 += F[r + j + 2] * q[j + 2]; b3 += F[r + j + 3] * q[j + 3]; } a += b0 + b1 + b2 + b3; } a = a * g[i] + c[i]; o[i] = x[t][i] + (a > 0 ? a : 0); } y.push(o); } x = l < 2 ? y.filter((_, t) => t % 2 === 0).map((o, t) => o.map((v, i) => (v + y[t * 2 + 1][i]) / 2)) : y; }
      const z = new Float32Array(h * 2); for (let i = 0; i < h; i++) { let m = 0, p = -1e9; for (const o of x) { m += o[i]; if (o[i] > p) p = o[i]; } z[i] = m / x.length; z[h + i] = p; }
      const o = Mover.dense(Mover.dense(z, w['f.weight'], w['f.bias']).map((v) => v > 0 ? v : 0), w['o.weight'], w['o.bias']), mx = Math.max(...o), s = o.reduce((a, v) => a + Math.exp(v - mx), 0); for (let i = 0; i < C; i++) out[i] += Math.exp(o[i] - mx) / s / this.nets.length; }
    return out; }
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
// 95 more, their signals picked by playing simulated sets from every side and keeping what counted them right
Object.assign(MOVES, {
  'front squat': { sig: [['shY', -0.6], ['knee', -72.6]] },
  'goblet squat': { sig: [['shY', -0.63], ['wrY', -0.69]] },
  'sumo squat': { sig: [['shY', -0.43], ['kneeMin', -65.8]] },
  'jump squat': { sig: [['shY', 0.86], ['wrY', 0.93]] },
  'overhead squat': { sig: [['shY', -0.56], ['wrY', -0.56]] },
  'pistol squat': { sig: [['shY', -0.62], ['hip', -79.1]] },
  'wall sit': { hold: true },
  'lunge': { sig: [['shY', -0.29], ['knee', -53.2]] },
  'side lunge': { sig: [['shY', -0.4], ['hipY', -0.35], ['hipMin', -55.8]] },
  'curtsy lunge': { sig: [['shY', -0.33], ['hipY', -0.3]] },
  'split squat': { sig: [['shY', -0.39], ['hipY', -0.35]] },
  'step-up': { sig: [['hipY', 0.45], ['shY', 0.49]] },
  'box jump': { sig: [['wrY', 0.91], ['armTop', 55.4]] },
  'leg press': { sig: [['ankleDiff', 0.27], ['knee', 21.6]] },
  'lying leg curl': { sig: [['knee', -87.4], ['shankUp', 0.79], ['ankleTop', 0.7]] },
  'standing leg curl': { sig: [['ankleGap', 0.64], ['ankleTop', 0.59]] },
  'calf raise': { sig: [['shY', 0.09], ['wrY', 0.1]] },
  'seated calf raise': { sig: [['kneeMin', -13.6], ['forearmUp', 0.17], ['thighUp', 0.17]] },
  'good morning': { sig: [['hipMin', -69.5], ['shY', -0.46], ['wrY', -0.4]] },
  'single leg deadlift': { sig: [['hipMin', -74.5], ['armTop', 54.4], ['torsoUp', -0.74]] },
  'sumo deadlift': { sig: [['shY', 0.58], ['hipY', 0.45], ['hip', 59.0]] },
  'kettlebell swing': { sig: [['hipMin', 70.0], ['hip', 67.1]] },
  'glute bridge': { sig: [['torsoUp', -0.38], ['hipY', 0.23], ['thighUp', -0.39]] },
  'single leg glute bridge': { sig: [['torsoUp', -0.4], ['ankleTop', 0.37]] },
  'donkey kick': { sig: [['ankleTop', 2.06], ['thighDiff', 1.35], ['ankleGap', 1.69]] },
  'fire hydrant': { sig: [['legOut', 0.5], ['kneeGap', 0.6]] },
  'standing kickback': { sig: [['chestUp', -0.13], ['shankUp', 0.12]] },
  'standing side leg raise': { sig: [['ankleGap', 0.8], ['legOut', 0.45]] },
  'lying side leg raise': { sig: [['ankleTop', 1.08], ['ankleGap', 1.19]] },
  'clamshell': { sig: [['thighUp', 0.63], ['thighDiff', 0.59], ['thighTop', -0.77]] },
  'hip abduction machine': { sig: [['kneeGap', 0.8], ['ankleGap', 1.1]] },
  'chin up': { sig: [['upperArmUp', -1.29], ['hipY', 0.37]] },
  'inverted row': { sig: [['shY', 0.3], ['upperArmUp', -0.89], ['wristH', -0.54]] },
  'seated cable row': { sig: [['armTop', -38.1], ['chestUp', 0.32]] },
  'one-arm row': { sig: [['wrY', 0.22], ['upperArmUp', 0.43]] },
  'straight-arm pulldown': { sig: [['armTop', -102.0], ['forearmUp', -1.69]] },
  'face pull': { sig: [['elbow', -32.0], ['wristTop', 0.31]] },
  'upright row': { sig: [['shoulder', 62.0], ['wristH', 0.96]] },
  'shrug': { sig: [['shY', 0.05], ['wristH', 0.08]] },
  'back extension': { sig: [['shY', 0.5], ['torsoUp', 1.02], ['upperArmUp', -0.89]] },
  'superman': { sig: [['forearmUp', 0.43], ['anY', 0.25], ['wristTop', 0.33]] },
  'dumbbell pullover': { sig: [['wristTop', -0.7], ['forearmUp', -1.0], ['shoulder', 87.1]] },
  'reverse fly': { sig: [['wrY', 0.41], ['wristH', 0.83], ['forearmUp', 0.62]] },
  'incline bench press': { sig: [['wristTop', -0.67], ['shoulder', -56.6]] },
  'decline bench press': { sig: [['upperArmUp', -0.56], ['wrY', -0.29], ['wristTop', -0.46]] },
  'dumbbell fly': { sig: [['wrY', -0.5], ['upperArmUp', -0.97], ['forearmUp', -0.58]] },
  'cable crossover': { sig: [['wristGap', -1.4], ['armTop', -42.0]] },
  'chest press machine': { sig: [['elbow', 55.0], ['wristChest', 0.55]] },
  'pike push-up': { sig: [['wristTop', 0.17], ['chestUp', 0.17]] },
  'knee push-up': { sig: [['shY', -0.31], ['elbow', -36.4], ['upperArmUp', 0.59]] },
  'incline push-up': { sig: [['shY', -0.33], ['hipY', -0.32], ['wristH', 0.28]] },
  'arnold press': { sig: [['upperArmUp', 1.62], ['shoulder', 107.0], ['wrY', 0.52]] },
  'arm circles': { sig: [['wrY', 0.29], ['forearmUp', 0.57]] },
  'preacher curl': { sig: [['elbow', -75.0], ['wristTop', 0.85]] },
  'concentration curl': { sig: [['forearmUp', 0.66], ['wristDiff', 0.47], ['wrY', 0.15]] },
  'tricep kickback': { sig: [['elbow', 50.0], ['wristH', 0.5]] },
  'skull crusher': { sig: [['wristTop', -0.66], ['wristH', -0.65], ['forearmUp', -0.96]] },
  'bench dip': { sig: [['shY', -0.3], ['hipY', -0.3], ['wristTop', 0.4]] },
  'close push-up': { sig: [['shY', -0.34], ['wristH', 0.37], ['ankleTop', 0.29]] },
  'crunch': { sig: [['shY', 0.21], ['torsoUp', 0.42]] },
  'bicycle crunch': { sig: [['thighDiff', 1.31], ['ankleDiff', 2.08]] },
  'reverse crunch': { sig: [['hipMin', -39.3], ['shankUp', 0.72], ['ankleTop', 0.61]] },
  'flutter kicks': { sig: [['thighDiff', 0.44], ['ankleDiff', 0.22]] },
  'v-up': { sig: [['hip', -95.4], ['hipMin', -91.5], ['ankleTop', 1.29]] },
  'toe touches': { sig: [['torsoUp', 0.51], ['shY', 0.27]] },
  'side plank': { hold: true },
  'mountain climber': { sig: [['ankleDiff', 0.59], ['wristDiff', 0.08]] },
  'dead bug': { sig: [['wristH', -0.58], ['thighUp', -0.31], ['hip', 37.3]] },
  'bird dog': { sig: [['ankleTop', 0.65], ['thighUp', 0.3], ['hip', 21.2]] },
  'hanging leg raise': { sig: [['anY', 0.92], ['thighTop', -1.3]] },
  'hanging knee raise': { sig: [['hipMin', -86.7], ['hip', -84.4], ['thighTop', -1.33]] },
  'ab wheel rollout': { sig: [['elbowMin', -36.5], ['shoulder', 37.0], ['torsoUp', -0.37]] },
  'cable crunch': { sig: [['wrY', -1.08], ['shY', -0.73]] },
  'wood chop': { sig: [['wrY', -0.82], ['shY', -0.22]] },
  'heel taps': { sig: [['ankleDiff', 0.27], ['thighDiff', 0.15], ['shoulderDiff', 22.3]] },
  'plank shoulder taps': { sig: [['elbowMin', -50.0], ['wristTop', 0.4]] },
  'plank jack': { sig: [['thighDiff', 0.34], ['legOut', 0.27]] },
  'knee tuck': { sig: [['shankUp', -0.6], ['wristChest', 0.33]] },
  'standing knee crunch': { sig: [['kneeGap', 0.65], ['ankleGap', 0.87], ['elbowDiff', 53.9]] },
  'burpee': { sig: [['shY', -.75]] },
  'high knees': { sig: [['wristDiff', 0.72], ['shoulderDiff', 30.1]] },
  'butt kicks': { sig: [['ankleDiff', 1.64], ['shoulderDiff', 20.0]] },
  'jump rope': { sig: [['shY', 0.09], ['hipY', 0.09]] },
  'battle ropes': { sig: [['wristDiff', 0.7], ['shoulderDiff', 35.0]] },
  'thruster': { sig: [['wrY', 0.98], ['upperArmUp', 1.22]] },
  'power clean': { sig: [['wrY', 1.0], ['forearmUp', 1.31]] },
  'snatch': { sig: [['wrY', 1.47], ['forearmUp', 1.83]] },
  'ball slam': { sig: [['wrY', -1.52], ['shY', -0.92]] },
  'skater jump': { sig: [['elbowDiff', 49.2], ['thighDiff', 0.3]] },
  'punches': { sig: [['elbowDiff', 45.0], ['shoulderDiff', 32.0]] },
  'running': { sig: [['thighDiff', 0.5], ['elbowDiff', 30.4]] },
  'rowing machine': { sig: [['hip', 32.1], ['knee', 52.8], ['armTop', -27.4]] },
  'exercise bike': { sig: [['kneeDiff', 55.0], ['thighDiff', 0.45], ['ankleDiff', 0.5]] },
  'inchworm': { sig: [['shY', 1.13], ['wrY', 1.12]] },
  'tuck jump': { sig: [['forearmUp', 1.24], ['hipY', 0.48]] } });
// end of the 95
const HOLDS = new Set(Object.keys(MOVES).filter((n) => MOVES[n].hold)), IDLE = new Set([...HOLDS, 'negative']); // held still, so never counted
// Close relatives: a goblet squat and a front squat are told apart by small things. They share their evidence, so the app
// can start counting early, and the likeliest one of them gets the name.
const FAM = [['squat', 'front squat', 'goblet squat', 'sumo squat', 'overhead squat'], ['deadlift', 'romanian deadlift', 'sumo deadlift', 'good morning'], ['push-up', 'close push-up', 'knee push-up', 'incline push-up'], ['bench press', 'incline bench press', 'decline bench press', 'chest press machine'], ['pull up', 'chin up'], ['bicep curl', 'preacher curl', 'concentration curl'], ['crunch', 'sit-up', 'toe touches'], ['lunge', 'split squat', 'curtsy lunge'], ['leg raises', 'reverse crunch', 'flutter kicks'], ['hanging leg raise', 'hanging knee raise'], ['glute bridge', 'single leg glute bridge', 'hip thrust'], ['shoulder press', 'arnold press'], ['bent over row', 't bar row', 'one-arm row'], ['tricep dips', 'bench dip'], ['high knees', 'running', 'butt kicks'], ['jump squat', 'tuck jump', 'box jump'], ['lateral raise', 'front raise'], ['power clean', 'snatch', 'thruster']];
const KIN = {}; FAM.forEach((g) => g.forEach((n) => { KIN[n] = g; })); const kin = (n) => KIN[n] || [n], mass = (p, n) => kin(n).reduce((a, c) => a + (p[c] || 0), 0);
const TRY = { we: [.4, .65, .85, 1], wp: 0.38, wp1: 0.5, wl: 0.1, wn: 0.8, wn1: 0.55, fast: 0.4, fastN: 3, firm: .6, firmN: 4, fneg: 0.35, pics: 8, lk: .45, alone: 10, e0: .3, e1: .7, eo: .1, n3: .5, look: 1, max: 99, sure: 0.35, lead: 0.12, neg: 0.5, min: 2, env: 9, ls: .8, long: 10, tiny: .55, lm: .45, lt: 2 };
// the part of the body that has to be in the picture before the app may name or count an exercise
const NEED = { 'overhead tricep extension': 'elbows',  'side bend': 'body',  squat: 'body', deadlift: 'body', 'romanian deadlift': 'body', 'leg extension': 'legs', 'leg raises': 'body', 'hip thrust': 'body', 'sit-up': 'body', plank: 'body', 'russian twist': 'arms', /*need7*/ 'front squat': 'legs', 'goblet squat': 'body', 'sumo squat': 'legs', 'jump squat': 'body', 'overhead squat': 'body', 'pistol squat': 'body', 'wall sit': 'body', 'lunge': 'legs', 'side lunge': 'body', 'curtsy lunge': 'body', 'split squat': 'body', 'step-up': 'body', 'box jump': 'arms', 'leg press': 'legs', 'lying leg curl': 'legs', 'standing leg curl': 'legs', 'calf raise': 'body', 'seated calf raise': 'legs', 'good morning': 'body', 'single leg deadlift': 'body', 'sumo deadlift': 'body', 'kettlebell swing': 'body', 'glute bridge': 'body', 'single leg glute bridge': 'legs', 'donkey kick': 'legs', 'fire hydrant': 'body', 'standing kickback': 'legs', 'standing side leg raise': 'legs', 'lying side leg raise': 'legs', 'clamshell': 'body', 'hip abduction machine': 'legs', 'chin up': 'body', 'inverted row': 'body', 'seated cable row': 'body', 'one-arm row': 'arms', 'straight-arm pulldown': 'arms', 'face pull': 'arms', 'upright row': 'arms', 'shrug': 'body', 'back extension': 'body', 'superman': 'legs', 'dumbbell pullover': 'arms', 'reverse fly': 'arms', 'incline bench press': 'arms', 'decline bench press': 'arms', 'dumbbell fly': 'arms', 'cable crossover': 'arms', 'chest press machine': 'arms', 'pike push-up': 'body', 'knee push-up': 'body', 'incline push-up': 'body', 'arnold press': 'arms', 'arm circles': 'arms', 'preacher curl': 'arms', 'concentration curl': 'arms', 'tricep kickback': 'arms', 'skull crusher': 'arms', 'bench dip': 'body', 'close push-up': 'legs', 'crunch': 'body', 'bicycle crunch': 'legs', 'reverse crunch': 'legs', 'flutter kicks': 'legs', 'v-up': 'legs', 'toe touches': 'body', 'side plank': 'body', 'mountain climber': 'legs', 'dead bug': 'body', 'bird dog': 'legs', 'hanging leg raise': 'legs', 'hanging knee raise': 'body', 'ab wheel rollout': 'body', 'cable crunch': 'body', 'wood chop': 'body', 'heel taps': 'legs', 'plank shoulder taps': 'arms', 'plank jack': 'body', 'knee tuck': 'legs', 'standing knee crunch': 'legs', 'burpee': 'arms', 'high knees': 'arms', 'butt kicks': 'legs', 'jump rope': 'body', 'battle ropes': 'arms', 'thruster': 'arms', 'power clean': 'arms', 'snatch': 'arms', 'ball slam': 'body', 'skater jump': 'body', 'punches': 'arms', 'running': 'body', 'rowing machine': 'legs', 'exercise bike': 'legs', 'inchworm': 'body', 'tuck jump': 'body' /*need7*/ }, need = (n) => NEED[n] || 'arms';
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
// learned counting
// How far into the rep the body is, read from all measurements at once. Learned from the 3D body seen from every side; used where it counts better.
const FIT = {"dumbbell pullover":{"own":0,"w":[-0.0008,0.0008,-0.0001,0.0011,-0.0119,0.0824,-0.1438,-0.0642,0.0407,-0.0119,0.2659,0.0551,-0.0547,0.1045,0.0227,-0.3524,-0.0161,-0.1455,0.0283,0.0513,-0.2103,0.1112,-0.0002,-0.0005,0.0003,-0.15,-0.2639,0.037,-0.0682,0.2161,-0.1706,0.1072,-0.0822,-0.1231,0.0299,0.3815,0.0004,-0.1992,0.0003,-0.0002,-0.0001,0.0275,-0.0997,0.0483,-0.0402,0.0386,0.0437],"m":[114.468,109.265,139.605,80.107,0.278,0.4,0.336,-0.207,-0.822,0.287,0.149,0.6,0.767,0.877,0.714,0.674,0.591,0.379,-1.235,-1.36,-1.094,-1.737,3.74,4.364,-0.59,0.414,0.237,0.006,0.298,0.661,0.28,0.143,-0.161,0.529,-0.463,0.241,107.861,0.351,85.505,102.053,133.109,0.075,-0.724,0.388,-0.043,-0.046,0.005],"l":[85.2,77.569,93.196,105.163,0.997,1.761,1.43,0.926,0.74,1.246,0.761,0.982,0.833,1.601,1.14,0.731,1.709,0.902,0.961,0.948,1.105,0.956,95.701,66.94,75.15,0.747,0.399,0.669,1.021,1.052,1.253,0.845,0.566,0.651,1.334,0.487,95.312,1.291,106.526,82.903,107.591,1.11,1.55,0.783,1.238,1.308,0.627],"b":0.419},"shrug":{"own":0,"w":[0.0017,-0.0021,0.0016,-0.0001,-2.0683,0.0661,-0.8948,0.3103,1.0196,0.3011,-0.2873,-0.0085,-0.2785,0.0894,0.2063,-0.3772,-0.024,0.0999,0.0843,0.0261,-0.1488,0.1486,0.0015,-0.0036,-0.0018,-0.1096,-1.1209,0.3523,0.9087,1.3515,0.2223,1.4053,0.3175,1.3995,0.0999,0.006,-0.0019,-0.0331,0.0029,0.0044,0.0061,-0.1045,-0.3337,0.1345,-0.5575,0.1617,-0.2511],"m":[154.64,160.999,162.556,25.467,0.973,-0.952,-0.935,-0.962,-0.941,-1.027,-0.539,0.826,0.865,0.466,0.438,1.117,-0.013,0.561,-0.595,-1.063,-1.075,-1.74,-3.192,5.143,-1.014,0.158,0.082,-0.009,0.999,0.048,-1.028,-0.544,-0.734,0.055,-1.735,0.272,152.051,-1.01,27.978,157.422,158.684,0.951,-1.528,0.159,0.003,0.039,0.013],"l":[34.553,36.472,30.614,26.86,0.097,0.163,0.435,0.296,0.197,0.414,0.207,0.748,0.555,0.446,0.319,0.322,0.465,1.13,0.76,0.74,0.795,0.791,53.178,36.589,35.539,0.386,0.177,0.465,0.152,0.118,0.465,0.222,0.366,0.147,0.422,0.561,40.972,0.453,29.689,41.949,40.473,0.417,0.742,0.424,0.275,0.412,0.319],"b":0.417},"seated calf raise":{"own":0,"w":[-0.0024,-0.0059,-0.0051,-0.0004,-3.8306,0.5831,0.1198,0.0465,-1.1998,0.1886,-0.2561,0.142,0.1937,-0.4083,-0.2293,-0.6186,-0.1736,-0.1613,-0.1068,-0.1638,0.1093,0.1077,0.0004,0.0002,0.0035,0.282,-0.246,-0.0272,1.1728,0.7857,1.108,-0.0928,0.2177,0.0324,0.0723,0.5121,0.0018,0.1741,-0.0029,-0.0013,-0.0008,0.2538,0.0561,0.1286,0.3143,0.0153,0.1233],"m":[113.129,93.869,93.909,34.328,0.971,-0.881,-0.285,-0.079,-0.921,-0.683,-0.533,0.773,1.183,0.608,0.673,1.002,0.024,0.68,-0.708,-1.125,-0.988,-1.5,-1.118,1.191,2.226,0.573,0.164,0.021,0.983,0.067,-0.663,-0.542,-0.04,0.533,-1.028,0.491,109.239,-0.661,36.5,89.159,88.735,0.036,-0.833,0.307,-0.002,-0.091,0.008],"l":[44.24,51.358,48.598,38.896,0.073,0.2,0.681,0.786,0.353,0.385,0.165,0.835,0.758,0.606,0.438,0.313,0.631,0.992,0.576,0.576,0.6,0.705,54.252,30.097,51.985,0.468,0.313,0.319,0.188,0.133,0.35,0.205,0.574,0.827,0.577,0.439,53.973,0.466,42.496,44.921,41.404,0.708,1.007,0.618,0.65,0.67,0.397],"b":0.413},"calf raise":{"own":0,"w":[0.0024,-0.001,0.0024,0.0044,-2.3826,-1.1902,-0.1023,-0.3557,-0.4334,-0.2894,-0.6664,0.0037,-0.1045,0.0187,-0.329,-0.1482,-0.0555,-0.0845,0.2375,0.1923,0.2839,-0.1782,0.0013,0.0036,-0.0023,-0.1608,-0.4095,-0.1339,1.1242,0.1751,0.5954,0.8793,0.2184,2.9327,-0.0978,0.0792,0.0008,0.3704,0.0022,-0.0014,-0.0006,-0.3063,-0.0763,0.0661,-0.8031,-0.5762,0.0605],"m":[156.718,161.988,161.332,25.618,0.968,-0.96,-0.959,-0.971,-0.938,-1.069,-0.557,0.847,0.862,0.543,0.486,1.161,-0.031,0.657,-0.587,-1.04,-1.083,-1.713,-1.786,1.577,2.654,0.191,0.083,-0.02,0.982,0.047,-1.077,-0.564,-0.737,0.062,-1.72,0.317,153.952,-1.047,28.727,157.873,156.673,0.961,-1.534,0.207,-0.006,0.002,0.013],"l":[21.915,31.344,24.129,21.227,0.132,0.08,0.09,0.133,0.355,0.229,0.136,0.667,0.568,0.668,0.49,0.237,0.546,0.998,0.609,0.614,0.643,0.619,49.861,39.205,41.831,0.421,0.198,0.578,0.169,0.138,0.327,0.181,0.338,0.139,0.397,0.507,30.22,0.237,24.677,43.114,34.806,0.168,0.745,0.49,0.12,0.364,0.361],"b":0.415},"knee tuck":{"own":0,"w":[0.0016,-0.0012,-0.0005,0.0035,0.6855,-0.2147,0.0437,-0.2542,-0.0981,-0.1815,-0.0187,0.0351,0.0217,-0.0948,0.2039,0.0178,-0.0735,-0.1725,0.1919,0.0925,-0.0107,-0.0991,-0.0005,0.0008,-0.0005,-0.0412,-0.0254,0.0716,0.1431,0.2128,-0.1476,-0.3013,0.2768,-0.5309,0.135,-0.1629,0.0005,0.0882,0.001,0.0003,0.0004,-0.0337,-0.1033,-0.0999,-0.0578,0.1518,0.0931],"m":[138.239,106.098,80.161,55.691,0.787,-0.796,-0.726,0.522,-0.45,-0.848,-0.501,1.292,1.199,0.818,0.753,1.156,0.351,0.671,-1.339,-1.668,-1.682,-1.649,4.174,-2.768,-1.987,0.439,0.27,-0.025,0.829,0.31,-0.863,-0.5,0.398,0.353,-0.438,0.559,133.238,-0.818,63.453,98.749,75.118,-0.6,0.209,0.402,0.068,0.023,-0.021],"l":[63.1,113.146,83.81,44.527,0.508,0.372,1.094,0.858,1.177,0.874,0.345,1.416,1.166,1.635,1.007,0.795,1.098,0.793,0.969,0.995,1.024,1.16,75.418,94.857,71.751,0.665,0.466,0.652,0.55,0.813,0.958,0.398,0.665,0.611,0.727,0.844,66.905,0.992,47.68,119.863,86.793,0.861,1.266,0.694,0.989,0.856,0.902],"b":0.415},"heel taps":{"own":0,"w":[-0.0019,0.0001,0.0007,-0.0005,-0.0032,-0.2903,-0.1254,-0.086,-0.0978,0.0488,0.2451,-0.0695,0.0083,-0.155,-0.2308,0.1722,-0.0215,0.1005,0.075,0.1259,-0.0821,-0.0298,-0.001,-0.0006,-0.0021,0.0244,-0.0589,-0.182,0.1777,0.2215,-0.038,0.1358,-0.0785,0.1732,-0.0364,0.0883,-0.0011,0.0652,-0.0009,-0.0007,-0.0005,0.2422,0.1951,0.3842,-0.1766,-0.0425,0.0056],"m":[145.043,77.547,111.692,36.135,0.217,-0.343,-0.16,0.574,-0.728,-0.329,-0.242,1.072,1.055,0.675,0.733,1.115,0.684,0.417,-1.238,-1.319,-1.352,-1.385,4.983,1.145,6.176,0.281,0.14,-0.027,0.256,0.761,-0.343,-0.264,0.456,0.452,0.192,0.776,142.899,-0.314,39.647,72.157,107.359,-0.63,-0.085,0.296,-0.029,0.004,0.067],"l":[67.917,106.88,62.962,48.053,1.021,0.973,1.232,0.871,1.007,1.068,0.573,1.624,1.292,1.318,1.05,1.107,1.26,0.752,0.919,0.799,0.865,0.749,72.952,63.912,51.787,0.847,0.366,0.628,1.115,0.74,1.125,0.628,0.749,0.456,1.014,1.188,79.522,1.265,57.031,108.276,67.574,0.874,0.868,0.53,0.569,1.26,1.422],"b":0.418},"dead bug":{"own":0,"w":[-0.0006,0.0029,0.0027,-0.0008,-0.0189,-0.0992,0.0869,-0.2635,-0.0164,-0.0623,0.0772,0.0798,0.0593,0.0029,0.0715,-0.1504,0.0955,-0.1497,0.185,0.1902,-0.1092,-0.0601,0.0005,0.0001,-0.0004,-0.0978,-0.0243,0.1143,-0.0339,-0.1029,-0.0303,-0.0161,-0.0482,0.7121,0.037,-0.1108,0.0006,-0.0311,0.0017,-0.002,-0.0007,-0.2422,-0.0522,0.0849,0.0227,-0.0647,-0.0229],"m":[145.861,120.536,97.77,77.656,0.106,0.515,0.617,0.739,0.23,0.594,0.266,1.278,1.077,0.759,0.674,1.048,0.755,0.38,-1.776,-1.807,-1.505,-1.502,1.77,3.841,2.098,0.625,0.301,-0.036,0.093,0.693,0.616,0.277,0.568,0.243,0.467,0.352,137.947,0.94,85.869,109.462,89.38,-0.852,0.899,0.361,-0.04,0.048,0.059],"l":[57.094,70.416,92.924,63.327,0.999,1.377,1.249,0.847,1.049,1.367,0.757,1.955,1.186,1.399,0.889,0.92,0.981,0.787,0.946,0.928,1.166,1.092,87.006,85.366,92.057,1.142,0.572,0.774,1.004,0.89,1.407,0.793,0.814,0.486,1.118,0.666,74.193,1.235,68.667,81.535,93.439,0.673,1.293,0.688,1.129,1.364,1.516],"b":0.413},"leg press":{"own":1,"w":[0.001,0.0007,0.0006,0.0009,0.0573,0.0031,-0.045,-0.0728,0.2675,0.0564,0.0848,0.1683,0.1111,0.0142,-0.1313,-0.2441,-0.0633,-0.0348,-0.0275,-0.0117,-0.072,0.2677,-0.0003,-0.0011,-0.0004,-0.0316,0.0298,0.1473,0.0233,0.1361,-0.0806,-0.1094,0.0501,0.1087,0.0046,-0.4666,0.0003,-0.0258,-0.0001,0.0006,0.0017,0.0253,-0.0219,0.2295,-0.0751,-0.0374,0.0532],"m":[133.445,97.347,82.614,51.293,0.611,-0.6,-0.425,0.247,-0.035,-0.517,-0.326,0.879,0.846,0.756,0.79,0.856,0.057,0.565,-1.107,-1.364,-1.318,-1.271,3.769,-5.44,-6.329,0.315,0.189,-0.012,0.637,0.386,-0.541,-0.362,0.215,0.292,-0.427,0.467,126.099,-0.459,58.395,80.977,75.041,-0.421,0.413,0.488,0.065,-0.024,-0.023],"l":[72.014,115.131,93.068,60.52,1.467,1.228,1.241,1.646,1.183,1.0,0.634,1.313,1.048,1.606,1.122,0.774,1.28,0.853,1.208,0.817,1.132,1.05,108.222,84.77,136.309,0.646,0.377,0.663,1.492,0.651,1.001,0.664,1.15,0.406,1.86,0.652,91.365,1.27,70.895,131.233,90.587,1.553,1.653,0.811,1.607,1.032,1.019],"b":0.418},"dumbbell fly":{"own":1,"w":[-0.0021,-0.002,-0.0001,0.001,-0.1775,0.0048,-0.1289,-0.0735,-0.022,0.0274,-0.0035,0.0456,-0.0679,0.0543,-0.0673,0.0458,0.0182,-0.074,-0.0171,0.1213,-0.2639,0.0989,0.0003,-0.0008,-0.0003,-0.137,-0.1971,-0.0655,-0.1234,0.2277,-0.2054,-0.2753,0.1382,-0.0211,0.0875,0.3148,0.0001,0.034,0.0007,0.0004,0.0003,0.0587,-0.0739,0.0744,-0.0051,0.0027,-0.0063],"m":[121.683,110.045,149.591,71.104,0.133,0.292,0.678,-0.177,-0.706,0.397,0.107,1.068,1.048,0.877,0.674,0.835,0.709,0.417,-1.439,-1.494,-1.241,-1.832,0.799,-1.615,2.413,0.492,0.214,0.021,0.145,0.786,0.408,0.096,-0.136,0.584,-0.287,0.336,114.047,0.557,77.801,102.543,142.356,0.036,-0.534,0.362,0.075,-0.019,-0.036],"l":[67.315,67.026,57.23,63.061,0.762,1.533,1.064,0.741,1.05,1.053,0.69,1.795,1.127,1.672,1.03,0.754,1.329,0.817,0.918,0.896,1.074,0.949,90.523,72.445,70.004,0.821,0.454,0.483,0.836,0.871,1.119,0.792,0.417,0.589,1.042,0.847,80.662,1.101,69.465,73.951,71.113,1.057,1.696,0.694,1.343,1.187,1.064],"b":0.417},"face pull":{"own":1,"w":[-0.0004,-0.0023,0.0004,0.001,-1.8562,0.1074,-0.043,-0.5677,0.8943,0.4096,0.0265,0.1014,0.4352,-0.0643,-0.2712,-0.2133,0.2957,-0.1106,0.0379,-0.0577,0.1448,-0.1723,-0.0008,0.0002,-0.0003,-0.1252,-0.0406,0.2763,0.3567,1.1811,0.5615,0.6959,0.1233,-0.3379,-0.1362,-0.3709,-0.0002,0.0656,-0.0018,-0.0007,-0.0016,0.1547,0.0997,-0.0566,-0.4023,0.0002,-0.0485],"m":[112.314,162.84,162.385,87.435,0.982,-0.163,0.382,-0.981,-0.963,0.091,-0.063,0.776,0.998,0.567,0.48,0.763,-0.063,0.693,-0.729,-1.214,-0.673,-1.953,-2.952,-3.45,0.635,0.582,0.282,-0.014,0.98,0.05,0.121,-0.028,-0.752,0.052,-1.733,0.528,104.809,0.119,92.68,159.798,159.237,0.976,-1.488,0.18,-0.007,0.029,-0.055],"l":[76.612,19.212,20.967,49.439,0.091,0.751,0.705,0.088,0.115,0.362,0.264,1.01,0.73,0.664,0.404,0.6,0.43,0.927,0.585,0.588,0.623,0.631,86.552,61.552,27.031,0.689,0.397,0.45,0.17,0.147,0.338,0.296,0.187,0.105,0.221,0.738,89.072,0.37,51.398,21.995,24.947,0.148,0.406,0.33,0.245,0.682,0.432],"b":0.418},"rowing machine":{"own":1,"w":[0.0005,0.0017,0.0034,0.0,-0.1671,-0.123,0.1781,0.0305,0.183,-0.1703,0.0967,0.0579,0.1768,0.0764,-0.14,-0.1976,0.1024,0.0997,0.2002,0.0423,0.0792,-0.2197,-0.0019,0.0,-0.0005,0.0859,0.0397,-0.1628,-0.1181,-0.0564,-0.0104,-0.6621,-0.0414,0.3259,0.1436,0.2784,-0.0014,-0.0713,-0.0034,-0.0006,0.0023,-0.2786,-0.0689,-0.0883,-0.0601,-0.1116,-0.0692],"m":[119.118,100.075,64.02,52.668,0.91,-0.649,-0.061,0.396,-0.547,-0.379,-0.35,0.754,1.072,0.595,0.67,0.93,0.037,0.642,-1.113,-1.501,-1.271,-1.558,0.562,-0.52,-8.605,0.674,0.294,0.064,0.95,0.181,-0.391,-0.379,0.28,0.421,-0.674,0.624,113.706,-0.322,58.615,89.221,57.548,-0.478,-0.051,0.401,0.069,0.01,-0.031],"l":[62.639,94.666,68.798,48.342,0.499,0.539,0.841,0.999,0.946,0.596,0.353,0.893,0.983,1.097,0.722,0.497,0.895,0.927,0.782,0.734,0.793,0.89,72.747,68.303,90.26,0.583,0.382,0.608,0.504,0.463,0.587,0.361,0.701,0.671,0.634,0.718,74.295,0.625,53.504,102.554,72.05,0.966,1.06,0.759,0.855,0.861,0.72],"b":0.433},"pike push-up":{"own":0,"w":[-0.0018,0.0019,0.0017,-0.0007,0.0861,-0.3049,-0.2828,-0.1287,0.3633,-0.1497,-0.0634,-0.0532,-0.2324,0.1426,0.0566,-0.1555,-0.0807,-0.017,-0.178,-0.172,0.1081,0.0929,-0.0003,0.0001,0.0016,0.1116,-0.5744,-0.1568,-0.0576,-0.5575,0.3568,0.8711,0.177,0.8083,0.0266,0.4725,-0.0008,-0.0266,0.0008,0.0005,-0.0011,-0.1005,-0.161,0.3208,-0.055,0.0897,-0.1108],"m":[138.596,150.693,74.229,128.019,-0.547,-0.824,-0.724,-0.706,-0.59,-0.784,-0.421,0.873,0.983,0.709,0.616,1.019,-0.549,0.462,-1.175,-0.891,-1.529,-1.361,-0.385,-0.467,3.518,0.357,0.219,0.035,-0.57,0.392,-0.814,-0.435,-0.566,0.355,0.001,0.51,133.34,-0.738,132.529,147.401,71.523,0.681,-1.017,0.307,0.007,0.033,0.033],"l":[40.484,90.692,63.891,110.655,1.494,0.435,0.617,0.933,0.799,0.79,0.342,1.381,1.119,1.142,0.885,0.719,0.942,0.896,0.84,0.786,0.815,0.747,73.874,68.404,48.178,0.998,0.415,0.819,1.579,0.715,0.797,0.347,0.792,0.533,1.402,0.476,46.013,0.746,108.945,100.405,65.103,0.986,1.338,0.698,0.384,0.716,0.744],"b":0.41},"chest press machine":{"own":0,"w":[0.0041,0.0001,-0.0028,-0.0022,0.2904,0.1141,0.3029,-0.2537,0.3197,-0.1795,-0.4782,0.057,-0.2217,-0.081,-0.084,0.0675,-0.1853,-0.1417,-0.2821,0.1004,-0.0282,0.1209,-0.0004,-0.0002,-0.0003,0.3491,0.0046,0.0511,0.1093,0.0096,-0.2604,0.0858,0.11,-0.5299,0.0135,0.4065,-0.0007,0.025,0.0028,-0.0012,0.0007,-0.2806,0.0513,-0.2002,0.0056,-0.1018,-0.1469],"m":[125.694,107.62,109.06,72.077,0.959,-0.351,-0.115,-0.369,-0.948,-0.213,-0.16,1.133,1.185,0.773,0.706,0.925,-0.008,0.626,-0.728,-1.187,-0.814,-1.675,2.975,1.995,-1.766,0.591,0.257,0.04,0.974,0.089,-0.18,-0.146,-0.258,0.584,-1.234,0.614,117.258,-0.13,78.336,101.167,101.913,0.291,-0.968,0.423,0.04,0.012,-0.012],"l":[59.912,41.88,30.927,41.326,0.522,0.608,0.894,0.458,0.307,0.517,0.274,1.351,0.924,0.828,0.605,0.571,0.463,0.803,0.593,0.543,0.531,0.55,97.681,63.444,56.908,0.759,0.41,0.541,0.558,0.286,0.446,0.265,0.375,0.463,0.551,0.705,75.057,0.612,44.688,45.036,33.199,0.465,0.525,0.69,0.671,0.53,0.694],"b":0.417},"fire hydrant":{"own":0,"w":[0.0019,-0.0011,-0.0002,0.0029,0.1278,-0.038,0.0546,-0.0379,-0.3602,-0.0299,-0.1172,0.1369,-0.1452,-0.1564,0.0004,-0.1267,-0.1808,-0.2557,0.083,-0.0179,0.1808,-0.2037,-0.0011,0.0,-0.0007,-0.0876,0.3443,-0.3306,0.1424,0.4381,0.0524,-0.316,0.2764,0.6333,0.221,-0.3097,-0.0011,0.0341,0.0009,0.0033,-0.0001,-0.0578,0.5459,0.1396,-0.0584,-0.0404,0.2154],"m":[131.977,114.804,97.565,66.11,0.155,-0.809,-0.761,-0.735,-0.308,-0.776,-0.434,0.838,0.962,1.012,0.852,0.936,-0.77,0.32,-1.103,-1.159,-1.458,-1.499,-1.662,-0.016,0.568,0.745,0.378,0.001,0.161,0.786,-0.844,-0.463,-0.567,0.25,-0.734,0.269,128.834,-0.781,68.759,106.344,86.439,0.666,-0.703,0.414,0.008,0.103,0.013],"l":[63.138,63.364,63.732,53.132,0.938,0.63,0.962,1.053,0.866,0.829,0.449,0.809,0.69,1.994,1.108,0.474,1.29,0.835,0.628,0.755,0.675,0.764,56.022,43.938,82.832,0.635,0.366,0.425,0.936,0.786,0.943,0.459,0.828,0.506,0.688,0.467,65.312,0.95,54.146,68.707,78.072,1.229,0.982,0.638,0.769,2.44,0.509],"b":0.423}};
const fitted = (f, x) => { let s = f.b; for (let k = 0; k < f.w.length; k++) s += f.w[k] * clamp(x[k] - f.m[k], -f.l[k], f.l[k]); return s; };
// end learned counting
class Reps {
  constructor(mv, gate) { this.mv = mv; this.gate = gate; this.least = Math.max(LEAST, TRY.lk * (SMALL[Object.keys(MOVES).find((k) => MOVES[k] === mv)] || 0)); this.fit = FIT[Object.keys(MOVES).find((k) => MOVES[k] === mv)]; this.ks = (this.fit && this.fit.own ? [] : mv.sig || []).map(([n, w]) => [KEYS.indexOf(n), w, n]); this.arm = null; this.keep = 40; this.tl = null; this.looked = -9; this.S = []; this.kept = []; this.reps = []; this.f = 0; }
  // listen most to the signal that moves smoothly: a joint that jitters is badly seen
  blend(S) { const n = S.length, st = n > 160 ? 2 : 1, W = S[0].c.map((_, k) => { let d = 0, m = 0; const v = []; for (let i = st; i < n - st; i += st) { d += Math.abs(S[i].c[k] - (S[i - st].c[k] + S[i + st].c[k]) / 2); m++; v.push(S[i].c[k]); } if (m < 8) return 1; v.sort((a, b) => a - b); const r = d / m / (v[Math.floor(m * .9)] - v[Math.floor(m * .1)] + .12); return 1 / (r + .02) ** Q; }), sum = W.reduce((a, b) => a + b, 0); for (const q of S) { let x = 0; for (let k = 0; k < W.length; k++) x += q.c[k] * W[k]; q.s = x / sum; } }
  static turns(S, h) { // highs and lows that stand out by at least h
    const out = []; let lo = 0, hi = 0, up = null;
    for (let i = 1; i < S.length; i++) { const v = S[i].s; if (S[i].cut) { if (out.length || up != null) out.push({ i, cut: true }); lo = hi = i; up = null; continue; }
      if (v > S[hi].s) hi = i; if (v < S[lo].s) lo = i;
      if (up !== true && v - S[lo].s >= h) { out.push({ i: lo, top: false }); up = true; hi = i; } else if (up !== false && S[hi].s - v >= h) { out.push({ i: hi, top: true }); up = false; lo = i; } }
    out.open = { up, lo, hi }; return out; }
  static peaks(S, h) { const T = Reps.turns(S, h), out = []; for (let j = 0; j < T.length; j++) { if (!T[j].top || j === 0 || T[j - 1].cut) continue; const p = T[j].i, a = T[j - 1].i, nx = T[j + 1], z = nx && !nx.cut ? nx.i : nx ? nx.i - 1 : T.open.lo > p ? T.open.lo : S.length - 1; out.push({ a, p, z, up: S[p].s - S[a].s, dn: S[p].s - S[z].s, closed: !!nx }); } return out; }
  push(row) { if (this.mv.hold) return null; this.add(row); return this.work(row.t); }
  // one arm works and the other rests: follow that arm by itself, in 3D and as seen in the picture
  side(t) { if (t - this.looked < 1 || !this.oneArm()) return; this.looked = t; const R = this.S.slice(-160).map((q) => q.row), a = working(R), W = a == null ? null : R.map((q) => q.arm[a]), bad = !!W && span(W.map((q) => q.elbow)) < .55 * span(W.map((q) => q.flat)); if ((a === this.arm && bad === this.bad) || (a == null && this.S.length < 40)) return; this.arm = a; this.bad = bad; const S = this.S; this.S = []; this.tl = null; for (const q of S) this.add(q.row); }
  oneArm() { return !this.fit && this.mv.sig && this.mv.sig.every(([n]) => ['elbow', 'elbowMin', 'shoulder', 'armTop', 'wristH', 'wristTop', 'wrY'].includes(n)); }
  read(row) { if (this.arm == null) { const o = this.ks.map(([k, w]) => row.x[k] / w); if (this.fit) o.push(fitted(this.fit, row.x)); return o; } const a = row.arm[this.arm], o = []; for (const [, w, n] of this.ks) { const e = n === 'elbow' || n === 'elbowMin', h = n === 'wristH' || n === 'wristTop'; const y = a.wy / w * (n === 'wristTop' ? 1.4 : 1); o.push(this.bad && e ? a.flat / w : this.bad && h ? y : a[n] / w); if (e) o.push(a.flat / w); if (h) o.push(y, y); } return o; } // when the depth guess hardly moves, only the picture counts
  // all the rows at once, for looking back
  static scan(mv, rows, gate, keep = 40, lone = false) { const r = new Reps(mv, gate); r.keep = keep; r.lone = lone; if (mv.hold || !rows.length) return r; for (const q of rows) r.add(q); r.work(rows[rows.length - 1].t); return r; }
  add(row) { const t = row.t; const raw = this.read(row), gap = this.tl == null ? 9 : t - this.tl;
    const al = gap > .6 ? 1 : 1 - Math.exp(-gap / .07); this.c = raw.map((v, i) => al === 1 ? v : this.c[i] + (v - this.c[i]) * al); this.tl = t; this.S.push({ t, s: 0, c: this.c, row, cut: gap > 1.6 });
    while (this.S[0].t < t - this.keep) this.S.shift(); }
  work(t) { this.side(t); const S = this.S; this.blend(S); this.f = S[S.length - 1].s;
    const first = Reps.peaks(S, this.least), amps = first.map((q) => Math.min(q.up, q.closed ? q.dn : q.up)).filter((v) => v >= this.least).sort((x, y) => x - y); let sum = amps.reduce((x, y) => x + y, 0) / 2, ref = 0; for (const v of amps) { sum -= v; if (sum <= 0) { ref = v; break; } }
    const h = Math.max(this.least, ref * .55), P = ref ? Reps.peaks(S, h) : [], keepT = S[0].t + 6; // reps older than the window stay as they were
    const old = this.kept.filter((r) => r.tTop < keepT && S[0].t > this.t00()), from = old.length ? old[old.length - 1].tTop + .25 : -1, now = P.filter((q) => S[q.p].t > from && S[q.z].t - S[q.a].t > .4 && (!this.gate || this.gate(S[q.p].t))).map((q) => ({ t0: S[q.a].t, tTop: S[q.p].t, t1: S[q.z].t, up: S[q.p].t - S[q.a].t, amp: q.up, back: q.dn, closed: q.closed || t - S[q.z].t > .7, a: q.a, z: q.z }));
    const before = this.reps.length, seen = new Set(this.reps.filter((r) => r.seen).map((r) => r.tTop)); this.reps = this.lone ? old.concat(now) : together(old.concat(now)); this.reps.forEach((r, i) => { r.n = i + 1; if (seen.has(r.tTop)) r.seen = true; }); this.kept = this.reps;
    this.final = null; const r = this.reps.find((q) => q.closed && !q.seen); if (r) { r.seen = true; if (r.a != null) this.final = { ...r, rows: S.slice(r.a, r.z + 1).map((q) => q.row) }; }
    return this.reps.length > before ? this.reps[this.reps.length - 1] : null; }
  t00() { return this.zero ?? (this.zero = this.S[0].t); }
}

// ---------------------------------------------------------------- one live set: who, what, how many, and one spoken fix
const TRAVEL = .3; // and torso lengths of real movement in the picture
const TINY = ['shrug', 'calf raise', 'seated calf raise']; // real exercises that hardly move the body
const STILL = 22; // degrees of movement below which nobody is lifting
class Session {
  constructor(model, opt = {}) { this.clf = new Classifier(model); this.mover = opt.mover || (model.move ? new Mover(model.move) : null); this.opt = opt; this.tr = new Tracker(); this.reset(); }
  reset() { const id = this.tr.id; this.sw = new Smooth(); this.sl = new Smooth(); this.rows = []; this.hist = []; this.looks = []; this.name = null; this.ask = null; this.sure = 0; this.cand = null; this.reps = null; this.lastEval = -9; this.track = []; this.start = null; this.against = 0; this.lastMove = null; this.locked = false; this.coach = new Coach(); this.holdT = 0; this.floor = 0; this.maybe = null; this.quick = 0; this.quickName = null; this.long = {}; this.turned = false; this.top = null; this.conf = 0; this.seenN = 0; this.pre = false; this.open = true; }
  choose(x, y, a) { const ok = this.tr.choose(x, y, a); if (ok) this.reset(); return ok; }
  setName(n, pre) { this.locked = true; this.pre = !!pre; this.open = !pre; this.lock(n); } // the member told us, in the middle of a set or (pre) before it began
lock(n) { this.name = n; this.ask = null; this.against = 0; const mv = MOVES[n]; this.reps = new Reps(mv, (t) => this.fits(t)); if (!mv.hold) { const g = this.reps.gate; this.reps = Reps.scan(mv, this.rows.filter((r) => r.vis[need(n)] > .3), g); } this.reps.reps.forEach((r) => r.seen = true); }
  // a rep only counts while the movement looks like the named exercise, so walking up to the bar is not a rep
  fits(t, n = this.name) { if (this.loose) return this.busy(t); if (this.locked) return !this.pre || this.busy(t); let m = null; for (const q of this.hist) if (q.t0 <= t && q.t >= t) { const v = q.still ? 0 : q.p[n] || 0; if (m == null || v > m) m = v; } return m == null || m >= .15; }
  // chosen before the set: count real exercise only, not sitting down or picking up the phone
  busy(t) { let m = null; for (const q of this.hist) if (q.t0 <= t && q.t >= t) { const v = q.still ? 0 : 1 - q.p.negative; if (m == null || v > m) m = v; } return m == null || m >= .2; }
  // the whole set looked at once more, when it is over: every moment, every picture and every rep together
  decide() {
    const flat = grounded(this.rows, 600); const C = this.clf.m.classes, H = this.hist.filter((h) => !h.still); if (H.length < 3) H.push(...this.hist.filter((h) => h.still)); if (!H.length) return null; const avg = {}, neg = C.indexOf('negative'); for (const c of C) avg[c] = 0;
    for (const h of H) { let q = this.clf.fuse(h.P, h.S, this.looks); if (flat) q = land(q, C); h.p = Object.fromEntries(C.map((c, i) => [c, q[i]])); const e = 1 - q[neg] + 1e-3; q.forEach((v, i) => { avg[C[i]] += (i === neg ? v : v / e * (.15 + .85 * (1 - q[neg]))) / H.length; }); }
    const one = oneArm(this.rows), T = [], gate = this.opt.video && avg.negative > .5 ? null : (t) => this.busy(t); // a video from the gallery is meant to be an exercise
    for (const c of C) { if (IDLE.has(c) || avg[c] < .02) continue; const R = Reps.scan(MOVES[c], this.rows.filter((q) => q.vis[need(c)] > .3), gate, 600, true).reps; let k = 0, best = 0; for (let i = 1; i < R.length; i++) { k = regular([R[i - 1], R[i]], c, 1, .8, .55) ? k + 1 : 0; best = Math.max(best, k); } T.push({ name: c, n: R.length, run: best, p: avg[c] * TRY.we[Math.min(3, best)] * (seenPart(this.rows, need(c)) < .4 ? .4 : 1) * (one && BOTH[c] || 1) }); }
    const s = T.reduce((a, q) => a + q.p, 0) || 1; T.forEach((q) => q.p /= s); T.sort((a, b) => b.p - a.p); if (!T.length) return null; const a = T[0], b = T.find((q) => !kin(a.name).includes(q.name)), all = T.reduce((x, q) => x + (kin(a.name).includes(q.name) ? q.p : 0), 0);
    return { top: T.slice(0, 3), sure: a.n > 0 && all > (a.run ? TRY.wp : TRY.wp1) && all - (b ? b.p : 0) > TRY.wl && avg.negative < (a.run > 1 ? TRY.wn : TRY.wn1), negative: avg.negative }; }
  // settle on a name after the set, and count its reps over the whole video
  settle(n, own) { const gate = own ? null : (t) => this.busy(t); this.loose = true; if (own) this.locked = true; this.name = n; this.open = true; const mv = MOVES[n]; this.reps = mv.hold ? new Reps(mv) : Reps.scan(mv, this.rows.filter((r) => r.vis[need(n)] > .3), gate, 600, true); this.reps.reps.forEach((r) => r.seen = true); }
  push(f) {
    if (f.img && this.clf.m.pic) { this.looks.push(this.clf.look(f.img)); if (this.looks.length > (this.opt.video ? 120 : 40)) this.looks.shift(); }
    const p = this.tr.update(f), out = { state: this.tr.state, others: this.tr.others || 0, name: this.name, ask: null, rep: null, cue: null, pose: null, m: null };
    if (p) {
      const q = { lm: this.sl.run(p.lm, f.t), wl: this.sw.run(p.wl, f.t) }, row = { t: f.t, ...measure(q, f.aspect) }; { const L = q.lm, y = (k) => (L[k][1] + L[k + 1][1]) / 2, x = (k) => (L[k][0] + L[k + 1][0]) / 2 * f.aspect; if (Math.min(p.lm[27][3], p.lm[28][3]) > .5) { row.foot = Math.max(L[27][1], L[28][1]); row.tall = Math.hypot(x(11) - x(27), y(11) - y(27)); } } this.rows.push(row); while (this.rows[0].t < f.t - (this.opt.video ? 600 : 45)) this.rows.shift(); this.track.push({ t: f.t, j: joints(p, f.aspect) }); while (this.track[0].t < f.t - 5) this.track.shift();
      out.pose = q; out.m = row;
      if (this.name && !MOVES[this.name].hold && row.vis[need(this.name)] > .3) { const r = this.reps.push(row); if (r) { out.rep = r; this.lastMove = f.t; } out.done = this.reps.final; }
    }
    if (f.t - this.lastEval >= (this.opt.every || .25) && this.rows.length > TRY.pics) { this.lastEval = f.t; this.think(f.t); }
    out.maybe = this.name ? null : this.maybe; out.name = this.name; out.ask = this.ask; out.count = this.reps ? this.reps.reps.length : 0; out.hold = this.holdT; out.p = this.hist.length ? this.hist[this.hist.length - 1].p : null;
    if (!this.open && this.reps && !MOVES[this.name].hold) { const R = this.reps.reps; this.open = regular(R, this.name, 1) || regular(R, this.name, 2, .8, .45); if (!this.open) { out.count = 0; out.rep = null; } } // two matching reps start the count
    out.top = this.top; out.quiet = this.quiet; out.conf = this.conf;
    if (this.name && this.open && out.pose) out.cue = this.coach.see(this, out, f.t);
    return out;
  }
  // the movement model on the last 3.2 seconds, and on the same seconds in the mirror
  see(t) { const X = sequence(this.track, t), M = this.mover, a = M.run(X); return a.map((v) => Math.log(v + 1e-4)); }
  think(t) {
    const get = (W) => this.rows.filter((r) => r.t > t - W), w1 = get(3.2), w2 = get(2.2); if (w2.length < TRY.pics || w2[w2.length - 1].t - w2[0].t < 1.7) return;
    const far = travel(w1); let still = moving(w1) < STILL || far < TRAVEL; const C = this.clf.m.classes; const flat = !this.clf.m.nets, d2 = flat ? [] : describe(w2); let P = flat ? null : this.clf.run(d2); if (P && w1[w1.length - 1].t - w1[0].t > 2.7) this.clf.run(describe(w1)).forEach((v, i) => P[i] = (P[i] + v) / 2);
    const S = this.mover && this.track.length > 1 ? this.see(t) : null; const P0 = P; P = this.clf.fuse(P, S, this.looks.slice(this.opt.video ? -20 : -10)); { const g = grounded(this.rows); if (g != null) this.floor = Math.max(-24, Math.min(24, (this.floor || 0) + (g ? 1 : -1))); if (this.floor > 0) P = land(P, C); } if (oneArm(get(16))) { P = P.map((v, i) => v * (BOTH[C[i]] || 1)); const s = P.reduce((a, b) => a + b, 0); P = P.map((v) => v / s); }
    const p = {}; C.forEach((c, i) => p[c] = P[i]); if (still && flat && moving(w1) > 5 && TINY.some((c) => p[c] > .6)) still = false; this.hist.push({ t, t0: w2[0].t, p, still, P: P0, S }); if (this.hist.length > (this.opt.video ? 2400 : 200)) this.hist.shift();
    this.quiet = still; if (still && !this.name) this.top = null;
    if (still) { // only a plank, a side plank or a wall sit is an exercise without movement
      const h = [...HOLDS].reduce((x, c) => (p[c] || 0) > (p[x] || 0) ? c : x, 'plank'); if ((p[h] || 0) > .6) { this.sure = this.cand === h ? this.sure + 1 : 1; this.cand = h; if (this.sure >= 6 && !this.name) this.lock(h); if (this.name === h) this.holdT += .25; } else if (HOLDS.has(this.cand)) this.sure = 0;
      return; }
    this.lastMove = t; if (this.start == null) this.start = t;
    // the last couple of seconds together, so one odd moment does not decide
    const rec = this.hist.filter((h) => h.t > t - 2 && !h.still), avg = {}; for (const c of C) avg[c] = rec.reduce((a, h) => a + h.p[c], 0) / rec.length;
    const pure = { ...avg };
    // The set itself is the best witness: an exercise whose reps can be seen, one after the other and all alike, beats a guess from posture.
    const raw = avg.negative, near = this.rows.filter((r) => r.t > t - 16); let runs = 0, sum = 0;
    for (const c of C) { if (IDLE.has(c) || avg[c] < .04) continue; const R = Reps.scan(MOVES[c], near.filter((q) => q.vis[need(c)] > .3)).reps, k = seenPart(w1, need(c)) < .6 ? 0 : row3(R, c, t); runs = Math.max(runs, k); avg[c] *= [TRY.e0, TRY.e1, .8, 1][Math.min(3, k)] * Math.exp(-TRY.eo * Math.max(0, this.clf.odd(d2, c) - .6)); }
    avg.negative *= runs > 2 ? TRY.n3 : 1; for (const c of C) sum += avg[c]; for (const c of C) avg[c] /= sum || 1;
    { const L = C.filter((c) => !IDLE.has(c)).sort((a, b) => avg[b] - avg[a]).slice(0, 4); this.top = raw > .6 && runs < 1 ? null : L.map((c) => [c, avg[c]]); if (this.name && !HOLDS.has(this.name)) { const v = avg[this.name] / ((1 - avg.negative) || 1); this.conf = this.conf ? this.conf * .85 + v * .15 : v; } }
    const ord = C.slice().sort((a, b) => avg[b] - avg[a]), a = ord[0], rival = ord.find((c) => !kin(a).includes(c)), ok = !IDLE.has(a) && mass(avg, a) > TRY.sure && mass(avg, a) - (rival ? avg[rival] : 0) > TRY.lead && avg.negative < TRY.neg && rec.length >= 3 && seenPart(w1, need(a)) >= .6;
 const far2 = this.clf.odd(d2, a), odd = far2 > TRY.env || raw > .12; // looks unusual: ask for one more rep before believing it
    this.maybe = !this.name && !IDLE.has(a) && mass(avg, a) > .5 ? { name: a, hidden: seenPart(w1, need(a)) < .6 ? need(a) : null, reps: 0 } : null;
    if (!this.name) {
      if (ok && this.cand && kin(a).includes(this.cand)) this.sure++; else this.sure = ok ? 1 : 0; this.cand = a;
      if (this.sure >= 3 && far2 < TRY.max) { const r = Reps.scan(MOVES[a], this.rows.filter((q) => q.vis[need(a)] > .3), (t) => this.fits(t, a)); if (r.reps.filter((q) => q.closed).length >= TRY.min - 1 && r.reps.length >= TRY.min && (regular(r.reps, a, odd ? 2 : 1) || regular(r.reps, a, TRY.lt, TRY.ls, TRY.lm) || (this.sure >= TRY.long && avg[a] > .85 && !odd && regular(r.reps, a, 3, TRY.tiny, .5)))) { this.lock(a); this.maybe = null; return; } if (this.maybe) this.maybe.reps = 1; }
      // all three models agree for a while: no need to wait for a third rep
      const f = C.reduce((x, c) => !IDLE.has(c) && pure[c] > pure[x] ? c : x, C.find((c) => !IDLE.has(c))); this.quick = mass(pure, f) > TRY.fast && pure.negative < TRY.fneg && seenPart(w1, need(f)) >= .6 ? (this.quickName && kin(f).includes(this.quickName) ? this.quick : 0) + 1 : 0; this.quickName = f;
      // a name that stays very likely for a few seconds is shown even when no rep could be measured, as when a limb is hidden
      this.firm = mass(pure, f) > TRY.firm && pure.negative < .15 && seenPart(w1, need(f)) >= .6 ? (this.firmName && kin(f).includes(this.firmName) ? this.firm || 0 : 0) + 1 : 0; this.firmName = f; if (this.firm >= TRY.firmN) { this.lock(f); this.maybe = null; return; }
      if (this.quick >= TRY.fastN && kin(f).includes(a) && Reps.scan(MOVES[f], this.rows.filter((q) => q.vis[need(f)] > .3), (t) => this.fits(t, f), 40, true).reps.some((q) => q.amp >= (SMALL[f] || .4))) { this.lock(f); this.maybe = null; return; }
      const ex = ord.filter((c) => !IDLE.has(c)); this.ask = t - this.start > 7 && avg.negative < .4 && avg[ex[0]] > .3 ? ex.slice(0, 2) : null;
    } else if (!this.locked) { // change our mind only on strong, lasting evidence
      // the running opinion over the last ten seconds or so: when another name has clearly been likelier, change once
      if (runs > 0) for (const c of C) this.long[c] = (this.long[c] || 0) * .97 + avg[c] * .03; const w = this.long, x = C.reduce((m, c) => !IDLE.has(c) && (w[c] || 0) > (w[m] || 0) ? c : m, this.name);
      if (!this.turned && x !== this.name && w[x] > .25 && w[x] > 1.6 * (w[this.name] || 0) && a === x && regular(Reps.scan(MOVES[x], this.rows.filter((q) => q.vis[need(x)] > .3)).reps, x, 2)) { this.turned = true; this.lock(x); this.coach = new Coach(); this.conf = 0; return; }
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
      if (best && R.length > 2) add('range', r.amp < best * (s.reps.bad ? .5 : .72), RANGE[s.name] || 'Go through the full movement', 'Shorter than your earlier reps');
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
// the picture model turns a picture into numbers; this turns the numbers into how likely each exercise is
Classifier.prototype.look = function (e) { const g = this.m.pic; let n = 0; for (const v of e) n += v * v; n = Math.sqrt(n) || 1; const o = g.b.slice(); for (let i = 0; i < e.length; i++) { const v = e[i] / n, W = g.W[i]; for (let j = 0; j < o.length; j++) o[j] += v * W[j]; } const mx = Math.max(...o), x = o.map((v) => Math.exp(v - mx)), s = x.reduce((a, b) => a + b, 0); return x.map((v) => Math.log(v / s + 1e-4)); };
// three opinions into one: the measured angles, the movement, the picture
Classifier.prototype.fuse = function (P, S, looks) { const w = this.m.fuse, C = this.m.classes, n = C.indexOf('negative'), L = looks.length ? C.map((_, c) => looks.reduce((a, l) => a + Math.max(l[c], w.floor || -99), 0) / looks.length) : null, k = L ? Math.min(1, looks.length / 3) : 0;
  const o = C.map((_, c) => (P ? w.angles * Math.log(P[c] + 1e-3) : 0) + (S ? w.move * S[c] : 0) + (L ? w.picture * k * L[c] * (c === n ? w.neg : 1) : 0)), mx = Math.max(...o), x = o.map((v) => Math.exp((v - mx) * w.sharp)), s = x.reduce((a, b) => a + b, 0); return x.map((v) => v / s); };
// the square of picture around the member that the second opinion looks at, as x0, y0, x1, y1 in 0..1
const around = (p, a) => { let q = p.filter((v) => v[3] > .3); if (q.length < 6) q = p; const X = q.map((v) => v[0] * a), Y = q.map((v) => v[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), s = Math.max(x1 - x0, y1 - y0) * .75, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 - (y1 - y0) * .08; return [Math.max(0, cx - s) / a, Math.max(0, cy - s), Math.min(a, cx + s) / a, Math.min(1, cy + s)]; };
const api = { grounded, KEYS, HOLDS, need, kin, kin, TRY, oneArm, Mover, sequence, joints, around, GROUP, NEED, seenPart, travel, Tracker, Smooth, measure, describe, moving, Classifier, Reps, Session, Coach, MOVES, NAMES, angle, hdist };
if (typeof module !== 'undefined') module.exports = api; else root.Engine = api;
})(typeof self !== 'undefined' ? self : this);
