// Everything the app knows: gyms, people, sets, points and who may sign in.
// Test version: it is kept in this browser. A real release moves these same functions behind a server.
(function (root) {
const KEY = 'gymapp-v1', DAY = 864e5;
const PLANS = { S: { name: 'Starter', price: 3999, max: 150 }, G: { name: 'Growth', price: 8999, max: 400 }, P: { name: 'Pro', price: 17999, max: 1000 } };
const CAP = 60, BEST = 12, PODIUM = [100, 60, 40], REGULAR = 8, STEPS = [100, 250, 500];
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // the local day
const today = () => iso(new Date()), ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); }, month = (d = new Date()) => iso(d).slice(0, 7);
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };

// ------------------------------------------------ the sample data a new tester starts with
function seed() {
  let r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, between = (a, b) => a + rnd() * (b - a);
  const gyms = [
    { id: 'north', name: 'Northside Strength', city: 'Pune', owner: 'owner@example.com', plan: 'G', status: 'active', pay: ago(-10), since: ago(82), tour: true, ex: ['lat pulldown', 'squat', 'bicep curl'], gifts: ['Shaker bottle', 'Gym T-shirt', '20% off next year'] },
    { id: 'deccan', name: 'Deccan Barbell', city: 'Hyderabad', owner: 'deccan@example.com', plan: 'S', status: 'active', pay: ago(-17), since: ago(61), tour: true, ex: ['squat'], gifts: ['', '', ''], sample: 118, weekly: [41, 48, 55, 60, 66, 71, 74, 80] },
    { id: 'peepal', name: 'Peepal Fitness', city: 'Jaipur', owner: 'peepal@example.com', plan: 'G', status: 'trial', pay: ago(-15), since: ago(15), tour: false, ex: [], gifts: ['', '', ''], sample: 41, weekly: [0, 0, 0, 0, 0, 9, 21, 27] },
    { id: 'lake', name: 'Lakeview Gym', city: 'Bhopal', owner: 'lake@example.com', plan: 'S', status: 'paused', pay: ago(7), since: ago(120), tour: false, ex: [], gifts: ['', '', ''], sample: 96, weekly: [52, 50, 47, 44, 38, 33, 12, 0] }];
  const P = (email, pass, role, name, gym, more) => ({ email, pass, role, name, gym, plan: 'N', joined: ago(80), renew: ago(-40), ...more });
  const people = [
    P('admin@example.com', 'admin123', 'super', 'Platform admin', null), P('owner@example.com', 'owner123', 'owner', 'Asha R', 'north'),
    P('deccan@example.com', 'owner123', 'owner', 'Naveen T', 'deccan'), P('peepal@example.com', 'owner123', 'owner', 'Ritu J', 'peepal'), P('lake@example.com', 'owner123', 'owner', 'Farhan M', 'lake'),
    P('trainer@example.com', 'train123', 'member', 'Priya N', 'north'),
    P('tournament@example.com', 'cup123', 'member', 'Cara D', 'north', { plan: 'T', body: { kg: 64, cm: 168 }, agreed: ago(70) })];
  const others = [['Rohan K', 'T', .95, .8], ['Meera S', 'T', .93, .74], ['Kavya R', 'T', .95, .66], ['Imran A', 'T', .91, .62], ['Arjun P', 'T', .88, .6], ['Dev T', 'T', .86, .42], ['Sahil B', 'N', .8, 0], ['Nisha V', 'N', .8, 0]];
  for (const [name, plan] of others) people.push(P(name.split(' ')[0].toLowerCase() + '@example.com', 'member123', 'member', name, 'north', { plan, body: { kg: 70, cm: 172 }, agreed: ago(60), renew: ago(-Math.round(between(8, 200))) }));
  const sets = [], set = (e, ex, n, days, src, form) => { const s = Array.from({ length: n }, () => Math.max(58, Math.min(100, Math.round(form * 100 + between(-9, 7))))), d = ago(days); sets.push({ e, ex, d, t: parse(d).getTime() + between(7, 20) * 36e5, src, n, s, p: src === 'cup' ? Math.min(CAP, s.reduce((a, v) => a + pts(v), 0)) : 0 }); };
  const dom = new Date().getDate(); // tournament sets so far this month
  for (const [name, plan, form, freq] of [...others, ['Cara D', 'T', .92, .6]]) { const e = name === 'Cara D' ? 'tournament@example.com' : name.split(' ')[0].toLowerCase() + '@example.com';
    if (plan === 'T') { for (let k = 1; k < dom || k === 1 && dom === 1; k++) for (const ex of gyms[0].ex) if (rnd() < freq * .62) set(e, ex, Math.round(between(15, 28)), Math.min(k, dom), 'cup', form); }
    else if (name === 'Sahil B') { set(e, 'squat', 10, 16, 'ex', .82); set(e, 'squat', 10, 19, 'ex', .8); } }
  // the tournament tester also has a history of ordinary training, getting better
  for (let k = 58; k > 1; k -= 4) set('tournament@example.com', ['squat', 'lat pulldown', 'shoulder press'][k / 2 % 3 | 0], 10, k, 'ex', .93 - k * .0024);
  const awards = [], y = new Date().getFullYear(), m = new Date().getMonth(), give = (e, k, p, why) => awards.push({ e, gym: 'north', m: `${y}-${pad(k + 1)}`, p, why });
  for (let k = Math.max(0, m - 4); k < m; k++) { const T = others.filter((o) => o[1] === 'T').map((o) => o[0].split(' ')[0].toLowerCase() + '@example.com'); gyms[0].ex.forEach((ex, j) => PODIUM.forEach((p, i) => { const e = T[(k * 2 + j * 3 + i * 5) % 6]; give((k + j) % 4 === 1 && i === 2 ? 'tournament@example.com' : e, k, p, `${['1st', '2nd', '3rd'][i]} in ${ex}`); })); give('tournament@example.com', k, 10, 'Trained 8 days or more'); }
  return { v: 1, gyms, people, sets: sets.sort((a, b) => a.t - b.t), awards, closed: {}, me: null };
}

// ------------------------------------------------ kept in this browser, or only in memory when the browser refuses
let db = null, kept = true;
function load() { try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; } if (!db || db.v !== 1) { db = seed(); save(); } return db; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); kept = true; } catch (e) { kept = false; } }
function reset() { db = seed(); save(); }

const person = (e) => db.people.find((p) => p.email === String(e || '').trim().toLowerCase()), gym = (id) => db.gyms.find((g) => g.id === id), me = () => person(db.me);
const members = (id) => db.people.filter((p) => p.gym === id && p.role === 'member'), count = (g) => g.sample != null ? g.sample + members(g.id).length : members(g.id).length;
const open = (g) => g && g.status !== 'paused';

// Who may come in: the email must belong to someone, the password must match, and their gym must be active.
function signIn(email, pass) {
  const p = person(email); if (!p) return 'No active gym has added this email. Ask your gym to add you.';
  if (p.pass !== String(pass).trim()) return 'That password does not match this email.';
  if (p.role !== 'super' && !open(gym(p.gym))) return p.role === 'owner' ? 'Your gym is paused in the app. Contact us to turn it back on.' : 'Your gym is not active in the app right now. Ask at the front desk.';
  db.me = p.email; p.seen = today(); save(); return null;
}
const signOut = () => { db.me = null; save(); };
// asked again on every screen, so a paused gym or a removed member is out at once
const allowed = () => { const p = me(); return p && (p.role === 'super' || open(gym(p.gym))) ? p : null; };
const cup = (p) => p.plan === 'T' && gym(p.gym).tour;
const fresh = () => 'lift-' + (1000 + Math.random() * 9000 | 0), mail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

function addGym(f) { const email = f.email.trim().toLowerCase(); if (!f.name.trim() || !f.owner.trim()) return { err: 'Fill in the gym name and the owner’s name.' }; if (!mail(email)) return { err: 'Enter the owner’s full email address.' }; if (person(email)) return { err: 'This email already has a login. Use another one.' };
  const id = 'g' + Date.now().toString(36), pass = fresh(); db.gyms.push({ id, name: f.name.trim(), city: f.city.trim(), owner: email, plan: f.plan, status: f.trial ? 'trial' : 'active', pay: ago(-30), since: today(), tour: !!f.tour, ex: f.tour ? ['lat pulldown', 'squat'] : [], gifts: ['', '', ''] });
  db.people.push({ email, pass, role: 'owner', name: f.owner.trim(), gym: id, plan: 'N', joined: today() }); save(); return { id, email, pass }; }
function addMember(g, f) { const email = f.email.trim().toLowerCase(); if (!f.name.trim()) return { err: 'Enter the member’s name.' }; if (!mail(email)) return { err: 'Enter the member’s full email address.' }; if (person(email)) return { err: 'This email already has a login. Use another one.' };
  if (count(g) >= PLANS[g.plan].max) return { err: `Your ${PLANS[g.plan].name} plan holds ${PLANS[g.plan].max} members. Move up a plan to add more.` };
  const pass = fresh(); db.people.push({ email, pass, role: 'member', name: f.name.trim(), gym: g.id, plan: f.plan === 'T' && g.tour ? 'T' : 'N', joined: today(), renew: ago(-30) }); save(); return { email, pass }; }
function newPass(p) { p.pass = fresh(); save(); return p.pass; }
function remove(p) { db.people = db.people.filter((q) => q !== p); db.sets = db.sets.filter((s) => s.e !== p.email); db.awards = db.awards.filter((a) => a.e !== p.email); save(); }

// ------------------------------------------------ points
const pts = (form) => form >= 90 ? 2 : form >= 80 ? 1 : 0;
const mine = (e) => db.sets.filter((s) => s.e === e), days = (e, ym) => new Set(mine(e).filter((s) => !ym || s.d.startsWith(ym)).map((s) => s.d)).size;
const usedToday = (e, ex) => db.sets.filter((s) => s.e === e && s.ex === ex && s.src === 'cup' && s.d === today()).reduce((a, s) => a + s.p, 0);
function addSet(x) { const p = me(), scores = x.scores, src = x.src === 'cup' && cup(p) ? 'cup' : x.src === 'video' ? 'video' : 'ex', counts = src === 'cup' && gym(p.gym).ex.includes(x.ex);
  const raw = counts ? scores.reduce((a, v) => a + pts(v), 0) : 0, s = { e: p.email, ex: x.ex, d: today(), t: Date.now(), src, n: x.n, s: scores, p: Math.min(raw, CAP - usedToday(p.email, x.ex)), said: x.said || [], hold: x.hold || undefined }; db.sets.push(s); save(); return s; }
const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, form = (s) => Math.round(mean(s.s));
// the board of one exercise in one month: best 12 days count, ties go to the better form
function board(g, ex, ym = month()) {
  return members(g.id).filter((p) => p.plan === 'T').map((p) => { const S = db.sets.filter((s) => s.e === p.email && s.ex === ex && s.src === 'cup' && s.d.startsWith(ym)), by = {}; for (const s of S) by[s.d] = Math.min(CAP, (by[s.d] || 0) + s.p);
    return { p, pts: Object.values(by).sort((a, b) => b - a).slice(0, BEST).reduce((a, b) => a + b, 0), form: Math.round(mean(S.flatMap((s) => s.s))) }; }).filter((r) => r.pts > 0).sort((a, b) => b.pts - a.pts || b.form - a.form); }
const season = (e, y = new Date().getFullYear()) => db.awards.filter((a) => a.e === e && a.m.startsWith(String(y)));
const total = (e) => season(e).reduce((a, b) => a + b.p, 0);
function closing(g, ym = month()) { const win = g.ex.map((ex) => ({ ex, top: board(g, ex, ym).slice(0, 3) })), reg = members(g.id).filter((p) => p.plan === 'T' && days(p.email, ym) >= REGULAR); return { win, reg }; }
function close(g, ym = month()) { const c = closing(g, ym); for (const w of c.win) w.top.forEach((r, i) => db.awards.push({ e: r.p.email, gym: g.id, m: ym, p: PODIUM[i], why: `${['1st', '2nd', '3rd'][i]} in ${w.ex}`, by: 'close' })); for (const p of c.reg) db.awards.push({ e: p.email, gym: g.id, m: ym, p: 10, why: `Trained ${REGULAR} days or more`, by: 'close' }); db.closed[g.id + ym] = Date.now(); save(); }
function reopen(g, ym = month()) { db.awards = db.awards.filter((a) => !(a.gym === g.id && a.m === ym && a.by === 'close')); delete db.closed[g.id + ym]; save(); }
const closed = (g, ym = month()) => !!db.closed[g.id + ym];
const trained = (g, from, to = 0) => { const a = ago(from), b = ago(to), M = new Set(members(g.id).map((p) => p.email)); return new Set(db.sets.filter((s) => M.has(s.e) && s.d >= a && s.d <= b).map((s) => s.e)).size; };
const weekly = (g) => g.weekly || Array.from({ length: 8 }, (_, i) => trained(g, (7 - i) * 7 + 6, (7 - i) * 7));

root.Data = { load, save, reset, signIn, signOut, allowed, me, person, gym, members, count, cup, addGym, addMember, newPass, remove, pts, addSet, usedToday, mine, days, board, season, total, closing, close, reopen, closed, trained, weekly, form, mean, parse, today, ago, month, iso, PLANS, CAP, PODIUM, STEPS, REGULAR, get db() { return db; }, get kept() { return kept; } };
if (typeof module !== 'undefined') module.exports = root.Data;
})(typeof self !== 'undefined' ? self : globalThis);
