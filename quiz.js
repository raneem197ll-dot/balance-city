// Question bank. Hand-written questions plus many auto-built ones for every note in the file:
// term -> rule, rule -> term, true/false, statement matching, odd-one-out, fill the missing word, fill the missing number.
// Every question has a hint and a reason for each wrong pick. Each chapter gets 200+ questions.
(()=>{
const K=window.LK,D=window.LD
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const e=K.esc,TARGET=220
const sents=t=>strip(t).split(/(?<=[.؟!؛])\s+/).map(s=>s.trim()).filter(s=>s.length>16)
const info=n=>{const x=K.noteOf(n);return {n,en:strip(x[1]),rule:strip(x[3]),txt:x[2],ss:sents(x[2])}}
const hintOf=(x,k)=>'تلميح: '+(x.ss[k%Math.max(1,x.ss.length)]||strip(x.txt)).split(/[،,]/)[0].slice(0,60)+'…'
const num=/\d[\d,]*(?:\.\d+)?/g
const fmtLike=(v,orig)=>{const dec=(orig.split('.')[1]||'').length,s=v.toFixed(dec);return orig.includes(',')?Number(s).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}):s}
function numOpts(orig){
 const v=parseFloat(orig.replace(/,/g,''));if(!(v>=2))return null
 const c=new Set([orig]);const cand=[v*1.1,v*.9,v*2,v/2,v+10,v-10,v*1.5,v+100,v*.8]
 for(const x of sh(cand)){if(x>0&&c.size<4){const s=fmtLike(Math.round(x*100)/100,orig);if(!c.has(s))c.add(s)}}
 return c.size===4?[...c]:null
}
function makers(x,all,r){
 const out=[]
 const others=sh(all.filter(o=>o.n!==x.n&&o.rule!==x.rule&&o.en!==x.en))
 if(others.length<3)return out
 const d3=others.slice(0,3),o2=others[3]||others[0]
 const H=hintOf(x,r)
 const mk=o=>({t:'m',e:x.txt,h:H,gen:1,...o})
 const wxr={},wxt={};d3.forEach(o=>{wxr[o.rule]='هذي قاعدة «'+o.en+'» مو «'+x.en+'».';wxt[o.en]='لا، هذا عنوان نقطة ثانية. القاعدة تخص «'+x.en+'».'})
 out.push(mk({q:'Which rule goes with <b dir="ltr">'+e(x.en)+'</b>?',o:[x.rule].concat(d3.map(o=>o.rule)),wx:wxr}))
 out.push(mk({q:'This rule belongs to which topic?<div class="formula" dir="ltr">'+e(x.rule)+'</div>',o:[x.en].concat(d3.map(o=>o.en)),wx:wxt}))
 const swap=r%2===0
 out.push(mk({q:'True or false?<div class="formula" dir="ltr"><b>'+e(x.en)+'</b> → '+e(swap?o2.rule:x.rule)+'</div>',o:swap?['False','True']:['True','False'],wx:swap?{'True':'لا، هذي قاعدة «'+o2.en+'». قاعدة «'+x.en+'»: '+x.rule}:{'False':'لا، هذي فعلًا قاعدته.'}}))
 // statements from the note text
 const s=x.ss[r%Math.max(1,x.ss.length)]
 if(s){
  const ds=sh(others.flatMap(o=>o.ss.map(z=>[z,o.en]))).slice(0,3)
  if(ds.length===3){
   const wx={};ds.forEach(([z,en])=>wx[z]='هذي الجملة من نقطة «'+en+'».')
   out.push(mk({q:'Which statement is about <b dir="ltr">'+e(x.en)+'</b>?',o:[s].concat(ds.map(z=>z[0])),wx}))
   const od=ds[0]
   if(x.ss.length>=3)out.push(mk({q:'Which statement is <b>not</b> about <b dir="ltr">'+e(x.en)+'</b>?',o:[od[0]].concat(sh(x.ss).slice(0,3)),wx:Object.fromEntries(x.ss.map(z=>[z,'هذي من نقطة «'+x.en+'» نفسها.']))}))
   const tf=r%2===1
   out.push(mk({q:'True or false? About <b dir="ltr">'+e(x.en)+'</b>:<div class="formula">'+e(tf?od[0]:s)+'</div>',o:tf?['False','True']:['True','False'],wx:tf?{'True':'لا، هذي الجملة من نقطة «'+od[1]+'».'}:{'False':'لا، هذي فعلًا من نقطته.'}}))
  }
  // missing number in the statement
  const ns=s.match(num)||[]
  const pick=ns.filter(z=>z.replace(/\D/g,'').length>=2)[r%Math.max(1,ns.length)]||ns.find(z=>parseFloat(z.replace(/,/g,''))>=2)
  if(pick){const op=numOpts(pick);if(op)out.push(mk({q:'Fill the missing number:<div class="formula">'+e(s.replace(pick,'____'))+'</div>',o:op,wx:Object.fromEntries(op.slice(1).map(v=>[v,'لا، الرقم الصح في الشرح: '+pick]))}))}
 }
 // missing number / word in the rule
 const rn=(x.rule.match(num)||[]).filter(z=>parseFloat(z.replace(/,/g,''))>=2)
 const p=rn[r%Math.max(1,rn.length)]
 if(p){const op=numOpts(p);if(op)out.push(mk({q:'Complete the rule:<div class="formula" dir="ltr">'+e(x.rule.replace(p,'____'))+'</div>',o:op,wx:Object.fromEntries(op.slice(1).map(v=>[v,'لا، القاعدة فيها '+p+'.']))}))}
 const words=(x.rule.match(/[A-Za-z][A-Za-z&/]{2,}/g)||[]).filter(w=>!/^(and|the|for|per|Dr|Cr)$/i.test(w))
 const w=words[r%Math.max(1,words.length)]
 if(w){
  const pool=sh([...new Set(others.flatMap(o=>(o.rule.match(/[A-Za-z][A-Za-z&/]{2,}/g)||[])).filter(z=>z.toLowerCase()!==w.toLowerCase()&&!x.rule.includes(z)))]).slice(0,3)
  if(pool.length===3)out.push(mk({q:'Complete the rule for <b dir="ltr">'+e(x.en)+'</b>:<div class="formula" dir="ltr">'+e(x.rule.replace(w,'____'))+'</div>',o:[w].concat(pool),wx:Object.fromEntries(pool.map(v=>[v,'لا، «'+v+'» ما تدخل هنا. الصح: '+w]))}))
 }
 return out
}
const banks={}
function build(ch){
 if(banks[ch])return banks[ch]
 const all=K.chNotes(ch).map(info),br=K.branches(ch),bank=br.map(()=>[]),seen=new Set()
 const mine=br.map((_,i)=>{const o=[];for(let n=br[i];n<=K.branchEnd(ch,i);n++)o.push(all.find(z=>z.n===n));return o})
 let total=D.QZ[ch-1].reduce((a,b)=>a+b.length,0)
 for(let r=0;r<12&&total<TARGET;r++){
  for(let i=0;i<br.length&&total<TARGET+10;i++)for(const x of mine[i])for(const q of makers(x,all,r)){
   const key=q.q+'|'+[...q.o].sort().join('|')
   if(seen.has(key))continue;seen.add(key);bank[i].push(q);total++
  }
 }
 return banks[ch]=bank
}
const gen=(ch,i)=>build(ch)[i]||[]
const base=(ch,i)=>(D.QZ[ch-1][i]||[]).map((q,k)=>{if(!q.h){const a=K.branches(ch)[i],len=K.branchEnd(ch,i)-a+1,x=info(a+k%len);q.h=hintOf(x,k)}return q})
window.QX={
 gen,base,
 count(ch){return D.QZ[ch-1].reduce((a,b)=>a+b.length,0)+build(ch).reduce((a,b)=>a+b.length,0)},
 pick(ch,i,n=10){const b=base(ch,i);return b.concat(sh(gen(ch,i)).slice(0,Math.max(0,n-b.length)))},
 exam(ch,n=20){
  const a=K.branches(ch),pool=[]
  a.forEach((_,i)=>{pool.push(...sh(base(ch,i).concat(gen(ch,i))).slice(0,Math.ceil(n/a.length)+1))})
  return sh(pool).slice(0,n)
 },
 total(){let t=0;for(let c=1;c<=9;c++)t+=this.count(c);return t}
}
})()
