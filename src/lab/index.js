// Lab entry: routes, context for the AI coach, palette items
import { L, LL } from '../core.js';
import { SK, AC } from './skills.js';
import * as Pg from './pages.js';
import { init as initRun, runner, start } from './run.js';
import { calc, position, hedge, table, initTools } from './tools.js';
import { REVERSE } from './extra.js';
import { atlas, dirty, initAtlas } from './atlas.js';
import { rules, initRules } from './rules.js';
import * as Ln from './learn.js';
import { chapOf } from './path.js';
import * as Co from './coach.js'; import { setAiKit } from '../ai.js';
export { LAB_CSS } from './css.js';
export { mergeLab } from './merge.js';
let ctx = null; export const labCtx = () => (ctx ? ctx() : null);
export function initLab(d) { const g = { ...d, REVERSE, setLabCtx: (f) => { ctx = f; } }; initRun(g); Pg.initPages(g); initTools(g); initAtlas(g); Ln.initLearn(g); initRules(g); Co.initCoach(g); let gd; setAiKit({ tools: Co.TOOLS, guide: () => (gd ??= Co.GUIDE()), run: Co.run, card: Co.card, waiting: Co.waiting, starters: Co.starters }); }
export function labRoute(path, q) { if (!/^#\/lab(\/|$)/.test(path)) return null; ctx = null; const [, , a, b] = path.split('/'); return ({ a: () => { const s = SK.find((x) => x.ac === b); return Ln.chapter(s ? chapOf(s.id).id : 'c1'); }, c: () => Ln.chapter(b), s: () => Ln.lesson(b, q || {}), work: () => Ln.work(Pg.startPlan, Pg.aiPlan), tools: Ln.toolsHub, run: runner, plan: Pg.plan, interview: Pg.interview, mistakes: Pg.mistakes, progress: Pg.progress, flash: () => rules('cards'), library: () => rules('form'), terms: () => rules('terms'), settings: Pg.settings, ref: Pg.refPage, greeks: () => atlas(b), dirty, rules: () => rules(), table, calc, position: () => position(q), hedge }[a] || Ln.home)(); }
export const labLabel = (hs) => { const p = hs.split('?')[0]; const [, , a, b] = p.split('/'); if (a === 's') { const s = SK.find((x) => x.id === b); if (s) return LL(s.n); } if (a === 'a') { const g = AC.find((x) => x[0] === b); if (g) return LL(g[1]); } if (a === 'run') return L('Lab session', 'Laboratuvar oturumu'); const i = labItems(() => {}).slice(0, 18).find((x) => x.p === p); return i ? i.t : L('Options and probability lab', 'Opsiyon ve olasılık laboratuvarı'); };
export const labItems = (go) => [['#/lab', ['Learn', 'Öğren']], ['#/lab/work', ['Practise', 'Çalış']], ['#/lab/tools', ['Tools', 'Araçlar']], ['#/lab/terms', ['Glossary', 'Terimler']], ['#/lab/plan', ['Build a session', 'Oturum kur']], ['#/lab/calc', ['Option calculator', 'Opsiyon hesaplayıcı']], ['#/lab/position', ['Position builder', 'Pozisyon kurucu']], ['#/lab/hedge', ['Hedge simulator', 'Hedge simülatörü']], ['#/lab/table', ['Card table', 'Kart masası']], ['#/lab/interview', ['Interview cases', 'Mülakat vakaları']], ['#/lab/mistakes', ['Mistakes', 'Hatalar']], ['#/lab/progress', ['Progress', 'İlerleme']], ['#/lab/library', ['Formulas', 'Formüller']], ['#/lab/greeks', ['Greek atlas', 'Greek Atlası']], ['#/lab/dirty', ['Quick formulas', 'Pratik formüller']], ['#/lab/rules', ['Rules', 'Kurallar']], ['#/lab/ref', ['360 reference questions', '360 referans soru']], ['#/lab/settings', ['Settings', 'Ayarlar']]].map(([p, t]) => ({ p, t: LL(t), s: L('page', 'sayfa'), k: t.join(' ').toLowerCase(), run: () => go(p) })).concat(SK.map((s) => ({ t: LL(s.n), s: LL(chapOf(s.id).n), k: (s.n.join(' ') + ' ' + s.id).toLowerCase(), run: () => go('#/lab/s/' + s.id) })), SK.map((s) => ({ t: L('Drill: ', 'Çalış: ') + LL(s.n), s: L('10 questions', '10 soru'), k: ('drill çalış ' + s.n.join(' ')).toLowerCase(), run: () => start({ mode: 'free', ids: [s.id], n: 10, name: LL(s.n), back: '#/lab/s/' + s.id }) })));
