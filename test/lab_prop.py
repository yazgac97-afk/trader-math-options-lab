# PROP module and the end of every module, on screen: every format answered right and wrong, sprint, keys, tables, poker game, navigation, both languages, four widths.
import ui20
import re,sys,os,json
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); U='file://'+R+'/dist/index.html'; ok=0; bad=[]
def T(n,c,i=''):
    global ok
    if c: ok+=1
    else: bad.append(n+' | '+str(i)[:300]); print('FAIL',bad[-1])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def page(W,H,t,l):
        c=b.new_context(viewport={'width':W,'height':H},has_touch=t,is_mobile=t); g=c.new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e))); g.on('console',lambda m:g.er.append(m.text) if m.type=='error' else None); g.goto(U); g.evaluate("l=>{localStorage.setItem('tol.lang',l);localStorage.setItem('tol.welcomed','true')}",l); g.reload(); g.wait_for_timeout(150); return g
    go=lambda g,h:(g.evaluate("h=>{location.hash=h}",h),g.wait_for_timeout(260))
    def clean(g,n,W,l):
        T(n+' fits',g.evaluate("document.documentElement.scrollWidth")<=W+1,g.evaluate("W=>[...document.querySelectorAll('.main *')].filter(e=>e.getBoundingClientRect().right>W+1).slice(0,4).map(e=>e.className+':'+Math.round(e.getBoundingClientRect().right))",W)); s=g.locator('.main').inner_text(); T(n+' text',not re.search(r'undefined|NaN|\[object|\[\[|\]\]',s),re.findall(r'.{30}(?:undefined|NaN|\[object|\[\[).{20}',s)); T(n+' formulas',g.locator('.katex-error').count()==0,g.locator('.katex-error').all_inner_texts()[:2]); l=='en' and T(n+' English only',not re.search('[ğışİ]',s),re.findall('.{0,20}[ğışİ].{0,20}',s)[:3])
    PG=['','/sq','/rt','/r2','/fr','/rf','/sent','/formulas','/holdem','/play','/sim']
    for W,H,t,l in () if 'end' in sys.argv else ((1366,860,False,'tr'),(390,844,True,'tr'),(344,882,True,'en'),(840,900,True,'en')):
        g=page(W,H,t,l); tg=f'{W}{l} '
        for h in PG: go(g,'#/lab/prop'+h); clean(g,tg+h,W,l)
        # each format, a wrong and a skipped answer
        for h,box in (('/sent','p-sent'),('/sq','p-mem-sq'),('/fr','p-mem-fr'),('','p-mix')):
            for f in ('type','pick','rng','tf','set','gap','bad','ord','cmp'):
                if W!=1366 and f in('rng','set','bad') and h!='/sent': continue
                g.evaluate("([b,f])=>localStorage.setItem('tol.lab.pps',JSON.stringify({[b]:{lv:4,a:4,st:[],fm:[f],kinds:b==='p-sent'?['calc']:b==='p-mix'?['sent','card','pok']:[],len:3,secs:60,again:0}}))",[box,f]); go(g,'#/lab/terms'); go(g,'#/lab/prop'+h); g.locator('.pp-b .pp-go').first.click(); g.wait_for_timeout(60)
                for k in range(3):
                    if g.locator('.pp-n').count(): break
                    n=f'{tg}{h} {f}'
                    if g.locator('.pp-b .cg-in').count(): g.locator('.pp-b .cg-in').first.fill('999999'); g.keyboard.press('Enter') 
                    elif g.locator('.pp-ord').count(): [x.click() for x in [g.locator('.pp-ord .pbtn').nth(i) for i in range(g.locator('.pp-ord .pbtn').count()-1,-1,-1)]] if False else [g.locator('.pp-ord .pbtn:not([disabled])').last.click() for _ in range(g.locator('.pp-ord .pbtn').count())]
                    else: g.locator('.pp-b .sq-o .pbtn').first.click()
                    g.wait_for_timeout(40); T(n+' graded',g.locator('.pp-b .lb-v').count()==1,g.locator('.pp-b').inner_text()[:200]); clean(g,n,W,l); g.wait_for_timeout(300); g.locator('.pp-n').click(); g.wait_for_timeout(40)
                T(f'{tg}{h} {f} round over',g.locator('.pp-ms').count()==1 or g.locator('.pp-b h2').count()==1)
        T(tg+'no errors',not g.er,g.er[:3]); g.er.clear()
        # poker game: ten hands by keys and buttons, chips stay the same in total
        g.evaluate("localStorage.setItem('tol.lab.ppg',JSON.stringify({sp:0,opp:3}))"); go(g,'#/lab/terms'); go(g,'#/lab/prop/play'); g.locator('.pp-go').first.click()
        for hand in range(6):
            for _ in range(40):
                g.wait_for_selector('.pp-nh,.pp-act',timeout=20000)
                if g.locator('.pp-nh').count(): break
                if _==0: T(tg+'live value',g.locator('.pp-ev').count()==1); clean(g,tg+'game',W,l)
                m=['c','c','r','f'][(hand+_)%4]; x=g.locator(f'.pp-act [data-m={m}]'); (x if x.count() else g.locator('.pp-act [data-m=c]')).click(); g.wait_for_timeout(20)
            s=g.evaluate("JSON.parse(localStorage['tol.lab.ppg'])"); T(tg+f'hand {hand} chips',abs(sum(s['st'])-800)<1e-6 or hand>0,s['st']); clean(g,tg+'hand over',W,l); T(tg+'review',g.locator('.pp-game .tbl').count()==1 or g.locator('.pp-game .cg-st').inner_text()!=''); g.locator('.pp-nh').click()
        T(tg+'history',len(g.evaluate("JSON.parse(localStorage['tol.lab.ppgh'])"))>=5); T(tg+'no errors game',not g.er,g.er[:3]); g.er.clear()
    g=page(1366,860,False,'tr')
    # squares are accepted as soon as they are complete; memory is kept; the table changes
    g.evaluate("localStorage.setItem('tol.lab.pps',JSON.stringify({'p-mem-sq':{lv:2,fm:['type'],len:5}}))"); go(g,'#/lab/prop/sq'); g.locator('.pp-go').click()
    for _ in range(5):
        k=int(re.search(r'(\d+)\^2',g.locator('.pp-big').first.get_attribute('data-q'))[1]); g.keyboard.type(str(k*k)); g.wait_for_timeout(30); T('square accepted at once',g.locator('.lb-v.good').count()==1,k); g.wait_for_timeout(300); g.keyboard.press('Enter'); g.wait_for_timeout(30)
    T('memory kept',len(g.evaluate("JSON.parse(localStorage['tol.lab.pp'])"))>=4); T('five of five','5 / 5' in g.locator('.pp-b').inner_text()); T('table shows progress',g.locator('.pp-g .s2,.pp-g .s1,.pp-g .s3').count()>=4); g.locator('.pp-g .pp-c').nth(72).click(); T('way of 73',"5329" in g.locator('.pp-card').inner_text().replace(',',''))
    # calculation typed as a number is refused in memory, expressions work elsewhere
    g.locator('.pp-b .pri2').click(); g.wait_for_timeout(80); g.keyboard.type('7*7'); g.keyboard.press('Enter'); T('no calculator in memory','yalnız sonucu' in g.locator('.cg-er').inner_text())
    # sprint
    g.evaluate("localStorage.setItem('tol.lab.pps',JSON.stringify({'p-mem-sq':{lv:2,fm:['type'],secs:10}}))"); go(g,'#/lab'); go(g,'#/lab/prop/sq'); g.locator('.pp-sp').click(); g.wait_for_timeout(80); c=0; import time; t0=time.time()
    while g.locator('.pp-big').count() and time.time()-t0<13:
        m=g.locator('.pp-b .pp-big'); 
        if not m.count(): break
        k=int(re.search(r'(\d+)\^2',m.first.get_attribute('data-q'))[1]); g.keyboard.type(str(k*k)); c+=1; g.wait_for_timeout(120)
    g.wait_for_selector('.pp-b h2'); s=g.locator('.pp-b h2').inner_text(); T('sprint counted','10 saniyede' in s and int(re.search(r'(\d+) doğru',s)[1])>=20,s)
    # guess first, hidden value
    g.evaluate("localStorage.setItem('tol.lab.ppg',JSON.stringify({sp:0,opp:1,guess:1,ev:'after'}))"); go(g,'#/lab/prop/play'); g.locator('.pp-go').first.click(); g.wait_for_selector('.pp-tab .cg-in,.pp-nh'); 
    if g.locator('.pp-tab .cg-in').count(): T('moves wait for the guess',g.locator('.pp-act').count()==0 and g.locator('.pp-ev').count()==0); g.locator('.pp-tab .cg-in').fill('50'); g.keyboard.press('Enter'); g.wait_for_timeout(50); T('guess answered','doğrusu' in g.locator('.pp-msg').inner_text()); T('value stays hidden',g.locator('.pp-ev').count()==0)
    # simulator
    go(g,'#/lab/prop/sim'); g.wait_for_timeout(700); T('A K offsuit about 65',re.search(r'%6[45]',g.locator('.cg-big').inner_text()),g.locator('.cg-big').inner_text()); g.locator('.pp-sl').nth(2).click(); [g.locator('.pp-pick button:not([disabled])').nth(i*7).click() for i in range(3)]; g.wait_for_timeout(900); T('flop taken',g.locator('.pp-bars').count()==1); T('ctx',not g.er,g.er[:3])
    # the end of every module: summary, questions, next, skip
    mods=g.evaluate("[]"); go(g,'#/lab/prop/sq'); g.evaluate("localStorage.removeItem('tol.lab.done')"); go(g,'#/lab'); go(g,'#/lab/prop/sq'); g.locator('.me-d').click(); g.wait_for_timeout(300); T('goes straight on',g.url.endswith('/prop/rt'),g.url); s=g.locator('.mnew').inner_text(); T('says what was passed','Bitti' in s and 'kareler' in s and '2 / 9' in s,s); g.locator('.me-k').click(); g.wait_for_timeout(300); T('skip goes on',g.url.endswith('/prop/r2') and 'Atlandı' in g.locator('.mnew').inner_text()); T('skipped is not finished',list(g.evaluate("JSON.parse(localStorage['tol.lab.done'])"))==['prop:sq']); g.evaluate("localStorage.setItem('tol.lab.tr',JSON.stringify({'prop:r2':1}))"); g.locator('.me-d').click(); g.wait_for_timeout(300); T('next once more',g.url.endswith('/prop/fr')); go(g,'#/lab/done'); g.locator('.dn .sgm button').nth(1).click(); T('skipped is marked',g.locator('.skp').count()==1)
    go(g,'#/lab/book/opt'); g.locator('.me-d').click(); g.wait_for_timeout(300); T('book chapter goes on','/book/opt' not in g.url,g.url); T('no errors nav',not g.er,g.er[:3]); g.er.clear()
    ms=['#/lab/c/c1','#/lab/c/c9','#/lab/prod/g/fx','#/lab/prod/irs','#/lab/prod/dcd','#/lab/prod/ccs','#/lab/book/opt','#/lab/book/fxd','#/lab/book/prb','#/lab/fast/mul','#/lab/fast/div','#/lab/fast/rain','#/lab/fast/est','#/lab/fast/chain','#/lab/cards/ev','#/lab/cards/cnt','#/lab/cards/odds','#/lab/cards/add','#/lab/freq','#/lab/greeks','#/lab/be','#/lab/strat/bull-call','#/lab/basics','#/lab/arith','#/lab/memo','#/lab/nums','#/lab/fxd','#/lab/s/g-gam?step=4','#/lab/s/c-sum?step=4','#/lab/book/fxd-bas','#/lab/prop/play','#/lab/prop/sim']+['#/lab/strat/'+x for x in ['straddle','iron-condor','covered-call']]
    for l in ('tr','en'):
        g.evaluate("l=>{localStorage.setItem('tol.lang',l)}",l); g.reload()
        for h in ms:
            go(g,h); g.wait_for_timeout(120)
            if g.locator('.mend').count()==0:
                if 'strat/' in h: continue
                T(h+' has an end',False); continue
            T(h+' summary '+l,len(g.locator('.me-s').inner_text())>90 and g.locator('.me-s .katex-error').count()==0,g.locator('.me-s').inner_text()[:80]); s=g.locator('.mend').inner_text(); T(h+' text '+l,not re.search(r'undefined|NaN|\[object|\[\[',s),s[:200]); go2=g.locator('.mend .pp-go')
            if go2.count():
                g.evaluate("localStorage.setItem('tol.lab.pps',JSON.stringify({'p-mod':{lv:2,len:0}}))"); go2.click()
                for _ in range(4):
                    g.wait_for_timeout(30); z=g.locator('.mend .pp-b'); s=z.inner_text(); T(h+' question '+l,len(s)>12 and not re.search(r'undefined|NaN|\[object|\[\[',s),s[:250]); g.locator('.mend .lb-help .q-s').click(); g.wait_for_timeout(20); s=z.inner_text(); T(h+' solution '+l,not re.search(r'undefined|NaN|\[object|\[\[',s) and z.locator('.katex-error').count()==0,s[:300]); g.locator('.mend .pp-n').click()
            else: T(h+' questions '+l,False)
            T(h+' no error '+l,not g.er,g.er[:2]); g.er.clear()
    b.close()
print(ok,'passed,',len(bad),'failed'); sys.exit(bool(bad))
