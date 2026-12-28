"""data + base + src -> out/app (the folder that goes into app.asar)"""
import json,shutil,os
R=__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))+'/';V='1.1.0';s=open(R+'base/app.tpl.js',encoding='utf8').read();d=json.load(open(R+'data/course.json'))
L={l['id']:l for b in d['books'] for x in b['sections'] for l in x['lessons']}
for i in('qm-5.2','atom-1.3','cosmos-2.2'):
    b=L[i]['b'];k=max(j for j,x in enumerate(b) if x['t']=='chart');b.insert(k+1,{'t':'chart','i':1})
def sub(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
sub('/*@DATA@*/',json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/'))
sub('settings:rw}[e]||Po)()','settings:rw,...QZX}[e]||Po)()')
sub('card:`q:${d.id}:${w}`,i:w}))),i=a?null','card:`q:${d.id}:${w}`,i:w}))).concat(a?[]:QZG(n,s?null:+t)),i=a?null')
sub('p("small",{},v("Picture")),l.p)','p("small",{},v("Picture")),p("span",{},l.p),p("i",{html:QZP(h)}).firstChild)')
sub('p("p",{class:"pcx"},h.sym.p)','p("p",{html:QZP(es.indexOf(h.sym))}),p("p",{class:"pcx"},h.sym.p)')
sub('p("td",{html:ce(!n[s]||n[s]==="-"?"":n[s])})','p("td",{html:ce(!n[s]||n[s]==="-"?"":n[s])+(s?"":QZS(n[0]))})')
e=open(R+'src/ext.js',encoding='utf8').read().replace('/*@PICS@*/[]',open(R+'data/pics.json',encoding='utf8').read())
sub('gd();bd();iw();Promise',e+'\ngd();bd();iw();Promise')
print('version strings',s.count('"1.0.0"'));sub('"1.0.0"',f'"{V}"',s.count('"1.0.0"'))
o=R+'out/app';shutil.rmtree(o,ignore_errors=True);shutil.copytree(R+'base',o,ignore=shutil.ignore_patterns('app.tpl.js'))
open(o+'/www/app.js','w',encoding='utf8').write(s);open(o+'/www/app.css','a',encoding='utf8').write(open(R+'src/ext.css',encoding='utf8').read())
p=json.load(open(o+'/package.json'));p['version']=V;json.dump(p,open(o+'/package.json','w'))
