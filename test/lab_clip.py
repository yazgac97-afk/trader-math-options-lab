# Copy for OneNote (read back from the real clipboard) and "S, choose an area, ask": both apps, phone and desktop, both languages.
import ui20
import re,sys,os,json
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); MOCK=re.search(r'MOCK = r"""(.*?)"""',open(R+'/animus/test/coach.py').read(),re.S).group(1); ok=0; bad=[]; SH='shots' in sys.argv
def T(n,c,i=''):
    global ok
    if c: ok+=1
    else: bad.append(n+' | '+str(i)[:400])
RD="()=>{const d=document.createElement('div');d.contentEditable='true';d.style.cssText='position:fixed;top:0';document.body.append(d);d.focus();window.__p=new Promise(r=>d.addEventListener('paste',e=>{e.preventDefault();e.stopPropagation();const o={h:e.clipboardData.getData('text/html'),t:e.clipboardData.getData('text/plain')};d.remove();r(o)}))}"
def paste(g): g.evaluate(RD); g.keyboard.press('Control+v'); return g.evaluate("window.__p")
def tight(n,o):
    h=re.sub(r'<img[^>]*>|<math.*?</math>','X',o['h']); T(n+' has text',len(o['t'])>15,o['t']); T(n+' no empty line in the text','\n\n' not in o['t'] and not o['t'].endswith('\n'),repr(o['t'][:200])); T(n+' no empty paragraph',not re.search(r'<p[^>]*>(\s|&nbsp;|<br>|<b></b>)*</p>',h)); T(n+' no space between lines',all(re.search(r'margin:0[;"]',x) for x in re.findall(r'<p [^>]*>',h)) and '\n' not in re.sub(r'<(\w+)[^>]*>','',h)); T(n+' clean',not re.search(r'undefined|\[object|<annotation|<semantics|class=|<button',o['h']) and 'NaN' not in o['t'],re.findall(r'.{20}(?:undefined|class=|<button).{20}',o['h'])[:2])
    T(n+' valid html',o['h'].count('<p ')==o['h'].count('</p>') and o['h'].count('<li')==o['h'].count('</li>') and len(re.findall(r'<(?:ol|ul)',o['h']))==len(re.findall(r'</(?:ol|ul)',o['h'])))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for app,pre in (('lab','tol.'),('animus','anm.')):
      U='file://'+R+('/dist/index.html' if app=='lab' else '/animus/dist/index.html')
      for W,H,t,l in ((1366,860,False,'tr'),(390,844,True,'tr'),(840,900,True,'en')):
        tg=f'{app}{W}{l} '; tx=lambda e,x:x if l=='tr' else e; c=b.new_context(viewport={'width':W,'height':H},has_touch=t,is_mobile=t); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.add_init_script(MOCK); g.goto(U); ls=lambda k,v:g.evaluate("([k,v])=>localStorage.setItem(k,v)",[pre+k,v]); ls('lang',l); ls('welcomed','true'); g.reload(); g.wait_for_timeout(200)
        def go(h): g.evaluate("h=>{location.hash=h}",h); g.wait_for_timeout(300)
        shot=lambda n: SH and g.screenshot(path=f'/tmp/q_{app}{W}_{n}.png')
        pages=[('#/lab/prod/irs',4,1,0),('#/lab/book/fxd-bas',4,0,0),('#/lab/freq',100,0,0),('#/lab/greeks',3,1,1),('#/lab/s/g-gam',1,0,0),('#/lab/terms',0,0,0),('#/lab/calc',0,0,0)] if app=='lab' else [(x,0,0,0) for x in ('#/lab/body','#/lab/tricks','#/lab/method','#/lab/r/'+'head','#/lab/work')]
        for h,m,im,tb in pages:
            go(h)
            if g.locator('.pg-o').count()==0: T(tg+h+' has the button',False); continue
            bx=g.locator('.pgb').evaluate("e=>[...e.querySelectorAll(':scope>button,.pg-m')].map(x=>{const r=x.getBoundingClientRect();return [r.left,r.right,r.top]})"); T(tg+h+' bar fits',all(x[0]>=0 and x[1]<=W for x in bx) and len({round(x[2]) for x in bx})==1 and all(bx[i][1]<=bx[i+1][0] for i in range(len(bx)-1)),bx); T(tg+h+' page fits',g.evaluate("document.documentElement.scrollWidth<=innerWidth+1"))
            g.locator('.pg-o').click(); g.wait_for_timeout(350); T(tg+h+' says so',tx('Copied','Kopyalandı') in g.inner_text('body')); o=paste(g); tight(tg+h,o); T(tg+h+' equations and pictures',o['h'].count('<math')>=m and o['h'].count('<img')>=im and o['h'].count('<table')>=tb and o['h'].count('$')<=2,(o['h'].count('<math'),o['h'].count('<img'),o['h'].count('<table'),o['h'].count('$')))
        # S: the card at the area; without the AI the copy still works
        go('#/lab/prod/irs' if app=='lab' else '#/lab/tricks'); shot('bar')
        def area(y0=210,y1=520):
            g.evaluate("document.activeElement.blur()"); (g.locator('.pg-a').click() if t else g.keyboard.press('s')); g.wait_for_timeout(80); g.mouse.move(20 if W<900 else 300,y0); g.mouse.down(); g.mouse.move(W-30,y1,steps=4); g.mouse.up(); g.wait_for_selector('.area-c',timeout=8000); g.wait_for_timeout(60)
        area(); r=g.locator('.area-c').bounding_box(); T(tg+'card on the screen',r['x']>=0 and r['x']+r['width']<=W and r['y']>=0 and r['y']+r['height']<=H,r); T(tg+'ready to type',g.evaluate("document.activeElement.closest('.area-c')!==null")); shot('area'); g.keyboard.type('sss'); T(tg+'s is a letter there',g.input_value('.area-q input')=='sss' and g.locator('.snip').count()==0); g.locator('.area-o').click(); g.wait_for_timeout(200); T(tg+'card closed',g.locator('.area-c,.area-f').count()==0); o=paste(g); tight(tg+'area',o); full=g.locator('.main').inner_text(); T(tg+'only the part',len(o['t'])<len(full)*0.8,(len(o['t']),len(full)))
        area(); g.keyboard.press('Escape'); T(tg+'Esc closes',g.locator('.area-c').count()==0); area(); g.locator('.area-c .xbtn').click(); T(tg+'x closes',g.locator('.area-c').count()==0)
        area(); g.keyboard.type('bu ne?'); g.keyboard.press('Enter'); g.wait_for_timeout(200); T(tg+'AI off: question waits in the box',g.input_value('.ai-ta')=='bu ne?' and g.locator('.ai-ims img').count()==1); g.locator('.ai-close').click()
        if app=='lab': area(); g.get_by_text(tx('Save to notebook','Deftere kaydet'),exact=True).last.click(); T(tg+'area in the notebook',len(json.loads(g.evaluate("localStorage['tol.lab.notes']")))==1)
        # with the AI
        g.evaluate("([p])=>{const s=(k,v)=>localStorage.setItem(p+k,JSON.stringify(v));s('ai.enabled',true);s('ai.key','k');s('ai.model','m1')}",[pre]); g.reload(); g.wait_for_timeout(300)
        A='Kısa cevap: **swap**.\n\n1. İlk adım\n2. İkinci adım\n\n$$\\frac{a}{b}=\\sum_{i} c_i$$\n\n| x | y |\n|---|---|\n| 1 | $x^2$ |\n\nSon satır $e=2$ burada.'
        g.evaluate("a=>window.__q.push([{t:a}])",A); area(); g.keyboard.type('bu ne?'); g.keyboard.press('Enter'); g.wait_for_timeout(600); q=g.evaluate("window.__req.at(-1).messages.at(-1).content"); T(tg+'picture and question go straight to the AI',q[0]['type']=='image' and len(q[0]['source']['data'])>1500 and q[-1]['text']=='bu ne?',[x['type'] for x in q]); T(tg+'answer there',g.locator('.ai-msg.assistant').count()==1); shot('answer')
        g.locator('.ai-one').last.click(); g.wait_for_timeout(300); o=paste(g); tight(tg+'answer',o); T(tg+'answer whole',o['h'].count('<math')==3 and '<ol' in o['h'] and '<table' in o['h'] and '<b>swap</b>' in o['h'] and '<munder' in o['h'] and '$\\frac{a}{b}' in o['t'],o['t']+o['h'][:900])
        g.locator('.ai-close').click(); g.evaluate("window.__q.push([{t:'Tamam.'}])"); area(); g.get_by_text(tx('Simpler','Daha basit'),exact=True).last.click(); g.wait_for_timeout(400); q=g.evaluate("window.__req.at(-1).messages.at(-1).content"); T(tg+'ready question',q[0]['type']=='image' and tx('simply','basit') in q[-1]['text'],q[-1]); g.locator('.ai-close').click()
        # selected text
        go('#/lab/book/fxd-bas' if app=='lab' else '#/lab/tricks'); g.evaluate("()=>{const a=[...document.querySelectorAll('.main p,.main .bk-ps,.main small')].filter(e=>e.textContent.length>20&&e.getClientRects().length);const e=document.querySelector('.main [data-tx]')?.parentElement||a[0];const r=document.createRange();r.setStartBefore(e);r.setEndAfter(e);const s=getSelection();s.removeAllRanges();s.addRange(r)}"); g.wait_for_timeout(420); shot('sel'); r=g.locator('.sel-bar').bounding_box(); T(tg+'text menu on the screen',r and r['x']>=0 and r['x']+r['width']<=W,r); g.locator('.sel-o').click(); g.wait_for_timeout(300); o=paste(g); T(tg+'selection copied',len(o['t'])>3 and (app!='lab' or '<math' in o['h']) and '\n\n' not in o['t'],o)
        if app=='lab':
            go('#/lab/prod/cln'); g.locator('.pg-s').click(); go('#/lab/notes'); g.locator('.nt-o .lb-acts .pbtn').first.click(); g.wait_for_timeout(200); o=paste(g); tight(tg+'notebook',o); T(tg+'notebook equations',o['h'].count('<math')>=2,o['t'][:300])
        g.evaluate("k=>localStorage.setItem(k,JSON.stringify({'nav.copy':0}))",pre+'opt'); g.reload(); g.wait_for_timeout(250); T(tg+'can be switched off',g.locator('.pg-o').count()==0 and g.locator('.pg-a').count()==1); T(tg+'no errors',not er,er[:3]); c.close()
    b.close()
print(ok,'passed',len(bad),'failed'); print('\n'.join(bad[:40])); sys.exit(1 if bad else 0)
