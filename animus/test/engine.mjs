import * as Q from '/tmp/an_q.mjs'; let n=0,bad=[]; const ok=(c,m)=>{n++;if(!c)bad.push(m)}; globalThis.localStorage||=undefined;
const chk=(k)=>{for(let i=0;i<6;i++){const q=Q.build(k); ok(q,k); if(!q)return; ok(q.opts.length>=3,k+' opts '+q.opts.length); ok(q.a>=0&&q.a<q.opts.length,k+' a'); const t=q.opts.map(o=>q.pics?o.id:o[0]); ok(new Set(t).size===t.length,k+' dup '); const u=q.opts.map(o=>q.pics?o.id:o[1]); ok(new Set(u).size===u.length,k+' duptr'); ok(q.q&&q.q[0]&&q.q[1]&&q.why[0]&&q.why[1],k+' text');}};
for(const r of Q.REG){ok(r.s.length>=4,r.id);for(const s of r.s){ok(s.f.length===6,s.id+' lines '+s.f.length);ok(Q.tone(s.id),'tone '+s.id);s.f.forEach((p,i)=>ok(p[0]&&p[1],s.id+i));}}
for(const l of Q.LES){ok(l.lead&&l.drill&&l.lim&&l.p.length>=4,l.id);l.p.forEach(p=>ok(p.t[0]&&p.t[1]&&p.x[0]&&p.x[1],l.id));}
for(const s of Q.SC){ok(s.o.length===4&&s.q&&s.why,'sc'+s.id);s.r.forEach(r=>ok(Q.reg(r),'reg '+r));}
const names=Object.values(Q.SIG).map(s=>s.n[0]);ok(new Set(names).size===names.length,'names');
Q.CLEAR.forEach(id=>ok(Q.build('s:'+id+':f'),'fig '+id));
let c=0;for(const u of Q.UN){const ks=Q.keysOf(u.id);c+=ks.length;ok(ks.length>=8,u.id+ks.length);ks.forEach(chk);} Q.SCK.forEach(chk);Q.libKeys().forEach(chk);
ok(new Set(Q.ORDER).size===Q.ORDER.length&&Q.ORDER.length===Q.UN.length&&Q.ORDER.every(x=>Q.unit(x)),'order '+Q.ORDER.length+' '+Q.UN.length);
console.log('signals',names.length,'lessons',Q.LES.length,'core questions',c,'scenes',Q.SC.length,'library',Q.libKeys().length,'checks',n,'bad',bad.length,bad.slice(0,20));process.exit(bad.length?1:0);
