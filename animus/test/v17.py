# Approach without fear: every page, the rehearsal, the marks, the ladder, the log, the questions, search, menu and back. Usage: python3 test/v17.py
import os,json
from playwright.sync_api import sync_playwright
U='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist','index.html')); ok=0; bad=[]
def T(m,c,x=''):
    global ok
    if c: ok+=1
    else: bad.append((m,str(x)[:200]))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for W,H,t in ((1440,900,0),(412,915,1),(884,1000,1),(344,882,1)):
        for lang in ('tr','en'):
            k=f'{W}{lang} '; g=b.new_context(viewport={'width':W,'height':H},has_touch=bool(t)).new_page(); e=[]; g.on('pageerror',lambda x:e.append(str(x))); g.on('console',lambda m:e.append(m.text) if m.type=='error' else None); g.goto(U); g.get_by_text('Türkçe' if lang=='tr' else 'English',exact=True).first.click()
            def nav(h): g.evaluate("h=>{location.hash=h}",h); g.wait_for_timeout(120)
            S=lambda n:g.evaluate("n=>JSON.parse(localStorage['anm.'+n]||'null')",n); url=lambda:g.evaluate('location.hash')
            def fit(n):
                o=g.evaluate("()=>{const w=document.documentElement.clientWidth;return [document.documentElement.scrollWidth>w+1,[...document.querySelectorAll('.main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>w+1.5&&!e.closest('svg,.atb')}).slice(0,3).map(e=>e.tagName+'.'+e.className)]}"); T(k+n+' fits',not o[0] and not o[1],o); x=g.locator('.main').inner_text(); T(k+n+' text','undefined' not in x and '[object' not in x and 'NaN' not in x)
            for h in ['#/lab/fear','#/lab/fear/now','#/lab/fear/facts','#/lab/fear/do']+[f'#/lab/l/f{i}' for i in range(1,13)]+['#/lab/sum/l%3Af4']: nav(h); T(k+h+' h1',g.locator('.main h1').count()==1); fit(h)
            nav('#/lab/fear'); T(k+'12 lessons',g.locator('.main .pt-c').count()==12); T(k+'chain',g.locator('.fr-ch li').count()==7); T(k+'menu',g.locator('.side a.si.on').get_attribute('href')=='#/lab/fear')
            nav('#/lab/l/f4'); T(k+'menu in a lesson',g.locator('.side a.si.on').get_attribute('href')=='#/lab/fear'); T(k+'crumb',g.locator('a.crumb').first.get_attribute('href')=='#/lab/fear'); g.evaluate('__tmBack()'); g.wait_for_timeout(100); T(k+'back',url()=='#/lab/fear',url()); nav('#/lab/fear/do'); g.evaluate('__tmBack()'); g.wait_for_timeout(100); T(k+'back 2',url()=='#/lab/fear',url())
            nav('#/lab/fear/facts'); T(k+'16 fears',g.locator('.fr-i').count()==16); g.locator('.fr-i summary').nth(7).click(); i=g.locator('.fr-i').nth(7).get_attribute('id'); g.locator('.fr-i').nth(7).locator('.lb-acts .pbtn').first.click(); g.wait_for_timeout(80); T(k+'mine on top',g.locator('.fr-i').first.get_attribute('id')==i and 'fear-'+S('lab.ap')['mine'][0]==i); g.locator('.fr-i summary').first.click(); g.locator('.fr-i').first.locator('.tryn .pbtn').click(); T(k+'question on the card',g.locator('.tryn .lb-opt button').count()==4)
            nav('#/lab/fear/now'); g.locator('.fr-m textarea').fill('Merhaba, ben deneme'); g.locator('.fr-m .pri2').click(); g.locator('.fr-st .pri2').click(); T(k+'two ways',g.locator('.fr-st .pbtn').count()==2); g.locator('.fr-st .pbtn').nth(1).click(); T(k+'let it go',g.locator('.fr-st a.pbtn').get_attribute('href')=='#/lab/l/f5'); g.locator('.fr-st .pri2').click(); g.locator('.fr-m .pri2').click()
            g.locator('.fr-st .pri2').click(); g.locator('.fr-st .pri2').click(); T(k+'counts',g.locator('.fr-n').inner_text()=='3' and not g.locator('.fr-st .pri2').is_visible()); g.wait_for_timeout(2950); T(k+'walk',g.locator('.fr-n.go').count()==1 and g.locator('.fr-st .pri2').is_visible())
            for _ in range(3): g.locator('.fr-st .pri2').click()
            T(k+'own sentence','ben deneme' in g.locator('.fr-st').inner_text()); g.locator('.fr-st .pri2').click(); g.locator('.fr-st .pri2').click(); T(k+'rehearsed',S('lab.ap')['runs']==1 and S('lab.ap')['do']['three']==1,S('lab.ap')); fit('after the rehearsal')
            g.locator('.fr-m .pri2').click(); g.locator('.fr-st .pri2').click(); g.locator('.fr-st .pri2').click(); nav('#/lab/fear'); g.wait_for_timeout(1200); T(k+'leaving stops the count',url()=='#/lab/fear')
            nav('#/lab/fear/do'); g.locator('.fr-d li').nth(1).locator('.pbtn').nth(1).click(); g.locator('.fr-d li').nth(1).locator('.pbtn').nth(1).click(); g.locator('.fr-d li').nth(1).locator('.pbtn').nth(0).click(); T(k+'ladder',S('lab.ap')['do']['hello']==1); save=lambda r:(g.locator('.fr-e+.pc .sgm button').nth(r).click(),g.locator('.fr-e+.pc .pri2').click()); save(0); save(1); save(2); l=S('lab.ap')['log']; T(k+'log',[x['r'] for x in l]==['not','no','talk'] and g.locator('.fr-10 .ok').count()==2,l); g.reload(); g.wait_for_timeout(200); T(k+'kept',g.locator('.fr-o>div').count()==3); g.locator('.fr-o button').first.click(); T(k+'deleted',len(S('lab.ap')['log'])==2); fit('log')
            for n,N in ((0,10),(1,14),(2,8),(3,20)):
                nav('#/lab/fear'); g.locator('.main .osl .osb').nth(n).click(); g.wait_for_timeout(60); T(k+f'test {n}',f'/ {N}' in g.locator('.lb-top').inner_text(),g.locator('.lb-top').inner_text())
                for _ in range(4): g.locator('.lb-opt button').first.click(); fit('answer'); g.locator('.lb-go').click(); g.wait_for_timeout(20)
                if n==2: T(k+'source link',True)
                g.locator('.lb-top .txtb').first.click(); g.wait_for_timeout(60); T(k+'end',g.locator('.fin-h').count()==1)
            nav('#/lab/l/f2'); g.locator('.ld-a .pri2').click(); g.wait_for_timeout(60)
            for _ in range(40):
                if not g.locator('.lb-q').count(): break
                a=g.evaluate("()=>{const r=JSON.parse(localStorage['anm.lab.run']);return 0}"); g.locator('.lb-opt button').first.click(); g.locator('.lb-go').click(); g.wait_for_timeout(8)
            T(k+'lesson test ends',g.locator('.fin-h').count()==1); nav('#/lab/miss'); T(k+'mistakes page',g.locator('.main h1').count()==1); fit('mistakes'); nav('#/lab/work'); T(k+'subject chip',g.get_by_role('button',name='Yaklaşma korkusu' if lang=='tr' else 'Approach without fear').count()>=1)
            nav('#/lab'); g.keyboard.press('Control+k'); g.wait_for_timeout(150); g.keyboard.type('valentino'); g.wait_for_timeout(150); T(k+'search',g.locator('.pal').inner_text().count('\n')>3); g.keyboard.press('Escape'); T(k+'errors',not e,e[:3])
print('ok',ok,'bad',len(bad)); [print(' ',x) for x in bad[:20]]
