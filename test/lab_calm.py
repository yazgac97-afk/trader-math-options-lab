"""1.20: seven menu entries, phone bar, only the question while answering, one red button, read or finished, shared memory, daily round, goal, level test, tabs."""
import ui20, json, re, sys
from playwright.sync_api import sync_playwright as P
U='file:///home/claude/trader-math-options-lab/dist/index.html'; ok=0; bad=0
def T(n,c,i=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1; print('FAIL',n,str(i)[:260])
VIS="s=>[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length&&e.checkVisibility()).length"
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def page(W,H,l='tr',pre=None):
        g=b.new_context(viewport={'width':W,'height':H},has_touch=W<900,is_mobile=W<900).new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e))); g.on('console',lambda m:g.er.append(m.text) if m.type=='error' else None); g.goto(U); g.evaluate("([l,p])=>{localStorage.setItem('tol.lang',l);localStorage.setItem('tol.welcomed','true');for(const k in p||{})localStorage.setItem('tol.'+k,JSON.stringify(p[k]))}",[l,pre]); g.reload(); g.wait_for_timeout(150); return g
    go=lambda g,h:(g.evaluate("h=>{location.hash=h}",'#/lab'+h),g.wait_for_timeout(160)); ls=lambda g,k:json.loads(g.evaluate("k=>localStorage.getItem('tol.'+k)||'null'",k)); vis=lambda g,s:g.evaluate(VIS,s)
    OLD='c/c1 s/g-gam prop prop/sq prop/sent prop/formulas prop/holdem prop/play prop/sim freq freq/div prod prod/irs prod/g/fx options greeks be strat strat/lic memo memo/learn memo/table nums basics basics/table fast fast/mul fast/rain book book/opt book/fxd-bas cards cards/ev cards/stats cards/make cards/mkt tools calc position hedge table progress arith fxd notes terms rules library flash done mistakes settings dirty plan interview ref work'.split()
    for W,H in ((1366,860),(390,844),(690,820)):
        g=page(W,H); t=f'{W} '
        T(t+'eight groups',g.locator('.side-b a.si').count()==8); T(t+'phone bar',vis(g,'.bnav')==(1 if W<=900 else 0)); T(t+'no floating button on the phone',vis(g,'.ai-bub,.kc-bub')==(0 if W<=900 else 2)); T(t+'language only in settings on the phone',W>900 or vis(g,'.lgp')==0)
        for h in OLD:
            go(g,'/'+h); x=g.inner_text('.main'); T(t+h+' still opens','Bu sayfa yok' not in x and len(x)>60,x[:80]); T(t+h+' fits',g.evaluate("document.documentElement.scrollWidth<=innerWidth")); r=g.evaluate("[...document.querySelectorAll('.main .pbtn.pri2:not(.npr):not(.me-d),.main .st-go:not(.npr)')].filter(e=>e.getClientRects().length&&e.checkVisibility()&&!e.disabled).length"); T(t+h+' one red button',r<=1,r); T(t+h+' one way back',vis(g,'.ph .crumb')==0)
        go(g,'/nope'); T(t+'unknown page says so','Bu sayfa yok' in g.inner_text('.main')); T(t+'no errors',not g.er,g.er[:3])
    # question: nothing else on the page
    g=page(390,844); 
    for h,s in (('/prop/sent','.pp-go'),('/book/fxd-bas','text=Bununla 5 soru'),('/arith/run',None),('/be?t=ask','.sq .pri2')):
        go(g,h); s and g.locator(s).first.click(); g.wait_for_timeout(120); n=vis(g,'.main button,.main a'); T(h+' few controls',n<=9,n); T(h+' bar hidden',vis(g,'.bnav')==0); T(h+' same helpers',[x.strip() for x in g.inner_text('.qz-c .lb-help').split('\n') if x.strip()]==['İpucu','Yolu göster','Geç'],g.inner_text('.qz-c .lb-help')); g.locator('.q-x').first.click(); g.wait_for_timeout(100); T(h+' leaves',not g.evaluate("document.body.classList.contains('inq')"))
    go(g,'/prop/play'); g.click('.pp-go'); g.wait_for_selector('.pp-act',timeout=20000); g.wait_for_timeout(100); T('poker buttons on the first screen',g.evaluate("(()=>{const r=document.querySelector('.pp-act').getBoundingClientRect();return r.bottom<=innerHeight&&r.top>0})()"))
    # read, then finished
    g=page(1366,860); go(g,'/s/m-pct'); T('no finish button on top',g.locator('.mb-d').count()==0); T('without a question: read','Okudum' in g.inner_text('.me-d')); g.click('.me-d'); g.wait_for_timeout(200); T('kept as read','s:m-pct' in ls(g,'lab.rd') and not ls(g,'lab.done')); T('goes on','m-pct' not in g.url)
    go(g,'/s/m-pct?step=3'); g.click('text=Alıştırmaya başla'); g.wait_for_selector('.lb-q'); 
    if g.locator('.lb-gs').count(): 
        for _ in range(9):
            if not g.locator('.lb-gs').count(): break
            for _ in range(2): g.fill('.lb-in','98765'); g.keyboard.press('Enter')
            g.click('.lb-err .txtb')
    g.wait_for_timeout(300); go(g,'/s/m-pct'); T('after a question: finished','Bitti' in g.inner_text('.me-d')); g.click('.me-d'); g.wait_for_timeout(150); T('written as finished','s:m-pct' in ls(g,'lab.done') and 's:m-pct' not in ls(g,'lab.rd'))
    # one memory for both places; older records are joined, nothing lost
    now=g.evaluate('Date.now()'); D=86400000; g=page(1366,860,'tr',{'lab.mem':{'f3/4>':{'b':3,'n':5,'c':5,'t':now-D,'ms':900,'due':now+9*D},'s17<':{'b':1,'n':1,'c':0,'t':now-9*D,'ms':900,'due':now-D}},'lab.pp':{'sq12':[4,now-2*D,6,6,1500],'rt17':[4,now-D,6,6,1500],'sq73':[5,now,9,9,900]}})
    m,q=ls(g,'lab.mem'),ls(g,'lab.pp'); T('fraction known in PROP',q['frf3/4'][0]==3,q); T('square known in Ezber',m['s12>']['b']==4,m); T('fresher one wins',m['s17<']['b']==4 and m['s17<']['n']==6); T('others stay',q['sq73'][0]==5 and m['f3/4>']['b']==3)
    # goal, daily round, level test
    g=page(1366,860); g.click('.td-gl button:has-text("Opsiyon")'); g.wait_for_timeout(100); T('goal kept',ls(g,'lab.goal')=='opt'); go(g,'/learn'); T('order follows the goal','Bölüm 6' in g.inner_text('.pt-now'),g.inner_text('.pt-now')); 
    for gl in ('prop','opt','fast',''):
        g.evaluate("g=>localStorage.setItem('tol.lab.goal',JSON.stringify(g))",gl); go(g,'/learn'); go(g,''); g.click('#day-start'); g.wait_for_selector('.lb-q'); lab=set(); n=0
        for i in range(60):
            if g.locator('.qr').count(): break
            x=g.inner_text('.qz-c'); T('round text',not re.search(r'NaN|undefined|\[object|\[\[|\bnull\b',x),x[:200]); T('round math',g.locator('.katex-error').count()==0); lab.add(g.inner_text('.lb-tag').split('\n')[0]); n+=1; r=g.evaluate("JSON.parse(localStorage['tol.lab.run']).items.at(-1).rec"); 
            if g.locator('.lb-gs').count(): g.keyboard.press('Escape')
            elif i%3==2: g.locator('.q-k').click()
            else: g.locator('.q-s').click(); g.wait_for_timeout(260); x=g.inner_text('.qz-c'); T('answer text',not re.search(r'NaN|undefined|\[object|\[\[|\bnull\b',x),x[:300]); g.keyboard.press('Enter')
            g.wait_for_timeout(30)
        T(gl+' round ends',g.locator('.qr').count()==1 and n>=18,n); want={'prop':"Texas Hold'em",'opt':'Başabaş','fast':'Hızlı matematik','':'Cümle ve formül'}[gl]; T(gl+' has '+want,want in lab,lab)
    T('games keep their records',len(ls(g,'lab.crh') or {})>=3); T('no errors',not g.er,g.er[:3])
    go(g,''); g.click('.td-p'); g.wait_for_selector('.lb-q'); T('level test has no hints',g.locator('.q-h').count()==0 and g.locator('.q-s').count()==0); S0=set()
    for i in range(40):
        if g.locator('.qr').count(): break
        it=g.evaluate("(()=>{const r=JSON.parse(localStorage['tol.lab.run']);return r.place.at})()"); S0.add(it); g.locator('.q-k').click(); g.wait_for_timeout(40)
    T('a miss goes to the next chapter',g.locator('.qr').count()==1 and len(S0)>=9,S0); T('nothing skipped after misses',ls(g,'lab.plc')['done']==[])
    # tabs, rules, formulas, settings, search
    go(g,'/be'); T('one tab at a time',vis(g,'.tab-p')==1 and vis(g,'.cg-big>div')==3,vis(g,'.cg-big>div')); go(g,'/rules'); T('rules folded',vis(g,'.lb-rl>div')==0 and g.locator('.rl-s').count()==11); g.locator('.rl-s>summary').first.click(); T('one part open',vis(g,'.lb-rl>div')==27,vis(g,'.lb-rl>div'))
    go(g,'/formulas'); g.fill('.af input','vega'); g.wait_for_timeout(100); x=g.inner_text('.af-c'); T('one search over all lists',int(re.search(r'Greekler (\d+)',x)[1])>=1 and int(re.search(r'Dersler (\d+)',x)[1])>=1 and int(re.search(r'Kafadan (\d+)',x)[1])>=1,x)
    go(g,'/settings'); T('short settings',vis(g,'.main .fld')<=12,vis(g,'.main .fld')); g.evaluate("window.__tmHandlers.palette()"); g.keyboard.type('vega'); T('search in groups',g.locator('.pal .pg-h').count()>=3); g.keyboard.press('Escape'); T('no errors at the end',not g.er,g.er[:3])
    # a backup carries the new records
    e=page(690,820,'en'); 
    for h in ('','/learn','/me','/formulas','/g/num','/g/play','/settings','/work','/rules','/be','/strat/lic'): go(e,h); x=e.inner_text('.main'); T('English '+h,not re.search('[ğşıİçöüĞŞ]',x.replace('Türkçe','')),re.findall(r'.{0,20}[ğşıİçöü].{0,20}',x.replace('Türkçe',''))[:3])
print(ok,'passed,',bad,'failed'); sys.exit(1 if bad else 0)
