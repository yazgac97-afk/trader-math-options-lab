// What you know and how it grows: counted from the answers that are kept anyway. Nothing here asks anything new.
import { store } from '../core.js'; import * as Dn from '../lab/done.js'; import * as Q from './q.js';
const D = 864e5; const lv = (o) => (o ? o[2] : -1);
/** how much of a lesson's questions you know (0..1): answered right at least once and not missed since */
export const pct = (uid) => { const k = Q.known(uid); return k.n ? k.ok / k.n : 0; };
/** one signal: 0 not met · 1 met · 2 known (two kinds of question right) · 3 firm (right again after days) */
const parts = (id) => ['m', 'd', 'c', 'y', 'f', 'e', 'n', 'k'].map((x) => `s:${id}:${x}`);
export function sig(id, a = Q.stats()) { const l = parts(id).map((k) => lv(a[k])).filter((x) => x >= 0), ok = l.filter((x) => x >= 1).length; return !l.length ? 0 : ok >= 3 && l.filter((x) => x >= 3).length >= 2 ? 3 : ok >= 2 ? 2 : 1; }
/** one trick or lesson point */
export const trick = (n, a = Q.stats()) => { const l = [a[`t:${n}:w`], a[`t:${n}:n`], a[`t:${n}:s`]].map(lv).filter((x) => x >= 0); return !l.length ? 0 : l.every((x) => x >= 3) && l.length >= 2 ? 3 : l.some((x) => x >= 1) ? 2 : 1; };
export const point = (id, i, a = Q.stats()) => { const l = [a[`l:${id}:${i}:d`], a[`l:${id}:${i}:t`]].map(lv).filter((x) => x >= 0); return !l.length ? 0 : l.every((x) => x >= 3) && l.length === 2 ? 3 : l.some((x) => x >= 1) ? 2 : 1; };
/** the pieces of a lesson with their state */
export function pieces(uid) { const [k, id] = uid.split(':'), a = Q.stats(); if (k === 'r') return Q.reg(id).s.map((s) => ({ id: s.id, n: s.n, st: sig(s.id, a) })); if (k === 'p') return Q.partTr(+id).map((t) => ({ id: t[0], n: Q.trName(t), st: trick(t[0], a) })); return Q.les(id).p.map((p, i) => ({ id: i, n: p.t, st: point(id, i, a) })); }
export function totals(a = Q.stats()) { const S = Object.keys(Q.SIG).map((id) => sig(id, a)), T = Q.TR.map((t) => trick(t[0], a)); const c = Object.entries(a).filter(([k]) => k[0] === 'k'); return { sig: S.filter((x) => x >= 2).length, sigN: S.length, firm: S.filter((x) => x === 3).length, tr: T.filter((x) => x >= 2).length, trN: T.length, les: Q.ORDER.filter((u) => Dn.get(u)).length, lesN: Q.ORDER.length, card: c.filter(([, o]) => o[2] >= 1).length, keys: Object.entries(a).filter(([k, o]) => k[0] !== 'k' && k[0] !== 'o' && o[2] >= 1).length }; }
/** a line per day: [known questions, known signals, finished lessons]. Days before this version are worked out from the dates that were kept */
export function snap() { const H = store.get('lab.hist', null) || first(), t = totals(); H[Q.day()] = [t.keys, t.sig, t.les]; const ks = Object.keys(H).sort(); for (const k of ks.slice(0, -400)) delete H[k]; store.set('lab.hist', H); return H; }
function first() { const a = Q.stats(), d = store.get('lab.days', {}), H = {}, now = Date.now(); const ks = Object.entries(a).filter(([k, o]) => k[0] !== 'k' && k[0] !== 'o' && o[2] >= 1).map(([k, o]) => [k, Q.day(o[4])]), dn = Object.values(Dn.all()).map((o) => Q.day(o.f)); const days = [...new Set([...Object.keys(d), ...ks.map((x) => x[1]), ...dn])].filter((x) => x < Q.day(now)).sort(); for (const day of days) { const l = ks.filter((x) => x[1] <= day).map((x) => x[0]), by = {}; for (const k of l) if (k[0] === 's') { const id = k.split(':')[1]; by[id] = (by[id] || 0) + 1; } H[day] = [l.length, Object.values(by).filter((n) => n >= 2).length, dn.filter((x) => x <= day).length]; } return H; }
/** answers of a week: 0 = the last seven days, 1 = the seven before */
export function week(k = 0) { const d = store.get('lab.days', {}); let n = 0, ok = 0, days = 0; for (let i = k * 7; i < k * 7 + 7; i++) { const x = d[Q.day(Date.now() - i * D)]; if (x) { n += x[0]; ok += x[1]; days++; } } return { n, ok, days, p: n ? ok / n : 0 }; }
export function streak() { const d = store.get('lab.days', {}), on = (i) => d[Q.day(Date.now() - i * D)]; let n = 0; for (let i = on(0) ? 0 : 1; on(i); i++) n++; return n; }
export function best() { const d = Object.keys(store.get('lab.days', {})).sort(); let b = 0, c = 0, p = null; for (const x of d) { const t = Date.parse(x + 'T12:00'); c = p !== null && Math.round((t - p) / D) === 1 ? c + 1 : 1; p = t; b = Math.max(b, c); } return b; }
/** growth since a day some time ago */
export function since(days) { const H = store.get('lab.hist', {}), key = Q.day(Date.now() - days * D); const k = Object.keys(H).filter((x) => x <= key).sort().at(-1); const now = H[Q.day()] || [0, 0, 0], old = k ? H[k] : [0, 0, 0]; return now.map((x, i) => x - old[i]); }
/** lessons that are fading: known once, due again */
export const fading = () => { const m = {}; for (const k of Q.due()) { const q = k.split(':'); const u = q[0] === 's' ? 'r:' + Q.SIG[q[1]]?.reg : q[0] === 'l' ? 'l:' + q[1] : q[0] === 't' ? 'p:' + Q.partOf(+q[1]) : null; if (u) m[u] = (m[u] || 0) + 1; } return Object.entries(m).sort((a, b) => b[1] - a[1]); };
const M = [['sig', [1, 10, 25, 50, 75, 98]], ['tr', [1, 10, 30, 60, 92]], ['les', [1, 5, 10, 25, 40, 51, 63]], ['streak', [3, 7, 14, 30, 60]]];
export function stones() { const t = totals(), v = { sig: t.sig, tr: t.tr, les: t.les, streak: best() }; return M.map(([k, l]) => { const next = l.find((x) => x > v[k]); return { k, v: v[k], next: next ?? null, last: [...l].reverse().find((x) => x <= v[k]) || 0, got: l.filter((x) => x <= v[k]).length, n: l.length }; }); }
