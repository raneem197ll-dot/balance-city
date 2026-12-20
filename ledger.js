// Ledger board: replaces the bare Account / Debit / Credit table with tappable lines, an account shelf,
// amount tags lifted from the receipt, and a balance scale. The original hidden inputs (#a{i} #d{i} #c{i})
// stay in the page and are kept in sync, so check() and post() work unchanged.
(()=>{
const base=window.workstation
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
let R=[],open=-1,amts=[],q=''
const fmt=n=>Number(n).toLocaleString('en-US')
function sync(i){
 const r=R[i],a=document.getElementById('a'+i),d=document.getElementById('d'+i),c=document.getElementById('c'+i)
 if(!a)return
 a.value=r.acct||'';d.value=r.side==='Dr'?r.amt:'';c.value=r.side==='Cr'?r.amt:''
 try{totals()}catch{}
}
const amountOf=v=>Number(String(v).replace(/[٠-٩]/g,a=>a.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/[,،٬ $]/g,''))
function guide(){
 const coach=document.getElementById('coach')
 if(!coach)return
 const i=R.findIndex(r=>!r.acct||!r.side||!(amountOf(r.amt)>0))
 const r=R[i],slot=!r?'footer .gold':!r.acct?'.acc':!r.side?'.sd':'.am'
 const dr=R.reduce((a,r)=>a+(r.side==='Dr'?amountOf(r.amt)||0:0),0),cr=R.reduce((a,r)=>a+(r.side==='Cr'?amountOf(r.amt)||0:0),0)
 coach.querySelector('b').textContent=i<0?dr===cr?'توازن القيد! راجعي أسماء الحسابات واضغطي «اعتمدي القيد».':'فيه فرق '+fmt(Math.abs(dr-cr))+'، راجعي المبلغ والجهة.':'السطر '+(i+1)+' من '+R.length+' · '+(!r.acct?(open===i?'اختاري اسم الحساب من القائمة تحت.':'اضغطي «اختاري الحساب» وحددي وش تغيّر.'):!r.side?'الحين اختاري Debit أو Credit للحساب.':'اكتبي المبلغ أو اضغطي قيمته من الفاتورة.')
 const lines=document.querySelectorAll('#lg .ln')
 document.querySelectorAll('.lightUp').forEach(el=>el.classList.remove('lightUp'))
 if(r)lines[i]?.querySelector(slot)?.classList.add('lightUp')
 else if(dr===cr)coach.parentElement.querySelector(slot)?.classList.add('lightUp')
}
function explain(){
 const m=current(),ex=document.getElementById('coachTip')
 if(ex.innerHTML){ex.innerHTML='';return}
 coached=true;if(exam)markHelp()
 const known=R.map(r=>[r.acct,r.side,amountOf(r.amt)])
 const row=m.tx.find(([a,n])=>!known.some(([b,side,v])=>a===b&&side===(n>0?'Dr':'Cr')&&v===Math.abs(n)))||m.tx[0]
 const [account,amt]=row
 ex.innerHTML='<div>'+esc(m.hint||m.ar)+'</div><bdi dir="ltr">'+esc(account)+' · '+(amt>0?'Debit':'Credit')+' $'+fmt(Math.abs(amt))+'</bdi><div>قارني هذا السطر بالمستند. إذا اخترتي Debit هنا، لازم مجموع Credit يساويه بنهاية القيد.</div>'
}
function scale(){
 const dr=R.reduce((s,r)=>s+(r.side==='Dr'?amountOf(r.amt)||0:0),0),cr=R.reduce((s,r)=>s+(r.side==='Cr'?amountOf(r.amt)||0:0),0)
 const mx=Math.max(dr,cr,1),tilt=Math.max(-14,Math.min(14,(dr-cr)/mx*14)),ok=dr>0&&dr===cr
 if(ok&&!scale.was){setTimeout(()=>LN.sfx('bell'),60)}scale.was=ok
 return '<div class="scale'+(ok?' bal':'')+'"><div class="beam" style="transform:rotate('+(-tilt)+'deg)"><span class="pan l"><b>Dr</b>'+fmt(dr)+'</span><i></i><span class="pan r"><b>Cr</b>'+fmt(cr)+'</span></div><div class="post"></div><small>'+(ok?'متوازن! اليمين مثل اليسار':dr||cr?'الميزان مايل، قارني الجانبين':'ضعي المبالغ على الميزان')+'</small></div>'
}
function draw(){
 const tip=document.getElementById('coachTip');if(tip)tip.innerHTML=''
 const host=document.getElementById('lg');if(!host)return
 const m=current(),names=[...document.getElementById('a0').options].map(o=>o.textContent).filter(x=>x&&x!=='Account…')
 const pair=m.final?m.pair:m.tx.length===4
 host.innerHTML=R.map((r,i)=>(pair&&i%2===0?'<h4 class="en">قيد '+(i/2+1)+'</h4>':'')+
  '<div class="ln'+(r.side?' '+r.side.toLowerCase():'')+(open===i?' open':'')+'"><div class="lt"><b>'+(i+1)+'</b><button class="acc'+(r.acct?' on':'')+'" onclick="LG.open('+i+')" dir="ltr">'+(r.acct?esc(r.acct):'اختاري الحساب')+'</button></div>'+
  '<div class="lt2"><div class="sd"><button class="'+(r.side==='Dr'?'on dr':'')+'" onclick="LG.side('+i+',\'Dr\')">Debit</button><button class="'+(r.side==='Cr'?'on cr':'')+'" onclick="LG.side('+i+',\'Cr\')">Credit</button></div>'+
  '<input class="am" inputmode="decimal" dir="ltr" placeholder="المبلغ" value="'+esc(r.amt)+'" oninput="LG.amt('+i+',this.value)" aria-label="مبلغ السطر '+(i+1)+'"></div>'+
  (amts.length?'<div class="tags">'+amts.map(a=>'<button onclick="LG.tag('+i+','+a+')">$'+fmt(a)+'</button>').join('')+'</div>':'')+
  (open===i?'<div class="shelf"><input class="srch" placeholder="دوّري على حساب" dir="ltr" value="'+esc(q)+'" oninput="LG.find(this.value)"><div class="cl">'+names.filter(n=>!q||n.toLowerCase().includes(q.toLowerCase())).map(n=>'<button class="'+(r.acct===n?'on':'')+'" onclick="LG.pick('+i+',\''+esc(n).replace(/'/g,'&#39;')+'\')" dir="ltr">'+esc(n)+'</button>').join('')+'</div></div>':'')+'</div>').join('')+scale();guide()
}
function enhance(){
 const m=current(),table=document.querySelector('.entries');if(!table||document.getElementById('lg'))return
 R=m.tx.map((_,i)=>({acct:'',side:'',amt:''}));open=-1;q=''
 const seen=new Set();(m.en.match(/\$[\d,.]*\d/g)||[]).forEach(x=>{const v=+x.slice(1).replace(/,/g,'');if(v)seen.add(v)})
 amts=[...seen].slice(0,6)
 const host=document.createElement('div');host.id='lg'
 table.parentNode.insertBefore(host,table);table.classList.add('inkTable')
 host.insertAdjacentHTML('beforebegin','<div id="coach" dir="rtl"><b aria-live="polite"></b><button type="button" onclick="LG.explain()">ساعديني بسطر</button><div id="coachTip"></div></div>')
 const h3=host.previousElementSibling.previousElementSibling;if(h3&&h3.tagName==='H3')h3.textContent='General Journal · ركّبي القيد'
 draw()
}
window.LG={explain,
 open(i){open=open===i?-1:i;q='';draw();document.querySelector('#lg .shelf')?.scrollIntoView({block:'nearest'})},
 find(v){q=v;const i=open;draw();const s=document.querySelector('.srch');if(s){s.focus();s.setSelectionRange(v.length,v.length)}},
 pick(i,n){R[i].acct=n;open=-1;q='';sync(i);draw();LN.sfx('pick');document.querySelectorAll('#lg .ln')[i]?.scrollIntoView({block:'nearest'})},
 side(i,s){R[i].side=R[i].side===s?'':s;sync(i);draw();LN.sfx('tap')},
 amt(i,v){R[i].amt=v;sync(i);const sc=document.querySelector('.scale');if(sc)sc.outerHTML=scale();guide()},
 tag(i,a){R[i].amt=String(a);sync(i);draw();LN.sfx('coin')}
}
window.workstation=function(){
 const r=base.apply(this,arguments)
 try{if(phase==='post'||phase==='number'){LN.sfx('whoosh');setTimeout(()=>LN.sfx('stamp'),780)}}catch{}
 try{if(phase==='post')enhance()}catch(e){console.warn('ledger',e)}
 return r
}
})()
