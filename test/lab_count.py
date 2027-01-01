# The counting chapter and the deeper lessons: every lesson shows its reason, example and story; every counting picture survives both ends of its sliders; the switches work.
import json
from playwright.sync_api import sync_playwright as P
U='file:///home/claude/trader-math-options-lab/dist/index.html'; ok=0; bad=0
def T(n,c,i=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1; print('FAIL',n,i)
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for lang in ('tr','en'):
        for W in (1366,390):
            g=b.new_context(viewport={'width':W,'height':860},has_touch=W<900,is_mobile=W<900).new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto(U); g.evaluate("l=>{localStorage.setItem('tol.lang',l);localStorage.setItem('tol.welcomed','true')}",lang); g.reload()
            go=lambda h,ms=120:(g.evaluate("h=>{location.hash=h}",h),g.wait_for_timeout(ms)); t=f'{lang} {W} '
            go('#/lab/learn',300); ch=g.eval_on_selector_all('.mp-c','e=>e.map(x=>x.getAttribute("href"))'); T(t+'twelve chapters',len(ch)==12 and ch[2]=='#/lab/c/c12',str(ch)); ids=[]
            for c in ch:
                go(c,200); ids+=g.eval_on_selector_all('.pt-t a','e=>e.map(x=>x.getAttribute("href").split("/").pop())'); T(t+c+' story in every section',g.evaluate("[...document.querySelectorAll('.pt-s')].every(s=>s.querySelector('.hy'))")); T(t+c+' no overflow',g.evaluate("document.documentElement.scrollWidth<=innerWidth"))
            T(t+'262 topics',len(set(ids))==262,len(set(ids)))
            for i in ids:
                go('#/lab/s/'+i,45); r=g.evaluate("()=>{const w=document.querySelectorAll('.wy p'),s=document.querySelectorAll('.lb-les .hy');const t=[...w].map(x=>x.innerText).join(' ')+(s[0]?.textContent||'');return [w.length,s.length,/undefined|NaN|\\$\\$|null/.test(t),document.documentElement.scrollWidth<=innerWidth]}"); T(t+i,r==[2,1,False,True],str(r))
                if i.startswith('n-') or i in('p-comb','p-union','p-bd'):
                    T(t+i+' picture',g.locator('.fg').count()>0)
                    g.evaluate("()=>{}"); m=g.locator('.fg input[type=range]').count()
                    for x in range(m):
                        for v in ('min','max'):
                            g.evaluate("([x,v])=>{const e=document.querySelectorAll('.fg input[type=range]')[x];e.value=e[v];e.dispatchEvent(new Event('input',{bubbles:true}))}",[x,v]); z=g.evaluate("()=>{const f=document.querySelector('.fg');return [/undefined|NaN|Infinity|∞/.test(f.innerHTML),document.documentElement.scrollWidth<=innerWidth]}"); T(t+i+f' slider {x} {v}',z==[False,True],str(z))
            if W==1366:
                go('#/lab/s/n-pas'); T(t+'story open first time',g.locator('.hy[open]').count()==1); go('#/lab/s/n-sub'); T(t+'folded the next time',g.locator('.hy').count()==1 and g.locator('.hy[open]').count()==0); g.locator('.hy summary').click(); T(t+'opens',g.locator('.hy[open] .hy-s').is_visible())
                go('#/lab/s/p-comb'); s=g.inner_text('.pt-f'); T(t+'P is not a probability here',('permütasyon' in s) if lang=='tr' else ('permutations' in s),s)
                g.evaluate("localStorage.setItem('tol.opt',JSON.stringify({'les.why':0,'les.hist':0}))"); g.reload(); go('#/lab/s/n-sub',200); T(t+'switched off',g.locator('.wy').count()==0 and g.locator('.hy').count()==0); go('#/lab/c/c12',200); T(t+'off in the chapter',g.locator('.hy').count()==0)
            T(t+'no errors',not er,str(er[:3]))
    b.close()
print(f'count: {ok} passed'+(f', {bad} FAIL' if bad else ''))
