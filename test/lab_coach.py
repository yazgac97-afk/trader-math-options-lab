#!/usr/bin/env python3
"""Interactive coach: a scripted model answers over a real event stream; every request is checked against the API's conversation rules."""
import ui20
import json, sys
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []; SHOT = sys.argv[1] if len(sys.argv) > 1 else None
def T(name, c, info=''):
    global ok
    if c: ok += 1
    else: bad.append(name); print('FAIL', name, str(info)[:600])
MOCK = r"""window.__q=[]; window.__req=[]; window.__bad=[]; window.__slow=0;
window.__check=(b)=>{const m=b.messages; const e=[]; if(!m.length||m[0].role!=='user') e.push('first'); m.forEach((x,i)=>{ if(i&&m[i-1].role===x.role) e.push('alternate'); if(!x.content.length) e.push('empty'); const u=x.role==='assistant'?x.content.filter(c=>c.type==='tool_use'):[]; if(u.length){ const r=(m[i+1]?.content||[]); u.forEach((t,k)=>{ if(r[k]?.type!=='tool_result'||r[k].tool_use_id!==t.id||!r[k].content) e.push('result missing '+t.name); }); } x.content.forEach(c=>{ if(c.type==='text'&&!c.text.trim()) e.push('blank text'); if('broken' in c) e.push('foreign field'); if(c.type==='tool_result'&&!(m[i-1]?.content||[]).some(t=>t.id===c.tool_use_id)) e.push('orphan'); }); }); if(m.at(-1).role!=='user') e.push('last'); if(b.stream&&!b.tools?.length) e.push('tools'); return e; };
window.__aiFetch=async(u,o)=>{ if(u.includes('/models')) return new Response(JSON.stringify({data:[{id:'m1',display_name:'M1'}]}),{headers:{'content-type':'application/json'}});
 const b=JSON.parse(o.body); window.__req.push(b); if(b.stream) window.__bad.push(...window.__check(b)); const s=window.__q.shift()||[{t:'tamam'}]; if(s.status) return new Response(JSON.stringify({error:{message:s.message}}),{status:s.status,headers:{'content-type':'application/json'}});
 if(!b.stream) return new Response(JSON.stringify({content:s.map(x=>({type:'text',text:x.t}))}),{headers:{'content-type':'application/json'}});
 const enc=new TextEncoder(); const ev=[]; const id=Math.random().toString(36).slice(2,8); s.forEach((x,i)=>{ if(x.th) ev.push({type:'content_block_start',index:i,content_block:{type:'thinking',thinking:''}},{type:'content_block_delta',index:i,delta:{type:'signature_delta',signature:x.th}});
  else if(x.t) { ev.push({type:'content_block_start',index:i,content_block:{type:'text',text:''}}); for(const w of x.t.match(/[^]{1,9}/g)) ev.push({type:'content_block_delta',index:i,delta:{type:'text_delta',text:w}}); }
  else { const j=x.cut?'{"topic":"g-':JSON.stringify(x.in||{}); ev.push({type:'content_block_start',index:i,content_block:{type:'tool_use',id:'tu_'+id+i,name:x.u,input:{}}}); for(const w of j.match(/[^]{1,7}/g)) ev.push({type:'content_block_delta',index:i,delta:{type:'input_json_delta',partial_json:w}}); } ev.push({type:'content_block_stop',index:i}); });
 const st=new ReadableStream({async start(c){ let dead=false; o.signal.addEventListener('abort',()=>{dead=true; try{c.error(new DOMException('x','AbortError'))}catch{}}); for(const e of ev){ if(dead) return; c.enqueue(enc.encode('event: '+e.type+'\ndata: '+JSON.stringify(e)+'\n\n')); if(window.__slow) await new Promise(r=>setTimeout(r,window.__slow)); } if(!dead) c.close(); }}); return new Response(st,{headers:{'content-type':'text/event-stream'}}); };"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(vw, vh, touch, lang, hash_='#/lab'):
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch); pg = c.new_page(); pg.er = []
        pg.on('pageerror', lambda e: pg.er.append(str(e))); pg.on('console', lambda m: pg.er.append(m.text) if m.type == 'error' else None)
        pg.add_init_script(MOCK); pg.goto(U); pg.evaluate("""(l)=>{const s=(k,v)=>localStorage.setItem('tol.'+k,JSON.stringify(v)); s('welcomed',true); localStorage.setItem('tol.lang',l); s('ai.enabled',true); s('ai.key','k'); s('ai.model','m1'); s('ai.models',[['m1','M1']]);}""", lang); pg.goto(U + hash_); pg.reload(); pg.wait_for_timeout(150); return pg
    def openc(pg): pg.evaluate("window.__tmHandlers.ai()"); pg.wait_for_timeout(80)
    def script(pg, *turns): pg.evaluate("(q)=>window.__q.push(...q)", list(turns))
    def say(pg, t): pg.fill('.ai-ta', t); pg.click('.ai-send'); pg.wait_for_timeout(250)
    req = lambda pg: pg.evaluate("window.__req.at(-1)"); nreq = lambda pg: pg.evaluate("window.__req.length")
    tr = lambda r: [c for c in r['messages'][-1]['content'] if c['type'] == 'tool_result']
    for vw, vh, touch, lang in [(1366, 860, False, 'en'), (390, 844, True, 'tr'), (840, 900, True, 'tr')]:
        W = f'{lang}{vw}: '; tx = lambda en, t: t if lang == 'tr' else en; pg = page(vw, vh, touch, lang); openc(pg)
        T(W + 'starters', pg.locator('.cc-st .pill').count() == 4); script(pg, [{'th': 'SIG1'}, {'u': 'get_progress'}], [{'t': 'Hazir misin?'}, {'u': 'ask_question', 'in': {'topic': 'g-gam', 'level': 1}}])
        pg.locator('.cc-st .pill').first.click(); pg.wait_for_timeout(500); r = req(pg)
        T(W + 'progress returned to the coach', 'new student' in tr(r)[0]['content'], r['messages'][-1]); T(W + 'thinking kept unchanged', r['messages'][1]['content'][0] == {'type': 'thinking', 'thinking': '', 'signature': 'SIG1'}, r['messages'][1])
        T(W + 'guide is cached and lists all topics', r['system'][0]['cache_control'] == {'type': 'ephemeral'} and r['system'][0]['text'].count('g-gam') >= 1); T(W + 'room for thinking', r['max_tokens'] >= 3400)
        T(W + 'question card', pg.locator('.cc-q').count() == 1 and pg.locator('.cc-q .cc-a input').count() == 1); k = nreq(pg); pg.wait_for_timeout(200); T(W + 'waits for the student', nreq(pg) == k)
        if SHOT: pg.screenshot(path=f'{SHOT}/{lang}{vw}-card.png')
        # hint, a chart, then a typed value survives streaming
        inp = pg.locator('.cc-q .cc-a input'); inp.fill('123456'); pg.locator('.cc-q .txtb').first.click(); T(W + 'hint keeps the typed value', pg.locator('.cc-q .cc-a input').input_value() == '123456' and pg.locator('.cc-q .lb-hints p').count() == 1)
        script(pg, [{'t': 'Bir adim eksik. Hangi adim?'}, {'u': 'offer_choices', 'in': {'options': ['Birinci adim', 'Ikinci adim']}}]); pg.locator('.cc-q .cc-a input').press('Enter'); pg.wait_for_timeout(350); r = req(pg); c = tr(r)[0]['content']
        T(W + 'wrong answer graded by the app and sent back', 'WRONG' in c and 'VERIFIED SOLUTION' in c and '123456' in c.replace(',', '') and 'hints used 1' in c, c); T(W + 'card shows the verdict', pg.locator('.cc-q .lb-v.bad').count() == 1 and pg.locator('.cc-q details').count() == 1)
        T(W + 'saved in progress and mistakes', pg.evaluate("JSON.parse(localStorage['tol.lab.st'])['g-gam'].n") == 1 and pg.evaluate("JSON.parse(localStorage['tol.lab.mis']).length") == 1); T(W + 'result text not shown as a bubble', 'CARD RESULT' not in pg.inner_text('.ai-panel'))
        script(pg, [{'t': 'Bak:'}, {'u': 'show_figure', 'in': {'topic': 'g-gam'}}, {'u': 'show_rules', 'in': {'topic': 'g-gam'}}, {'u': 'price_option', 'in': {'type': 'call', 'spot': 100, 'strike': 100, 'days': 365, 'vol': 20}}, {'u': 'suggest_activity', 'in': {'kind': 'lesson', 'topics': ['g-gam']}}], [{'t': 'Denedin mi?'}])
        pg.locator('.cc-ch .pill').first.click(); pg.wait_for_timeout(500); r = req(pg); z = tr(r); T(W + 'choice sent as a message', any(c.get('text') == 'Birinci adim' for m in r['messages'] for c in m['content'])); T(W + 'choice marked and locked', pg.locator('.cc-ch .pill.on').count() == 1 and pg.locator('.cc-ch .pill').first.is_disabled())
        T(W + 'four tools answered', len(z) == 4 and '7.965' in z[2]['content'], z); T(W + 'chart, rules, price, button shown', pg.locator('.cc input[type=range]').count() >= 1 and pg.locator('.cc .lb-rl').count() == 1 and '7.9656' in pg.inner_text('.ai-msgs') and pg.locator('.cc-go').count() == 1, pg.inner_text('.ai-msgs')[-600:])
        s = pg.locator('.cc input[type=range]').first; h0 = pg.locator('.cc:has(input[type=range])').inner_html(); s.evaluate("(e)=>{e.value=e.max;e.dispatchEvent(new Event('input',{bubbles:true}))}"); T(W + 'chart moves', pg.locator('.cc:has(input[type=range])').inner_html() != h0)
        over = pg.evaluate("(()=>{const m=document.querySelector('.ai-msgs');return [m.scrollWidth-m.clientWidth,...[...m.querySelectorAll('.cc')].map(c=>c.scrollWidth-c.clientWidth)]})()"); T(W + 'nothing wider than the panel', max(over) <= 1, over)
        if SHOT: pg.screenshot(path=f'{SHOT}/{lang}{vw}-tools.png'); pg.evaluate("document.querySelector('.cc:has(input[type=range])').scrollIntoView()"); pg.wait_for_timeout(60); pg.screenshot(path=f'{SHOT}/{lang}{vw}-chart.png')
        # a card left open, answered after another message
        script(pg, [{'u': 'ask_question', 'in': {'topic': 'c-cond', 'format': 'normal'}}], [{'t': 'Kucuk bir ipucu.'}], [{'t': 'Simdi oldu.'}]); say(pg, 'soru'); say(pg, 'anlamadim'); r = req(pg); T(W + 'open card: the coach may answer when asked', 'has not answered' in json.dumps(r) and 'Do not reveal' not in tr(r)[0]['content'] and 'FINAL ANSWER' in tr(r)[0]['content'], tr(r))
        # buttons are never an answer: the coach is made to write, and a plain question is answered while a question is open
        np = page(vw, vh, touch, lang); openc(np); np.evaluate("location.hash='#/lab/table'"); np.wait_for_timeout(150); np.evaluate("document.querySelector('.st-go').click()"); np.wait_for_timeout(200); k = 0; script(np, [{'th': 'S'}, {'u': 'offer_choices', 'in': {'options': ['Kalani buldum', 'Bir ornek daha']}}], [{'t': '1/7 = 0.1429'}]); say(np, '1/7 kac eder'); np.wait_for_timeout(300); r = req(np)
        T(W + 'buttons alone are sent back', 'written no answer' in tr(r)[0]['content'] and r['tool_choice'] == {'type': 'none'}, tr(r)); T(W + 'the answer is on the screen', '0.1429' in np.locator('.ai-msg.assistant').last.inner_text() and np.locator('.cc-ch').count() == k)
        sy = r['system'][1]['text']; T(W + 'not strict by default', 'STRICT' not in sy and 'Never refuse to answer' in sy and 'VERIFIED SOLUTION' in sy, sy[-900:]); T(W + 'no strict note', np.locator('.ai-sm').count() == 0)
        script(np, [{'u': 'offer_choices', 'in': {'options': ['a', 'b']}}], [{'t': ' '}]); say(np, 'peki'); np.wait_for_timeout(300); T(W + 'an empty answer says so and can be repeated', np.locator('.ai-msg.err').count() == 1); script(np, [{'t': 'Yaziyorum.'}, {'u': 'offer_choices', 'in': {'options': ['a', 'b']}}]); np.locator('.ai-msg.err .pill').click(); np.wait_for_timeout(300); T(W + 'text with buttons is fine', np.locator('.cc-ch').count() == k + 1 and np.locator('.ai-msg.err').count() == 0)
        np.evaluate("localStorage.setItem('tol.ai.strict','true')"); script(np, [{'t': 'ipucu'}]); say(np, 'cevap ne'); r = req(np); sy = r['system'][1]['text']; T(W + 'strict still holds back', 'STRICT ASSESSMENT MODE IS ON' in sy and 'VERIFIED SOLUTION' not in sy and '1/7' in sy); np.evaluate("window.__tmHandlers.ai()"); np.wait_for_timeout(80); vis = np.locator('.ai-sm').is_visible(); T(W + 'strict note on wide screens', vis or touch); vis and np.locator('.ai-sm').click(); vis and T(W + 'one tap switches strict off', np.locator('.ai-sm').count() == 0 and np.evaluate("localStorage.getItem('tol.ai.strict')") == 'false')
        T(W + 'no errors there', not np.er and not np.evaluate('window.__bad'), np.er); np.context.close()
        pg.locator('.cc-q').last.locator('.txtb').last.click(); pg.wait_for_timeout(300); r = req(pg); T(W + 'late answer arrives as a hidden message', 'GAVE UP' in r['messages'][-1]['content'][-1]['text'] and 'CARD RESULT' not in pg.inner_text('.ai-panel'))
        # wrong ids, cut-off input, two cards at once
        script(pg, [{'u': 'ask_question', 'in': {'topic': 'gamma'}}], [{'u': 'ask_question', 'cut': 1}], [{'u': 'ask_question', 'in': {'topic': 'b-par'}}, {'u': 'ask_question', 'in': {'topic': 'b-int'}}]); n0 = pg.locator('.cc-q').count(); say(pg, 'devam'); pg.wait_for_timeout(300)
        rr = pg.evaluate("window.__req.slice(-2).map(r=>r.messages.at(-1).content.at(-1))"); T(W + 'unknown topic answered with near ids', rr[0].get('is_error') and 'g-gam' in rr[0]['content'], rr); T(W + 'cut input reported', 'cut off' in rr[1]['content'], rr); T(W + 'one card at a time', pg.locator('.cc-q').count() == n0 + 1)
        # correct answer through the engine, on option or number card
        q = pg.locator('.cc-q').last; script(pg, [{'t': 'x'}]); q.locator('.txtb').last.click(); pg.wait_for_timeout(250)
        # stop
        pg.evaluate("window.__slow=60"); script(pg, [{'t': 'Uzun bir cevap ' * 30}]); pg.fill('.ai-ta', 'uzun'); pg.click('.ai-send'); pg.wait_for_timeout(500); T(W + 'stop button while answering', pg.inner_text('.ai-send') == '■'); pg.click('.ai-send'); pg.wait_for_timeout(200); T(W + 'stopped, text kept, no error', pg.inner_text('.ai-send') == '➤' and 'Uzun bir' in pg.locator('.ai-msg.assistant').last.inner_text() and pg.locator('.ai-msg.err').count() == 0); pg.evaluate("window.__slow=0")
        # error and retry, thinking refused once
        script(pg, {'status': 529, 'message': 'x'}); say(pg, 'tekrar'); T(W + 'error offers a retry', pg.locator('.ai-msg.err .pill').count() == 1); script(pg, {'status': 400, 'message': 'Invalid signature in thinking block'}, [{'t': 'Geldim'}]); pg.click('.ai-msg.err .pill'); pg.wait_for_timeout(300); T(W + 'retry works without thinking blocks', pg.locator('.ai-msg.err').count() == 0 and 'Geldim' in pg.inner_text('.ai-msgs') and 'SIG1' not in json.dumps(req(pg)))
        # the conversation stays when the coach opens a lesson
        n0 = pg.locator('.ai-msgs > *').count(); pg.locator('.cc-go').first.click(); pg.wait_for_timeout(250); T(W + 'lesson opened', '#/lab/s/g-gam' in pg.url); T(W + 'phone closes the chat', pg.evaluate("document.querySelector('.ai-panel.on')===null") == (vw <= 760)); 
        if vw <= 760: openc(pg)
        T(W + 'conversation kept', pg.locator('.ai-msgs > *').count() == n0); pg.click('.ai-head .tbtn[title="' + tx('New chat', 'Yeni sohbet') + '"]'); T(W + 'new conversation offers topic starters', pg.locator('.cc-st .pill').count() == 4 and tx('chart', 'grafik') in pg.inner_text('.cc-st'))
        T(W + 'every request valid', pg.evaluate("window.__bad") == [], pg.evaluate("window.__bad")); T(W + 'no console errors', not [e for e in pg.er if '529' not in e and '400' not in e], pg.er); T(W + 'no null or undefined', not any(x in pg.inner_text('.ai-panel') for x in ['null', 'undefined', 'NaN']))
        pg.context.close()
    # cards of all 262 topics and all formats, answered through the same path; nothing leaks before the answer
    pg = page(420, 900, False, 'en'); ids = pg.evaluate("window.__tmHandlers && 1") and None; openc(pg)
    r0 = None; script(pg, [{'t': 'hi'}]); say(pg, 'x'); guide = req(pg)['system'][0]['text']; import re; ids = re.findall(r'(?:^|; )([a-z]+-[a-z0-9]+)\*? ', guide.split('TOPICS (id')[1], re.M); T('262 topics in the guide', len(set(ids)) == 262, len(set(ids)))
    fm = ['normal', 'near', 'gap', 'bad', 'trap', 'cmp']; right = 0
    for i, t in enumerate(ids):
        for f in (fm if i % 6 == 0 else [fm[i % 6]]):
            pg.evaluate("document.querySelector('.ai-head .tbtn[title=\"New chat\"]').click()"); script(pg, [{'u': 'ask_question', 'in': {'topic': t, 'format': f, 'level': i % 3 + 1}}], [{'t': 'ok'}]); pg.evaluate("(()=>{const a=document.querySelector('.ai-ta');a.value='q';document.querySelector('.ai-send').click()})()")
            pg.wait_for_selector('.cc-q', timeout=5000); q = pg.locator('.cc-q'); pre = q.inner_text(); T(f'{t} {f} clean', not re.search(r'null|undefined|NaN|\\\(', pre), pre)
            if q.locator('.cc-o button').count(): q.locator('.cc-o button').first.click()
            else: q.locator('.txtb').last.click()
            pg.wait_for_selector('.cc-q .lb-v', timeout=5000); pg.wait_for_timeout(15); c = tr(req(pg)); T(f'{t} {f} reported', len(c) == 1 and 'CARD RESULT' in c[0]['content'], c); T(f'{t} {f} solution', q.locator('details').count() == 1); right += 'CORRECT' in c[0]['content']
    T('some picks are right', right > 5, right); T('all requests valid', pg.evaluate("window.__bad") == [], pg.evaluate("window.__bad")); T('no errors', not pg.er, pg.er)
    # the engine's own answer, typed on the same card again, is accepted
    pg.evaluate("window.__sq=0.5; Math.random=()=>window.__sq"); good = tried = 0; moved = []
    for i, t in enumerate(ids[::4]):
        pg.evaluate(f"window.__sq={0.1 + (i % 8) / 10}"); a = None
        for turn in (0, 1):
            pg.evaluate("document.querySelector('.ai-head .tbtn[title=\"New chat\"]').click()"); script(pg, [{'u': 'ask_question', 'in': {'topic': t, 'level': 2}}], [{'t': 'ok'}]); say(pg, 'q'); q = pg.locator('.cc-q')
            if not q.locator('.cc-a input').count(): break
            # the card may pick other numbers the second time; then there is nothing to compare
            if turn == 0: qt = q.inner_text(); q.locator('.txtb').last.click(); pg.wait_for_timeout(60); a = re.search(r'FINAL ANSWER: (\S+)', tr(req(pg))[0]['content']).group(1).replace(',', '')
            elif q.inner_text() != qt: moved.append(t); break
            else:
                q.locator('.cc-a input').fill(a); q.locator('.pbtn').click(); pg.wait_for_timeout(60); tried += 1; c = tr(req(pg))[0]['content']; good += 'CORRECT' in c; T(f'{t} engine answer accepted', 'CORRECT' in c, c)
    T('enough number cards tried', tried + len(moved) > 30 and tried > 20, (tried, moved))
    # a running chapter test switches the tools off
    pg2 = page(1366, 860, False, 'en', '#/lab/c/c1'); pg2.locator('button:has-text("Take the test")').click(); pg2.wait_for_timeout(200); openc(pg2); T('no starters in a test', pg2.locator('.cc-st').count() == 0); say(pg2, 'help'); T('tools off in a test', req(pg2)['tool_choice'] == {'type': 'none'}); T('no error in a test', not pg2.er, pg2.er)
    b.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(1 if bad else 0)
