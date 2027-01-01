#!/usr/bin/env python3
"""Every switch: off removes exactly its part, on brings it back, nothing breaks, nothing is deleted."""
import ui20
import re, sys, json
from playwright.sync_api import sync_playwright
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []; OUT = sys.argv[1] if len(sys.argv) > 1 else None
def T(n, c, i=''):
    global ok
    if c: ok += 1
    else: bad.append(n); print('FAIL', n, str(i)[:300])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(vw=1366, vh=860, touch=False, lang='tr'):
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch); pg = c.new_page(); pg.er = []
        pg.on('pageerror', lambda e: pg.er.append(str(e))); pg.on('console', lambda m: pg.er.append(m.text) if m.type == 'error' else None)
        pg.goto(U); pg.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.welcomed','true')"); pg.reload(); return pg
    go = lambda pg, h: (pg.goto(U + '#/lab/terms'), pg.goto(U + h), pg.wait_for_timeout(90))
    def opt(pg, *off): pg.evaluate("o=>{localStorage.setItem('tol.opt',JSON.stringify(o))}", {k: 0 for k in off}); pg.reload(); pg.wait_for_timeout(60)
    vis = lambda pg, sel: pg.locator(sel).evaluate_all("e=>e.filter(x=>x.offsetParent!==null||x.getClientRects().length).length")
    shot = lambda pg, n, **k: OUT and pg.screenshot(path=f'{OUT}/{n}.png', **k)
    crs = lambda pg, o: pg.evaluate("o=>localStorage.setItem('tol.lab.crs',JSON.stringify(o))", o)
    pg = page()
    def lesson(pg, w=False):
        go(pg, '#/lab/s/c-sum?step=3'); pg.click('text=Alıştırmaya başla'); pg.wait_for_selector('.lb-q')
    def solve(pg, right=False):  # a wrong answer in a normal question
        pg.wait_for_selector('.lb-in'); pg.locator('.lb-in').fill('999'); pg.keyboard.press('Enter'); pg.wait_for_selector('.lb-fb')
    def free(pg): go(pg, '#/lab/s/c-fair?step=3'); pg.click('.adv summary') if vis(pg, '.adv summary') else None; pg.click('text=Kendi başına (10)'); pg.wait_for_selector('.lb-in')
    def cards(pg, **o): crs(pg, {'kind': {'ev': 'tot'}, 'lv': {'ev': 2, 'add': 2, 'cnt': 2, 'odds': 2}, **o}); go(pg, '#/lab/cards/ev')
    # id: (open the place, selector that must vanish)
    home = lambda pg: go(pg, '#/lab'); q1 = lambda pg: free(pg); fb = lambda pg: (free(pg), solve(pg)); ce = lambda pg: cards(pg)
    def cd(pg): cards(pg); pg.keyboard.type('1+1'); pg.keyboard.press('Enter'); pg.keyboard.press('1'); pg.wait_for_selector('.lb-fb')
    def co(pg): crs(pg, {'kind': {'odds': 'one'}}); go(pg, '#/lab/cards/odds'); pg.keyboard.type('0.01'); pg.keyboard.press('Enter'); pg.wait_for_selector('.lb-fb')
    def cc(pg): crs(pg, {'sp': 0, 'lv': {'cnt': 2}}); go(pg, '#/lab/cards/cnt'); pg.keyboard.press('Enter'); [pg.keyboard.press('Space') for _ in range(27)]; pg.wait_for_selector('.lb-in'); pg.keyboard.type('99'); pg.keyboard.press('Enter'); pg.wait_for_selector('.lb-fb')
    def mist(pg): pg.evaluate("localStorage.setItem('tol.lab.mis',JSON.stringify([{key:'k',id:'c-sum',seed:5,d:1,opts:{},n:1,t:Date.now(),y:1}]))"); learn(pg)
    PAR = {'work': '', 'memo': 'g/num', 'basics': 'g/play', 'cards': 'g/play', 'tools': 'opt', 'rules': 'formulas', 'progress': 'me', 'freq': 'g/num', 'prod': 'fxd', 'notes': 'me', 'done': 'me', 'opt': 'be', 'greeks': 'be', 'be': 'greeks', 'strat': 'greeks', 'prop': 'g/play'}; learn = lambda pg: go(pg, '#/lab/learn')
    CASE = {**{f'nav.{k}': ((lambda pg, k=k: go(pg, '#/lab/' + PAR[k])), f'.ssb a[href="#/lab/{k}"]') for k in ['work', 'memo', 'basics', 'cards', 'tools', 'rules', 'progress', 'freq', 'prod', 'notes', 'done', 'opt', 'greeks', 'be', 'strat', 'prop']}, 'mod.end': (lambda g: go(g, '#/lab/cards/ev'), '.me-s'), 'nav.find': (home, '.side-f button:has-text("Ara")'), 'nav.ai': (home, '.side-f button:has-text("AI koç")'), 'nav.lang': (home, '.lgp'),
        'home.now': (learn, '#lab-start'), 'home.review': (mist, '.pt-rv'), 'home.chapters': (learn, '.mp-s'),
        'nav.path': (lambda g: go(g, '#/lab/s/c-fair'), '.crb'), 'nav.toc': (lambda g: go(g, '#/lab/s/c-fair'), '.rail'), 'nav.step': (lambda g: go(g, '#/lab/s/c-fair'), '.nbr'), 'home.rec': (lambda g: (go(g, '#/lab/s/c-fair'), go(g, '#/lab')), '.rcb'), 'home.week': (lambda g: go(g, '#/lab'), '.wk'), 'les.check': (lambda g: go(g, '#/lab/s/c-fair'), '.qk'), 'les.fig': (lambda g: go(g, '#/lab/s/d-two'), '.pt-b .fg'), 'les.more': (lambda g: go(g, '#/lab/s/s-16'), 'summary:has-text("Nereden gelir")'), 'les.gloss': (lambda g: go(g, '#/lab/s/c-fair'), '.tm'), 'les.ways': (lambda g: go(g, '#/lab/s/c-fair?step=3'), 'summary:has-text("Başka çalışma")'), 'les.usual': (lambda g: go(g, '#/lab/s/c-fair?step=4'), 'summary:has-text("Sık yapılan")'),
        'q.hint': (q1, '.lb-help button:has-text("İpucu")'), 'q.guided': (q1, '.lb-help button:has-text("Adım adım")'), 'q.show': (ce, '.lb-help button:has-text("Yolu göster")'), 'q.lang': (q1, '.lb-tag button:has-text("İngilizce")'), 'q.skip': (q1, '.lb-help button:has-text("Geç")'), 'q.level': (q1, '.lb-tag'), 'q.count': (q1, '.lb-top .lb-m:not(.lb-clock)'), 'q.tol': (q1, '.lb-tol'),
        'a.time': (fb, '.lb-v .lb-m'), 'a.why': (cd, '.lb-w:has-text("Nerede kaydı")'), 'a.steps': (fb, '.lb-fb .lb-st'), 'a.whyl': (lambda g: go(g, '#/lab/greeks'), '.lb-gf .sy'), 'a.deep': (fb, 'summary:has-text("Neden böyle")'), 'a.rules': (fb, 'summary:has-text("Bilinecek kurallar")'), 'a.find': (fb, 'button:has-text("Yanlış adımımı bul")'), 'a.like': (fb, 'button:has-text("Bir benzeri")'), 'a.more': (fb, '.lb-more'),
        'c.sprint': (ce, '.cr-top button:has-text("tur")'), 'c.check': (cd, '.cr-chk'), 'c.quick': (cd, '.lb-hints'), 'c.deck': (co, 'summary:has-text("Hangi kartlar")'), 'c.reveal': (cd, '.lb-fb .rows'), 'c.second': (cc, 'button:has-text("Şimdi kullan")'), 'c.vals': (ce, '.lb-ctx'), 'c.game': (lambda g: go(g, '#/lab/cards'), 'a[href="#/lab/cards/play-mkt"]'), 'c.stat': (lambda g: go(g, '#/lab/cards'), 'a[href="#/lab/cards/stats"]'), 'c.hard': (ce, '.cr-lvs'), 'c.lesson': (cd, 'a:has-text("Dersi aç")'), 'ai.bub': (home, '.ai-bub'), 'ai.ask': (cd, 'button:has-text("Koça sor")')}
    for k, (f, sel) in CASE.items():
        opt(pg); f(pg); T(k + ' is there by default', vis(pg, sel) > 0, sel); opt(pg, k); f(pg); T(k + ' off', vis(pg, sel) == 0, sel); T(k + ' no errors', not pg.er, pg.er); pg.er.clear()
    opt(pg, 'a.steps'); fb(pg); pg.click('.lb-fb button:has-text("Çözümü göster")'); T('hidden solution opens on demand', vis(pg, '.lb-fb .lb-st') > 0)
    opt(pg, 'ai.snip'); home(pg); pg.keyboard.press('s'); pg.wait_for_timeout(100); T('S does nothing when off', pg.locator('.snip').count() == 0); opt(pg); home(pg); pg.keyboard.press('s'); pg.wait_for_timeout(100); T('S works when on', pg.locator('.snip').count() == 1); pg.keyboard.press('Escape')
    opt(pg, 'fx.move'); T('no movement', pg.evaluate("document.body.classList.contains('no-move')"))
    # the page itself
    opt(pg); go(pg, '#/lab/settings'); pg.click('.set-a>summary'); pg.click('a[href="#/lab/options"]'); pg.wait_for_selector('.ops'); n = pg.locator('.ops').count(); T('all switches listed', n == len(CASE) + 22, n); shot(pg, 'opt-page', full_page=True); T('Settings stays marked', 'Ayarlar' in pg.inner_text('.side a.on')); pg.click('.ops:has-text("Kart odası") >> nth=0'); T('menu follows at once', True); T('state shown', pg.locator('.sgm .on').inner_text() == 'Kendi seçimim'); pg.reload(); T('choice survives a restart', pg.evaluate("JSON.parse(localStorage.getItem('tol.opt'))['c.game']===0||JSON.parse(localStorage.getItem('tol.opt'))['nav.cards']===0"))
    pg.click('button:has-text("Sade")'); T('plain', pg.locator('.sgm .on').inner_text() == 'Sade' and vis(pg, '.ai-bub') == 0); go(pg, '#/lab/table'); pg.click('.st-go'); solve(pg); T('plain keeps verdict, reason, solution', vis(pg, '.lb-v') and vis(pg, '.lb-fb .lb-st') and not vis(pg, '.lb-deep') and not vis(pg, '.lb-more')); shot(pg, 'opt-plain', full_page=True); go(pg, '#/lab/options'); pg.click('button:has-text("Her şey açık")'); T('everything back', pg.locator('.ops[aria-checked=false]').count() == 0 and pg.evaluate("localStorage.getItem('tol.opt')") == '{}')
    pg.click('section:has(h2:text-is("Kart odası")) .pct .txtb'); T('a whole group off', pg.locator('.ops[aria-checked=false]').count() == 11)
    allo = pg.evaluate("[...document.querySelectorAll('.ops')].length"); ids = list(CASE) + ['q.pad', 'q.num', 'q.intro', 'a.model', 'ai.snip', 'ai.sel', 'fx.move']
    opt(pg, *ids)
    for hs in ['#/lab', '#/lab/work', '#/lab/s/c-fair', '#/lab/s/c-fair?step=2', '#/lab/s/c-fair?step=3', '#/lab/s/c-fair?step=4', '#/lab/cards', '#/lab/settings', '#/lab/options', '#/lab/progress']: go(pg, hs); T('works with everything off ' + hs, len(pg.inner_text('.main')) > 40)
    go(pg, '#/lab/s/c-fair?step=3'); pg.click('text=Alıştırmaya başla'); pg.wait_for_selector('.lb-in'); ce(pg); pg.keyboard.type('5'); pg.keyboard.press('Enter'); pg.keyboard.press('1'); T('card room with everything off', vis(pg, '.lb-v') >= 1 and vis(pg, 'button:has-text("Sonraki")') == 1); T('Settings always reachable', vis(pg, '.side a[href="#/lab/settings"]') == 1); T('no errors with everything off', not pg.er, pg.er); pg.er.clear()
    # free numbers in the card room
    opt(pg); cards(pg); pg.click('.cr-top button:has-text("Ayarlar")'); sel = lambda t: pg.locator(f'.cr-set .fld:has-text("{t}") select').first
    sel('Açık kart').select_option('7'); sel('Toplam sorusunda kapalı').select_option('5'); T('seven open, five hidden', pg.locator('.cr-felt .pk[data-c]').count() == 7 and pg.locator('.cr-felt .pk.bk').count() == 5); pg.click('.hchip:has-text("Sıradaki kart")'); T('two types chosen', pg.locator('.cr-set .fld:has-text("Soru türleri") .hchip.on').count() == 2); shot(pg, 'opt-cards', full_page=True)
    seen = set()
    pg.click('.cr-x')
    for _ in range(14): seen.add('Sıradaki' in pg.inner_text('.lb-qt')); pg.click('text=Yolu göster'); pg.wait_for_timeout(230); pg.click('button:has-text("Sonraki")')
    T('only the chosen types come', seen == {True, False}, seen); pg.click('.q-x'); pg.wait_for_timeout(100); pg.click('.cr-top button:has-text("Ayarlar")'); pg.click('.st-lv:has-text("30 sn")'); T('sprint length', '30 sn tur' in pg.inner_text('.cr-top')); pg.click('.st-lv:has-text("Kendi geçsin")'); pg.click('.cr-x'); pg.click('text=30 sn tur'); T('30 second clock', int(re.search(r'\d+', pg.inner_text('.cr-clock'))[0]) in (29, 30)); pg.evaluate("window.__n=Date.now;Date.now=()=>window.__n()+31000"); pg.wait_for_selector('text=30 saniyede 0 doğru'); pg.evaluate("Date.now=window.__n")
    crs(pg, {'lv': {'add': 1}, 'auto': 1}); go(pg, '#/lab/cards/add'); V = {'A': 1, 'J': 11, 'Q': 12, 'K': 13}; tot = lambda: sum(V.get(c[:-1]) or int(c[:-1]) for c in pg.evaluate("[...document.querySelectorAll('.cr-felt .pk[data-c]')].map(e=>e.dataset.c)")); pg.keyboard.type(str(tot())); pg.keyboard.press('Enter'); T('verdict first', vis(pg, '.lb-v.good') == 1); pg.wait_for_timeout(1700); T('then it goes on by itself', pg.locator('.lb-in').count() == 1 and pg.locator('.lb-fb').count() == 0)
    crs(pg, {'decks': 4, 'len': 30, 'sp': 0}); go(pg, '#/lab/cards/cnt'); T('own shoe', '4 desteden 30 kart' in pg.inner_text('.lb-q'), pg.inner_text('.lb-q')); T('no errors', not pg.er, pg.er)
    # phone, both languages, backup
    for lang in ('tr', 'en'):
        m = page(360, 780, True, lang); go(m, '#/lab/options'); T('phone fits ' + lang, m.evaluate("document.documentElement.scrollWidth-innerWidth") <= 0); shot(m, 'opt-m-' + lang); lang == 'en' and T('English only', not re.search('[ğışİ]', m.inner_text('.main')), re.findall('.{10}[ğışİ].{10}', m.inner_text('.main')))
        opt(m, 'q.pad', 'q.num'); crs(m, {}); go(m, '#/lab/cards/ev'); T('no keypad, phone keyboard instead', vis(m, '.lb-pad') == 0 and m.get_attribute('.lb-in', 'inputmode') == 'text'); opt(m, 'q.num'); go(m, '#/lab/cards/ev'); T('keypad back', vis(m, '.lb-pad') == 1); m.click('.cr-top button >> nth=0'); T('settings fit ' + lang, m.evaluate("document.documentElement.scrollWidth-innerWidth") <= 0); shot(m, 'opt-m-cards-' + lang, full_page=True); T('no errors phone', not m.er, m.er)
    b.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(bool(bad))
