# Finished modules and module summaries in both apps: marking, list, undo, own and AI summary, copy, notebook, automatic finish.
import ui20
import re,sys,os,json
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); MOCK=re.search(r'MOCK = r"""(.*?)"""',open(R+'/animus/test/coach.py').read(),re.S).group(1); src=open(R+'/test/lab_clip.py').read(); RD=re.search(r'^RD="(.*)"$',src,re.M).group(1); ok=0; bad=[]; SH='shots' in sys.argv
def T(n,c,i=''):
    global ok
    if c: ok+=1
    else: bad.append(n+' | '+str(i)[:400])
def paste(g): g.evaluate(RD); g.keyboard.press('Control+v'); return g.evaluate("window.__p")
AI='## Tek cümlede\nKısa özet.\n\n## Formüller\n$$\\frac{a}{b}=2$$\n\n1. Bir\n2. İki\n\n**Dikkat:** önemli.'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for app,pre in (('lab','tol.'),('animus','anm.')):
      U='file://'+R+('/dist/index.html' if app=='lab' else '/animus/dist/index.html')
      for W,H,t,l in ((1366,860,False,'tr'),(390,844,True,'tr'),(840,900,True,'en')):
        tg=f'{app}{W}{l} '; tx=lambda e,x:x if l=='tr' else e; c=b.new_context(viewport={'width':W,'height':H},has_touch=t,is_mobile=t); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.on('console',lambda m:er.append(m.text) if m.type=='error' else None); g.add_init_script(MOCK); g.goto(U); g.evaluate("([p,l])=>{localStorage.setItem(p+'lang',l);localStorage.setItem(p+'welcomed','true')}",[pre,l]); g.reload(); g.wait_for_timeout(200)
        def go(h): g.evaluate("h=>{location.hash=h}",h); g.wait_for_timeout(220)
        shot=lambda n: SH and g.screenshot(path=f'/tmp/u_{app}{W}_{n}.png',full_page=n.endswith('F'))
        def fit(n): T(tg+n+' fits',g.evaluate("document.documentElement.scrollWidth<=innerWidth+1")); s=g.locator('.main').inner_text(); T(tg+n+' text',not re.search(r'undefined|NaN|\[object',s))
        go('#/lab/done'); fit('empty list'); T(tg+'empty said',g.locator('.dn .pc').count()==1)
        pg=[('#/lab/prod/irs','prod:irs'),('#/lab/book/fxd-bas','f:fxd-bas'),('#/lab/s/g-gam','s:g-gam'),('#/lab/c/c1','path:c1'),('#/lab/freq','freq:all'),('#/lab/prod/g/fx','pgrp:fx'),('#/lab/cards/cnt','cards:cnt'),('#/lab/greeks','tool:greeks'),('#/lab/basics','tool:basics'),('#/lab/arith','tool:arith'),('#/lab/memo','tool:memo')] if app=='lab' else [('#/lab/l/b1','l:b1'),('#/lab/r/arms','r:arms'),('#/lab/p/1','p:0')]
        for h,k in pg:
            go(h); d=g.locator('.me-d').first if app=='lab' else g.locator('.an-d button').first; T(tg+k+' button',d.count()==1); 
            if d.count(): (app=='lab' and g.evaluate("([p,k])=>localStorage.setItem(p+'lab.tr',JSON.stringify({[k]:1}))",[pre,k])); d.click(); g.wait_for_timeout(30); T(tg+k+' written',g.evaluate("([p,k])=>!!JSON.parse(localStorage[p+'lab.done']||'{}')[k]",[pre,k]),g.evaluate("p=>localStorage[p+'lab.done']",pre)); fit(k)
            if h==pg[0][0]: shot('bar')
        for h,k in ([('#/lab/book/opt','book:opt'),('#/lab/fast/mul','fast:mul')] if app=='lab' else []): go(h); T(tg+k+' one finished button only',g.locator('.mb-d').count()==0 and g.locator('.me-d').count()==1 and g.locator('.mb-s').count()==1)
        go('#/lab/done'); T(tg+'all listed',g.locator('.dn-r').count()==len(pg),g.locator('.dn-r').count()); fit('list'); shot('list'); g.locator('.dn .sgm button').nth(1).click(); g.wait_for_timeout(60); fit('open list'); T(tg+'open modules',g.locator('.dn-m').count()>=3); g.locator('.dn .sgm button').nth(0).click(); g.locator('.dn-r a').first.click(); g.wait_for_timeout(200); T(tg+'back to the module','/done' not in g.url); 
        # undo
        go(pg[0][0]); (g.locator('.mb-u') if app=='lab' else g.locator('.an-d button')).first.click(); go('#/lab/done'); T(tg+'undone',g.locator('.dn-r').count()==len(pg)-1)
        # own summaries
        for h,k in pg[:-1] if app=='lab' else pg:
            go(h); g.locator('.mb-s' if app=='lab' else '.an-d a').first.click(); g.wait_for_timeout(200); T(tg+k+' summary',g.locator('.sm-b h4').count()>=1 or g.locator('.sm-b .md-p').count()>=3,g.url); T(tg+k+' no broken formula',g.locator('.katex-error').count()==0); fit(k+' summary')
            if k in ('prod:irs','s:g-gam','l:b1','r:arms'): shot('sum_'+k.replace(':','-'))
        go('#/lab/sum/'+pg[0][1]); g.locator('.sm-a .pri2').click(); g.wait_for_timeout(300); o=paste(g); T(tg+'summary copied',len(o['t'])>300 and '\n\n' not in o['t'] and (app!='lab' or o['h'].count('<math')>=3) and not re.search(r'<p[^>]*>\s*</p>',o['h']),o['t'][:300]); T(tg+'no buttons in it',tx('Write with AI','AI ile yaz') not in o['t'] and tx('I finished','Bunu bitirdim') not in o['t'])
        # by the AI
        g.evaluate("([p])=>{const s=(k,v)=>localStorage.setItem(p+k,JSON.stringify(v));s('ai.enabled',true);s('ai.key','k');s('ai.model','m1')}",[pre]); g.reload(); g.wait_for_timeout(200); go('#/lab'); g.evaluate("a=>window.__q.push([{t:a}])",AI); n0=g.evaluate("window.__req.length"); go('#/lab/sum/'+pg[1][1]); g.wait_for_timeout(300); T(tg+'AI starts by itself',g.evaluate("window.__req.length")==n0+1); r=g.evaluate("window.__req.at(-1)"); T(tg+'from the checked material',len(json.dumps(r['messages']))>400 and 'Use ONLY the material' in json.dumps(r['system'])); T(tg+'AI summary shown','Kısa özet' in g.inner_text('.sm-b') and g.locator('.sm-b .katex').count()>=1,g.inner_text('.main')[:300]); fit('AI summary'); shot('ai'); g.locator('.sm-a .pri2').click(); g.wait_for_timeout(200); o=paste(g); T(tg+'AI summary copied','Kısa özet' in o['t'] and '<ol' in o['h'] and '<math' in o['h'] and '\n\n' not in o['t'],o)
        g.reload(); g.wait_for_timeout(300); T(tg+'kept, not asked again','Kısa özet' in g.inner_text('.sm-b') and g.evaluate("window.__req.length")==0); g.locator('.sm-a .sgm button').nth(1).click(); T(tg+'own one still there','Kısa özet' not in g.inner_text('.sm-b')); g.evaluate("window.__q.push([{t:'## Yeni\\nİkinci.'}])"); g.locator('.sm-a .pbtn:not(.pri2)').first.click(); g.wait_for_timeout(300); T(tg+'written again','İkinci' in g.inner_text('.sm-b')); g.evaluate("window.__q.push({status:500,message:'kaput'})"); g.locator('.sm-a .pbtn:not(.pri2)').first.click(); g.wait_for_timeout(1500); T(tg+'error said, old text kept','İkinci' in g.inner_text('.sm-b') and tx('could not write','yazamadı') in g.inner_text('.sm'),g.inner_text('.sm')[:300]); er[:]=[e for e in er if '500' not in e]
        if app=='lab':
            g.locator('.sm-a .pbtn').last.click(); T(tg+'in the notebook',len(json.loads(g.evaluate("localStorage['tol.lab.notes']")))==1)
            g.evaluate("()=>{const a=JSON.parse(localStorage['tol.lab.st']||'{}'),t=Date.now();a['m-add']={n:14,c:14,lv:3,rv:2,r:Array.from({length:14},()=>[1,4000,3,t])};localStorage['tol.lab.st']=JSON.stringify(a)}"); g.reload(); g.wait_for_timeout(300); go('#/lab/done'); T(tg+'a learnt topic is written by itself',g.evaluate("!!JSON.parse(localStorage['tol.lab.done'])['s:m-add']")); go('#/lab/progress'); fit('progress'); T(tg+'progress shows them',tx('Finished modules','Bitirdiğin modüller') in g.inner_text('.main'))
        T(tg+'no errors',not er,er[:3]); c.close()
    b.close()
print(ok,'passed,',len(bad),'failed'); print('\n'.join(bad[:40])); sys.exit(1 if bad else 0)
