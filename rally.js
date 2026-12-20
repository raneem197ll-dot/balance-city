// Standalone inventory practice. The campaign position and ledger are never changed.
let race=null
function party(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const el=document.createElement('div');el.className='rain';el.setAttribute('aria-hidden','true')
 for(let i=0;i<56;i++){
  const bit=document.createElement('i')
  bit.style.cssText='left:'+Math.random()*99+'%;background:'+['#ffcf43','#ee4678','#13c796','#9572fb','#43c8fa'][i%5]+';animation-delay:'+Math.random()*.45+'s'
  el.appendChild(bit)
 }
 modal.appendChild(el);setTimeout(()=>el.remove(),2300)
}
function raceStart(){
 if(race||trialStart||production||conversation||writing||exam||manual)return
 show(head('سباق الشحنات','CH 5 · INVENTORY')+'<main class="rStart"><b>ست مبيعات، وكل وحدة بـ $25</b><p>استلمنا ٦ قطع بـ $10 للقطعة، وبعدها ٦ بـ $14. اختاري طريقة حساب التكلفة ووجّهي البنت للمسار الصح قبل كل بوابة.</p><div dir="ltr"><strong>OLD · $10</strong>　<strong>NEW · $14</strong></div><p>اضغطي اسم المسار أو استخدمي الأسهم. لو فاتتك بوابة، بنوقف ونشوف السبب سوا.</p><button class="gold" onclick="runRace(0)">FIFO · الأقدم أول</button> <button class="dark" onclick="runRace(1)">LIFO · الأحدث أول</button><p>أفضل نتيجة من أول محاولة لكل بوابة　'+(state.bestRun||0)+' / 6</p></main>')
}
function runRace(mode){
 unlock();keys={};joy=[0,0];modal.close();walk=false;aim=null
 const el=document.createElement('div');el.id='rally'
 el.innerHTML='<div class="rBar"><button onclick="exitRace()" aria-label="خروج من السباق">×</button><b dir="ltr" id="rInfo"></b><button id="pauseRun" onclick="racePause()" aria-label="إيقاف أو متابعة">Ⅱ</button></div><div id="rNote" role="status"></div><div class="rLanes" dir="ltr">'+['يسار','وسط','يمين'].map((n,k)=>'<button onclick="raceLane('+(k-1)+')">'+n+'</button>').join('')+'</div>'
 document.body.appendChild(el);document.body.classList.add('racing')
 let rounds=[],last=1
 for(let i=0;i<6;i++){
  const q=[-1,0,1].filter(x=>x!==last),win=q[Math.random()<.5?1:0];last=win
  const other=[-1,0,1].filter(x=>x!==win)[Math.random()<.5?1:0]
  rounds.push({z:5-i*9,win,other})
 }
 race={mode,p:{x:0,z:15,a:0,speed:1,step:0,y:0},rounds,i:0,lane:0,ok:0,paused:false,el,wait:0,clock:0}
 let touch
 el.onpointerdown=e=>{touch=e.clientX}
 el.onpointerup=e=>{if(race&&Math.abs(e.clientX-touch)>30&&!e.target.closest('button'))raceLane(race.lane+Math.sign(e.clientX-touch))}
 raceLane(0);raceInfo()
}
function raceLane(x){
 if(!race||race.paused)return
 race.lane=clamp(x,-1,1)
 race.el.querySelectorAll('.rLanes button').forEach((b,i)=>b.setAttribute('aria-pressed',i===race.lane+1))
}
function raceInfo(){
 const r=race
 $('rInfo').textContent=(r.mode?'LIFO':'FIFO')+'   '+r.i+'/6    ·    COGS $'+r.i*(r.mode?14:10)
 $('rNote').textContent=r.paused?'استراحة · اضغطي ▶ للمتابعة':r.rounds[r.i]?.miss?(r.mode?'LIFO يسحب الأحدث أول. روحي لـ NEW':'FIFO يسحب الأقدم أول. روحي لـ OLD'):r.wait>0?'كفو! سجّلنا التكلفة ✓':'وجّهي البنت لمسار التكلفة'
}
function racePause(yes=!race.paused){race.paused=yes;$('pauseRun').textContent=yes?'▶':'Ⅱ';raceInfo()}
function raceKey(e){
 if(e.repeat||document.querySelector("dialog[open]"))return
 if(['ArrowRight','ArrowLeft','Space'].includes(e.code))e.preventDefault()
 if(e.code==='Escape')return exitRace()
 if(e.code==='Space')return racePause()
 if(['ArrowLeft','KeyA'].includes(e.code))raceLane(race.lane-1)
 if(['ArrowRight','KeyD'].includes(e.code))raceLane(race.lane+1)
}
function exitRace(){race.el.remove();race=null;keys={};previousCamera='';document.body.classList.remove('racing')}
function raceEnd(){
 let {ok,mode}=race
 exitRace()
 const cost=mode?84:60
 state.bestRun=Math.max(state.bestRun||0,ok)
 const badge=mode?'lifoMedal':'fifoMedal',earned=!state[badge]&&ok===6
 if(earned){state[badge]=true;state.xp+=60}
 save();stats()
 show(head('وصلتي يا '+escapeText(state.name)+'!','CH 5 · '+(mode?'LIFO':'FIFO'))+'<main class="rStart"><h2>'+ok+' / 6 من أول محاولة</h2><b>'+(earned?'ميدالية الشحنات · +60 XP':ok===6?'كل البوابات من أول مرّة!':'عدّلتي مسارك وكمّلتي الشحنات الست!')+'</b><div dir="ltr"><p>Sales = 6 × $25 = $150</p><p>COGS = 6 × $'+(mode?14:10)+' = $'+cost+'</p><p>Gross Profit = $150 − $'+cost+' = $'+(150-cost)+'</p><p>Ending Inventory = $144 − $'+cost+' = $'+(144-cost)+'</p></div><p>شفتي؟ المبيعات نفسها. مع ارتفاع التكلفة، FIFO يحمّلنا التكلفة الأقدم والأقل، فيطلع Gross Profit أعلى بـ $24.</p><button class="gold" onclick="runRace('+(1-mode)+')">جرّبي '+(mode?'FIFO':'LIFO')+'</button> <button class="dark" onclick="runRace('+mode+')">إعادة</button></main>')
 party();tone(750,.18);tone(970,.2,.04,.13)
}
function raceUpdate(dt){
 const r=race;if(r.paused)return
 const {p,i,rounds,lane}=r,q=rounds[i]
 r.clock+=dt
 const dx=lane*2.35-p.x
 p.x+=clamp(dx,-dt*10,dt*10);p.a=lerp(p.a,clamp(dx,-.48,.48),dt*10)
 if(r.wait>0){r.wait-=dt;if(r.wait<=0)raceInfo()}
 if(!q){p.z-=dt*4;p.step+=dt*10;if(r.wait<=0)raceEnd();return}
 const moving=!q.miss||Math.abs(dx)>.04
 p.speed=lerp(p.speed,moving?1:0,.23);p.step+=dt*(10+i*.6)*p.speed
 p.z=Math.max(q.z+1.15,p.z-dt*(3.7+i*.56))
 if(p.z>q.z+1.151)return
 if(Math.abs(p.x-q.win*2.35)<.48&&r.lane===q.win){
  if(!q.miss)r.ok++
  r.i++;r.wait=.78;tone(530+70*i,.16);tone(848+70*i,.1,.035,.09);raceInfo()
 }else if(!q.miss&&Math.abs(dx)<.05){q.miss=true;tone(180,.14);raceInfo()}
}
function raceRender(){
 const {p,rounds,i,mode,clock}=race
 sa=0;ca=1;st=sin(.29);ct=cos(.29);CZ=p.z+6.25;CY=3.9;CX=0;F=Math.min(.95*H,Math.max(.78*W,.48*H))
 sky();street()
 for(const shop of sites.slice().sort((a,b)=>a.z-b.z))if(shop.z<p.z+2&&shop.z>p.z-33)house(shop)
 ground(0,p.z-21,7.35,56,'#42355b',.08)
 for(let j of [-1,1]){
  ground(j*3.59,p.z-21,.1,56,'#53efdb',.09)
  for(let k=-1;k<15;k++)ground(j*1.18,p.z-3*k-p.z%3,.066,1.52,'#ffdf92',.1)
 }
 ground(race.lane*2.35,p.z-3,2.15,8,'#73fbf331',.11)
 for(let k=Math.min(5,i+2);k>=i;k--){
  const q=rounds[k]
  for(let j=-1;j<=1;j++){
   const x=2.35*j,z=q.z,block=j!==q.win&&j!==q.other,isOld=mode?j===q.other:j===q.win
   const col=block?'#b33b53':isOld?'#00c9a5':'#ffac36',tag=block?'×':isOld?'OLD $10':'NEW $14'
   let y=block?.1:.29+.085*sin(clock*4)
   oval(x,z,.83,.49,'#24133199',.14)
   box(x,y,z,1.27,1.05,1.01,col);box(x,y+1,z,1.33,.115,1.08,block?'#ff6581':'#fff0a2')
   box(x,y,z,.19,1.135,1.13,block?'#ff8891':'#fff5b6')
   flush()
   if(k!==i)continue
   const [a,b,d]=proj(x,y+1.61,z),font=clamp(F/d*.24,Math.min(W*.034,H*.034),W*.043)
   ctx.save();ctx.direction='ltr';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+font+'px sans-serif'
   const width=ctx.measureText(tag).width+font*.82
   ctx.fillStyle='#261631';ctx.fillRect(a-width/2,b-font*.79,width,font*1.58)
   ctx.fillStyle=block?'#ff8a8a':isOld?'#6fffda':'#ffd072';ctx.fillText(tag,a,b);ctx.restore()
  }
 }
 oval(p.x,p.z,.48,.28,'#1b1123aa',.17)
 p.y=.1;drawPlayer(p,ctx,actorInfo(-1))
}
