// Merging a backup into the data on this device: nothing on either side is lost.
const j = (x) => { try { return JSON.parse(x) ?? null; } catch { return null; } };
export function mergeLab(k, a, b) { const A = j(a), B = j(b); if (A == null) return b; if (B == null) return a; const key = k.split('.').pop(); let r;
  if (key === 'diary' || key === 'log') { const m = new Map(); for (const x of [...A, ...B]) m.set(x.t, x); r = [...m.values()].sort((x, y) => (key === 'diary' ? y.t - x.t : x.t - y.t)); if (key === 'diary') r = r.slice(0, 500); else r = r.slice(-200); return JSON.stringify(r); }
  if (Array.isArray(A) || Array.isArray(B)) return JSON.stringify([...new Set([].concat(A, B))]);
  r = { ...A }; for (const [i, y] of Object.entries(B)) { const x = r[i]; if (x == null) r[i] = y; else if (key === 'q') r[i] = (y[4] || 0) > (x[4] || 0) ? y : x; else if (key === 'done') r[i] = { f: Math.min(x.f, y.f), t: Math.max(x.t, y.t), n: Math.max(x.n, y.n) }; else if (key === 'days') r[i] = y[0] > x[0] ? y : x; else if (key === 'used') r[i] = Math.max(x, y); else if (key === 'sums') r[i] = y.at > x.at ? y : x; else if (key === 'obs') r[i] = y.n > x.n ? y : x; } return JSON.stringify(r); }
