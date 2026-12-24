// writes generated lab questions as JSON for the independent Python check (test/lab_oracle.py)
import * as esbuild from 'esbuild'; import fs from 'fs';
const N = +process.argv[2] || 40; const r = await esbuild.build({ entryPoints: ['src/lab/skills.js'], bundle: true, format: 'esm', write: false }); fs.writeFileSync('/tmp/lab-skills.mjs', r.outputFiles[0].text); const { SK, make } = await import('/tmp/lab-skills.mjs');
const out = []; for (const s of SK) for (const real of [false, true]) for (let d = 1; d <= 3; d++) for (let i = 0; i < N; i++) { const q = make(s.id, 100003 * d + 7919 * i + 17, d, { real }); out.push({ id: s.id, d, q: q.q[0], tr: q.q[1], c: q.ctx?.[0], a: q.a, m: q.m, tol: q.tol, v: q.viz, opt: q.opt?.map((o) => o[0]) }); }
for (const s of SK.filter((x) => x.ac === 'cards' || x.id === 'e-dec')) for (const ace of [1, 14]) for (let d = 1; d <= 3; d++) for (let i = 0; i < N; i++) { const q = make(s.id, 55 * d + 7919 * i, d, { ace, f10: true }); out.push({ id: s.id, d, q: q.q[0], tr: q.q[1], c: q.ctx?.[0], a: q.a, tol: q.tol, v: q.viz, opt: q.opt?.map((o) => o[0]) }); }
fs.writeFileSync('/tmp/lab-q.json', JSON.stringify(out)); console.log(out.length, 'questions');
