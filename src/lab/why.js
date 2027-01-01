// "Why is it true?" and an example that sticks, for every topic.
import { W1 } from './why1.js'; import { W2 } from './why2.js'; import { W3 } from './why3.js';
export const WHY = {}; for (const l of (W1 + W2 + W3).split('\n')) { const x = l.split('|'); if (x.length < 5) continue; WHY[x[0]] = { w: [x[1], x[2]], e: [x[3], x[4]], c: x.slice(5).filter(Boolean) }; }
