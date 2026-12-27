# the moving person: every pose on every person without a broken number, how long one picture takes, and that nothing goes on running after the page is left
import os,sys,json
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); U='file://'+R+'/dist/index.html'; bad=[]
js=open(R+'/src/an/man.js').read(); fig=open(R+'/src/an/fig.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); g=b.new_page(viewport={'width':900,'height':900}); g.on('pageerror',lambda e:bad.append(str(e))); g.goto('about:blank')
    r=g.evaluate("""async([js,fig])=>{const im=s=>import(URL.createObjectURL(new Blob([s],{type:'text/javascript'})));const M=await im(js),F=await im(fig);const out=[];let n=0;
      const A=F.SLOT.arms.o.map(x=>x[0]);for(const L of M.LOOKS){for(const a of A)for(const k of ['mouth','brow','gaze','tilt','sh','feet','legs'])for(const o of F.SLOT[k].o){const q={...a,...o[0]};for(const t of [0,1.3,2.9]){const s=M.draw(M.alive(M.params(q),t),L,'x',t);n++;if(/NaN|undefined|Infinity/.test(s))out.push(JSON.stringify(q)+' '+s.match(/.{30}(NaN|undefined|Infinity).{20}/)?.[0])}}}
      for(let i=0;i<A.length;i++)for(const t of [.1,.3,.5,.7,.9]){const s=M.draw(M.blend(M.params(A[i]),M.params(A[(i+4)%A.length]),t),M.LOOKS[i%8],'x',1);n++;if(/NaN|undefined/.test(s))out.push('blend '+i)}
      const m=M.live({},M.LOOKS[1]);document.body.innerHTML='<div style="width:500px;height:700px" id=q></div>';q.append(m.el);const l=m.lens();q.append(l);m.set(A[1],300);await new Promise(r=>setTimeout(r,500));let c=0;const T=performance.now();while(performance.now()-T<1000){m.el.firstChild.innerHTML=M.draw(M.alive(M.params(A[c%15]),c/9),M.LOOKS[c%8],m.uid,c/9);m.el.getBoundingClientRect();c++}
      const ids=[...document.querySelectorAll('[id]')].map(x=>x.id),dup=ids.length-new Set(ids).size;const h1=m.el.innerHTML;m.el.remove();await new Promise(r=>setTimeout(r,200));const h2=m.el.innerHTML;await new Promise(r=>setTimeout(r,400));return {n,out:out.slice(0,8),bad:out.length,ms:1000/c,dup,stops:h2===m.el.innerHTML}}""",[js,fig]); print(json.dumps(r,ensure_ascii=False)); 
    if r['bad'] or r['dup'] or not r['stops'] or r['ms']>8: bad.append('see above')
    b.close()
print('bad',bad); sys.exit(1 if bad else 0)
