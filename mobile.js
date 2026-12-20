const handheld=/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)
let nudges=0,lastNudge=-100
function banter(){
 if(time-lastNudge>8)nudges=0
 lastNudge=time
 const lines=['سمّي يا NAME، معك سامي فرع الطوارئ.','نعم؟ تراني واقف جنبك من بداية الترم.','يا NAME خلاص يلا، جود بتتخرج وهي تنتظر الفاتورة.','كل نقرة عليّ بريال. سجّليها Salaries Payable، للحين ما حوّلتي.','أبي إجازة. حتى الـ Inventory يتحرّك أكثر مني اليوم.','خلاص سامحتك، بس إذا سألوك مين وازن الدفتر قولي سامي كان موجود.']
 const s=storyText(lines[nudges++%lines.length])
 $('sami').innerHTML='<b>سامي</b>'+escapeText(s)
 sayUntil=time+5.5;musicFor(-2);if(nudges>1)toast(s)
}
function volumeAt(v){
 state.volume=+v;state.sound=v>0;unlock();save()
 $('loud').textContent=v+'%'
 $('volNote').textContent=v==0?'سامي يحرّك شفايفه من بعيد.':v<26?'سامي يهمس. ترى حتى الهمس محسوب ساعات عمل.':v>80?'يا '+state.name+'، تبغين أهل الحارة يحلّون معنا؟':'كذا تمام، لا توطّينها زيادة ترى أزعل.'
 tone(425,.12)
}
function bag(){
 if(arc||conversation||trialStart||production||writing)return
 show(head('شنطتك يا '+escapeText(state.name),'BALANCE CITY')+'<main class="bag"><div class="soundCard">'+portrait(-2,60)+'<div><b>صوت اللعبة <span id="loud">'+(state.sound?state.volume??65:0)+'%</span></b><input id="loudness" dir="ltr" aria-label="مستوى الصوت" type="range" min="0" max="100" value="'+(state.sound?state.volume??65:0)+'" oninput="volumeAt(this.value)"><div id="volNote">سامي يقول جرّبي ترفعين الصوت شوي.</div></div></div><div class="bagGrid">'+[['openBook()','خرائط الفصول'],['mapView()','المراحل'],['reports()','دفاتري'],['album()','هداياي'],['showCrew()','الفريق والملابس'],['help()','كيف ألعب؟'],['modal.close();lobby()','اختيار المسار']].map(([fn,t])=>'<button class="dark" onclick="'+fn+'">'+t+'</button>').join('')+(!exam&&!manual?'<button class="gold" onclick="modal.close();startDemo()">وردية مدى</button>':'')+'</div></main>')
}
function startPath(k){
 unlock();musicFor(-1);$('lobby').hidden=true;document.body.classList.remove('starting')
 if(exam)leaveExam()
 if(k==='final')return finalHub()
 if(k==='mada')return startDemo()
 if(k==='maps')return openBook()
 if(k==='mid')return midHub(Math.min(3,current().ch))
 speak()
}
function lobby(){
 document.body.classList.add('starting')
 $('lobby').hidden=false
 let prefix='<div class="welcome"><img class="badgeCity" src="badge.svg" alt=""><b dir="ltr" class="wordmark">BALANCE <em>CITY</em></b>'
 $('lobby').innerHTML=prefix+(!handheld?'<h2>المدينة على جوالك والآيباد</h2><p>افتحي نفس الرابط من جوالك أو الآيباد عشان تبدئين.</p><button class="gold" onclick="shareCity()">مشاركة رابط اللعبة</button>':
 '<div class="welcomeCast">'+portrait(14,75)+portrait(-1,104)+portrait(-2,75)+'</div><h2>وش نذاكر اليوم يا '+escapeText(state.name)+'؟</h2><div class="paths"><button onclick="startPath(\'mid\')"><b>الميد</b><small>CH 1 • 2 • 3</small></button><button onclick="startPath(\'final\')"><b>الفاينل</b><small>4 • 5 • 7 • 8 • 9</small></button></div><button class="gold resumeCity" onclick="startPath(\'story\')">'+(state.idx?'كمّلي القصة':'ابدئي بناء مشروعك')+' · '+(state.idx===steps.length?'تمّت':'Ch '+current().ch+' / '+current().level)+'</button><div class="miniLaunch"><button onclick="startPath(\'maps\')">خرائط ١ – ٩</button><button onclick="startPath(\'mada\')">جرّبي مدى</button></div>')+'</div>'
 paintPortraits()
}
function bootCity(){
 if(!handheld){lobby();$('hud').hidden=true;return}
 startWorld()
 $('menuCity').onclick=bag
 $('atlasKey').onclick=()=>openBook()
 $('goal').onclick=()=>mapView()
 $('sami').onclick=$('buddy').onclick=banter
 if(!/^#(mada|final|ch[45789])$/.test(location.hash))lobby()
 else requestAnimationFrame(openRoute)
 window.addEventListener('hashchange',()=>{if(!$('lobby').hidden)startPath('story');openRoute()})
}
let reviewingMid=0
function midHub(ch=1){
 reviewingMid=0
 let list=steps.filter(m=>m.ch===ch)
 show(head('تحدّي الميد','CHAPTERS 1 · 2 · 3')+'<main><div class="paths midTabs">'+[1,2,3].map(k=>'<button class="'+(k===ch?'gold':'dark')+'" onclick="midHub('+k+')">Ch '+k+'</button>').join('')+'</div><div class="soundCard">'+portrait([18,15,-2][ch-1],55)+'<div><b>'+chapters[ch-1]+'</b><br>اختاري مهمة بأي ترتيب. تقدّمك بالقصة محفوظ.</div></div><div class="row"><button class="dark" onclick="openBook('+ch+')">الخريطة والملخّص</button><button class="soft" onclick="openBook('+ch+',0,\'lab\')">جرّبي بنفسك</button></div>'+list.map(m=>'<button class="midJob" onclick="reviewingMid='+ch+';practice('+steps.indexOf(m)+')"><strong>'+m.level+' · '+m.title+'</strong><span>'+((state.midSolved||[]).includes(m.id)?'✓':'‹')+'</span></button>').join('')+'</main>')
}

async function shareCity(){
 try{
  if(navigator.share){await navigator.share({title:'Balance City',url:location.href});return}
  await navigator.clipboard.writeText(location.href);document.querySelector('.welcome p').textContent='نسخنا الرابط'
 }catch(e){if(e.name!=='AbortError')document.querySelector('.welcome p').textContent='انسخي الرابط من شريط العنوان'}
}
