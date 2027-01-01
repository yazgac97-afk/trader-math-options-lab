"""1.21: Learn in the menu, sub pages under the open group, path, contents at the side, neighbours, opened last, week, chapter map, quick check, lesson steps remembered."""
import ui20, json, re, sys
from playwright.sync_api import sync_playwright as P
U='file:///home/claude/trader-math-options-lab/dist/index.html'; ok=0; bad=0
def T(n,c,i=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1; print('FAIL',n,str(i)[:260])
V="s=>[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length&&e.checkVisibility()).length"
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def page(W,H,l='tr'):
        g=b.new_context(viewport={'width':W,'height':H},has_touch=W<900,is_mobile=W<900).new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e))); g.goto(U); g.evaluate("l=>{localStorage.setItem('tol.lang',l);localStorage.setItem('tol.welcomed','true')}",l); g.reload(); return g
    go=lambda g,h,w=200:(g.evaluate("h=>{location.hash=h}",'#/lab'+h),g.wait_for_timeout(w)); ls=lambda g,k:json.loads(g.evaluate("k=>localStorage.getItem('tol.'+k)||'null'",k)); vis=lambda g,s:g.evaluate(V,s)
    for W,H in ((1366,860),(1280,720),(1000,760),(390,844),(344,820),(690,820)):
        for l in ('tr','en'):
            g=page(W,H,l); t=f'{W} {l} '; big=W>900
            T(t+'phone bar',vis(g,'.bnav>*')==(0 if big else 6)); T(t+'nothing opened yet',g.locator('.rcb').count()==0); T(t+'week',vis(g,'.wk span')==7)
            if big: go(g,'/greeks'); T(t+'sub pages in the menu',vis(g,'.ssb a')==5 and vis(g,'.gtb')==0); T(t+'one marked',g.locator('.ssb a.on').count()==1); g.click('.side-c'); g.wait_for_timeout(300); T(t+'tabs when the menu is small',vis(g,'.gtb')==1 and vis(g,'.ssb')==0); g.click('.side-c')
            for h in ('/s/g-gam','/c/c8','/prod/irs','/book/fxd-bas','/fast/mul','/strat','/basics','/be','/prop','/learn','/g/num','/g/play','/opt','','/strat/lic','/cards/ev','/calc','/prod'):
                go(g,h,420); T(t+h+' fits',g.evaluate("document.documentElement.scrollWidth<=innerWidth"),g.evaluate("document.documentElement.scrollWidth")); x=g.inner_text('.main'); T(t+h+' text',not re.search(r'NaN|undefined|\[object',x)); 
                if l=='en': T(t+h+' english',not re.search('[ğşıİçöüĞŞ]',x),re.findall(r'.{0,20}[ğşıİçöü].{0,20}',x)[:3])
                n=vis(g,'.rail'); m=vis(g,'.rlm'); T(t+h+' one list at most',n+m<=1,(n,m)); 
                if h in ('/s/g-gam','/c/c8','/prod/irs','/book/fxd-bas','/fast/mul','/strat'): T(t+h+' has a list',n+m==1); T(t+h+' side or top',(n==1)==(W>=1240))
                if n: T(t+h+' list beside the page',g.evaluate("(()=>{const a=document.querySelector('.rail').getBoundingClientRect(),b=document.querySelector('.main>.sw').getBoundingClientRect();return a.left>=b.right-34&&a.right<=innerWidth})()"))
            go(g,'/s/g-gam'); T(t+'path',[a for a in g.eval_on_selector_all('.crb a','e=>e.map(x=>x.getAttribute("href"))')]==['#/lab/learn','#/lab/c/c8']); T(t+'topic count',g.inner_text('.nbr span:not(.off)')=='12 / 31'); g.locator('.nbr a').last.click(); g.wait_for_timeout(150); T(t+'next topic',g.url.endswith('/s/gx-gam')); g.locator('.nbr a').first.click(); g.wait_for_timeout(150); T(t+'previous topic',g.url.endswith('/s/g-gam')); g.locator('.crb a').last.click(); g.wait_for_timeout(150); T(t+'path opens the chapter',g.url.endswith('/c/c8')); T(t+'chapter has a start on top',vis(g,'.ch-n .pbtn')==1)
            go(g,'/prod/irs',500); L=g.locator('.rail .rl-b button' if W>=1240 else '.rlm .rl-b button')
            if W<1240: g.click('.rlm>summary')
            n=L.count(); T(t+'contents',n>=6,n); w=L.nth(4).inner_text(); L.nth(4).click(); g.wait_for_timeout(900); y=g.evaluate("t=>{const e=[...document.querySelectorAll('.main h2')].find(x=>x.innerText.trim()===t);return e?e.getBoundingClientRect().top:null}",w); T(t+'jumps to '+w,y is not None and 0<=y<=200,y)
            go(g,''); T(t+'opened last',g.locator('.rc-l a').count()==3 and ls(g,'lab.rec')[0][0]=='prod:irs',ls(g,'lab.rec')); g.evaluate("window.__tmHandlers.palette()"); T(t+'search starts with them',g.locator('.pal .pg-h').first.inner_text() in ('Son açtıkların','Opened last')); g.keyboard.press('Escape')
            T(t+'no errors',not g.er,g.er[:3])
    g=page(1366,860)
    go(g,'/s/m-mul'); T('short end on the first steps',vis(g,'.mend .me-s')==0 and vis(g,'.mend .me-b')==1); T('check there',vis(g,'.qk')==1); g.locator('.qk-o button').first.click(); T('one right answer',g.locator('.qk-o .ok').count()==1); T('nothing recorded',not ls(g,'lab.st')); T('locked',g.locator('.qk-o button:not([disabled])').count()==0); g.click('.qk-f .txtb'); T('another one',g.locator('.qk-o button:not([disabled])').count()>=2); g.evaluate("(()=>{})()")
    for _ in range(12):
        g.locator('.qk-o button').first.click()
        if not g.locator('.qk-o .no').count(): break
        g.click('.qk-f .txtb')
    r=g.locator('.qk-o .no').count()==0; g.click('.qk-f .pbtn'); g.wait_for_timeout(80); T('right goes to the practice',g.get_attribute('.lb-les','data-k')==('3' if r else '2'))
    g.locator('.pt-st button').nth(3).click(); g.wait_for_timeout(200); T('summary on the last step',vis(g,'.mend .me-s')==1); T('steps kept',ls(g,'lab.stp')['m-mul']==4); go(g,''); go(g,'/s/m-mul'); T('ticks stay',g.locator('.pt-st .was').count()==3)
    go(g,'/learn'); T('map of twelve',g.locator('.mp-c').count()==12 and g.locator('.mp-c.cur').count()==1); T('three stages',g.locator('.mp-s').count()==3)
    g.evaluate("localStorage.setItem('tol.opt',JSON.stringify({'nav.path':0,'nav.toc':0,'nav.step':0,'home.rec':0,'home.week':0,'les.check':0}))"); g.reload(); g.wait_for_timeout(200); T('switched off: today',g.locator('.wk,.rcb').count()==0); go(g,'/s/m-mul'); T('switched off: lesson',g.locator('.crb,.rail,.rlm,.nbr,.qk').count()==0); T('no errors at the end',not g.er,g.er[:3])
print(ok,'passed,',bad,'failed'); sys.exit(1 if bad else 0)
