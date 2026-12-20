// Question bank: the hand-written questions plus three auto-built questions for every note in the file
// (term -> rule, rule -> term, true/false). Each one carries a hint and a reason for the wrong picks.
(()=>{
const K=window.LK,D=window.LD
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const e=K.esc
const cache={}
function info(n){const x=K.noteOf(n);return {n,en:strip(x[1]),rule:strip(x[3]),txt:x[2]}}
const hintOf=t=>'تلميح: '+strip(t).split(/[.،؟!]/)[0].slice(0,70)+'…'
function gen(ch,i){
 const key=ch+'-'+i;if(cache[key])return cache[key]
 const all=K.chNotes(ch).map(info),mine=[];for(let n=K.branches(ch)[i];n<=K.branchEnd(ch,i);n++)mine.push(info(n))
 const out=[]
 for(const x of mine){
  const others=sh(all.filter(o=>o.n!==x.n&&o.rule!==x.rule&&o.en!==x.en))
  const d3=others.slice(0,3)
  if(d3.length<3)continue
  const wxr={},wxt={}
  d3.forEach(o=>{wxr[o.rule]='هذي قاعدة «'+o.en+'» مو «'+x.en+'».';wxt[o.en]='لا، هذا عنوان نقطة ثانية. القاعدة اللي فوق تخص «'+x.en+'».'})
  out.push({t:'m',q:'Which rule goes with <b dir="ltr">'+e(x.en)+'</b>?',o:[x.rule].concat(d3.map(o=>o.rule)),wx:wxr,e:x.txt,h:hintOf(x.txt),gen:1})
  out.push({t:'m',q:'This rule belongs to which topic?<div class="formula" dir="ltr">'+e(x.rule)+'</div>',o:[x.en].concat(d3.map(o=>o.en)),wx:wxt,e:x.txt,h:hintOf(x.txt),gen:1})
  const swap=Math.random()<.5,o2=others[3]||others[0]
  out.push({t:'m',q:'True or false?<div class="formula" dir="ltr"><b>'+e(x.en)+'</b> → '+e(swap?o2.rule:x.rule)+'</div>',o:swap?['False','True']:['True','False'],wx:swap?{'True':'لا، هذي قاعدة «'+o2.en+'». قاعدة «'+x.en+'»: '+x.rule}:{'False':'لا، هذي فعلًا قاعدته.'},e:x.txt,h:hintOf(x.txt),gen:1})
 }
 return cache[key]=out
}
const base=(ch,i)=>(D.QZ[ch-1][i]||[]).map((q,k)=>{if(!q.h){const m=K.branches(ch)[i]+k%Math.max(1,K.branchEnd(ch,i)-K.branches(ch)[i]+1);q.h='راجعي نقطة «'+strip(K.noteOf(m)[1])+'» في الدرس.'}return q})
window.QX={
 gen,
 pick(ch,i,n=8){const b=base(ch,i);return b.concat(sh(gen(ch,i)).slice(0,Math.max(0,n-b.length)))},
 exam(ch,n=15){
  const a=K.branches(ch),pool=[]
  a.forEach((_,i)=>{pool.push(...sh(base(ch,i).concat(gen(ch,i))).slice(0,Math.ceil(n/a.length)+1))})
  return sh(pool).slice(0,n)
 },
 total(){let t=0;for(let c=1;c<=9;c++)K.branches(c).forEach((_,i)=>{t+=base(c,i).length+gen(c,i).length});return t}
}
})()
