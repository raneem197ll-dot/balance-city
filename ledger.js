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
function scale(){
 const dr=R.reduce((s,r)=>s+(r.side==='Dr'?+String(r.amt).replace(/,/g,'')||0:0),0),cr=R.reduce((s,r)=>s+(r.side==='Cr'?+String(r.amt).replace(/,/g,'')||0:0),0)
 const mx=Math.max(dr,cr,1),tilt=Math.max(-14,Math.min(14,(dr-cr)/mx*14)),ok=dr>0&&dr===cr
 if(ok&&!scale.was){setTimeout(()=>LN.sfx('bell'),60)}scale.was=ok
 return '<div class="scale'+(ok?' bal':'')+'"><div class="beam" style="transform:rotate('+(-tilt)+'deg)"><span class="pan l"><b>Dr</b>'+fmt(dr)+'</span><i></i><span class="pan r"><b>Cr</b>'+fmt(cr)+'</span></div><div class="post"></div><small>'+(ok?'متوازن! اليمين مثل اليسار':dr||cr?'الميزان مايل، قارني الجانبين':'ضعي المبالغ على الميزان')+'</small></div>'
}
function draw(){
 const host=document.getElementById('lg');if(!host)return
 const m=current(),names=[...document.getElementById('a0').options].map(o=>o.textContent).filter(x=>x&&x!=='Account…')
 const pair=m.final?m.pair:m.tx.length===4
 host.innerHTML=R.map((r,i)=>(pair&&i%2===0?'<h4 class="en">قيد '+(i/2+1)+'</h4>':'')+
  '<div class="ln'+(r.side?' '+r.side.toLowerCase():'')+(open===i?' open':'')+'"><div class="lt"><b>'+(i+1)+'</b><button class="acc'+(r.acct?' on':'')+'" onclick="LG.open('+i+')" dir="ltr">'+(r.acct?esc(r.acct):'اختاري الحساب')+'</button></div>'+
  '<div class="lt2"><div class="sd"><button class="'+(r.side==='Dr'?'on dr':'')+'" onclick="LG.side('+i+',\'Dr\')">Dr مدين</button><button class="'+(r.side==='Cr'?'on cr':'')+'" onclick="LG.side('+i+',\'Cr\')">Cr دائن</button></div>'+
  '<input class="am" inputmode="decimal" dir="ltr" placeholder="المبلغ" value="'+esc(r.amt)+'" oninput="LG.amt('+i+',this.value)" aria-label="مبلغ السطر '+(i+1)+'"></div>'+
  (amts.length?'<div class="tags">'+amts.map(a=>'<button onclick="LG.tag('+i+','+a+')">$'+fmt(a)+'</button>').join('')+'</div>':'')+
  (open===i?'<div class="shelf"><input class="srch" placeholder="دوّري على حساب" dir="ltr" value="'+esc(q)+'" oninput="LG.find(this.value)"><div class="cl">'+names.filter(n=>!q||n.toLowerCase().includes(q.toLowerCase())).map(n=>'<button class="'+(r.acct===n?'on':'')+'" onclick="LG.pick('+i+',\''+esc(n).replace(/'/g,'&#39;')+'\')" dir="ltr">'+esc(n)+'</button>').join('')+'</div></div>':'')+'</div>').join('')+scale()
}
function enhance(){
 const m=current(),table=document.querySelector('.entries');if(!table||document.getElementById('lg'))return
 R=m.tx.map((_,i)=>({acct:'',side:'',amt:''}));open=-1;q=''
 const seen=new Set();(m.en.match(/\$[\d,.]*\d/g)||[]).forEach(x=>{const v=+x.slice(1).replace(/,/g,'');if(v)seen.add(v)})
 amts=[...seen].slice(0,6)
 const host=document.createElement('div');host.id='lg'
 table.parentNode.insertBefore(host,table);table.classList.add('inkTable')
 const h3=table.previousElementSibling;if(h3&&h3.tagName==='H3')h3.textContent='دفتر اليومية · ركّبي القيد'
 draw()
}
window.LG={
 open(i){open=open===i?-1:i;q='';draw()},
 find(v){q=v;const i=open;draw();const s=document.querySelector('.srch');if(s){s.focus();s.setSelectionRange(v.length,v.length)}},
 pick(i,n){R[i].acct=n;open=-1;q='';sync(i);draw();LN.sfx('pick')},
 side(i,s){R[i].side=R[i].side===s?'':s;sync(i);draw();LN.sfx('tap')},
 amt(i,v){R[i].amt=v;sync(i);const sc=document.querySelector('.scale');if(sc)sc.outerHTML=scale()},
 tag(i,a){R[i].amt=String(a);sync(i);draw();LN.sfx('coin')}
}
window.workstation=function(){
 const r=base.apply(this,arguments)
 try{if(phase==='post'||phase==='number'){LN.sfx('whoosh');setTimeout(()=>LN.sfx('stamp'),780)}}catch{}
 try{if(phase==='post')enhance()}catch(e){console.warn('ledger',e)}
 return r
}
})()
