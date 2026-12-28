// The app is written in English. This file shows it in the member's language and speaks it too.
// Every text is looked up in words.js as it appears on the page, so the screens themselves stay simple.
{
const KEY = 'gymapp-lang', ALL = { en: 'English', gu: 'ગુજરાતી', hi: 'हिन्दी' }, LOC = { en: 'en-IN', hi: 'hi-IN', gu: 'gu-IN' }, NUM = '(\\d+(?:,\\d+)*(?:\\.\\d+)?)', num = new RegExp(NUM, 'g');
let on = null; try { on = localStorage.getItem(KEY); } catch (e) { /* not kept */ } if (!ALL[on]) on = null;
const exact = { hi: new Map(), gu: new Map() }, shapes = []; // shapes: the phrases with a name in them, the most specific first
for (const l of WORDS.split('\n')) { if (!l) continue; const [k, hi, gu] = l.split('|'); if (k.includes('{}')) shapes.push({ re: new RegExp('^' + k.split(/(#|\{\})/).map((p) => p === '#' ? NUM : p === '{}' ? (k.includes(':') ? '(.+?)' : '([^,]+?)') : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$', 'i'), size: k.replace(/#|\{\}/g, '').length, hi, gu }); else { exact.hi.set(k, hi); exact.gu.set(k, gu); } }
shapes.sort((a, b) => b.size - a.size);
const fill = (t, v) => t.replace(/\$(\d)/g, (_, i) => v[i - 1] ?? ''), end = { hi: '।', gu: '.' };
// one phrase in the chosen language, or null when it is not a phrase of ours
function find(s, L) {
  const low = s.toLowerCase(), hit = exact[L].get(low); if (hit != null) return hit;
  const v = [], k = low.replace(num, (n) => { v.push(n); return '#'; }); if (v.length && exact[L].has(k)) return fill(exact[L].get(k), v);
  for (const p of shapes) { const m = s.match(p.re); if (m) return fill(p[L], m.slice(1).map((x) => /^[\d.,]+$/.test(x) ? x : word(x, L))); }
  return null;
}
const stop = (s, L) => { const r = s.endsWith('.') ? find(s.slice(0, -1), L) : null; return r == null ? null : r + end[L]; };
// a longer line is taken apart: into sentences, then at colons, then at commas
const CUTS = ['. ', ': ', ', '];
function word(s, L, k = 0) { const r = find(s, L) ?? stop(s, L); if (r != null) return r; for (; k < CUTS.length; k++) { const a = s.split(CUTS[k]); if (a.length > 1) return a.map((x, i) => { const last = i === a.length - 1, q = k || last ? x : x + '.'; return word(q, L, k + 1) + (last ? '' : k ? CUTS[k] : ' '); }).join(''); } return s; }
const kept = new Map();
function t(s) { if (!on || on === 'en' || s == null || !/[a-z]/i.test(s)) return s; const k = on + s, was = kept.get(k); if (was != null) return was; const m = String(s).match(/^(\s*)([\s\S]*?)(\s*)$/), r = m[1] + word(m[2].replace(/\s+/g, ' '), on) + m[3]; if (kept.size > 4000) kept.clear(); kept.set(k, r); return r; }

// ------------------------------------------------ the page: each text remembers its English, so the language can change back
const texts = new WeakMap(), attrs = new WeakMap(), NAMES = ['aria-label', 'data-tip', 'placeholder', 'alt'], skip = (e) => !e || e.closest('script,style,[translate="no"]');
function text(n) { const w = texts.get(n); if (w && w.out === n.data && w.on === on) return; const src = w && w.out === n.data ? w.src : n.data; if (!/[a-z]/i.test(src) || skip(n.parentElement) || n.parentElement.tagName === 'TEXTAREA') return; const out = t(src); texts.set(n, { src, out, on }); if (out !== n.data) n.data = out; }
function attr(e) { for (const a of NAMES) { const v = e.getAttribute(a); if (!v || skip(e)) continue; const all = attrs.get(e) || {}, w = all[a], src = w && w.out === v ? w.src : v, out = t(src); all[a] = { src, out }; attrs.set(e, all); if (out !== v) e.setAttribute(a, out); } }
function page(root) { if (root.nodeType === 3) return text(root); if (root.nodeType !== 1) return; attr(root); const w = document.createTreeWalker(root, 5); while (w.nextNode()) w.currentNode.nodeType === 3 ? text(w.currentNode) : attr(w.currentNode); }
new MutationObserver((list) => { if (!on) return; for (const m of list) { if (m.type === 'childList') m.addedNodes.forEach(page); else if (m.type === 'characterData') text(m.target); else attr(m.target); } }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: NAMES });
function set(l) { on = l; try { localStorage.setItem(KEY, l); } catch (e) { /* only for this visit */ } document.documentElement.lang = l; page(document.body); }
document.documentElement.lang = on || 'en'; page(document.body);

// ------------------------------------------------ the voice
const GU = ' એક બે ત્રણ ચાર પાંચ છ સાત આઠ નવ દસ અગિયાર બાર તેર ચૌદ પંદર સોળ સત્તર અઢાર ઓગણીસ વીસ એકવીસ બાવીસ ત્રેવીસ ચોવીસ પચ્ચીસ છવ્વીસ સત્તાવીસ અઠ્ઠાવીસ ઓગણત્રીસ ત્રીસ'.split(' ');
const voices = () => { try { return speechSynthesis.getVoices(); } catch (e) { return []; } }; voices();
// what to say and with which voice. iPhones may have no Gujarati voice: then the Hindi voice reads the same sounds in its own letters
function speech(s) {
  if (!on || on === 'en') return { text: s, lang: 'en-IN' }; let out = t(s); const V = voices(), has = (l) => V.find((v) => v.lang.toLowerCase().startsWith(l));
  if (on === 'hi') return V.length && !has('hi') ? { text: s, lang: 'en-IN' } : { text: out, lang: 'hi-IN', voice: has('hi') };
  if (/^\d+$/.test(out) && GU[+out]) out = GU[+out]; if (has('gu')) return { text: out, lang: 'gu-IN', voice: has('gu') };
  return V.length && !has('hi') ? { text: s, lang: 'en-IN' } : { text: out.replace(/[\u0A81-\u0AEF]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x180)), lang: 'hi-IN', voice: has('hi') };
}
self.Lang = { t, set, speech, ALL, get on() { return on; }, get loc() { return LOC[on] || 'en-IN'; } };
}
