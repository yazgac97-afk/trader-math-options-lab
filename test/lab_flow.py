"""Path flow: every lesson in every step, chapter pages, practice → next topic, chapter test, glossary, solution layers."""
import ui20
import re, json, sys
from playwright.sync_api import sync_playwright as P
U='file:///home/claude/trader-math-options-lab/dist/index.html'; ok=0; bad=0
def T(n,c,i=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1; print('FAIL',n,str(i)[:260])
BAD=re.compile(r'NaN|undefined|\bnull\b|Infinity|\[object')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def page(w,h,lang,touch=False):
        g=b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch).new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e))); g.on('console',lambda m:g.er.append(m.text) if m.type=='error' else None); g.goto(U); g.evaluate(f"localStorage.setItem('tol.lang','{lang}');localStorage.setItem('tol.welcomed','true')"); g.reload(); return g
    ids=[]
    for w,h,lang,t in ((390,844,'tr',True),(1280,900,'en',False)):
        g=page(w,h,lang,t)
        if not ids:
            for c in range(1,11): g.goto(U+f'#/lab/c/c{c}'); g.wait_for_timeout(60); ids+=g.evaluate("[...document.querySelectorAll('.pt-t a')].map(a=>a.getAttribute('href').split('/').pop())")
            T('220 topics on the chapter pages',len(set(ids))==220,len(ids))
        for id in ids:
            for k in (1,2,3,4):
                g.evaluate(f"location.hash='#/lab/s/{id}?step={k}'"); g.wait_for_timeout(12 if k>1 else 25); x=g.inner_text('.main')
                T(f'{id} {k} {lang} text',not BAD.search(x),BAD.search(x) and x[max(0,BAD.search(x).start()-60):][:140])
                ov=g.evaluate("document.documentElement.scrollWidth-innerWidth"); T(f'{id} {k} {lang} width',ov<=1,ov); T(f'{id} math',g.locator('.katex-error').count()==0)
                if k==1 and g.locator('.fg .rng').count():
                    g.evaluate("document.querySelectorAll('.fg .rng').forEach(r=>{for(const v of [r.min,r.max]){r.value=v;r.dispatchEvent(new Event('input'))}})"); y=g.inner_text('.fg'); T(f'{id} figure at the limits',not BAD.search(y),y[:200])
        for path in ('','/work','/tools','/rules','/library','/terms','/progress','/plan','/interview','/mistakes','/settings','/dirty'):
            g.goto(U+'#/lab'+path); g.wait_for_timeout(80); x=g.inner_text('.main'); T(path+' text',not BAD.search(x),x[:200]); T(path+' width',g.evaluate("document.documentElement.scrollWidth-innerWidth")<=1)
        T('no errors '+lang,not g.er,g.er[:3])
    # the flow with a perfect learner: answers are read from the solution shown afterwards on the same seed
    g=page(1280,900,'tr'); T('menu has eight entries',g.locator('.side-b a.si').count()==8)
    g.goto(U+'#/lab/learn'); g.wait_for_timeout(100); g.click('#lab-start'); g.wait_for_timeout(100); T('first lesson opens','m-add' in g.evaluate('location.hash')); g.click('text=Örneği gör'); g.click('text=Tümünü göster'); g.click('text=Sen dene'); g.click('text=Alıştırmaya başla'); g.wait_for_selector('.lb-q')
    T('first question is guided',g.locator('.lb-gs').count()==1)
    def solve(wrong=False):
        if g.locator('.lb-gs').count():
            for _ in range(9):
                if not g.locator('.lb-gs').count(): break
                m=g.inner_text('.lb-gs b'); g.fill('.lb-in','98765'); g.keyboard.press('Enter'); g.fill('.lb-in','98765'); g.keyboard.press('Enter'); g.click('.lb-err .txtb')
        elif g.locator('.lb-opt').count(): g.locator('.lb-opt button').first.click()
        else:
            e=re.search(r'([\d,]+) ([+−]) ([\d,]+)',g.inner_text('.lb-qt')); v='1'
            if e and not wrong: a,c=(int(e.group(i).replace(',','')) for i in (1,3)); v=str(a+c if e.group(2)=='+' else a-c)
            g.fill('.lb-in',v); g.keyboard.press('Enter')
        g.wait_for_timeout(270)
        if g.locator('.lb-fb').count(): return True
    for i in range(6):
        solve(); 
        if i==0: T('solution has closed layers',g.locator('.lb-deep details').count()>=2 and g.locator('.lb-deep details[open]').count()==0); T('few buttons',g.locator('.lb-acts > .pill').count()<=3)
        g.keyboard.press('Enter'); g.wait_for_timeout(40)
    T('report leads on',g.locator('.res-actions a.pbtn').count()==1,g.inner_text('.lb-run')[:200]); T('state stored',g.evaluate("JSON.parse(localStorage.getItem('tol.lab.st'))['m-add'].n")==6)
    # chapter test
    g.goto(U+'#/lab/c/c1'); g.click('text=Sınava gir'); g.wait_for_selector('.lb-q')
    for i in range(12):
        T('no verdict in the test',g.locator('.lb-fb').count()==0 and g.locator('text=İpucu').count()==0)
        if g.locator('.lb-opt').count(): g.keyboard.press('1')
        else: g.keyboard.type('1'); g.keyboard.press('Enter')
        g.wait_for_timeout(290)
    T('test report','/12' in g.inner_text('.rs-c')); e=g.evaluate("JSON.parse(localStorage.getItem('tol.lab.path'))"); T('test stored',e and 'c1' in e['ex'],e)
    g.evaluate("localStorage.setItem('tol.lab.path',JSON.stringify({ex:{c1:{best:.8,last:.8,t:1}}}))"); g.goto(U+'#/lab/learn'); g.reload(); g.wait_for_timeout(100); T('passing skips the chapter','Bölüm 2' in g.inner_text('.pt-now'),g.inner_text('.pt-now')); T('review offered',g.locator('.pt-rv').count()==1); g.click('.pt-rv .pbtn'); g.wait_for_selector('.lb-q'); T('review runs',True)
    # glossary
    g.goto(U+'#/lab/s/s-04'); g.wait_for_timeout(100); g.locator('.tm').first.click(); T('term opens',g.locator('.tm-pop').count()==1 and len(g.inner_text('.tm-pop'))>20); g.keyboard.press('Escape'); T('term closes',g.locator('.tm-pop').count()==0)
    # an old backup with groups keeps the choice
    g.evaluate("localStorage.setItem('tol.lab.set',JSON.stringify({focus:['price','greeks','gx']}))"); g.goto(U+'#/lab/plan'); g.reload(); g.wait_for_timeout(80); on=g.evaluate("[...document.querySelectorAll('.lb-plan .mch')][0].querySelectorAll('.on').length"); T('old choice translated',on==2,on); T('no errors',not g.er,g.er[:3])
print(ok,'passed,',bad,'failed'); sys.exit(1 if bad else 0)
