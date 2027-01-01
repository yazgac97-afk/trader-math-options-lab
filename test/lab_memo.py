#!/usr/bin/env python3
"""Memorise: learn, repeat on the right day, test. Answers come from Python's own fractions, not from the app."""
import ui20
import re, sys, json
from fractions import Fraction as Fr
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []; OUT = sys.argv[1] if len(sys.argv) > 1 else None
def T(n, c, i=''):
    global ok
    if c: ok += 1
    else: bad.append(n); print('FAIL', n, str(i)[:400])
ALL = {Fr(a, b) for b in range(2, 51) for a in range(1, b)}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(vw=1366, vh=860, touch=False, lang='tr'):
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch); pg = c.new_page(); pg.er = []
        pg.on('pageerror', lambda e: pg.er.append(str(e))); pg.on('console', lambda m: pg.er.append(m.text) if m.type == 'error' else None)
        pg.goto(U); pg.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.welcomed','true');localStorage.setItem('tol.opt',JSON.stringify({{'q.num':0}}))"); pg.reload(); return pg
    go = lambda pg, h: (pg.goto(U + '#/lab/terms'), pg.goto(U + h), pg.wait_for_timeout(80)); shot = lambda pg, n, **k: OUT and pg.screenshot(path=f'{OUT}/{n}.png', **k); mem = lambda pg: pg.evaluate("JSON.parse(localStorage.getItem('tol.lab.mem')||'{}')")
    wide = lambda pg: pg.evaluate("document.documentElement.scrollWidth-innerWidth")
    def q(pg):  # what is on the screen, read from the drawn formula
        t = pg.evaluate("""()=>{const e=document.querySelector('.mm-q .katex'); const fr=e.querySelector('.mfrac'); if(fr){const l=[...fr.querySelectorAll('.vlist > span')].filter(s=>s.querySelector('.mord')).map(s=>[s.getBoundingClientRect().top,s.textContent.replace(/\\u200b/g,'')]).sort((a,b)=>a[0]-b[0]); return 'F'+l[0][1]+'/'+l.at(-1)[1];} const x=e.textContent.replace(/[\\u200b\\s]/g,''); if(e.querySelector('.sqrt')) return 'R'+x.match(/\\d+/)[0]; if(e.querySelector('.msupsub')) return 'S'+x.match(/^(\\d+)2=/)[1]; return 'D'+x.match(/[\\d.]+/)[0];}""")
        k, v = t[0], t[1:]
        if k == 'F': a = Fr(v); return t, f'{float(a):.4f}' if (a * 10**5).denominator != 1 else str(float(a))
        if k == 'S': return t, str(int(v) ** 2)
        if k == 'R': return t, str(round(int(v) ** .5))
        c = min((x for x in ALL), key=lambda x: (abs(float(x) - float(v)) > 6e-5, x.denominator)); return t, f'{c.numerator}/{c.denominator}'
    def ans(pg, s): pg.locator('.lb-in').fill(s); pg.keyboard.press('Enter')
    pg = page(); go(pg, '#/lab'); pg.click('.side a:has-text("Hesap")'); pg.wait_for_timeout(80); T('Ezber is in the group', 'Ezber' in pg.inner_text('.ssb'), (pg.url, pg.inner_text('.ssb'))); pg.click('.ssb a:has-text("Ezber")'); pg.wait_for_selector('.mm'); T('starts with new facts', '5 yeni bilgi' in pg.inner_text('.pt-now')); shot(pg, 'mm-home', full_page=True)
    pg.click('a:has-text("Yeni öğren")'); pg.wait_for_selector('.mm-t'); T('teaches first', '0.5' in pg.inner_text('.mm-f').replace('\n', '')); [pg.keyboard.press('Enter') for _ in range(4)]; shot(pg, 'mm-teach'); T('five shown', '5 / 5' in pg.inner_text('.lb-top')); pg.keyboard.press('Enter'); pg.wait_for_selector('.mm-q')
    ask = []; missed = None
    for i in range(40):
        if not pg.locator('.mm-q').count(): break
        t, a = q(pg); ask.append(t)
        if i == 2: missed = t; ans(pg, '1/9' if '/' in a else '0.99'); T('a miss teaches at once', pg.locator('.lb-v.bad').count() == 1 and pg.locator('.mm-f').count() == 1 and pg.locator('.mm-h').count() == 1); shot(pg, 'mm-miss'); ans(pg, '5'); T('has to be typed', 'yaz' in pg.inner_text('.lb-err')); ans(pg, a); continue
        i == 0 and shot(pg, 'mm-ask'); ans(pg, a); T('accepted ' + t, pg.locator('.mm-ok').count() == 1, (t, a, pg.inner_text('.lb-q'))); pg.wait_for_timeout(720)
    T('both directions, missed one comes back twice', len(ask) == 12 and ask.count(missed) == 3, ask); T('summary', '9 / 10' in pg.inner_text('.qe')); m = mem(pg); T('plan stored: tomorrow', len(m) == 10 and all(x['b'] == 1 for x in m.values())); shot(pg, 'mm-end')
    go(pg, '#/lab/memo'); T('nothing due the same day, rest of the set next', '4 yeni bilgi' in pg.inner_text('.pt-now')); D = 86400000
    pg.context.close(); pg = page(); keep = json.dumps(m); pg.evaluate("([m,d])=>{for(const k in m) m[k].due-=d; localStorage.setItem('tol.lab.mem',JSON.stringify(m))}", [m, 2 * D]); go(pg, '#/lab/memo'); T('due the next day', 'Bugün 10 tekrar' in pg.inner_text('.pt-now'), pg.inner_text('.pt-now')); pg.click('a:has-text("Tekrar et")'); pg.wait_for_selector('.mm-q')
    for i in range(10): ans(pg, q(pg)[1]); pg.wait_for_timeout(700)
    T('review moves them on three days', all(x['b'] == 2 for x in mem(pg).values()) and 'Hatasız' in pg.inner_text('.mm'), mem(pg)); go(pg, '#/lab/memo'); T('nothing left today', 'tekrar var' not in pg.inner_text('.pt-now'))
    # rounding, refusal of the question itself, not knowing
    pg.evaluate("localStorage.setItem('tol.lab.memo',JSON.stringify({dir:'>'}))"); go(pg, '#/lab/memo/learn?s=f3'); pg.click('text=Bunları biliyorum'); pg.wait_for_selector('.mm-q'); t, a = q(pg); ans(pg, t[1:]); T('the fraction itself is no answer', 'Kesir olarak değil' in pg.inner_text('.lb-err')); ans(pg, str(int(float(a) * 100))); T('too rough: one more digit', 'basamak daha' in pg.inner_text('.lb-err') and pg.locator('.mm-ok').count() == 0); ans(pg, f'%{float(a) * 100:.1f}'.replace('.', ',')); T('%14,3 is fine', pg.locator('.mm-ok').count() == 1); pg.wait_for_timeout(700); pg.click('text=İpucu'); T('hint does not give the result', q(pg)[1][:4] not in pg.inner_text('.lb-help'), (q(pg), pg.inner_text('.lb-help'))); pg.click('text=Yolu göster'); T('not knowing teaches', pg.locator('.mm-f').count() == 1)
    # the test
    pg.evaluate("localStorage.setItem('tol.lab.memo',JSON.stringify({sets:['f2','s2'],n:10}))"); go(pg, '#/lab/memo/exam'); shot(pg, 'mm-exam0', full_page=True); pg.click('text=Sınavı başlat'); wrong = []; right = {}
    for i in range(10):
        t, a = q(pg); T('no hint in the test', pg.locator('text=İpucu').count() == 0)
        if i in (1, 4): wrong.append(t); ans(pg, '1/9' if '/' in a else '3')
        elif i == 6: wrong.append(t); pg.click('text=Bilmiyorum')
        else: ans(pg, a)
        i < 9 and T('no verdict during the test', pg.locator('.lb-v').count() == 0 and f'{i + 2} / 10' in pg.inner_text('.lb-top'))
    x = pg.inner_text('.mm'); T('report', '7 / 10' in x and '70 / 100' in x and pg.locator('.mm-r').count() == 3, x); shot(pg, 'mm-exam1', full_page=True); pg.click('text=Kaçan 3 taneyi çalış'); pg.wait_for_selector('.mm-t'); T('practises exactly the missed', '/ 3' in pg.inner_text('.lb-top') and 'Kaçırdıkların' in pg.inner_text('.mm')); go(pg, '#/lab/memo'); T('last test shown', '10 soruda 7 doğru' in pg.inner_text('.pt-now'))
    pg.evaluate("localStorage.setItem('tol.lab.memo',JSON.stringify({sets:['s1'],n:0,secs:5,dir:'>'}))"); go(pg, '#/lab/memo/exam'); pg.click('text=Sınavı başlat'); T('all nine, with a clock', '1 / 9' in pg.inner_text('.lb-top') and 'sn' in pg.inner_text('.lb-top')); T('AI and S are off in the test', pg.evaluate("(window.__tmHandlers.snip(), document.querySelectorAll('.snip').length)") == 0); pg.wait_for_selector('text=2 / 9', timeout=7000); T('time runs out', True); pg.click('text=Sınavı bitir'); T('can be ended early', '0 / 1' in pg.inner_text('.mm'))
    # table
    go(pg, '#/lab/memo/table'); T('whole table', pg.locator('.mm-c').count() == 113); shot(pg, 'mm-table', full_page=True); pg.click('button:text-is("Cevapları kapat")'); T('covered', pg.locator('.mm-c.hid').count() == 113); pg.locator('.mm-c').first.click(); T('opens one', pg.locator('.mm-c.hid').count() == 112)
    for i in range(0, 113, 7):
        tx = pg.locator('.mm-c').nth(i).evaluate("e=>e.querySelector('b').textContent"); T('table value', float(tx) > 0)
    T('no errors', not pg.er, pg.er); pg.er.clear()
    # backup keeps the newer state
    r = pg.evaluate("document.body.dataset.x='';JSON.stringify(Object.keys(localStorage).filter(k=>/mem/.test(k)))"); T('stored under the app prefix', 'tol.lab.mem' in r)
    for vw in (360, 840):
        for lang in ('tr', 'en'):
            m2 = page(vw, 780, True, lang)
            for hs in ['', '/learn', '/exam', '/table']: go(m2, '#/lab/memo' + hs); T(f'fits {vw} {hs}', wide(m2) <= 0, wide(m2)); x = m2.inner_text('.main'); lang == 'en' and T('English only ' + hs, not re.search('[ğışİ]', x), re.findall('.{12}[ğışİ].{12}', x)); vw == 360 and lang == 'tr' and shot(m2, 'mm-m' + hs.replace('/', '-'))
            m2.evaluate("localStorage.setItem('tol.lab.memo',JSON.stringify({sets:['f2'],n:10,dir:'>'}))"); go(m2, '#/lab/memo/learn'); m2.locator('.mm-t .txtb').last.click(); m2.wait_for_selector('.mm-q'); t, a = q(m2); T('keypad on the first screen', m2.evaluate("document.querySelector('.lb-pad').getBoundingClientRect().bottom<=innerHeight"), m2.evaluate("document.querySelector('.lb-pad').getBoundingClientRect().bottom")); vw == 360 and lang == 'tr' and shot(m2, 'mm-m-ask')
            for ch in a: m2.locator(f'.mm-pad button:text-is("{ch}")').click()
            m2.locator('.mm-pad .ent').click(); T('keypad works', m2.locator('.mm-ok').count() == 1); T('no errors phone', not m2.er, m2.er); m2.context.close()
    b.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(bool(bad))
