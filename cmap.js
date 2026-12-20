// Concept maps v2.
//  Big Picture : how the chapter's ideas connect (layered, colour-coded, fill the blanks).
//  Map    : every note of the chapter grouped by branch. Study mode (tap to open, tick when learned)
//                and Quiz mode (match each clue to its term).  Export builds a poster image.
(()=>{
const K=window.LK,{ic,esc,ar,fmt,shuffle,sfx,P,savep}=K
const COL=['#ffc94a','#f08a5d','#a7c957','#e56b8a','#5fc9a8','#e0a458','#c58bd9','#e8d3a0']
const D=window.LD,$q=(s,r=document)=>r.querySelector(s)
const BN=[["Who needs the information?", "Trust and standards", "When to record", "Business assumptions", "The company's balance", "Your first transactions", "Linking the statements", "The reports"], ["Source documents", "Left and right (Dr / Cr)", "Journal to ledger", "Buy and operate", "More than one account", "Paying in advance", "Balances to statements"], ["When do I record?", "Paid before use", "Before and after service", "Adjusted balances", "What gets zeroed?", "Four closing entries", "End of the cycle", "Short or long term"], ["Service or merchandiser?", "The buyer", "Freight and sales", "Discount or return?", "The profit ladder", "Periodic or perpetual?", "Periodic closing", "Net or gross?"], ["Who owns it?", "Item cost", "Oldest first (FIFO)", "Newest and average", "Turnover speed", "Periodic FIFO", "Periodic LIFO"], ["Responsibility and records", "Protection and risk", "Cash and the register", "A check's journey", "Petty cash", "Bank reconciliation", "Voucher review"], ["Customer ledger", "Cards and defaults", "Loss allowance", "The customer came back", "Estimates and interest", "Sell or pledge?"], ["What goes into cost?", "Straight line", "Units and declining", "Sale or disposal", "Natural resources", "Rights", "Goodwill and leases"], ["What do we owe?", "Tax and advances", "Principal and interest", "Between two years"]]
const bn=(ch,i)=>(BN[ch-1]||[])[i]||branchNames[ch-1][i]||'Chapter '+ch
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
P.fm=P.fm||{}
let C=null

function open(ch,tab){
 const M=D.CMAPS[ch-1],keep=C&&C.ch===ch
 C={ch,M,branch:keep?C.branch:0,note:keep?C.note:null,tab:tab||'compass',fill:keep?C.fill:{},sel:null,focus:null,flip:keep?C.flip:{},quiz:keep?C.quiz:false,q:keep?C.q:{},sel2:null,bank:keep?C.bank:null}
 if(P.cmaps[ch])M.hide.forEach(h=>C.fill[h]=h)
 if(!C.bank){C.bank=shuffle(M.hide)}
 K.view={name:'cmap',ch};render()
}
const memory=[
 ['Assets','−','Liabilities','=','Equity','كل اللي نملكه، اطرحي منه اللي علينا. الباقي حق الملّاك.'],
 ['Transaction','→','Journal','→','Ledger','ابدئي بالمستند، وبعد القيد رحّلي كل حساب لصفحته.'],
 ['Unadjusted','+','Adjustments','=','Adjusted','قبل ما تطلعين القوائم اسألي نفسك وش استهلكنا ووش استحقّ علينا.'],
 ['Net Sales','−','COGS','=','Gross Profit','المبيعات بعد المرتجعات والخصم أولًا. بعدها اطرحي تكلفة اللي بعتيه.'],
 ['Available cost','−','Ending Inventory','=','COGS','قسّمي نفس التكلفة بين اللي انباع واللي باقي على الرف.'],
 ['Adjusted bank','=','Adjusted books','✓','Cash','سوّي تعديلات البنك والدفاتر كل واحد لحاله. سجّلي قيود تعديلات الدفاتر فقط.'],
 ['Accounts Receivable','−','Allowance','=','Net A/R','هذا المبلغ المتوقع تحصيله. الشطب بطريقة Allowance ينقص الحسابين مع بعض.'],
 ['Asset cost','−','Accumulated Dep.','=','Book value','قارني قيمة البيع بالـ Book Value وقت البيع عشان تعرفين Gain أو Loss.'],
 ['Principal','×','Rate × Time','=','Interest','وحّدي وحدة الزمن مع المعدّل. في نهاية السنة احسبي الأيام اللي مرّت فقط.']
]
function head(){
 const {ch}=C
 return '<div class="mindTabs">'+[['compass','خريطة'],['full','التفاصيل'],['big','ركّبيها']].map(([k,t])=>'<button aria-pressed="'+(C.tab===k)+'" onclick="LN.cm.tab(\''+k+'\')">'+t+'</button>').join('')+'<button aria-label="تصدير الخريطة" onclick="LN.cm.exp()">'+ic('download',19)+'</button></div>'
}
function compass(){
 const ch=C.ch,branches=K.branches(ch),a=C.branch??0,notes=leaves(ch,a),n=notes.includes(C.note)?C.note:notes[0],col=COL[a],line=memory[ch-1]
 const [,en,txt,rule]=K.noteOf(n),labs=window.LABS.forPart(ch,a)
 const h=Math.ceil(branches.length/2)*69+18
 let wires='',nodes=''
 branches.forEach((_,i)=>{
  const y=43+69*Math.floor(i/2),side=i%2===0?1:-1,c=COL[i],ls=leaves(ch,i),passed=ls.every(x=>P.sum[x])
  wires+='<path d="M200 '+h/2+' C'+(200+side*25)+' '+h/2+' '+(200+side*17)+' '+y+' '+(200+side*55)+' '+y+'" fill="none" stroke="'+c+'" stroke-width="'+(a===i?4:2.2)+'" opacity="'+(a===i?1:.63)+'"/>'
  nodes+='<button class="mindBranch" aria-pressed="'+(a===i)+'" onclick="LN.cm.branch('+i+')" style="--ink:'+c+';top:'+y+'px;'+(side===1?'right':'left')+':0"><i>'+(passed?'✓':i+1)+'</i><span>'+esc(branchNames[ch-1][i])+'</span></button>'
 })
 const tags=notes.map(x=>'<button dir="ltr" aria-pressed="'+(x===n)+'" onclick="LN.cm.detail('+x+')">'+(P.sum[x]?'✓ ':'')+esc(K.noteOf(x)[1])+'</button>').join('')
 const count=K.chNotes(ch).filter(x=>P.sum[x]).length
 return '<div class="mindGrid"><section class="mindOverview"><div class="subject"><strong dir="ltr">'+chapters[ch-1]+'</strong><span>'+count+' / '+K.chNotes(ch).length+' فهمتيها</span></div>'+
  '<div class="memFlow" dir="ltr">'+line.slice(0,5).map((t,i)=>i%2?'<i>'+t+'</i>':'<b>'+t+'</b>').join('')+'</div><p>'+line[5]+'</p>'+
  '<div class="mindPaths" style="height:'+h+'px"><svg preserveAspectRatio="none" viewBox="0 0 400 '+h+'" aria-hidden="true">'+wires+'</svg><div class="orbit"><svg viewBox="-46 -61 92 77" aria-hidden="true">'+K.landmark(ch,true)+'</svg><b>CH '+ch+'</b></div>'+nodes+'</div>'+
  '<small>اختاري فرعًا لعرض أفكاره وتطبيقاته</small></section>'+
  '<section class="mindInspect" style="--ink:'+col+'"><div class="subhead"><b dir="ltr">'+(a+1)+' · '+esc(bn(ch,a))+'</b><small>ص '+n+'</small></div><div class="noteTags" dir="ltr">'+tags+'</div>'+
  '<div class="leafConnect"></div><h3 dir="ltr">'+esc(en)+'</h3><div class="benchFormula" dir="ltr">'+rule+'</div><p>'+txt+'</p>'+
  '<div class="inspectActions"><button aria-pressed="'+!!P.sum[n]+'" onclick="LN.cm.learn('+n+')">'+(P.sum[n]?'فهمتها ✓':'علّميها كمفهومة')+'</button><button onclick="LN.drill('+ch+','+a+')">تدرّبي على الفرع</button></div>'+
  (labs.length?'<div class="labLinks">'+labs.map(j=>'<button onclick="LABS.open('+ch+','+j+')">جرّبي بنفسك · <bdi>'+esc(LABS.all[ch-1][j].t)+'</bdi> ←</button>').join('')+'</div>':'')+
  '<div class="leafMove"><button '+(n===K.chNotes(ch)[0]?'disabled':'')+' onclick="LN.cm.detail('+(n-1)+')">السابقة</button><button onclick="LN.cm.open('+n+')">اشرحي لي</button>'+(n===K.chNotes(ch).at(-1)?'<button onclick="LN.quiz('+ch+')">اختبار الفصل</button>':'<button onclick="LN.cm.detail('+(n+1)+')">التالية ←</button>')+'</div></section></div>'
}
function render(){
 const body=head()+(C.tab==='big'?big():C.tab==='compass'?compass():full())
 K.shell('Concept Map',K.ISLANDS[C.ch-1][0]+' · '+K.ar(C.ch)+' / '+K.ar(9),body,'cmapv')
 if(document.getElementById('tree'))requestAnimationFrame(drawTree)
}
addEventListener('resize',()=>{if(C&&C.tab==='full'&&document.getElementById('tree'))drawTree()})

/* ---------- Big Picture ---------- */
function big(){
 const {ch,M}=C,layers=Math.max(...M.n.map(n=>n[3]))+1,by={}
 M.n.forEach(n=>(by[n[3]]=by[n[3]]||[]).push(n))
 const pos={};Object.keys(by).forEach(l=>by[l].forEach((n,k)=>pos[n[0]]=[(k+.5)/by[l].length*100,(+l+.5)/layers*100]))
 const tight=Math.max(...Object.values(by).map(x=>x.length))>=4,H=layers*(tight?118:108)
 const seen={},edges=M.e.map(([a,b,t],i)=>{
  const p=pos[a],q=pos[b],dy=(q[1]-p[1])*.5,c=COL[M.n.find(n=>n[0]===a)[3]%COL.length]
  return '<path class="ed" d="M'+p[0]+' '+p[1]+'C'+p[0]+' '+(p[1]+dy)+' '+q[0]+' '+(q[1]-dy)+' '+q[0]+' '+q[1]+'" style="stroke:'+c+';animation-delay:'+(i*.15)+'s"/>'
 }).join('')
 const labs=M.e.map(([a,b,t])=>{const p=pos[a],q=pos[b],k=b+t;if(seen[k]||(t==='يدخل'&&seen.in))return '';seen[k]=1;if(t==='يدخل')seen.in=1
  return '<span class="el" style="left:'+(p[0]*.5+q[0]*.5)+'%;top:'+(p[1]*.5+q[1]*.5)+'%">'+t+'</span>'}).join('')
 const left=M.hide.filter(h=>!C.fill[h]),total=M.hide.length
 const nodes=M.n.map(n=>{
  const hid=M.hide.includes(n[0]),got=C.fill[n[0]],p=pos[n[0]],cnt=by[n[3]].length,c=COL[n[3]%COL.length]
  const st='--c:'+c+';width:calc('+(100/cnt)+'% - 8px);max-width:124px;left:'+p[0]+'%;top:'+p[1]+'%'
  if(hid&&!got)return '<button class="cn blank'+(C.sel==='slot:'+n[0]?' sel':'')+'" style="'+st+'" onclick="LN.cm.slot(\''+n[0]+'\')" aria-label="خانة فاضية"><b>?</b><small>tap, then pick a term</small></button>'
  return '<button class="cn'+(hid?' filled':'')+(cnt>=4?' tt':'')+(C.focus===n[0]?' fc':'')+'" style="'+st+'" onclick="LN.cm.node(\''+n[0]+'\')"><b dir="ltr">'+esc(n[2])+'</b></button>'
 }).join('')
 const bank=C.bank.filter(h=>!C.fill[h]).map(h=>{const n=M.n.find(x=>x[0]===h);return '<button class="chip'+(C.sel===h?' sel':'')+'" style="--c:'+COL[n[3]%COL.length]+'" onclick="LN.cm.chip(\''+h+'\')"><b dir="ltr">'+esc(n[2])+'</b></button>'}).join('')
 const done=!left.length
 let pop=''
 if(C.focus){
  const n=M.n.find(x=>x[0]===C.focus),[,en,txt,rule]=K.noteOf(n[4])
  pop='<div class="npop" style="--c:'+COL[n[3]%COL.length]+'"><button class="x" onclick="LN.cm.node(null)" aria-label="إغلاق">'+ic('close',16)+'</button><b dir="ltr">'+esc(n[2])+'</b><div class="formula" dir="ltr">'+rule+'</div><p>'+txt+'</p><div class="sa"><button class="ck" onclick="LN.cm.open('+n[4]+')">'+ic('book',16)+' افتحي درسها</button></div></div>'
 }
 return '<div class="cprog"><b dir="ltr">'+(done?'Practice complete':(total-left.length)+' / '+total+' filled')+'</b><div class="bar"><i style="width:'+((total-left.length)/total*100)+'%"></i></div></div>'+
  '<p class="muted pad">'+(done?'اضغطي أي فكرة وتفتح لك شرحها، أو افتحي التفاصيل.':'اختاري المصطلح من الأسفل وبعدين الخانة اللي تناسبه.')+'</p>'+
  '<div class="cmap" style="height:'+H+'px"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+edges+'</svg>'+labs+nodes+'</div>'+pop+
  (done?'<div class="endbtns"><button class="go" onclick="LN.cm.tab(\'full\')">'+ic('map',18)+' كمّلي في Map</button></div>':'<div class="bank sticky">'+bank+'</div>')
}

/* ---------- Map ---------- */
const fmDone=(ch,i)=>P.fm[ch]&&P.fm[ch][i]
function leaves(ch,i){const a=K.branches(ch),o=[];for(let n=a[i];n<=K.branchEnd(ch,i);n++)o.push(n);return o}
function full(){
 const {ch}=C,a=K.branches(ch),total=K.chNotes(ch).length,got=K.chNotes(ch).filter(n=>P.sum[n]).length,qd=a.filter((_,i)=>fmDone(ch,i)).length
 let h='<div class="froot"><div><small>CHAPTER '+ch+'</small><b dir="ltr">'+esc(chapters[ch-1])+'</b></div><div class="fst"><span>'+got+'/'+total+'<small>learned</small></span><span>'+qd+'/'+a.length+'<small>branches quizzed</small></span></div></div>'+
 '<div class="mode"><button class="'+(!C.quiz?'on':'')+'" onclick="LN.cm.mode(false)">'+ic('book',16)+' Study</button><button class="'+(C.quiz?'on':'')+'" onclick="LN.cm.mode(true)">'+ic('flask',16)+' Quiz</button></div>'
 if(innerWidth>=900&&!C.quiz)return h+tree()+'<div class="endbtns"><button class="go" onclick="LN.cm.exp()">'+ic('download',18)+' صدّري الخريطة كصورة</button></div>'
 h+=a.map((_,i)=>{
  const c=COL[i%COL.length],ls=leaves(ch,i),dn=ls.filter(n=>P.sum[n]).length,solved=ls.every(n=>C.q[n]||fmDone(ch,i))
  const cards=ls.map(n=>{
   const [,en,txt,rule]=K.noteOf(n),ok=P.sum[n],open=C.flip[n]
   if(C.quiz){
    const sv=C.q[n]||fmDone(ch,i)
    if(!sv)return '<button class="lf blank" onclick="LN.cm.leaf('+n+')"><span class="clue">'+esc(strip(rule)).slice(0,60)+'</span><small>'+esc(strip(txt)).slice(0,74)+'…</small><i>?</i></button>'
    return '<div class="lf ok"><b dir="ltr">'+esc(en)+'</b><div class="formula" dir="ltr">'+rule+'</div></div>'
   }
   if(open)return '<article class="lf open'+(ok?' learned':'')+'"><button class="lfx" onclick="LN.cm.flip('+n+')" aria-label="إغلاق">'+ic('close',14)+'</button><b dir="ltr">'+esc(en)+'</b><div class="formula" dir="ltr">'+rule+'</div><p>'+txt+'</p><div class="sa"><button class="ck'+(ok?' on':'')+'" onclick="LN.cm.learn('+n+')">'+ic('check',16)+' '+(ok?'فهمتها':'فهمتها؟')+'</button></div></article>'
   return '<button class="lf'+(ok?' learned':'')+'" onclick="LN.cm.flip('+n+')"><b dir="ltr">'+esc(en)+'</b><small dir="ltr">p.'+n+'</small>'+(ok?'<i class="tick">'+ic('check',13)+'</i>':'')+'</button>'
  }).join('')
  const bank=C.quiz&&!solved?'<div class="fbank">'+shuffleKey(ch,i,ls).filter(t=>!ls.some(n=>C.q[n]&&K.noteOf(n)[1]===t&&false)).map(t=>'<button class="chip'+(C.sel2===t?' sel':'')+(usedTitle(ls,t)?' used':'')+'" style="--c:'+c+'" '+(usedTitle(ls,t)?'disabled':'')+' onclick="LN.cm.pick(\''+esc(t).replace(/'/g,'&#39;')+'\')"><b dir="ltr">'+esc(t)+'</b></button>').join('')+'</div>':''
  return '<section class="fb'+(solved&&C.quiz?' fin':'')+'" style="--c:'+c+'"><header class="fh"><b class="fn">'+K.ar(i+1)+'</b><div><strong>'+bn(ch,i)+'</strong><small>'+dn+' / '+ls.length+' learned'+(fmDone(ch,i)?' · quiz done':'')+'</small></div><button class="fgo" onclick="LN.lesson('+ch+','+i+')" aria-label="افتحي الدرس">'+ic('next',16)+'</button></header><div class="fl">'+cards+'</div>'+bank+'</section>'
 }).join('')
 h+='<div class="endbtns"><button class="go" onclick="LN.cm.exp()">'+ic('download',18)+' صدّري الخريطة كصورة</button></div>'
 return h
}
const bankCache={}
function shuffleKey(ch,i,ls){const k=ch+'-'+i;return bankCache[k]||(bankCache[k]=shuffle([...new Set(ls.map(n=>K.noteOf(n)[1]))]))}
function usedTitle(ls,t){return ls.some(n=>C.q[n]&&K.noteOf(n)[1]===t)&&ls.filter(n=>K.noteOf(n)[1]===t).every(n=>C.q[n])}


/* ---------- wide tree: root -> branches -> notes, with detail panel ---------- */
function tree(){
 const {ch}=C,a=K.branches(ch)
 const rows=a.map((_,i)=>{
  const c=COL[i%COL.length],ls=leaves(ch,i),dn=ls.filter(n=>P.sum[n]).length
  const lv=ls.map(n=>{const [,en]=K.noteOf(n),ok=P.sum[n];return '<button class="tl'+(ok?' learned':'')+(C.p===n?' cur':'')+'" data-n="'+n+'" onclick="LN.cm.sel3('+n+')"><b dir="ltr">'+esc(en)+'</b>'+(ok?'<i>'+ic('check',12)+'</i>':'')+'</button>'}).join('')
  return '<div class="trow" style="--c:'+c+'"><div class="tb" data-i="'+i+'"><b class="fn">'+(i+1)+'</b><div><strong dir="ltr">'+esc(bn(ch,i))+'</strong><small dir="ltr">'+dn+' / '+ls.length+' learned</small></div></div><div class="tls">'+lv+'</div></div>'
 }).join('')
 let panel='<aside class="tpanel"><p class="tmuted">اضغطي أي نقطة في الخريطة وتطلع شرحها هنا.</p></aside>'
 if(C.p){
  const [n,en,txt,rule]=K.noteOf(C.p),ok=P.sum[C.p],k=Math.max(0,a.findLastIndex(x=>x<=C.p)),c=COL[k%COL.length]
  panel='<aside class="tpanel on" style="--c:'+c+'"><small dir="ltr">'+esc(bn(ch,k))+' · p.'+n+'</small><h3 dir="ltr">'+esc(en)+'</h3><div class="formula" dir="ltr">'+rule+'</div><p>'+txt+'</p><div class="sa"><button class="ck'+(ok?' on':'')+'" onclick="LN.cm.learn('+n+')">'+ic('check',16)+' '+(ok?'فهمتها':'فهمتها؟')+'</button><button class="ck" onclick="LN.cm.open('+n+')">'+ic('book',16)+' افتحي درسها</button></div></aside>'
 }
 return '<div class="tree" id="tree"><svg class="tsvg" aria-hidden="true"></svg><div class="troot"><small>CHAPTER '+ch+'</small><b dir="ltr">'+esc(chapters[ch-1])+'</b></div><div class="trows">'+rows+'</div>'+panel+'</div>'
}
function drawTree(){
 const t=document.getElementById('tree');if(!t)return
 const R=t.getBoundingClientRect(),svg=t.querySelector('.tsvg'),root=t.querySelector('.troot').getBoundingClientRect()
 svg.setAttribute('width',R.width);svg.setAttribute('height',R.height);svg.setAttribute('viewBox','0 0 '+R.width+' '+R.height)
 const pt=(e,side)=>{const r=e.getBoundingClientRect();return [(side==='r'?r.right:r.left)-R.left,r.top+r.height/2-R.top]}
 const curve=(p,q,col,w)=>{const dx=(q[0]-p[0])*.5;return '<path d="M'+p[0]+' '+p[1]+'C'+(p[0]+dx)+' '+p[1]+' '+(q[0]-dx)+' '+q[1]+' '+q[0]+' '+q[1]+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>'}
 let d='';const rp=pt(t.querySelector('.troot'),'r')
 t.querySelectorAll('.trow').forEach(row=>{
  const col=getComputedStyle(row).getPropertyValue('--c').trim(),tb=row.querySelector('.tb'),bp=pt(tb,'l')
  d+=curve(rp,bp,col,3)
  const bo=pt(tb,'r');row.querySelectorAll('.tl').forEach(l=>{d+=curve(bo,pt(l,'l'),col,1.8)})
 })
 svg.innerHTML=d
}
/* ---------- handlers ---------- */
const keepY=fn=>{const y=reader.scrollTop;fn();reader.scrollTop=y}
function focusBranch(){
 keepY(render)
 if(innerWidth<900){
  const detail=document.querySelector('.mindInspect')
  if(detail&&detail.getBoundingClientRect().top>innerHeight*.47)reader.scrollTo({top:reader.scrollTop+detail.getBoundingClientRect().top-104,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
 }
}
const H={
 branch(i){C.branch=i;C.note=K.branches(C.ch)[i];sfx('pick');focusBranch()},
 detail(n){C.branch=K.branches(C.ch).findLastIndex(first=>first<=n);C.note=n;sfx('flip');focusBranch()},
 sel3(n){C.p=C.p===n?null:n;keepY(render)},
 tab(t){C.tab=t;render();reader.scrollTop=0},
 mode(q){C.quiz=q;C.sel2=null;sfx('tap');keepY(render)},
 chip(h){if(String(C.sel).startsWith('slot:')){const id=C.sel.slice(5);C.sel=h;return H.slot(id)}sfx('tap');C.sel=C.sel===h?null:h;keepY(render)},
 slot(id){
  if(C.sel&&String(C.sel).indexOf('slot:')!==0){
   if(C.sel===id){C.fill[id]=id;C.sel=null;sfx('coin');K.award(5)
    if(C.M.hide.every(x=>C.fill[x])){P.cmaps[C.ch]=true;savep();render();setTimeout(()=>{K.chime(true);K.confetti(170,1.2);K.banner('الخريطة اكتملت','+5 على كل خانة')},80);return}
   }else{sfx('bad');K.banner('مو مكانها، عيدي','');C.sel=null}
   keepY(render)
  }else{sfx('tap');C.sel=C.sel==='slot:'+id?null:'slot:'+id;keepY(render)}
 },
 node(id){sfx('tap');C.focus=C.focus===id?null:id;keepY(render)},
 open(n){const a=K.branches(C.ch),k=Math.max(0,a.findLastIndex(x=>x<=n));K.lesson(C.ch,k,n-a[k])},
 flip(n){C.flip[n]=!C.flip[n];keepY(render)},
 learn(n){
  const was=P.sum[n];P.sum[n]=!was;savep()
  if(!was){sfx('coin');P.sumXp=P.sumXp||{};if(!P.sumXp[n]){P.sumXp[n]=1;K.award(2)}}else sfx('tap')
  keepY(render)
 },
 leaf(n){
  if(!C.sel2){K.banner('اختاري المصطلح تحت أول','');sfx('bad');return}
  const t=K.noteOf(n)[1]
  if(C.sel2===t){
   C.q[n]=true;C.sel2=null;sfx('coin');K.award(3)
   const a=K.branches(C.ch),i=Math.max(0,a.findLastIndex(x=>x<=n)),ls=leaves(C.ch,i)
   if(ls.every(x=>C.q[x])){
    P.fm[C.ch]=P.fm[C.ch]||{};P.fm[C.ch][i]=1;savep()
    setTimeout(()=>{sfx('good');K.confetti(90,1);K.banner('خلص الفرع',bn(C.ch,i))},60)
    if(a.every((_,j)=>fmDone(C.ch,j)))setTimeout(()=>{K.chime(true);K.confetti(180,1.3);K.banner('الفصل كله عندك','صدّريها صورة')},900)
   }
  }else{sfx('bad');K.banner('لا مو هذا، شوفي المعادلة','')}
  keepY(render)
 },
 pick(t){sfx('tap');C.sel2=C.sel2===t?null:t;keepY(render)},
 exp(){exportPoster(C.ch)}
}

/* ---------- poster export ---------- */
function wrap(ctx,text,max){
 const w=text.split(/\s+/),lines=[];let cur=''
 w.forEach(x=>{const t=cur?cur+' '+x:x;if(ctx.measureText(t).width>max&&cur){lines.push(cur);cur=x}else cur=t});if(cur)lines.push(cur)
 return lines
}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function exportPoster(ch){
 const W=1080,pad=56,a=K.branches(ch),cv=document.createElement('canvas'),x=cv.getContext('2d')
 x.font='600 25px ui-monospace,Menlo,monospace'
 const blocks=a.map((_,i)=>{
  const ls=leaves(ch,i).map(n=>{const [,en,,rule]=K.noteOf(n);return {en,rule:strip(rule)}})
  const rows=ls.map(l=>{x.font='600 24px ui-monospace,Menlo,monospace';return {...l,lines:wrap(x,l.rule,W-pad*2-110).slice(0,2)}})
  return {rows,h:112+rows.reduce((s,r)=>s+50+r.lines.length*32+14,0)}
 })
 const H=330+blocks.reduce((s,b)=>s+b.h+26,0)+150
 cv.width=W;cv.height=H
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a1620');g.addColorStop(.4,'#5e3427');g.addColorStop(1,'#a85f35');x.fillStyle=g;x.fillRect(0,0,W,H)
 for(let k=0;k<90;k++){x.fillStyle='rgba(255,236,200,'+(.1+Math.random()*.35)+')';x.beginPath();x.arc(Math.random()*W,Math.random()*Math.min(H,700),.6+Math.random()*1.8,0,7);x.fill()}
 x.textBaseline='alphabetic';x.direction='ltr';x.textAlign='left'
 x.fillStyle='#ffc94a';x.font='700 26px Arial,sans-serif';x.fillText('BALANCE CITY  ·  CONCEPT MAP',pad,96)
 x.fillStyle='#fbefd6';x.font='800 78px Arial,sans-serif';x.fillText('Chapter '+ch,pad,190)
 x.font='700 42px Arial,sans-serif';x.fillStyle='#e8d3a0';x.fillText(chapters[ch-1],pad,252)
 x.fillStyle='#ffffff22';rr(x,pad,276,W-pad*2,4,2);x.fill()
 let y=330
 blocks.forEach((b,i)=>{
  const c=COL[i%COL.length]
  x.fillStyle='rgba(30,14,10,.55)';rr(x,pad,y,W-pad*2,b.h,28);x.fill()
  x.fillStyle=c;rr(x,pad,y,14,b.h,7);x.fill()
  x.fillStyle=c;x.beginPath();x.arc(pad+70,y+56,30,0,7);x.fill();x.fillStyle='#2a1913';x.font='800 32px Arial,sans-serif';x.textAlign='center';x.fillText(String(i+1),pad+70,y+67)
  x.textAlign='right';x.direction='rtl';x.fillStyle='#fbefd6';x.font='700 38px Arial,sans-serif';x.fillText(bn(ch,i),W-pad-34,y+68,W-pad*2-156)
  x.textAlign='left';x.direction='ltr'
  let yy=y+112
  b.rows.forEach(r=>{
   x.fillStyle='#fbefd6';x.font='700 31px Arial,sans-serif';x.fillText(r.en,pad+44,yy+22)
   x.fillStyle='#ffc94a';x.font='600 24px ui-monospace,Menlo,monospace'
   r.lines.forEach((l,k)=>x.fillText(l,pad+44,yy+58+k*32))
   yy+=50+r.lines.length*32+14
  })
  y+=b.h+26
 })
 x.fillStyle='#e8d3a0';x.font='600 24px Arial,sans-serif';x.textAlign='center';x.fillText('Balance City  ·  ACCT203 Chapters 1–9  ·  made by the Emperor',W/2,H-62)
 cv.toBlob(async blob=>{
  const f=new File([blob],'balance-city-chapter-'+ch+'.png',{type:'image/png'})
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Balance City · Chapter '+ch});return}}catch{}
  const u=URL.createObjectURL(blob),el=document.createElement('a');el.href=u;el.download=f.name;document.body.appendChild(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)
  K.banner('نزلت الصورة','balance-city-chapter-'+ch+'.png');sfx('good')
 },'image/png')
}

window.LN.cm=H
window.LN.summary=(ch)=>open(ch||1,'compass')
window.LN.cmap=open
window.CMAP={open,exportPoster}
})()
