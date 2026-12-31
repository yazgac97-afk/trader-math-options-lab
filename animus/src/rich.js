// An answer on the page: text with its sources, and the pictures the AI drew, each at its place.
import { L, h } from './core.js'; import { mdHtml, srcRow, clean } from './cite.js'; import { picCard } from './paint.js'; import { keep } from './keep.js';
export function parts(t) { const hold = []; const put = (x) => `\u0001${hold.push(x) - 1}\u0001`; return t.replace(/```[\s\S]*?(?:```|$)/g, put).replace(/\$\$[\s\S]+?\$\$/g, put).split(/\n\s*\n/).map((x) => x.replace(/\u0001(\d+)\u0001/g, (_, i) => hold[+i]).trim()).filter(Boolean); }
const made = new WeakMap(); export const picOf = (x) => { const m = /^⟦p(\d+)⟧$/.exec(x); return m ? +m[1] : 0; };
export const keepPic = (name, input) => keep({ title: input.title, t: input.note || '', pics: [{ name, input }] });
/** one picture card; kept while the text around it is still being written */
export function pic(p, ask, fresh) { if (!p) return null; if (!fresh && made.has(p.input)) return made.get(p.input); const e = picCard(p.name, p.input, { ask: ask && ((v) => ask(v, p)), keep: keepPic }); if (!fresh) made.set(p.input, e); return e; }
export const rich = (t, { src, pics = [], ask, fresh } = {}) => parts(t).map((x) => { const n = picOf(x); return n ? pic(pics[n - 1], ask, fresh) : h('div', { html: mdHtml(x, src) }); }).filter(Boolean);
/** for a sheet or a copy: everything fresh, with its sources */
export const whole = (o) => [...rich(o.t, { ...o, fresh: true }), srcRow(o.src)].filter(Boolean);
/** what goes back to the AI when only text is kept: a picture becomes its own description */
export const plain = (t, pics = []) => clean(t.replace(/⟦p(\d+)⟧/g, (_, n) => { const p = pics[n - 1]; return p ? `[You drew this with ${p.name}: ${JSON.stringify(p.input).slice(0, 3500)}]` : ''; }));
export const doingText = (d) => (!d ? '' : d.n === 'web_search' ? L('Searching the internet', 'İnternette arıyor') + (d.q ? ': ' + d.q.slice(0, 80) : '') + '…' : d.n === 'web_fetch' ? L('Reading the page', 'Sayfayı okuyor') + '…' : d.n === 'read' ? L('Reading what it found', 'Bulduklarını okuyor') + '…' : /^draw_/.test(d.n) ? L('Drawing the picture', 'Resim çiziliyor') + '…' : '');
/** a small field with a send button */
export function askLine(ph, go, cls = '') { const inp = h('input.inp', { type: 'text', placeholder: ph, 'aria-label': ph.replace('…', ''), autocomplete: 'off', onkeydown: (e) => { e.stopPropagation(); if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); f(); } } }); const f = () => { const v = inp.value.trim(); if (v && go(v) !== false) inp.value = ''; }; return h('div.tk-ask' + cls, { 'data-nocopy': '1' }, inp, h('button.tk-go', { type: 'button', 'aria-label': L('Ask', 'Sor'), onclick: f }, '➤')); }
export const nextRow = (l, go) => (l?.length ? h('div.nxt', { 'data-nocopy': '1' }, l.map((q) => h('button.pill', { type: 'button', onclick: () => go(q) }, q))) : null);
export const RICH_CSS = `.nxt{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.nxt .pill{min-height:38px;padding:7px 14px;border:1px solid var(--bd2);border-radius:14px;background:var(--pn);color:var(--tx);font:500 14.5px/1.35 var(--sans);text-align:left;cursor:pointer;white-space:normal}.nxt .pill:hover{border-color:var(--acc);color:var(--acc)}.doing{color:var(--dim);font-size:15px;margin:4px 0;overflow-wrap:anywhere}`;
