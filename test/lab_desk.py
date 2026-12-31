#!/usr/bin/env python3
"""1.10.0: Enter skips, calculator, arithmetic exercises, lessons under the card sets, solved examples, three steps of the day."""
import ui20
import re, sys
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []
def T(n, c, i=''):
    global ok
    if c: ok += 1
    else: bad.append(n); print('FAIL', n, str(i)[:300])
def ev(t): return eval(t.replace('×', '*').replace('÷', '/').replace('−', '-'))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(vw=1366, vh=860, touch=False, lang='tr'):
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch); g = c.new_page(); g.er = []
        g.on('pageerror', lambda e: g.er.append(str(e))); g.goto(U); g.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.welcomed','true')"); g.reload(); return g
    def go(g, h): g.goto(U + '#/lab/terms'); g.goto(U + h); g.wait_for_timeout(420)
    st = lambda g, k: g.evaluate(f"JSON.parse(localStorage.getItem('tol.{k}')||'null')"); wide = lambda g: g.evaluate("document.documentElement.scrollWidth-innerWidth")
    KS = ['add', 'sub', 'mul', 'div', 'rem', 'int', 'inm', 'dad', 'dmu', 'ddi', 'fra', 'frm', 'ord']; X = ['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7']; S = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'y1', 'y2', 'o1', 'o2', 'o3', 'o4']
    for vw, vh, tc in ((1500, 900, False), (884, 1000, True), (360, 780, True)):
        for lang in ('tr', 'en'):
            g = page(vw, vh, tc, lang)
            for h in ['#/lab', '#/lab/work', '#/lab/arith', '#/lab/nums', '#/lab/nums/table', '#/lab/nums/exam', '#/lab/memo', '#/lab/basics'] + ['#/lab/arith/' + k for k in KS] + ['#/lab/nums/set?s=' + x for x in X] + ['#/lab/basics/set?s=' + x for x in S] + ['#/lab/s/q-two?step=2', '#/lab/s/s-04?step=2', '#/lab/c/c11']:
                go(g, h); T(f'fits {vw} {h}', wide(g) <= 0, wide(g)); x = g.inner_text('.main'); T(f'clean {h}', not re.search(r'undefined|NaN|\[object|\\text|\\dfrac', x), x[:200]); T(f'math {h}', g.locator('.main .katex-error').count() == 0)
                if lang == 'en': T('English only ' + h, not re.search('[ğışİ]', x), re.findall('.{12}[ğışİ].{12}', x)[:3])
                if 'set?s=' in h: T('five parts ' + h, g.locator('.lx h2').count() == 5); g.locator('.lx-a').first.click(); T('opens', g.locator('.lx-a.on').count() == 1); n = g.locator('.lx .lx-e').count(); g.locator('.lx .pbtn').first.click(); T('one more example', g.locator('.lx .lx-e').count() == n + 1); T('still fits', wide(g) <= 0)
                if 'step=2' in h: T('five examples', g.locator('.lx-e').count() == 5); g.click('.lx .pct .txtb'); T('all open', g.locator('.lx-e[open] .lb-v').count() == 5); g.click('.lx .lb-acts .pbtn'); T('ten', g.locator('.lx-e').count() == 10); T('fits open', wide(g) <= 0)
            T('no errors', not g.er, g.er)
    # Enter on an empty box
    g = page(); go(g, '#/lab/s/m-add?step=3'); g.click('text=Alıştırmaya başla'); g.wait_for_timeout(450); g.keyboard.press('Enter'); g.wait_for_timeout(120); T('runner: skipped', st(g, 'lab.run')['i'] == 1 and st(g, 'lab.run')['res'][0].get('skip'), st(g, 'lab.run')['res']); g.keyboard.press('Enter'); T('not twice at once', st(g, 'lab.run')['i'] == 1); g.wait_for_timeout(420); g.keyboard.type('7'); g.keyboard.press('Enter'); g.wait_for_timeout(100); T('a typed answer is judged', g.locator('.lb-fb').count() == 1); g.wait_for_timeout(400); g.keyboard.press('Enter'); g.wait_for_timeout(100); T('then on', st(g, 'lab.run')['i'] == 2)
    go(g, '#/lab/basics/learn?s=d2'); g.click('text=Bunları biliyorum'); g.wait_for_timeout(420); q = g.inner_text('.mm-n.ask'); g.keyboard.press('Enter'); g.wait_for_timeout(100); T('cards: next one, nothing judged', g.inner_text('.mm-n.ask') != q and not st(g, 'lab.mem'))
    for _ in range(9): g.wait_for_timeout(330); g.keyboard.press('Enter')
    g.wait_for_timeout(200); T('skipping everything ends the round', 'Cevap verilmedi' in g.inner_text('.mm'), g.inner_text('.mm')[:200])
    go(g, '#/lab/basics/exam'); g.click('text=Sınavı başlat'); g.wait_for_timeout(420); g.keyboard.press('Enter'); g.wait_for_timeout(80); T('test: next', '2 /' in g.inner_text('.lb-top'))
    go(g, '#/lab/cards/odds'); g.wait_for_timeout(400); q = g.inner_text('.cr-felt') + g.inner_text('.lb-qt'); g.locator('.lb-in').focus(); g.keyboard.press('Enter'); g.wait_for_timeout(200); T('card room: next', g.inner_text('.cr-felt') + g.inner_text('.lb-qt') != q and g.locator('.lb-err').inner_text() == '')
    g.evaluate("localStorage.setItem('tol.opt', JSON.stringify({'q.enter':0}))"); go(g, '#/lab/s/m-add?step=3'); g.click('text=Alıştırmaya başla'); g.wait_for_timeout(450); g.keyboard.press('Enter'); g.wait_for_timeout(100); T('can be switched off', st(g, 'lab.run')['i'] == 0); g.evaluate("localStorage.removeItem('tol.opt')")
    # arithmetic, answered from the question on the screen
    g = page(); js = "(()=>{const a=[...document.querySelectorAll('.ar-q .katex-html')][0];return a.innerText})()"
    for k in ['add', 'sub', 'mul', 'div', 'rem', 'int', 'inm', 'dad', 'dmu', 'ddi', 'ord']:
        go(g, '#/lab/arith/run?k=' + k); t = re.sub(r'\s|\u200b', '', g.evaluate(js)).split('=')[0]; v = ev(t)
        if k == 'rem': a, c = map(int, re.split('÷', t)); g.keyboard.type(str(a // c)); g.keyboard.press('Enter'); T('goes to the remainder', g.evaluate("document.activeElement.getAttribute('aria-label')") == 'Kalan'); g.keyboard.type(str(a % c))
        else: g.keyboard.type(('%.6f' % v).rstrip('0').rstrip('.'))
        g.keyboard.press('Enter'); g.wait_for_timeout(80); T('right ' + k, g.locator('.lb-v.good').count() == 1, (t, v, g.inner_text('.ar-run')[:200])); T('solution under it ' + k, g.locator('.ar-sol .ar-ln .katex').count() >= 1); sm = g.locator('.ar-w').count(); T('written method ' + k, sm == 1 or k in ('inm', 'ord', 'int'))
        g.keyboard.press('Enter'); g.wait_for_timeout(80); T('Enter goes on ' + k, '2 / 10' in g.inner_text('.lb-top'))
    T('counted', st(g, 'lab.ar.st')['add']['c'] == 1); go(g, '#/lab/arith/run?k=mul'); g.keyboard.type('1'); g.keyboard.press('Enter'); g.wait_for_timeout(80); T('wrong, explained', g.locator('.lb-v.bad').count() == 1 and g.locator('.ar-sol').count() == 1); q1 = re.sub(r'\s', '', g.evaluate(js)).split('=')[0]; T('kept', len(st(g, 'lab.ar.mis')) == 1)
    g.keyboard.press('Enter'); g.wait_for_timeout(330); g.keyboard.press('Enter'); g.wait_for_timeout(330); T('skip is not a miss', len(st(g, 'lab.ar.mis')) == 1); g.keyboard.press('Enter'); g.wait_for_timeout(100); q3 = re.sub(r'\s', '', g.evaluate(js)).split('=')[0]; T('the missed one comes back', q3 == q1 and 'Bir daha' in g.inner_text('.lb-tag'), (q1, q3)); g.keyboard.type(str(ev(q1))); g.keyboard.press('Enter'); go(g, '#/lab/arith'); T('repeat offered', 'Yanlışlarını tekrar et' in g.inner_text('.main')); g.click('a[href="#/lab/arith/miss"]'); g.wait_for_timeout(420); T('same numbers', re.sub(r'\s', '', g.evaluate(js)).split('=')[0] == q1); g.keyboard.type(str(ev(q1))); g.keyboard.press('Enter'); g.wait_for_timeout(80); T('two right answers clear it', st(g, 'lab.ar.mis') == []); g.keyboard.press('Enter'); g.wait_for_timeout(100); T('ends', 'Tamam' in g.inner_text('.ar-run')); go(g, '#/lab'); T('step two ticked', g.locator('.td a').nth(1).get_attribute('class') == 'ok')
    # calculator
    go(g, '#/lab/s/m-mul?step=3'); g.click('text=Alıştırmaya başla'); g.wait_for_timeout(300); g.keyboard.press('Control+j'); T('opens', g.locator('.kc').count() == 1); g.keyboard.type('1/7+2/7'); T('fraction result', '0.428571428571' in g.inner_text('.kc-r') and g.locator('.kc-r .katex').count() == 1, g.inner_text('.kc-r')); g.keyboard.press('Enter'); T('history', st(g, 'calc.h')[0][0] == '1/7+2/7'); T('question untouched', st(g, 'lab.run')['i'] == 0); g.click('.kc-g button:text-is("C")')
    for i in range(5):
        g.locator('.kc-t button').nth(i).click(); n = g.locator('.kc-k button').count(); T('keys', n >= 12)
        for j in range(n): g.click('.kc-g button:text-is("C")'); g.locator('.kc-k button').nth(j).click(); T(f'key {i}.{j}', g.locator('.kc-r>b').count() == 1)
    g.click('.kc-g button:text-is("C")'); g.keyboard.type('6*7'); g.click('text=Cevaba yaz'); T('into the answer', g.locator('.main .lb-in').input_value() == '42'); g.click('text=Değerleri gizle'); T('values hidden', '•••' in g.inner_text('.kc-k')); g.locator('.kc-in').focus(); g.keyboard.press('Escape'); T('closes', g.locator('.kc').count() == 0 and st(g, 'lab.run')['i'] == 0); T('no errors', not g.er, g.er); bx = g.evaluate("(()=>{const a=document.querySelector('.kc-bub').getBoundingClientRect(),b=document.querySelector('.ai-bub').getBoundingClientRect();return a.bottom<=b.top||b.bottom<=a.top||a.right<=b.left})()"); T('two buttons apart', bx)
    for w in ((884, 1000), (360, 780)): g = page(*w, True); g.click('.sm-calc'); g.wait_for_timeout(150); r = g.evaluate("(()=>{const r=document.querySelector('.kc').getBoundingClientRect();return [r.left,r.right-innerWidth,r.bottom-innerHeight,r.top]})()"); T('calculator fits', r[0] >= 0 and r[1] <= 0 and r[2] <= 0 and r[3] >= 0, r); T('page fits', wide(g) <= 0); g.screenshot(path=f'/tmp/kc{w[0]}.png'); g.click('.kc .xbtn'); T('x closes', g.locator('.kc').count() == 0)
    b.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(1 if bad else 0)
