// Reads the knowledge blocks of the product lab.
import K1 from './pk1.js'; import K2 from './pk2.js';
const two = (l) => { const i = l.indexOf('¦'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; };
export const GK = {}, PK = {}; let c = null;
for (const l of (K1 + K2).split('\n')) { if (!l.trim()) continue; const k = l[0], b = l.slice(1).trim();
  if (k === '%') c = GK[b] = { step: [] }; else if (k === '@') c = PK[b] = { step: [], use: [], q: [] }; else if (k === '~') c.step.push(two(b)); else if (k === '>') c.use.push(two(b)); else if (k === '!') c.trap = two(b); else if (/[123]/.test(k)) c.q.push({ lv: +k, q: two(b), o: [] }); else { const q = c.q.at(-1); if (k === '+') q.o.unshift(two(b)); else if (k === '-') q.o.push(two(b)); else if (k === '=') q.why = two(b); else throw new Error('line ' + l); } }
