# Walks through every page and exercise in both languages, on phone and desktop. Usage: python3 test/ui.py [shots]
import sys,json,os
from playwright.sync_api import sync_playwright
U='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist','index.html')); ok=0; bad=[]; shots='shots' in sys.argv
def T(c,m):
    global ok
    if c: ok+=1
    else: bad.append(m)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for (W,H,touch) in ((1360,900,False),(390,844,True),(820,1000,True)):
      for lang in ('tr','en'):
        c=b.new_context(viewport={'width':W,'height':H},has_touch=touch); g=c.new_page(); errs=[]; g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        g.add_init_script("window.__obsSec=2;window.__obsFast=9")
        g.goto(U); T(g.locator('.wel').count()==1,'welcome'); g.get_by_text('Türkçe' if lang=='tr' else 'English',exact=True).first.click(); tag=f'{W}{lang}'
        def fit(n):
            o=g.evaluate("()=>{const w=document.documentElement.clientWidth;const l=[...document.querySelectorAll('.main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>w+1.5&&!e.closest('svg,.mch,.stp-c,.atb,.sr')});return [document.documentElement.scrollWidth-w,l.slice(0,3).map(e=>e.className||e.tagName)]}"); T(o[0]<=1 and not o[1],f'{tag} {n} overflow {o}')
            t=g.locator('.main').inner_text(); T('undefined' not in t and '[object' not in t and 'NaN' not in t,f'{tag} {n} text'); T(not errs,f'{tag} {n} {errs[:2]}'); errs.clear()
        def shot(n):
            if shots: g.wait_for_timeout(250); g.screenshot(path=f'/tmp/u_{tag}_{n}.png')
        def nav(h): g.evaluate("h=>{location.hash=h}",h); g.wait_for_timeout(60)
        units=g.evaluate("()=>__an.Q.UN.map(u=>u.href)")
        for h in ['#/lab','#/lab/learn','#/lab/miss','#/lab/done','#/lab/work','#/lab/body','#/lab/method','#/lab/tricks','#/lab/obs','#/lab/memo','#/lab/notes','#/lab/diary','#/lab/progress','#/lab/settings','#/lab/options']+(units if W!=820 else units[::6]):
            nav(h); T(g.locator('.main h1').count()>=1,f'{tag} {h} h1'); fit(h)
        # runs: right and wrong answers, requeue, result
        nav('#/lab/r/arms'); shot('region'); g.locator('.main .pbtn.pri2').first.click(); g.wait_for_timeout(80); n=0; first=None
        def play(mode):
            k=0
            while g.locator('.an-run .lb-q').count() and k<60:
                k+=1; B=g.locator('.an-run .lb-opt button, .an-run .an-pics button'); T(3<=B.count()<=4,f'{tag} options'); fit('question')
                if g.locator('.an-pics').count(): shot('pics')
                q=g.evaluate("()=>[...document.querySelectorAll('.an-run .lb-opt button span')].map(x=>x.innerText)")
                if k==2: shot('question')
                i=0 if mode=='mix' else 0
                if W==1360: g.keyboard.press('1')
                else: B.nth(0).click()
                g.wait_for_timeout(20)
                if g.locator('.an-run .lb-v').count():
                    T(g.locator('.an-run .good').count()>=1,f'{tag} good mark'); fit('answer')
                    if k==2: shot('answer')
                    if W==1360: g.keyboard.press('Enter')
                    else: g.locator('.an-run .lb-go').click()
                    g.wait_for_timeout(20)
            return k
        k=play('mix'); T(k>=12,f'{tag} run length {k}'); T(g.locator('.fin-h').count()==1 and g.locator('.fm').count()>=1 and g.locator('.pcx').count()>=5,f'{tag} result'); fit('result'); shot('result')
        # perfect run finishes the unit
        g.evaluate("()=>{const Q=__an.Q;location.hash='#/lab/l/b1'}"); g.wait_for_timeout(60); g.locator('.main .pbtn.pri2').first.click(); g.wait_for_timeout(60)
        for _ in range(12):
            if not g.locator('.an-run .lb-q').count(): break
            j=g.evaluate("""()=>{const Q=__an.Q,le=document.querySelector('.an-lead').innerText,qt=document.querySelector('.an-q').innerText,o=[...document.querySelectorAll('.lb-opt button span')].map(x=>x.innerText);const l=Q.les('b1');for(const p of l.p)for(const i of [0,1]){if(le===p.e[i])return o.indexOf(p.t[i]);if(qt.includes('“'+p.t[i]+'”'))return o.indexOf(p.x[i])}return -1}"""); T(j>=0,f'{tag} find'); g.locator('.lb-opt button').nth(max(j,0)).click(); g.wait_for_timeout(20); T(g.locator('.lb-v.good').count()==1,f'{tag} right'); g.locator('.lb-go').click(); g.wait_for_timeout(20)
        T(g.evaluate("()=>!!JSON.parse(localStorage['anm.lab.done']||'{}')['l:b1']"),f'{tag} finished saved'); g.reload(); g.wait_for_timeout(150); nav('#/lab/learn'); T(g.locator('.an-ok').count()==1,f'{tag} tick on the path'); nav('#/lab'); shot('home')
        # due review
        g.evaluate("()=>{const a=JSON.parse(localStorage['anm.lab.q']);for(const k in a)a[k][3]=0;localStorage['anm.lab.q']=JSON.stringify(a)}"); nav('#/lab/work'); g.locator('.osb').first.click(); g.wait_for_timeout(80); T(g.locator('.an-run .lb-q').count()==1,f'{tag} review'); shot('review')
        # exam mode with clock, scenes, library
        nav('#/lab/work'); shot('work'); g.locator('.sgm button').last.click(); g.locator('.main .pbtn.pri2').first.click(); g.wait_for_timeout(60); T(g.locator('.an-run .lb-q').count()==1,f'{tag} exam')
        for _ in range(20): g.locator('.lb-opt button,.an-pics button').first.click(); g.wait_for_timeout(8)
        T(g.locator('.fin-h').count()==1,f'{tag} exam result'); fit('exam result')
        nav('#/lab/work'); g.locator('.osb').nth(2).click(); g.wait_for_timeout(60); fit('scene'); g.locator('.lb-opt button').first.click(); fit('scene answer'); shot('scene')
        nav('#/lab/notes'); g.locator('input[type=search]').fill('göz evi'); g.wait_for_timeout(80); T(g.locator('.an-nl details').count()>=2,f'{tag} notes search'); g.locator('.an-nl summary').first.click(); fit('note open'); shot('notes'); g.locator('.pbtn.pri2').first.click(); g.wait_for_timeout(50); T(g.locator('.an-run .lb-q').count()==1,f'{tag} notes quiz'); fit('notes quiz')
        # memory cards
        nav('#/lab/memo'); g.locator('.main .pbtn.pri2').click(); g.wait_for_timeout(50); shot('card'); s=0
        while g.locator('.an-card').count() and s<40: s+=1; g.locator('.an-card').click(); fit('card'); g.locator('.lb-acts .pbtn').nth(0 if s==1 else 1).click(); g.wait_for_timeout(8)
        T(s==16,f'{tag} cards {s}')
        # tricks and diary
        nav('#/lab/p/1'); g.locator('.an-tr .lb-acts .pbtn').first.click(); T(g.evaluate("()=>JSON.parse(localStorage['anm.lab.used'])[1]")==1,f'{tag} tried'); shot('tricks')
        nav('#/lab/diary'); g.locator('.main select').last.select_option('ft-exit'); g.wait_for_timeout(30); g.locator('.an-wk .pbtn').click(); g.locator('.dy-f textarea').first.fill('dudaklar sıkıldı'); g.locator('.main .pbtn.pri2').first.click(); g.wait_for_timeout(50); T(g.locator('.an-dy details').count()==1,f'{tag} diary'); fit('diary'); shot('diary')
        # observation room
        for k in ('mem','diff','read','face','move','group','flirt'):
            nav('#/lab/obs/'+k); fit('obs '+k); g.locator('.main .pbtn.pri2').click(); r=0; g.wait_for_timeout(150); shot('obs_'+k)
            for _ in range(80):
                if g.locator('.lb-big,.fin-h').count(): break
                if g.locator('.lb-go').count():
                    fit('obs a '+k)
                    if r==1: shot('obsa_'+k)
                    g.locator('.lb-go').click(); g.wait_for_timeout(20)
                    if k in('mem','diff','face','move','group','flirt') and (W,lang)!=(1360,'tr') and r>=1: break
                    continue
                try: g.locator('.lb-opt button:not(:disabled)').first.wait_for(timeout=12000)
                except Exception: bad.append(tag+' obs stuck '+k); break
                T(g.locator('.lb-opt button').count() in ((2,3,4,5) if k=='group' else (3,4)),f'{tag} {k} 4 options'); fit('obs q '+k); g.locator('.lb-opt button').first.click(); r+=1; g.wait_for_timeout(20)
        for k in ('move','flirt'):
            nav('#/lab/obs/'+k); g.locator('.main .pbtn').nth(1).click(); g.wait_for_timeout(350); n=g.locator('.ob-ll button').count(); T(n>=18,f'{tag} one by one {k} {n}'); fit('one by one '+k)
            for i in (0,n//2,n-1): g.locator('.ob-ll button').nth(i).click(); g.wait_for_timeout(30); T(g.locator('.ob-ll button.on').count()==1 and g.locator('.ob-cap').first.inner_text()!='',f'{tag} shows {k} {i}'); fit(f'one by one {k} {i}')
        nav('#/lab/obs/blink'); g.locator('.main .pbtn.pri2').click(); g.locator('.lb-in').wait_for(timeout=5000); g.locator('.lb-in').fill('20'); g.keyboard.press('Enter'); T(g.locator('.lb-v').count()==1,f'{tag} blink'); fit('blink')
        nav('#/lab/progress'); fit('progress full'); shot('progress')
        # search, language switch, backup round trip
        g.keyboard.press('Control+k'); g.wait_for_timeout(60); g.keyboard.type('kaplumba' if lang=='tr' else 'turtle'); g.wait_for_timeout(40); T(g.locator('.pi').count()>=1,f'{tag} search'); g.keyboard.press('Enter'); g.wait_for_timeout(300); T('/r/head' in g.url,f'{tag} search go')
        r=g.evaluate("()=>{const n=Object.keys(localStorage).filter(k=>!k.startsWith('anm.'));return n}"); T(r==[],f'{tag} foreign keys {r}'); T(not errs,f'{tag} end {errs[:2]}'); c.close()
    b.close()
print(ok,'ok',len(bad),'bad'); print('\n'.join(bad[:30])); sys.exit(1 if bad else 0)
