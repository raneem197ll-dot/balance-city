const $=id=>document.getElementById(id),modal=$('modal'),reader=$('reader'),paper=$('paper')
const icons={jump:'M12 20V4m-7 7 7-7 7 7M5 20h14',focus:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0',ledger:'M5 3h15v18H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1M8 3v18m3-13h6m-6 5h4',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',help:'M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3v.1M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0',audio:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',go:'M21 3 3 10l8 3 3 8z',user:'M8 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0',cash:'M2 5h20v14H2zM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 12h.1m13.8 0h.1',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'}
function icon(n){return '<svg viewBox="0 0 24 24" fill="'+(n==='star'?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[n]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(b=>b.innerHTML=icon(b.dataset.icon)+b.innerHTML)
const key='balance-city-walk-v3',fresh=()=>({idx:0,name:'إمبراطورة',xp:0,outfit:'#dc3e73',journal:[],boxes:0,mistakes:[],sound:true,delivery:false,spot:null,shifts:0})
let state=fresh()
try{let s=JSON.parse(localStorage.getItem(key));if(s&&Array.isArray(s.journal)&&s.idx>=0&&s.idx<=steps.length)state={...fresh(),...s}}catch{}
if(state.name==='رنيم'||state.name==='إمبراطور')state.name='إمبراطورة'
if(state.spot)Object.assign(hero,state.spot)
setCast()
const save=()=>{state.spot=trialStart?{x:trialStart.x,z:trialStart.z,a:trialStart.a}:origin?{x:origin.x,z:origin.z,a:origin.a}:{x:hero.x,z:hero.z,a:hero.a};try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
const money=n=>(n<0?'−':'')+'$'+Math.abs(n).toLocaleString('en-US'),num=n=>Math.abs(n).toLocaleString('en-US'),escapeText=x=>String(x).replace(/[&<>"']/g,k=>'&#'+k.charCodeAt(0)+';')
let audio,toastTimer,bookPage=1,bookCh=1,draft=[],placed=[],selected=0,stock=[],phase='',manual=null,writing=false,transcript=false,replay=null,readOnly=false,sayUntil=0,oldAction='',lastPos=0
function unlock(){if(!state.sound)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume()}catch{}}
function tone(f,d=.13,v=.05,delay=0){if(!state.sound||!audio)return;let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;o.type=f<120?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(Math.max(.0001,v*(state.volume??65)/65),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d+.01)}
document.addEventListener('pointerdown',()=>unlock());document.addEventListener('click',e=>{if(e.target.closest('button'))tone(620,.055,.025)})
function toast(s){$('toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',2700)}
const delivery={1:[0,'سلّمي الصك في مقرّك'],7:[0,'ركّبي الرفوف'],8:[0,'وصّلي المستلزمات'],14:[2,'ودي تفاصيل الطلب للاستديو'],20:[3,'وصّلي البضاعة للمتجر'],21:[3,'نزّلي الكراتين في المتجر'],24:[6,'ودي الفاتورة لمكتب العملاء'],25:[4,'رجّعي القطعة للمستودع'],41:[1,'سلّمي نسخة الفاتورة'],machine:[7,'شغّلي خط الإنتاج'],payroll:[0,'سلّمي نواف إيصال التحويل'],service:[0,'سلّمي جود الصور']}
let production=null,prepared=null
function beltPoint(){return Math.sin((time-production.start)*1.22)*2.43}
function startLine(){
 let g=target()
 production={count:0,start:time,hit:-5}
 hero.z=g.z+2;hero.x=4.2;hero.a=pi/2;hero.speed=0;hero.y=0
 $('tags').hidden=true;document.body.classList.add('factory')
 $('subtitles').textContent='اختمي ٣ علب • اضغطي E لما العلبة توصل للشريط الأخضر'
 $('go').innerHTML='اختمي العلبة <bdi dir="ltr">0 / 3</bdi> <small>E</small>'
}
function pack(){
 if(time-production.hit<.45)return
 if(Math.abs(beltPoint())>.95){tone(179);$('subtitles').textContent='بدري أو متأخر شوي! انتظري العلبة على الأخضر';return}
 production.count++;production.hit=time;tone(680);tone(970,.22,.07,.09)
 $('go').innerHTML='اختمي العلبة <bdi dir="ltr">'+production.count+' / 3</bdi> <small>E</small>'
 $('subtitles').textContent='ختم ممتاز!  '+production.count+' / 3'
 if(production.count===3){
 prepared=current().id
 setTimeout(()=>{production=null;$('tags').hidden=false;document.body.classList.remove('factory');$('subtitles').textContent='';oldAction='';task()},390)
 }
}
const current=()=>exam||manual||replay||steps[Math.min(steps.length-1,state.idx)],done=()=>!exam&&state.idx===steps.length&&!manual&&!replay
const target=()=>carrying()?laptopSite():sites[done()?0:state.delivery&&!exam&&!manual&&!replay?delivery[current().id][0]:current().place]
const resident=()=>done()||carrying()?-1:current().npc
function built(){return state.idx>=3?1:state.idx===2?.48:0}
function stats(){
 let m=current(),len=steps.filter(x=>x.ch===m.ch).length
 $('profile').innerHTML=portrait(-1,34)+'<b>'+escapeText(state.name)+'</b>'
 $('crew').innerHTML=portrait(-2,35)+' فريقي';paintPortraits()
 $('cash').innerHTML=icon('cash')+money(finance(state.journal).bal.Cash);$('xp').innerHTML=icon('star')+state.xp+' XP'
 $('flag').textContent=m.ch;$('level').textContent=manual?'FREE PLAY':done()?'ALL CHAPTERS • 9 / 9':'CHAPTER '+m.ch+'  •  LEVEL '+m.level+' / '+len
 $('madaTry').hidden=!!(manual||exam||replay||trialStart);$('title').textContent=trialStart?'وردية تجريبية · '+(carrying()?'اللابتوب':'مدى'):carrying()?'ودّي المستند للابتوب':done()?'تمّت الرحلة':state.delivery&&!exam&&!manual?delivery[m.id][1]:m.title
 $('progress').style.width=(done()?100:(m.level-1)/len*100)+'%';$('audio').innerHTML=icon(state.sound?'audio':'mute');if(exam)examHud()
}
function speech(){
 if(done())return 'يا '+state.name+'، موسمنا اكتمل! خلّينا ناخذ صورة الفريق.'
 return introText(current())
}
function speak(read=false){
 let msg=speech();$('sami').innerHTML='<b>سامي</b>'+escapeText(msg);sayUntil=time+8
 if(read)tone(521,.11)
}
$('tags').innerHTML='<span class="tag" id="player"></span><span class="tag talk" id="sami"></span><span class="tag" id="buddy">سامي</span><button class="tag marker" dir="ltr" id="mark"></button><span class="tag" id="npc"></span>'
function tag(id,p,y,off=0){let el=$(id),[x,v,d]=proj(p.x,y,p.z);x=x*innerWidth/W+off;v=v*innerHeight/H
 let ok=d>.6&&v>4&&v<innerHeight+10&&x>5&&x<innerWidth-5
 el.hidden=!ok;if(ok){el.style.left=x+'px';el.style.top=v+'px'}return [x,v,ok]}
function labels(){
 if(scanArrival){
   const arrived=scanArrival;scanArrival=null
   if(journey()===arrived&&dist(hero,target())<2.35&&!modal.open&&!reader.open&&$('lobby').hidden){scanScreen();return}
 }
 if(nearCh||!$('districtDoor').hidden){nearCh=0;$('districtDoor').hidden=true}
 let g=target(),d=dist(hero,g),near=d<=2.35,r=resident(),label=near?(carrying()?journey().stage==='scan'?'افتحي اللابتوب':'امسحي المستند':journey()?.stage==='print'?'خذي المستند':needsScene()?'كلّمي '+actorInfo(currentScene()[0]).name:done()?'نهاية الرحلة':state.delivery&&!exam?delivery[current().id][1]:[52,'side0'].includes(current().id)&&prepared!==current().id?'شغّلي خط التغليف':current().tx?'افتحي الدفتر':'ابدئي المهمة'):walk?'وقّفي المشي':'امشي إلى '+g.ar
 if(oldAction!==label){$('go').innerHTML=icon(near?'ledger':'go')+label+'<small>E</small>';oldAction=label}
 let [px,py]=tag('player',hero,2.29+hero.y);let [sx,sy,ok]=tag('sami',sami,2.37);let talk=time<sayUntil&&ok&&hero.speed<.65
 $('sami').hidden=!talk;$('buddy').hidden=true
 if(talk){let e=$('sami'),w=e.offsetWidth/2;let left=clamp(sx,w+6,innerWidth-w-6);if(Math.abs(left-px)<w+26&&sy>py-22)sy=py-36
 e.style.left=left+'px';e.style.top=Math.max(sy,e.offsetHeight+78)+'px'}
 else tag('buddy',sami,2.37)
 let [mx,my,vis]=tag('mark',g,2.75+.09*sin(time*3))
 let mark=$('mark');let labelMark=g.en+'<span>'+Math.ceil(d)+' m</span>'
 if(vis&&mx>=65&&mx<=innerWidth-65&&mark.innerHTML!==labelMark)mark.innerHTML=labelMark
 if(!vis||mx<65||mx>innerWidth-65){mark.hidden=false;let right=delta(yaw,dir(hero,g))>0;mark.style.left=(right?innerWidth-76:76)+'px';mark.style.top='54%';mark.textContent=(right?'':'‹ ')+g.en+' '+Math.ceil(d)+'m'+(right?' ›':'')}
 else if(talk&&Math.abs(mx-sx)<164&&Math.abs(my-sy)<128)mark.style.top=Math.max(132,sy-$('sami').offsetHeight-19)+'px'
 if(r>=0&&d<11&&dist(crowd[r],g)<3.5&&dist(crowd[r],hero)>.85&&dist(crowd[r],sami)>.77){let p=crowd[r];let info=actorInfo(r);$('npc').textContent=info.name+' · '+info.job
 let [nx,ny,seen]=tag('npc',p,2.33*info.height)
 if(!seen||Math.abs(nx-px)<94&&Math.abs(ny-py)<55||talk&&Math.abs(nx-sx)<218&&Math.abs(ny-sy)<125||Math.abs(nx-mx)<112&&Math.abs(ny-my)<68)$('npc').hidden=true
 }else $('npc').hidden=true
 if(near&&!lastPos){tone(720,.13);if(carrying()){$('sami').innerHTML='<b>سامي</b>هذا اللابتوب، دخّلي الورقة بالماسح.';sayUntil=time+3}else if(!exam&&!done()&&!state.delivery){$('sami').innerHTML='<b>سامي</b>'+escapeText(needsScene()?'وصلنا. '+(r===-1?'عندي لك سالفة.':'اسمعي وش عند '+actorInfo(r).name+'، وبعدين نفتح الدفتر.'):'وصلنا! نكمّل من وين وقفنا؟');sayUntil=time+3.7}}
 lastPos=near
}
function nextScene(){
 const before=manual||replay||exam?null:steps[state.idx-1]
 manual=null;save();stats();speak();$('player').textContent=state.name;oldAction='';lastPos=false;if(done())return finishView()
 if(before&&before.ch+1===current().ch)welcomeChapter(current().ch)
}
function act(){if(conversation)return nextLine();if(arc||modal.open||reader.open)return;unlock();if(production){if(production.count<3)pack();return}let d=dist(hero,target());if(d>2.35){walk=!walk;if(walk)faceGoal();return}walk=false
 if(done())return finishView();if(journey())return startTrade();if(state.delivery&&!exam&&!manual)return complete(true)
 approach()}
$('go').onclick=$('mark').onclick=act
$('quitLine').onclick=()=>{if(!production||production.count===3)return;production=null;$('tags').hidden=false;document.body.classList.remove('factory');$('subtitles').textContent='';oldAction='';stats();speak()}
function show(html){keys={};joy=[0,0];walk=false;paper.innerHTML=html;paintPortraits();if(!modal.open)modal.showModal();modal.scrollTop=0}
function head(name,sub='',book=false){return '<header><strong>'+name+'<small>'+sub+'</small></strong>'+(book?'<button onclick="openBook(current().ch)">خريطة Ch '+current().ch+'</button>':'')+'<button onclick="closeModal()" aria-label="إغلاق">✕</button></header>'}
function closeModal(){if(writing)return;if(trialStart)return exitDemo();if(examResult){leaveExam();return finalHub()}modal.close();if(exam&&routeMode==='desk'){let ch=exam.ch;leaveExam();return finalHub(ch)}if(replay){replay=null;stats();if(reviewingMid)return midHub(reviewingMid)}}
modal.oncancel=e=>{e.preventDefault();closeModal()}
let coached=false
function task(loaded=false){
 if(!loaded&&current().tx&&(journey()||trialStart||!state.quick&&!replay&&(!exam||routeMode==='city'))){phase='';return startTrade()}
 coached=exam?!!season.active?.assisted:false
 if(exam&&examResult)return finalHub()
 selected=0;placed=[];stock=[];draft=[];let m=current()
 phase=m.pick||[29,30].includes(m.id)?'stock':m.type==='number'?'number':m.tx?'post':'sort'
 workstation()
}
function slip(m){return sourceSlip(m)}
function workstation(){
 let m=current(),body=''
 if(phase==='post'){
 let options='<option value="">Account…</option>'+(exam?[...new Set([...accounts.filter(a=>a!=='Sales Returns'),...m.tx.map(x=>x[0]),'Delivery Expense','Purchases','Sales Discounts','Interest Revenue','Sales Returns and Allowances','Gain on Disposal','Loss on Disposal','Credit Card Expense','Factoring Fee Expense','Discounts Lost','Purchases Returns and Allowances'])].sort():accounts).map(a=>'<option>'+a+'</option>').join('')
 body='<h3>General Journal</h3><table class="entries"><tr><th>Account</th><th>Debit</th><th>Credit</th></tr>'+m.tx.map((_,i)=>((m.final?m.pair:m.tx.length===4)&&i%2===0?'<tr><th colspan="3">Entry '+(i/2+1)+'</th></tr>':'')+'<tr><td><select aria-label="Account '+(i+1)+'" id="a'+i+'">'+options+'</select></td>'+['d','c'].map(k=>'<td><input inputmode="decimal" placeholder="—" aria-label="'+(k==='c'?'Credit ':'Debit ')+(i+1)+'" id="'+k+i+'" oninput="totals()"></td>').join('')+'</tr>').join('')+'<tr><td>Total</td><td id="deb">0</td><td id="cre">0</td></tr></table><p class="muted" dir="rtl">لكل سطر اختاري حساب ومبلغ في عمود واحد. '+((m.final?m.pair:m.tx.length===4)?(m.restore||m.id===46?'رجّعي الحساب أول، بعدها التحصيل.':'أول قيد لـSales أو المرتجع، والثاني لحركة التكلفة.'):'')+'</p>'
 }else if(phase==='number')body='<h3>Calculation slip</h3><p class="muted" dir="rtl">دخّلي الناتج بالأرقام. '+(stock.length?'سحبتي ٨ كراتين، احسبي تكلفتها.':'')+'</p><input aria-label="المبلغ" onkeydown="if(event.key===\'Enter\')check()" id="amount" placeholder="0" inputmode="decimal">'+(stock.length?'<div class="note">'+stock.map(n=>'$'+(m.prices||[10,14])[n<5?0:1]).join(' + ')+'</div>':'')
 else body='<div id="move"></div>'
 show(head(m.title,'Chapter '+m.ch+(m.level==='+'?'   /   Free Play':'   /   Level '+m.level)+(exam?(round?' • جولة الحسم '+(round.pos+1)+'/5':' • تدريب مستقل'):(replay?' • تدريب بدون ترحيل':'')),true)+(exam?'<div class="examBar"><button onclick="finalHub('+m.ch+')">كل مهام الفصل</button><span>'+(m.tx?'JOURNAL':m.pick?'PICK & PACK':m.type==='sort'?'SORT':'CALCULATE')+' · ص '+m.pg+'</span><button onclick="backStory()">رجوع للقصة</button></div>':'')+'<div class="spread"><section class="leaf">'+workVoice(m)+slip(m)+'<p dir="rtl">'+escapeText(m.ar.replace(/رنيم/g,state.name))+'</p><div dir="rtl" class="row"><button class="soft" onclick="hint()">تلميح سامي</button><button class="soft" onclick="openBook(current().ch,taskPage(current().ch))">خريطة الفكرة</button><button class="soft" onclick="studyPage(current().ch,taskPage(current().ch))">ادرسي هذا الجزء</button><button class="soft" onclick="hint(true)">خطوات الحل</button></div><div dir="rtl" id="hint"></div></section><section class="leaf">'+body+'<div id="fb" dir="rtl"></div><footer><button class="gold" onclick="check()">'+({post:'اعتمدي القيد',stock:'اسحبي الشحنة',number:'اعتمدي الحساب',sort:'اعتمدي التوزيع'})[phase]+'</button></footer></section></div>')
 ledgerView();if($('move'))drawChoices()
}
function hint(full=false){
 coached=true
 if(exam)return examHelp(full)
 let m=current();$('hint').innerHTML='<div class="note">'+(full&&m.tx&&phase==='post'?journalRows(m.tx,false):'')+escapeText((full?m.ex:m.hint)||m.en)+'</div>'
}
function drawChoices(){
 if($('fb'))$('fb').innerHTML=""
 let m=current()
 if(phase==='stock'){$('move').innerHTML='<h3>Pick list · '+stock.length+' / 8</h3><p dir="rtl">اضغطي الكراتين بالترتيب اللي تطلع فيه.</p>'+[0,1].map(j=>'<h3>'+(j?'Last delivery':'First delivery')+'</h3><div class="row">'+Array.from({length:5},(_,n)=>{let k=j*5+n;return '<button class="chip box '+(stock.includes(k)?'sel':'')+'" onclick="pick('+k+')">'+(stock.includes(k)?'#'+(stock.indexOf(k)+1):'$'+(m.prices||[10,14])[j])+'</button>'}).join('')+'</div>').join('')+'<br><button class="soft" onclick="stock=[];drawChoices()">إعادة</button>';return}
 let order=m.items.map((_,i)=>i).sort((a,b)=>sin(a*52+1+m.level)-sin(b*52+1+m.level))
 if(placed[selected]!==undefined)selected=order.find(i=>placed[i]===undefined)
 $('move').innerHTML='<p dir="rtl">اختاري ورقة واضغطي مكانها. اضغطي × عشان ترجّعين ورقة.</p><div class="row">'+order.filter(i=>placed[i]===undefined).map(i=>'<button class="chip '+(selected===i?'sel':'')+'" draggable="true" ondragstart="selected='+i+'" onclick="selected='+i+';drawChoices()">'+m.items[i].en+'</button>').join('')+'</div><br><div class="grid">'+m.zones.map((z,i)=>'<button class="slot" ondragover="event.preventDefault()" ondrop="event.preventDefault();dropItem('+i+')" onclick="dropItem('+i+')">'+z.en+m.items.map((t,j)=>placed[j]===i?'<span>'+t.en+' <i role="button" aria-label="إرجاع '+t.en+'" onclick="event.stopPropagation();delete placed['+j+'];selected='+j+';drawChoices()">×</i></span>':'').join('')+'</button>').join('')+'</div>'
}
function dropItem(i){if(selected===undefined)return;placed[selected]=i;drawChoices();tone(420+i*60)}
function pick(i){if(stock.includes(i))stock=stock.slice(0,stock.indexOf(i));else if(stock.length<8)stock.push(i);drawChoices()}
function val(id){let t=$(id).value.trim().replace(/[٠-٩]/g,a=>a.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/[,،٬ $]/g,'');return !t?0:/^\d+(\.\d+)?$/.test(t)?+t:NaN}
function totals(){balanceFlag();for(let k of ['d','c'])$(k==='d'?'deb':'cre').textContent=num(sum(current().tx.map((_,i)=>val(k+i)||0)))}
function fail(msg,penalty=true){
 if(penalty)coached=true
 if(exam&&penalty)markHelp(true)
 if(!exam&&!replay&&penalty){state.xp=Math.max(0,state.xp-5);if(!manual&&!state.mistakes.includes(state.idx))state.mistakes.push(state.idx);save();stats()}
 tone(170,.23);$('fb').innerHTML='<div class="note error">'+(penalty&&!replay&&!exam?'−5 XP · ':'')+escapeText(msg)+'</div>';$('fb').scrollIntoView({block:'nearest'})
}
function check(){
 let m=current()
 if(phase==='stock'){if(stock.length!==8)return fail('باقي ما سحبتي ٨ وحدات.',false)
 if(stock.some((n,i)=>(n<5)!==((i<5)===(m.id===29||m.pick==='FIFO'))))return fail('راجعي ترتيب الدفعات. خلّصي الخمس من الدفعة المطلوبة أول ثم خذي ثلاث من الثانية.')
 phase='number';return workstation()}
 if(phase==='sort'){
 if(m.items.some((_,i)=>placed[i]===undefined))return fail('باقي أوراق ما توزّعت.',false)
 let j=m.items.findIndex((x,i)=>placed[i]!==x.z);if(j>=0)return fail('شيّكي مكان '+m.items[j].en+' • '+m.hint)}
 if(phase==='number'){
 if(!$('amount').value.trim())return fail('اكتبي الناتج أول.',false)
 if(val('amount')!==m.answer)return fail(exam?diagnosis(m,val('amount')):m.hint)
 if(m.tx){phase='post';workstation();$('fb').innerHTML='<div class="note success">ضبطت! الناتج '+m.answer+'، الحين سجّلي العملية.</div>';return}}
 if(phase==='post'){
 let list=m.tx.map((_,i)=>[$('a'+i).value,val('d'+i)-val('c'+i)])
 if(list.some(([a,n],i)=>!a||!n||!Number.isFinite(n)||val('d'+i)&&val('c'+i)))return fail('كل سطر يحتاج حساب، ومبلغ في Debit أو Credit بس.',false)
 if(sum(list.map(q=>q[1]))!==0)return fail('Debit و Credit ما تساووا. الفرق '+money(Math.abs(sum(list.map(q=>q[1]))))+'.')
 if(!validPost(m.tx,list,m.final?!!m.pair:m.tx.length===4)){let mismatch=list.find(([a,n])=>!m.tx.some(([b])=>a===b));if(mismatch)return fail('راجعي اختيار '+mismatch[0]+'. '+m.hint)
 let wrong=list.find(([a,n])=>!m.tx.find(([b,v])=>a===b&&Math.sign(n)===Math.sign(v)))
 return fail(wrong?'راجعي جهة '+wrong[0]+'. '+m.hint:'القيد متوازن، راجعي المبالغ وترتيب القيود. '+m.hint)}
 draft=list}
 post()
}
function journalRows(tx,animate=false){return '<table class="ink"><tr><th>Account</th><th>Debit</th><th>Credit</th></tr>'+tx.map(([a,n],i)=>'<tr>'+[(n<0?' ':'')+a,n>0?num(n):'',n<0?num(n):''].map((v,j)=>'<td><span '+(animate?'class="write" style="--d:'+(i*.48+j*.11)+'s"':'')+'>'+v+'</span></td>').join('')+'</tr>').join('')+'</table>'}
function post(){
 if(writing)return
 if(exam)return scoreCase()
 let m=current(),wasReplay=!!replay,wasManual=!!manual,tx=m.tx&&!wasReplay,old=finance(state.journal),before=state.idx
 if(!wasReplay){
 prepared=null
 if(!wasManual)state.inbox=null
 if(tx)state.journal.push({tx:draft,ch:m.ch,title:m.title,index:state.idx,doc:sourcePaper(m,true)})
 state.xp+=wasManual?30:m.tx?75:50
 if(!wasManual&&delivery[m.id])state.delivery=true
 else if(!wasManual)state.idx++
 else {state.shifts++;if(m.id==="side1")state.pending=50;if(m.id==="side2")state.pending=0}
 if([20,21,25].includes(m.id))state.boxes=Math.min(4,state.boxes+1)
 if([23,24,41].includes(m.id))state.boxes=Math.max(0,state.boxes-1)
 save()}
 let after=finance(state.journal),log=tx?[...new Set(m.tx.map(t=>t[0]))].map(a=>'<div class="line"><span>'+a+'</span><b>'+signed(old.bal[a])+' → '+signed(after.bal[a])+'</b></div>').join(''):''
 let delay=m.tx ? .48*m.tx.length+.23 : .4
 if(reviewingMid&&wasReplay){state.midSolved=[...new Set([...(state.midSolved||[]),m.id])]}
 let earned=giftFor(m,coached)
 writing=true;show('<header><strong>'+(wasReplay?'تمّ التدريب':tx?'تم الترحيل • Posted':'ضبطت يا '+escapeText(state.name))+'</strong><small>'+(wasReplay?'PRACTICE':wasManual?'+30 XP':tx?'+75 XP':'+50 XP')+'</small></header>'+bannerFor(m,wasReplay?'practice':wasManual?'shift':state.delivery?'pending':'story')+giftBar(earned)+'<div class="spread"><section class="leaf"><h3>'+(m.tx?'General Journal':'Workpaper')+'</h3>'+(tx?docButton(state.journal.at(-1),state.journal.length-1):'')+(m.tx?journalRows(draft,true):phase==='number'?'<h2 class="ink">'+m.answer+'</h2>':m.items.map(u=>'<div class="line">'+u.en+' → '+m.zones[u.z].en+'</div>').join(''))+'<div class="note" dir="rtl">'+escapeText(m.ex)+'</div></section><section class="leaf">'+(tx?'<h3>Ledger • Before → After</h3><div class="write" style="--d:'+delay+'s">'+log+'<div class="note success">Assets = Liabilities + Equity<br>'+money(after.A)+' = '+money(after.L)+' + '+money(after.Q)+'<br>Net Income &nbsp; '+money(after.NI)+'</div></div>':'<h3>Chapter '+m.ch+' • '+chapters[m.ch-1]+'</h3><p dir="rtl">'+(wasReplay?'تدريب مستقل. ما تكرّر أي قيد في شركتك.':m.id===2?'جاهزة تشوفين مقرّك يرتفع؟':'ورقة عمل مستقلة. أرصدة شركتك باقية مثل ما هي.')+'</p>')+'<footer><button id="continue" disabled class="gold">'+(wasReplay?(reviewingMid?'رجوع للميد':'رجوع للمدينة'):state.delivery?delivery[m.id][1]:m.id===2?'ابني المقر':'كمّلي الرحلة')+' ‹</button></footer></section></div>')
 party()
 if(m.tx)m.tx.forEach((_,i)=>tone(385+i*110,.16,.04,i*.44));tone(880,.3,.05,delay)
 setTimeout(()=>{let btn=$('continue');if(!btn)return;btn.disabled=false;btn.onclick=()=>{writing=false;modal.close();if(wasReplay){if(trialStart)return exitDemo();replay=null;if(reviewingMid)return midHub(reviewingMid);return}
 if(state.delivery&&!wasManual){stats();speak();if(dist(hero,target())>2.35)faceGoal();oldAction='';return}
 cinematic(m,wasManual)}},(delay+.33)*1000)
}
function signed(n){return n?num(n)+(n>0?' Dr':' Cr'):'0'}
function complete(){let m=current();if(m.id==='machine')state.machine=true;if(m.id===7)state.shelf=true;state.delivery=false;state.idx++;save();cinematic(m,false)}
function cinematic(m,extra){
 oldBuild=buildLevel;buildLevel=built();let big=oldBuild!==buildLevel||[7,19,48,'machine'].includes(m.id)
 arc={t:0,len:big?3.45:2.18,obj:sites[delivery[m.id]?.[0]??m.place],npc:m.npc,big,mission:m.id}
 document.body.classList.add('film');$('subtitles').textContent=(delivery[m.id]?'خلّصتي الجزء '+m.level+' من '+steps.filter(q=>q.ch===m.ch).length+' في Chapter '+m.ch+' • ':'')+storyText(script[m.id][3])
 ;[392,494,587,784].forEach((f,i)=>tone(f,.35,.075,.14*i));if(big)for(let i=0;i<6;i++)tone(96+i*11,.24,.1,.45+i*.31)
}
const table=(heads,rows)=>'<table><thead><tr>'+heads.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
function reports(idx=0,acc='Cash'){
 const list=state.journal,f=finance(list),b=f.bal,live=accounts.filter(a=>list.some(q=>q.tx.some(r=>r[0]===a))),titles=['Journal','Ledger','Trial Balance','Income Statement','Balance Sheet','Equity','Cash Flows','Documents']
 const rows=(group,k=1)=>groups[group].filter(a=>b[a]).map(a=>[a,money(b[a]*k)])
 let out=''
 if(idx===7)out=archiveDocs(list)
 if(idx===0)out=list.slice().reverse().map((m,i)=>'<section class="card"><b>#'+(list.length-i)+' · Ch '+m.ch+' &nbsp; <bdi>'+escapeText(m.title)+'</bdi></b>'+docButton(m,list.length-i-1)+journalRows(m.tx)+'</section>').join('')||'<p dir="rtl">الدفتر ينتظر أول عملية. امشي للبنك واعتمدي قيد الاستثمار.</p>'
 if(idx===1){
 let run=0,log=[]
 list.forEach((m,i)=>m.tx.forEach(([a,n])=>{if(a===acc){run+=n;log.push(['#'+(i+1)+' · <bdi>'+m.title+'</bdi>',n>0?num(n):'',n<0?num(n):'',signed(run)])}}))
 let td=log.filter(row=>row[1]).map(row=>row[1]),tc=log.filter(row=>row[2]).map(row=>row[2]);let tAccount='<div class="taccount"><b>'+acc+'</b><div><span>Debit<br>'+td.join('<br>')+'</span><span>Credit<br>'+tc.join('<br>')+'</span></div></div>'
 out='<select onchange="reports(1,this.value)" aria-label="Ledger account">'+accounts.map(a=>'<option '+(a===acc?'selected':'')+'>'+a+'</option>').join('')+'</select>'+tAccount+table(['J. Ref','Debit','Credit','Balance'],log)+'<div class="note">'+acc+' • '+signed(run)+'</div>'}
 if(idx===2){let t=live.map(a=>[a,b[a]>0?num(b[a]):'',b[a]<0?num(b[a]):'']);let dr=sum(live.map(a=>Math.max(0,b[a]))),cr=sum(live.map(a=>Math.max(0,-b[a])));out=table(['Account','Debit','Credit'],[...t,['<b>Total</b>',num(dr),num(cr)]])}
 if(idx===3)out=table(['Period to date','USD'],[['Sales Revenue',money(-b['Sales Revenue'])],['Less · Sales Returns',money(b['Sales Returns'])],['Net Sales',money(-b['Sales Revenue']-b['Sales Returns'])],['Less · COGS',money(b.COGS)],['<b>Gross Profit • Merchandise</b>',money(-b['Sales Revenue']-b['Sales Returns']-b.COGS)],['Service Revenue',money(-b['Service Revenue'])],...rows('Expenses').filter(([name])=>name!=='COGS'),['Total expenses excl. COGS',money(f.E-b.COGS)],['<b>Net income (loss)</b>',money(f.NI)]])
 if(idx===4)out=table(['Assets','USD'],[...rows('Assets'),['<b>Total assets</b>',money(f.A)]])+'<br>'+table(['Liabilities & Equity','USD'],[...rows('Liabilities',-1),['Total liabilities',money(f.L)],...rows('Equity',-1),['Retained Earnings (incl. current income)',money(f.NI)],['Total equity',money(f.Q)],['<b>Liabilities + Equity</b>',money(f.L+f.Q)]])+'<div class="note success">'+money(f.A)+' = '+money(f.L)+' + '+money(f.Q)+'</div>'
 if(idx===5)out=table(['Statement of Equity','USD'],[['Beginning equity','$0'],['Stock issued',money(-b['Common Stock'])],['Net income (loss)',money(f.NI)],['Dividends','$0'],['Ending equity',money(f.Q)]])
 if(idx===6){
 let invFlow=0,fin=0
 list.forEach(m=>{let net=sum(m.tx.filter(([a])=>a==='Cash').map(r=>r[1]));if(net&&m.tx.some(([a])=>a==='Land'||a==='Equipment'))invFlow+=net
 else if(net)fin-=sum(m.tx.filter(([a])=>a===note||a==='Common Stock').map(q=>q[1]))})
 out=table(['Cash flows • USD','Net'],[['Operating activities',money(b.Cash-invFlow-fin)],['Investing activities',money(invFlow)],['Financing activities',money(fin)],['Beginning cash','$0'],['Ending cash',money(b.Cash)]])+'<p class="muted" dir="rtl">دفع الفائدة ضمن Operating activities. العمليات غير النقدية ما تدخل في التدفقات.</p>'}
 show(head('دفاتر '+escapeText(state.name),'BALANCE CITY • '+list.length+' DOCUMENTS')+'<nav dir="ltr">'+titles.map((t,i)=>'<button class="'+(idx===i?'active':'')+'" onclick="reports('+i+')">'+t+'</button>').join('')+'</nav><main dir="ltr"><h2>'+titles[idx]+'</h2>'+out+'</main>')
}
function mapView(ch=0){
 if(trialStart)return
 if(exam)return finalHub(exam.ch)
 let m=current()
 show(head('خريطة الرحلة',state.idx+' / '+steps.length+' LEVELS')+'<main><div class="row"><button class="gold" onclick="closeModal();if(!walk)act()">تابعي مهمتك</button><button class="dark" onclick="finalHub()">★ موسم الفاينل</button><button class="soft" onclick="mapView(-1)">أخطائي • '+state.mistakes.length+'</button><button class="soft" onclick="jobs()">ورديات إضافية</button></div><br><div class="grid">'+chapters.map((name,i)=>{let s=steps.filter(t=>t.ch===i+1),n=s.filter(x=>steps.indexOf(x)<state.idx).length;return '<button class="card '+(ch===i+1||!ch&&m.ch===i+1?'on':'')+'" onclick="mapView('+(i+1)+')"><b dir="ltr">'+(i+1)+'. '+name+'</b>'+n+' / '+s.length+' '+(n===s.length?'✓':i+1>m.ch?'• مقفل':'')+'</button>'}).join('')+'</div><br>'+(ch===-1?'<h3>راجعي اللي لخبطك</h3>':'<div class="row"><h3>Chapter '+(ch||m.ch)+'</h3><button class="soft" onclick="openBook('+(ch||m.ch)+')">خريطة الفصل</button></div>')+steps.map((t,i)=>(ch===-1?state.mistakes.includes(i):t.ch===(ch||m.ch))?'<div class="line"><span>'+t.ch+'.'+t.level+' &nbsp; '+t.title+' • '+sites[t.place].ar+'</span>'+(i<state.idx?'<button class="soft" onclick="practice('+i+')">تدريب ↺</button>':i===state.idx?'أنتِ هنا':'مقفل')+'</div>':'').join('')+(ch===-1&&!state.mistakes.length?'ما عندك أخطاء مسجّلة. كفو!':'')+'</main>')
}
function practice(i){replay=steps[i];task()}
function finishView(){
 show(head('كفو يا '+escapeText(state.name)+'!','9 CHAPTERS • '+state.xp+' XP')+'<main class="center"><h2>من صورة باب إلى جناح '+brand()+'</h2>'+crewPhoto()+'<p>خلصتي '+steps.length+' مرحلة وسجّلتي '+state.journal.length+' عملية. خذي لك لفة بالمدينة، أو افتحي وردية جديدة.</p><footer><button class="gold" onclick="jobs()">وردية جديدة</button><button class="soft" onclick="reports(4)">Balance Sheet</button><button class="dark" onclick="finalHub()">★ موسم الفاينل</button><button class="soft" onclick="mapView(-1)">راجعي أخطائي</button></footer></main>')
}
function jobs(){
 if(exam)leaveExam()
 if(state.delivery)return show(head('معك توصيل')+'<main>سلّمي الطلب اللي معك أول.</main>')
 if(state.idx<3)return show(head('ورديات إضافية')+'<main>أول ما تبنين المقر في Level 3، يمديك تستقبلين عملاء وتوظفين نواف وتدفعين له بين المراحل.</main>')
 show(head('وردية حرّة','LIVE LEDGER')+'<main><p>هذي العمليات تدخل دفاتر شركتك. كل وردية مكتملة تكسبك 30 XP.</p><div class="grid"><button class="card" onclick="job(0)">استقبلي عميلة • Studio</button><button class="card" onclick="job(1)">شغّلي نواف • HQ</button><button class="card" '+(!state.pending?'disabled':'')+' onclick="job(2)">حوّلي لنواف • Bank</button></div><br><button class="soft" onclick="manual=null;closeModal();nextScene()">رجوع للقصة</button></main>')
}
function job(i){
 let price=(state.shifts%4+2)*50,due=state.pending||0
 if(i===1&&finance(state.journal).bal.Cash<Math.max(0,...steps.slice(state.idx).map((_,j)=>-sum(steps.slice(state.idx,state.idx+j+1).flatMap(m=>(m.tx||[]).filter(([a])=>a===cash).map(q=>q[1])))))+50)return toastJob('خلّي احتياطي لتكاليف القصة. استقبلي عميلة قبل الوردية التالية.')
 if(i===1&&due)return toastJob('حوّلي مستحقات نواف أول ثم افتحي له وردية ثانية.')
 if(i===2&&finance(state.journal).bal.Cash<due)return toastJob('Cash ما يكفي. خلّصي طلب تصوير أول.')
 let tx=[[[cash,price],['Service Revenue',-price]],[['Salaries Expense',50],[sp,-50]],[[sp,due],[cash,-due]]][i]
 manual={ch:i===0?2:3,id:'side'+i,title:['تغليف الصور','وردية نواف','تحويل الراتب'][i],ar:['ختمتي علب الصور لجود واستلمت طلبها. دفعت بمدى '+money(price)+' الحين.','نواف خلّص ورديته الإضافية بـ $50 ولسه ما دفعنا.','حوّلي '+money(due)+' عن الوردية الإضافية المسجّلة.'][i],en:['Cash service '+money(price),'Accrue wages $50','Pay outstanding wages '+money(due)][i],npc:i===0?14:15,place:[2,0,8][i],tx,hint:tx[0][0]+' Dr / '+tx[1][0]+' Cr',ex:tx[0][0]+' Dr / '+tx[1][0]+' Cr',level:'+'}
 closeModal();stats();speak();if(dist(hero,target())>2.35)act()
}
function toastJob(t){show(head('وردية نواف')+'<main>'+t+'<footer><button class="gold" onclick="jobs()">الورديات</button></footer></main>')}
function profile(){wardrobeOpen()}
function rename(){applyLook()}
function help(){show(head('دليلك للمدينة')+'<main><p>حرّكي العصا أو استخدمي الأسهم أو WASD. اسحبي على الشارع بإصبعك أو بالماوس عشان تلفّين الكاميرا. الزر الذهبي أو E يمشّيك للهدف ويفتح المهمة بعد الوصول. للقفز اضغطي مسافة أو زر القفز. اضغطي على سامي كم مرة وشوفي وش يقول.</p><p>عند البيع قدّمي جهاز مدى للعميلة وهي تمرّر بطاقتها. عند الشراء ادفعي ببطاقة المشروع. خذي الورقة للابتوب وامسحيها، بعدين سجّلي Debit وCredit.</p><p>افتحي خريطة الفهم واضغطي على أي فرع. جرّبي تحريك السهم في المختبر. الميد ١–٣، وتركيز الفاينل ٤ و٥ و٧ و٨ و٩، والفصل ٦ في القصة والخرائط. التقدّم محفوظ محليًا على جهازك.</p><button class="dark" onclick="jobs()">الورديات</button> <button class="soft" onclick="restart()">بداية من جديد</button></main>')}
function restart(){show(head('بدء رحلة جديدة')+'<main>بتنمسح بيانات هذه الرحلة من هذا المتصفح. متأكدة؟<footer><button class="dark" onclick="localStorage.removeItem(key);location.reload()">ابدئي من الصفر</button><button class="soft" onclick="closeModal()">إلغاء</button></footer></main>')}
$('profile').onclick=profile;$('audio').onclick=()=>{state.sound=!state.sound;unlock();tone(560);stats();save()}
$('goal').onclick=$('map').onclick=()=>mapView();$('help').onclick=help;$('reports').onclick=()=>reports();$('cash').onclick=()=>reports(4);$('book').onclick=()=>openBook()
window.addEventListener('pagehide',save)
$('giftIcon').innerHTML=wrapped();initGifts()
buildLevel=built();if(state.spot&&dist(hero,target())>2.35)faceGoal();stats();$('player').textContent=state.name;speak()
function openRoute(){
 if(race||conversation||arc||production||writing||reader.open||trialStart)return
 const route=location.hash.slice(1)
 if(route==='mada')return startDemo()
 if(route==='final')finalHub()
 if(/^ch[45789]$/.test(route))finalHub(Number(route.slice(2)))
}
bootCity()
