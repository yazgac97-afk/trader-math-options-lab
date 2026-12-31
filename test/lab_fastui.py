#!/usr/bin/env python3
"""Fast maths in the browser: all ten modules played with right and wrong answers, finished modules kept, shown and restored."""
import ui20
import json, re, sys
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []
def T(n, c, x=''):
    global ok
    if c: ok += 1
    else: bad.append(n); print('FAIL', n, str(x)[:300])
SCAN = open('/home/claude/trader-math-options-lab/test/lab_bookui.py').read().split('SCAN = r"""')[1].split('"""')[0]
SOLVE = r"""()=>{const a=document.querySelector('.fm-q[data-tex]');if(!a)return null;let x=a.dataset.tex.replace(/=\\,\?|\\approx\\,\?|\\,\\%$|\\displaystyle/g,'');const pc=/\\frac/.test(x)?100:1;x=x.replace(/\{,\}/g,'').replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g,'(($1)/($2))').replace(/\\sqrt\{([^{}]*)\}/g,'Math.sqrt($1)').replace(/\\times/g,'*').replace(/\\div/g,'/').replace(/\\%/g,'/100').replace(/\\ \\text\{([^}]*)\}/,(m,w)=>({birler:'',onlar:'*10','yüzler':'*100',binler:'*1000','on binler':'*10000',ones:'',tens:'*10',hundreds:'*100',thousands:'*1000','ten thousands':'*10000'})[w]);return +(Function('return '+x)()*pc).toFixed(6)}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for vw, vh, lang in [(390, 844, 'tr'), (1366, 900, 'en'), (884, 1000, 'tr')]:
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=vw < 1000, is_mobile=vw < 600); g = c.new_page(); er = []; g.on('pageerror', lambda e: er.append(str(e))); g.on('console', lambda m: er.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None); g.goto(U); g.evaluate("(l)=>{localStorage.setItem('tol.lang',l);localStorage.setItem('tol.welcomed','true')}", lang); g.reload(); W = f'{lang}{vw}: '; tr = lang == 'tr'; w = lambda t=40: g.wait_for_timeout(t); go = lambda h: (g.evaluate("(h)=>{location.hash=h}", h), w(60)); sc = lambda n: T(W + n, g.evaluate(SCAN) == [], g.evaluate(SCAN)); done = lambda: json.loads(g.evaluate("localStorage.getItem('tol.lab.done')") or '{}'); inp = '.fm .lb-ans .lb-in'
        go('#/lab/fast'); T(W + 'ten modules', g.locator('.bk-c').count() == 10); sc('home')
        for m, n in [('add', 3), ('sub', 3), ('mul', 4), ('div', 3), ('neg', 3), ('dec', 3)]:
            go('#/lab/fast/' + m); T(W + m + ' tricks', g.locator('.fm .lx').count() == n); sc(m); g.locator('.fm .lb-acts .pbtn.pri2').first.click(); w(); k = 0
            while not g.locator('.lb-big').count() and k < 30:
                a = g.evaluate(SOLVE); wrong = k == 1; g.fill(inp, '987654' if wrong else str(a)); g.press(inp, 'Enter'); w(); T(W + m + (' wrong named' if wrong else ' right accepted'), g.locator('.lb-v.bad' if wrong else '.lb-v.good').count() == 1, a); T(W + m + ' steps shown', g.locator('.fm-w > div').count() >= 1); sc(m + ' answer'); T(W + 'next focused', g.evaluate("document.activeElement.classList.contains('lb-go')")); g.keyboard.press('Enter'); w(); k += 1
            T(W + m + ' ends after 13', k == 13, k)
        go('#/lab/fast/mul'); g.locator('.fm .lb-acts .pbtn.pri2').first.click(); w(); q = g.inner_text('.fm-q'); g.press(inp, 'Enter'); w(); T(W + 'empty Enter skips', g.inner_text('.lb-m >> nth=0').startswith('2'))
        # a module finishes by itself when every trick is known
        g.evaluate("()=>{const d=JSON.parse(localStorage.getItem('tol.lab.fast'));for(const k of ['a-left','a-round','a-pair'])d.tr[k]={r:[1,1,1,1,1,1,1,1,1],n:9,ok:9,lv:3};localStorage.setItem('tol.lab.fast',JSON.stringify(d))}"); g.reload(); w(100); go('#/lab/fast/add'); g.locator('.fm .lb-acts .pbtn.pri2').first.click(); w()
        for _ in range(20):
            if g.locator('.lb-big').count(): break
            g.fill(inp, str(g.evaluate(SOLVE))); g.press(inp, 'Enter'); w(); g.keyboard.press('Enter'); w()
        T(W + 'finished by itself', 'fast:add' in done(), done())
        # speed round
        go('#/lab/fast/sprint'); sc('sprint'); g.locator('.hchip').nth(5).click(); g.locator('.hchip').nth(6).click(); g.locator('.pbtn.pri2').first.click(); w(80)
        for i in range(12): g.fill(inp, str(g.evaluate(SOLVE))); w(35)
        T(W + 'right answers move on', '12' in g.inner_text('.lb-m.pos'), g.inner_text('.lb-m.pos')); g.fill(inp, '99999.5'); g.press(inp, 'Enter'); w(); T(W + 'wrong is cleared', g.input_value(inp) == ''); g.press(inp, 'Enter'); w(); sc('sprint playing'); g.locator('.lb-top .txtb').click(); w(80); T(W + 'sprint result', '12' in g.inner_text('.lb-big') and g.locator('.fm-sl').count() >= 1); g.locator('.fm-sl summary').first.click(); sc('sprint result')
        # estimates
        go('#/lab/fast/est'); sc('est'); g.locator('.pbtn.pri2').first.click(); w()
        for i in range(10): a = g.evaluate(SOLVE); g.fill(inp, f'{a * (1.02 if i == 3 else 1):.6f}'); g.press(inp, 'Enter'); w(); T(W + 'est graded', g.locator('.lb-v.good').count() == 1 and g.locator('.fm-r > div').count() == 3, a); sc('est answer'); g.keyboard.press('Enter'); w()
        T(W + 'est points', '29 / 30' in g.inner_text('.lb-big'), g.inner_text('.lb-big')); T(W + 'est finished', 'fast:est' in done())
        # chains
        go('#/lab/fast/chain'); sc('chain'); g.evaluate("()=>{const o=JSON.parse(localStorage.getItem('tol.lab.fastset')||'{}');o.cs=0.12;localStorage.setItem('tol.lab.fastset',JSON.stringify(o))}"); g.reload(); w(100); g.evaluate("()=>{window.__c=[];new MutationObserver(()=>{const e=document.querySelector('.fm-ch');if(e&&window.__c.at(-1)!==e.textContent)window.__c.push(e.textContent)}).observe(document.body,{subtree:true,childList:true,characterData:true})}"); g.locator('.pbtn.pri2').first.click()
        for i in range(3):
            g.wait_for_selector(inp, timeout=8000); s = [x for x in g.evaluate('window.__c') if x and '?' not in x]; v = 0
            for x in s: y = x.split(' '); v = int(y[0]) if len(y) == 1 else {'+': v + int(y[1]), '−': v - int(y[1]), '×': v * int(y[1]), '÷': v // int(y[1])}[y[0]]
            g.evaluate('window.__c=[]'); g.fill(inp, str(v)); g.press(inp, 'Enter'); w(); T(W + 'chain right', g.locator('.lb-v.good').count() == 1, s); sc('chain answer'); g.evaluate('window.__c=[]'); g.keyboard.press('Enter')
        T(W + 'chain finished', 'fast:chain' in done())
        # rainbow
        go('#/lab/fast/rain')
        for z in range(5):
            g.locator('.hchip').nth(z).click(); w(); n = [2, 3, 3, 4, 5][z]
            for i in range(n): sc('rainbow learn'); T(W + 'arcs lit', g.locator('.fm-arc path[stroke-width="4.5"]').count() >= 1); g.click('.fm-nx'); w(20)
            T(W + 'learn ends with the product', '=' in g.inner_text('.fm .lx-p b'), z)
        g.fill('.fm .lb-acts .inp', '86 74'); g.press('.fm .lb-acts .inp', 'Enter'); [g.click('.fm-nx') for _ in range(3)]; T(W + 'own numbers', '6,364' in g.inner_text('.fm .lx-p >> nth=0') or '6364' in g.inner_text('.fm .lx-p >> nth=0'), g.inner_text('.fm .lx-p >> nth=0'))
        g.locator('.fm .sgm button').nth(1).click(); w(); k = 0; g.fill(inp, '777777'); g.press(inp, 'Enter'); w(); T(W + 'slip explained', g.inner_text('.lb-err') != '')
        while g.locator(inp).count() and k < 12: g.fill(inp, str(g.evaluate(SOLVE))); w(); k += 1
        T(W + 'guided ends', g.locator('.lb-v.good').count() == 1 and k == 10, k); sc('guided')
        g.locator('.fm .sgm button').nth(2).click(); w(); g.locator('.hchip').nth(2).click(); w(); g.locator('.lb-plan .st-lv').nth(1).click(); w()
        for i in range(5): g.fill(inp, str(g.evaluate(SOLVE))); g.press(inp, 'Enter'); w(); T(W + 'head right', g.locator('.lb-v.good').count() == 1); sc('head answer'); g.keyboard.press('Enter'); w()
        T(W + 'rainbow finished', 'fast:rain' in done(), done()); g.locator('.lb-plan .st-lv').nth(2).click(); w(3300); T(W + 'numbers vanish', g.locator('.fm-q[data-tex]').count() == 0)
        # finished modules: kept, shown, due again, in the backup, undone only by hand
        go('#/lab/fast/dec'); g.evaluate("localStorage.setItem('tol.lab.tr',JSON.stringify({'fast:dec':1,'book:alg':1}))"); go('#/lab/fast'); go('#/lab/fast/dec'); g.locator('.me-d').click(); w(); T(W + 'marked by hand', 'fast:dec' in done()); go('#/lab/book/alg'); g.locator('.me-d').click(); w(); T(W + 'book topic marked', 'book:alg' in done()); T(W + 'goes on to the next', '/book/alg' not in g.url); go('#/lab/book/alg'); g.reload(); w(120); T(W + 'still marked after restart', '✓' in g.inner_text('.mbar')); go('#/lab/fast'); T(W + 'ticks at home', g.locator('.bk-c.fin').count() == 5, g.locator('.bk-c.fin').count()); T(W + 'finished list', g.locator('.fm-fin .td a').count() == 6); sc('home later'); go('#/lab/progress'); T(W + 'on the progress page', g.locator('.fm-fin .td a').count() == 6); sc('progress')
        g.evaluate("()=>{const d=JSON.parse(localStorage.getItem('tol.lab.done'));d['fast:est'].t-=4*864e5;localStorage.setItem('tol.lab.done',JSON.stringify(d))}"); g.reload(); w(120); go('#/lab/fast'); T(W + 'time to repeat', g.locator('.pt-rv a').count() == 1); f = done()['fast:est']['f']; g.locator('.pt-rv a').click(); w(); o = done()['fast:est']; T(W + 'review counted, first date kept', o['n'] == 1 and o['f'] == f, o)
        T(W + 'no errors', not er, er[:3]); c.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(1 if bad else 0)
