#!/usr/bin/env python3
"""Greek atlas on phones and desktop: every step has a sentence, symbols are listed, nothing is cut off."""
import ui20
import sys, re
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = 0; OUT = sys.argv[1] if len(sys.argv) > 1 else None
def T(n, c, i=''):
    global ok, bad
    if c: ok += 1
    else: bad += 1; print('FAIL', n, str(i)[:300])
G = 'delta gamma vega theta rho phi dual lambda vanna vomma charm veta speed zomma color ultima'.split()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for vw, vh, lang, th in [(416, 900, 'tr', 'tt-dark'), (344, 882, 'tr', ''), (840, 900, 'tr', 'tt-dark'), (1366, 900, 'tr', ''), (390, 844, 'en', '')]:
        c = b.new_context(viewport={'width': vw, 'height': vh}, is_mobile=vw < 900, has_touch=vw < 900, device_scale_factor=2 if vw < 500 else 1); g = c.new_page(); er = []; g.on('pageerror', lambda e: er.append(str(e)))
        g.goto(U); g.evaluate("([l,t])=>{localStorage.setItem('tol.lang',l);localStorage.setItem('tol.welcomed','true');if(t)localStorage.setItem('tol.theme',t);localStorage.setItem('tol.lab.atlas',JSON.stringify({S:100,K:105,v:20,n:402,r:0,q:0,a:1,N:10,m:100}))}", [lang, th]); g.goto(U + '#/lab/greeks'); g.reload()
        for k in G:
            g.evaluate("location.hash='#/lab/terms'"); g.wait_for_timeout(20); g.evaluate("k=>location.hash='#/lab/greeks/'+k", k); g.wait_for_timeout(90); n = g.locator('.lb-gf .sr').count(); T(f'{vw} {k} every step has a sentence', n >= 4 and g.locator('.lb-gf .sr .sy').count() == n, n); T(f'{vw} {k} symbols and reading', g.locator('.lb-sym > div').count() >= 3 and g.locator('.lb-say').count() == 2); w = g.evaluate("[document.documentElement.scrollWidth,...[...document.querySelectorAll('.lb-gf .sr>*,.lb-sym dd,.lb-sym dt')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth).map(e=>e.textContent)]"); T(f'{vw} {k} fits', w == [vw], w); m = g.inner_text('.lb-gf'); T(f'{vw} {k} clean', not re.search('NaN|undefined|…', m)); lang == 'en' and T(k + ' English', not re.search('[ğşıİçöüĞŞ]', m), re.findall('.{0,20}[ğşıİçöü].{0,20}', m)[:2])
            if OUT and k in ('delta', 'theta') and (vw in (416, 1366)): g.locator('.lb-gf').screenshot(path=f'{OUT}/g{vw}-{k}.png')
        T(f'{vw} no errors', not er, er)
    b.close()
print(ok, 'passed,', bad, 'failed')
