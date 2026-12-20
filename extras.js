// Voices for every speaking character, street chatter between walkers, living city ambience,
// a better invoice viewer and the opening chronicle (the plot frame for the nine lanterns).
(()=>{
const $$=id=>document.getElementById(id)
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
const on=()=>(typeof state!=="undefined"?state.sound!==false:true)
function say(){}
function hush(){}
window.CHAR={say,hush}

/* ----- speaker button + auto read for the story scenes ----- */
const _rs=window.refreshScene
if(_rs)window.refreshScene=function(){
 _rs.apply(this,arguments)
 try{
  const c=conversation,name=actorInfo(c.speaker).name,box=$$('conversation')
  hush();say(voiceLine,name)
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

/* ----- street chatter: neighbours talk to each other ----- */
const LINES=[
 ['وش أخبارك اليوم؟','الحمد لله، الحساب متوازن!'],['شفت الفاتورة الجديدة؟','إي والله، الخصم 2/10 ما يتفوّت.'],
 ['القهوة علي اليوم','لا لا، سجّلها على الحساب.'],['تأخرت الشحنة','قلت لك ركّزوا على الـFOB.'],
 ['كم رصيد الصندوق؟','مئتين بالضبط، ما نقص ريال.'],['الإيجار مدفوع مقدّم؟','إي، وينزل شهر بشهر.'],
 ['الأسبوع الجاي الجرد','يا ساتر، جهّز الأرقام من الحين.'],['سمعت عن الإمبراطورة؟','يقولون قيودها ما تغلط أبد.'],
 ['وين الدفتر حقي؟','عند سامي، يراجع الميزان.'],['عندك فكّة؟','ما عندي، بس عندي شيك تحت التحصيل.']
]
let tagEl=document.createElement('div');tagEl.id='chat';tagEl.hidden=true;document.body.appendChild(tagEl)
let chat=null,nextAt=performance.now()+9000
function frame(now){
 requestAnimationFrame(frame)
 try{
  if(typeof crowd==='undefined'||typeof hero==='undefined'||document.hidden)return
  if(race||conversation||arc||walk||hero.speed>.08||modal.open||reader.open||!$('lobby').hidden||document.querySelector('dialog[open]')){chat=null;tagEl.hidden=true;nextAt=now+3700;return}
  if(chat){
   const p=chat.who,s=proj(p.x,2.45,p.z)
   if(now>chat.end||s[2]<.4||hero&&Math.hypot(p.x-hero.x,p.z-hero.z)>16){tagEl.hidden=true;if(now>chat.end){chat=null;nextAt=now+8000+Math.random()*7000}else chat=null}
   else{tagEl.hidden=false;tagEl.style.left=clamp(s[0]*innerWidth/W,92,innerWidth-92)+'px';tagEl.style.top=(s[1]*innerHeight/H)+'px'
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
 ['الإمبراطورة','لما تنوّر الفوانيس التسعة، ترجع المدينة كلها لك يا إمبراطورة. يلا نبدأ؟']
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
addEventListener('load',()=>setTimeout(()=>{if(!$('lobby').hidden&&!document.querySelector('dialog[open]'))chronicle()},900))
window.CHRON_OPEN=()=>{localStorage.removeItem('bc-chron');chronicle()}
})()

;(()=>{
 const lb=document.getElementById('lobby');if(!lb)return
 let was=lb.hidden
 new MutationObserver(()=>{
  if(lb.hidden&&!was&&lb.innerHTML){
   const g=lb.cloneNode(true);g.hidden=false;g.inert=true;g.setAttribute("aria-hidden","true");g.style.cssText='position:fixed;inset:0;z-index:40;pointer-events:none'
   document.body.appendChild(g)
   g.animate([{opacity:1},{opacity:0}],{duration:300}).onfinish=()=>g.remove()

  }
  was=lb.hidden
 }).observe(lb,{attributes:true,attributeFilter:['hidden']})
})()
