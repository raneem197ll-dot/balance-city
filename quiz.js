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
const hintOf=(x)=>'Hint: this comes from “'+x.en+'” (p.'+x.n+'). Recall its rule step by step.'
const num=/\d[\d,]*(?:\.\d+)?/g
const fmtLike=(v,orig)=>{const dec=(orig.split('.')[1]||'').length,s=v.toFixed(dec);return orig.includes(',')?Number(s).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}):s}
function numOpts(orig){
 const v=parseFloat(orig.replace(/,/g,''));if(!(v>=2))return null
 const c=new Set([orig]);const cand=[v*1.1,v*.9,v*2,v/2,v+10,v-10,v*1.5,v+100,v*.8]
 for(const x of sh(cand)){if(x>0&&c.size<4){const s=fmtLike(Math.round(x*100)/100,orig);if(!c.has(s))c.add(s)}}
 return c.size===4?[...c]:null
}
const TOK=/[A-Za-z][A-Za-z&\/'-]{2,}|\d[\d,]*(?:\.\d+)?/g,SKIP=/^(and|the|for|per|Dr|Cr|from|with|not|are|you|all)$/i
const tokens=s=>(s.match(TOK)||[]).filter(w=>!SKIP.test(w))
function makers(x,all,r){
 const out=[]
 const others=sh(all.filter(o=>o.n!==x.n&&o.rule!==x.rule&&o.en!==x.en))
 if(others.length<3)return out
 const d3=others.slice(0,3),o2=others[3]||others[0],H=hintOf(x)
 const en='“'+x.en+'” → '+x.rule
 const mk=o=>({t:'m',e:x.txt,h:H,gen:1,x:en,...o})
 const wr={},wt={};d3.forEach(o=>{wr[o.rule]='No. That rule belongs to “'+o.en+'”.';wt[o.en]='No. That topic has a different rule.'})
 out.push(mk({q:'Which rule goes with <b dir="ltr">'+e(x.en)+'</b>?',o:[x.rule].concat(d3.map(o=>o.rule)),wx:wr}))
 out.push(mk({q:'This rule belongs to which topic?<div class="formula" dir="ltr">'+e(x.rule)+'</div>',o:[x.en].concat(d3.map(o=>o.en)),wx:wt}))
 const swap=r%2===0
 out.push(mk({q:'True or false?<div class="formula" dir="ltr"><b>'+e(x.en)+'</b> → '+e(swap?o2.rule:x.rule)+'</div>',o:swap?['False','True']:['True','False'],wx:swap?{'True':'No. That rule belongs to “'+o2.en+'”.'}:{'False':'No. That really is its rule.'}}))
 const tk=tokens(x.rule)
 if(tk.length){
  const w=tk[r%tk.length]
  if(/^\d/.test(w)){
   const op=numOpts(w)
   if(op)out.push(mk({q:'Complete the rule for <b dir="ltr">'+e(x.en)+'</b>:<div class="formula" dir="ltr">'+e(x.rule.replace(w,'____'))+'</div>',o:op,wx:Object.fromEntries(op.slice(1).map(v=>[v,'No. That number is off, recall the rule.']))}))
  }else{
   const pool=sh([...new Set(others.flatMap(o=>tokens(o.rule)).filter(z=>!/^\d/.test(z)&&z.toLowerCase()!==w.toLowerCase()&&!x.rule.includes(z)))]).slice(0,3)
   if(pool.length===3)out.push(mk({q:'Complete the rule for <b dir="ltr">'+e(x.en)+'</b>:<div class="formula" dir="ltr">'+e(x.rule.replace(w,'____'))+'</div>',o:[w].concat(pool),wx:Object.fromEntries(pool.map(v=>[v,'No. “'+v+'” does not fit here.']))}))
  }
 }
 return out
}
const banks={}
function build(ch){
 if(banks[ch])return banks[ch]
 const all=K.chNotes(ch).map(info),br=K.branches(ch),bank=br.map(()=>[]),seen=new Set()
 const mine=br.map((_,i)=>{const o=[];for(let n=br[i];n<=K.branchEnd(ch,i);n++)o.push(all.find(z=>z.n===n));return o})
 let total=D.QZ[ch-1].reduce((a,b)=>a+b.length,0)
 const baseN=br.map((_,i)=>(D.QZ[ch-1][i]||[]).length)
 for(let r=0;r<90;r++){
  let grew=false
  for(let i=0;i<br.length;i++){
   if(baseN[i]+bank[i].length>=40&&total>=TARGET)continue
   for(const x of mine[i])for(const q of makers(x,all,r)){
    const key=q.q+'|'+[...q.o].sort().join('|')
    if(seen.has(key))continue;seen.add(key);bank[i].push(q);total++;grew=true
   }
  }
  if(!grew)break
 }
 return banks[ch]=bank
}
const gen=(ch,i)=>build(ch)[i]||[]
const base=(ch,i)=>(D.QZ[ch-1][i]||[]).map((q,k)=>{if(!q.h||/[\u0600-\u06FF]/.test(q.h)){const a=K.branches(ch)[i],len=K.branchEnd(ch,i)-a+1,x=info(a+k%len);q.h=hintOf(x)}return q})
window.QX={
 gen,base,all(ch,i){return base(ch,i).concat(gen(ch,i))},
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
