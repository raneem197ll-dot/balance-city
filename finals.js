// Final review has an independent score and never posts to the company's books.
const cases=caseBank(),districts={
 4:['المتجر','Merchandising','من فاتورة الشراء إلى Net income','#c83e54','MARKET',3],
 5:['المستودع','Inventory','تتبّعي تكلفة كل قطعة','#ba6822','DEPOT',4],
 7:['مكتب العملاء','Receivables','حصّلي الديون وراجعي المخصّص','#3c69b5','CREDIT',6],
 8:['المصنع','Plant Assets','من شراء الآلة إلى بيعها','#7652b4','FACTORY',7],
 9:['البنك','Liabilities','سدّدي Liabilities بين فترتين','#077d72','BANK',8]
}
const seasonKey='bc-final-1',blankSeason=()=>({log:{},xp:0,streak:0,active:null,mode:'city',best:0})
let season=blankSeason(),exam=null,examResult=false,round=null,origin=null,routeMode='city'
try{let data=JSON.parse(localStorage.getItem(seasonKey));if(data?.log)season={...season,...data}}catch{}
function writeSeason(){try{localStorage.setItem(seasonKey,JSON.stringify(season))}catch{}}
function seasonStats(ch){let pool=ch?cases.filter(m=>m.ch===ch):cases
 return {total:pool.length,solved:pool.filter(m=>season.log[m.id]?.solved).length,stars:pool.filter(m=>season.log[m.id]?.star).length,weak:pool.filter(m=>season.log[m.id]?.weak).length}}
function districtArt(ch){
 let [,name,,c,shop]=districts[ch]
 let props={
 4:'<path d="M9 38h70l-5-13H14z" fill="#ffead1"/><path d="M16 38l3-13h8l-1 13m10 0 1-13h9v13m9 0-1-13h9l2 13" fill="'+c+'"/><path d="M69 50h24l4 23H65z" fill="#ffd363"/><path d="M75 52v-6q5-9 11 0v6" stroke="#754328" stroke-width="3" fill="none"/>',
 5:'<path d="M19 45h30v26H19zM51 45h31v26H51zM35 19h30v24H35z" fill="#ffc778" stroke="#784626" stroke-width="2"/><path d="M31 46v11m32-11v11M48 20v11" stroke="#fff4d2" stroke-width="6"/>',
 7:'<g transform="rotate(9 64 46)"><rect x="48" y="21" width="43" height="51" rx="3" fill="#fff9ec"/><path d="M55 34h29M55 41h17M55 49h24" stroke="#91b4ca" stroke-width="3"/><path d="m67 60 5 5 11-12" fill="none" stroke="#0e8864" stroke-width="4"/></g>',
 8:'<path d="M21 25V5h11v19M40 29V9h9v20" fill="#63477e"/><circle cx="74" cy="52" r="19" fill="#ffe290" stroke="#503368" stroke-width="6" stroke-dasharray="6 4"/><circle cx="74" cy="52" r="7" fill="#684281"/>',
 9:'<path d="M3 27 43 4l42 23zM8 65h74v7H8z" fill="#ffdf92"/><path d="M17 31v32m16-32v32m22-32v32m16-32v32" stroke="#fff2cd" stroke-width="8"/><circle cx="43" cy="17" r="5" fill="#bb8034"/>'
 }
 return '<svg class="districtArt" viewBox="0 0 102 82" aria-hidden="true"><ellipse cx="51" cy="72" rx="47" ry="7" fill="#162d482c"/><path d="M12 20h64v50H12z" fill="#fff1d4"/><path d="M76 20l12-9v49L76 70" fill="#cfaa85"/><path d="M7 20l14-10h69L76 20" fill="#ffe6a6"/><path d="M19 32h51v30H19z" fill="#21496a"/><path d="M22 52h45" stroke="#72b4c8" stroke-width="8"/><path d="M39 37h11v33H39z" fill="#173750"/>'+props[ch]+'</svg>'
}
function finalHub(ch=0){
 if(trialStart||arc||production||conversation||writing)return
 if(exam&&routeMode==='desk')leaveExam()
 let st=seasonStats(),list=ch===-1?cases.filter(m=>season.log[m.id]?.weak):cases.filter(m=>m.ch===ch)
 const header=head('موسم الفاينل','FINAL RUN   /   '+season.xp+' XP   •   '+st.stars+' ★')
 let main=''
 if(ch===0){
 main='<div class="seasonBill"><div><strong>وش ننجز اليوم يا '+escapeText(state.name)+'؟</strong><p>الفصول الخمسة مفتوحة من البداية. نقاط التدريب مستقلة عن دفاتر مشروعك.</p><div class="routeBtns"><button class="gold" onclick="mix()">جولة الحسم • ٥ مهام</button><button class="steel" onclick="finalHub(-1)">أعيديها • '+st.weak+'</button></div></div><div class="ring" style="--n:'+st.solved+'%"><b>'+st.solved+'<small>من ١٠٠ مهمة</small></b></div></div>'
 if(season.active)main+='<button class="resume" onclick="resumeCase()">كمّلي من مكانك • '+cases[season.active.index].title+' ‹</button>'
 main+='<div class="districts">'+focusCh.map(c=>{
 let d=districts[c],p=seasonStats(c)
 return '<button class="district" style="--accent:'+d[3]+'" onclick="finalHub('+c+')"><div class="art">'+districtArt(c)+'<b>CH '+c+'</b></div><div class="districtBody"><b>'+d[1]+'</b><span>'+d[2]+'</span><progress value="'+p.solved+'" max="20"></progress><div class="line"><span>'+p.solved+' / 20</span><b>★ '+p.stars+'</b></div></div></button>'}).join('')+'</div>'
 main+='<p class="muted">★ تاخذينها لما تحلّين من أول محاولة بدون مساعدة. تقدرين تسترجعينها بمحاولة جديدة. أفضل جولة حسم عندك '+season.best+' من ٥.</p><div class="row"><button class="soft" onclick="libraryIndex()">فهرس الشروحات</button><button class="soft" onclick="backStory()">ارجعي للقصة • كل الفصول</button></div>'
 }else{
 let weak=ch===-1,d=districts[ch],p=seasonStats(weak?0:ch)
 main='<div class="row"><button class="soft" onclick="finalHub()">‹ كل المناطق</button><h3 style="margin:0">'+(weak?'نرجع لها سوا':'Ch '+ch+' · '+d[1])+'</h3>'+(weak?'':'<button class="dark" onclick="goDistrict('+ch+')">امشي إلى '+d[0]+'</button>')+'</div><p class="muted">'+(weak?'هنا تلقين محاولاتك اللي احتجتِ فيها تلميح أو تعديل. ارجعي حلّيها لحالك عشان تطلع من القائمة.':'اضغطي أي مهمة للتدريب الفوري، أو امشي للمنطقة والعبِي بالترتيب. رقم الصفحة يفتح شرحها بالخريطة.')+'</p>'
 main+='<div class="stops">'+list.map(m=>{let log=season.log[m.id]||{},i=cases.indexOf(m)
 return '<div class="stop"><button class="launch" onclick="beginCase('+i+',false)"><b class="badge '+(log.star?'won':log.weak?'warm':'')+'">'+(log.star?'★':log.weak?'↻':m.level)+'</b><span>'+m.title+'<small>'+(weak?'CH '+m.ch+' · ':'')+(m.pick?'PICK & PACK':m.tx?'JOURNAL':m.type==='sort'?'SORT':'CALCULATE')+'</small></span></button><button class="ref" onclick="openBook('+m.ch+','+m.pg+')">ص '+m.pg+'</button></div>'}).join('')+'</div>'
 if(!list.length)main+='<div class="note success">ما عندك مهام متعثرة. جرّبي جولة الحسم من القائمة.</div>'
 }
 show(header+'<main class="finals">'+main+'</main>')
}
function libraryIndex(){
 let rows=focusCh.map(ch=>'<section><h3 dir="ltr">'+ch+' · '+districts[ch][1]+'</h3>'+Array.from({length:pages[ch]-pages[ch-1]},(_,i)=>{
 let p=pages[ch-1]+i,linked=cases.filter(m=>m.pg===p)
 return '<div class="paperLine"><button class="ref" onclick="openBook('+ch+','+p+')">ص '+p+'</button><div>'+linked.map(m=>'<button onclick="beginCase('+cases.indexOf(m)+',false)">'+m.title+'</button>').join('')+'</div></div>'}).join('')+'</section>').join('')
 show(head('فهرس المراجعة','43 PAGES   /   100 MISSIONS')+'<main><button class="soft" onclick="finalHub()">‹ موسم الفاينل</button><p>الأرقام لصفحات ملف المظلّل الأصلي. كل رابط يوصلك لمهمة على فكرة من الصفحة. الأسئلة من تصميم اللعبة، وتغطية الصفحة ما تعني اختبار كل سطر فيها.</p>'+rows+'</main>')
}
function goDistrict(ch){let c=cases.findIndex(m=>m.ch===ch&&!season.log[m.id]?.solved);if(c<0)c=cases.findIndex(m=>m.ch===ch&&!season.log[m.id]?.star);beginCase(c<0?cases.findIndex(m=>m.ch===ch):c,true)}
function setExam(i,city,again=false){
 if(!origin)origin={x:hero.x,z:hero.z,a:hero.a,yaw,pitch}
 manual=null;replay=null;walk=false;examResult=false
 let id=cases[i].id,log=season.log[id]||{},prev=season.active
 if(!again||prev?.index!==i)season.active={index:i,assisted:!!log.startedHelp,miss:0,city,factor:1+(log.times||0)%3}
 season.active.city=city;exam=caseBank(season.active.factor)[i];routeMode=city?'city':'desk'
 save();writeSeason();stats();speak();oldAction='';lastPos=false
}
function beginCase(i,city,mixed=false){
 if(!mixed)round=null
 setExam(i,city,season.active?.index===i);modal.close()
 if(city&&dist(hero,target())>2.35){faceGoal();walk=true}
 else task()
}
function resumeCase(){if(!season.active)return finalHub();let a=season.active;beginCase(a.index,a.city,!!round&&round.queue[round.pos]===a.index)}
function leaveExam(){
 if(origin){let {x,z,a}=origin;Object.assign(hero,{x,z,a,y:0,v:0,speed:0});yaw=origin.yaw;pitch=origin.pitch;sami.x=x+1;sami.z=z-1;origin=null}
 exam=null;examResult=false;round=null;walk=false;oldAction='';lastPos=false;save();stats();speak()
}
function backStory(){modal.close();leaveExam();mapView()}
function mix(){
 let shuffle=arr=>{for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[j],arr[i]]=[arr[i],arr[j]]}return arr}
 let queue=shuffle([...focusCh]).map(ch=>{
 let pool=shuffle(cases.filter(m=>m.ch===ch)),pick=pool.find(m=>season.log[m.id]?.weak)||pool.find(m=>!season.log[m.id]?.star&&m.level>6)||pool.find(m=>!season.log[m.id]?.star)||pool[0]
 return cases.indexOf(pick)})
 round={queue,pos:0,points:0,answers:[]};beginCase(queue[0],false,true)
}
function markHelp(miss=false){
 if(!exam||examResult||!season.active)return
 let a=season.active;a.assisted=true;if(miss)a.miss++
 const l=season.log[exam.id]||={};l.weak=true;l.startedHelp=true;l.star=false;season.streak=0;writeSeason()
}
function examAnswer(m){
 if(m.tx)return journalRows(m.tx,true)
 if(m.type==='sort')return m.items.map(t=>'<div class="line">'+t.en+' → '+m.zones[t.z].en+'</div>').join('')
 return '<h2 class="ink">'+m.answer.toLocaleString('en-US')+'</h2><p class="math" dir="ltr">'+m.ex+'</p>'
}
function scoreCase(){
 let m=exam;if(!m||examResult)return
 let a=season.active,clean=!a.assisted,rec=season.log[m.id]||={},gain=(rec.solved?0:30)+(clean&&!rec.awarded?20:0)
 rec.solved=true;rec.star=clean;rec.weak=!clean;rec.startedHelp=false;rec.awarded=rec.awarded||clean;rec.times=(rec.times||0)+1
 season.xp+=gain;season.streak=clean?season.streak+1:0;season.active=null;examResult=true;writeSeason();stats()
 if(round){round.points+=clean?1:0;round.answers.push({id:m.id,clean})}
 let nxt=round?(round.pos===4?'نتيجة الجولة':'الملف التالي'):m.level===20?'تقدّم الفصل':'المهمة التالية'
 let b=seasonStats(m.ch),earned=giftFor(m,!clean)
 show('<header><strong>'+(clean?'★ من أول محاولة!':'ضبطت معك، نعطيها لفة ثانية')+'<small>CH '+m.ch+' / '+m.level+'    ·    +'+gain+' XP    ·    '+b.solved+' / 20</small></strong><button onclick="openBook('+m.ch+','+m.pg+')">ص '+m.pg+'</button></header>'+bannerFor(m,'exam')+giftBar(earned)+'<div class="spread resultPages"><section class="leaf"><h3>'+m.title+'</h3>'+examAnswer(m)+(m.tx&&m.ex!==m.hint?'<p dir="ltr" class="math">'+m.ex+'</p>':'')+'</section><section class="leaf" dir="rtl"><h3>سامي • ثبّتيها</h3><div class="note">'+m.hint+'</div><p>'+(clean?'كفو يا '+escapeText(state.name)+'! سلسلة المحاولات النظيفة عندك '+season.streak+'.':'حطّيتها لك في «أعيديها». حاولي مرة ثانية من غير التلميح عشان تاخذين النجمة.')+'</p><div class="row"><button class="gold" onclick="nextCase()">'+nxt+' ‹</button>'+(round?'':'<button class="soft" onclick="retryCase()">إعادة التدريب</button><button class="soft" onclick="leaveResults()">قائمة الفصل</button>')+'</div></section></div>')
 party()
 ;[523,659,784,1047].forEach((f,i)=>tone(f,.21,.05,i*.09))
}
function retryCase(){beginCase(cases.findIndex(m=>m.id===exam.id),false)}
function leaveResults(){let ch=exam.ch;leaveExam();finalHub(ch)}
function nextCase(){
 if(!examResult)return
 if(round){
 round.pos++
 if(round.pos<5)return beginCase(round.queue[round.pos],false,true)
 let res=round;season.best=Math.max(season.best,res.points);writeSeason();leaveExam()
 show(head('نتيجة جولة الحسم',res.points+' / 5   •   FIRST TRY')+'<main><h2>'+res.points+' من ٥ بدون مساعدة</h2>'+res.answers.map(({id,clean})=>{let m=cases.find(x=>x.id===id);return '<div class="line"><b>'+(clean?'★':'↻')+' Ch '+m.ch+' • '+m.title+'</b><button class="soft" onclick="openBook('+m.ch+','+m.pg+')">ص '+m.pg+'</button></div>'}).join('')+'<footer><button class="gold" onclick="mix()">جولة ثانية</button><button class="soft" onclick="finalHub(-1)">أعيديها</button><button class="soft" onclick="finalHub()">كل الفصول</button></footer></main>');return
 }
 if(exam.level===20)return leaveResults()
 let i=cases.findIndex(m=>m.id===exam.id)
 beginCase(i+1,routeMode==='city')
}
function examHud(){
 let m=exam
 $('flag').textContent=m.ch;$('level').textContent='FINAL RUN   •   CH '+m.ch+'   /   '+m.level+' OF 20'
 $('title').textContent=m.title;$('progress').style.width=m.level*5+'%';$('xp').innerHTML=icon('star')+season.xp+' XP'
}
function examHelp(full){
 markHelp()
 let m=exam
 $('hint').innerHTML='<div class="note">'+m.hint+(full?'<div dir="ltr">'+examAnswer(m)+(m.tx&&m.ex!==m.hint?'<div class="math">'+m.ex+'</div>':'')+'</div>':'')+'</div>'
 $('hint').scrollIntoView({block:'nearest'})
}
// Common wrong results identify the step to revisit without giving away the answer.
function diagnosis(m,value){
 const k=season.active.factor
 const rules={
 'f4-2':[[3300*k,'هذا Gross Profit. باقي تخصمين Operating Expenses.']],
 'f4-3':[[3550*k,'وصلتي لتكلفة Goods Available for Sale. شيلي قيمة اللي بقي على الرف.']],
 'f4-14':[[2350*k,'هذا Income from Operations. راجعي الفائدة اللي لنا واللي علينا.']],
 'f4-18':[[4500*k,'حسبتي كل المتاح للبيع. اللي ما انباع يظل في Ending Inventory.']],
 'f4-20':[[68*k,'هذا مبلغ الخصم فقط. المطلوب الرصيد الصافي بعد الخصم.'],[3400*k,'هذا سعر Gross. في Net Method نسجّل الفاتورة بخصمها من يوم البيع.']],
 'f5-1':[[204,'أضفتي شحنة Destination وهي لسه بالطريق، ما انتقلت الملكية.'],[202,'شملتي الأمانة اللي نبيعها لحساب الغير.']],
 'f5-3':[[310*k,'هذا سعر البيع قبل Expenses البيع.'],[185*k,'هذي قيمة الخسارة، المطلوب القيمة اللي نقدر نحققها.']],
 'f5-4':[[2520*k,'دخلتي الإعلان في تكلفة Inventory. الإعلان Selling Expense.']],
 'f5-8':[[126*k,'الرقم يطابق LIFO. في FIFO نطلع تكلفة الدفعة الأقدم أول.']],
 'f5-9':[[114*k,'الرقم يطابق FIFO. ارجعي لآخر شحنة وصلت.']],
 'f5-10':[[80*k,'حسبتيها Periodic. الشراء الأخير جاء بعد البيع، ما نقدر نبيعه بأثر رجعي.']],
 'f5-12':[[910*k,'أخذتي الأقل للمجموع كله. اختاري الأقل لكل صنف أول، بعدها اجمعي.']],
 'f5-13':[[4.8,'قسمتي على Ending Inventory. الـTurnover يعتمد على متوسط أول وآخر الفترة.']],
 'f5-15':[[52.5,'هذا ناتج استخدام متوسط Inventory. كتابك يستخدم Ending Inventory في حساب الأيام.']],
 'f5-17':[[147*k,'هذه تكلفة الوحدات المباعة، المطلوب قيمة المتبقي.']],
 'f5-19':[[16*k,'هذا متوسط الوحدة فقط. اضربيه في عدد الوحدات اللي انباعت.']],
 'f7-10':[[10800*k,'خصمتي الشطب من A/R فقط. خفّضي Allowance بنفس المبلغ.']],
 'f7-14':[[540*k,'خصمتي الرصيد السابق. Percent of Sales يحسب Expense نفسه.']],
 'f7-15':[[800*k,'هذا الرصيد المطلوب لنهاية الفترة. لسه عندك Credit سابق.']],
 'f7-16':[[660*k,'عاملتي الرصيد كأنه Credit. الرصيد Debit يحتاج تغطية أول.']],
 'f7-18':[[72*k,'حسبتي كامل مدة السند. جزء من Revenue سجّلناه في السنة الماضية.']],
 'f8-4':[[98900*k,'ضمّيتي السور إلى Land. السور له عمر محدد وحساب منفصل.']],
 'f8-10':[[2500*k,'هذا Expense سنة واحدة. المطلوب Accumulated لثلاث سنوات.']],
 'f8-11':[[8000*k,'هذا رقم أول سنة. حدّثي Beginning Book Value قبل تطبيق النسبة من جديد.']],
 'f8-12':[[1200*k,'حسبتي النسبة صح، لكن باقي تتحققين من حد Salvage.']],
 'f8-13':[[2400*k,'هذا Depreciation سنة كاملة. الآلة اشتغلت ثلاثة أشهر بس.']],
 'f8-20':[[3000*k,'استخدمتي عمر التحسين كله، لكن عقد الإيجار يخلص قبله.']],
 'f9-8':[[105*k,'ضربتي الإجمالي شامل الضريبة بـ5%. استخرجي السعر الأساسي أول.']],
 'f9-12':[[1500*k,'هذا الجزء اللي صار Revenue. المطلوب الباقي كـLiability.']],
 'f9-15':[[120*k,'حسبتي Interest فقط. المبلغ اللي بنحوّله للبنك يشمل Principal بعد.']],
 'f9-17':[[16,'حسبتي يوم إصدار السند ضمن الأيام. ابدئي من اليوم اللي بعده.']],
 'f9-19':[[80*k,'حسبتي فائدة الستين يوم كاملة. أول 15 يوم تخص السنة الأولى.'],[20*k,'حسبتي فائدة السنة الأولى. المطلوب الأيام المتبقية.']]
 }
 return rules[m.id]?.find(([x])=>Math.abs(x-value)<.0001)?.[1]||m.hint
}
const storyPages={19:55,20:56,21:56,22:57,23:60,24:59,collect:61,25:62,26:62,27:59,28:70,29:73,30:73,31:74,32:74,33:74,34:70,41:90,42:94,43:94,44:93,reserve:92,45:93,46:93,47:94,48:96,49:97,machine:96,50:98,51:100,52:99,53:100,54:101,55:103,56:102,depr:98,57:105,58:107,59:106,60:106,61:107,settle:108,62:108,63:108}
function taskPage(ch){
 const m=current()
 return m.ch===ch?(m.pg||storyPages[m.id]||pages[ch-1]):pages[ch-1]
}
function districtNear(){
 if(trialStart||carrying()||exam||production||arc||walk||hero.speed>.5)return 0
 return focusCh.find(ch=>dist(hero,sites[districts[ch][5]])<2.7)||0
}
let nearCh=0
function districtPrompt(){
 let ch=districtNear()
 if(nearCh===ch)return
 nearCh=ch
 $('districtDoor').hidden=!ch
 if(ch)$('districtDoor').textContent='★ تحدّيات '+districts[ch][0]+' • Ch '+ch
}
