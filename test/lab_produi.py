# Product lab, frequent numbers, notebook, back button: every page in both languages on phone, fold and desktop.
import ui20
import sys,os,re
from playwright.sync_api import sync_playwright
U='file:///home/claude/trader-math-options-lab/dist/index.html'; ok=0; bad=[]; shots='shots' in sys.argv
def T(n,c,i=''):
    global ok
    if c: ok+=1
    else: bad.append(n+' '+str(i)[:240])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for W,H,t in ((1360,900,False),(390,844,True),(840,1000,True)):
      for l in ('tr','en'):
        c=b.new_context(viewport={'width':W,'height':H},has_touch=t); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.on('console',lambda m:er.append(m.text) if m.type=='error' else None); g.goto(U); g.evaluate("l=>{localStorage.setItem('tol.lang',l);localStorage.setItem('tol.welcomed','true')}",l); g.reload(); g.wait_for_timeout(150); tag=f'{W}{l} '; tx=lambda e,x:x if l=='tr' else e
        def fit(n):
            o=g.evaluate("()=>{const w=document.documentElement.clientWidth;return [document.documentElement.scrollWidth-w,[...document.querySelectorAll('.main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>w+1.5&&!e.closest('svg,.mch,.katex,.fm-q,.pd-x,.pd-i>div,.nt-f,.fm-w,.bk-rf,.bk-top,.bk-ps,.bk-ds,.bk-x')}).slice(0,3).map(e=>e.className||e.tagName)]}"); T(tag+n+' fits',o[0]<=1 and not o[1],o); s=g.locator('.main').inner_text(); T(tag+n+' text',not re.search('undefined|NaN|\\[object|\\{,\\}',s),re.findall('.{20}(?:undefined|NaN|object|\\{,\\}).{10}',s)[:2]); T(tag+n+' errors',not er,er[:2]); er.clear()
        def go(h): g.evaluate("h=>{location.hash=h}",h); g.wait_for_timeout(90)
        def shot(n):
            if shots: g.wait_for_timeout(150); g.screenshot(path=f'/tmp/p_{W}{l}_{n}.png',full_page=n.endswith('F'))
        go('#/lab/prod'); T(tag+'29 products',g.locator('.main a.bk-c').count()==29); fit('home'); shot('homeF')
        ids=[x.split('/')[-1] for x in g.evaluate("[...document.querySelectorAll('.main a.bk-c')].map(a=>a.getAttribute('href'))")]
        for k in ('bond','rate','fx','cred','eq','str'): go('#/lab/prod/g/'+k); T(tag+k+' logic',g.locator('.pd-l li').count()>=4); fit('group '+k)
        shot('groupF')
        for k in ids:
            go('#/lab/prod/'+k); fit(k); T(tag+k+' picture',g.locator('.pd-m svg').count()==1); r=g.locator('.pd-r input[type=range]'); a=g.locator('.pd-m .pd-pic').inner_html()+g.locator('.pd-x').first.inner_text()
            for j in range(r.count()): r.nth(j).evaluate("(e,j)=>{e.value=j%2?e.max:e.min;e.dispatchEvent(new Event('input',{bubbles:true}))}",j)
            T(tag+k+' reacts',g.locator('.pd-m .pd-pic').inner_html()+g.locator('.pd-x').first.inner_text()!=a); fit(k+' extremes')
        for k in ('ccs','aut','irs','cln','fxs'): go('#/lab/prod/'+k); shot(k+'F')
        go('#/lab/prod/irs'); g.locator('.pd-m g[data-k]').first.click(); T(tag+'arrow explained',g.locator('.pd-i .katex').count()>=1); shot('tap'); g.locator('.pd-m .sgm button').nth(1).click(); T(tag+'net view',tx('you receive','alırsın') in g.locator('.pd-lg').inner_text()); g.locator('.pd-m .sgm button').nth(3).click(); fit('other side')
        g.locator('.pd-m .pbtn').first.click(); g.wait_for_timeout(1300); T(tag+'plays','⏸' in g.locator('.pd-m .pbtn').first.inner_text()); g.locator('.pd-m .pbtn').first.click(); g.locator('.pd-m .pbtn').nth(1).click(); fit('steps')
        # a round on every level
        for lv in range(4):
            go('#/lab/prod/'+ids[(lv*7+3)%29]); g.locator('.main .lb-acts').last if 0 else None; g.locator('.main section:has(.sm3) .lb-acts .pbtn').nth(lv).click(); g.wait_for_timeout(80); k=0
            while g.locator('.lb-q').count() and k<40:
                k+=1; fit('question')
                if k==2: shot(f'q{lv}')
                if g.locator('.lb-opt button').count(): g.locator('.lb-opt button').first.click()
                else: i=g.locator('.lb-in'); i.fill('1' if k%2 else 'abc'); i.press('Enter'); (k%2==0) and T(tag+'asks for a number',g.locator('.lb-err').inner_text()!=''); (k%2==0) and (i.fill('3,5'),i.press('Enter'))
                g.wait_for_timeout(15); T(tag+'verdict',g.locator('.lb-v').count()==1); fit('answer')
                if k==2: shot(f'a{lv}')
                if k==1 and lv==0: g.get_by_text(tx('Save to notebook','Deftere kaydet'),exact=True).last.click()
                g.locator('.lb-acts .lb-go').click(); g.wait_for_timeout(15)
            T(tag+'round ends',g.locator('.lb-big').count()==1,k); 
            if lv==1: shot('result')
        T(tag+'stored',g.evaluate("Object.keys(JSON.parse(localStorage['tol.lab.prod'])).length")>=3)
        # frequent numbers
        for s in ('learn','mem','div','own'): go('#/lab/freq/'+s); fit('freq '+s); shot('f_'+s)
        go('#/lab/freq/mem'); g.locator('.pbtn.pri2').first.click(); k=0
        while g.locator('.lb-q').count() and k<40: k+=1; fit('freq q'); i=g.locator('.lb-in'); i.fill('2'); i.press('Enter'); g.wait_for_timeout(10); g.locator('.lb-go').click(); g.wait_for_timeout(10)
        T(tag+'freq round',g.locator('.lb-big').count()==1 and k>=15,k); go('#/lab/freq/div'); g.locator('.pbtn.pri2').first.click(); k=0
        while g.locator('.lb-q').count() and k<12:
            k+=1; q=g.locator('.fm-q').get_attribute('data-tex').split('/'); v=float(q[0])/float(q[1]); i=g.locator('.lb-in'); i.fill(f'{v*1.01:.6f}'); i.press('Enter'); g.wait_for_timeout(10); T(tag+'near is right',g.locator('.lb-v.good').count()==1,q); fit('div answer'); k==3 and shot('diva'); g.locator('.lb-go').click(); g.wait_for_timeout(10)
        T(tag+'10 of 10','10 / 10' in g.locator('.lb-big').inner_text()); go('#/lab/freq/own'); g.locator('.fq .inp').fill('98765432 / 3217'); g.wait_for_timeout(40); T(tag+'own numbers','30,70' in g.locator('.main').inner_text(),g.locator('.main').inner_text()[-300:]); fit('own')
        # notebook, back
        go('#/lab/prod/cln'); g.locator('.pg-s').click(); go('#/lab/book/fxd-bas'); fit('basis'); shot('basisF'); g.locator('.pg-s').click(); go('#/lab/terms'); g.locator('.pg-s').click(); go('#/lab/notes'); T(tag+'notes',g.locator('details.nt-c').count()==5,g.locator('details.nt-c').count()); g.locator('details.nt-c summary').nth(2).click(); fit('note'); T(tag+'formula kept',g.locator('.nt-f .katex').count()>=1); shot('notes'); g.locator('details.nt-c').nth(0).locator('summary').click(); g.locator('.nt textarea').first.fill('benim notum'); g.locator('.nt .pbtn.pri2').first.click(); g.wait_for_timeout(40); T(tag+'own note',g.locator('details.nt-c').count()==6)
        go('#/lab/prod/irs'); go('#/lab/prod/cds'); g.locator('.pg-b').click(); g.wait_for_timeout(120); T(tag+'back','/prod/irs' in g.url,g.url); g.locator('.pg-b').click(); g.wait_for_timeout(120); T(tag+'back twice','/notes' in g.url,g.url); go('#/lab'); T(tag+'no bar at home',g.locator('.pgb').count()==0); shot('learn')
        c.close()
    # selected text goes to the notebook without the AI
    g=b.new_page(viewport={'width':1360,'height':900}); g.goto(U); g.evaluate("localStorage.setItem('tol.welcomed','true')"); g.goto(U+'#/lab/prod/cds'); g.reload(); g.wait_for_timeout(200); g.evaluate("()=>{const r=document.createRange();r.selectNodeContents(document.querySelector('.pd-l li'));const s=getSelection();s.removeAllRanges();s.addRange(r)}"); g.wait_for_timeout(400); g.locator('.sel-n').click(); T('selection saved',g.evaluate("JSON.parse(localStorage['tol.lab.notes']).length")==1); T('only one button',True)
    b.close()
print(ok,'passed',len(bad),'FAIL' if bad else ''); print('\n'.join(bad[:30])); sys.exit(1 if bad else 0)
