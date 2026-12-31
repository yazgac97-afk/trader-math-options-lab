import ui20
import sys,os
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ok=0; bad=[]; wide=[]
def T(n,c,x=''):
    global ok
    if c: ok+=1
    else: bad.append(n); print('FAIL',n,x)
PG={'lab':['','/prod/irs','/s/g-gam','/book','/freq','/fast','/cards','/tools','/settings','/sum/prod-irs','/done','/work','/basics'],'animus':['','/r/arms','/l/b1','/settings','/done','/tricks']}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for app,f,pre in (('lab','dist','tol.'),('animus','animus/dist','anm.')):
        for W,H in ((1366,820),(390,844),(840,900)):
            tg=f'{app} {W} '; c=b.new_context(viewport={'width':W,'height':H},has_touch=W<900,is_mobile=W<900); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
            U=f'file://{R}/{f}/index.html'; g.goto(U); g.evaluate("p=>{localStorage.setItem(p+'welcomed','true');localStorage.setItem(p+'lang','\"tr\"')}",pre); g.goto(U+'#/lab/settings'); g.reload(); g.wait_for_timeout(300)
            lv=lambda: g.evaluate("p=>JSON.parse(localStorage.getItem(p+'zoom')||'100')",pre); fs=lambda: g.evaluate("()=>document.querySelector('.main h1').getBoundingClientRect().height")
            s=g.locator('.main .zmp'); T(tg+'settings has it',s.count()==1); h0=fs(); s.locator('.zm-i').click(); g.wait_for_timeout(60); T(tg+'plus',lv()==110 and fs()>h0*1.05,(lv(),h0,fs())); T(tg+'label',s.locator('.zm-v').inner_text()=='110%')
            s.locator('.zm-v').click(); T(tg+'reset',lv()==100); s.locator('.zm-o').click(); T(tg+'minus',lv()==90)
            g.keyboard.press('Control+0'); T(tg+'ctrl 0',lv()==100); g.keyboard.press('Control++'); T(tg+'ctrl +',lv()==110); g.keyboard.press('Control+-'); g.keyboard.press('Control+-'); T(tg+'ctrl -',lv()==90)
            if W>900:
                g.keyboard.down('Control'); g.mouse.move(700,400); g.mouse.wheel(0,-100); g.wait_for_timeout(80); g.keyboard.up('Control'); T(tg+'wheel',lv()==100,lv()); T(tg+'menu has it',g.locator('.side .zmp').is_visible())
            else:
                g.evaluate("""()=>{const el=document.querySelector('.main h1');const t=(i,x,y)=>new Touch({identifier:i,target:el,clientX:x,clientY:y});const s=(n,a)=>el.dispatchEvent(new TouchEvent(n,{touches:a,targetTouches:a,changedTouches:a,bubbles:true,cancelable:true}));s('touchstart',[t(1,150,300),t(2,250,300)]);s('touchmove',[t(1,130,300),t(2,290,300)]);s('touchend',[])}"""); T(tg+'pinch',lv()==144,lv())
            g.keyboard.press('Control+0'); 
            for z in (60,125,150,200):
                g.evaluate("([p,z])=>localStorage.setItem(p+'zoom',z)",[pre,str(z)]); g.reload(); g.wait_for_timeout(150)
                for x in PG[app]:
                    g.goto(U+'#/lab'+x); g.wait_for_timeout(200); o=g.evaluate("W=>[Math.max(document.documentElement.scrollWidth,innerWidth)-W,(m=>m.scrollWidth-m.clientWidth)(document.querySelector('.main')),[...document.querySelectorAll('.main *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>W+2&&r.width>0&&!e.closest('svg,.katex')}).map(e=>e.className||e.tagName).slice(0,4).join('|')]",W); T(f'{tg}{z}% {x} window keeps its width',o[0]<=1,o); wide.append((app,W,z,x,o[1],o[2])) if o[1]>2 else None
                    if len(sys.argv)>1 and z in (150,200) and x in PG[app][:3]: g.screenshot(path=f"/tmp/z_{app}{W}_{z}{x.replace('/','_')}.png")
            g.evaluate("([p])=>localStorage.setItem(p+'opt',JSON.stringify({'nav.zoom':0}))",[pre]); g.reload(); T(tg+'can be hidden',g.locator('.side .zmp').count()==0); T(tg+'no errors',not er,er[:2]); c.close()
    b.close()
[print('inner scroll',*w) for w in wide]
print(f'{ok} passed, {len(bad)} failed')
