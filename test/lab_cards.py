#!/usr/bin/env python3
"""Card room in a real browser: answers come only from the cards drawn on the screen."""
import ui20
import json, re, sys
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []; OUT = sys.argv[1] if len(sys.argv) > 1 else None
def T(name, c, info=''):
    global ok
    if c: ok += 1
    else: bad.append(name); print('FAIL', name, str(info)[:400])
VAL = {'A': 1, 'J': 11, 'Q': 12, 'K': 13}; V = lambda c: VAL.get(c[:-1]) or int(c[:-1])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(vw=1366, vh=860, touch=False, lang='tr'):
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch, device_scale_factor=2 if touch else 1); pg = c.new_page(); pg.er = []
        pg.on('pageerror', lambda e: pg.er.append(str(e))); pg.on('console', lambda m: pg.er.append(m.text) if m.type == 'error' else None)
        pg.goto(U); pg.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.welcomed','true');localStorage.setItem('tol.opt',JSON.stringify({{'q.num':0}}))"); pg.reload(); return pg
    go = lambda pg, h: (pg.goto(U + '#/lab/terms'), pg.goto(U + h), pg.wait_for_timeout(100)); ls = lambda pg, k: pg.evaluate(f"JSON.parse(localStorage.getItem('tol.{k}')||'null')")
    seen = lambda pg: pg.evaluate("[...document.querySelectorAll('.cr-felt .pk[data-c]')].map(e=>e.dataset.c)"); shot = lambda pg, n, **k: OUT and pg.screenshot(path=f'{OUT}/{n}.png', **k)
    wide = lambda pg: pg.evaluate("document.documentElement.scrollWidth-innerWidth")
    pg = page(); go(pg, '#/lab/cards'); T('four modules', pg.locator('.cr-mod').count() == 4); T('menu entry is active', 'Oyun' in pg.inner_text('.side a.on') and 'Kart odası' in pg.inner_text('.ssb a.on')); shot(pg, 'cr-hub'); T('no overflow', wide(pg) <= 0)
    # expected value: full working, decision, reveal
    pg.evaluate("localStorage.setItem('tol.lab.crs', JSON.stringify({kind:{ev:'tot',odds:''},lv:{ev:2}}))"); go(pg, '#/lab/cards/ev'); c = seen(pg); T('three open, two hidden', len(c) == 3 and pg.locator('.cr-felt .pk.bk').count() == 2, c)
    s = sum(map(V, c)); a = s + 2 * (364 - s) / 49; T('input focused', pg.evaluate("document.activeElement.classList.contains('lb-in')")); pg.keyboard.type(f'{s} + 2*(364-{s})/49'); T('live value', '= ' in pg.inner_text('.cr-live')); shot(pg, 'cr-ev-ask'); pg.keyboard.press('Enter')
    T('market comes after the value', pg.locator('.lb-opt button').count() == 3 and pg.locator('.lb-st').count() == 0); shot(pg, 'cr-ev-trade'); m = re.findall(r'\d+(?:\.\d+)?', pg.inner_text('.lb-qt')); bid, ask = float(m[0]), float(m[1]); k = '1' if a > ask else '2' if a < bid else '3'
    pg.wait_for_timeout(50); pg.keyboard.press(k); T('right decision accepted', pg.locator('.lb-v.good').count() == 2, pg.inner_text('.lb-fb')); T('cards opened', pg.locator('.cr-felt .pk.bk').count() == 0 and len(seen(pg)) == 5); T('every step ticked', pg.locator('.cr-chk .ok').count() == 5 and pg.locator('.cr-chk .no').count() == 0); T('total shown', str(sum(map(V, seen(pg)))) in pg.inner_text('.lb-fb')); shot(pg, 'cr-ev-done', full_page=True)
    T('recorded', ls(pg, 'lab.cr')['ev']['c'] == 1 and ls(pg, 'lab.st')['c-fair']['n'] == 1); pg.wait_for_timeout(260); pg.keyboard.press('Enter'); T('Enter goes on', pg.locator('.lb-in').count() == 1)
    # wrong denominator
    c = seen(pg); s = sum(map(V, c)); pg.keyboard.type(f'{s}+2*(364-{s})/40'); pg.keyboard.press('Enter'); pg.keyboard.press('3'); t = pg.inner_text('.lb-fb'); T('wrong step named', '40' in t and '49' in t and pg.locator('.cr-chk .no').count() >= 2, t); shot(pg, 'cr-ev-wrong', full_page=True); T('mistake kept with its cards', ls(pg, 'lab.mis')[-1]['q']['viz']['t'] == 'cards')
    asked = pg.evaluate("location.hash"); go(pg, '#/lab/mistakes'); pg.click('button:has-text("çöz"), .pbtn.pri2'); pg.wait_for_selector('.lb-q'); T('mistake comes back with cards', pg.locator('.lb-cards .pk').count() == 5); go(pg, asked)
    pg.keyboard.type('abc'); pg.keyboard.press('Enter'); T('unreadable input is not graded', 'okuyamadım' in pg.inner_text('.lb-err') and pg.locator('.lb-fb').count() == 0); pg.click('text=İpucu'); T('hint', pg.locator('.lb-hints p').count() == 1); pg.click('text=Yolu göster'); T('solution', pg.locator('.lb-st .sr').count() == 5 and pg.locator('.cr-felt .pk.bk').count() == 0)
    # every kind draws and explains, in both languages
    for lang in ('tr', 'en'):
        g = page(lang=lang)
        for mod, ks in (('ev', ['tot', 'next', 'bet', 'call']), ('odds', ['one', 'hl', 'two', 'outs', 'bust', 'agn'])):
            for kd in ks:
                for lv in (1, 3, 5):
                    g.evaluate("([m,k,l])=>localStorage.setItem('tol.lab.crs', JSON.stringify({kind:{[m]:k},lv:{[m]:l},mkt:true}))", [mod, kd, lv]); go(g, '#/lab/cards/' + mod); g.keyboard.type('0.5'); g.keyboard.press('Enter')
                    if g.locator('.lb-opt').count(): g.keyboard.press('1')
                    tx = g.inner_text('.cr'); T(f'{lang} {kd} {lv}', g.locator('.lb-fb .lb-st .sr').count() >= 3 and not re.search(r'undefined|NaN|\[object', tx), tx); T('fits', wide(g) <= 0)
                    if lang == 'en': T('English only ' + kd, not re.search(r'[ğışİ]|kart|değer', tx), re.findall(r'.{20}(?:[ğışİ]|kart|değer).{20}', tx)[:3])
        T('no errors ' + lang, not g.er, g.er)
    # odds from the visible cards
    pg.evaluate("localStorage.setItem('tol.lab.crs', JSON.stringify({kind:{odds:'bust'},lv:{odds:3}}))"); go(pg, '#/lab/cards/odds'); c = seen(pg); t10 = lambda x: min(10, V(x)); tot = t10(c[0]) + t10(c[1]); deck = [r + s for s in '♠♥♦♣' for r in ['A', *map(str, range(2, 11)), 'J', 'Q', 'K']]; rest = [x for x in deck if x not in c]; f = sum(t10(x) + tot > 21 for x in rest)
    pg.keyboard.type(f'{f}/{len(rest)}'); pg.keyboard.press('Enter'); T('bust odds', pg.locator('.lb-v.good').count() == 1, pg.inner_text('.lb-fb')); pg.click('text=Hangi kartlar uyuyor?'); T('deck map', pg.locator('.lb-deck .on').count() == f); shot(pg, 'cr-odds-done', full_page=True)
    pg.evaluate("localStorage.setItem('tol.lab.crs', JSON.stringify({kind:{odds:'outs'},lv:{odds:4}}))"); go(pg, '#/lab/cards/odds'); T('hand and table are labelled', pg.locator('.cr-gr small').count() == 2); shot(pg, 'cr-odds-ask')
    # adding, sprint
    pg.evaluate("localStorage.setItem('tol.lab.crs', JSON.stringify({lv:{add:2}}))"); go(pg, '#/lab/cards/add'); pg.click('text=60 sn tur'); n = 0
    for i in range(6): pg.wait_for_timeout(330); pg.keyboard.type(str(sum(map(V, seen(pg))) + (i == 3))); pg.keyboard.press('Enter'); i == 3 and (T('sprint shows the right answer', 'Doğrusu' in pg.inner_text('.lb-err')), pg.wait_for_timeout(1300))
    pg.evaluate("window.__n=Date.now;Date.now=()=>window.__n()+61000"); pg.wait_for_selector('text=60 saniyede 5 doğru', timeout=5000); T('sprint list', pg.locator('.lb-rq').count() == 6 and ls(pg, 'lab.cr')['add']['best'] == 5); shot(pg, 'cr-sprint'); pg.evaluate("Date.now=window.__n")
    pg.click('text=Açıklamalı çalış'); s = sum(map(V, seen(pg))); pg.keyboard.type(str(s + 3)); pg.keyboard.press('Enter'); T('running totals under the cards', pg.locator('.pk-w').count() == 5 and pg.locator('.pk-w small').last.inner_text().replace('−', '-') == str(s - 35), s); shot(pg, 'cr-add-done', full_page=True)
    # counting: read every card as it passes
    W = {'hilo': lambda r: -1 if r == 1 or r >= 10 else 1 if r <= 6 else 0, 'ko': lambda r: -1 if r == 1 or r >= 10 else 1 if r <= 7 else 0, 'dev': lambda r: r - 7, 'ten': lambda r: int(r >= 10), 'ace': lambda r: int(r == 1), 'v1': lambda r: r, 'v14': lambda r: 14 if r == 1 else r}
    for sys_, w in W.items():
        for grp in (1, 2):
            pg.evaluate("([s,g])=>localStorage.setItem('tol.lab.crs', JSON.stringify({sys:s,grp:g,sp:0,lv:{cnt:3}}))", [sys_, grp]); go(pg, '#/lab/cards/cnt'); pg.wait_for_selector('.st-go'); pg.keyboard.press('Enter'); al = []
            for _ in range(60):
                if pg.locator('.cr-row.big').count() == 0: break
                al += seen(pg); sys_ == 'hilo' and grp == 2 and len(al) == 6 and shot(pg, 'cr-count-flow'); pg.keyboard.press('Space')
            T('26 cards passed', len(al) == 26, len(al)); r = sum(w(V(x)) for x in al); T('no card visible while asking', not seen(pg)); pg.keyboard.type(str(r)); pg.keyboard.press('Enter'); T(f'count {sys_}', pg.locator('.lb-v.good').count() == 1, (r, pg.inner_text('.lb-fb')[:200])); T('strip', pg.locator('.pk-w').count() == 26 and pg.locator('.pk-w small').last.inner_text().replace('−', '-') == str(r))
            if sys_ == 'hilo' and grp == 1: shot(pg, 'cr-count-done', full_page=True)
            if sys_ != 'ko':
                pg.wait_for_timeout(260); pg.keyboard.press('Enter'); a2 = {'hilo': r / 1.5, 'dev': 7 - r / 78, 'ten': (32 - r) / 78, 'ace': (8 - r) / 78, 'v1': (728 - r) / 78, 'v14': (832 - r) / 78}[sys_]; pg.wait_for_selector('.lb-in'); pg.keyboard.type(f'{a2:.4f}'); pg.keyboard.press('Enter'); T(f'second part {sys_}', pg.locator('.lb-v.good').count() == 1, (a2, pg.inner_text('.lb-fb')[:200])); sys_ == 'hilo' and grp == 1 and shot(pg, 'cr-count-tc', full_page=True)
    # the visible switch: blackjack stays, card values with ace 1 or 14
    pg.evaluate("localStorage.setItem('tol.lab.crs', JSON.stringify({sys:'ko',sp:0,lv:{cnt:1}}))"); go(pg, '#/lab/cards/cnt'); w3 = pg.locator('.cr-way button'); T('three ways', w3.count() == 3 and 'on' in (w3.nth(0).get_attribute('class'))); w3.nth(2).click(); T('ace 14 chosen', ls(pg, 'lab.crs')['sys'] == 'v14' and 'A = 14' in pg.inner_text('.lb-q')); shot(pg, 'cr-way14'); pg.click('.st-go'); al = []
    for _ in range(30):
        if pg.locator('.cr-row.big').count() == 0: break
        al += seen(pg); pg.keyboard.press('Space')
    r = sum(14 if V(x) == 1 else V(x) for x in al); pg.keyboard.type(str(r)); pg.keyboard.press('Enter'); T('values with ace 14', pg.locator('.lb-v.good').count() == 1, (al, r, pg.inner_text('.lb-fb')[:200])); T('fits', wide(pg) <= 0); shot(pg, 'cr-way14-done', full_page=True); (pg.click('.q-x'), pg.wait_for_timeout(150)); pg.locator('.cr-way button').nth(0).click(); T('own blackjack count comes back', ls(pg, 'lab.crs')['sys'] == 'ko')
    # timed flow runs, pauses, ends
    pg.evaluate("localStorage.setItem('tol.lab.crs', JSON.stringify({sys:'hilo',sp:0.6,lv:{cnt:1}}))"); go(pg, '#/lab/cards/cnt'); pg.keyboard.press('Enter'); pg.wait_for_timeout(1000); pg.keyboard.press('Space'); x = seen(pg); pg.wait_for_timeout(1200); T('pause holds the card', seen(pg) == x); pg.keyboard.press('Space'); pg.wait_for_selector('.lb-in', timeout=15000); T('stream ends in the question', True)
    pg.click('.q-x'); pg.wait_for_timeout(100); pg.click('.cr-top button:has-text("Ayarlar")'); pg.click('.hchip:has-text("KO")'); T('settings stay open and apply', 'KO' in pg.inner_text('.lb-q') and pg.locator('.cr-set').count() == 1); pg.click('.cr-x'); T('✕ closes the settings', pg.locator('.cr-set').count() == 0)
    # what the coach sees
    pg.evaluate("localStorage.setItem('tol.lab.crs', JSON.stringify({kind:{ev:'tot'},lv:{ev:2}}))"); go(pg, '#/lab/cards/ev')
    # older topics now draw the cards they name
    go(pg, '#/lab/s/c-upd?step=3'); pg.click('text=Alıştırmaya başla'); pg.wait_for_selector('.lb-q'); T('topic shows cards named in words', pg.locator('.lb-cards.nmd .pk').count() >= 2, pg.inner_text('.main')[:300]); shot(pg, 'cr-topic'); go(pg, '#/lab/table'); pg.click('.st-go'); pg.wait_for_selector('.lb-q'); T('card table shows cards', pg.locator('.lb-cards .pk').count() == 3); shot(pg, 'cr-table')
    T('no errors', not pg.er, pg.er)
    for vw in (360, 400):
        m = page(vw, 800, True); m.evaluate("localStorage.setItem('tol.lab.crs', JSON.stringify({kind:{ev:'tot'},lv:{ev:3,add:5,odds:4}}))"); go(m, '#/lab/cards'); T('phone hub', wide(m) <= 0); shot(m, f'cr-m{vw}-hub'); go(m, '#/lab/cards/ev'); c = seen(m); s = sum(map(V, c)); shot(m, f'cr-m{vw}-ev')
        T('phone: question, answer box and keypad on one screen', m.evaluate("document.querySelector('.lb-pad').getBoundingClientRect().bottom <= innerHeight+2"), m.evaluate("document.querySelector('.lb-pad').getBoundingClientRect().bottom"))
        for ch in f'{s}+': m.click(f'.cr-pad button:text-is("{ch}")')
        for ch in '14': m.click(f'.cr-pad button:text-is("{ch}")')
        m.click('.cr-pad .ent'); m.wait_for_selector('.lb-opt'); m.click('.lb-opt button >> nth=2'); T('phone result', m.locator('.lb-fb').count() == 1 and wide(m) <= 0, wide(m)); shot(m, f'cr-m{vw}-done'); T('verdict in view', 60 < m.evaluate("document.querySelector('.lb-v').getBoundingClientRect().top") < 300)
        for mod in ('add', 'odds', 'cnt'): go(m, '#/lab/cards/' + mod); T('phone ' + mod, wide(m) <= 0, wide(m)); shot(m, f'cr-m{vw}-{mod}')
        T('no errors phone', not m.er, m.er)
    b.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(bool(bad))
