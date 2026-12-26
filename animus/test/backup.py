# Backup round trip: merging keeps both sides; the API key never leaves; a foreign file is refused.
import os,json,sys
from playwright.sync_api import sync_playwright
U='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist','index.html')); bad=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def pg():
        g=b.new_context(accept_downloads=True).new_page(); g.goto(U); g.evaluate("()=>{localStorage.setItem('anm.welcomed','true')}"); return g
    a=pg(); a.evaluate("()=>{const s=(k,v)=>localStorage.setItem('anm.'+k,JSON.stringify(v));s('ai.key','GIZLI');s('lab.q',{'c:1':[3,2,2,9,50],'c:2':[1,1,1,9,10]});s('lab.done',{'l:b1':{f:5,t:9,n:1}});s('lab.diary',[{t:2,saw:'x'}]);s('lab.used',{1:3})}"); a.goto(U+'#/lab/settings'); a.reload(); a.wait_for_timeout(200)
    with a.expect_download() as d: a.get_by_text('Yedek al',exact=True).click()
    f='/tmp/an_backup.json'; d.value.save_as(f); t=open(f).read()
    if 'GIZLI' in t: bad.append('key in backup')
    if 'animus-yedek' not in d.value.suggested_filename: bad.append('name')
    c=pg(); c.evaluate("()=>{const s=(k,v)=>localStorage.setItem('anm.'+k,JSON.stringify(v));s('lab.q',{'c:1':[1,0,0,9,5],'c:3':[1,1,1,9,10]});s('lab.done',{'l:b1':{f:3,t:4,n:0},'l:b2':{f:1,t:1,n:0}});s('lab.diary',[{t:7,saw:'y'}]);s('lab.used',{1:1,5:2})}"); c.goto(U+'#/lab/settings'); c.reload(); c.wait_for_timeout(200); c.locator('input[type=file][accept*=json]').set_input_files(f); c.wait_for_timeout(300)
    r=c.evaluate("()=>['q','done','diary','used'].map(k=>JSON.parse(localStorage['anm.lab.'+k]))")
    if r[0]['c:1']!=[3,2,2,9,50] or set(r[0])!={'c:1','c:2','c:3'}: bad.append(('q',r[0]))
    if r[1]['l:b1']!={'f':3,'t':9,'n':1} or 'l:b2' not in r[1]: bad.append(('done',r[1]))
    if len(r[2])!=2 or r[3]!={'1':3,'5':2}: bad.append((r[2],r[3]))
    open('/tmp/x.json','w').write('{"app":"options-lab","data":{"tol.lab.q":"{}"}}'); c.locator('input[type=file][accept*=json]').set_input_files('/tmp/x.json'); c.wait_for_timeout(200)
    if 'Animus yedeği değil' not in c.locator('.toast').last.inner_text(): bad.append('foreign file')
    b.close()
print('backup', 'ok' if not bad else bad); sys.exit(1 if bad else 0)
