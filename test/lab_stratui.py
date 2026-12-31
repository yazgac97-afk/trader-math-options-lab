#!/usr/bin/env python3
"""Options hub, breakeven lab, every strategy page and the questions, used in a browser."""
import ui20
import sys, json, re
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []; OUT = sys.argv[1] if len(sys.argv) > 1 else None
def T(n, c, i=''):
    global ok
    if c: ok += 1
    else: bad.append(n); print('FAIL', n, str(i)[:300])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(vw=1366, vh=900, touch=False, lang='tr'):
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch); pg = c.new_page(); pg.er = []
        pg.on('pageerror', lambda e: pg.er.append(str(e))); pg.on('console', lambda m: pg.er.append(m.text) if m.type == 'error' else None)
        pg.goto(U); pg.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.lab.bei','1');localStorage.setItem('tol.welcomed','true')"); pg.reload(); return pg
    go = lambda pg, h: (pg.evaluate("location.hash='#/lab/terms'"), pg.wait_for_timeout(30), pg.evaluate("h=>location.hash=h", h), pg.wait_for_timeout(90))
    ls = lambda pg, k: json.loads(pg.evaluate("k=>localStorage.getItem('tol.'+k)||'null'", k)); shot = lambda pg, n, **k: OUT and pg.screenshot(path=f'{OUT}/{n}.png', **k)
    num = lambda t: float(re.sub(r'[^\d.\-]', '', t.replace('−', '-').replace(',', '')))
    pg = page(); go(pg, '#/lab'); side = pg.inner_text('.side'); pg.click('.side a:has-text("Opsiyon")'); pg.wait_for_selector('.ssb a[href="#/lab/be"]'); T('group has the four pages', all(x in pg.inner_text('.ssb') for x in ['Hepsi', 'Greekler', 'Başabaş', 'Stratejiler']), side)
    for t, hs in [('Hepsi', 'opt'), ('Greekler', 'greeks'), ('Başabaş', 'be'), ('Stratejiler', 'strat')]: pg.click(f'.ssb a[href="#/lab/{hs}"]'); pg.wait_for_timeout(120); T(t + ' opens and is marked', t in pg.inner_text('.ssb a.on') and len(pg.inner_text('.main')) > 300)
    go(pg, '#/lab/opt'); shot(pg, 'opt'); T('hub links work', all(pg.evaluate("[...document.querySelectorAll('.main .cg-t')].map(a=>a.getAttribute('href'))")))
    # breakeven lab
    go(pg, '#/lab/be'); fld = lambda t: pg.locator(f'.main .fld:has(> .fl2:text-is("{t}")) input').first
    def put(t, v): fld(t).fill(str(v)); fld(t).press('Enter')
    put('Kullanım fiyatı', 105); put('Prim', 3.5); T('long call', num(pg.locator('.cg-big b').first.inner_text()) == 108.5); shot(pg, 'be', full_page=True); pg.click('.be-sg button:has-text("Put al")'); put('Prim', 7); T('long put', num(pg.locator('.cg-big b').first.inner_text()) == 98); put('Kontrat başına masraf', 50); T('costs count for the buyer', num(pg.locator('.cg-big b').first.inner_text()) == 97.5); pg.click('.be-sg button:has-text("Put sat")'); T('and for the seller', num(pg.locator('.cg-big b').first.inner_text()) == 98.5, pg.locator('.cg-big b').first.inner_text()); T('all parts there', pg.locator('.cg-st > section').count() + pg.locator('.be-mr > section').count() >= 10, pg.locator('.cg-st > section').count()); put('Prim', 200); T('no breakeven is said plainly', 'Başabaş yok' in pg.inner_text('.main')); put('Prim', 7); pg.reload(); pg.wait_for_timeout(200); T('inputs survive a restart', fld('Kullanım fiyatı').input_value() == '105')
    # every strategy
    ids = pg.evaluate("0") or None; go(pg, '#/lab/strat'); ids = [x.split('/')[-1] for x in pg.evaluate("[...document.querySelectorAll('.st-c')].map(a=>a.getAttribute('href'))")]; T('72 strategies listed', len(ids) == 72, len(ids)); shot(pg, 'strat', full_page=True)
    pg.fill('.st-fl input', 'iron con'); T('search', pg.locator('.st-c').count() == 2); pg.fill('.st-fl input', ''); pg.click('.st-fl button:has-text("Büyük hareket")'); T('filter', 10 < pg.locator('.st-c').count() < 30); pg.click('.st-fl button:has-text("Hepsi")')
    for i in ids:
        go(pg, '#/lab/strat/' + i); m = pg.inner_text('.main'); T(i + ' page', pg.locator('.cg-big b').count() == 4 and pg.locator('.cg-ch svg').count() >= 1 and 'NaN' not in m and 'undefined' not in m and '∞' not in pg.inner_text('.cg-big'), m[:200]); T(i + ' no errors', not pg.er, pg.er); pg.er.clear()
    go(pg, '#/lab/strat/lic'); shot(pg, 'lic', full_page=True); T('one leg at a time', pg.locator('.cg-ck button:has-text("bacak")').count() == 4); pg.click('.cg-ck button:has-text("2. bacak")'); T('two legs drawn', pg.locator('.cg-key').first.locator('span').count() >= 3); pg.select_option('.st-vs', 'lsg'); T('comparison', 'Uzun strangle' in pg.locator('.cg-key').first.inner_text()); pg.locator('.rng').evaluate("e=>{e.value=e.max;e.dispatchEvent(new Event('input'))}"); mx = num(pg.locator('.cg-big b').nth(2).inner_text()); T('far up: the largest loss', abs(-num(pg.locator('.st-sum b').text_content()) - mx) < 0.02, (pg.locator('.st-sum b').inner_text(), mx)); pg.click('.tabs button:has-text("Öğren")'); pg.click('text=Pozisyon kurucuda aç'); pg.wait_for_selector('.lb-leg'); T('goes to the builder with four legs', pg.locator('.lb-leg').count() == 4)
    go(pg, '#/lab/strat/bucs?t=try'); pg.locator('.st-legs input').nth(1).fill('6'); pg.locator('.st-legs input').nth(1).press('Enter'); pg.locator('.st-legs input').nth(3).fill('2'); pg.locator('.st-legs input').nth(3).press('Enter'); T('own premiums: bull call spread', [num(x) for x in pg.locator('.cg-big b').all_inner_texts()] == [4, 6, 4, 104], pg.locator('.cg-big b').all_inner_texts()); pg.locator('.st-legs input').nth(0).fill('120'); pg.locator('.st-legs input').nth(0).press('Enter'); T('strikes out of order are refused', pg.locator('.st-legs input').nth(0).input_value() == '100')
    # questions
    go(pg, '#/lab/be?t=ask'); pg.select_option('.sq .cr-lvs', '1'); pg.click('.sq button:has-text("Ayarlar")'); q = lambda t: pg.locator(f'.sq .fld:has(.fl2:text-is("{t}")) input'); q('Bir turda soru').fill('2'); q('Bir turda soru').press('Enter'); shot(pg, 'be-q'); pg.click('.sq button:text-is("Başla")'); pg.wait_for_timeout(150)
    for i in range(2):
        t = pg.inner_text('.sq .sq-l'); k = num(re.search(r'kullanım ([\d.,]+)', t)[1].rstrip(',')); pr = num(re.search(r'prim ([\d.,]+)', t)[1]); pg.keyboard.type(str(k + pr if 'call' in t else k - pr)); pg.keyboard.press('Enter'); T('right answer accepted', 'Doğru' in pg.inner_text('.sq .lb-v'), pg.inner_text('.sq')); shot(pg, 'be-a'); pg.wait_for_timeout(60); pg.keyboard.press('Enter'); pg.wait_for_timeout(150)
    T('round ends', '2 / 2' in pg.inner_text('.sq')); T('times kept', len(ls(pg, 'lab.crh')['be']) == 2); pg.click('.sq a:has-text("Trendimi")'); pg.wait_for_timeout(150); T('trend page', pg.locator('.cg-ch svg').count() >= 2)
    pg.evaluate("localStorage.setItem('tol.lab.sq',JSON.stringify({strat:{lv:3,kinds:['name'],len:0,tq:1}}))"); go(pg, '#/lab/strat?t=ask'); pg.click('.sq button:text-is("Başla")'); T('four choices and a chart', pg.locator('.sq-o button').count() == 4 and pg.locator('.sq svg').count() >= 1); shot(pg, 'st-q'); pg.wait_for_selector('.sq .lb-v', timeout=3000); T('time over', 'Süre doldu' in pg.inner_text('.sq')); pg.click('.sq .pri2'); pg.keyboard.press('2'); T('answered by key', pg.locator('.sq .lb-v').count() == 1); T('no errors', not pg.er, pg.er)
    # finished line and summary know the new pages
    go(pg, '#/lab/strat/lic'); T('finished button', 'sıradaki modül' in pg.inner_text('.main'))
    for vw, vh in [(344, 882), (390, 844), (840, 900)]:
        m = page(vw, vh, True)
        for hs in ['#/lab/opt', '#/lab/be', '#/lab/strat', '#/lab/strat/lic', '#/lab/strat/csg', '#/lab/strat/calc', '#/lab/strat/xtc', '#/lab/strat/mpb']: go(m, hs); x = m.evaluate('document.documentElement.scrollWidth') - vw; T(f'{vw} {hs} fits', x <= 0, x); vw == 390 and shot(m, 'p-' + hs.split('/')[-1], full_page=True)
        go(m, '#/lab/strat?t=ask'); m.click('.sq .pri2'); x = m.evaluate('document.documentElement.scrollWidth') - vw; T(f'{vw} question fits', x <= 0, x); T(f'{vw} no errors', not m.er, m.er)
    e = page(lang='en')
    for hs in ['#/lab/opt', '#/lab/be', '#/lab/strat', '#/lab/strat/lic', '#/lab/strat/calc', '#/lab/strat/lcs']: go(e, hs); T('English ' + hs, not re.search('[ğşıİçöüĞŞ]', e.inner_text('.main')), re.findall(r'.{0,20}[ğşıİçöü].{0,20}', e.inner_text('.main'))[:3])
    T('English no errors', not e.er, e.er); b.close()
print(ok, 'passed,', len(bad), 'failed')
