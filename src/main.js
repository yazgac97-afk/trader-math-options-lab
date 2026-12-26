import { S, L, LL, h, clear, store } from './core.js';
import { CSS } from './style.js'; import { CSS2 } from './style2.js'; import { SIMPLE_CSS } from './simplecss.js';
import { applyPrefs, useTheme, THEMES } from './prefs.js'; import { mathify } from './tex.js';
import { initKeys, onKey, setContext, getContext, shortcutPanel, confirmDlg, dialog } from './keys.js';
import { SNIP_CSS } from './snip.js'; import { on, applyOpts, optionsPage, OPT_CSS } from './opt.js';
import { mountAi, setAiContext, openAi, askAi, aiOpen, closeAi, snipToChat } from './ai.js';
import { initLab, labRoute, labCtx, labItems, LAB_CSS } from './lab/index.js'; import { openMis } from './lab/state.js'; import { build, show } from './lab/run.js'; import { byId } from './lab/skills.js';
import { MD_CSS } from './aimd.js';
import { togglePad, closePad, padOpen, padButton, setPadCtx, PAD_CSS } from './lab/pad.js';
import { initShell, sidebar, palette, closeDrawer, toggleSide, appSettings, welcome, SHELL_CSS } from './shell.js';
document.head.appendChild(h('style', CSS + CSS2 + SIMPLE_CSS + LAB_CSS + SHELL_CSS + SNIP_CSS + OPT_CSS + PAD_CSS + MD_CSS)); document.documentElement.dataset.theme = S.theme; document.documentElement.dataset.density = S.density; if (!THEMES.some((t) => t[0] === S.theme)) useTheme('tradermath'); applyPrefs(); document.body.classList.add('simple'); applyOpts();
const app = h('div#app'); document.body.appendChild(app);
export function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
function render() { document.querySelectorAll('.dlg,.pal').forEach((e) => e.remove()); setContext({}); const hs = location.hash || '#/lab'; const [path, qs] = hs.split('?'); let page; try { page = labRoute(/^#\/lab/.test(path) ? path : '#/lab', Object.fromEntries(new URLSearchParams(qs || ''))); if (path === '#/lab/settings') page = appSettings(page); if (path === '#/lab/options') page = optionsPage(render, { nav: () => app.querySelector('.sbar')?.replaceWith(sidebar()) }); } catch (e) { console.error(e); page = h('pre.sw', String(e.stack || e)); }
  clear(app); app.append(sidebar(), h('div.shell', h('div.main', page))); window.scrollTo(0, 0); mathify(page); }
window.addEventListener('hashchange', render);
// Android back gesture: closes what is open, then goes one page back; false = leave the app
window.__tmBack = () => { const d = [...document.querySelectorAll('.dlg')].pop(); if (d) { const c = d.querySelector('[data-close]'); c ? c.click() : d.remove(); return true; } const p = document.querySelector('.pal'); if (p) { p.remove(); return true; } if (padOpen()) { closePad(); return true; } if (aiOpen()) { closeAi(); return true; } if (closeDrawer()) return true; const [, , a, b] = location.hash.split('/'); if (a) { go(a === 's' || a === 'run' ? (window.history.length > 1 && a === 'run' ? '#/lab' : '#/lab') : '#/lab'); void b; return true; } return false; };
const pal = () => { palette(labItems(go)); return true; };
const H = { palette: pal, sidebar: () => { toggleSide(); return true; }, settings: () => { go('#/lab/settings'); return true; }, back: () => { window.history.back(); return true; }, fwd: () => { window.history.forward(); return true; }, start: () => { const l = getContext().lobby; if (!l) return false; l.start(); return true; }, fullscreen: () => { document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.(); return true; }, shortcuts: () => { shortcutPanel(null); return true; }, dashboard: () => { go('#/lab'); return true; }, mistakes: () => { go('#/lab/mistakes'); return true; }, flashcards: () => { go('#/lab/flash'); return true; }, ai: () => { openAi('coach'); return true; }, calc: () => { togglePad(); return true; }, snip: () => { if (!on('ai.snip') || /s/i.test(labCtx()?.keys || '')) return false; snipToChat(); return true; } };
initKeys(H); window.__tmHandlers = H; window.addEventListener('keydown', onKey, true); window.addEventListener('keydown', (e) => { if (e.key === 'Tab') document.body.classList.add('kbnav'); }, true); window.addEventListener('pointerdown', () => document.body.classList.remove('kbnav'), true);
initShell({ render, go, palette: pal });
initLab({ go, render, openAi, askAi, dialog, confirm: confirmDlg, setLobby: (o) => setContext({ lobby: o }) });
const misTxt = () => openMis().slice(-8).map((x) => { try { const q = x.q || build(x); return `${q.q[0]} | correct ${show(q, q.a)} | mine ${show(q, x.y)}`; } catch { return ''; } }).filter(Boolean).join('\n');
setAiContext(() => { const c = labCtx(); return { page: c?.page || 'home', exam: !!c?.exam, gameId: c?.id || 'general', game: byId[c?.id] ? LL(byId[c.id].n) : '', module: 'options and probability', rules: '', screen: c?.screen || '', scores: '', keys: c?.keys, mistakes: misTxt() }; });
setPadCtx(labCtx); let bub = null; const mountPad = () => { bub?.remove(); document.body.appendChild((bub = padButton())); }; mountPad(); window.addEventListener('hashchange', mountPad);
mountAi(); if (!store.get('welcomed', false)) welcome(render); else render();
