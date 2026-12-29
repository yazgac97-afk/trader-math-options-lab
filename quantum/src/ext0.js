globalThis.QZF=x=>String(x).replace(/[İIı]/g,"i").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i"),String.prototype.qzl=function(){return QZF(this)},
/* Puts the Turkish lessons in place before anything reads them. The walk is the same as in tools/walk.py. */
globalThis.QZLANG=(()=>{let g="en";try{let e=localStorage.getItem("quantum-zero-1");!e&&globalThis.tmDesk&&(e=globalThis.tmDesk.load());g=e&&JSON.parse(e).set?.lang||(/^tr/i.test(navigator.language)?"tr":"en")}catch{}
const UI=new Set(["Formula","Key idea","Common mistake","Learn it by heart","Where you meet it","Memory hook"]),SK=new Set(["t","k","l","id","n","al","v","i","a","lab","set","any","near","wi","lv"]),
walk=(o,f)=>{if(Array.isArray(o))o.forEach((v,i)=>typeof v==="string"?f(o,i,v):v&&typeof v==="object"&&walk(v,f));else if(o){let t=o.t;if(t==="math"||t==="tiles")return;for(const k of Object.keys(o)){let v=o[k];if(SK.has(k)&&!(k==="i"&&Array.isArray(v)))continue;if(typeof v==="string"){if(!(k==="title"&&UI.has(v)))f(o,k,v)}else if(t==="memo"&&k==="rows")v.forEach(r=>f(r,1,r[1]));else if(v&&typeof v==="object")walk(v,f)}}};
globalThis.QZEN={};const tr=Xo.tr||{l:{},b:{}};globalThis.QZTRN=new Set(Object.keys(tr.l));
for(const b of Xo.books)for(const s of b.sections)for(const l of s.lessons)QZEN[l.id]=l.title;
if(g==="tr"){for(const b of Xo.books){let t=tr.b[b.id];t&&([b.title,b.desc[0],b.desc[1]]=t);b.sections.forEach((s,i)=>{let t=tr.b[b.id+":"+i];t&&([s.title,s.sum]=t);for(const l of s.lessons){let q=tr.l[l.id];if(!q)continue;let n=0,p={};for(const k of["title","sum","b","ex","quiz"])k in l&&(p[k]=l[k]);walk(p,(o,k)=>{let y=q[n++];if(y!=null)o[k]=y});l.title=p.title;l.sum=p.sum}})}
if(tr.books){let n=0,q=tr.books;for(const b of Xo.books){if(tr.b[b.id])continue;b.title=q[n++];b.desc=[q[n++],q[n++]];for(const s of b.sections){if(tr.b[b.id+":"+b.sections.indexOf(s)])continue;s.title=q[n++];s.sum=q[n++]}}}
if(tr.symbols)Xo.symbols.forEach((s,i)=>{let r=tr.symbols[i]?.split(" | ");r&&([s.g,s.say,s.x,s.p]=r.map((x,j)=>x||[s.g,s.say,s.x,s.p][j]))})}
delete Xo.tr;return g})()
