#!/usr/bin/env python3
"""Formula book and USDTRY desk in the browser: every page in both languages on phone and desktop, then the quizzes, the desk and the backup of progress."""
import ui20
import json, sys
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []
def T(n, c, x=''):
    global ok
    if c: ok += 1
    else: bad.append(n); print('FAIL', n, str(x)[:300])
SCAN = r"""()=>{const m=document.querySelector('.main'),o=[];const w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,p=n.parentElement;if(p.closest('.katex'))continue;if(/[\\^¦]|_\{|undefined|NaN|\[object|\$/.test(n.nodeValue))o.push('text: '+n.nodeValue.slice(0,120));}
if(m.querySelector('.katex-error'))o.push('katex-error');const r=document.documentElement;if(r.scrollWidth>r.clientWidth+1)o.push('page wider than screen '+r.scrollWidth);for(const e of m.querySelectorAll('.bk-ps .katex-html,.bk-ds .katex-html,.bk-top .katex-html')){const b=e.getBoundingClientRect();if(b.height>150)o.push('formula too tall '+b.height)}return o}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for vw, vh, lang in [(390, 844, 'tr'), (1366, 900, 'en'), (884, 1000, 'tr')]:
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=vw < 1000); g = c.new_page(); er = []; g.on('pageerror', lambda e: er.append(str(e))); g.on('console', lambda m: er.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None); g.goto(U); g.evaluate("(l)=>{localStorage.setItem('tol.lang',l);localStorage.setItem('tol.welcomed','true')}", lang); g.reload(); W = f'{lang}{vw}: '; tr = lang == 'tr'; go = lambda h: (g.evaluate("(h)=>{location.hash=h}", h), g.wait_for_timeout(35))
        go('#/lab/book'); T(W + '15 topics', g.locator('.bk-c').count() == 15); chs = g.evaluate("[...document.querySelectorAll('.bk-c')].map(a=>a.getAttribute('href'))"); ids = []; T(W + 'home', g.evaluate(SCAN) == [], g.evaluate(SCAN))
        for h in chs: go(h); r = g.evaluate(SCAN); T(W + h, r == [], r); ids += g.evaluate("[...document.querySelectorAll('.bk .td a')].map(a=>a.getAttribute('href'))")
        T(W + '258 pages', len(set(ids)) == 258, len(set(ids)))
        for h in ids: go(h); r = g.evaluate(SCAN); T(W + h, r == [] and g.locator('.bk-pg h2').count() == 7, r)
        go('#/lab/book/errors'); g.wait_for_timeout(600); r = g.evaluate(SCAN); T(W + 'errors page', r == [] and g.locator('.bk-er a').count() > 100, r)
        go('#/lab/book'); g.fill('.bk-se', 'stirling'); T(W + 'search', g.locator('.bk .td a').count() == 1); g.fill('.bk-se', 'zzzz'); T(W + 'search empty', g.locator('.bk .td a').count() == 0)
        # own numbers
        go('#/lab/book/int-r72'); g.click('.bk-own summary'); g.fill('.bk-in input', '36'); T(W + 'own numbers', '36' in g.inner_text('.bk-q') and g.inner_text('.bk-w .bk-c b >> nth=0') == '2' and '2.254' in g.inner_text('.bk-w'), g.inner_text('.bk-w')); g.fill('.bk-in input', '0'); g.wait_for_timeout(30); T(W + 'zero does not crash', not er, er); g.click('.bk-pg .lb-acts >> nth=0 >> button'); T(W + 'new example', g.locator('.bk-w .bk-c').count() == 1)
        # quiz: solve everything with the engine shown on the page
        def play(n, wrong=0, sel='.bk'):
            seen = 0
            for k in range(80):
                if g.locator(sel + ' .lb-big').count(): return seen
                kind = g.inner_text('.bk-qc .lb-tag span >> nth=0'); seen += 1; inp = g.locator('.bk-qc .lb-in'); r = g.evaluate(SCAN); T(W + 'question text ' + kind, r == [], r)
                if inp.count():
                    if wrong and seen <= wrong: inp.fill('123456789')
                    elif seen % 5 == 0: g.locator('.lb-help .txtb >> nth=1').click(); T(W + 'way shown', g.locator('.bk-qc .bk-w').count() == 1); g.click('.lb-go'); g.wait_for_timeout(40); continue
                    else: inp.fill('x'); inp.press('Enter'); T(W + 'asks for a number', g.inner_text('.bk-qc .lb-err') != ''); inp.fill('0,5')
                    g.locator('.bk-qc .lb-in').press('Enter'); g.wait_for_timeout(45); T(W + 'solution shown', g.locator('.bk-qc .bk-w').count() == 1); r = g.evaluate(SCAN); T(W + 'solution text', r == [], r)
                else:
                    T(W + 'four options', g.locator('.bk-qc .lb-opt button').count() == 4); g.keyboard.press('2') if sel == '.bk' else g.locator('.bk-qc .lb-opt button >> nth=1').click(); g.wait_for_timeout(45); T(W + 'right one marked', g.locator('.bk-qc .lb-opt .good').count() == 1)
                T(W + 'next focused', g.evaluate("document.activeElement?.classList.contains('lb-go')")); g.keyboard.press('Enter'); g.wait_for_timeout(45)
            return -1
        go('#/lab/book/test?c=exp'); g.click('.lb-plan .pbtn.pri2'); g.wait_for_timeout(60); n = play(15, 2); T(W + 'topic test ends', n >= 15, n); st = json.loads(g.evaluate("localStorage.getItem('tol.lab.book')")); T(W + 'progress kept', len(st) >= 10 and all(k.startswith('exp-') for k in st), st)
        go('#/lab/book'); g.wait_for_timeout(60); T(W + 'missed button', g.locator('a[href="#/lab/book/weak"]').count() == 1); go('#/lab/book/weak'); T(W + 'missed quiz', g.locator('.bk-qc').count() == 1)
        # empty Enter skips
        for _ in range(12):
            if g.locator('.bk-qc .lb-in').count(): break
            g.locator('.lb-help .txtb').last.click(); g.wait_for_timeout(40)
        if g.locator('.bk-qc .lb-in').count(): a = g.inner_text('.bk-z .lb-m >> nth=0'); g.locator('.bk-qc .lb-in').press('Enter'); g.wait_for_timeout(50); T(W + 'empty Enter skips', g.locator('.lb-big').count() or g.inner_text('.bk-z .lb-m >> nth=0') != a, a)
        go('#/lab/book/fxd-cip'); g.click('.bk-pg .lx .pbtn.pri2'); g.wait_for_timeout(60); n = play(5, 0, '.bk-z'); T(W + 'inline quiz ends', n >= 5, n)
        # a right answer is accepted: read the numbers from the desk instead
        go('#/lab/fxd'); g.wait_for_timeout(60); r = g.evaluate(SCAN); T(W + 'desk', r == [], r); num = lambda i: g.inner_text(f'.fd-c b >> nth={i}'); f = lambda k, v: (g.locator(f'.fd [data-k={k}]').click(), g.locator(f'.fd [data-k={k}]').fill(v))
        f('S', '50'); f('t', '40'); f('u', '4'); f('d', '91'); F = 50 * (1 + .4 * 91 / 365) / (1 + .04 * 91 / 360); T(W + 'CIP', num(0) == f'{F:.4f}', (num(0), F)); T(W + 'points', num(2).startswith(f'{F - 50:.4f}'), num(2)); f('F', f'{F:.4f}'); T(W + 'implied TRY', '40.00' in num(4), num(4)); T(W + 'implied USD', '4.00' in num(5), num(5)); T(W + 'basis zero', num(6).startswith('0'), num(6)); T(W + 'typing keeps the cursor', g.evaluate("document.activeElement.dataset.k") == 'F')
        f('d', '0'); f('d', ''); T(W + 'days never zero', '∞' not in g.inner_text('.fd') and 'NaN' not in g.inner_text('.fd')); g.locator('.fd details summary').click(); g.fill('.fd textarea', '0127 52,98\n2027-02-26 54.151\n120 57.2'); g.locator('.fd details .pbtn').click(); g.wait_for_timeout(40); T(W + 'own curve', g.locator('.fd-t tbody tr').count() == 3, g.inner_text('.fd-t')); g.fill('.fd textarea', 'abc'); g.locator('.fd details .pbtn').click(); T(W + 'bad line named', 'abc' in g.inner_text('.fd details .lb-err'))
        g.evaluate("()=>{window.__fxFetch=async(u)=>{window.__u=u;return new Response(JSON.stringify({amount:1,base:'USD',date:'2026-12-24',rates:{TRY:51.4321}}))}}"); g.locator('.fd button:has-text("%s")' % ('Güncel kuru çek' if tr else 'Fetch the current rate')).click(); g.wait_for_timeout(80); T(W + 'rate fetched', g.input_value('.fd [data-k=S]') == '51.4321' and g.evaluate('window.__u').startswith('https://api.frankfurter.dev/')); g.evaluate("()=>{window.__fxFetch=async()=>{throw new Error('off')}}"); g.locator('.fd button:has-text("%s")' % ('Güncel kuru çek' if tr else 'Fetch the current rate')).click(); g.wait_for_timeout(80); T(W + 'offline keeps the rate', g.input_value('.fd [data-k=S]') == '51.4321'); g.reload(); g.wait_for_timeout(150); T(W + 'desk remembered', g.input_value('.fd [data-k=S]') == '51.4321')
        T(W + 'in the menu', g.locator('.side a[href="#/lab/formulas"]').count() == 1); T(W + 'no errors', not er, er[:4]); c.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(1 if bad else 0)
