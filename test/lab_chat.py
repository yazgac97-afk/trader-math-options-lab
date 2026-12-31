#!/usr/bin/env python3
"""Working like a chat app: + inside answers, chat about a selection, history, edit and regenerate, and an x on every menu."""
import ui20
import json, re, sys
from playwright.sync_api import sync_playwright
src = open(__file__.replace('lab_chat', 'lab_coach')).read(); MOCK = re.search(r'MOCK = r"""(.*?)"""', src, re.S).group(1)
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []; SHOT = sys.argv[1] if len(sys.argv) > 1 else None
def T(name, c, info=''):
    global ok
    if c: ok += 1
    else: bad.append(name); print('FAIL', name, str(info)[:700])
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for vw, vh, touch, lang in [(1366, 860, False, 'en'), (390, 844, True, 'tr'), (840, 900, True, 'tr')]:
        W = f'{lang}{vw}: '; tx = lambda en, t: t if lang == 'tr' else en; phone = vw <= 760
        c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch); pg = c.new_page(); pg.er = []; pg.on('pageerror', lambda e: pg.er.append(str(e))); pg.on('console', lambda m: pg.er.append(m.text) if m.type == 'error' else None)
        pg.add_init_script(MOCK); pg.goto(U); pg.evaluate("(l)=>{const s=(k,v)=>localStorage.setItem('tol.'+k,JSON.stringify(v)); s('welcomed',true); localStorage.setItem('tol.lang',l); s('ai.enabled',true); s('ai.key','k'); s('ai.model','m1');}", lang)
        go = lambda h: (pg.goto(U + h), pg.wait_for_timeout(150)); script = lambda *t: pg.evaluate("(q)=>window.__q.push(...q)", list(t)); req = lambda: pg.evaluate("window.__req.at(-1)"); shot = lambda n: SHOT and pg.screenshot(path=f'{SHOT}/{lang}{vw}-{n}.png')
        go('#/lab/s/g-gam'); pg.reload(); pg.wait_for_timeout(200); say = lambda t: (pg.fill('.ai-ta', t), pg.click('.ai-send'), pg.wait_for_timeout(300)); btn = lambda en, t: pg.locator(f'.ai-panel button[title="{tx(en, t)}"]')
        # chat about a selection on a page
        pg.evaluate("(()=>{const e=document.querySelector('.pt-lead'),r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r)})()"); pg.wait_for_timeout(400); T(W + 'selection bar', pg.locator('.sel-bar').count() == 1); shot('sel'); bx = pg.locator('.sel-bar').bounding_box(); T(W + 'bar on screen', bx['x'] >= 0 and bx['x'] + bx['width'] <= vw and bx['y'] >= 0 and bx['y'] + bx['height'] <= vh, bx)
        pg.locator('.sel-bar .xbtn').click(); pg.wait_for_timeout(350); T(W + 'bar closes by x', pg.locator('.sel-bar').count() == 0)
        pg.evaluate("(()=>{const e=document.querySelector('.pt-lead'),r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r)})()"); pg.wait_for_timeout(400); pg.locator('.sel-bar .on').click(); pg.wait_for_timeout(200); T(W + 'passage waits above the box', pg.locator('.ai-quote .ai-q').count() == 1)
        A = 'Gamma tells how fast delta moves.\n\n$$\\Gamma \\approx \\frac{0.4}{S\\sigma\\sqrt{T}}$$\n\nIt is largest at the money.'
        script([{'t': A}]); say('neden?'); r = req(); T(W + 'passage sent with the question', '<selected>' in json.dumps(r['messages'][0]) and pg.locator('.ai-msg.user .ai-q').count() == 1 and pg.locator('.ai-quote').count() == 0); T(W + 'three parts, stacked fraction', pg.locator('.ai-msg.assistant .ai-b').count() == 3 and pg.locator('.ai-b .frac-line').count() == 1)
        # + inside the answer
        if not touch: pg.locator('.ai-b').nth(1).hover()
        pg.locator('.ai-p').nth(1).click(); pg.wait_for_timeout(80); T(W + 'plus menu', pg.locator('.ai-plus .pill').count() == 5); shot('plus'); pg.locator('.ai-plus .xbtn').click(); T(W + 'plus menu closes by x', pg.locator('.ai-plus').count() == 0)
        if not touch: pg.locator('.ai-b').nth(1).hover()
        pg.locator('.ai-p').nth(1).click(); script([{'t': 'S = 100, vol 20%, what is gamma?\n===\nAbout $0.02$.'}]); pg.locator('.ai-plus .pill').nth(1).click(); pg.wait_for_timeout(200); T(W + 'addition inside, answer folded', pg.locator('.ai-msg .ai-add').count() == 1 and pg.locator('.ai-add details').count() == 1 and 'Gamma' in json.dumps(req()['messages']) and '<selected>' in json.dumps(req()['messages']), pg.inner_text('.ai-msgs')); T(W + 'placed under its part', pg.evaluate("document.querySelector('.ai-add').previousElementSibling.dataset.i") == '1')
        if not touch: pg.locator('.ai-b').nth(2).hover()
        pg.locator('.ai-p').nth(2).click(); pg.fill('.ai-plus input', 'neden ATM?'); script([{'t': 'Cunku yogunluk orada en yuksek.'}]); pg.locator('.ai-plus .pbtn').click(); pg.wait_for_timeout(200); T(W + 'own question answered inside', 'yogunluk' in pg.locator('.ai-add').nth(1).inner_text()); shot('inside')
        pg.locator('.ai-add .ai-mh .xbtn').first.click(); T(W + 'addition removed by x', pg.locator('.ai-add').count() == 1); pg.locator('.ai-undo .txtb').click(); T(W + 'undo brings it back', pg.locator('.ai-add').count() == 2 and pg.locator('.ai-undo').count() == 0)
        script([{'t': 'Peki.'}]); say('devam'); T(W + 'follow-up knows the additions', 'yogunluk' in json.dumps(req()['messages'][-1])); script([{'t': 'Tamam.'}]); say('bir daha'); T(W + 'additions sent once', 'yogunluk' not in json.dumps(req()['messages'][-1]))
        # selecting inside an answer adds inside
        pg.evaluate("(()=>{const e=document.querySelector('.ai-b'),r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r)})()"); pg.wait_for_timeout(400); script([{'t': 'Daha basit hali.'}]); pg.locator('.sel-bar button').nth(1).click(); pg.wait_for_timeout(250); T(W + 'selection in an answer works inside it', pg.locator('.ai-add').count() == 3)
        # regenerate, edit
        script([{'t': 'Yeni cevap.'}]); pg.locator('.ai-msg.assistant').last.locator('.ai-act').last.click(); pg.wait_for_timeout(300); T(W + 'regenerate', 'Yeni cevap' in pg.locator('.ai-msg.assistant').last.inner_text() and pg.locator('.ai-msg.assistant').count() == 3)
        pg.locator('.ai-ed').last.click(); T(W + 'edit puts the text back', pg.input_value('.ai-ta') == 'bir daha' and pg.locator('.ai-msg.user').count() == 2); script([{'t': 'Duzeltildi.'}]); say('bir daha 2'); T(W + 'asked again', 'bir daha 2' in json.dumps(req()['messages'][-1]))
        # a card, answered, then restored from history after a restart
        script([{'u': 'ask_question', 'in': {'topic': 'g-gam'}}], [{'t': 'Bak.'}, {'u': 'show_figure', 'in': {'topic': 'g-gam'}}], [{'t': 'Oynat.'}]); say('soru'); pg.locator('.cc-q .txtb').last.click(); pg.wait_for_timeout(400); T(W + 'card in the chat', pg.locator('.cc-q .lb-v').count() == 1 and pg.locator('.cc input[type=range]').count() > 0); v = pg.locator('.cc-q .lb-v').inner_text()
        T(W + 'nothing wide', pg.evaluate("(()=>{const m=document.querySelector('.ai-msgs');return m.scrollWidth-m.clientWidth})()") <= 1); btn('New chat', 'Yeni sohbet').click(); T(W + 'new chat is empty', pg.locator('.ai-msg').count() == 0); script([{'t': 'ikinci'}]); say('ikinci sohbet')
        pg.reload(); pg.wait_for_timeout(200); pg.evaluate("window.__tmHandlers.ai()"); pg.wait_for_timeout(100); btn('Chats', 'Sohbetler').click(); T(W + 'two chats kept', pg.locator('.ai-hr').count() == 2, pg.locator('.ai-hr').count()); shot('hist'); T(W + 'no key in saved chats', '"k"' not in pg.evaluate("localStorage['tol.ai.chats']"))
        pg.locator('.ai-hist > .ai-mh .xbtn').click(); T(W + 'history closes by x', pg.locator('.ai-hist').count() == 0); btn('Chats', 'Sohbetler').click(); pg.locator('.ai-hb').nth(1).click(); pg.wait_for_timeout(200); T(W + 'old chat restored with card and additions', pg.locator('.cc-q .lb-v').count() == 1 and pg.locator('.ai-add').count() == 3 and pg.locator('.cc input[type=range]').count() > 0, pg.inner_text('.ai-msgs')[-500:]); T(W + 'same verdict', pg.locator('.cc-q .lb-v').inner_text() == v)
        script([{'t': 'Devam ediyoruz.'}]); say('devam et'); T(W + 'old chat goes on', 'Devam ediyoruz' in pg.inner_text('.ai-msgs')); n0 = pg.locator('.cc').count(); pg.locator('.cc:has(input[type=range]) .xbtn').click(); T(W + 'chart closes by x', pg.locator('.cc').count() == n0 - 1)
        btn('Chats', 'Sohbetler').click(); pg.locator('.ai-hr .xbtn').last.click(); T(W + 'chat deleted by x', pg.locator('.ai-hr').count() == 1); pg.locator('.ai-undo .txtb').click(); T(W + 'and back', pg.locator('.ai-hr').count() == 2); pg.locator('.ai-hist > .ai-mh .xbtn').click()
        # menus of the panel
        menu = lambda c: (pg.click('.ai-more'), pg.click('.ai-menu ' + c), pg.wait_for_timeout(80)); T(W + 'few buttons on top', pg.locator('.ai-head .tbtn').count() == 4); pg.click('.ai-more'); T(W + 'menu with words', pg.locator('.ai-menu .ai-mi').count() >= 3 and tx('Answer in', 'Cevap dili') in pg.inner_text('.ai-menu')); shot('menu'); pg.locator('.ai-menu .xbtn').click(); T(W + 'menu closes by x', pg.locator('.ai-menu').count() == 0)
        menu('.ai-opt-t'); T(W + 'quick menu open', pg.locator('.ai-bar.open').is_visible()); pg.locator('.ai-bar .xbtn').click(); T(W + 'quick menu closes by x', not pg.locator('.ai-bar').is_visible()); menu('.ai-setb'); T(W + 'settings open', pg.locator('.ai-setw').count() == 1); pg.locator('.ai-setw .xbtn').first.click(); T(W + 'settings close by x', pg.locator('.ai-setw').count() == 0)
        if not touch:
            menu('.ai-full'); pg.wait_for_timeout(150); T(W + 'full screen with chat list', pg.locator('.ai-hist.sidebar').is_visible()); shot('full'); a = pg.locator('.ai-hist').bounding_box(); m = pg.locator('.ai-msgs').bounding_box(); T(W + 'list beside the chat', a['x'] + a['width'] <= m['x'] + 1, (a, m)); pg.locator('.ai-hist > .ai-mh .xbtn').click(); T(W + 'list closes by x', pg.locator('.ai-hist').count() == 0); menu('.ai-full')
        pg.click('.ai-close'); T(W + 'chat closes by x', pg.locator('.ai-panel.on').count() == 0 and True)
        # other menus of the app
        if vw <= 900: pg.click('.sm-menu'); pg.wait_for_timeout(250); shot('drawer'); T(W + 'drawer shows an x', pg.locator('.side-xx').is_visible()); pg.click('.side-c'); pg.wait_for_timeout(250); T(W + 'drawer closes by x', not pg.evaluate("document.body.classList.contains('sd-open')")); pg.click('.sm-chat'); pg.wait_for_timeout(100); T(W + 'chat button in the bar', pg.locator('.ai-panel.on').count() == 1); pg.click('.ai-close')
        pg.evaluate("window.__tmHandlers.palette()"); pg.locator('.pal .xbtn').click(); T(W + 'search closes by x', pg.locator('.pal').count() == 0); pg.evaluate("window.__tmHandlers.shortcuts()"); pg.wait_for_timeout(60); pg.locator('.dlg .dlg-x').click(); T(W + 'dialog closes by x', pg.locator('.dlg').count() == 0)
        t = pg.locator('.main .tm').first; t.scroll_into_view_if_needed(); pg.wait_for_timeout(150); t.click(); pg.wait_for_timeout(60); pg.locator('.tm-pop .tm-x').click(); T(W + 'term closes by x', pg.locator('.tm-pop').count() == 0); pg.locator('.side-f button:has-text("AI")' if vw > 900 else '.sm-chat').click(); T(W + 'chat from the lesson', pg.locator('.ai-panel.on').count() == 1); pg.click('.ai-close')
        # AI off: the settings menu can still be closed
        pg.evaluate("localStorage.setItem('tol.ai.enabled','false')"); pg.reload(); pg.wait_for_timeout(200); pg.evaluate("window.__tmHandlers.ai()"); pg.wait_for_timeout(100); T(W + 'settings shown when off', pg.locator('.ai-setw').count() == 1); pg.locator('.ai-setw .xbtn').first.click(); T(W + 'closable when off', pg.locator('.ai-setw').count() == 0)
        T(W + 'requests valid', pg.evaluate("window.__bad") == []); T(W + 'no errors', not pg.er, pg.er); c.close()
    b.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(1 if bad else 0)
