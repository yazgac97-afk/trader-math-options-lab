import os,sys
from playwright.sync_api import sync_playwright
U='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist','index.html')); ok=0; bad=[]
def T(c,n):
    global ok
    if c: ok+=1
    else: bad.append(n)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for W,H,th in ((1366,860,''),(390,844,'tt-dark'),(344,800,''),(840,900,'')):
        g=b.new_page(viewport={'width':W,'height':H}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto(U); g.evaluate("t=>{localStorage.setItem('anm.welcomed','true');localStorage.setItem('anm.lang','tr');if(t)localStorage.setItem('anm.theme',t)}",th); g.goto(U+'#/lab/notes'); g.reload(); g.wait_for_timeout(300)
        T(g.locator('.nt-g button').count()>=20,f'{W} topics'); g.locator('.nt-g button').last.click(); g.wait_for_timeout(60); t=lambda: int(g.locator('.lb-acts .sm3').inner_text().split()[0]); T(t()>1800,f'{W} all {t()}'); g.locator('.an-po input').check(); g.wait_for_timeout(80); n=t(); T(n==654,f'{W} drawn {n}')
        while g.get_by_role('button',name='Daha fazla göster').count(): g.get_by_role('button',name='Daha fazla göster').click(); g.wait_for_timeout(15)
        r=g.evaluate("""async()=>{const d=[...document.querySelectorAll('.an-nl details')];const o=[];for(const x of d)x.open=true;await new Promise(r=>setTimeout(r,900));for(const x of d){const s=[...x.querySelectorAll('.an-npf>svg')];if(!s.length)o.push('none '+x.innerText.slice(0,40));for(const v of s){const r=v.getBoundingClientRect();if(r.width<90||r.height<25||r.right>innerWidth+1)o.push(Math.round(r.width)+'x'+Math.round(r.height)+' '+x.innerText.slice(0,40))}}return [d.length,o,document.documentElement.scrollWidth-innerWidth]}"""); T(r[0]==654,f'{W} rows {r[0]}'); T(not r[1],f'{W} sizes {len(r[1])} {r[1][:5]}'); T(r[2]<=0,f'{W} wide {r[2]}')
        g.reload(); g.wait_for_timeout(200); T(g.locator('.an-po input').is_checked(),f'{W} filter kept'); g.locator('.an-nl input, input[type=search]').first.fill('bacak bacak'); g.wait_for_timeout(100); g.locator('.an-nl summary').first.click(); g.wait_for_timeout(200)
        if 'shots' in sys.argv: g.locator('input[type=search]').fill('bilek kilitleme'); g.wait_for_timeout(80); [g.locator('.an-nl summary').nth(i).click() for i in range(2)]; g.wait_for_timeout(200); g.screenshot(path=f'/tmp/nt{W}.png',full_page=W<900)
        g.evaluate("()=>localStorage.setItem('anm.lab.memo',JSON.stringify({deck:'note',reg:'',top:'bacak'}))"); g.goto(U+'#/lab/memo'); g.reload(); g.wait_for_timeout(200); g.get_by_role('button',name='Başla:').click(); k=0
        for _ in range(15): g.keyboard.press(' '); g.wait_for_timeout(30); k+=g.locator('.an-bk .an-npf svg').count()>0; T(g.evaluate('()=>document.documentElement.scrollWidth-innerWidth')<=0,f'{W} memo wide'); g.keyboard.press('2'); g.wait_for_timeout(20)
        T(k>=8,f'{W} memo pics {k}')
        g.evaluate("()=>localStorage.setItem('anm.opt',JSON.stringify({'note.pic':0}))"); g.goto(U+'#/lab/notes'); g.reload(); g.wait_for_timeout(200); g.locator('.nt-g button').last.click(); g.wait_for_timeout(60); g.locator('.an-nl summary').first.click(); T(g.locator('.an-po,.an-pm,.an-np').count()==0,f'{W} off'); T(t()>1800,f'{W} off shows all'); T(not er,f'{W} errors {er[:2]}'); g.close()
    b.close()
print(ok,'ok',len(bad),'bad'); print('\n'.join(bad[:30])); sys.exit(1 if bad else 0)
