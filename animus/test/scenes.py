# the two scene exercises: thousands of group and flirting scenes; every question must have exactly one true answer that can be seen in the picture
import os,sys,json,subprocess
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); O='/tmp/animus-scenes.js'
open('/tmp/animus-scenes-in.js','w').write("import * as G from '%s/src/an/group.js';import * as F from '%s/src/an/flirt.js';import * as M from '%s/src/an/man.js';window.T={G,F,M};"%(R,R,R))
subprocess.run(['npx','esbuild','/tmp/animus-scenes-in.js','--bundle','--format=iife','--outfile='+O,'--log-level=error'],cwd=R,check=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); g=b.new_page(); errs=[]; g.on('pageerror',lambda e:errs.append(str(e))); g.goto('about:blank'); g.add_script_tag(path=O)
    r=g.evaluate("""(N)=>{const {G,F,M}=T,bad=[],cnt={};const B=(m)=>{if(bad.length<20)bad.push(m);cnt.bad=(cnt.bad||0)+1};let sd=7;const rnd=()=>{sd=(sd*1664525+1013904223)%4294967296;return sd/4294967296};const num=(p)=>Object.entries(p).every(([k,v])=>typeof v!=='number'||Number.isFinite(v));
      const q0={};let scenes=0,minQ=99;for(let lv=1;lv<=4;lv++)for(const set of G.LEVELS[lv].sets)for(let n=0;n<N;n++){const s=G.make(rnd,lv,set);scenes++;const tag='L'+lv+' '+set;if(!s)return {bad:['no scene '+tag]};const R=s.R;
        if(s.n!==G.LEVELS[lv].n)B(tag+' n');if(new Set(s.people.map(x=>x.look.id)).size!==s.n)B(tag+' same person twice');
        const rs=[R.center,R.leave,R.tense,R.out,...(R.pair||[])].filter(x=>x>=0);if(new Set(rs).size!==rs.length)B(tag+' two roles');
        for(let i=0;i<s.n;i++){if(i!==R.center&&i!==R.leave&&Math.sign(s.foot(i))!==Math.sign(R.center-i))B(tag+' feet');if(i===R.leave&&Math.sign(s.foot(i))!==(i===0?-1:1))B(tag+' leave feet')}
        if(s.seen.some((x,i)=>i!==R.center&&x>=s.seen[R.center]))B(tag+' centre');if(s.talk.some((x,i)=>i!==s.main&&x*1.3>s.talk[s.main]+1e-6))B(tag+' longest');if(s.turns.some((x,i)=>i&&x.who===s.turns[i-1].who))B(tag+' twice in a row');if(s.dur<8||s.dur>30)B(tag+' time '+s.dur);
        const seen=Array.from({length:s.n},()=>({}));for(let t=0;t<s.dur;t+=0.25)for(let i=0;i<s.n;i++){const p=s.pose(i,t);if(!num(p))B(tag+' number '+i+' '+t);for(const k of ['A','B']){(seen[i][p[k+'_k']]??=[]).push(t)}if(R.out>=0&&i!==R.out&&s.target(i,t)===R.out)B(tag+' looked at the one left out');const sp=s.speaker(t);if(s.target(i,t)===i)B(tag+' looks at self')}
        const has=(k)=>seen.map((x,i)=>x[k]?i:-1).filter(i=>i>=0);const Q=G.ask(s);minQ=Math.min(minQ,Q.length);if(Q.length<G.LEVELS[lv].q)B(tag+' too few questions '+Q.length);if(new Set(Q.map(x=>x.id)).size!==Q.length)B(tag+' same question');
        for(const x of Q){q0[x.id]=(q0[x.id]||0)+1;for(const y of [...x.q,...x.why])if(/undefined|NaN|\\[object/.test(y))B(tag+' text '+y);if(!x.pair&&!(x.a>=0&&x.a<s.n))B(tag+' answer '+x.id);if(!(x.t[0]>=0&&x.t[1]<=s.dur+1e-6&&x.t[1]>x.t[0]))B(tag+' replay '+x.id+x.t);if(x.only&&!x.only.includes(x.a))B(tag+' only');
          for(const [id,k] of [['neck','neck'],['watch','watch'],['phone','phone'],['glass','glass']])if(x.id===id){const l=has(k);if(l.length!==1||l[0]!==x.a)B(tag+' '+id+' seen at '+l+' says '+x.a)}
          if(x.id==='quiet'&&s.turns.some(t=>t.who===x.a))B(tag+' quiet');}
        for(const a of s.acts){const m=a.at+a.len/2;if(s.speaker(m)!==a.by)B(tag+' act not in the turn');if(s.speaker(m)===a.who)B(tag+' act while speaking')}
      }
      const tr={};let fl=0;for(let lv=1;lv<=4;lv++)for(const w of ['yes','polite','no','open'])for(let n=0;n<N;n++){const s=F.script(rnd,lv,w);fl++;const tag='F'+lv+w;const y=s.seen.filter(e=>e.s.g==='y').length+(s.tr.step===0),d=s.seen.filter(e=>e.s.g==='n').length+(s.tr.step===1);tr[w]=tr[w]||{y:[99,0],n:[99,0],dur:[99,0]};const m=tr[w];m.y=[Math.min(m.y[0],y),Math.max(m.y[1],y)];m.n=[Math.min(m.n[0],d),Math.max(m.n[1],d)];m.dur=[Math.min(m.dur[0],s.dur),Math.max(m.dur[1],s.dur)];
        if(w==='yes'&&(y<3||d))B(tag+' '+y+d);if(w==='no'&&(d<3||y))B(tag+' '+s.ids);if(w==='polite'&&(y||d<2))B(tag+' '+s.ids);if(w==='open'&&(y!==1||d))B(tag+' '+s.ids);if(new Set(s.ids).size!==s.ids.length)B(tag+' twice '+s.ids);for(let i=1;i<s.ev.length;i++){const a=s.ev[i-1],c=s.ev[i];if(c.at<a.at||(a.s&&c.at<a.at+a.len-1e-6))B(tag+' overlap')}
        const un=F.SG.filter(x=>!s.ids.includes(x.id)&&!F.near(s).includes(x.id));if(un.length<4)B(tag+' few wrong answers '+un.length);for(let t=0;t<s.dur;t+=0.2)if(!num(F.at(s,t)))B(tag+' number')}
      return {scenes,fl,bad,n:cnt.bad||0,q0,minQ,tr}}""",int(sys.argv[1]) if len(sys.argv)>1 else 150)
    print(json.dumps(r,ensure_ascii=False)[:2500]); b.close()
if errs: print(errs[:3])
sys.exit(1 if r.get('n') or r['bad'] or errs else 0)
