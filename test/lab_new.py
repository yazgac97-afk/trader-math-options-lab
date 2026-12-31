import ui20
import json,re
from playwright.sync_api import sync_playwright as P
U='file:///home/claude/trader-math-options-lab/dist/index.html'
ok=0
def T(n,c,i=''):
    global ok
    if c: ok+=1
    else: print('FAIL',n,str(i)[:300])
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(w,h,lang,touch=False):
        g=b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch).new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e))); g.goto(U); g.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.welcomed','true')"); g.reload(); return g
    KS=['delta','gamma','vega','theta','rho','phi','dual','lambda','vanna','vomma','charm','veta','speed','zomma','color','ultima']
    for w,hh,lang,t in ((1366,900,'tr',0),(1366,900,'en',0),(884,1000,'tr',1),(390,844,'tr',1)):
        g=page(w,hh,lang,bool(t))
        for path in ['greeks/'+k for k in KS]+['dirty','rules','s/gx-van','s/o-day','a/copt','a/gx','progress','plan','']:
            g.goto(U+'#/lab/'+path); g.wait_for_timeout(120); x=g.inner_text('.main'); T(f'{w}{lang} {path} words',not re.search(r'NaN|undefined|null|Infinity|\[object',x),re.findall(r'.{30}(?:NaN|undefined|null|Infinity).{20}',x)[:2]); ov=g.evaluate("document.documentElement.scrollWidth-innerWidth"); T(f'{w} {path} no overflow',ov<=1,ov); T('no katex error',g.locator('.katex-error').count()==0)
        T('errors',not g.er,g.er)
    g=page(1366,1000,'tr')
    # smart session: 60 questions with a simulated learner, mixed answers
    g.evaluate("document.querySelector('.st-lv')"); g.goto(U+'#/lab/plan'); g.wait_for_timeout(100); g.click('text=60 dk'); g.click('.lb-plan .st-go'); g.wait_for_timeout(150)
    forms={}; why={}; n=0
    for i in range(90):
        if not g.locator('.lb-q').count(): break
        run=g.evaluate("JSON.parse(localStorage.getItem('tol.lab.run')||'null')")
        x=g.inner_text('.lb-q'); T('clean text',not re.search(r'NaN|undefined|\bnull\b|\[object',x),x[:200])
        for tag in ('Hızlı seçim','Eksik satırı doldur','Yanlış satırı bul','Hata nerede?','Hangisi büyük?','Yeni konu'):
            if tag in x: forms[tag]=forms.get(tag,0)+1
        if g.locator('.lb-gs').count():
            for _ in range(12):
                if not g.locator('.lb-gs').count(): break
                g.fill('.lb-in','987654'); g.keyboard.press('Enter'); 
                if g.locator('.lb-err .txtb').count(): g.click('.lb-err .txtb')
        elif g.locator('.lb-opt').count(): g.locator('.lb-opt button').first.click()
        else: g.fill('.lb-in','0.5' if 'Olasılık' in x or 'olasılı' in x else '7'); g.keyboard.press('Enter')
        g.wait_for_timeout(20)
        if not g.locator('.lb-fb').count(): T('feedback shown',False,x[:300]); g.keyboard.press('Escape'); continue
        f=g.inner_text('.lb-fb'); m=re.search(r'Bu soru neden geldi: (.*)',f); why[m.group(1) if m else 'none']=why.get(m.group(1) if m else 'none',0)+1; T('fb clean',not re.search(r'NaN|undefined|\bnull\b|\[object',f),f[:300]); n+=1
        g.wait_for_timeout(260); g.keyboard.press('Enter'); g.wait_for_timeout(20)
    print(n,forms); print(why); T('errors',not g.er,g.er)
    print('ok',ok)
