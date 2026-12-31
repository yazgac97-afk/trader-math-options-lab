# Number keyboard (phone, foldable), written questions and pictures in the calculator.
import ui20
import re,sys,os,json,base64
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); U='file://'+R+'/dist/index.html'; ok=0; bad=[]; SH='/tmp/s19'; os.makedirs(SH,exist_ok=True)
MOCK=re.search(r'MOCK = r"""(.*?)"""',open(R+'/animus/test/coach.py').read(),re.S).group(1)
def T(n,c,i=''):
    global ok
    if c: ok+=1
    else: bad.append(n); print('FAIL',n,str(i)[:300])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def page(W,H,t,l,extra=''):
        c=b.new_context(viewport={'width':W,'height':H},has_touch=t,is_mobile=t); g=c.new_page(); g.er=[]; g.on('pageerror',lambda e:g.er.append(str(e))); g.on('console',lambda m:g.er.append(m.text) if m.type=='error' else None); extra and g.add_init_script(extra); g.goto(U); g.evaluate("l=>{localStorage.setItem('tol.lang',l);localStorage.setItem('tol.welcomed','true')}",l); g.reload(); g.wait_for_timeout(150); return g
    go=lambda g,h:(g.evaluate("h=>{location.hash=h}",h),g.wait_for_timeout(300))
    K=lambda g,*k:[(g.locator(f'.kp [data-k="{x}"]').tap(),g.wait_for_timeout(15)) for x in k]
    for W,H,l in ((390,844,'tr'),(344,882,'en'),(884,1000,'tr')):
        g=page(W,H,True,l); tg=f'{W} '
        g.evaluate("localStorage.setItem('tol.lab.pps',JSON.stringify({'p-sent':{lv:2,kinds:['calc'],fm:['type'],len:5}}))"); go(g,'#/lab/prop/sent'); T(tg+'closed at first',not g.locator('.kp').count() or not g.locator('.kp').is_visible()); g.locator('.pp-go').first.tap(); g.wait_for_timeout(350); T(tg+'opens for the answer',g.locator('.kp').is_visible()); i=g.locator('.pp-b .lb-in'); T(tg+'system keyboard stays closed',i.get_attribute('inputmode')=='none')
        r=i.bounding_box(); k=g.locator('.kp').bounding_box(); T(tg+'answer box above the keyboard',r['y']+r['height']<=k['y'] or r['x']+r['width']<k['x'],(r,k)); T(tg+'keyboard fits',k['x']>=0 and k['x']+k['width']<=W+0.5 and k['y']+k['height']<=H+0.5,k); T(tg+'keys large enough',all(x['height']>=36 and x['width']>=30 for x in [e.bounding_box() for e in g.locator('.kp button').all() if e.is_visible()]))
        K(g,'1','2','3','◀','◀','5'); T(tg+'cursor moves left',i.input_value()=='1523',i.input_value()); K(g,'▶','⌫'); T(tg+'cursor moves right, deletes there',i.input_value()=='153',i.input_value()); K(g,'C','.','5'); T(tg+'point',i.input_value()=='.5'); K(g,'C','√','4',')','+','1','='); T(tg+'works out the line',i.input_value()=='3',i.input_value()); g.screenshot(path=f'{SH}/kp{W}.png')
        K(g,'C','0','.','4','✓'); g.wait_for_timeout(250); T(tg+'tick checks the answer',g.locator('.pp-b .lb-v').count()==1); T(tg+'keyboard goes away',not g.locator('.kp').is_visible()); g.wait_for_timeout(250); g.locator('.pp-n').tap(); g.wait_for_timeout(350); T(tg+'comes back',g.locator('.kp').is_visible())
        # calculator from the keyboard and back
        K(g,'calc'); g.wait_for_timeout(150); T(tg+'calculator opens',g.locator('.kc').is_visible() and not g.locator('.kp').is_visible()); [g.locator('.kc-g button',has_text=x).first.tap() for x in '78']; g.locator('.kc-x button').first.tap(); g.locator('.kc-g button',has_text='5').first.tap(); T(tg+'calculator cursor',g.locator('.kc-in').input_value()=='758',g.locator('.kc-in').input_value()); g.locator('.kc-x button[aria-pressed]').tap(); T(tg+'write by hand',g.locator('.kc-in').get_attribute('inputmode')=='text'); g.locator('.kc-in').fill('sqrt50'); T(tg+'sqrt50','7.07106' in g.locator('.kc-r').inner_text(),g.locator('.kc-r').inner_text()); g.screenshot(path=f'{SH}/kc{W}.png'); g.locator('.kc .pill').tap(); g.wait_for_timeout(200); T(tg+'goes into the answer',i.input_value().startswith('7.0710'),i.input_value()); 
        if g.locator('.kc').count(): g.locator('.kc .xbtn').tap()
        T(tg+'back button closes',g.evaluate("window.__tmBack()") and g.wait_for_timeout(50) is None and not g.locator('.kp').is_visible())
        # other rooms: normal question, card room, memory without "=", number fields in settings
        go(g,'#/lab/s/m-mul?step=3'); g.locator('.main .pbtn.pri2').first.tap(); g.wait_for_timeout(400)
        if g.locator('.main .lb-in').count(): g.locator('.main .lb-in').first.tap(); g.wait_for_timeout(100); T(tg+'normal question',g.locator('.kp').is_visible()); T(tg+'old keys hidden',g.locator('.lb-pad:visible').count()==0)
        go(g,'#/lab/cards/ev'); g.locator('.lb-in').tap(); g.wait_for_timeout(100); K(g,'2','×','3','✓'); g.wait_for_timeout(150); T(tg+'card room reads the working',g.locator('.lb-v,.cr-dec,.lb-fb').count()>=1 or '6' in g.locator('.main').inner_text())
        go(g,'#/lab/prop/sq'); g.locator('.pp-go').first.tap(); g.wait_for_timeout(350); T(tg+'no equals in memory',g.locator('.kp [data-k="="]').is_disabled()); go(g,'#/lab/be'); f=g.locator('.cg-nin input').first; f.tap(); g.wait_for_timeout(150); T(tg+'number fields too',g.locator('.kp').is_visible()); K(g,'C','1','2','0'); g.locator('h1').first.tap(); g.wait_for_timeout(300); T(tg+'field is saved on leaving',g.locator('.cg-nin input').first.input_value()=='120' and '120' in (g.evaluate("localStorage['tol.lab.be']") or ''),g.evaluate("localStorage['tol.lab.be']"))
        if W==884: go(g,'#/lab/cards/ev'); g.locator('.lb-in').tap(); g.wait_for_timeout(150); x=g.locator('.kp').bounding_box()['x']; g.locator('.kp-t button').nth(7).tap(); T('other hand',g.locator('.kp').bounding_box()['x']<x and g.evaluate("localStorage['tol.kp.side']")=='"l"')
        # switched off: the old keys are back
        g.evaluate("localStorage.setItem('tol.opt','{\"q.num\":0}')"); g.reload(); go(g,'#/lab/cards/ev'); T(tg+'off: old keys',g.locator('.lb-pad').is_visible() and not g.locator('.kp:visible').count()); T(tg+'no errors',not g.er,g.er[:3])
    # desktop: no keyboard; sentences, picture with and without the AI
    g=page(1366,860,False,'tr',MOCK); go(g,'#/lab/cards/ev'); T('desktop has no keyboard',g.locator('.kp').count()==0); g.locator('.kc-bub').click(); q=g.locator('.kc-in')
    for t,v in (("350'nin %20'si",'70'),('2 üzeri 10','1 024'),('10 choose 3','120'),('100 call vol 20 30 gün','2.2871')): q.fill(t); T('reads '+t,v in g.locator('.kc-r').inner_text(),g.locator('.kc-r').inner_text())
    g.screenshot(path=SH+'/kcd.png'); q.fill('merhaba nasılsın'); T('offers the AI',g.locator('.kc-ai').count()==1); g.locator('.kc-cam').click(); T('says the AI is needed','AI gerekir' in g.locator('.kc-p').inner_text())
    # a picture: read by the AI (played here), calculated by the app; a wrong number from the AI is not used
    g.evaluate("localStorage.setItem('tol.ai.enabled','true');localStorage.setItem('tol.ai.model','\"m1\"');localStorage.setItem('tol.ai.key','\"k\"')"); g.reload(); g.evaluate("sessionStorage.setItem('tol.ai.key','k')")
    png=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='); go(g,'#/lab/cards/ev'); g.locator('.kc-bub').click(); g.evaluate("r=>window.__q.push([{t:r}])",'```json\n{"items":[{"q":"Karekök 50 kaç?","expr":"sqrt(50)","how":"Kök."},{"q":"İki as gelme olasılığı","expr":"C(4,2)/C(52,2)","how":"Kombinasyon."},{"q":"<img src=x onerror=alert(1)>","expr":"","how":"Okunamadı."}]}\n```'); g.locator('.kc input[type=file]').set_input_files({'name':'a.png','mimeType':'image/png','buffer':png}); g.wait_for_timeout(700); s=g.locator('.kc-p').inner_text(); T('picture read and calculated','7.0710678' in s and '0.0045248' in s,s); T('three cards, text stays text',g.locator('.kc-q').count()==3 and '<img' in s and g.locator('.kc-q img').count()==0); rq=g.evaluate("window.__req.at(-1)"); T('picture was sent as jpeg',rq and rq['messages'][0]['content'][0]['source']['media_type']=='image/jpeg'); g.screenshot(path=SH+'/kcp.png'); g.locator('.kc-q .txtb').first.click(); T('goes into the box',g.locator('.kc-in').input_value()=='sqrt(50)')
    g.evaluate("window.__q.push([{t:'Bilmiyorum'}])"); g.locator('.kc input[type=file]').set_input_files({'name':'a.png','mimeType':'image/png','buffer':png}); g.wait_for_timeout(500); T('nothing found is said','bulamadım' in g.locator('.kc-p').inner_text()); g.locator('.kc input[type=file]').set_input_files({'name':'a.txt','mimeType':'image/png','buffer':b'nope'}); g.wait_for_timeout(500); T('not a picture','resim değil' in g.locator('.kc-p').inner_text())
    T('no errors desktop',not g.er,g.er[:3]); b.close()
print(ok,'passed,',len(bad),'failed'); sys.exit(bool(bad))
