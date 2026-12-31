#!/usr/bin/env python3
"""End-to-end checks of the lab in a real browser."""
import ui20
import json, re, sys
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []
def T(name, c, info=''):
    global ok
    if c: ok += 1
    else: bad.append((name, info)); print('FAIL', name, info)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(vw=1366, vh=860, touch=False, lang='tr'):
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch); pg = c.new_page(); pg.er = []
        pg.on('pageerror', lambda e: pg.er.append(str(e))); pg.on('console', lambda m: pg.er.append(m.text) if m.type == 'error' else None)
        pg.goto(U); pg.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.welcomed','true');localStorage.setItem('tol.opt',JSON.stringify({{'q.num':0}}))"); pg.reload(); return pg
    go = lambda pg, h: (pg.goto(U + h), pg.wait_for_timeout(120)); st = lambda pg, k: pg.evaluate(f"JSON.parse(localStorage.getItem('tol.lab.{k}')||'null')")
    pg = page(); pg.evaluate("localStorage.setItem('tol.hist.math-trainer', JSON.stringify([{t:1,score:5}]))")
    # keyboard flow: solve ten sums using the visible cards only
    def solve():
        cs = pg.evaluate("[...document.querySelectorAll('.lb-cards .pk .pk-c:not(.b) b')].map(e=>e.childNodes[0].textContent)"); a = 14 if 'A = 14' in pg.inner_text('.lb-ctx') else 1
        return sum({'A': a, 'J': 11, 'Q': 12, 'K': 13}.get(c) or int(c) for c in cs)
    go(pg, '#/lab/s/c-sum?step=3'); pg.click('text=Başka çalışma biçimleri'); pg.click('text=Kendi başına'); pg.wait_for_selector('.lb-in')
    for i in range(10):
        T('input focused', pg.evaluate("document.activeElement.classList.contains('lb-in')")); pg.keyboard.type(str(solve())); pg.keyboard.press('Enter' if i % 2 else 'NumpadEnter'); pg.wait_for_selector('.lb-fb'); T('sum correct', pg.locator('.lb-v.good').count() == 1, pg.inner_text('.lb-q')); pg.wait_for_timeout(280); pg.keyboard.press('Enter'); pg.wait_for_timeout(40)
    T('report', '10/10' in pg.inner_text('.rs-c'), pg.inner_text('.lb-run')[:200]); s = st(pg, 'st'); T('skill recorded once per question', s['c-sum']['n'] == 10 and s['c-sum']['c'] == 10, s['c-sum']); T('review scheduled', s['c-sum']['due'] > 0); T('session logged once', len(st(pg, 'log')) == 1)
    # wrong answer, held Enter, double submit
    go(pg, '#/lab/s/s-08?step=3'); pg.click('text=Başka çalışma biçimleri'); pg.click('text=Kendi başına'); pg.wait_for_selector('.lb-in'); pg.keyboard.type('99999'); pg.keyboard.down('Enter')
    for _ in range(12): pg.keyboard.down('Enter')
    pg.keyboard.up('Enter'); pg.wait_for_timeout(350); T('held Enter does not skip', '1 / 10' in pg.inner_text('.lb-top') and pg.locator('.lb-v.bad').count() == 1, pg.inner_text('.lb-top')); T('one record', st(pg, 'st')['s-08']['n'] == 1); T('mistake stored', len(st(pg, 'mis')) == 1)
    T('model comparison shown', pg.locator('.lb-cmp').count() == 1); pg.click('text=Yanlış adımımı bul'); pg.wait_for_timeout(100); T('guided on the same question', pg.locator('.lb-gs').count() == 1); pg.keyboard.type('123456'); pg.keyboard.press('Enter'); T('names the step', 'Bu adıma bak' in pg.inner_text('.lb-err'), pg.inner_text('.lb-err')); 
    for _ in range(3):
        if pg.locator('.lb-gs').count(): pg.fill('.lb-in', '777777'); pg.keyboard.press('Enter'); pg.fill('.lb-in', '777777'); pg.keyboard.press('Enter'); pg.click('.lb-err .txtb')
    T('guided ends with solution', pg.locator('.lb-fb').count() == 1)
    # probability field rules
    go(pg, '#/lab/s/c-match?step=3'); pg.click('text=Başka çalışma biçimleri'); pg.click('text=Kendi başına'); pg.wait_for_selector('.lb-in'); pg.keyboard.type('47.06'); pg.keyboard.press('Enter'); T('47.06 is not read as a percent', pg.locator('.lb-fb').count() == 0 and 'Olasılık 0 ile 1' in pg.inner_text('.lb-err')); q = pg.inner_text('.lb-qt'); k = 3 if 'rütbeden' in q else 12 if 'aynı türden' in q else 25; pg.fill('.lb-in', f'{k}/51'); pg.keyboard.press('Enter'); T('fraction accepted', pg.locator('.lb-v.good').count() == 1, q); pg.wait_for_timeout(280); pg.keyboard.press('Enter'); pg.wait_for_timeout(60); q = pg.inner_text('.lb-qt'); k = 3 if 'rütbeden' in q else 12 if 'aynı türden' in q else 25; pg.keyboard.type(f'{k/51*100:.2f}%'.replace('.', ',')); pg.keyboard.press('Enter'); T('comma and percent accepted', pg.locator('.lb-v.good').count() == 1, q); pg.wait_for_timeout(280); pg.keyboard.press('Enter'); pg.keyboard.press('Escape'); T('Esc skips', '4 / 10' in pg.inner_text('.lb-top'), pg.inner_text('.lb-top'))
    # auto submit: waits for the pause, never fires on 1 or 12 while typing 125
    pg.evaluate("localStorage.setItem('tol.lab.set', JSON.stringify({auto:0.6}))"); go(pg, '#/lab/s/m-mul?step=3'); pg.click('text=Başka çalışma biçimleri'); pg.click('text=Kendi başına'); pg.wait_for_selector('.lb-in')
    for ch in '125': pg.keyboard.type(ch); pg.wait_for_timeout(300); T('no early submit', pg.locator('.lb-fb').count() == 0)
    pg.wait_for_timeout(600); T('submits after the pause', pg.locator('.lb-fb').count() == 1); pg.keyboard.press('Enter'); pg.wait_for_timeout(300); 
    if pg.locator('.lb-fb').count(): pg.keyboard.press('Enter')
    pg.keyboard.type('12.'); pg.wait_for_timeout(900); T('unfinished number is not submitted', pg.locator('.lb-fb').count() == 0); pg.evaluate("localStorage.setItem('tol.lab.set','{}')")
    # choices by letter and arrows
    go(pg, '#/lab/s/e-dec?step=3'); pg.click('text=Başka çalışma biçimleri'); pg.click('text=Kendi başına'); pg.wait_for_selector('.lb-opt'); pg.keyboard.press('b'); T('B answers buy', pg.locator('.lb-fb').count() == 1); pg.wait_for_timeout(280); pg.keyboard.press('Enter'); pg.wait_for_timeout(60); pg.keyboard.press('ArrowRight'); pg.keyboard.press('ArrowRight'); T('arrows select', pg.locator('.lb-opt .sel').count() == 1 and pg.locator('.lb-fb').count() == 0); pg.keyboard.press('Enter'); T('Enter submits the choice', pg.locator('.lb-fb').count() == 1)
    pg.keyboard.press('Control+k'); pg.wait_for_selector('.pal'); pg.keyboard.type('hedge sim'); pg.wait_for_timeout(100); pg.keyboard.press('Enter'); pg.wait_for_timeout(200); T('palette opens a lab tool', 'hedge' in pg.evaluate('location.hash'), pg.evaluate('location.hash'))
    # resume does not repeat the answered question
    go(pg, '#/lab/s/c-sum?step=3'); pg.click('text=Başka çalışma biçimleri'); pg.click('text=Kendi başına'); pg.wait_for_selector('.lb-in'); pg.keyboard.type(str(solve())); pg.keyboard.press('Enter'); pg.wait_for_selector('.lb-fb'); n0 = st(pg, 'st')['c-sum']['n']; go(pg, '#/lab'); pg.reload(); pg.wait_for_timeout(150); T('resume offered', '1/10' in pg.inner_text('.pt-now'), pg.inner_text('.pt-now')); pg.click('text=Yarım kalan'); pg.wait_for_selector('.lb-in'); T('resumes at question 2', '2 / 10' in pg.inner_text('.lb-top')); T('nothing counted twice', st(pg, 'st')['c-sum']['n'] == n0)
    # each mode starts and accepts an answer
    for m, sel in [('Süreli', 'timed'), ('Hız: 3 dakika', 'speed'), ('İsabet: 3 can', 'accuracy'), ('Zihinden tahmin', 'mental'), ('Meydan okuma', 'challenge'), ('Ters hesap', 'reverse'), ('Formül tanıma', 'formula'), ('Tam model değeri', 'exact'), ('Adım adım', 'guided')]:
        pg.evaluate("localStorage.setItem('tol.lab.set', JSON.stringify({chs:['c7']}))"); go(pg, '#/lab/plan'); pg.click(f'.hchip:has-text("{m}")'); pg.click('.st-go'); pg.wait_for_selector('.lb-q'); T('mode ' + sel, pg.evaluate("JSON.parse(localStorage.getItem('tol.lab.run')).mode") == sel); 
        if pg.locator('.lb-in').count(): pg.keyboard.type('1'); pg.keyboard.press('Enter')
        else: pg.keyboard.press('1')
        pg.wait_for_timeout(60)
    go(pg, '#/lab/plan'); pg.click('.hchip:has-text("İsabet")'); pg.click('.st-go'); pg.wait_for_selector('.lb-q')
    for _ in range(3):
        if pg.locator('.lb-in').count(): pg.keyboard.type('987654321'); pg.keyboard.press('Enter')
        else:
            for k in '1234': pg.keyboard.press(k)
        pg.wait_for_timeout(300); pg.keyboard.press('Enter'); pg.wait_for_timeout(60)
        if pg.locator('.rs-t').count(): break
    # plans, tools
    pg.evaluate("localStorage.setItem('tol.lab.set','{}')")
    for mn in (5, 60): go(pg, '#/lab'); mn = min(mn, 45); pg.click(f'.pt-now .st-lv:text-is("{mn} dk")'); pg.click('#day-start'); pg.wait_for_selector('.lb-q'); T(f'plan {mn}', re.search(r'1 / (\d+)', pg.inner_text('.lb-top')) and int(re.search(r'1 / (\d+)', pg.inner_text('.lb-top')).group(1)) > mn)
    go(pg, '#/lab/calc'); T('calculator price', '3.9823' in pg.inner_text('.lb-big')); pg.fill('[data-k=px]', '5'); pg.click('text=IV bul'); pg.wait_for_timeout(100); T('IV solved', abs(float(pg.input_value('[data-k=v]')) - 25.114) < 0.05 and '5' == pg.inner_text('.lb-big b >> nth=0'), pg.input_value('[data-k=v]')); pg.fill('[data-k=px]', '500'); pg.click('text=IV bul'); T('impossible premium refused', pg.locator('.toast').count() >= 1)
    for md in ('b76', 'gk', 'bac', 'am', 'bsm'): pg.select_option('.lb-form select', md); pg.wait_for_timeout(120); T('model ' + md, 'NaN' not in pg.inner_text('.two') and '∞' not in pg.inner_text('.two'), pg.inner_text('.lb-big'))
    go(pg, '#/lab/position'); opts = pg.evaluate("[...document.querySelector('.two select').options].map(o=>o.value).filter(Boolean)"); T('31 strategies', len(opts) == 31, len(opts))
    for o in opts: pg.select_option('.two select >> nth=0', o); pg.wait_for_timeout(30); tx = pg.inner_text('.rcol'); T('strategy ' + o, 'NaN' not in tx and pg.locator('.lb-svg').count() >= 1, tx[:200])
    pg.select_option('.two select >> nth=0', '9'); pg.wait_for_timeout(80); k0 = pg.input_value('[data-k=K] >> nth=1'); bx = pg.locator('.kd circle').nth(1).bounding_box(); pg.mouse.move(bx['x'] + 8, bx['y'] + 8); pg.mouse.down(); pg.mouse.move(bx['x'] + 60, bx['y'] + 8, steps=6); pg.mouse.up(); pg.wait_for_timeout(120); T('strike dragged', float(pg.input_value('[data-k=K] >> nth=1')) > float(k0), (k0, pg.input_value('[data-k=K] >> nth=1')))
    pg.click('text=Beni sına'); pg.wait_for_selector('.lb-q'); T('questions from position', pg.locator('.lb-in').count() == 1); pg.keyboard.press('Escape'); pg.wait_for_timeout(50)
    go(pg, '#/lab/table'); pg.click('.hchip:text-is("J Q K = 10")'); pg.click('.st-go'); pg.wait_for_selector('.lb-q'); T('card table shows its rules', 'K = 10' in pg.inner_text('.lb-ctx'), pg.inner_text('.lb-ctx')); go(pg, '#/lab/hedge')
    for t in ('Yol', '300 yol', 'Kendin yap'): pg.click(f'.lb-tabs .st-lv:text-is("{t}")'); pg.wait_for_timeout(500); T('hedge ' + t, 'NaN' not in pg.inner_text('.rcol'))
    for d in range(12): pg.click('text=Nötr'); pg.keyboard.press('Enter'); pg.wait_for_timeout(20)
    tx = pg.inner_text('.rcol'); m = re.search(r"K/Z'n ([−\d.,]+), maliyet ([\d.,]+)\. Günlük delta hedge ([−\d.,]+)", tx); f = lambda x: float(x.replace('−', '-').replace(',', '')); T('hand hedge equals rule within rounding', m and abs(f(m.group(1)) - f(m.group(3))) < 3, tx[:300])
    # interview: no verdict until the end
    go(pg, '#/lab/interview'); pg.click('.osb >> nth=0'); pg.wait_for_selector('.lb-q')
    for i in range(16): T('no verdict in interview', pg.locator('.lb-fb').count() == 0 and pg.locator('text=İpucu').count() == 0); pg.keyboard.type('1'); pg.keyboard.press('Enter'); pg.wait_for_timeout(290)
    T('interview report', '/16' in pg.inner_text('.rs-c'), pg.inner_text('.lb-run')[:120])
    go(pg, '#/lab/ref'); pg.click('.osb >> nth=0'); pg.wait_for_selector('.lb-q'); n0 = json.dumps(st(pg, 'st')); pg.keyboard.type('8'); pg.keyboard.press('Enter'); T('reference K01', pg.locator('.lb-v.good').count() == 1); T('reference does not touch skills', json.dumps(st(pg, 'st')) == n0)
    go(pg, '#/lab/mistakes'); T('mistakes listed', pg.locator('.lb-rq.pc').count() > 3); pg.locator('.lb-rq.pc summary').first.click(); pg.locator('.lb-rq.pc[open] .pill').first.click(); pg.wait_for_selector('.lb-q'); go(pg, '#/lab/progress'); T('progress table', pg.locator('.tbl tbody tr').count() >= 5)
    go(pg, '#/lab/library'); pg.click('button:has-text("Formül kartları")'); pg.wait_for_timeout(80); pg.keyboard.press(' '); pg.keyboard.press('3'); T('flashcard rated', len([k for k in st(pg, 'fc') if not k.startswith('r:')]) == 1)
    # backup merge keeps both sides
    r = pg.evaluate("""()=>{const a=JSON.parse(localStorage.getItem('tol.lab.st'));return a['c-sum'].n}"""); T('has data', r >= 11)
    # AI: off by default, no network; coach text has no answer before answering
    pg.evaluate("window.__sent=[]; window.__aiFetch=(u,o)=>{window.__sent.push(o&&o.body||'');return Promise.resolve(new Response(JSON.stringify({content:[{type:'text',text:'ok'}],data:[]}),{headers:{'content-type':'application/json'}}))}; localStorage.setItem('tol.ai.enabled','true'); localStorage.setItem('tol.ai.key','\"x\"'); localStorage.setItem('tol.ai.model','\"m\"'); location.hash='#/lab/s/s-04?step=3'"); pg.wait_for_timeout(200); pg.click('text=Başka çalışma biçimleri'); pg.click('text=Kendi başına'); pg.wait_for_selector('.lb-in'); pg.evaluate("window.__tmHandlers.ai()"); pg.wait_for_timeout(100); pg.fill('.ai-ta', 'yardım'); pg.keyboard.press('Enter'); pg.wait_for_timeout(200); sent = pg.evaluate('window.__sent.at(-1)') or ''; T('AI gets the question', 'QUESTION' in sent, sent[:200]); T('AI can answer when asked', 'FINAL ANSWER' in sent and 'Give it when the student asks' in sent); pg.evaluate("localStorage.setItem('tol.ai.strict','true')"); pg.fill('.ai-ta', 'cevap'); pg.keyboard.press('Enter'); pg.wait_for_timeout(200); sent = pg.evaluate('window.__sent.at(-1)') or ''; T('strict: AI not told the answer', 'FINAL ANSWER' not in sent and 'Do not reveal' in sent); pg.evaluate("localStorage.removeItem('tol.ai.strict')"); T('mistakes not shared when off', '| mine ' not in sent); T('typing in chat does not answer', pg.locator('.lb-fb').count() == 0)
    # coach language: separate from the app language, both-mode, translation button, language row always visible
    last = lambda: (lambda d: {**d, 'system': d['system'] if isinstance(d['system'], str) else ' '.join(x['text'] for x in d['system'])})(json.loads(pg.evaluate('window.__sent.at(-1)'))); T('Turkish by default', 'Always answer in natural, simple Turkish' in last()['system']); T('question sent in both languages', 'SORU (TR)' in last()['system'])
    pg.evaluate("window.__sent=[]"); pg.click('.ai-more'); pg.click('.ai-menu .seg-b:text-is("English")'); pg.locator('.ai-menu .xbtn').click(); pg.fill('.ai-ta', 'neden?'); pg.keyboard.press('Enter'); pg.wait_for_timeout(250); T('coach answers English in a Turkish app', 'Always answer in clear, simple English' in last()['system'] and pg.evaluate("document.documentElement.lang") == 'tr'); n0 = pg.evaluate('window.__sent.length'); pg.locator('.ai-tr').last.click(); pg.wait_for_timeout(250); T('one answer translated on request', pg.evaluate('window.__sent.length') == n0 + 1 and 'natural, simple Turkish' in last()['system']); pg.locator('.ai-tr').last.click(); pg.wait_for_timeout(80); T('switching back sends nothing', pg.evaluate('window.__sent.length') == n0 + 1)
    pg.click('.ai-more'); pg.click('.ai-menu .seg-b:text-is("İkisi")'); pg.locator('.ai-menu .xbtn').click(); pg.fill('.ai-ta', 'x'); pg.keyboard.press('Enter'); pg.wait_for_timeout(250); T('both languages', 'Turkish AND English' in last()['system'] and last()['max_tokens'] > 1500); T('no translate button in both mode', pg.evaluate("[...document.querySelectorAll('.ai-msg.assistant')].at(-1).querySelector('.ai-tr')") is None); T('no "null" in the coach panel', 'null' not in pg.inner_text('.ai-panel')); pg.click('.ai-close')
    pg.click('.side .lgp button:text-is("EN")'); pg.wait_for_timeout(150); T('app switches to English', 'Practise' in pg.inner_text('.main') or 'Submit' in pg.inner_text('.main'), pg.inner_text('.main')[:100]); T('choice of coach language kept', pg.evaluate("localStorage.getItem('tol.ai.lang')") == '"both"')
    # backup round trip and import from Trader Math Games 3.0.0
    go(pg, '#/lab/settings'); T('settings highlighted in the menu', pg.get_attribute('.side a.si.on', 'href') == '#/lab/settings'); T('settings page', pg.locator('.ai-lang, .lgp').count() >= 1 and 'null' not in pg.inner_text('.main')); snap = pg.evaluate("(()=>{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('tol.lab.'))d[k.replace('tol.','tdk.')]=localStorage.getItem(k)}d['tdk.hist.x']='[]';d['tdk.ai.key']='\"leak\"';return JSON.stringify({app:'spread-desk',data:d})})()"); n1 = st(pg, 'st')['c-sum']['n']; pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('tol.lab.')).forEach(k=>localStorage.removeItem(k))"); open('/tmp/b.json', 'w').write(snap); pg.set_input_files('input[type=file]', '/tmp/b.json'); pg.wait_for_timeout(300); T('old lab backup imported', (st(pg, 'st') or {}).get('c-sum', {}).get('n') == n1); T('nothing else imported', pg.evaluate("localStorage.getItem('tol.hist.x')") is None and pg.evaluate("localStorage.getItem('tol.ai.key')") == '"x"')
    fr = b.new_context(viewport={'width': 412, 'height': 900}).new_page(); fr.goto(U); T('first start asks the language', fr.locator('.wel').count() == 1); fr.click('.wel button:text-is("English")'); fr.wait_for_timeout(200); T('English chosen', 'Today' in fr.inner_text('.main')); fr.reload(); T('asked only once', fr.locator('.wel').count() == 0)
    T('no page errors desktop', not pg.er, pg.er[:3])
    # all lessons render in both languages, all sizes without sideways scroll
    ids = pg.evaluate("1") and json.loads(open('/tmp/lab-ids.json').read())
    for lang, vw, vh, tch in (('en', 1366, 860, False), ('tr', 360, 780, True), ('tr', 884, 1000, True), ('en', 1920, 1000, False), ('tr', 1000, 700, False)):
        pg = page(vw, vh, tch, lang)
        for i, s in enumerate(ids if vw in (1366, 360) else ids[::9]):
            pg.evaluate(f"location.hash='#/lab/s/{s}'"); pg.wait_for_timeout(12); r = pg.evaluate("({o:document.documentElement.scrollWidth-innerWidth,t:document.querySelector('.lb-les')?.innerText||'',k:document.querySelectorAll('.katex-error').length})"); T(f'lesson {s} {lang} {vw}', r['o'] <= 0 and not re.search('NaN|undefined|Infinity', r['t']) and len(r['t']) > 150 and not r['k'], r['t'][:120] + str(r['o'])); T('no null ' + s, not re.search(r'^(null|undefined)$', r['t'], re.M) and 'nullÇ' not in r['t'])
            if lang == 'en' and re.search('[ğşıİ]', r['t']): T('English only ' + s, False, re.findall(r'\S*[ğşıİ]\S*', r['t'])[:3])
        for h in ('', '/calc', '/position', '/hedge', '/plan', '/library', '/settings', '/interview', '/mistakes', '/progress', '/flash', '/ref', '/table', '/a/pos'): pg.evaluate(f"location.hash='#/lab{h}'"); pg.wait_for_timeout(120); T(f'page {h} {vw}', pg.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0)
        T(f'errors {vw}', not pg.er, pg.er[:3])
    # touch keypad and unfolding in the middle of a question
    pg = page(360, 780, True); go(pg, '#/lab/s/m-mul?step=3'); pg.click('text=Başka çalışma biçimleri'); pg.click('text=Kendi başına'); pg.wait_for_selector('.lb-pad'); T('system keyboard stays closed', pg.get_attribute('.lb-in', 'inputmode') == 'none')
    for c in ('1', '2', '−'): pg.locator('.lb-pad button', has_text=c).first.tap()
    T('keypad types', pg.input_value('.lb-in') == '−12', pg.input_value('.lb-in')); pg.set_viewport_size({'width': 884, 'height': 1000}); pg.wait_for_timeout(100); T('unfolding keeps the answer', pg.input_value('.lb-in') == '−12'); pg.locator('.lb-pad .ent').tap(); T('keypad submits', pg.locator('.lb-fb').count() == 1); hs = pg.evaluate("[...document.querySelectorAll('.lb-acts button')].map(b=>b.getBoundingClientRect().height)"); T('touch targets', min(hs) >= 38, hs)
    b.close()
print(f'{ok} passed, {len(bad)} failed'); sys.exit(1 if bad else 0)
