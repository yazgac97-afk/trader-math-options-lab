import { S, h, clear, store } from './core.js';
import { CSS } from './style.js'; import { CSS2 } from './style2.js'; import { SIMPLE_CSS } from './simplecss.js';
import { applyPrefs, useTheme, THEMES } from './prefs.js';
import { initKeys, onKey, setContext, getContext, shortcutPanel, confirmDlg, dialog } from './keys.js';
import { SNIP_CSS } from './snip.js'; import { on, applyOpts, optionsPage, OPT_CSS } from './opt.js';
import { mountAi, setAiContext, setAiKit, openAi, askAi, aiOpen, closeAi, snipToChat } from './ai.js';
import { LAB_CSS } from './lab/css.js'; import { MD_CSS } from './aimd.js';
import { initUi, route, items, AN_CSS } from './an/ui.js'; import * as Co from './an/coach.js'; import * as Q from './an/q.js';
import { initShell, sidebar, palette, closeDrawer, toggleSide, appSettings, welcome, SHELL_CSS } from './shell.js';
const BK = `.bk-c{display:grid!important;grid-template-columns:34px minmax(0,1fr);gap:14px;align-items:start;text-decoration:none;color:var(--tx);padding:16px 18px!important}.bk-c:hover b{color:var(--acc)}.bk-c b{display:block;font:500 16.5px/1.35 var(--sans)}.bk-c small{display:block;color:var(--dim);font-size:14px;margin:4px 0 6px;line-height:1.5}.bk-n{width:32px;height:32px;border-radius:50%;background:var(--pn2);color:var(--acc);display:grid;place-items:center;font:500 14.5px var(--mono)}.bk-pn{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}`;
document.head.appendChild(h('style', CSS + CSS2 + SIMPLE_CSS + LAB_CSS + SHELL_CSS + SNIP_CSS + OPT_CSS + MD_CSS + BK + AN_CSS)); document.documentElement.dataset.theme = S.theme; document.documentElement.dataset.density = S.density; if (!THEMES.some((t) => t[0] === S.theme)) useTheme('tradermath'); applyPrefs(); document.body.classList.add('simple'); applyOpts();
const app = h('div#app'); document.body.appendChild(app); let ctx = null; const cx = () => ctx?.() || null;
export function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
function render() { document.querySelectorAll('.dlg,.pal').forEach((e) => e.remove()); setContext({}); ctx = null; const path = (location.hash || '#/lab').split('?')[0]; let page; try { page = route(/^#\/lab/.test(path) ? path : '#/lab'); if (path === '#/lab/settings') page = appSettings(page); if (path === '#/lab/options') page = optionsPage(render, { nav: () => app.querySelector('.sbar')?.replaceWith(sidebar()) }); } catch (e) { console.error(e); page = h('pre.sw', String(e.stack || e)); }
  clear(app); app.append(sidebar(), h('div.shell', h('div.main', page))); window.scrollTo(0, 0); }
window.addEventListener('hashchange', render);
// Android back gesture: closes what is open, then goes one page back; false = leave the app
window.__tmBack = () => { const d = [...document.querySelectorAll('.dlg')].pop(); if (d) { const c = d.querySelector('[data-close]'); c ? c.click() : d.remove(); return true; } const p = document.querySelector('.pal'); if (p) { p.remove(); return true; } if (aiOpen()) { closeAi(); return true; } if (closeDrawer()) return true; const [, , a, b] = location.hash.split('/'); if (!a) return false; go(a === 'r' ? '#/lab/body' : a === 'p' ? '#/lab/tricks' : a === 'l' && b?.[0] === 'x' ? '#/lab/method' : a === 'obs' && b ? '#/lab/obs' : a === 'options' ? '#/lab/settings' : '#/lab'); return true; };
const pal = () => { palette(items()); return true; };
const H = { palette: pal, sidebar: () => { toggleSide(); return true; }, settings: () => { go('#/lab/settings'); return true; }, back: () => { window.history.back(); return true; }, fwd: () => { window.history.forward(); return true; }, start: () => { const l = getContext().lobby; if (!l) return false; l.start(); return true; }, fullscreen: () => { document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.(); return true; }, shortcuts: () => { shortcutPanel(null); return true; }, dashboard: () => { go('#/lab'); return true; }, mistakes: () => { go('#/lab/work'); return true; }, flashcards: () => { go('#/lab/memo'); return true; }, ai: () => { openAi('coach'); return true; }, snip: () => { if (!on('ai.snip')) return false; snipToChat(); return true; } };
initKeys(H); window.__tmHandlers = H; window.addEventListener('keydown', onKey, true); window.addEventListener('keydown', (e) => { if (e.key === 'Tab') document.body.classList.add('kbnav'); }, true); window.addEventListener('pointerdown', () => document.body.classList.remove('kbnav'), true);
initShell({ render, go, palette: pal });
initUi({ go, render, openAi, askAi, dialog, confirm: confirmDlg, setLobby: (o) => setContext({ lobby: { practice: null, ...o } }), setLabCtx: (f) => { ctx = f; } });
let gd; setAiKit({ tools: Co.TOOLS, guide: () => (gd ??= Co.GUIDE()), run: Co.run, card: Co.card, waiting: Co.waiting, starters: Co.starters });
const mis = () => Q.missed().slice(0, 8).map((k) => { const q = Q.build(k); return `${q.src[0]}: ${q.why[0]}`; }).join('\n');
setAiContext(() => { const c = cx(); return { page: c?.page || 'home', exam: !!c?.exam, gameId: c?.id || 'general', game: c?.id ? Q.unitName(c.id)[0] : '', module: 'reading people', rules: '', screen: c?.screen || '', scores: '', keys: '', mistakes: mis() }; });
mountAi(); if (!store.get('welcomed', false)) welcome(render); else render();
window.__an = { Q };
