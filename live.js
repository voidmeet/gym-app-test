// The camera coach: finds the member, names the exercise, counts, scores every rep, speaks one fix at a time.
import { PoseLandmarker, ImageEmbedder } from './vendor/vision_bundle.mjs';
const $ = (i) => document.getElementById(i), show = (e, on) => { if (e) e.hidden = !on; }, { ui, cap } = App;
let lm = null, eye = null, eyeT = -9, model = null, s = null, stream = null, raf = 0, facing = 'user', fileUrl = null, lastT = -1, base = 0, voice = true, tts = null, cueT = 0, make = null, chip = '', loading = null, part = 0, src = '', log = [], marks = [], trail = [], stats = { f: 0, t0: 0 }, pace = [];
const sq = document.createElement('canvas'), qg = sq.getContext('2d'); sq.width = sq.height = 224;
const small = document.createElement('canvas'), sg = small.getContext('2d', { willReadFrequently: true });

// ------------------------------------------------ load the body tracker and the exercise model
async function bytes(u, on) { const r = await fetch(u); if (!r.ok) throw new Error(u + ' ' + r.status); if (!r.body) return new Uint8Array(await r.arrayBuffer()); const rd = r.body.getReader(), a = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; a.push(value); n += value.length; on(n); } const o = new Uint8Array(n); let k = 0; for (const b of a) { o.set(b, k); k += b.length; } return o; }
const unpack = (b) => { const t = atob(JSON.parse(new TextDecoder().decode(b))[0]), o = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) o[i] = t.charCodeAt(i); return o; }; // the two models travel as text
async function load() {
  const got = {}, tot = 27.8e6, tick = (k) => (n) => { got[k] = n; part = Math.min(1, Object.values(got).reduce((a, b) => a + b, 0) / tot); ready(); };
  const [wasm, taskT, netT, mj] = await Promise.all([bytes('vendor/vision_wasm_internal.wasm', tick('w')), bytes('vendor/pose.json', tick('p')), bytes('vendor/look.json', tick('e')), bytes('model.json', tick('m'))]);
  const task = unpack(taskT), net = unpack(netT); model = JSON.parse(new TextDecoder().decode(mj));
  const loader = new URL('vendor/vision_wasm_internal.js', location.href).href, slow = new URLSearchParams(location.search).has('cpu');
  const ways = [URL.createObjectURL(new Blob([wasm], { type: 'application/wasm' })), new URL('vendor/vision_wasm_internal.wasm', location.href).href]; let fs = null, why = null;
  const build = (d) => PoseLandmarker.createFromOptions(fs, { baseOptions: { modelAssetBuffer: task.slice(), delegate: d }, runningMode: 'VIDEO', numPoses: 3 });
  for (const path of ways) for (const d of slow ? ['CPU'] : ['GPU', 'CPU']) { if (lm) break; fs = { wasmLoaderPath: loader, wasmBinaryPath: path }; try { lm = await build(d); chip = d; } catch (e) { why = e; } }
  if (!lm) throw why; make = build;
  try { eye = await ImageEmbedder.createFromOptions(fs, { baseOptions: { modelAssetBuffer: net, delegate: 'CPU' }, runningMode: 'IMAGE' }); } catch (e) { eye = null; } // works without it, only less sure between similar lifts
}
let state = 'idle'; const begin = () => { if (loading) return loading; state = 'loading'; loading = load().then(() => { state = 'ready'; ready(); }).catch((e) => { console.error(e); state = 'failed'; loading = null; ready(); throw e; }); loading.catch(() => {}); return loading; };
async function spare() { try { lm = await make('CPU'); chip = 'CPU'; } catch (e) { /* keep what works */ } } // a phone whose graphics chip is slow at this gets the ordinary processor
function ready() { const b = $('go'); if (!b) return; b.disabled = state === 'loading'; b.textContent = state === 'ready' ? 'Start camera' : state === 'failed' ? 'Try loading again' : 'Loading'; show($('lb'), state === 'loading'); show($('lt'), state === 'loading'); if ($('lb')) $('lb').firstElementChild.style.width = part * 100 + '%'; if (state === 'failed') fail('The camera coach did not load. Check your connection and try again.'); }
const fail = (m) => { const e = $('camerr'); if (e) { e.textContent = m; show(e, true); } };
addEventListener('wantcamera', () => { if (state === 'idle') begin(); });
addEventListener('screen', (e) => { if (!$('live').hidden) stop(); if (e.detail === 'ready') { if (state === 'idle') begin(); ready(); } });
(async () => { try { tts = window.claude ? await claude.use('tts') : null; } catch (e) { tts = null; } })();
function say(t) { if (!voice) return; try { if (tts) { const p = tts.speak(t, { rate: 1.05 }); if (p && p.catch) p.catch(() => {}); return; } if (window.speechSynthesis) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.rate = 1.05; speechSynthesis.speak(u); } } catch (e) { /* silent is fine, the words are on screen */ } }

// ------------------------------------------------ start and stop
const waiting = (on) => { try { if (on) localStorage.setItem('gymapp-camera', JSON.stringify({ t: Date.now(), mode: ui.mode })); else localStorage.removeItem('gymapp-camera'); } catch (e) { /* not kept */ } }; // allowing the camera can reload the page
async function camera() {
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
  $('v').srcObject = stream; $('live').classList.toggle('flip', facing === 'user'); await $('v').play();
}
function open(kind) { s = new Engine.Session(model); log = []; marks = []; trail = []; pace = []; far = 0; warned = false; lastT = -1; eyeT = -9; base = performance.now(); src = kind; stats = { f: 0, t0: performance.now() }; $('live').classList.toggle('file', kind === 'video'); show($('live'), true); show($('turn'), kind !== 'video'); setName(null); show($('cue'), false); show($('ask'), false); $('chips').replaceChildren(); cancelAnimationFrame(raf); loop(); }
document.addEventListener('click', async (e) => { if (!e.target.closest('#go')) return; if (state === 'failed') { show($('camerr'), false); begin().catch(() => {}); ready(); return; } if (state !== 'ready') return; show($('camerr'), false); say('Ready'); waiting(true);
  try { await camera(); waiting(false); open(ui.mode === 'cup' ? 'cup' : 'ex'); } catch (x) { const none = x.name === 'NotFoundError'; if (none) waiting(false); fail(none ? 'No camera was found on this device.' : 'The camera is not open to this page yet. If you just allowed it, tap Start camera again. If not, allow the camera for this site in your browser settings.'); show($('native'), ui.mode !== 'cup'); } });
document.addEventListener('change', async (e) => { if (e.target.id !== 'file' && e.target.id !== 'shoot') return; const f = e.target.files[0]; if (!f) return; ui.mode = 'ex'; say('Ready'); if (state !== 'ready') App.go('ready');
  try { await begin(); if (fileUrl) URL.revokeObjectURL(fileUrl); fileUrl = URL.createObjectURL(f); const v = $('v'); v.srcObject = null; $('live').classList.remove('flip'); v.src = fileUrl; v.onended = () => { if (src === 'video' && !$('live').hidden) finish(); }; await v.play(); open('video'); } catch (x) { if (App.at !== 'ready') App.go('ready'); setTimeout(() => fail('This video could not be played. Try an MP4 or MOV from your gallery.'), 60); } });
$('turn').onclick = async () => { facing = facing === 'user' ? 'environment' : 'user'; try { await camera(); s = new Engine.Session(model); marks = []; setName(null); } catch (e) { /* keep the old one */ } };
$('voice').onclick = () => { voice = !voice; $('voice').textContent = voice ? 'Voice on' : 'Voice off'; $('voice').setAttribute('aria-pressed', voice); if (!voice && window.speechSynthesis) speechSynthesis.cancel(); };
$('end').onclick = finish;
function stop() { cancelAnimationFrame(raf); if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; $('v').pause(); show($('live'), false); show($('picker'), false); }

// ------------------------------------------------ the marks of this set
const grade = (r, all, name) => Grade(s, r, all, name);
function score() { // reps can be recounted as more is seen, so the marks follow the reps
  if (!s.reps || Engine.MOVES[s.name].hold) return []; const R = s.reps.reps, old = marks; marks = R.filter((r) => r.closed || r.a == null).map((r) => { const q = old.find((m) => Math.abs(m.t - r.tTop) < .35 && m.name === s.name); return q && (q.done || r.a == null) ? q : r.a == null ? { t: r.tTop, v: 85, name: s.name, done: true } : { t: r.tTop, v: grade(r, R, s.name), name: s.name, done: lastT - r.t1 > 1.5 && R.length > 2 }; }); return marks; }

// ------------------------------------------------ every frame
function torso(p) { // colour of the top, to tell people apart
  const P = [11, 12, 24, 23].map((i) => [p[i].x * small.width, p[i].y * small.height]), x0 = Math.max(0, Math.min(...P.map((q) => q[0]))) | 0, x1 = Math.min(small.width, Math.max(...P.map((q) => q[0]))) | 0, y0 = Math.max(0, Math.min(...P.map((q) => q[1]))) | 0, y1 = Math.min(small.height, Math.max(...P.map((q) => q[1]))) | 0, h = new Array(24).fill(0);
  if (x1 - x0 < 2 || y1 - y0 < 2) return h; const d = sg.getImageData(x0, y0, x1 - x0, y1 - y0).data; let n = 0;
  for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), c = mx - mn; let q = 0; if (c) q = mx === r ? ((g - b) / c + 6) % 6 : mx === g ? (b - r) / c + 2 : (r - g) / c + 4; const sat = mx ? c / mx : 0; h[Math.min(11, q * 2 | 0)] += sat; h[12 + Math.min(11, mx / 256 * 12 | 0)]++; n += sat + 1; }
  return h.map((v) => v / (n || 1)); }
function loop() { raf = requestAnimationFrame(loop); const v = $('v'); if (v.readyState < 2 || !v.videoWidth) return; const t = src === 'video' ? v.currentTime : (performance.now() - base) / 1000; if (t - lastT < .045) return; lastT = t;
  const k = 192 / Math.max(v.videoWidth, v.videoHeight); small.width = v.videoWidth * k; small.height = v.videoHeight * k; sg.drawImage(v, 0, 0, small.width, small.height);
  const w0 = performance.now(); let r; try { r = lm.detectForVideo(v, performance.now()); } catch (e) { console.error(e); return; } stats.f++; pace.push(performance.now() - w0); if (pace.length === 12 && chip === 'GPU' && pace.slice(4).reduce((a, b) => a + b, 0) / 8 > 90) spare();
  const f = { t, aspect: v.videoWidth / v.videoHeight, poses: r.landmarks.map((l, i) => ({ lm: l.map((q) => [q.x, q.y, q.z, q.visibility ?? 1]), wl: r.worldLandmarks[i].map((q) => [q.x, q.y, q.z]), hist: torso(l) })) };
  if (eye && s.id0 && t - eyeT > .8) { eyeT = t; const [x0, y0, x1, y1] = Engine.around(s.id0, f.aspect), W = v.videoWidth, H = v.videoHeight; qg.drawImage(v, x0 * W, y0 * H, Math.max(8, (x1 - x0) * W), Math.max(8, (y1 - y0) * H), 0, 0, 224, 224); try { f.img = Array.from(eye.embed(sq).embeddings[0].floatEmbedding); } catch (e) { eye = null; } }
  const o = s.push(f); s.id0 = o.pose ? o.pose.lm : s.id0; paint(o, t); draw(o); }
let shown = null, told = 0, far = 0, warned = false; // far counts pictures where part of the body is missing
 const SHOW = [[['deadlift', 'romanian deadlift', 'hip thrust', 'leg raises', 'sit-up', 'squat', 'leg extension'], [2, 1]], [['lateral raise', 'front raise', 'jumping jack', 'chest fly machine', 'shoulder press', 'lat pulldown', 'pull up'], [0, 3]]], pair = (n) => (SHOW.find((q) => q[0].includes(n)) || [0, [0, 1]])[1], JOINT = ['Elbow', 'Knee', 'Hip', 'Shoulder'], inCup = (n) => Data.gym(Data.me().gym).ex.includes(n);
function setName(n) { shown = n; told = 0; $('name').textContent = n ? cap(n) : 'Start lifting'; $('name').disabled = !n || src === 'cup'; show($('n'), !!n); show($('nl'), !!n); $('n').textContent = '0'; show($('sc'), false); show($('scl'), false); }
function paint(o, t) {
  if (o.pose) { const p = o.pose.lm, low = (a, b) => Math.max(p[a][3], p[b][3]) < .5; if (low(23, 24) || low(13, 14) || low(11, 12) || low(25, 26)) far += 1; else far = Math.max(0, far - 2); if (far === 25 && !warned) { warned = true; say('Step back, I need to see all of you'); } }
  $('st').textContent = far > 25 ? 'Step back, not all of you is in view' : o.state === 'looking' ? 'Looking for you' : o.state === 'covered' ? 'You are covered, counting paused' : o.others ? `Following you, ignoring ${o.others}` : 'Following you';
  if (o.name !== shown) { setName(o.name); if (o.name) say(cap(o.name) + (src === 'cup' && !inCup(o.name) ? ', not in this month’s tournament' : '')); }
  if (o.name) { const hold = Engine.MOVES[o.name].hold, n = hold ? Math.round(o.hold) : o.count; if ($('n').textContent !== String(n)) $('n').textContent = n; $('nl').textContent = hold ? 'seconds' : n === 1 ? 'rep' : 'reps';
    const M = score(), cup = src === 'cup', open = !cup || inCup(o.name), key = M.map((m) => m.v).join();
    if (key !== $('chips').dataset.k) { $('chips').dataset.k = key; $('chips').replaceChildren(...(open ? M.slice(-8) : []).map((m) => { const i = document.createElement('i'); i.textContent = cup ? (Data.pts(m.v) ? '+' + Data.pts(m.v) : 0) : m.v; if (m.v < 80) i.className = 'bad'; return i; })); if (M.length) { $('sc').textContent = !open ? '0' : cup ? '+' + Math.min(Data.CAP - Data.usedToday(Data.me().email, o.name), M.reduce((a, m) => a + Data.pts(m.v), 0)) : M[M.length - 1].v; $('scl').textContent = !open ? 'not in this month’s tournament' : cup ? 'points' : 'last rep'; show($('sc'), true); show($('scl'), true); } } }
  if (o.rep && !o.cue && o.count > told) { told = o.count; say(String(told)); }
  if (o.cue) { const c = $('cue'); c.firstElementChild.textContent = o.cue.say; c.lastElementChild.textContent = o.cue.show; show(c, true); cueT = t; say(o.cue.say); log.push(o.cue.say); } else if (!$('cue').hidden && t - cueT > 4) show($('cue'), false);
  const box = $('ask'); if (o.ask && !o.name) { const key = o.ask.join(); if (box.dataset.k !== key) { box.dataset.k = key; box.lastElementChild.replaceChildren(...o.ask.map((n) => { const b = document.createElement('button'); b.textContent = cap(n); b.onclick = () => { s.setName(n); show(box, false); }; return b; })); } show(box, true); } else show(box, false);
  if (o.m) { const v = o.m.x, [a, b] = pair(o.name); if (trail.k !== a + b * 9) { trail = []; trail.k = a + b * 9; } trail.push([t, v[a], v[b]]); while (trail[0][0] < t - 10) trail.shift(); $('m1').textContent = Math.round(v[a]) + '°'; $('m2').textContent = Math.round(v[b]) + '°'; $('l1').textContent = JOINT[a]; $('l2').textContent = JOINT[b]; if (stats.f % 2) { graph($('g1'), 1, t); graph($('g2'), 2, t); } }
}
function graph(c, k, t) { const W = c.clientWidth, H = c.clientHeight, z = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(W * z)) { c.width = Math.round(W * z); c.height = Math.round(H * z); } const g = c.getContext('2d'); g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, W, H); const X = (q) => (1 - (t - q) / 10) * (W - 6), Y = (v) => 4 + (180 - Math.max(20, Math.min(180, v))) / 160 * (H - 8); g.strokeStyle = '#F1F4EE'; g.lineWidth = 2; g.lineJoin = 'round'; g.beginPath(); trail.forEach((q, i) => i && q[0] - trail[i - 1][0] < .6 ? g.lineTo(X(q[0]), Y(q[k])) : g.moveTo(X(q[0]), Y(q[k]))); g.stroke(); const e = trail[trail.length - 1]; g.fillStyle = '#F1F4EE'; g.beginPath(); g.arc(X(e[0]), Y(e[k]), 3.5, 0, 7); g.fill(); }
const BONES = [[11, 13], [13, 15], [12, 14], [14, 16], [11, 12], [23, 24], [11, 23], [12, 24], [23, 25], [25, 27], [24, 26], [26, 28]], DOTS = [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28];
function fit() { const v = $('v'), c = $('c'), W = c.clientWidth, H = c.clientHeight, fn = src === 'video' ? Math.min : Math.max, z = fn(W / v.videoWidth, H / v.videoHeight), w = v.videoWidth * z, h = v.videoHeight * z, fl = src !== 'video' && facing === 'user'; return { W, H, X: (x) => { const q = (W - w) / 2 + x * w; return fl ? W - q : q; }, Y: (y) => (H - h) / 2 + y * h, inv: (x, y) => [((fl ? W - x : x) - (W - w) / 2) / w, (y - (H - h) / 2) / h], u: Math.max(3, Math.min(W, H) / 130) }; }
function draw(o) { const c = $('c'), k = Math.min(2, devicePixelRatio || 1), m = fit(); if (c.width !== Math.round(m.W * k)) c.width = Math.round(m.W * k); if (c.height !== Math.round(m.H * k)) c.height = Math.round(m.H * k); const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, m.W, m.H); if (!o.pose) return;
  const p = o.pose.lm, hot = !$('cue').hidden; g.lineCap = 'round'; for (const [w, col] of [[m.u * 2.1, '#0A201C88'], [m.u, hot ? '#FFC42E' : '#F1F4EE']]) { g.lineWidth = w; g.strokeStyle = col; for (const [a, b] of BONES) { if (Math.min(p[a][3], p[b][3]) < .35) continue; g.beginPath(); g.moveTo(m.X(p[a][0]), m.Y(p[a][1])); g.lineTo(m.X(p[b][0]), m.Y(p[b][1])); g.stroke(); } }
  for (const i of DOTS) { if (p[i][3] < .35) continue; g.beginPath(); g.arc(m.X(p[i][0]), m.Y(p[i][1]), m.u * 1.25, 0, 7); g.fillStyle = '#0F2B26'; g.fill(); g.lineWidth = m.u * .7; g.strokeStyle = '#F1F4EE'; g.stroke(); } }
$('c').onclick = (e) => { const [x, y] = fit().inv(e.clientX, e.clientY); if (s && s.tr.tracks.length > 1 && s.choose(x, y, $('v').videoWidth / $('v').videoHeight)) { marks = []; setName(null); } };
$('name').onclick = () => show($('picker'), true);
$('opts').replaceChildren(...Object.keys(Engine.MOVES).map((n) => { const b = document.createElement('button'); b.className = 'quiet'; b.textContent = cap(n); b.onclick = () => { s.setName(n); marks = []; setName(n); show($('picker'), false); }; return b; }));

// ------------------------------------------------ the set is over: save it and show the result
function finish() { const hold = s.name && Engine.MOVES[s.name].hold, M = s.name ? score() : [], n = hold ? Math.round(s.holdT) : s.reps ? s.reps.reps.length : 0, last = s.reps && s.reps.reps[n - 1]; stop();
  let v = M.map((m) => m.v); if (!hold && last && v.length < n) v.push(grade(last, s.reps.reps, s.name)); // the last rep may still be open when the set ends
  const info = `Source ${src}, ${chip}, ${(stats.f / Math.max(1, (performance.now() - stats.t0) / 1000)).toFixed(0)} pictures a second, others in view ${s.tr.next - 2 > 0 ? 'yes' : 'no'}.`;
  ui.last = s.name && n ? Data.addSet({ ex: s.name, n, scores: v.slice(0, n), src, said: log.slice(), hold: hold ? n : 0 }) : { ex: null, n: 0, s: [], src, said: [] }; ui.last.info = info; if (ui.last.ex) ui.ex = ui.last.ex; App.go('result'); }
window.__s = () => s; window.__m = () => ({ state, marks, chip });
if (App.at === 'ready' || (Data.me() || {}).role === 'member') begin(); ready();
