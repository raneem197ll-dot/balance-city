// Voices for every speaking character, street chatter between walkers, living city ambience,
// a better invoice viewer and the opening chronicle (the plot frame for the nine lanterns).
(()=>{
const $$=id=>document.getElementById(id)
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
const on=()=>(typeof state!=='undefined'?state.sound!==false:true)&&localStorage['bc-voices']!=='off'
let voice=null
function pick(){
 if(!window.speechSynthesis)return null
 const vs=speechSynthesis.getVoices().filter(v=>/^ar/i.test(v.lang))
 return vs.find(v=>/saudi|SA/i.test(v.lang+v.name))||vs.find(v=>/Majed|Tarik|Maged/i.test(v.name))||vs[0]||null
}
if(window.speechSynthesis){speechSynthesis.onvoiceschanged=()=>{voice=pick()};voice=pick()}
// Each character gets their own pitch/rate so they do not all sound the same.
const FEMALE=/مها|جود|سارة|نورة|لمى|ريم|هند|دانة|لولوة|أم/
const PROFILE={sami:{pitch:.78,rate:.98},f:{pitch:1.45,rate:1.02}}
function profile(name){
 if(name==='سامي')return PROFILE.sami
 const h=[...name].reduce((a,c)=>a+c.charCodeAt(0),0)
 return FEMALE.test(name)?{pitch:1.3+(h%4)*.07,rate:.98+(h%3)*.03}:{pitch:.8+(h%5)*.08,rate:.92+(h%4)*.04}
}
function say(text,name,vol=1){
 if(!on()||!window.speechSynthesis)return
 voice=voice||pick();if(!voice)return
 const t=strip(text);if(!t)return
 const u=new SpeechSynthesisUtterance(t),p=profile(name||'');u.voice=voice;u.lang=voice.lang;u.pitch=p.pitch;u.rate=p.rate;u.volume=vol
 speechSynthesis.speak(u)
}
function hush(){try{speechSynthesis.cancel()}catch{}}
window.CHAR={say,hush}

/* ----- speaker button + auto read for the story scenes ----- */
const _rs=window.refreshScene
if(_rs)window.refreshScene=function(){
 _rs.apply(this,arguments)
 try{
  const c=conversation,name=actorInfo(c.speaker).name,box=$$('conversation')
  hush();say(voiceLine,name)
  const b=document.createElement('button');b.className='voiceBtn';b.type='button';b.setAttribute('aria-label','اسمعي الكلام');b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4zM15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/></svg>'
  b.onclick=()=>{hush();say(voiceLine,name)}
  box.appendChild(b)
 }catch(e){}
}
const _end=window.endScene
if(_end)window.endScene=function(){hush();return _end.apply(this,arguments)}

/* ----- Sami's speech bubble is read aloud when it changes ----- */
const sami=$$('sami');let lastSami=''
if(sami)new MutationObserver(()=>{
 const t=strip(sami.textContent);if(!t||t===lastSami||sami.hidden||document.body.classList.contains('dialogue'))return
 lastSami=t;const body=t.replace(/^سامي\s*/,'');hush();say(body,'سامي')
 clearTimeout(lastSami.t);setTimeout(()=>{lastSami=''},9000)
}).observe(sami,{childList:true,characterData:true,subtree:true})

/* ----- voice toggle in the corner ----- */
const tg=document.createElement('button');tg.id='voiceTg';tg.type='button'
const paint=()=>{const o=localStorage['bc-voices']!=='off';tg.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4z"/>'+(o?'<path d="M15.5 8.5a5 5 0 010 7"/>':'<path d="M22 9l-6 6M16 9l6 6"/>')+'</svg>';tg.setAttribute('aria-label',o?'إيقاف أصوات الشخصيات':'تشغيل أصوات الشخصيات');tg.title=o?'أصوات الشخصيات: شغّالة':'أصوات الشخصيات: مطفية'}
tg.onclick=()=>{localStorage['bc-voices']=localStorage['bc-voices']==='off'?'on':'off';hush();paint();if(localStorage['bc-voices']!=='off')say('رجعت أسمعك يا إمبراطور','سامي')}
paint();document.body.appendChild(tg)

/* ----- street chatter: neighbours talk to each other ----- */
const LINES=[
 ['وش أخبارك اليوم؟','الحمد لله، الحساب متوازن!'],['شفت الفاتورة الجديدة؟','إي والله، الخصم 2/10 ما يتفوّت.'],
 ['القهوة علي اليوم','لا لا، سجّلها على الحساب.'],['تأخرت الشحنة','قلت لك ركّزوا على الـFOB.'],
 ['كم رصيد الصندوق؟','مئتين بالضبط، ما نقص ريال.'],['الإيجار مدفوع مقدّم؟','إي، وينزل شهر بشهر.'],
 ['الأسبوع الجاي الجرد','يا ساتر، جهّز الأرقام من الحين.'],['سمعت عن الإمبراطور؟','يقولون قيوده ما تغلط أبد.'],
 ['وين الدفتر حقي؟','عند سامي، يراجع الميزان.'],['عندك فكّة؟','ما عندي، بس عندي شيك تحت التحصيل.']
]
let tagEl=document.createElement('div');tagEl.id='chat';tagEl.hidden=true;document.body.appendChild(tagEl)
let chat=null,nextAt=performance.now()+9000
function frame(now){
 requestAnimationFrame(frame)
 try{
  if(typeof crowd==='undefined'||typeof hero==='undefined'||document.hidden)return
  if(chat){
   const p=chat.who,s=proj(p.x,2.45,p.z)
   if(now>chat.end||s[2]<.4||hero&&Math.hypot(p.x-hero.x,p.z-hero.z)>16){tagEl.hidden=true;if(now>chat.end){chat=null;nextAt=now+8000+Math.random()*7000}else chat=null}
   else{tagEl.hidden=false;tagEl.style.left=s[0]+'px';tagEl.style.top=s[1]+'px'
    if(now>chat.swap&&chat.step===0){chat.step=1;chat.who=chat.other;tagEl.textContent=chat.l[1];say(chat.l[1],chat.n[1],.45)}}
   return
  }
  if(now<nextAt||conversation||document.body.classList.contains('dialogue'))return
  const near=crowd.filter(p=>Math.hypot(p.x-hero.x,p.z-hero.z)<9&&proj(p.x,1.6,p.z)[2]>2)
  for(const a of near)for(const b of near){
   if(a!==b&&Math.hypot(a.x-b.x,a.z-b.z)<2.8){
    const l=LINES[Math.random()*LINES.length|0],n=[actorInfo(a.i).name,actorInfo(b.i).name]
    chat={who:a,other:b,l,n,step:0,swap:now+2600,end:now+5600};tagEl.textContent=l[0];say(l[0],n[0],.45);return
   }
  }
  nextAt=now+3000
 }catch(e){}
}
requestAnimationFrame(frame)

/* ----- ambience of the city: soft wind, distant market murmur, birds ----- */
let ac=null,amb=null
function startAmbience(){
 if(ac||!on())return
 try{
  ac=new (window.AudioContext||window.webkitAudioContext)()
  const len=ac.sampleRate*2,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);let l=0
  for(let i=0;i<len;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
  const src=ac.createBufferSource();src.buffer=buf;src.loop=true
  const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520
  const g=ac.createGain();g.gain.value=.05
  const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.12;lg.gain.value=.025;lfo.connect(lg);lg.connect(g.gain);lfo.start()
  src.connect(lp);lp.connect(g);g.connect(ac.destination);src.start()
  amb=g
  const bird=()=>{
   if(ac&&on()&&!document.hidden){
    const t=ac.currentTime,n=2+(Math.random()*3|0)
    for(let k=0;k<n;k++){const o=ac.createOscillator(),e=ac.createGain(),f=2400+Math.random()*1200
     o.type='sine';o.frequency.setValueAtTime(f,t+k*.13);o.frequency.exponentialRampToValueAtTime(f*1.35,t+k*.13+.07)
     e.gain.setValueAtTime(0,t+k*.13);e.gain.linearRampToValueAtTime(.012,t+k*.13+.015);e.gain.exponentialRampToValueAtTime(.0001,t+k*.13+.1)
     o.connect(e);e.connect(ac.destination);o.start(t+k*.13);o.stop(t+k*.13+.12)}
   }
   setTimeout(bird,5000+Math.random()*9000)
  }
  bird()
 }catch{ac=null}
}
addEventListener('pointerdown',()=>{startAmbience();if(ac&&ac.state==='suspended')ac.resume()},{once:false,passive:true})
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()})

/* ----- invoice viewer: lifts off the table and follows the pointer ----- */
const _zd=window.zoomDocument
if(_zd)window.zoomDocument=function(){
 const r=_zd.apply(this,arguments),v=$$('docview')
 try{
  window.LN&&LN.sfx&&LN.sfx('whoosh')
  const bill=v.querySelector('.bill');if(bill){bill.classList.add('lift');if(!v.querySelector('.stampHint')){const s=document.createElement('div');s.className='stampHint';s.textContent='ORIGINAL';bill.appendChild(s)}}
  if(!v.dataset.tilt){v.dataset.tilt=1
   v.addEventListener('pointermove',e=>{const b=v.querySelector('.bill');if(!b)return;const R=b.getBoundingClientRect(),x=(e.clientX-R.left)/R.width-.5,y=(e.clientY-R.top)/R.height-.5
    b.style.transform='perspective(900px) rotateY('+(x*9)+'deg) rotateX('+(-y*7)+'deg)';b.style.setProperty('--sx',(x+.5)*100+'%');b.style.setProperty('--sy',(y+.5)*100+'%')})
   v.addEventListener('pointerleave',()=>{const b=v.querySelector('.bill');if(b)b.style.transform=''})
   v.addEventListener('click',e=>{if(e.target===v)v.close()})}
 }catch(e){}
 return r
}

/* ----- the chronicle: what the game is about, shown once ----- */
const CHRON=[
 ['Balance City','كانت المدينة تمشي على ميزان واحد، وفي ليلة وحدة انطفت تسع فوانيس وانخبصت الدفاتر.'],
 ['سامي','أنا سامي، حارس الدفاتر. المدينة ما ترجع تتوازن إلا إذا فهمتي حساباتها فصل ورا فصل.'],
 ['تسع جزر','كل جزيرة فيها فصل من ACCT203. تكملين دروسها وتحلين خريطة المفاهيم وتجرّبين مختبر الأرقام، وينوّر فانوسها.'],
 ['الإمبراطور','لما تنوّر الفوانيس التسعة، تنرجع المدينة كلها لك يا إمبراطور. يلا نبدأ؟']
]
function chronicle(){
 if(localStorage['bc-chron'])return
 const d=document.createElement('dialog');d.id='chron'
 let i=0
 const draw=()=>{const c=CHRON[i];d.innerHTML='<div class="cc"><div class="lant">'+Array.from({length:9},(_,k)=>'<i style="--k:'+k+';animation-delay:'+(k*.12)+'s" class="'+(k<=i*2?'lit':'')+'"></i>').join('')+'</div><h2>'+c[0]+'</h2><p>'+c[1]+'</p><div class="r"><button class="sk" type="button">تخطّي</button><button class="nx" type="button">'+(i===CHRON.length-1?'ابدأي':'التالي')+'</button></div></div>';hush();say(c[1],i===1?'سامي':'سامي')
  d.querySelector('.nx').onclick=()=>{if(i===CHRON.length-1){localStorage['bc-chron']=1;hush();d.close();d.remove()}else{i++;draw()}}
  d.querySelector('.sk').onclick=()=>{localStorage['bc-chron']=1;hush();d.close();d.remove()}}
 document.body.appendChild(d);draw();d.showModal()
}
addEventListener('load',()=>setTimeout(chronicle,900))
window.CHRON_OPEN=()=>{localStorage.removeItem('bc-chron');chronicle()}
})()
