// What the numbers say: everything the screens show is worked out here from the sets themselves.
(function (root) {
const D = root.Data || require('./data.js'), MV = () => (root.Moves ? root.Moves.M : {});
const sum = (a, f = (x) => x) => a.reduce((q, x) => q + f(x), 0), since = (n) => D.ago(n);
const secs = (s) => s.hold ? s.n : s.q ? s.n * (s.q.l + s.q.w) : s.n * 2.6;
// energy: the exercise's usual effort (MET) times body weight, over the minutes from the first set to the last. A rough figure.
function kcal(sets, kg = 70) { const by = {}; for (const s of sets) (by[s.d] = by[s.d] || []).push(s); return Math.round(sum(Object.values(by), (a) => { const t = a.map((s) => s.t), min = Math.min((Math.max(...t) - Math.min(...t)) / 6e4 + 3, a.length * 4); return min * D.mean(a.map((s) => MV()[s.ex]?.met || 4)) * 3.5 * kg / 200; })); }
function total(sets, kg) { return { sets: sets.length, reps: sum(sets, (s) => s.hold ? 0 : s.n), kg: Math.round(sum(sets, (s) => (s.kg || 0) * s.n)), secs: Math.round(sum(sets, secs)), form: Math.round(D.mean(sets.flatMap((s) => s.s))), days: new Set(sets.map((s) => s.d)).size, kcal: kcal(sets, kg) }; }
const last = (sets, n, skip = 0) => { const a = since(n + skip - 1), b = since(skip); return sets.filter((s) => s.d >= a && s.d <= b); };
const monday = (k = 0) => { const n = new Date(); return (n.getDay() + 6) % 7 + 7 * k; }; // days back to Monday of this week, or k weeks before
const week = (sets, k = 0) => { const a = since(monday(k)), b = since(monday(k) - 6); return sets.filter((s) => s.d >= a && s.d <= b); };
const byDay = (sets, n) => { const by = {}; for (const s of sets) (by[s.d] = by[s.d] || []).push(s); return Array.from({ length: n }, (_, i) => { const d = since(n - 1 - i); return [d, by[d] || []]; }); };
const weeks = (sets, n, f) => Array.from({ length: n }, (_, i) => f(week(sets, n - 1 - i)));
function streak(sets, goal) { let k = 0; const days = (i) => new Set(week(sets, i).map((s) => s.d)).size; if (days(0) >= goal) k++; for (let i = 1; i < 60 && days(i) >= goal; i++) k++; return k; }
function muscles(sets) { const m = {}; for (const s of sets) { const e = MV()[s.ex]; if (!e) continue; for (const k of e.main) m[k] = (m[k] || 0) + 1; for (const k of e.also) m[k] = (m[k] || 0) + .5; } return m; }
const heat = (m, full = 10) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, Math.min(1, v / full)]));
const oneRep = (s) => s.kg ? Math.round(s.kg * (1 + Math.min(12, s.n) / 30)) : 0; // Epley, from the weight the member typed in
function best(sets) { const o = {}; for (const s of sets) { const b = o[s.ex] = o[s.ex] || { ex: s.ex, form: 0, n: 0, kg: 0, one: 0, sets: 0 }; b.sets++; if (s.s.length && D.form(s) > b.form) { b.form = D.form(s); b.formD = s.d; } if (s.n > b.n) { b.n = s.n; b.nD = s.d; } if ((s.kg || 0) > b.kg) { b.kg = s.kg; b.kgD = s.d; } b.one = Math.max(b.one, oneRep(s)); } return Object.values(o).sort((a, b) => b.sets - a.sets); }
function fixes(sets) { const m = {}; for (const s of sets) for (const t of new Set(s.said || [])) { const k = t; m[k] = m[k] || { t, n: 0, ex: {} }; m[k].n++; m[k].ex[s.ex] = (m[k].ex[s.ex] || 0) + 1; } return Object.values(m).sort((a, b) => b.n - a.n).map((f) => ({ ...f, ex: Object.entries(f.ex).sort((a, b) => b[1] - a[1])[0][0] })); }
// sentences a coach would say, each one backed by the sets
function insights(p, sets) { const out = [], cap = (s) => s[0].toUpperCase() + s.slice(1), A = last(sets, 21), B = last(sets, 21, 21), ex = [...new Set(A.map((s) => s.ex))];
  for (const e of ex) { const a = A.filter((s) => s.ex === e && s.s.length), b = B.filter((s) => s.ex === e && s.s.length); if (a.length < 3 || b.length < 3) continue; const f = Math.round(D.mean(a.map(D.form)) - D.mean(b.map(D.form))), r = Math.round(D.mean(a.filter((s) => s.q).map((s) => s.q.r)) - D.mean(b.filter((s) => s.q).map((s) => s.q.r))), w = D.mean(a.map((s) => s.kg || 0)) - D.mean(b.map((s) => s.kg || 0));
    if (Math.abs(f) >= 2) out.push({ up: f > 0, ex: e, big: (f > 0 ? '+' : '−') + Math.abs(f), t: `${cap(e)} form is ${f > 0 ? 'up' : 'down'} ${Math.abs(f)} points on the three weeks before`, k: Math.abs(f) * 2 }); if (Math.abs(r) >= 4) out.push({ up: r > 0, ex: e, big: (r > 0 ? '+' : '−') + Math.abs(r) + '°', t: `You move through ${Math.abs(r)}° ${r > 0 ? 'more' : 'less'} in ${e}`, k: Math.abs(r) }); if (w >= 2) out.push({ up: true, ex: e, big: '+' + Math.round(w) + ' kg', t: `${cap(e)} went up ${Math.round(w)} kg on average`, k: 5 + w }); }
  for (const e of ex) { const q = A.filter((s) => s.ex === e && s.q && s.q.b); if (q.length < 3) continue; const b = Math.round(D.mean(q.map((s) => s.q.b))); if (b < 91) out.push({ up: false, ex: e, big: b + '%', t: `Your sides do not match in ${e}. One side moves ${100 - b}% less`, k: 100 - b }); }
  return out.sort((a, b) => b.k - a.k).filter((x, i, a) => a.findIndex((y) => y.ex === x.ex) === i).slice(0, 4); }
// the muscles that got the least work lately, and an exercise for them
function next(sets) { const m = muscles(last(sets, 7)), big = ['lats', 'chest', 'quads', 'hamstrings', 'glutes', 'front shoulders', 'biceps', 'triceps', 'abs'], done = new Set(last(sets, 60).map((s) => s.ex)), low = big.map((k) => [k, m[k] || 0]).sort((a, b) => a[1] - b[1]).slice(0, 3).map((x) => x[0]), out = []; for (const k of low) { const c = Object.entries(MV()).filter(([n, e]) => e.main.includes(k) && !out.some((o) => o.ex === n)).sort((a, b) => done.has(b[0]) - done.has(a[0]))[0]; if (c) out.push({ ex: c[0], why: k, n: m[k] || 0 }); } return out; }

// ------------------------------------------------ for a gym: dates, times and counts only, never one member's form
const gymSets = (g) => D.memo('g' + g.id, () => { const M = new Set(D.members(g.id).map((p) => p.email)); return D.db.sets.filter((s) => M.has(s.e)); });
const people = (sets) => new Set(sets.map((s) => s.e)).size;
const trained = (g, from, to = 0) => people(gymSets(g).filter((s) => s.d >= since(from) && s.d <= since(to)));
const weekly = (g, n = 8) => g.weekly ? g.weekly.slice(-n) : Array.from({ length: n }, (_, i) => trained(g, (n - 1 - i) * 7 + 6, (n - 1 - i) * 7));
const visits = (sets) => { const v = {}; for (const s of sets) { const k = s.e + s.d; if (!v[k] || s.t < v[k].t) v[k] = s; } return Object.values(v); };
// visits by weekday (Monday first) and hour
function hours(g, n = 28) { const H = Array.from({ length: 7 }, () => new Array(24).fill(0)); for (const s of visits(last(gymSets(g), n))) { const d = new Date(s.t); H[(d.getDay() + 6) % 7][d.getHours()]++; } return H; }
const lastDay = (p) => D.mine(p.email).slice(-1)[0]?.d, gone = (p) => { const d = lastDay(p) || p.joined; return Math.round((D.parse(D.today()) - D.parse(d)) / D.DAY); };
// who may leave: used to come, and has not for two weeks, or comes half as often as before
function risk(p) { const S = D.mine(p.email), g = gone(p), a = new Set(last(S, 14).map((s) => s.d)).size, b = new Set(last(S, 28, 14).map((s) => s.d)).size / 2; return !S.length ? (g > 10 ? { k: 2, t: `Added ${g} days ago, no training yet` } : null) : g >= 14 ? { k: 3, t: `No training for ${g} days` } : b >= 2 && a < b * .5 ? { k: 1, t: `Down from ${Math.round(b)} to ${a} visits in two weeks` } : null; }
const popular = (sets) => { const m = {}; for (const s of sets) m[s.ex] = (m[s.ex] || 0) + 1; return Object.entries(m).sort((a, b) => b[1] - a[1]); };
const income = (g) => { const M = D.members(g.id), n = (k) => M.filter((m) => m.plan === k).length; return { N: n('N') * g.fee.N, T: n('T') * g.fee.T, all: n('N') * g.fee.N + n('T') * g.fee.T }; };

// ------------------------------------------------ for the platform
const price = (g) => g.status === 'active' ? D.PLANS[g.plan].price : 0;
function revenue(n = 6) { const now = new Date(); return Array.from({ length: n }, (_, i) => { const d = new Date(now.getFullYear(), now.getMonth() - (n - 1 - i), 28), e = D.iso(d); return [d.toLocaleDateString(root.Lang ? root.Lang.loc : 'en-IN', { month: 'short' }), sum(D.db.gyms.filter((g) => g.since <= e && (g.status === 'active' || (g.status === 'paused' && i < n - 1))), (g) => D.PLANS[g.plan].price)]; }); }
const health = (g) => { const w = weekly(g), c = D.count(g); return c ? { use: Math.round(100 * w[w.length - 1] / c), trend: w[w.length - 1] - w[Math.max(0, w.length - 5)] } : { use: 0, trend: 0 }; };
root.Stats = { total, last, week, weeks, byDay, monday, streak, muscles, heat, best, fixes, insights, next, oneRep, secs, kcal, gymSets, people, trained, weekly, visits, hours, gone, lastDay, risk, popular, income, price, revenue, health, sum };
if (typeof module !== 'undefined') module.exports = root.Stats;
})(typeof self !== 'undefined' ? self : globalThis);
