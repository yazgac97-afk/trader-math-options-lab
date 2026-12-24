// Skill registry. A skill = lesson text + a seeded generator. Generator output:
// { q:[en,tr], a:number, u:unit, prob:bool, tol:abs tolerance, s:[[label, expression, value]…] (the last value is the answer),
//   e:[[wrong value, [en,tr] diagnosis]…], opt:[[en,tr]…] (choice; a = index), viz, m: full-model value, ctx:[en,tr] }
import * as E from './engine.js';
export const SK = []; export const byId = {};
export const P = (en, tr) => [en, tr ?? en];
export function sk(id, ac, lv, n, i, f, m, x, g, ex = {}) { const o = { id, ac, lv, n, i, f, m, x, g, ...ex }; if (byId[id]) throw new Error('dup ' + id); SK.push(o); byId[id] = o; }
export const r = (x, d = 4) => { const k = 10 ** d; return Math.round((x + Number.EPSILON * Math.sign(x)) * k) / k; };
export const n = (x, d = 4) => { if (!Number.isFinite(x)) return '∞'; let v = r(x, d); if (v === 0 && x !== 0) v = Number(x.toPrecision(3)); let s = Math.abs(v).toFixed(12).replace(/\.?0+$/, ''); if (Math.abs(v) >= 1e4) s = s.replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ','); return (v < 0 ? '−' : '') + s; };
export const pn = (x, d) => (x < 0 ? `(${n(x, d)})` : n(x, d));
export const sg = (x, d) => (x < 0 ? '−' : '+') + n(Math.abs(x), d);
export const fr = (a, b) => { const g = E.gcd(a, b) || 1; return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };
export const RK = (v) => ({ 1: 'A', 11: 'J', 12: 'Q', 13: 'K', 14: 'A' }[v] || String(v));
export const LVL = (c, a, b, d) => [a, b, d][c.d - 1];
const VER = 1; export const GEN_VERSION = VER;
// Build one question. Everything needed to rebuild it is (id, seed, d, opts).
export function make(id, seed, d = 1, opts = {}) { const s = byId[id]; const R = E.rng(seed ^ (d * 7919)); const c = { d, R, ace: opts.ace || (d === 1 ? 1 : R.pick([1, 14])), real: !!opts.real, f10: !!opts.f10 }; const q = s.g(c); q.id = id; q.seed = seed; q.d = d; q.opts = opts; q.s = (q.s || []).map(([l, x, v]) => [l, String(x).replace(/(\S) ([+−])(?=[\d(])/g, '$1 $2 ').replace(/^(\d+\/\d+) = \1$/, '$1'), v]);
  const own = q.tol != null; q.tol = q.tol ?? (q.prob ? Math.max(1e-9, Math.min(6e-4, Math.abs(q.a) * 0.03)) : q.opt ? 0 : Math.max(1e-9, Math.abs(q.a) * 0.0051 > 0.006 ? 0.0051 : Math.min(0.0051, Math.max(Math.abs(q.a) * 0.01, 1e-9))));
  if (!own && Number.isInteger(r(q.a, 9)) && !q.prob && !q.opt) q.tol = Math.min(q.tol, 0.0051);
  q.e = (q.e || []).filter(([v]) => Number.isFinite(v) && Math.abs(v - q.a) > Math.max(q.tol * 1.5, 1e-9)); return q; }
// labels used by many skills
export const T = { ans: P('Answer', 'Cevap'), tot: P('Total', 'Toplam'), fav: P('Favourable outcomes', 'Uygun sonuç sayısı'), all: P('Possible outcomes', 'Tüm sonuç sayısı'), prob: P('Probability', 'Olasılık'), comp: P('Probability of the opposite', 'Tersinin olasılığı'), root: P('√T', '√T'), tv: P('Total volatility σ√T', 'Toplam volatilite σ√T'), move: P('Movement scale Sσ√T', 'Hareket ölçeği Sσ√T'), d1: P('d₁', 'd₁'), d2: P('d₂', 'd₂'), ev: P('Expected value', 'Beklenen değer'), net: P('Net result', 'Net sonuç'), cr: P('Net premium', 'Net prim') };
export const W = { other: P('Right numbers, but this answers a different question.', 'Sayılar doğru, ama bu başka bir sorunun cevabı.'), sign: P('The size is right, the sign is reversed.', 'Büyüklük doğru, işaret ters.'), comp: P('This is the probability of the opposite event.', 'Bu, tersinin olasılığı.') };
