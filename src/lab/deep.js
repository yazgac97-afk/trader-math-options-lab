// Teaching notes per topic: { a: guiding question, o: second way, c: check, r: [[front, back]…] }
import { D1 } from './deep1.js'; import { D2, D3 } from './deep2.js'; import { D4, D5 } from './deep3.js'; import { byId } from './skills.js';
export const DEEP = {}; for (const l of (D1 + D2 + D3 + D4 + D5).split('\n')) { const x = l.split('|'); if (x.length < 7) continue; const p = (i) => [x[i], x[i + 1] || x[i]]; const o = { a: p(1), o: p(3), c: p(5), r: [] }; for (let i = 7; i + 3 < x.length; i += 4) o.r.push([p(i), p(i + 2)]); DEEP[x[0]] = o; }
export const RULES = Object.entries(DEEP).flatMap(([id, d]) => (byId[id] ? d.r.map(([f, b], i) => ({ k: `r:${id}:${i}`, id, ac: byId[id].ac, f, b })) : [])); export const rulesOf = (id) => RULES.filter((x) => x.id === id);
