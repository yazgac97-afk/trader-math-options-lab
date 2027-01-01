# Practice for the approach course: plan, scenes, prediction and result, quick round, tempo, sentence workshop, old records. Usage: python3 test/v18.py
import os,json
from playwright.sync_api import sync_playwright
U='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist','index.html')); ok=0; bad=[]
OLD={'mine':['words'],'line':'Merhaba, eski cümlem.','runs':4,'do':{'hello':3},'log':[{'t':1767200000000,'b':7,'a':3,'r':'talk','n':'1.7 kaydı'}]}
def T(m,c,x=''):
    global ok
    if c: ok+=1
    else: bad.append((m,str(x)[:240]))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for W,H,t in ((1440,900,0),(412,915,1),(884,1000,1),(344,882,1)):
        for lang in ('tr','en'):
            tr=lang=='tr'; k=f'{W}{lang} '; g=b.new_context(viewport={'width':W,'height':H},has_touch=bool(t)).new_page(); e=[]; g.on('pageerror',lambda x:e.append(str(x))); g.on('console',lambda m:e.append(m.text) if m.type=='error' else None); g.goto(U); g.get_by_text('Türkçe' if tr else 'English',exact=True).first.click()
            def nav(h): g.evaluate("h=>{location.hash='#/lab/x'}",h); g.evaluate("h=>{location.hash=h}",h); g.wait_for_timeout(110)
            S=lambda:g.evaluate("()=>JSON.parse(localStorage['anm.lab.ap']||'null')"); url=lambda:g.evaluate('location.hash'); tap=lambda l:(l.tap() if t else l.click())
            def fit(n):
                o=g.evaluate("()=>{const w=document.documentElement.clientWidth;return [document.documentElement.scrollWidth>w+1,[...document.querySelectorAll('.main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>w+1.5&&!e.closest('svg,.atb')}).slice(0,3).map(e=>e.tagName+'.'+e.className)]}"); T(k+n+' fits',not o[0] and not o[1],o); x=g.locator('.main').inner_text(); T(k+n+' text','undefined' not in x and '[object' not in x and 'NaN' not in x)
                s=g.evaluate("()=>[...document.querySelectorAll('.main button,.main a.pbtn')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height<36&&!e.matches('.txtb,.srcl,.tk-b')&&!e.closest('.ai-row,.tk,.atb')}).slice(0,3).map(e=>e.className+e.textContent.slice(0,30))"); T(k+n+' finger size',not s,s)
            g.evaluate("o=>{localStorage['anm.lab.ap']=JSON.stringify(o)}",OLD); g.reload(); g.wait_for_timeout(250)
            # overview with 1.7 records, plan card
            nav('#/lab/fear'); T(k+'five tabs',g.locator('.fr-t a').count()==5); T(k+'old approach counted',('1 yaklaşma' if tr else '1 approach') in g.locator('.main').inner_text()); T(k+'no evidence yet',g.locator('.fr-pf').count()==0); fit('overview'); c=g.locator('.fr-pl'); T(k+'step 1','1 / 21' in c.inner_text()); tap(c.locator('.pri2')); g.wait_for_timeout(60); T(k+'step 2','2 / 21' in c.inner_text() and 'p1' in S()['plan']); tap(g.locator('.toast.do button')); g.wait_for_timeout(60); T(k+'undo step','1 / 21' in c.inner_text() and not S()['plan']); tap(c.locator('.pri2')); tap(c.locator('a.pbtn')); g.wait_for_timeout(120); T(k+'plan page',url()=='#/lab/fear/plan' and g.locator('.fr-ps li').count()==21 and g.locator('.fr-ps .ok').count()==1); fit('plan')
            links=g.evaluate("()=>[...document.querySelectorAll('.fr-ps a')].map(a=>a.getAttribute('href'))"); tap(g.locator('.fr-ps button').nth(4)); T(k+'any order','p5' in S()['plan']); tap(g.locator('.fr-ps button').nth(4)); T(k+'tick off again','p5' not in S()['plan'])
            for h in sorted(set(links)): nav(h); T(k+h+' opens',g.locator('.main h1').count()==1,g.locator('.main').inner_text()[:80])
            # scenes
            nav('#/lab/fear/scenes'); n=g.locator('.sc-c').count(); T(k+'11 places',n==11); fit('scenes'); ids=g.evaluate("()=>[...document.querySelectorAll('.sc-c')].map(a=>a.getAttribute('href'))"); seen=set()
            for j,h in enumerate(ids):
                nav(h); rounds=0
                for r in range(3):
                    T(k+h+' start',g.locator('.lb-opt button').count()==3 and g.locator('.main h1').count()==1)
                    if r==0 and j in (0,3,8): fit(h)
                    if j==0 and r==0 and not t: g.keyboard.press('1'); g.wait_for_timeout(40); T(k+'key 1',g.locator('.sc-x').inner_text()!='')
                    steps=0
                    while g.locator('.sc-e').count()==0 and steps<14:
                        steps+=1; go=g.locator('.lb-go')
                        if go.count(): tap(go)
                        else: tap(g.locator('.lb-opt button:not([disabled])').first)
                        g.wait_for_timeout(12)
                    T(k+h+' ends',g.locator('.sc-e').count()==1); seen.add((h,g.locator('.sc-e h1').inner_text())); rounds+=1
                    if r==0 and j in (0,8): fit(h+' end')
                    if g.locator('.sc-e .pbtn').count()<2: break
                    if r<2: tap(g.locator('.sc-e .pbtn').first); g.wait_for_timeout(12)
            T(k+'all endings met',len(seen)==27,len(seen)); s=S(); T(k+'scenes kept',sum(len(v) for v in s['sc'].values())==27 and s['rd'][1]==24 and 0<=s['rd'][0]<=24,s['rd']); nav('#/lab/fear/scenes'); T(k+'27 of 27',g.locator('.sc-d .ok').count()==27 and '27' in g.locator('.fr-m h2').inner_text()); tap(g.locator('.fr-m .pri2')); g.wait_for_timeout(120); T(k+'surprise',url().startswith('#/lab/fear/scenes/')); g.evaluate('__tmBack()'); g.wait_for_timeout(100); T(k+'back to the scenes',url()=='#/lab/fear/scenes',url()); g.evaluate('__tmBack()'); g.wait_for_timeout(100); T(k+'back to the course',url()=='#/lab/fear',url())
            # prediction and result
            tap(g.get_by_role('button',name='İlk tahminini yaz' if tr else 'Write the first prediction')); g.wait_for_timeout(700); T(k+'to the log',url()=='#/lab/fear/do' and g.evaluate("()=>{const r=document.querySelector('.fr-w').getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>0}")); T(k+'own fear first',('Ne diyeceğimi' if tr else 'I do not know what to say') in g.locator('.fr-w .st-lv').first.inner_text()); fit('before'); tap(g.locator('.fr-w .st-lv').nth(1)); g.locator('.fr-w input').first.fill('80'); tap(g.locator('.fr-w .pri2')); g.wait_for_timeout(60); o=S()['open']; T(k+'open',o['p']==80 and o['f']=='reject',o); T(k+'result asked',g.locator('.fr-x').count()==1); fit('open prediction')
            nav('#/lab/fear'); T(k+'asks when back',('Döndün' if tr else 'Back already') in g.locator('.main').inner_text()); nav('#/lab/fear/do'); tap(g.locator('.fr-lg>.fld .sgm button').nth(2)); T(k+'not gone: no result asked',not g.locator('.fr-x').is_visible()); tap(g.locator('.fr-lg>.fld .sgm button').nth(0)); g.locator('.fr-x input').fill('40'); tap(g.locator('.fr-lg .pri2')); g.wait_for_timeout(60); l=S()['log']; T(k+'kept with prediction',len(l)==2 and l[0]['p']==80 and l[0]['q']==40 and l[0]['h']==0 and l[0]['f']=='reject' and S()['open'] is None,l[0]); T(k+'1.7 entry untouched',l[1]==OLD['log'][0],l[1])
            for h,pv in ((2,60),(1,50)): g.locator('.fr-w input').first.fill(str(pv)); tap(g.locator('.fr-w .pri2')); tap(g.locator('.fr-x .sgm button').nth(h)); tap(g.locator('.fr-lg .pri2')); g.wait_for_timeout(40)
            x=g.locator('.fr-pf').inner_text(); T(k+'evidence',('%63' if tr else '63%') in x and ('%67' if tr else '67%') in x,x); g.locator('.fr-w input').first.fill('90'); tap(g.locator('.fr-w .pri2')); tap(g.locator('.fr-lg>.fld .sgm button').nth(2)); tap(g.locator('.fr-lg .pri2')); g.wait_for_timeout(40); l=S()['log'][0]; T(k+'not gone does not count','h' not in l and l['r']=='not' and ('%63' if tr else '63%') in g.locator('.fr-pf').inner_text(),l); fit('evidence'); nav('#/lab/fear'); T(k+'evidence on the overview',g.locator('.fr-pf').count()==1); nav('#/lab/fear/facts'); g.evaluate("document.getElementById('fear-reject').open=true"); T(k+'evidence on the fear',('Senin kaydın' if tr else 'Your log') in g.locator('#fear-reject').inner_text()); fit('facts')
            # that moment: old sentence, quick round, tempo, workshop
            nav('#/lab/fear/now'); T(k+'old sentence',g.locator('.fr-m textarea').input_value()==OLD['line']); g.locator('.fr-m textarea').fill(' '.join(['kelime']*30)); T(k+'too long','30' in g.locator('.fr-ln').inner_text() and ('uzun' if tr else 'long') in g.locator('.fr-ln').inner_text()); T(k+'tempo shows it',g.locator('.fr-te .fr-q').inner_text().startswith('kelime kelime')); g.evaluate("document.querySelector('.fr-ws').open=true"); tap(g.locator('.fr-ws .sgm').nth(0).locator('button').nth(3)); tap(g.locator('.fr-ws .sgm').nth(1).locator('button').nth(4)); w=g.locator('.fr-ws .fr-q').inner_text(); T(k+'workshop',('Köpeğine' in w and 'yürüyordum' in w) if tr else ('dog' in w and 'walking' in w),w); tap(g.locator('.fr-ws .lb-acts .pbtn').nth(1)); T(k+'other ending',g.locator('.fr-ws .fr-q').inner_text()!=w); w=g.locator('.fr-ws .fr-q').inner_text(); fit('workshop'); tap(g.locator('.fr-ws .pri2')); g.wait_for_timeout(80); T(k+'used',S()['line']==w and g.locator('.fr-m textarea').input_value()==w); tap(g.locator('.toast.do button')); g.wait_for_timeout(60); T(k+'undone',S()['line'].startswith('kelime'))
            for d in (900,1150,1500): tap(g.locator('.fr-te .pri2')); g.wait_for_timeout(d); tap(g.locator('.fr-te .pri2')); g.wait_for_timeout(30)
            T(k+'tempo',g.locator('.fr-tr .fr-b').count()==3 and g.locator('.fr-tr p').count()==1); tap(g.locator('.fr-te .pri2')); g.wait_for_timeout(200); tap(g.locator('.fr-te .pri2')); T(k+'too short is not counted',g.locator('.fr-tr .fr-b').count()==0)
            r0=S()['runs']; tap(g.locator('.fr-m .pbtn').nth(1)); T(k+'count',g.locator('.fr-n').inner_text()=='3'); g.wait_for_timeout(8200); T(k+'quick round',S()['runs']==r0+1 and g.locator('.fr-qk .fr-q').count()==1); tap(g.locator('.fr-qk .pri2')); g.wait_for_timeout(300); nav('#/lab/fear'); g.wait_for_timeout(8500 if W==412 else 300); T(k+'leaving stops it',S()['runs']==r0+1,S()['runs'])
            # search, other language, reload
            nav('#/lab'); g.keyboard.press('Control+k'); g.wait_for_timeout(120); g.keyboard.type('sahneler' if tr else 'approach scenes'); g.wait_for_timeout(120); T(k+'search',('Yaklaşma sahneleri' if tr else 'Approach scenes') in g.locator('.pal').inner_text()); g.keyboard.press('Escape'); a=S(); g.reload(); g.wait_for_timeout(200); T(k+'kept after closing',S()==a); T(k+'errors',not e,e[:3])
print('ok',ok,'bad',len(bad)); [print(' ',x) for x in bad[:30]]
