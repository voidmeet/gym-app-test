// Everything the app knows: gyms, people, sets, points and who may sign in.
// Test version: it is kept in this browser. A real release moves these same functions behind a server.
(function (root) {
const KEY = 'gymapp-v2', OLD = 'gymapp-v1', DAY = 864e5;
const PLANS = { S: { name: 'Starter', price: 3999, max: 150 }, G: { name: 'Growth', price: 8999, max: 400 }, P: { name: 'Pro', price: 17999, max: 1000 } };
const CAP = 60, BEST = 12, PODIUM = [100, 60, 40], REGULAR = 8, STEPS = [100, 250, 500];
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // the local day
const today = () => iso(new Date()), ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); }, month = (d = new Date()) => iso(d).slice(0, 7);
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };
const pts = (form) => form >= 90 ? 2 : form >= 80 ? 1 : 0;

// ------------------------------------------------ the sample data a new tester starts with
// typical size of the movement in degrees, seconds up and down, weight in kg
const USUAL = { 'lat pulldown': [112, 1.1, 1.6, 42], squat: [98, 1.2, 1.6, 55], 'bicep curl': [122, 1, 1.5, 10], 'shoulder press': [88, 1.1, 1.4, 14], 'bench press': [84, 1.1, 1.5, 45], 'bent over row': [82, 1, 1.4, 20], 'lateral raise': [80, 1, 1.4, 6], 'romanian deadlift': [72, 1.2, 1.8, 50], 'push-up': [86, .9, 1.2, 0], 'leg extension': [76, 1, 1.5, 35], 'tricep pushdown': [92, .9, 1.3, 20], deadlift: [80, 1.2, 1.4, 75] };
const DAYS = [['squat', 'romanian deadlift', 'leg extension'], ['lat pulldown', 'bent over row', 'bicep curl'], ['bench press', 'shoulder press', 'lateral raise', 'tricep pushdown'], ['squat', 'lat pulldown', 'push-up'], ['deadlift', 'shoulder press', 'bicep curl']];
const SAYS = { squat: ['Go a little lower', 'Chest up'], 'lat pulldown': ['Slow the return', 'Sit tall, stop leaning back'], 'bicep curl': ['Stand still, no swinging', 'Slow the return'], 'shoulder press': ['Press all the way up'], 'push-up': ['Lower your chest'], 'lateral raise': ['Slow the return'], 'tricep pushdown': ['Pin your elbows to your sides'] };
const MORE = 'Aditi G,Akash V,Ananya S,Aniket D,Asmita K,Chirag P,Devika N,Farah Q,Gaurav M,Harsh B,Isha T,Jatin R,Kabir A,Karan S,Komal J,Lakshmi V,Manav C,Mira P,Mohit L,Neel D,Neha W,Nikhil K,Omkar J,Pooja B,Pranav G,Radhika M,Rahul Y,Reema F,Ritik S,Sana H,Shreya D,Siddharth N,Tanvi R,Tarun G,Uday K,Varun P,Vidya S,Yash M'.split(',');
function seed() {
  let r = 11; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, between = (a, b) => a + rnd() * (b - a), pick = (a) => a[Math.floor(rnd() * a.length)];
  const G = (id, name, city, owner, plan, status, pay, since, more) => ({ id, name, city, owner, plan, status, pay: ago(-pay), since: ago(since), tour: false, ex: [], gifts: ['', '', ''], notices: [], fee: { N: 299, T: 599 }, sampleGym: true, ...more });
  const gyms = [
    G('north', 'Northside Strength', 'Pune', 'owner@example.com', 'G', 'active', 10, 182, { tour: true, ex: ['lat pulldown', 'squat', 'bicep curl'], gifts: ['Shaker bottle', 'Gym T-shirt', '20% off next year'], notices: [{ t: Date.now() - 2 * DAY, text: 'New cable machine is in. Try the tournament lat pulldown on it this week.' }] }),
    G('deccan', 'Deccan Barbell', 'Hyderabad', 'deccan@example.com', 'S', 'active', 17, 161, { tour: true, ex: ['squat'], sample: 118, weekly: [41, 48, 55, 60, 66, 71, 74, 80] }),
    G('harbour', 'Harbour Lift Club', 'Kochi', 'harbour@example.com', 'P', 'active', 4, 140, { tour: true, ex: ['deadlift', 'squat'], sample: 512, weekly: [230, 246, 251, 262, 275, 281, 290, 301] }),
    G('monsoon', 'Monsoon Fitness', 'Mumbai', 'monsoon@example.com', 'G', 'active', 21, 98, { tour: true, ex: ['bicep curl'], sample: 286, weekly: [120, 118, 125, 122, 119, 111, 104, 97] }),
    G('sixth', 'Sixth Street Gym', 'Bengaluru', 'sixth@example.com', 'G', 'active', 26, 66, { sample: 203, weekly: [0, 22, 61, 84, 97, 108, 117, 124] }),
    G('ironwood', 'Ironwood Gym', 'Chandigarh', 'ironwood@example.com', 'S', 'trial', 5, 25, { sample: 63, weekly: [0, 0, 0, 0, 12, 25, 34, 38] }),
    G('peepal', 'Peepal Fitness', 'Jaipur', 'peepal@example.com', 'G', 'trial', 15, 15, { sample: 41, weekly: [0, 0, 0, 0, 0, 9, 21, 27] }),
    G('lake', 'Lakeview Gym', 'Bhopal', 'lake@example.com', 'S', 'paused', -7, 150, { sample: 96, weekly: [52, 50, 47, 44, 38, 33, 12, 0] })];
  const P = (email, pass, role, name, gym, more) => ({ email, pass, role, name, gym, plan: 'N', joined: ago(80), renew: ago(-40), goal: 3, ...more });
  const people = [P('admin@example.com', 'admin123', 'super', 'Platform admin', null), P('owner@example.com', 'owner123', 'owner', 'Asha R', 'north')];
  for (const [i, n] of [['deccan', 'Naveen T'], ['harbour', 'Leela V'], ['monsoon', 'Rustom B'], ['sixth', 'Deepa H'], ['ironwood', 'Gurleen S'], ['peepal', 'Ritu J'], ['lake', 'Farhan M']]) people.push(P(i + '@example.com', 'owner123', 'owner', n, i));
  const sets = [], first = (n) => n.split(' ')[0].toLowerCase() + '@example.com';
  const set = (e, ex, n, days, src, form, hour, lift = 1) => { const u = USUAL[ex], s = Array.from({ length: n }, (_, i) => Math.max(56, Math.min(100, Math.round(form * 100 + between(-7, 6) - (i > n - 3 ? between(0, 6) : 0))))), d = ago(days), up = u[1] * between(.85, 1.2), dn = u[2] * between(.6 + form * .4, 1.2);
    sets.push({ e, ex, d, t: Math.round(parse(d).getTime() + hour * 36e5), src, n, s, p: src === 'cup' ? Math.min(CAP, s.reduce((a, v) => a + pts(v), 0)) : 0, kg: u[3] ? Math.max(2, Math.round(u[3] * lift * (1 + (90 - days) * .0018) / 2.5) * 2.5) : 0, q: { r: Math.round(u[0] * between(.9, 1.04) * (.86 + form * .15)), l: +up.toFixed(1), w: +dn.toFixed(1), b: Math.round(between(86, 99)), y: Math.round(between(2, 9)) }, said: form < .9 && rnd() < .45 && SAYS[ex] ? [pick(SAYS[ex])] : [] }); };
  // [name, plan, form, sessions a week, usual hour, strength, joined days ago, stopped days ago]
  const crew = [['Rohan K', 'T', .95, 5, 6.5, 1.2, 170, 0], ['Meera S', 'T', .93, 4, 18, .7, 160, 0], ['Kavya R', 'T', .95, 4, 7, .7, 150, 0], ['Imran A', 'T', .91, 4, 19, 1.3, 140, 0], ['Arjun P', 'T', .88, 3.5, 20, 1.1, 120, 0], ['Dev T', 'T', .86, 2.5, 18.5, 1, 110, 0], ['Sahil B', 'N', .8, 2, 19, .9, 90, 16], ['Nisha V', 'N', .8, 0, 8, .6, 34, 0], ['Priya N', 'N', .89, 3, 7.5, .65, 96, 0], ['Cara D', 'T', .92, 4, 18.25, .8, 120, 0]];
  MORE.forEach((n, i) => crew.push([n, i % 5 < 2 ? 'T' : 'N', between(.78, .94), between(1.2, 4.2), rnd() < .42 ? between(6, 9) : rnd() < .88 ? between(17, 21) : between(11, 15), between(.6, 1.25), Math.round(i % 7 === 3 ? between(4, 28) : between(35, 175)), i % 9 === 4 ? Math.round(between(15, 38)) : 0]));
  for (const [name, plan, form, freq, hour, lift, joined, stop] of crew) {
    const e = name === 'Priya N' ? 'trainer@example.com' : name === 'Cara D' ? 'tournament@example.com' : first(name), pass = name === 'Priya N' ? 'train123' : name === 'Cara D' ? 'cup123' : 'member123', kg = Math.round(between(54, 84));
    people.push(P(e, pass, 'member', name, 'north', { plan, body: { kg: name === 'Priya N' ? 61 : name === 'Cara D' ? 64 : kg, cm: name === 'Priya N' ? 164 : name === 'Cara D' ? 168 : Math.round(between(156, 184)) }, agreed: ago(joined), joined: ago(joined), renew: ago(-Math.round(between(2, 200))), goal: 3, share: rnd() < .4 }));
    const me = people[people.length - 1]; if (name === 'Priya N' || name === 'Cara D') me.log = [84, 63, 42, 21, 7].map((d, i) => ({ d: ago(d), kg: +(me.body.kg + 1.6 - i * .4).toFixed(1) }));
    for (let k = Math.min(joined, 89); k >= Math.max(name === 'Cara D' || name === 'Priya N' ? 1 : 0, stop); k--) { const wd = parse(ago(k)).getDay(); if (rnd() > freq / 7 * (wd === 0 ? .35 : wd === 1 ? 1.35 : 1.08)) continue;
      let h = Math.max(6, Math.min(21.4, hour + between(-.9, .9))), list = DAYS[Math.floor(rnd() * DAYS.length)].slice(); if (k === 0 && h > new Date().getHours()) continue; if (plan === 'T' && k < 31) { const c = pick(gyms[0].ex); list = [c, ...list.filter((x) => x !== c)]; }
      list.slice(0, freq > 3 ? 3 : 2).forEach((ex, j) => { const cup = plan === 'T' && j === 0 && gyms[0].ex.includes(ex) && k < 31, f = form - Math.max(0, k - 5) * .0011; set(e, ex, Math.round(cup ? between(14, 24) : between(8, 13)), k, cup ? 'cup' : rnd() < .04 ? 'video' : 'ex', f, h, lift); h += .14; if (e === 'tournament@example.com' || e === 'trainer@example.com') { set(e, ex, Math.round(between(8, 12)), k, 'ex', f - .01, h, lift); h += .13; } }); } }
  const awards = [], y = new Date().getFullYear(), m = new Date().getMonth(), give = (e, k, p, why) => awards.push({ e, gym: 'north', m: `${y}-${pad(k + 1)}`, p, why });
  for (let k = Math.max(0, m - 5); k < m; k++) { const T = crew.slice(0, 6).map((o) => first(o[0])); gyms[0].ex.forEach((ex, j) => PODIUM.forEach((p, i) => { const e = T[(k * 2 + j * 3 + i * 5) % 6]; give((k + j) % 4 === 1 && i === 2 ? 'tournament@example.com' : e, k, p, `${['1st', '2nd', '3rd'][i]} in ${ex}`); })); give('tournament@example.com', k, 10, 'Trained 8 days or more'); }
  return { v: 2, gyms, people, sets: sets.sort((a, b) => a.t - b.t), awards, closed: {}, me: null };
}

// ------------------------------------------------ kept in this browser, or only in memory when the browser refuses
let db = null, kept = true;
// gyms and members a tester added in the first version come along
function carry(n) { try { const o = JSON.parse(localStorage.getItem(OLD)); if (!o) return n; const own = o.gyms.filter((g) => /^g[a-z0-9]{6,}$/.test(g.id)), has = (e) => n.people.some((p) => p.email === e), old = ['rohan', 'meera', 'kavya', 'imran', 'arjun', 'dev', 'sahil', 'nisha', 'deccan', 'peepal', 'lake'].map((x) => x + '@example.com');
  for (const g of own) n.gyms.push({ notices: [], fee: { N: 299, T: 599 }, ...g }); for (const p of o.people) if (!has(p.email) && !old.includes(p.email) && n.gyms.some((g) => g.id === p.gym)) { n.people.push({ goal: 3, ...p }); n.sets.push(...o.sets.filter((s) => s.e === p.email)); } n.sets.sort((a, b) => a.t - b.t); localStorage.removeItem(OLD); } catch (e) { /* nothing to carry */ } return n; }
function load() { try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; } if (!db || db.v !== 2) { db = carry(seed()); save(); } return db; }
function save() { cache = {}; try { localStorage.setItem(KEY, JSON.stringify(db)); kept = true; } catch (e) { kept = false; } }
function reset() { db = seed(); save(); }
let cache = {}; const memo = (k, f) => k in cache ? cache[k] : cache[k] = f();

const person = (e) => db.people.find((p) => p.email === String(e || '').trim().toLowerCase()), gym = (id) => db.gyms.find((g) => g.id === id), me = () => person(db.me);
const members = (id) => memo('m' + id, () => db.people.filter((p) => p.gym === id && p.role === 'member')), count = (g) => g.sample != null ? g.sample + members(g.id).length : members(g.id).length;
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
  const id = 'g' + Date.now().toString(36), pass = fresh(); db.gyms.push({ id, name: f.name.trim(), city: f.city.trim(), owner: email, plan: f.plan, status: f.trial ? 'trial' : 'active', pay: ago(-30), since: today(), tour: !!f.tour, ex: f.tour ? ['lat pulldown', 'squat'] : [], gifts: ['', '', ''], notices: [], fee: { N: 299, T: 599 } });
  db.people.push({ email, pass, role: 'owner', name: f.owner.trim(), gym: id, plan: 'N', joined: today() }); save(); return { id, email, pass }; }
function addMember(g, f) { const email = f.email.trim().toLowerCase(); if (!f.name.trim()) return { err: 'Enter the member’s name.' }; if (!mail(email)) return { err: 'Enter the member’s full email address.' }; if (person(email)) return { err: 'This email already has a login. Use another one.' };
  if (count(g) >= PLANS[g.plan].max) return { err: `Your ${PLANS[g.plan].name} plan holds ${PLANS[g.plan].max} members. Move up a plan to add more.` };
  const pass = fresh(); db.people.push({ email, pass, role: 'member', name: f.name.trim(), gym: g.id, plan: f.plan === 'T' && g.tour ? 'T' : 'N', joined: today(), renew: ago(-30), goal: 3 }); save(); return { email, pass }; }
function newPass(p) { p.pass = fresh(); save(); return p.pass; }
function remove(p) { db.people = db.people.filter((q) => q !== p); db.sets = db.sets.filter((s) => s.e !== p.email); db.awards = db.awards.filter((a) => a.e !== p.email); save(); }

// ------------------------------------------------ sets and points
const mine = (e) => memo('s' + e, () => db.sets.filter((s) => s.e === e)), days = (e, ym) => new Set(mine(e).filter((s) => !ym || s.d.startsWith(ym)).map((s) => s.d)).size;
const usedToday = (e, ex) => mine(e).filter((s) => s.ex === ex && s.src === 'cup' && s.d === today()).reduce((a, s) => a + s.p, 0);
function addSet(x) { const p = me(), scores = x.scores, src = x.src === 'cup' && cup(p) ? 'cup' : x.src === 'video' ? 'video' : 'ex', counts = src === 'cup' && gym(p.gym).ex.includes(x.ex);
  const raw = counts ? scores.reduce((a, v) => a + pts(v), 0) : 0, last = mine(p.email).filter((s) => s.ex === x.ex && s.kg).slice(-1)[0], s = { e: p.email, ex: x.ex, d: today(), t: Date.now(), src, n: x.n, s: scores, p: Math.min(raw, CAP - usedToday(p.email, x.ex)), kg: last ? last.kg : 0, said: x.said || [], hold: x.hold || undefined, q: x.q || undefined, reps: x.reps || undefined, sure: x.sure || undefined, own: true }; db.sets.push(s); save(); return s; }
function dropSet(t) { const p = me(); db.sets = db.sets.filter((s) => !(s.e === p.email && s.t === t)); save(); }
const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, form = (s) => Math.round(mean(s.s));
// the board of one exercise in one month: best 12 days count, ties go to the better form
function board(g, ex, ym = month(), till = null) {
  return memo(['b', g.id, ex, ym, till].join(), () => members(g.id).filter((p) => p.plan === 'T').map((p) => { const S = mine(p.email).filter((s) => s.ex === ex && s.src === 'cup' && s.d.startsWith(ym) && (!till || s.d <= till)), by = {}; for (const s of S) by[s.d] = Math.min(CAP, (by[s.d] || 0) + s.p);
    return { p, pts: Object.values(by).sort((a, b) => b - a).slice(0, BEST).reduce((a, b) => a + b, 0), form: Math.round(mean(S.flatMap((s) => s.s))), days: Object.keys(by).length, reps: S.reduce((a, s) => a + s.n, 0) }; }).filter((r) => r.pts > 0).sort((a, b) => b.pts - a.pts || b.form - a.form)); }
const season = (e, y = new Date().getFullYear()) => db.awards.filter((a) => a.e === e && a.m.startsWith(String(y)));
const total = (e) => season(e).reduce((a, b) => a + b.p, 0);
function closing(g, ym = month()) { const win = g.ex.map((ex) => ({ ex, top: board(g, ex, ym).slice(0, 3) })), reg = members(g.id).filter((p) => p.plan === 'T' && days(p.email, ym) >= REGULAR); return { win, reg }; }
function close(g, ym = month()) { const c = closing(g, ym); for (const w of c.win) w.top.forEach((r, i) => db.awards.push({ e: r.p.email, gym: g.id, m: ym, p: PODIUM[i], why: `${['1st', '2nd', '3rd'][i]} in ${w.ex}`, by: 'close' })); for (const p of c.reg) db.awards.push({ e: p.email, gym: g.id, m: ym, p: 10, why: `Trained ${REGULAR} days or more`, by: 'close' }); db.closed[g.id + ym] = Date.now(); save(); }
function reopen(g, ym = month()) { db.awards = db.awards.filter((a) => !(a.gym === g.id && a.m === ym && a.by === 'close')); delete db.closed[g.id + ym]; save(); }
const closed = (g, ym = month()) => !!db.closed[g.id + ym];

root.Data = { load, save, reset, signIn, signOut, allowed, me, person, gym, members, count, cup, addGym, addMember, newPass, remove, pts, addSet, dropSet, usedToday, mine, days, board, season, total, closing, close, reopen, closed, form, mean, parse, today, ago, month, iso, memo, PLANS, CAP, PODIUM, STEPS, REGULAR, DAY, get db() { return db; }, get kept() { return kept; } };
if (typeof module !== 'undefined') module.exports = root.Data;
})(typeof self !== 'undefined' ? self : globalThis);
