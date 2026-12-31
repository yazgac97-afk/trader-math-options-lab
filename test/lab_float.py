#!/usr/bin/env python3
"""Floating coach on every page, and selecting an area of the screen (S) into the chat."""
import ui20
import base64, io, json, re, sys
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright
MOCK = re.search(r'MOCK = r"""(.*?)"""', open(__file__.replace('lab_float', 'lab_coach')).read(), re.S).group(1)
U = 'file:///home/claude/trader-math-options-lab/dist/index.html'; ok = 0; bad = []; SHOT = sys.argv[1] if len(sys.argv) > 1 else None
def T(name, c, info=''):
    global ok
    if c: ok += 1
    else: bad.append(name); print('FAIL', name, str(info)[:600])
PAGES = ['#/lab', '#/lab/c/c8', '#/lab/s/g-gam', '#/lab/s/g-gam?step=2', '#/lab/work', '#/lab/tools', '#/lab/rules', '#/lab/library', '#/lab/terms', '#/lab/progress', '#/lab/plan', '#/lab/calc', '#/lab/position', '#/lab/hedge', '#/lab/table', '#/lab/interview', '#/lab/mistakes', '#/lab/greeks', '#/lab/dirty', '#/lab/ref', '#/lab/settings']
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for vw, vh, touch, lang in [(1440, 900, False, 'tr'), (884, 1000, True, 'tr'), (400, 860, True, 'en')]:
        W = f'{vw}: '; phone = vw <= 760; c = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=touch, is_mobile=touch); pg = c.new_page(); pg.er = []; pg.on('pageerror', lambda e: pg.er.append(str(e))); pg.on('console', lambda m: pg.er.append(m.text) if m.type == 'error' else None)
        pg.add_init_script(MOCK); pg.goto(U); pg.evaluate("(l)=>{const s=(k,v)=>localStorage.setItem('tol.'+k,JSON.stringify(v)); s('welcomed',true); s('opt',{'q.num':0}); localStorage.setItem('tol.lang',l); s('ai.enabled',true); s('ai.key','k'); s('ai.model','m1');}", lang); pg.reload(); pg.wait_for_timeout(150)
        go = lambda h: (pg.goto(U + h), pg.wait_for_timeout(110)); box = lambda s='.ai-panel': pg.locator(s).bounding_box(); shot = lambda n: SHOT and pg.screenshot(path=f'{SHOT}/f{vw}-{n}.png')
        def drag(x0, y0, x1, y1): pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move((x0 + x1) / 2, (y0 + y1) / 2, steps=4); pg.mouse.move(x1, y1, steps=4); pg.mouse.up(); pg.wait_for_timeout(120)
        for h in PAGES: go(h); pg.locator('.sm-chat' if vw<=900 else '.ai-bub').click(); T(W + 'opens on ' + h, pg.locator('.ai-panel.on').count() == 1 and not pg.locator('.ai-bub').is_visible()); a = box(); T(W + 'inside the screen ' + h, a['x'] >= -1 and a['y'] >= -1 and a['x'] + a['width'] <= vw + 1 and a['y'] + a['height'] <= vh + 1, a); pg.click('.ai-close'); T(W + 'bubble back ' + h, pg.locator('.sm-chat' if vw<=900 else '.ai-bub').is_visible())
        # bubble moves
        if vw > 900: q = box('.ai-bub'); drag(q['x'] + 20, q['y'] + 20, 60, 300); q = box('.ai-bub'); T(W + 'bubble moved to the left edge, chat stays shut', q['x'] < 30 and pg.locator('.ai-panel.on').count() == 0, q); go('#/lab/s/g-gam'); pg.reload(); pg.wait_for_timeout(150); T(W + 'bubble place remembered', box('.ai-bub')['x'] < 30)
        go('#/lab/s/g-gam'); pg.locator('.sm-chat' if vw <= 900 else '.ai-bub').click(); pg.wait_for_timeout(80); a = box()
        if phone:
            T(W + 'sheet leaves the page visible', a['y'] > 200 and abs(a['y'] + a['height'] - vh) <= 2, a); shot('sheet'); drag(vw / 2, a['y'] + 8, vw / 2, 20); a = box(); T(W + 'pulled to full height', a['y'] < 5, a); drag(vw / 2, a['y'] + 8, vw / 2, 420); T(W + 'pulled half way', 300 < box()['y'] < 520, box()); a = box(); drag(vw / 2, a['y'] + 8, vw / 2, vh - 30); T(W + 'pulled down closes', pg.locator('.ai-panel.on').count() == 0); pg.locator('.sm-chat' if vw <= 900 else '.ai-bub').click(); pg.focus('.ai-ta'); pg.wait_for_timeout(350); T(W + 'full height while typing', box()['y'] < 5); pg.evaluate("document.activeElement.blur()"); pg.wait_for_timeout(300)
        else:
            T(W + 'floats', pg.locator('.ai-panel.float').count() == 1); shot('float'); drag(a['x'] + a['width'] / 2 - 20, a['y'] + 46 if False else a['y'] + 8 + 10, a['x'] + a['width'] / 2 - 220, a['y'] - 60) if False else None
            hd = box('.ai-head .sp'); drag(hd['x'] + max(1, hd['width'] / 2), hd['y'] + 2, hd['x'] - 200, hd['y'] - 80); n = box(); T(W + 'moved by its title', n['x'] < a['x'] - 100 or n['y'] < a['y'] - 30, (a, n)); drag(n['x'] + n['width'] - 8, n['y'] + n['height'] - 8, n['x'] + n['width'] - 63, n['y'] + n['height'] - 83); m = box(); T(W + 'resized by its corner', m['width'] < n['width'] - 30 and m['height'] < n['height'] - 50 or m['width'] == 420, (n, m)); pg.reload(); pg.wait_for_timeout(150); pg.locator('.sm-chat' if vw <= 900 else '.ai-bub').click(); r = box(); xb = box('.ai-close'); T(W + 'x stays reachable at the smallest width', xb['x'] + xb['width'] <= r['x'] + r['width'], (xb, r)); T(W + 'size and place remembered', all(abs(r[k] - m[k]) < 2 for k in r), (r, m))
            pg.evaluate("window.__mv=document.querySelector('.ai-msgs')"); hd = box('.ai-head .sp'); drag(hd['x'] + max(1, hd['width'] / 2), hd['y'] + 2, vw - 3, 300); d = box(); T(W + 'dropped on the right edge: fixed there', abs(d['x'] + d['width'] - vw) < 2 and d['height'] == vh, d); sh = box('.shell')
            if vw > 1000: T(W + 'page sits beside it', sh['x'] + sh['width'] <= d['x'] + 1, (sh, d)); T(W + 'page not cut', pg.evaluate("document.documentElement.scrollWidth<=innerWidth+1"))
            shot('dock'); (pg.click('.ai-more'), pg.click('.ai-menu .ai-wide')); T(W + 'floats again', pg.locator('.ai-panel.float').count() == 1); (pg.click('.ai-more'), pg.click('.ai-menu .ai-full')); T(W + 'full screen', box()['width'] == vw); (pg.click('.ai-more'), pg.click('.ai-menu .ai-full'))
        # follows through the pages, text and place kept
        pg.fill('.ai-ta', 'yarim'); pg.evaluate("location.hash='#/lab/calc'"); pg.wait_for_timeout(150); T(W + 'stays open across pages with the text', pg.locator('.ai-panel.on').count() == 1 and pg.input_value('.ai-ta') == 'yarim'); pg.fill('.ai-ta', ''); pg.click('.ai-close')
        # select an area
        for h, sc in [('#/lab/s/g-gam', 0), ('#/lab/s/g-gam', 260), ('#/lab/calc', 120), ('#/lab/greeks', 400)]:
            go('#/lab'); go(h); pg.evaluate(f"scrollTo(0,{sc})"); pg.wait_for_timeout(120); x0, y0, x1, y1 = (330, 90, 1000, 700) if vw > 1000 else (20, 90, vw - 90, 640); full = Image.open(io.BytesIO(pg.screenshot())).convert('RGB'); pg.evaluate("document.activeElement.blur()")
            pg.keyboard.press('s') if not touch else (pg.locator('.sm-chat').click(), pg.locator('.ai-snip').click()); pg.wait_for_timeout(80); T(W + 'selection starts ' + h, pg.locator('.snip').count() == 1)
            if sc == 0: shot('snip')
            pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move(x1, y1, steps=5)
            if sc == 0: shot('snip2')
            pg.mouse.up()
            if not touch: pg.wait_for_selector('.area-c', timeout=8000); T(W + 'question box at the area', pg.evaluate("document.activeElement.closest('.area-c')!==null")); pg.keyboard.press('Enter')
            pg.wait_for_selector('.ai-ims img', timeout=8000); src = pg.get_attribute('.ai-ims img', 'src'); im = Image.open(io.BytesIO(base64.b64decode(src.split(',')[1]))).convert('RGB'); ref = full.crop((x0, y0, x1, y1)); g = im.resize(ref.size, Image.LANCZOS)
            if vw > 1000 and False: pass
            df = ImageStat.Stat(ImageChops.difference(g.convert('L').resize((ref.width // 4, ref.height // 4)), ref.convert('L').resize((ref.width // 4, ref.height // 4)))).mean[0]
            if SHOT: o = Image.new('RGB', (ref.width * 2 + 10, ref.height), 'red'); o.paste(ref, (0, 0)); o.paste(g, (ref.width + 10, 0)); o.save(f'{SHOT}/cmp{vw}-{h.split("/")[-1]}-{sc}.png')
            T(W + f'picture matches the screen {h} {sc}', df < (3.5 if not touch else 9), df); T(W + 'chat open, box ready', pg.locator('.ai-panel.on').count() == 1)
            if sc == 260: pg.evaluate("window.__q.push([{t:'gordum'}])"); pg.fill('.ai-ta', 'bu ne?'); pg.click('.ai-send'); pg.wait_for_timeout(350); r = pg.evaluate("window.__req.at(-1).messages.at(-1).content"); T(W + 'picture sent', r[0]['type'] == 'image' and r[0]['source']['media_type'] == 'image/png' and len(r[0]['source']['data']) > 1000 and r[-1]['text'] == 'bu ne?'); T(W + 'picture in the message', pg.locator('.ai-msg.user .ai-im').count() == 1 and pg.locator('.ai-ims img').count() == 0); shot('sent'); T(W + 'pictures not in the text store', 'base64' not in pg.evaluate("localStorage['tol.ai.chats']")); pg.reload(); pg.wait_for_timeout(200); pg.evaluate("window.__tmHandlers.ai()"); pg.click('.ai-hist-b'); pg.locator('.ai-hb').first.click(); pg.wait_for_timeout(400); T(W + 'picture still there after a restart', pg.locator('.ai-msg.user .ai-im').count() == 1); pg.evaluate("window.__q.push([{t:'evet'}])"); pg.fill('.ai-ta', 'hala goruyor musun'); pg.click('.ai-send'); pg.wait_for_timeout(300); T(W + 'and sent again with the chat', pg.evaluate("window.__req.at(-1).messages[0].content.some(c=>c.type==='image')"))
            else: pg.locator('.ai-ims .xbtn').first.click(); T(W + 'picture removed by x', pg.locator('.ai-ims img').count() == 0)
            pg.click('.ai-close')
        pg.evaluate("window.__tmHandlers.snip()"); pg.wait_for_timeout(50); pg.keyboard.press('Escape'); T(W + 'Esc cancels', pg.locator('.snip').count() == 0); pg.evaluate("window.__tmHandlers.snip()"); pg.wait_for_timeout(50); pg.locator('.snip .xbtn').click(); T(W + 'x cancels', pg.locator('.snip').count() == 0)
        if not touch:
            # s while answering a question, and where S means Sell
            go('#/lab/s/g-gam?step=3'); pg.locator('.main .pbtn.pri2').first.click(); pg.wait_for_selector('.lb-in'); pg.click('.lb-in'); pg.keyboard.type('0.1'); pg.keyboard.press('s'); T(W + 's works from the answer box', pg.locator('.snip').count() == 1 and pg.input_value('.lb-in') == '0.1'); pg.keyboard.press('s'); T(W + 's again cancels', pg.locator('.snip').count() == 0)
            pg.evaluate("window.__tmHandlers.ai()"); pg.fill('.ai-ta', ''); pg.click('.ai-ta'); pg.keyboard.type('sss'); T(W + 'typing s in the chat is text', pg.input_value('.ai-ta') == 'sss' and pg.locator('.snip').count() == 0); pg.fill('.ai-ta', ''); pg.click('.ai-close')
            go('#/lab'); pg.evaluate("location.hash='#/lab/s/e-dec?step=3'"); pg.wait_for_timeout(150); pg.locator('.main .pbtn.pri2').first.click(); pg.wait_for_selector('.lb-opt button'); 
            if pg.locator('.lb-opt kbd').nth(1).inner_text() == 'S': pg.keyboard.press('s'); pg.wait_for_timeout(60); T(W + 'S answers Sell there', pg.locator('.snip').count() == 0 and pg.locator('.lb-fb').count() == 1)
            else: T(W + 'sell key present', False, pg.locator('.lb-opt').inner_text())
        go('#/lab/c/c1'); pg.locator('.main button:has-text("' + ('Sınava gir' if lang == 'tr' else 'Take the test') + '")').click(); pg.wait_for_timeout(200); pg.evaluate("window.__tmHandlers.snip()"); pg.wait_for_timeout(60); T(W + 'not during a test', pg.locator('.snip').count() == 0)
        if phone: go('#/lab/s/g-gam?step=3'); pg.locator('.main .pbtn.pri2').first.click(); pg.wait_for_selector('.lb-in'); shot('run'); z = box('.sm-chat'); e = box('.lb-pad .ent'); T(W + 'bubble does not cover Enter', z['x'] > e['x'] + e['width'] or z['x'] + z['width'] < e['x'] or z['y'] > e['y'] + e['height'] or z['y'] + z['height'] < e['y'], (z, e))
        T(W + 'requests valid', pg.evaluate("window.__bad||[]") == []); T(W + 'no errors', not pg.er, pg.er); c.close()
    b.close()
print(ok, 'passed,', len(bad), 'failed'); sys.exit(1 if bad else 0)
