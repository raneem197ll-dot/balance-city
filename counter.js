// Only simulated receipts. A transfer or transaction on account never uses the till.
let trialStart=null
const cardKind=m=>[7,20,'machine'].includes(m.id)?'buy':[23,'side0','f4-17'].includes(m.id)?'sale':m.id===25?'refund':''
function journey(){
 const m=current()
 if(!m.tx||done()||state.delivery&&!exam&&!manual&&!replay)return null
 const j=exam?season.active?.paper:manual||replay?m.paper:state.inbox
 return j?.id===m.id?j:null
}
function stageTrade(stage){
 const m=current(),r={id:m.id,stage,slip:journey()?.slip||sourcePaper(m)}
 if(exam){season.active.paper=r;writeSeason()}
 else if(manual||replay)m.paper=r
 else{state.inbox=r;save()}
 return r
}
function carrying(){let j=journey();return j&&(j.stage==='walk'||j.stage==='scan')}
function laptopSite(){let s=sites[current().place];return {x:-s.s*6.25,z:s.z,s:-s.s,en:'LAPTOP',ar:'اللابتوب',i:-5}}
function deskModel(g){
 let b=(u,y,v,w,h,d,col)=>box(g.x+u*g.s,y,g.z+v*g.s,w,h,d,col)
 oval(g.x,g.z,1.01,1.36,'#10244533')
 for(let i of [-1,1])b(0,.02,.85*i,.69,.86,.11,'#4c2930')
 b(0,.83,0,1,.14,2.19,'#bd7346');b(0,.96,0,1.04,.05,2.22,'#ffc888')
 b(0,1.01,0,.69,.05,1.02,'#8a5a64');b(.32,1.05,0,.068,.72,1.03,'#451720')
 b(.272,1.09,0,.014,.62,.96,'#34c27b')
 for(let k=0;k<4;k++){b(.26,1.19+k*.13,-.07,.014,.047,.61,'#edf8ee');b(.15-k*.083,1.061,0,.043,.017,.84,'#3f161e')}
 b(-.2,1.059,0,.13,.012,.3,'#d4aab2');b(.06,1.01,.78,.36,.22,.34,'#4e1722')
 b(.06,1.234,.78,.3,.05,.31,'#fdfaf1');b(.07,1.02,-.78,.22,.33,.22,'#ffb93d');flush()
}
function noor(line){
 musicFor(19)
 return '<div class="noor">'+portrait(19,44)+'<span><b>نور · الكاشير</b><br>'+escapeText(line)+'</span></div>'
}
function startTrade(){
 let m=current(),j=journey()||stageTrade(cardKind(m)?'tap':'print')
 if(j.stage==='tap')return paymentScreen(m)
 if(j.stage==='print')return printScreen(m)
 if(j.stage==='walk')return scanScreen()
 if(j.stage==='scan')return task(true)
}
function paymentScreen(m){
 let kind=cardKind(m),d=journey().slip,holder=kind==='buy'?brand():m.id==='f4-17'?'Guest':'جود'
 if(kind!=='buy')return offerReader(m,kind,d)
 let line='هذي بطاقة المشروع. شيّكي المبلغ وقرّبيها من الجهاز.'
 show(head('جهاز الدفع','CH '+m.ch+' · '+(trialStart?'تجربة مستقلة':m.title))+'<div class="checkout">'+noor(line)+'<div class="payStage"><div class="readerBox" id="readerBox"><div class="nfc">)))</div><div class="posDisplay"><small>'+(kind==='refund'?'REFUND':kind==='sale'?'SALE':'PURCHASE')+'</small><strong>'+usd(d.net)+'</strong><span id="posState" aria-live="polite">قرّبي البطاقة</span></div><div class="posKeys">'+Array.from('123456789×0✓').map(s=>'<i>'+s+'</i>').join('')+'</div></div><button aria-label="مرّري بطاقة مدى" class="payCard" id="payCard" dir="ltr"><b>مدى &nbsp; mada</b><i></i><small>•••• &nbsp; 0427</small><strong dir="auto">'+escapeText(holder)+'</strong><em>GAME</em></button></div><div id="simTip">اسحبي البطاقة للجهاز أو اضغطي عليها<br><small>محاكاة فقط · ما فيه خصم حقيقي أو إدخال بيانات</small></div></div>')
 dragTarget($('payCard'),$('readerBox'),()=>{
  if(!modal.open||journey()?.stage!=='tap')return
  stageTrade('print')
  let el=$('readerBox')
  el.classList.add('reading');$('payCard').classList.add('tapped');$('posState').textContent='جاري الاتصال…'
  $('simTip').textContent='عملية تجريبية في اللعبة فقط'
  tone(900,.09);tone(1360,.14,.07,.23)
  setTimeout(()=>{if(!el.isConnected)return;el.classList.add('approved');$('posState').textContent=kind==='refund'?'✓ تم الاسترجاع':'✓ مقبولة'},460)
  setTimeout(()=>{if(modal.open&&el.isConnected&&current()===m)printScreen(m)},1330)
 })
}
function dragTarget(el,dest,cb){
 let drag,finished=false,moved=false
 function finish(){if(!finished){finished=true;cb()}}
 el.onpointerdown=e=>{if(finished||!e.isPrimary)return;drag={x:e.clientX,y:e.clientY};moved=false;el.setPointerCapture(e.pointerId);el.classList.add('dragging')}
 el.onpointermove=e=>{if(!drag||!e.isPrimary)return;let x=e.clientX-drag.x,y=e.clientY-drag.y
 if(Math.hypot(x,y)>6)moved=true
 el.style.translate=x+'px '+y+'px'}
 function reset(){drag=null;el.style.translate='';el.classList.remove('dragging')}
 el.onpointercancel=reset
 el.onpointerup=e=>{if(!drag||!e.isPrimary)return;let a=dest.getBoundingClientRect(),b=el.getBoundingClientRect(),ok=b.right>a.left&&b.left<a.right&&b.top<a.bottom&&b.bottom>a.top;reset();if(ok||!moved)finish()}
 el.onclick=e=>{if(!moved||e.detail===0)finish()}
}
function printScreen(m){
 let d=journey().slip,mode=cardKind(m)
 let text=mode?'تمّت! خذي الإيصال وروحي للابتوب. ولا تخلّينه عند سامي، الله يرضى عليك.':d.term==='On account'||d.term==='2/10, n/30'?'على الحساب يا مديرة. خذي الفاتورة بس، ما فيه دفع اليوم.':'هذا مستندك. خذيه للابتوب ونزّلي العملية في الدفتر.'
 show(head(mode?'إيصال مدى':'استلام المستند',d.headline)+'<div class="printWrap">'+noor(text)+'<div class="printer"></div><div class="ticketOut">'+receipt(d,true)+'</div><button class="gold grab" onclick="grabPaper()">اقطعي الورقة وخذيها ‹</button></div>')
 for(let i=0;i<7;i++)tone(186+45*(i%2),.057,.019,i*.075)
}
function grabPaper(){
 if(journey()?.stage!=='print')return
 let el=paper.querySelector('.ticketOut')
 if(el&&!el.classList.contains('torn')){
 el.classList.add('torn');tone(210,.074);tone(116,.065,.04,.055);tone(189,.075,.04,.104)
 setTimeout(()=>{if(el.isConnected&&modal.open)grabPaper()},320);return}
 stageTrade('walk');modal.close();oldAction='';lastPos=false;keys={};joy=[0,0];walk=true;stats()
 $('sami').innerHTML='<b>سامي</b>يلا للمكتب! بمشّيـك له، وتقدرين توقفين بأي وقت.';sayUntil=time+3
 tone(664,.15);tone(888,.16,.05,.13)
}
function scanScreen(){
 let j=journey()
 if(!j||dist(hero,target())>2.35)return
 let d=j.slip
 show(head('مكتب '+escapeText(state.name),d.headline)+'<div class="scanWrap">'+noor('وصلنا! اضغطي على الورقة أو اسحبيها للماسح. بعدها نركّب القيد سوا.')+'<div class="scanner" id="scanner"><div><b>Balance OS</b><span>↓</span><strong>حطّي المستند هنا</strong></div></div><button class="miniPaper" id="sheet" aria-label="إدخال المستند في الماسح"><b>'+paperName(d)+'</b><span>'+d.headline+'</span><i></i><i></i><i></i></button><p><button class="gold" onclick="document.getElementById(&quot;sheet&quot;).click()">امسحي المستند وافتحي اللابتوب</button></p></div>')
 let slot=$('scanner')
 dragTarget($('sheet'),slot,()=>{
  if(journey()!==j)return
  stageTrade('scan');slot.classList.add('scanned');$('sheet').classList.add('sliding')
  slot.querySelector('strong').textContent='تمّت القراءة ✓';tone(760,.14);tone(1100,.14,.04,.15)
  setTimeout(()=>{if(slot.isConnected&&modal.open&&journey()?.stage==='scan')task(true)},600)
 })
}
function startDemo(){
 if(arc||production||conversation||writing||modal.open||exam||manual||trialStart||replay)return
 trialStart={x:hero.x,z:hero.z,a:hero.a,yaw,pitch};walk=false;keys={};replay={...steps.find(m=>m.id===23),demo:true}
 Object.assign(hero,{x:-4.6,z:-22,y:0,a:-pi/2});yaw=-pi/2;pitch=.22
 document.body.classList.add('trying');stats();startScene(false,replay);conversation.t=.62
}
function exitDemo(){
 if(!trialStart||writing)return
 modal.close()
 if(conversation){conversation=null;document.body.classList.remove('dialogue');$('conversation').hidden=true;$('conversation').innerHTML=''}
 let pos=trialStart;trialStart=null;replay=null;walk=false
 Object.assign(hero,{x:pos.x,z:pos.z,a:pos.a,y:0,v:0,speed:0});yaw=pos.yaw;pitch=pos.pitch
 document.body.classList.remove('trying');oldAction='';lastPos=false;stats();speak();save()
 if(location.hash==='#mada')history.replaceState(null,'',location.pathname+location.search)
}
function bannerFor(m,kind){
 let total=steps.filter(x=>x.ch===m.ch).length,n=m.level
 let title='خلّصتي الجزء '+n+' من '+total+' في Chapter '+m.ch
 let text='باقي '+(total-n)+' · بعدها '+(steps.find(x=>x.ch===m.ch&&x.level===n+1)?.title||'')
 if(kind==='exam'){
  total=20;n=seasonStats(m.ch).solved
  title=n===total?'ختمتي تدريب Chapter '+m.ch+' كامل!':'أنجزتي '+n+' من 20 في تدريب Chapter '+m.ch
  text='موسم الفاينل · تقدّم التدريب مستقل عن القصة'
 }else if(kind==='practice'){title='خلّصتي تدريب Chapter '+m.ch+' · الجزء '+m.level;text='مراجعة مستقلة · تقدّم القصة ورصيد المشروع مثل ما هم'}
 else if(kind==='shift'){title='كفو، خلّصتي الوردية!';text='تدريب إضافي من Chapter '+m.ch;total=1;n=1}
 else if(kind==='pending'){title='القيد مضبوط · Chapter '+m.ch+' · الجزء '+n+' من '+total;text='باقي خطوة عشان تقفلين الجزء. '+delivery[m.id][1];n--}
 else if(n===total){title='ختمتي Chapter '+m.ch+' كامل يا '+state.name+'!';text=m.ch<9?'اللي بعده Chapter '+(m.ch+1)+' · '+chapters[m.ch]:'خلصتي الفصول التسعة!'}
 return '<div class="milestone" dir="rtl"><strong>'+escapeText(title)+'</strong><small>'+escapeText(text)+'</small>'+(kind==='practice'?'':'<div><i style="width:'+n*100/total+'%"></i></div>')+'</div>'
}
function ledgerView(){
 let m=current();if(!m.tx)return
 let panel=paper.querySelector('.spread')
 panel.classList.add('computer')
 let leaf=panel.lastElementChild,doc=panel.firstElementChild
 leaf.insertAdjacentHTML('afterbegin','<div class="os"><b>Balance OS</b><span>● ● ●</span><small>'+escapeText(sourcePaper(m).headline)+'</small></div>')
 doc.insertAdjacentHTML('beforebegin','<div class="switcher" dir="rtl"><button onclick="switchPage(false)">المستند</button><button onclick="switchPage(true)">اللابتوب</button></div>')
 doc.insertAdjacentHTML('beforeend','<button class="gold nextPane" onclick="switchPage(true)">افتحي اللابتوب ‹</button>')
 if(journey()?.stage==='scan'||phase==='post'&&m.type==='number')switchPage(true)
 if(phase==='post'){
 let t=leaf.querySelector('.entries')
 t.insertAdjacentHTML('afterend','<div id="balanceFlag" dir="rtl">اختاري الحسابات وسجّلي المبالغ.</div>')
 t.querySelectorAll('input,select').forEach(el=>el.addEventListener('change',totals))
 }
}
function switchPage(on){paper.querySelector('.computer').classList.toggle('atDesk',on);modal.scrollTop=0}
function balanceFlag(){
 let flag=$('balanceFlag');if(!flag)return
 let total=k=>sum(current().tx.map((_,i)=>val(k+i)||0)),d=total('d'),c=total('c')
 flag.textContent=d!==c?'باقي فرق '+money(Math.abs(d-c)):d?'المجموع متوازن. شيّكي أسماء الحسابات قبل الترحيل.':'اختاري الحسابات وسجّلي المبالغ.'
 flag.className=d===c&&d?'even':''
}
function offerReader(m,kind,d){
 const who=m.id==='f4-17'?'العميلة':'جود',refund=kind==='refund'
 show(head('نقطة البيع','CH '+m.ch+' · '+(refund?'REFUND':'SALE'))+'<div class="offer"><div id="customer">'+portrait(14,119)+'<div id="joudLine"><b>'+who+'</b><span>قربي لي الجهاز، البطاقة معي.</span></div></div><div class="deskTop"><div id="terminalTarget">↑ هنا</div><div class="buyerHand"><div class="palm"></div><div class="payCard" dir="ltr"><b>مدى &nbsp; mada</b><i></i><small>•••• 0427</small><strong>'+who+'</strong><em>GAME</em></div></div><button class="readerBox" id="readerBox" aria-label="قدّمي جهاز مدى للعميلة"><div class="nfc">)))</div><div class="posDisplay"><small>'+(refund?'REFUND':'SALE')+'</small><strong>'+usd(d.net)+'</strong><span id="posState" aria-live="polite">بانتظار البطاقة</span></div><div class="posKeys">'+Array.from('123456789×0✓').map(s=>'<i>'+s+'</i>').join('')+'</div></button></div><div id="simTip">اسحبي الجهاز باتجاه '+who+' أو اضغطي عليه.<br><small>محاكاة تدريبية · لا يوجد دفع حقيقي</small></div></div>')
 musicFor(14)
 const el=$('readerBox'),st=$('posState'),line=$('joudLine').lastElementChild
 const after=(delay,fn)=>setTimeout(()=>{if(modal.open&&el.isConnected&&m===current())fn()},delay)
 dragTarget(el,$('terminalTarget'),()=>{
  el.closest('.offer').classList.add('presented');line.textContent='ثانية، ذي بطاقة النادي… هذي هي!'
  $('simTip').textContent=who+' تقرّب بطاقتها…'
  after(1060,()=>{el.classList.add('reading');st.textContent='جاري الاتصال…';tone(940,.13);tone(1280,.19,.07,.16)})
  after(1610,()=>{stageTrade('print');el.classList.add('approved');st.textContent=refund?'تم الاسترجاع ✓':'مقبولة ✓';line.textContent=refund?'رجعت فلوسي! كفو.':'الله يعطيك العافية. وين الإيصال؟';$('simTip').textContent='جاري طباعة الإيصال…';navigator.vibrate?.(35)})
  after(2770,()=>printScreen(m))
 })
}
function tillReceipt(d){
 const x=escapeText,refund=d.k==='REF',code=d.headline,seq=Array.from(code).reduce((n,c)=>(n*31+c.charCodeAt(0))%999999,1024)
 const timeLabel=String(9+seq%12).padStart(2,'0')+':'+String(seq%60).padStart(2,'0')
 return '<article dir="ltr" class="bill thermal storeCopy"><div class="shopID"><div class="tinyMark">◆</div><strong dir="auto">'+x(d.from)+'</strong><small>AL MADINAH · MARKET 04<br>Register 02 &nbsp; / &nbsp; Noor</small></div><div class="rule"></div><b class="slipName">'+(refund?'REFUND RECEIPT · إيصال استرجاع':'SALES RECEIPT · فاتورة بيع')+'</b><div class="payRow"><span>'+x(d.gameDate)+'</span><span>'+timeLabel+'</span></div><div class="payRow"><span>'+code+'</span><span>USD</span></div><div class="payRow"><span>Customer</span><span dir="auto">'+x(d.to)+'</span></div>'+(d.rel?'<div>Ref. '+x(d.rel)+'</div>':'')+'<div class="rule"></div>'+d.rows.map(([item,q,p],i)=>'<div class="itemTag" dir="auto">'+x(item)+'</div><div class="payRow"><span>0'+(i+1)+' &nbsp; '+q+' × '+usd(p)+'</span><b>'+usd(q*p)+'</b></div>').join('')+'<div class="rule"></div><div class="payRow"><span>Subtotal</span><span>'+usd(d.net)+'</span></div><div class="payRow bigTotal"><b>'+(refund?'REFUND':'TOTAL')+'</b><b>'+usd(d.net)+'</b></div><div class="payRow"><span>mada ···· 0427</span><span>'+usd(d.net)+'</span></div><div class="payRow"><span>Balance due</span><span>$0.00</span></div><div class="rule"></div><div class="bankStub"><b>mada &nbsp; / &nbsp; CONTACTLESS</b><br>APPROVED &nbsp; · &nbsp; SIM-'+String(seq).padStart(6,'0')+'<br>Instant settlement · No fees</div><div class="receiptBars" aria-hidden="true">'+Array.from(code+seq).map(c=>'<i style="width:'+(c.charCodeAt(0)%4+1)+'px"></i><i></i><i></i>').join('')+'</div><div class="bankStub">'+code+'<br><b dir="rtl">شكرًا لزيارتكم ♡</b><br>GAME COPY • NOT A TAX INVOICE</div></article>'
}
