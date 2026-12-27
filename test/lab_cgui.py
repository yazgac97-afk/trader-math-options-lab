#!/usr/bin/env python3
"""Card games, game builder, free room settings, hardness, results: used as a player would."""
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
        pg.goto(U); pg.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.welcomed','true')"); pg.reload(); return pg
    go = lambda pg, h: (pg.goto(U + '#/lab/terms'), pg.goto(U + h), pg.wait_for_timeout(120))
    ls = lambda pg, k: json.loads(pg.evaluate("k=>localStorage.getItem('tol.'+k)||'null'", k)); st = lambda pg, k, v: pg.evaluate("([k,v])=>localStorage.setItem('tol.'+k,JSON.stringify(v))", [k, v])
    shot = lambda pg, n, **k: OUT and pg.screenshot(path=f'{OUT}/{n}.png', **k)
    wide = lambda pg: pg.evaluate("document.documentElement.scrollWidth-innerWidth")
    pg = page(); st(pg, 'lab.cgm', {'mkt': {'tc': 0}, 'take': {'tc': 0}, 'val': {'tc': 0}, 'sum': {'tc': 0}, 'call': {'tc': 0}, 'rb': {'tc': 0}})
    go(pg, '#/lab/cards'); T('six games, builder, results', pg.locator('.cg-t').count() == 8, pg.locator('.cg-t').count()); T('practice still there', pg.locator('.cr-mods a').count() >= 4); shot(pg, 'hub', full_page=True)
    # market: the expected value is right, trades and result add up
    go(pg, '#/lab/cards/mkt'); pg.wait_for_selector('.cg-in'); T('value hidden before the quote', '?' in pg.inner_text('.cg-side')); pg.keyboard.type('41 38'); pg.keyboard.press('Enter'); T('crossed market refused', 'düşük' in pg.inner_text('.cg-er')); pg.locator('.cg-in').first.fill('30 40'); pg.keyboard.press('Enter'); T('too wide refused', 'geniş' in pg.inner_text('.cg-er'))
    V = {'A': 1, '1': 1}; 
    for i in range(5):
        cs = [int(x[:-1]) for x in pg.evaluate("[...document.querySelectorAll('.cg-felt .pk[data-c]')].map(e=>({A:'1',J:'11',Q:'12',K:'13'}[e.dataset.c.slice(0,-1)]||e.dataset.c.slice(0,-1))+e.dataset.c.slice(-1))")]; ev = sum(cs) + (6 - len(cs)) * (364 - sum(cs)) / (52 - len(cs))
        pg.locator('.cg-in').first.fill(str(round(ev))); pg.keyboard.press('Enter'); pg.wait_for_selector('.cg-fb'); got = float(pg.locator('.cg-side b').first.inner_text().replace('−', '-')); T(f'value with {i+1} cards', abs(got - ev) < 0.006, (got, ev)); T('steps shown', pg.locator('.cg-fb .sr').count() >= 4)
        if i == 2: shot(pg, 'mkt-fb')
        pg.keyboard.press('Enter'); pg.wait_for_timeout(60)
    T('end screen', 'Sonuç' in pg.inner_text('.cg-fb h2')); T('chart and table', pg.locator('.cg-ch svg').count() == 1 and pg.locator('.cg-fb table tr').count() == 6); shot(pg, 'mkt-end', full_page=True)
    r = ls(pg, 'lab.cgr'); T('round saved', len(r) == 1 and r[0]['g'] == 'mkt' and r[0]['q'] == 5 and r[0]['ms'] >= 0, r); 
    # settings inside the game
    pg.click('.cg-top button:has-text("Ayarlar")'); pg.wait_for_selector('.cg-form'); shot(pg, 'mkt-set', full_page=True); f = lambda t: pg.locator(f'.cg-form .fld:has(.fl2:text-is("{t}"))'); f('Oyundaki kart').locator('input').fill('9'); f('Oyundaki kart').locator('input').press('Enter'); T('nine cards at once', pg.locator('.cg-felt .pk').count() == 9); f('Cevap süresi').locator('input').fill('1'); f('Cevap süresi').locator('input').press('Enter'); f('Beklenen değer').locator('button:has-text("her zaman")').click(); pg.click('.cg-set .cr-x'); T('value always on', '?' not in pg.inner_text('.cg-side')); pg.wait_for_selector('.cg-fb', timeout=4000); T('time over', 'Süre doldu' in pg.inner_text('.cg-fb')); T('settings kept', ls(pg, 'lab.cgm')['mkt']['n'] == 9)
    # hardness
    pg.click('.cg-top button:has-text("Ayarlar")'); f('Zorluk').locator('button:text-is("5")').click(); T('hardness 5: more cards', pg.locator('.cg-felt .pk').count() == 13); f('Zorluk').locator('button:text-is("1")').click(); T('hardness 1: fewer cards', pg.locator('.cg-felt .pk').count() == 7); f('Zorluk').locator('button:has-text("Otomatik")').click(); T('automatic hardness', ls(pg, 'lab.cgm')['mkt']['lv'] == -1)
    # hit or pass by keys
    go(pg, '#/lab/cards/play-take'); pg.wait_for_selector('.cg-mk')
    for i in range(4): pg.keyboard.press('2'); pg.wait_for_selector('.cg-fb'); pg.keyboard.press('Enter'); pg.wait_for_timeout(60)
    T('take game ends', 'Sonuç' in pg.inner_text('.cg-fb h2')); T('nothing traded, nothing won', ls(pg, 'lab.cgr')[-1]['pnl'] == 0)
    go(pg, '#/lab/cards/play-sum'); pg.wait_for_selector('.cg-in'); tot = sum(pg.evaluate("[...document.querySelectorAll('.cg-felt .pk[data-c]')].map(e=>+({A:1,J:11,Q:12,K:13}[e.dataset.c.slice(0,-1)]||e.dataset.c.slice(0,-1)))")); pg.keyboard.type(str(tot)); pg.keyboard.press('Enter'); T('total right', 'Doğru' in pg.inner_text('.cg-fb'))
    for g in ['call', 'rb', 'val']: go(pg, '#/lab/cards/play-' + g); pg.wait_for_selector('.cg-in'); pg.keyboard.type('5'); pg.keyboard.press('Enter'); pg.wait_for_selector('.cg-fb'); T(g + ' plays', pg.locator('.cg-fb .sr').count() >= 1)
    # create, play, rename, delete
    go(pg, '#/lab/cards/make'); pg.fill('.cg-nm', 'Benim <b>oyunum</b>'); pg.click('.cg-tp button:has-text("Değeri söyle")'); f('Oyundaki kart').locator('button').last.click(); T('one more card', f('Oyundaki kart').locator('input').input_value() == '6'); f('İki kart arası').locator('input').fill('0'); f('İki kart arası').locator('input').press('Enter'); shot(pg, 'make', full_page=True); pg.click('text=Kaydet ve oyna'); pg.wait_for_selector('.cg-in'); T('own game opens, name is text', 'Benim <b>oyunum</b>' in pg.inner_text('h1') and pg.locator('.cg-felt .pk').count() == 6); go(pg, '#/lab/cards'); T('listed', pg.locator('.cg-t:has-text("Benim")').count() == 1)
    pg.click('.cg-t:has-text("Benim")'); pg.click('text=Adını değiştir'); pg.fill('.cg-nm', 'Yeni ad'); pg.click('button:text-is("Kaydet")'); pg.wait_for_timeout(200); T('renamed, not doubled', pg.locator('.cg-t:has-text("Yeni ad")').count() == 1 and pg.locator('.cg-t:has-text("Benim")').count() == 0); pg.click('.cg-t:has-text("Yeni ad")'); pg.click('text=Adını değiştir'); pg.click('text=Bu oyunu sil'); T('asks first', pg.locator('text=Kalıcı olarak silinsin mi?').count() == 1); pg.click('text=Kalıcı olarak silinsin mi?'); T('deleted', pg.locator('.cg-t:has-text("Yeni ad")').count() == 0)
    # rooms
    st(pg, 'lab.crs', {'lv': {'add': 1}, 'tq': {'add': 1}, 'rd': {'add': 2}, 'hide': {'add': 0.4}}); go(pg, '#/lab/cards/add'); T('cards open first', pg.locator('.cr-felt .pk[data-c]').count() > 0); pg.wait_for_timeout(600); T('cards close by themselves', pg.locator('.cr-felt .pk[data-c]').count() == 0); pg.wait_for_selector('.lb-fb', timeout=3000); T('time limit in the room', 'Süre doldu' in pg.inner_text('.lb-fb')); pg.wait_for_timeout(350); pg.keyboard.press('Enter'); pg.wait_for_timeout(200); T('next question', pg.locator('.lb-fb').count() == 0); pg.wait_for_selector('.lb-fb', timeout=3000); pg.wait_for_timeout(350); pg.keyboard.press('Enter'); pg.wait_for_selector('text=Tur bitti', timeout=4000); T('round summary', '2 sorudan 0' in pg.inner_text('h2:has-text("Tur bitti")')); T('answers kept', len(ls(pg, 'lab.crh')['add']) == 2)
    st(pg, 'lab.crs', {}); go(pg, '#/lab/cards/add'); pg.select_option('.cr-lvs', '4'); T('hardness in the room', ls(pg, 'lab.crs')['lv']['add'] == 4); pg.click('.cr-top button:has-text("Ayarlar")'); shot(pg, 'room-set', full_page=True); pg.locator('.cr-set .fld:has-text("Cevap süresi") input').first.fill('30'); pg.keyboard.press('Enter'); T('time setting typed', ls(pg, 'lab.crs')['tq']['add'] == 30)
    # results with history
    pg.evaluate("""()=>{const d=86400000,t=Date.now()-20*d,a=[];for(let i=0;i<140;i++)a.push([t+i*d/7,Math.sin(i*9)>-.6+(-i/300)?1:0,Math.round(9000-i*35+2500*Math.sin(i*5)),1+i%4]);localStorage.setItem('tol.lab.crh',JSON.stringify({add:a,ev:a.slice(0,1)}));const g=[];for(let i=0;i<24;i++)g.push({t:t+i*d*.8,g:'mkt',r:'quote',lv:3,pnl:+(Math.sin(i*3)*14+i*.4).toFixed(1),edge:+(1.5+Math.cos(i)*2).toFixed(1),ok:4,q:5,ms:9000-i*180,dist:+(2-i*.05).toFixed(2)});localStorage.setItem('tol.lab.cgr',JSON.stringify(g));const s={};for(const k of ['c-sum','c-fair','d-two'])s[k]={n:20,c:15,lv:2,r:Array.from({length:20},(_,i)=>{const x=new Date(Date.now()-(20-i)*d);return[i%4?1:0,8000-i*200,x.getFullYear()*1e4+(x.getMonth()+1)*100+x.getDate(),1,0]})};localStorage.setItem('tol.lab.st',JSON.stringify(s))}""")
    go(pg, '#/lab/cards/stats-add'); T('room charts', pg.locator('.cg-ch svg').count() >= 3); shot(pg, 'stats-add', full_page=True); go(pg, '#/lab/cards/stats-g:mkt'); T('game charts', pg.locator('.cg-ch svg').count() == 4, pg.locator('.cg-ch svg').count()); shot(pg, 'stats-game', full_page=True); go(pg, '#/lab/cards/stats-ev'); T('one answer: no broken chart', pg.locator('.st-empty').count() == 1); go(pg, '#/lab/progress'); T('trend on the progress page', pg.locator('.cg-app svg').count() == 2); shot(pg, 'progress')
    T('no errors', not pg.er, pg.er)
    for vw, vh in [(344, 882), (390, 844), (840, 900)]:
        m = page(vw, vh, True); m.evaluate("([a,b])=>{localStorage.setItem('tol.lab.cgr',a);localStorage.setItem('tol.lab.crh',b)}", [json.dumps(ls(pg, 'lab.cgr')), json.dumps(ls(pg, 'lab.crh'))]); m.reload()
        for hs in ['#/lab/cards', '#/lab/cards/make', '#/lab/cards/play-take', '#/lab/cards/mkt', '#/lab/cards/stats', '#/lab/cards/stats-add', '#/lab/cards/add']:
            go(m, hs); m.wait_for_timeout(900 if 'mkt' in hs or 'take' in hs else 50); x = m.evaluate('document.documentElement.scrollWidth') - vw; T(f'{vw} {hs} fits', x <= 0, x); vw != 840 and shot(m, f'm{vw}-' + hs.split('/')[-1].replace(':', ''), full_page=True)
        T(f'{vw} no errors', not m.er, m.er)
    e = page(lang='en')
    for hs in ['#/lab/cards', '#/lab/cards/make', '#/lab/cards/mkt', '#/lab/cards/stats']: go(e, hs); T('English ' + hs, not re.search('[ğşıİçöüĞŞ]', e.inner_text('.main')), re.findall(r'.{0,20}[ğşıİçöü].{0,20}', e.inner_text('.main'))[:3])
    T('English no errors', not e.er, e.er); b.close()
print(ok, 'passed,', len(bad), 'failed')
