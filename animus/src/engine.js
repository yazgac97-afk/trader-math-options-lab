// One way to the AI for the whole app: the coach, the chats inside the pages, summaries and question making. The student's own Anthropic key is used.
// Key storage: Electron safeStorage (window.spreadDeskSecure) on Windows, Android Keystore (SecureKey plugin) on Android, otherwise local storage on this device.
import { L, store, toast } from './core.js'; import { WEB, isWeb, strip, compose } from './cite.js'; import { TOOLS as DRAW, check, isDraw } from './paint.js';
const API = 'https://api.anthropic.com/v1';
// Android app: the SecureKey plugin encrypts the key with an Android Keystore AES key (see android/…/SecureKeyPlugin.java)
const capSec = () => { const P = window.Capacitor?.Plugins?.SecureKey; return P ? { get: async () => (await P.get()).value || '', set: (v) => P.set({ value: v || '' }) } : null; };
export const sec = () => window.spreadDeskSecure || capSec();
export async function getKey() { if (sec()) { try { return (await sec().get()) || ''; } catch { return ''; } } return store.get('ai.key', ''); }
export async function setKey(v) { if (sec()) { try { await sec().set(v); store.set('ai.key', ''); return; } catch {} } store.set('ai.key', v); }
export const enabled = () => store.get('ai.enabled', false) && !store.get('offline', false);
const fetcher = (...a) => (window.__aiFetch || fetch)(...a); // tests inject a mock here
export function errMsg(status, body) {
  if (status === 401 || status === 403) return L('Authentication failed: check your API key in ⚙.', 'Kimlik doğrulama başarısız: ⚙ bölümündeki API anahtarını kontrol et.');
  if (status === 404) return L('Model not available: load the model list again in ⚙ and pick another.', 'Model kullanılamıyor: ⚙ bölümünde model listesini yeniden yükle ve başka birini seç.');
  if (status === 413) return L('The files are too large together. Send fewer pictures or pages at once.', 'Dosyalar birlikte çok büyük. Tek seferde daha az resim ya da sayfa gönder.');
  if (status === 429) return L('Rate limit reached: wait a little and try again.', 'Kullanım sınırına ulaşıldı: biraz bekleyip tekrar dene.');
  if (status === 529 || status >= 500) return L('The AI service is temporarily unavailable. Try again shortly.', 'AI servisi geçici olarak kullanılamıyor. Biraz sonra tekrar dene.');
  return (body && body.error && body.error.message) || L('Request failed.', 'İstek başarısız.');
}
const WAIT = 180000; // no sign of life for three minutes ends a request
async function call(path, opt, ms = 60000, signal) { const ac = new AbortController(); const stop = () => ac.abort(); if (signal?.aborted) stop(); signal?.addEventListener('abort', stop); let t = setTimeout(stop, ms); const alive = () => { clearTimeout(t); t = setTimeout(stop, ms); }; const end = () => { clearTimeout(t); signal?.removeEventListener('abort', stop); }; try { const r = await fetcher(API + path, { ...opt, signal: ac.signal }); alive(); return { r, alive, end }; } catch (e) { end(); throw e; } }
const headers = (key) => ({ 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' });
export async function loadModels() {
  const key = await getKey(); if (!key) throw new Error(L('No API key.', 'API anahtarı yok.'));
  const { r, end } = await call('/models?limit=50', { method: 'GET', headers: headers(key) }, 20000); const j = await r.json().catch(() => ({})); end(); if (!r.ok) throw new Error(errMsg(r.status, j));
  const list = (j.data || []).map((m) => [m.id, m.display_name || m.id]); store.set('ai.models', list); if (list[0] && !list.some((x) => x[0] === store.get('ai.model', ''))) store.set('ai.model', list[0][0]); return list;
}
export const niceErr = (e) => (e.name === 'AbortError' ? L('Timed out: no answer within 3 minutes.', 'Zaman aşımı: 3 dakika içinde cevap gelmedi.') : /Failed to fetch|NetworkError|Load failed/i.test(e.message) ? L('Connection failed: check your internet connection.', 'Bağlantı başarısız: internet bağlantını kontrol et.') : e.message);
async function ready() { if (!enabled()) throw new Error(L('AI is off.', 'AI kapalı.')); const key = await getKey(); if (!key) throw new Error(L('No API key.', 'API anahtarı yok.')); if (!store.get('ai.model', '')) await loadModels(); return { key, model: store.get('ai.model', '') }; }
// ---- the internet: on by default, one button switches it off. An account without web search goes on without it
let noWeb = false; export const webOn = () => store.get('ai.web', true) !== false && !noWeb; export const webAsked = () => store.get('ai.web', true) !== false; export const setWeb = (v) => { store.set('ai.web', !!v); if (v) noWeb = false; };
/** one answer. raw keeps the blocks exactly as they came: they have to go back unchanged */
export async function run({ system, messages, tools = [], choice, max, web, signal, model, key, onUpdate = () => {} }) {
  let raw = [], stop = '', use = !!web && webOn(), ms = messages;
  for (let k = 0; k < 9; k++) { const all = use ? [...tools, ...WEB()] : tools; const body = { model, max_tokens: Math.round(max), system, messages: raw.length ? [...ms, { role: 'assistant', content: raw }] : ms, stream: true, ...(all.length ? { tools: all, ...(choice ? { tool_choice: choice } : {}) } : {}) };
    try { const r = await one(body, raw, key, signal, onUpdate); raw = r.raw; stop = r.stop; } catch (e) { if (use && e.status === 400 && /web[_ -]?(search|fetch)|server tool|tools\.\d+/i.test(e.message)) { use = false; noWeb = true; raw = []; ms = ms.map((m) => (typeof m.content === 'string' ? m : { ...m, content: strip(m.content) })).filter((m) => m.content.length); toast(L('Web search is not switched on for this key, so the answer comes without the internet. It can be allowed in the Anthropic Console.', 'Bu anahtarda internet araması açık değil, cevap internetsiz geliyor. Anthropic Console\'dan izin verilebilir.')); continue; } throw e; }
    if (stop !== 'pause_turn') break; } return { raw, stop }; }
async function one(body, before, key, signal, onUpdate) {
  const { r, alive, end } = await call('/messages', { method: 'POST', headers: headers(key), body: JSON.stringify(body) }, WAIT, signal); const fresh = []; let stop = '';
  try {
    if (!r.ok) { const j = await r.json().catch(() => ({})); throw Object.assign(new Error(errMsg(r.status, j)), { status: r.status, raw: j.error?.message || '' }); }
    const ct = r.headers?.get?.('content-type') || ''; const js = {}; const upd = (doing) => onUpdate([...before, ...fresh.filter(Boolean)], doing);
    if (ct.includes('event-stream') && r.body?.getReader) { const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
      const line = (l) => { if (!l.startsWith('data:')) return; let ev; try { ev = JSON.parse(l.slice(5)); } catch { return; } const d = ev.delta, k = ev.index ?? 0;
        if (ev.type === 'content_block_start') { const b = (fresh[k] = { ...ev.content_block }); js[k] = ''; if (/^(tool_use|server_tool_use)$/.test(b.type)) upd({ n: b.name }); else if (/_tool_result$/.test(b.type)) upd({ n: 'read' }); }
        else if (ev.type === 'content_block_delta') { const b = fresh[k]; if (!b) return; if (d.type === 'text_delta') { b.text += d.text; upd(); } else if (d.type === 'input_json_delta') js[k] += d.partial_json; else if (d.type === 'citations_delta') b.citations = [...(b.citations || []), d.citation]; else if (d.type === 'thinking_delta') b.thinking = (b.thinking || '') + d.thinking; else if (d.type === 'signature_delta') b.signature = (b.signature || '') + d.signature; }
        else if (ev.type === 'content_block_stop') { const b = fresh[k]; if (b && /^(tool_use|server_tool_use)$/.test(b.type)) { try { b.input = js[k] ? JSON.parse(js[k]) : b.input || {}; } catch { b.input = {}; if (b.type === 'tool_use') b.broken = true; } b.shut = true; if (b.type === 'server_tool_use') upd({ n: b.name, q: b.input.query || b.input.url || '' }); } }
        else if (ev.type === 'message_delta') stop = d?.stop_reason || stop; else if (ev.type === 'error') throw new Error(ev.error?.message || L('The AI service returned an error.', 'AI servisi hata döndürdü.')); };
      for (;;) { const { value, done } = await rd.read(); if (done) break; alive(); buf += dec.decode(value, { stream: true }); let i; while ((i = buf.indexOf('\n')) >= 0) { line(buf.slice(0, i).trim()); buf = buf.slice(i + 1); } } line(buf.trim());
      // an input that never came to its end counts as cut off
      fresh.forEach((b, k) => { if (b && /^(tool_use|server_tool_use)$/.test(b.type)) { if (!b.shut) { try { b.input = js[k] ? JSON.parse(js[k]) : b.input || {}; } catch { b.input = {}; if (b.type === 'tool_use') b.broken = true; } } delete b.shut; } });
    } else { const j = await r.json().catch(() => ({})); fresh.push(...(j.content || [])); stop = j.stop_reason || ''; }
  } finally { end(); }
  const raw = [...before, ...fresh.filter((b) => b && !(b.type === 'text' && !b.text))]; for (const b of raw) if (b.type === 'text' && !b.citations?.length) delete b.citations; onUpdate(raw); return { raw, stop };
}
// ---- one-off request for structured output (the caller validates the reply)
export async function aiComplete(system, user, max = 800, wait = 60000) { const { key, model } = await ready(); const { r, end } = await call('/messages', { method: 'POST', headers: headers(key), body: JSON.stringify({ model, max_tokens: max + 2500, system, messages: [{ role: 'user', content: user }] }) }, wait); const j = await r.json().catch(() => ({})); end(); if (!r.ok) throw new Error(errMsg(r.status, j)); return (j.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n'); }
/** a running answer for the chats inside the pages: it may search, draw and see files. Gives { t, src, next, pics } */
export async function answer(system, messages, { max = 1500, web = true, draw = true, onUpdate = () => {}, signal } = {}) {
  const { key, model } = await ready(); const ms = messages.map((m) => ({ ...m })); let all = []; const pics = new Map();
  const view = (raw, live) => { const list = []; const c = compose(raw, (b) => { if (b.type !== 'tool_use' || !pics.has(b.id)) return ''; list.push(pics.get(b.id)); return `⟦p${list.length}⟧`; }); if (live) c.t = c.t.replace(/\n\s*>{1,3}[^\n]*$/, ''); return { ...c, pics: list }; };
  for (let k = 0; k < 4; k++) { const { raw } = await run({ system, messages: ms, tools: draw ? DRAW : [], choice: draw && k === 3 ? { type: 'none' } : null, max: max + 3000, web, signal, model, key, onUpdate: (r, doing) => onUpdate(view([...all, ...r], true), doing) }); all = [...all, ...raw]; const calls = raw.filter((b) => b.type === 'tool_use'); if (!calls.length) break;
    const res = calls.map((b) => { const c = b.broken ? { bad: 'The input was cut off. Try again, shorter.' } : isDraw(b.name) ? check(b.name, b.input) : { bad: 'Unknown tool.' }; delete b.broken; if (c.ok) pics.set(b.id, { name: b.name, input: b.input }); return { type: 'tool_result', tool_use_id: b.id, content: c.ok ? 'The picture is shown to the student. Go on with your answer in words; do not repeat what you have already written.' : c.bad, ...(c.ok ? {} : { is_error: true }) }; });
    ms.push({ role: 'assistant', content: raw }, { role: 'user', content: res }); onUpdate(view(all, true)); }
  return view(all); }
export { isWeb };
