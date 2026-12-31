#!/usr/bin/env python3
"""Dice and cards: every set shows its pictures, teaches, asks, tests; answers are worked out here from the wording."""
import ui20
import re, sys, json
from fractions import Fraction as Fr
from itertools import product
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []; OUT = sys.argv[1] if len(sys.argv) > 1 else None
def T(n, c, i=''):
    global ok
    if c: ok += 1
    else: bad.append(n); print('FAIL', n, str(i)[:400])
O2 = list(product(range(1, 7), repeat=2)); P2 = lambda f: Fr(sum(map(f, O2)), 36)
A = {'Tek zar: altı gelir mi': Fr(1, 6), 'Tek zar: çift sayı': Fr(1, 2), 'Tek zar: 5 ya da 6': Fr(1, 3), 'Tek zar: 3 ya da üstü': Fr(2, 3), 'Tek zar: altı gelmemesi': Fr(5, 6), 'Tek zar: ortalama': 3.5, 'İlk altı için': 6, 'çift (aynı sayı)': P2(lambda x: x[0] == x[1]), 'düşeş': Fr(1, 36), 'İki zar: en az bir altı': P2(lambda x: 6 in x), 'hiç altı': P2(lambda x: 6 not in x), 'tam bir altı': Fr(10, 36), 'birinci ikinciden': Fr(15, 36), 'fark tam 1': Fr(10, 36), '5 ya da 6?': Fr(20, 36), 'büyük olanın': 4.47, 'ortalama fark': 1.94}
def ans(q):
    m = re.search(r'toplam (\d+)\?', q)
    if m: return str(P2(lambda x: sum(x) == int(m[1])))
    for k, v in sorted(A.items(), key=lambda x: -len(x[0])):
        if k in q: return str(v)
    raise KeyError(q)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(vw=1366, vh=860, touch=False, lang='tr'):
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch); pg = c.new_page(); pg.er = []
        pg.on('pageerror', lambda e: pg.er.append(str(e))); pg.on('console', lambda m: pg.er.append(m.text) if m.type == 'error' else None)
        pg.goto(U); pg.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.welcomed','true');localStorage.setItem('tol.opt',JSON.stringify({{'q.num':0}}))"); pg.reload(); return pg
    go = lambda pg, h: (pg.goto(U + '#/lab/terms'), pg.goto(U + h), pg.wait_for_timeout(80)); shot = lambda pg, n, **k: OUT and pg.screenshot(path=f'{OUT}/{n}.png', **k); wide = lambda pg: pg.evaluate("document.documentElement.scrollWidth-innerWidth"); mem = lambda pg: pg.evaluate("JSON.parse(localStorage.getItem('tol.lab.mem')||'{}')")
    pg = page(); pg.click('.side a:has-text("Oyun")'); pg.click('.ssb a:has-text("Zar ve kart")'); pg.wait_for_selector('.mm'); T('all sets', pg.locator('.mm .osb').count() == 19, pg.locator('.mm .osb').count()); T('dice first', 'Tek zar' in pg.inner_text('.pt-now')); shot(pg, 'bs-home', full_page=True)
    for lang in ('tr', 'en'):
        g = page(lang=lang)
        for s in ['d1', 'd2', 'd3', 'd4', 'c1', 'c2', 'c3', 'c4', 'd5', 'd6', 'c5', 'c6', 'c7', 'y1', 'y2', 'o1', 'o2', 'o3', 'o4']:
            go(g, '#/lab/basics/set?s=' + s); n = g.locator('.mch .hchip').count(); T('events ' + s, n >= 6); T('no two events read the same ' + s, len(set(g.locator('.mch .hchip').all_inner_texts())) == n)
            for i in range(n): g.locator('.mch .hchip').nth(i).click(); x = g.inner_text('.mm-x'); T(f'{s}.{i} shows result and reason', g.locator('.mm-x .katex').count() >= 1 and g.locator('.mm-h').inner_text() and not re.search('undefined|NaN', x), x)
            T('fits', wide(g) <= 0); x = g.inner_text('.main'); lang == 'en' and T('English only ' + s, not re.search('[ğışİ]', x), re.findall('.{12}[ğışİ].{12}', x)); lang == 'tr' and shot(g, 'bs-' + s, full_page=True)
        T('no errors ' + lang, not g.er, g.er)
    go(pg, '#/lab/basics/set?s=d2'); pg.locator('.hchip').nth(4).click(); T('grid shows four ways for 9', pg.locator('.lb-mx .on').count() == 4); bx = pg.evaluate("(()=>{const c=[...document.querySelectorAll('.lb-mx button')].map(e=>e.getBoundingClientRect()), f=document.querySelector('.mm-x').getBoundingClientRect(); return [Math.min(...c.map(r=>r.width)), Math.abs((c[0].left+c[5].right)/2-(f.left+f.right)/2)];})()"); T('cells are wide enough and centred', bx[0] >= 34 and bx[1] < 24, bx)
    go(pg, '#/lab/basics/set?s=c4'); pg.locator('.hchip').nth(2).click(); T('open card is out of the deck', pg.locator('.lb-deck .on').count() == 12 and pg.locator('.lb-deck .gone').count() == 1)
    # learn by heart: picture first, then the question, answers from here
    go(pg, '#/lab/basics/set?s=d3'); pg.click('a:text-is("Ezberle")'); pg.wait_for_selector('.mm-t'); T('teaches with the picture', pg.locator('.mm-t .lb-mx').count() == 1); shot(pg, 'bs-teach'); pg.click('text=Bunları biliyorum'); pg.wait_for_selector('.mm-n.ask'); c = 0; miss = 0
    while pg.locator('.mm-n.ask').count() and c < 30:
        q = pg.inner_text('.mm-n.ask'); a = ans(q); c += 1; T('no picture in the question', pg.locator('.lb-mx').count() == 0)
        if c == 2: pg.locator('.lb-in').fill('1/7'); pg.keyboard.press('Enter'); T('a miss explains with the picture', pg.locator('.lb-v.bad').count() == 1 and pg.locator('.mm-h').count() == 1 and pg.locator('.lb-mx').count() == 1); shot(pg, 'bs-miss'); pg.locator('.lb-in').fill(a); pg.keyboard.press('Enter'); continue
        c == 1 and shot(pg, 'bs-ask'); pg.locator('.lb-in').fill(a); pg.keyboard.press('Enter'); T('accepted: ' + q, pg.locator('.mm-ok').count() == 1, (a, pg.inner_text('.lb-q'))); pg.wait_for_timeout(720)
    T('five facts, right twice each', len(mem(pg)) == 5 and c == 11, (c, mem(pg))); T('done', pg.locator('.qe').count() == 1)
    go(pg, '#/lab/memo'); T('fractions page is separate', '0 tanesi öğrenildi' in pg.inner_text('.pt-now') and '113' in pg.inner_text('.pt-now'), pg.inner_text('.pt-now')); pg.evaluate("()=>{const m=JSON.parse(localStorage.getItem('tol.lab.mem'));for(const k in m)m[k].due-=2*864e5;localStorage.setItem('tol.lab.mem',JSON.stringify(m))}"); go(pg, '#/lab/basics'); T('comes back the next day', 'Bugün 5 tekrar' in pg.inner_text('.pt-now')); go(pg, '#/lab/memo'); T('and only there', 'tekrar var' not in pg.inner_text('.pt-now'))
    # questions with new numbers
    go(pg, '#/lab/basics/set?s=c2'); pg.click('text=10 soru çöz'); pg.wait_for_selector('.lb-q'); T('fresh questions', '1 / 10' in pg.inner_text('.lb-top')); go(pg, '#/lab/basics/set?s=c2'); T('topics linked', pg.locator('.pt-now a[href^="#/lab/s/"]').count() == 3)
    for s in ['d1', 'd2', 'd3', 'd4', 'c1', 'c3', 'c4']: go(pg, '#/lab/basics/set?s=' + s); pg.click('text=10 soru çöz'); pg.wait_for_selector('.lb-q'); T('questions ' + s, True)
    # test, table
    pg.evaluate("localStorage.setItem('tol.lab.basics',JSON.stringify({sets:['d2','d3'],n:10}))"); go(pg, '#/lab/basics/exam'); T('no direction choice here', '7/8' not in pg.inner_text('.mm')); pg.click('text=Sınavı başlat'); sc = 0
    A.update({'İki zar: ortalama toplam': 7, 'toplam 10 ya da': Fr(1, 6), 'toplam 7 ya da üstü': Fr(21, 36), 'toplam 7 ya da 11': Fr(8, 36), 'toplam çift': Fr(1, 2)})
    for i in range(10): q = pg.inner_text('.mm-n.ask'); g3 = i % 3 != 2; sc += g3; pg.locator('.lb-in').fill(ans(q) if g3 else '1/50'); pg.keyboard.press('Enter')
    x = pg.inner_text('.mm'); T('marked', f'{sc} / 10' in x and pg.locator('.mm-r').count() == 10 - sc, x); shot(pg, 'bs-exam', full_page=True); pg.click('text=/Kaçan 3 taneyi/'); pg.wait_for_selector('.mm-t'); T('practises the missed', '/ 3' in pg.inner_text('.lb-top'))
    go(pg, '#/lab/basics/table'); T('table', pg.locator('.mm-c').count() == 185, pg.locator('.mm-c').count()); shot(pg, 'bs-table', full_page=True); go(pg, '#/lab/memo/table'); T('other table unchanged', pg.locator('.mm-c').count() == 113); T('no errors', not pg.er, pg.er)
    for vw in (360, 840):
        m = page(vw, 780, True)
        for h in ['', '/set?s=d2', '/set?s=c2', '/learn?s=c3', '/exam', '/table']: go(m, '#/lab/basics' + h); T(f'phone {vw} {h}', wide(m) <= 0, wide(m)); h == '/set?s=d2' and T('phone cells', m.evaluate("Math.min(...[...document.querySelectorAll('.lb-mx button')].map(e=>e.getBoundingClientRect().width))") >= 30); vw == 360 and shot(m, 'bs-m' + re.sub(r'\W', '', h))
        go(m, '#/lab/basics/learn?s=d1'); m.locator('.mm-t .txtb').last.click(); m.wait_for_selector('.mm-n.ask'); T('keypad on the first screen', m.evaluate("document.querySelector('.lb-pad').getBoundingClientRect().bottom<=innerHeight")); vw == 360 and shot(m, 'bs-m-ask'); T('no errors phone', not m.er, m.er)
    b.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(bool(bad))
