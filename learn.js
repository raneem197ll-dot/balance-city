// Balance City · interactive learning layer.
// Premise: nine islands hang in a night sea; each one lights up when the Emperor masters its chapter.
// Replaces the old reader (map / summary / lab) by redefining openBook. No summary tab: every branch is learn -> try -> celebrate.
(()=>{
const {ISLANDS,QZ,CMAPS}=window.LD
const KEY='balance-city-learn-v1'
const $q=(s,r=document)=>r.querySelector(s)
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const fmt=n=>Number(n).toLocaleString('en-US')
const pick=a=>a[Math.floor(Math.random()*a.length)]
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const AR='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).replace(/\d/g,d=>AR[d])
const noteOf=n=>fieldNotes[n-1]
const branches=ch=>paths[ch-1]
const branchEnd=(ch,i)=>rangeEnd(ch,i)

/* ---------- icons (one stroke set) ---------- */
const IP={
 back:'M5 12h14M13 6l6 6-6 6',next:'M19 12H5M11 6l-6 6 6 6',close:'M6 6l12 12M18 6L6 18',
 star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
 speaker:'M4 10v4h4l5 4V6L8 10H4zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11',
 check:'M5 12.5l4.5 4.5L19 7.5',book:'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13',
 flask:'M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2.2h12.4a1.5 1.5 0 001.3-2.2L14 9V3M7.5 15h9',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6',
 search:'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-4.3-4.3',
 graph:'M6 5a2 2 0 100 4 2 2 0 000-4zM18 5a2 2 0 100 4 2 2 0 000-4zM12 15a2 2 0 100 4 2 2 0 000-4zM7.5 8.5L11 15M16.5 8.5L13 15',
 download:'M12 4v11m-5-4l5 5 5-5M5 20h14',
 map:'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14'
}
const ic=(n,s=20,c='')=>'<svg class="ic '+c+'" viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+IP[n]+'"/></svg>'
const starRow=(n,s=14)=>'<span class="srow" role="img" aria-label="'+n+' من 3">'+[1,2,3].map(k=>ic('star',s,k<=n?'on':'off')).join('')+'</span>'

/* ---------- sound effects: small synth, no files, honours the sound toggle ---------- */
let ac,mg,nb,sea
function AC(){
 if(!state.sound)return null
 try{
  if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=.9;mg.connect(ac.destination)
   nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(ac.state==='suspended')ac.resume()
  return ac
 }catch{return null}
}
function nt(f,t,d,o={}){
 const {type='sine',v:vol=.07,to=0,a=.006}=o,T=ac.currentTime+t,osc=ac.createOscillator(),g=ac.createGain()
 osc.type=type;osc.frequency.setValueAtTime(f,T);if(to)osc.frequency.exponentialRampToValueAtTime(to,T+d)
 g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(vol,T+a);g.gain.exponentialRampToValueAtTime(.0001,T+d)
 osc.connect(g);g.connect(mg);osc.start(T);osc.stop(T+d+.05)
}
function ns(t,d,f0,f1,vol=.06,q=1.2){
 const T=ac.currentTime+t,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain()
 s.buffer=nb;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f0,T);b.frequency.exponentialRampToValueAtTime(f1,T+d)
 g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(vol,T+d*.3);g.gain.exponentialRampToValueAtTime(.0001,T+d)
 s.connect(b);b.connect(g);g.connect(mg);s.start(T);s.stop(T+d+.05)
}
const SFX={
 tap(){nt(720,0,.06,{type:'triangle',v:.05,to:520})},
 pick(){nt(520,0,.08,{type:'triangle',v:.05});nt(780,.05,.1,{type:'triangle',v:.05})},
 flip(){ns(0,.13,2200,900,.05,2)},
 whoosh(){ns(0,.5,240,2800,.07,.9)},
 coin(){nt(988,0,.08,{type:'square',v:.025});nt(1319,.07,.4,{type:'square',v:.025})},
 good(){[523,659,784,1047].forEach((f,i)=>nt(f,i*.075,.3,{type:'triangle',v:.06}));ns(.2,.3,5000,9000,.018,3)},
 bad(){nt(176,0,.3,{type:'sawtooth',v:.04,to:110});nt(132,.05,.3,{type:'triangle',v:.05,to:90})},
 star(i=0){const f=784*Math.pow(1.26,i);nt(f,0,.5,{v:.07});nt(f*2,0,.35,{v:.02})},
 stamp(){nt(95,0,.22,{v:.16,to:42});ns(0,.09,1400,300,.09,.8)},
 win(){[523,659,784,1047].forEach((f,i)=>nt(f,i*.11,.32,{type:'triangle',v:.06}));[523,659,784,1047].forEach(f=>nt(f,.55,.9,{type:'triangle',v:.035}));ns(.45,.6,4000,9000,.02,3)},
 bell(){nt(1319,0,.9,{v:.05});nt(1760,.12,.9,{v:.04})}
}
function sfx(n,...a){if(!AC())return;try{SFX[n](...a)}catch{}}
function ambient(on){
 try{
  if(!on){if(sea){const s=sea;sea=null;s.g.gain.setTargetAtTime(0,ac.currentTime,.3);setTimeout(()=>{try{s.s.stop();s.l.stop()}catch{}},1200)}return}
  if(sea||!AC())return
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain()
  s.buffer=nb;s.loop=true;f.type='lowpass';f.frequency.value=420;g.gain.value=0
  l.frequency.value=.11;lg.gain.value=.012;l.connect(lg);lg.connect(g.gain);l.start()
  s.connect(f);f.connect(g);g.connect(mg);s.start();g.gain.setTargetAtTime(.02,ac.currentTime,1);sea={s,g,l}
 }catch{}
}

/* ---------- progress ---------- */
let P
try{P=Object.assign({lessons:{},cmaps:{},xp:0},JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{P={lessons:{},cmaps:{},xp:0}}
const savep=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}}
const lessonDone=(ch,i)=>P.lessons[ch+'-'+i]
const doneCount=ch=>branches(ch).filter((_,i)=>lessonDone(ch,i)).length
const islandDone=ch=>doneCount(ch)===branches(ch).length
const perfect=ch=>branches(ch).every((_,i)=>(lessonDone(ch,i)||{}).stars===3)
function award(xp){
 P.xp+=xp;savep()
 try{state.xp=(state.xp||0)+xp;save();stats()}catch{}
}

/* ---------- voice: recorded clips first, device voice only for reading notes ---------- */
const CLIP={
 praise1:'الله الله يا إمبراطورة! جاوبتي صح من أول مرّة.',
 praise2:'كفو والله! شغل مرتّب.',
 praise3:'ما شاء الله عليك، مسكتها صح!',
 island:'مبروك يا بعدي! خلّصتي الجزيرة كلها، والمدينة تنوّر لك.',
 perfect:'ولا غلطة ولا وحدة! أنتي جاهزة للفاينل.',
 retry1:'قربتي والله! عيدي المحاولة.',
 retry2:'عادي، الغلط يعلّمك. شوفي التلميح وعيدي.'
}
// Opt out of speech until human recordings have been confirmed.
function play(){}
function stopVoice(){}
function readAloud(){return false}
/* ---------- shell ---------- */
let view={name:'',ch:1,i:0}
function root(){
 if(!reader.classList.contains('learn')||!$q('#lroot',reader)){
  reader.className='learn'
  reader.innerHTML='<div id="lroot"></div><canvas id="lfx"></canvas><div id="lbanner" aria-live="polite"></div>'
 }
 return $q('#lroot',reader)
}
let lastKey=''
function shell(title,sub,body,cls='',keep){
 reader.style.setProperty('--h',[145,42,325,350,78,14,168,295,28][((view&&view.ch)||0)-1]??28)
 const r=root(),same=lastKey===title+'|'+cls;lastKey=title+'|'+cls
 if(keep===undefined)keep=same
 r.className=cls+(keep?' still':'')
 r.innerHTML='<header class="lh"><button class="lb" onclick="LN.back()" aria-label="رجوع">'+ic('back',20)+'</button><div><strong>'+title+'</strong>'+(sub?'<small>'+sub+'</small>':'')+'</div><button class="lb" onclick="reader.close()" aria-label="إغلاق">'+ic('close',20)+'</button></header><div class="lv">'+body+'</div>'
 if(!reader.open){
  try{if(exam&&!examResult&&modal.open&&paper.querySelector('.examBar'))markHelp()}catch{}
  reader.showModal()
 }
 if(!keep){reader.scrollTop=0;}
}
reader.addEventListener('close',()=>{stopVoice();fxStop();ambient(false);lastKey=''})

/* ---------- celebration ---------- */
let fxRun=0
function fxStop(){fxRun++;const c=$q('#lfx');if(c){const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height)}}
function confetti(n=90,power=1){
 const c=$q('#lfx');if(!c)return
 const w=c.width=reader.clientWidth,h=c.height=reader.clientHeight,x=c.getContext('2d'),id=++fxRun
 const cols=['#ffd657','#56f4cc','#ff7aa8','#ffd9a0','#f3ead3']
 const ps=Array.from({length:n},()=>({x:w/2+(Math.random()-.5)*w*.3,y:h*.42,vx:(Math.random()-.5)*11*power,vy:-(5+Math.random()*9)*power,s:4+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:pick(cols)}))
 let t=0
 const step=()=>{
  if(id!==fxRun)return
  x.clearRect(0,0,w,h);t++
  ps.forEach(p=>{p.vy+=.28;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-t/110);x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);x.restore()})
  if(t<110)requestAnimationFrame(step);else x.clearRect(0,0,w,h)
 }
 step()
}
function banner(text,sub=''){
 const b=$q('#lbanner');if(!b)return
 b.innerHTML='<div class="bn"><b>'+text+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</div>'
 b.classList.remove('on');void b.offsetWidth;b.classList.add('on')
}
function chime(big){if(big)sfx('win');else{sfx('good');sfx('coin')}}

/* ---------- landmarks (one per chapter, drawn around 0,0, base on y=0) ---------- */
function landmark(ch,lit){
 const tree='<path d="M0 1Q-2 -12 2 -20" stroke="#884938" stroke-width="3.3" fill="none"/><path d="M2 -20Q-6 -32 -13 -19Q-6 -23 1 -18Q-10 -21 -9 -10Q-4 -17 2 -17Q9 -18 12 -11Q14 -20 3 -20Q9 -25 16 -21Q9 -32 2 -21Q4 -29 0 -32Q-3 -26 2 -20" fill="#39ad65" stroke="#146457" stroke-width=".9"/><path d="M-11 -20Q-5 -26 2 -20Q8 -27 14 -22" fill="none" stroke="#b8eb68" stroke-width="2"/><circle cx="2" cy="-18" r="2.4" fill="#ffb044"/>'
 const decor='<ellipse rx="34" ry="7" fill="#16294555"/><path d="M-36 0H26L35 -6H-22Z" fill="#d59554"/><path d="M-36 -3H26L35 -9H-22Z" fill="#ffe4a5"/><g transform="translate(-29 -4) scale(.85)">'+tree+'</g><g transform="translate(27 -7) scale(.64)">'+tree+'</g>'
 const stall='<path fill="#9e4a39" d="M15 -24L24 -30V-9L15 -2Z"/><path fill="#ffcc83" d="M-17 -26H16V-2H-17Z"/><path fill="#673444" d="M-14 -19H0V-9H-14ZM3 -19H13V-2H3Z"/><path fill="#92e8f6" d="M-13 -17H-1V-10H-13ZM4 -17H12V-9H4Z"/><path stroke="#e2f9f8" stroke-width="1.7" d="M-12 -11L-7 -16M-8 -11L-3 -16M5 -11L10 -16"/><path fill="#b63c4a" d="M-16 -31L-9 -36H21L25 -27L19 -22Z"/><path fill="#ffeace" d="M-20 -22H19L15 -32H-16Z"/>'+[-2,-1,0,1,2].map(i=>'<path fill="#ea4e49" transform="translate('+(i*8)+' 0)" d="M-3 -22L'+(-3-i*1.8)+' -32h5L3 -22V-21Q0 -16 -3 -21Z"/>').join('')+'<rect x="-15" y="-9" width="16" height="2" fill="#8d5040"/><g fill="#499557"><circle cx="-17" cy="-6" r="3"/><circle cx="17" cy="-6" r="3"/></g><path d="M-20 -5H-14L-15 0H-19ZM14 -5H20L19 0H15Z" fill="#c76033"/>'
 const art=ch===4?stall:landmarkCore(ch,lit)
 const crates=[5,8].includes(ch)?'<path d="M11 -12h12v12H11ZM25 -7h8v8h-8Z" fill="#e29349" stroke="#804031"/><path d="M12 -11L22 -1M12 -1L22 -11M26 -6L32 0" stroke="#ffdc8b" stroke-width="1.4"/>':''
 return decor+'<g transform="translate(-1 -3)">'+art+'</g>'+crates
}
function landmarkCore(ch,lit){
 const w=lit?'#ffd657':'#80d7eb',g=lit?'#ffe9a6':'#8e9ab3'
 return ['',
 '<path d="M-7 0L-5 -30H5L7 0Z" fill="#e8e1d2"/><path d="M-6 -16H6V-21H-6Z" fill="#c8564b"/><rect x="-6" y="-38" width="12" height="8" rx="2" fill="'+w+'"/><path d="M-9 -38L0 -47L9 -38Z" fill="#c8564b"/>'+(lit?'<path d="M6 -34L60 -52V-16Z" fill="#ffd657" opacity=".16"/>':''),
 '<path d="M-20 -3Q-10 -10 0 -3Q10 -10 20 -3V-24Q10 -31 0 -24Q-10 -31 -20 -24Z" fill="#f4e7c8"/><path d="M0 -3V-24" stroke="#9b7a47" stroke-width="1.5"/><path d="M-15 -17Q-9 -20 -4 -17M-15 -12Q-9 -15 -4 -12M4 -17Q9 -20 15 -17M4 -12Q9 -15 15 -12" stroke="'+(lit?'#c7902b':'#9aa3b8')+'" fill="none" stroke-width="1.3"/>',
 '<rect x="-8" y="-38" width="16" height="38" fill="#d9cfb8"/><path d="M-11 -38L0 -50L11 -38Z" fill="#7a4f8f"/><circle cx="0" cy="-26" r="6.2" fill="'+w+'"/><path d="M0 -26V-30M0 -26L3 -24" stroke="#3a2d4d" stroke-width="1.3"/>',
 '<path d="M-20 -22H20L16 -32H-16Z" fill="#c8564b"/><path d="M-12 -32L-8 -22M-4 -32L-2 -22M4 -32L4 -22M12 -32L8 -22" stroke="#f3ead3" stroke-width="3"/><rect x="-17" y="-22" width="34" height="22" fill="#d9c394"/><rect x="-11" y="-17" width="9" height="9" fill="'+w+'"/><rect x="3" y="-17" width="9" height="9" fill="'+g+'"/>',
 '<path d="M-22 0V-22L0 -34L22 -22V0Z" fill="#cdb98e"/><rect x="-9" y="-15" width="18" height="15" fill="#8a5a36"/><path d="M-9 -8H9M0 -15V0" stroke="#5e3d24"/><rect x="-5" y="-26" width="10" height="5" fill="'+w+'"/>',
 '<rect x="-17" y="-32" width="34" height="32" rx="5" fill="#a9b4c9"/><circle cx="0" cy="-16" r="9" fill="#5b6a88"/><circle cx="0" cy="-16" r="4.4" fill="'+w+'"/><path d="M0 -16L5 -20" stroke="#31405e" stroke-width="2"/>',
 '<rect x="-19" y="-28" width="38" height="28" rx="3" fill="#f4e7c8"/><path d="M-19 -28L0 -13L19 -28" fill="none" stroke="#c8564b" stroke-width="2.4"/><circle cx="12" cy="-34" r="5" fill="'+w+'"/>',
 '<path d="M-22 0V-16L-11 -24V-16L0 -24V-16L11 -24V0Z" fill="#9a8a78"/><rect x="14" y="-36" width="8" height="26" fill="#6e5f50"/><rect x="-14" y="-12" width="6" height="7" fill="'+w+'"/><rect x="-3" y="-12" width="6" height="7" fill="'+g+'"/><rect x="8" y="-12" width="6" height="7" fill="'+w+'"/>'+(lit?'<circle cx="18" cy="-44" r="5" fill="#fff" opacity=".25"/><circle cx="22" cy="-52" r="4" fill="#fff" opacity=".16"/>':''),
 '<path d="M-22 -6H22L16 2H-16Z" fill="#7a4f32"/><path d="M0 -6V-40L16 -10Z" fill="#f3ead3"/><path d="M-3 -6V-30L-17 -10Z" fill="'+(lit?'#ffd657':'#c9c0aa')+'"/><path d="M0 -40V-46L7 -43Z" fill="#c8564b"/>'
 ][ch]
}

/* ---------- world ---------- */
const POSP=[[112,104],[288,184],[112,270],[288,356],[112,442],[288,528],[112,614],[288,700],[115,797]]
let POS=POSP,WW=400,WH=880
const POSW=[[110,120],[300,215],[500,110],[700,215],[890,120],[800,400],[600,470],[400,400],[200,470]]
const HUE=[150,37,276,345,72,201,170,23,255]
function blob(seed,rx,ry,n=13,j=.17){
 const r=rng(seed),pt=[]
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=1-j+r()*j*2;pt.push([Math.cos(a)*rx*k,Math.sin(a)*ry*k])}
 const f=v=>v.toFixed(1)
 let d='M'+f(pt[0][0])+' '+f(pt[0][1])
 for(let i=0;i<n;i++){
  const p0=pt[(i+n-1)%n],p1=pt[i],p2=pt[(i+1)%n],p3=pt[(i+2)%n]
  d+='C'+f(p1[0]+(p2[0]-p0[0])/6)+' '+f(p1[1]+(p2[1]-p0[1])/6)+' '+f(p2[0]-(p3[0]-p1[0])/6)+' '+f(p2[1]-(p3[1]-p1[1])/6)+' '+f(p2[0])+' '+f(p2[1])
 }
 return d+'Z'
}
function stars(count,w,h,seed){const r=rng(seed);return Array.from({length:count},()=>'<circle cx="'+(r()*w).toFixed(0)+'" cy="'+(r()*h).toFixed(0)+'" r="'+(.5+r()*1.2).toFixed(1)+'" fill="#f3ead3" opacity="'+(.25+r()*.6).toFixed(2)+'" class="tw" style="animation-delay:'+(r()*4).toFixed(1)+'s"/>').join('')}
function world(){
 view={name:'world'}
 const wide=innerWidth>=820&&innerWidth/innerHeight>1.1
 const W=wide?1000:400,H=wide?590:922;POS=wide?POSW:POSP;WW=W;WH=H
 const bridges=POS.slice(0,-1).map((p,i)=>{const q=POS[i+1],lit=islandDone(i+1),dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,sx=p[0]+ux*70,sy=p[1]+uy*52,ex=q[0]-ux*70,ey=q[1]-uy*52,cx=(sx+ex)/2-uy*26,cy=(sy+ey)/2+ux*26
  return '<path d="M'+sx.toFixed(0)+' '+sy.toFixed(0)+'Q'+cx.toFixed(0)+' '+cy.toFixed(0)+' '+ex.toFixed(0)+' '+ey.toFixed(0)+'" class="br'+(lit?' lit':'')+'"/>'}).join('')
 const isl=POS.map(([x,y],i)=>{
  const ch=i+1,dn=doneCount(ch),tot=branches(ch).length,done=dn===tot,h=HUE[i],circ=2*Math.PI*60
  const top='hsl('+h+',34%,'+(done?44:36)+'%)',cliff='hsl('+h+',30%,22%)',grass='hsl('+h+',38%,'+(done?54:44)+'%)'
  const flies=done?[0,1,2].map(k=>'<circle class="fly" r="2.2" cx="'+(-30+k*30)+'" cy="'+(-26-k*8)+'" style="animation-delay:'+k*.9+'s"/>').join(''):''
  return '<g class="isl'+(done?' done':'')+'" data-ch="'+ch+'" transform="translate('+x+' '+y+')" tabindex="0" role="button" aria-label="'+ISLANDS[i][0]+' '+dn+' من '+tot+'" onclick="LN.dive('+ch+')" onkeydown="if(event.key===\'Enter\')LN.dive('+ch+')"><g class="lift">'+
  '<ellipse rx="81" ry="39" cy="18" fill="#62fbd620" stroke="#9ef9f780" stroke-width="2" stroke-dasharray="32 9 16 13"/><ellipse rx="71" ry="38" cy="17" fill="#40c7e758"/><ellipse cx="0" cy="58" rx="62" ry="12" fill="#000" opacity=".28"/>'+
  '<defs><linearGradient id="gt'+ch+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl('+h+',68%,'+(done?66:58)+'%)"/><stop offset="1" stop-color="hsl('+h+',52%,35%)"/></linearGradient><linearGradient id="gc'+ch+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl('+h+',30%,36%)"/><stop offset="1" stop-color="hsl('+h+',26%,12%)"/></linearGradient></defs>'+
  [22,17,12,7].map(o=>'<path d="'+blob(ch*31,58,34)+'" transform="translate(0 '+o+')" fill="url(#gc'+ch+')" stroke="#00000044" stroke-width="1"/>').join('')+
  '<path d="'+blob(ch*31,58,34)+'" fill="url(#gt'+ch+')" stroke="#ffffff33" stroke-width="1.4"/>'+
  '<path d="'+blob(ch*31+5,40,21,11,.2)+'" transform="translate(-3 -4)" fill="'+grass+'" opacity=".85"/>'+
  '<path d="'+blob(ch*31+9,22,11,9,.25)+'" transform="translate(-14 -12)" fill="#ffffff" opacity=".12"/>'+
  '<g transform="translate(0 4) scale(1.1)">'+landmark(ch,done||dn>0)+'</g>'+flies+'</g>'+
  '<circle r="64" cy="4" fill="none" stroke="#ffffff1f" stroke-width="3"/><circle r="64" cy="4" fill="none" stroke="#ffd657" stroke-width="3" stroke-linecap="round" stroke-dasharray="'+(circ*1.07*dn/tot).toFixed(1)+' 900" transform="rotate(-90 0 4)" opacity="'+(dn?1:0)+'"/>'+
  '<circle cx="-48" cy="-34" r="13" fill="#182c48" stroke="#ffcf64" stroke-width="1.7"/><text x="-48" y="-29" fill="#ffe890" text-anchor="middle" font-size="14" font-weight="bold">'+ch+'</text><text y="84" text-anchor="middle" class="il">'+ISLANDS[i][0]+'</text><text y="101" text-anchor="middle" class="is">'+ar(dn)+' من '+ar(tot)+'</text></g>'
 }).join('')
 const body='<div class="wmap world'+(wide?' wide':'')+'"><svg id="wsvg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid meet" role="group" aria-label="خريطة Balance City">'+
 '<defs><linearGradient id="sea" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="'+H+'"><stop offset="0" stop-color="#112c57"/><stop offset=".5" stop-color="#115c85"/><stop offset="1" stop-color="#128b91"/></linearGradient><radialGradient id="lant"><stop offset="0" stop-color="#fff0b8" stop-opacity=".55"/><stop offset=".55" stop-color="#ffc94a" stop-opacity=".14"/><stop offset="1" stop-color="#ffc94a" stop-opacity="0"/></radialGradient></defs>'+
 '<rect x="-3000" y="-3000" width="'+(W+6000)+'" height="'+(H+6000)+'" fill="url(#sea)"/>'+stars(wide?140:70,W,wide?300:330,7)+
 '<g class="waves">'+Array.from({length:16},(_,i)=>{const r=rng(i+90);const x=r()*(W-40),y=(wide?200:360)+r()*(H-(wide?220:380));return '<path d="M'+x.toFixed(0)+' '+y.toFixed(0)+'q10 -6 20 0t20 0" class="wv" style="animation-delay:'+(r()*5).toFixed(1)+'s"/>'}).join('')+'</g>'+
 '<defs><g id="boat"><path fill="#673739" d="M-17 1 H17 L9 9 H-9Z"/><path fill="#fffcdf" d="M-1 -24 L-1 -1H-14Z"/><path fill="#ffb43f" d="M2 -19L13 -1 H2Z"/><path stroke="#c8ffff" fill="none" d="M-22 11q6 -4 12 0t12 0t12 0t12 0"/></g></defs>'+
  '<g pointer-events="none">'+(wide?[[72,395],[507,286],[925,456]]:[[47,222],[344,600],[312,854]]).map(([x,y])=>'<g transform="translate('+x+' '+y+')"><use class="sail" href="#boat"/></g>').join('')+'</g>'+bridges+isl+'<circle id="lantern" r="130" fill="url(#lant)" cx="200" cy="120" pointer-events="none"/></svg></div>'
 shell('Balance City','خريطة المدينة · كل جزيرة تنوّر لما تخلّصين فصلها','<div class="wtools"><button class="pill" onclick="LN.quiz('+Math.min(9,Math.max(1,current().ch))+')">'+ic('book',17)+' اختبري نفسك · Ch '+current().ch+'</button></div>'+body,'world');ambient(true)
 const svg=$q('#wsvg'),lan=$q('#lantern')
 const move=e=>{
  const rc=svg.getBoundingClientRect(),s=Math.min(rc.width/W,rc.height/H),ox=rc.left+(rc.width-W*s)/2
  const x=(e.clientX-ox)/s,y=(e.clientY-rc.top)/s
  lan.setAttribute('cx',x);lan.setAttribute('cy',y)
  svg.querySelectorAll('.isl').forEach(g=>{const p=POS[g.dataset.ch-1],d=Math.hypot(p[0]-x,p[1]-y);g.style.setProperty('--l',Math.max(0,1-d/150).toFixed(2))})
 }
 svg.addEventListener('pointermove',move);svg.addEventListener('pointerdown',move)
 const cur=Math.min(9,branches(1).length&&[1,2,3,4,5,6,7,8,9].find(c=>!islandDone(c))||9)
 const p=POS[cur-1];lan.setAttribute('cx',p[0]);lan.setAttribute('cy',p[1]-10)
 svg.querySelectorAll('.isl').forEach(g=>g.style.setProperty('--l',g.dataset.ch==cur?.9:0))
}
function dive(ch){island(ch)}

/* ---------- island (chapter map) ---------- */
function island(ch){
 view={name:'island',ch};ambient(false)
 const a=branches(ch),n=a.length,dn=doneCount(ch),h=HUE[ch-1],lit=dn>0
 const next=a.findIndex((_,i)=>!lessonDone(ch,i))
 const Hh=n*98+30
 const pts=a.map((_,i)=>[i%2?72:28,56+i*98])
 const segs=pts.slice(0,-1).map((p,i)=>{const q=pts[i+1];return '<path d="M'+p[0]+' '+p[1]+'C'+p[0]+' '+(p[1]+52)+' '+q[0]+' '+(q[1]-52)+' '+q[0]+' '+q[1]+'" class="seg'+(lessonDone(ch,i)?' ok':'')+'"/>'}).join('')
 const stops=a.map((v,i)=>{
  const d=lessonDone(ch,i),st=d?d.stars:0,left=i%2===0
  return '<button class="lstop'+(d?' ok':'')+(i===next?' now':'')+'" style="left:'+pts[i][0]+'%;top:'+pts[i][1]+'px" onclick="LN.part('+ch+','+i+')" aria-label="'+esc(branchNames[ch-1][i])+'"><span class="sn">'+ar(i+1)+'</span><span class="ss">'+starRow(st,11)+'</span></button>'+
  '<div class="sl '+(left?'sr':'sle')+'" style="top:'+(pts[i][1]-20)+'px;'+(left?'left:calc('+pts[i][0]+'% + 44px)':'right:calc('+(100-pts[i][0])+'% + 44px)')+'"><b>'+branchNames[ch-1][i]+'</b><small dir="ltr">'+esc(noteOf(v)[1])+'</small></div>'
 }).join('')
 const scene='<svg class="iscene" viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="isky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1620"/><stop offset="1" stop-color="hsl('+h+',38%,32%)"/></linearGradient></defs><rect width="400" height="190" fill="url(#isky)"/>'+stars(40,400,110,ch*13)+'<circle cx="330" cy="40" r="15" fill="#f3ead3" opacity=".9"/><circle cx="324" cy="36" r="15" fill="#2a1620" opacity="0"/>'+
 '<path d="M0 190V150Q90 120 200 140T400 128V190Z" fill="hsl('+h+',30%,20%)"/><path d="M0 190V166Q110 140 220 158T400 150V190Z" fill="hsl('+h+',34%,30%)"/><g transform="translate(200 155) scale(2.4)">'+landmark(ch,lit)+'</g></svg>'
 const cm=CMAPS[ch-1]
 const body=scene+'<div class="islActions"><button onclick="LN.part('+ch+','+Math.max(0,next)+')">'+(next<0?'راجعي من البداية':'كمّلي محطتك')+'</button><button onclick="LN.quiz('+ch+')">Quiz · 20</button>'+(ch===5&&!modal.open&&!trialStart&&!exam&&!conversation?'<button onclick="reader.close();raceStart()">سباق الشحنات</button>':'<button onclick="LN.cmap('+ch+')">خريطة الأفكار</button>')+'</div><div class="ihead"><b>'+ISLANDS[ch-1][2]+'</b><span>'+ar(dn)+' من '+ar(n)+' محطات</span><div class="bar"><i style="width:'+(dn/n*100)+'%"></i></div></div>'+
 '<div class="trail" style="height:'+Hh+'px">'+a.map((_,i)=>'<div class="islet" style="left:'+pts[i][0]+'%;top:'+pts[i][1]+'px"><i></i></div>').join('')+'<svg viewBox="0 0 100 '+Hh+'" preserveAspectRatio="none" aria-hidden="true">'+segs+'</svg>'+stops+'</div>'+
 '<div class="tools"><button class="tool" onclick="LN.quiz('+ch+')">'+ic('flask',22)+'<b>Quiz</b><small>'+ar(QX.count(ch))+' سؤال بالفصل</small></button><button class="tool" onclick="LN.cmap('+ch+')">'+ic('graph',22)+'<b>Concept Map</b><small>'+(P.cmaps[ch]?'كمّلتيها':'رتّبي الأفكار بنفسك')+'</small></button><button class="tool" onclick="openBook('+ch+',0,\'lab\')">'+ic('flask',22)+'<b>Numbers Lab</b><small>حرّكي السهم وشوفي القيد</small></button></div>'
 shell(ISLANDS[ch-1][0],chapters[ch-1],body,'island')
}

/* ---------- lesson ---------- */
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()
let L=null
function lesson(ch,i,at=0){
 ambient(false)
 const a=branches(ch),v=a[i],end=branchEnd(ch,i)
 const notes=[];for(let n=v;n<=end;n++)notes.push({k:'note',n})
 const qs=(window.QX?QX.pick(ch,i,10):QZ[ch-1][i]).map(q=>({k:'q',q}))
 const route=[]
 // Follow each concept with a short recall action before moving on.
 for(const note of notes){
   route.push(note)
   const x=noteOf(note.n)
   const distractors=shuffle([...new Set(chNotes(ch).map(n=>noteOf(n)[3]).filter(rule=>rule!==x[3]))]).slice(0,2)
   route.push({k:'q',q:{t:'m',q:'Pick the matching rule · <b>'+esc(x[1])+'</b>',o:[x[3],...distractors],e:x[2],h:'تذكّري المثال اللي جرّبناه في الخطوة السابقة.'}})
 }
 L={ch,i,steps:route.concat(qs,[{k:'end'}]),s:2*Math.min(at,notes.length-1),wrong:0,tries:0,solved:false,firstTry:0}
 view={name:'lesson',ch,i};renderStep()
}
function quiz(ch){
 ambient(false);const qs=QX.exam(ch,20).map(q=>({k:'q',q}))
 L={ch,i:-1,steps:qs.concat([{k:'end'}]),s:0,wrong:0,tries:0,solved:false,firstTry:0}
 view={name:'lesson',ch,i:-1};renderStep()
}
const dpool={}
function drill(ch,i,page=0){
 ambient(false)
 const key=ch+'-'+i,per=20
 if(!dpool[key]||page===0)dpool[key]=shuffle(QX.all(ch,i))
 if(page*per>=dpool[key].length)page=0
 const qs=Array.from({length:Math.min(per,dpool[key].length)},(_,k)=>({k:'q',q:dpool[key][(page*per+k)%dpool[key].length]}))
 L={ch,i,drill:page,steps:qs.concat([{k:'end'}]),s:0,wrong:0,tries:0,solved:false,firstTry:0}
 view={name:'lesson',ch,i};renderStep()
}
function drillEnd(){
 const {ch,i}=L,tot=L.steps.length-1,ok=Math.max(0,tot-L.wrong)
 setTimeout(()=>{chime(true);confetti(60,1)},100)
 return '<article class="lcard fin" dir="ltr"><h3>Round done</h3>'+summaryScore()+'<small>'+esc(noteOf(branches(ch)[i])[1])+' · more rounds give new questions</small></article><div class="endbtns" dir="ltr"><button class="go" onclick="LN.drill('+ch+','+i+','+(L.drill+1)+')">Next round'+ic('next',18)+'</button><button class="ghost" onclick="LN.part('+ch+','+i+')">Back to this part</button></div>'
}
function part(ch,i){
 ambient(false);view={name:'part',ch,i}
 const a=branches(ch),v=a[i],end=branchEnd(ch,i),n=end-v+1,d=lessonDone(ch,i),qc=QX.all(ch,i).length
 const labs=(window.LABS&&LABS.forPart)?LABS.forPart(ch,i):[]
 let rows='';for(let k=v;k<=end;k++){const x=noteOf(k);rows+='<button class="pn" onclick="LN.lesson('+ch+','+i+','+(k-v)+')"><b dir="ltr">'+esc(x[1])+'</b><small>ص '+ar(k)+'</small></button>'}
 const body='<div class="ihead"><b>'+branchNames[ch-1][i]+'</b><span dir="ltr">'+esc(noteOf(v)[1])+' · '+n+' notes · '+qc+' questions</span></div>'+
 '<div class="tools ptools"><button class="tool" onclick="LN.lesson('+ch+','+i+')">'+ic('book',22)+'<b>1 · Study</b><small>'+ar(n)+' مفاهيم للتطبيق'+(d?' · تم ✓':'')+'</small></button>'+
 '<button class="tool" onclick="LN.drill('+ch+','+i+')">'+ic('flask',22)+'<b>2 · Questions</b><small>'+ar(qc)+' سؤال لهذا الجزء فقط</small></button>'+
 '<button class="tool" onclick="LN.summary('+ch+')">'+ic('graph',22)+'<b>3 · Concept Map</b><small>خريطة الفصل وفيها هذا الجزء</small></button>'+
 (labs.length?'<button class="tool" onclick="LABS.open('+ch+','+labs[0]+')">'+ic('flask',22)+'<b>4 · Numbers Lab</b><small>'+ar(labs.length)+' مختبر لهذا الجزء</small></button>':'<button class="tool off" disabled>'+ic('flask',22)+'<b>4 · Numbers Lab</b><small>لهذا الجزء تدريب مفاهيم</small></button>')+'</div>'+
 '<h4 class="pnh">Inside this part</h4><div class="pnotes">'+rows+'</div><button class="ghost" onclick="LN.island('+ch+')">رجوع للجزيرة</button>'
 shell(branchNames[ch-1][i],ISLANDS[ch-1][0],body,'island')
}
function dots(){return '<div class="dots" aria-hidden="true">'+L.steps.slice(0,-1).map((s,k)=>'<i class="'+(k<L.s?'ok':k===L.s?'on':'')+(s.k==='q'?' q':'')+'"></i>').join('')+'</div>'}
function renderStep(){
 const st=L.steps[L.s],ch=L.ch,i=L.i,name=i<0?'Chapter '+ch+' Quiz':branchNames[ch-1][i]
 let b=''
 if(st.k==='note'){
  const [n,en,txt,rule]=noteOf(st.n)
  const lab=window.LABS?.forPart(ch,i)?.[0]
  b=dots()+'<article class="lcard activeNote"><small>ص '+ar(n)+' · Chapter '+ch+'</small><h3 dir="ltr">'+esc(en)+'</h3><p>'+txt+'</p><details><summary>وش القاعدة اللي أتذكّرها؟</summary><div class="formula" dir="ltr">'+rule+'</div></details></article>'+
  '<button class="go" onclick="LN.next()">خليني أطبّق '+ic('next',18)+'</button>'+(lab!=null?'<button class="ghost" onclick="LABS.open('+ch+','+lab+')">جرّبي بالأرقام</button>':'')
 }else if(st.k==='q'){
  const qn=L.steps.slice(0,L.s).filter(x=>x.k==='q').length+1,tot=L.steps.filter(x=>x.k==='q').length
  b=dots()+'<article class="lcard qc"><small>Question '+qn+' of '+tot+'</small>'+qBody(st.q)+'</article>'
 }else{
  const stars=L.wrong===0?3:L.wrong<=2?2:1
  b=endView(stars)
 }
 const keep=L.rs===L.s;L.rs=L.s
 shell(name,ISLANDS[ch-1][0],b,'lesson',keep)
 if(st.k==='q'&&st.q.t==='n'){const el=$q('#qa');el&&el.focus({preventScroll:true})}
}
function qBody(q){
 if(!L.opts&&q.t==='m')L.opts=shuffle(q.o.map((t,i)=>({t,ok:i===0})))
 if(q.t==='e'&&!L.board)L.board={sel:null,pl:{},bad:[],names:shuffle(q.rows.map(r=>r[0]).concat(q.dis))}
 let h='<p class="qt" dir="auto">'+q.q+'</p>'
 if(!L.solved&&q.h)h+=(L.hintOn?'<div class="hintbox">'+q.h+'</div>':'<button class="hintb" onclick="LN.hint()">Hint</button>')
 if(q.t==='m'){
  h+='<div class="opts">'+L.opts.map((o,k)=>'<button class="opt'+(o.off?' off':'')+(L.sel===k&&!L.solved?' sel':'')+(L.solved&&o.ok?' good':'')+'" '+(L.solved||o.off?'disabled':'')+' onclick="LN.pick('+k+')"'+(/^[A-Za-z]/.test(strip(o.t))?' dir="ltr"':'')+'>'+o.t+'</button>').join('')+'</div>'+''
 }else if(q.t==='n'){
  h+='<div class="nin"><input id="qa" inputmode="decimal" dir="ltr" autocomplete="off" '+(L.solved?'disabled value="'+q.a+'"':'')+' placeholder="Type the number" onkeydown="if(event.key===\'Enter\')LN.check()">'+(L.solved?'':'<button class="chk" onclick="LN.check()">Check</button>')+'</div>'
 }else{
  const B=L.board,rows=q.rows
  const chip=nm=>{const r=rows.find(x=>x[0]===nm);return '<button class="chip'+(B.sel===nm?' sel':'')+(B.bad.includes(nm)?' bad':'')+'" '+(L.solved?'disabled':'')+' onclick="LN.chip(\''+esc(nm).replace(/'/g,'&#39;')+'\')" dir="ltr"><b>'+esc(nm)+'</b>'+(B.pl[nm]&&r?'<i>'+fmt(r[1])+'</i>':'')+'</button>'}
  const col=(s,t)=>'<div class="col '+s.toLowerCase()+'" onclick="LN.drop(\''+s+'\')"><h4 dir="ltr">'+t+'</h4><div class="drop">'+B.names.filter(nm=>B.pl[nm]===s).map(chip).join('')+'</div></div>'
  h+='<div class="eboard">'+col('Dr','Debit · left')+col('Cr','Credit · right')+'</div><p class="muted">Tap an account, then tap the column it belongs to.</p><div class="bank">'+B.names.filter(nm=>!B.pl[nm]).map(chip).join('')+'</div>'+(L.solved?'':'<button class="chk wide" onclick="LN.check()">Check entry</button>')
 }
 if(L.msg)h+='<div class="msg '+(L.solved?'good':'bad')+'">'+L.msg+'</div>'
 if(!L.solved&&L.tries>=2&&q.t==='m')h+='<button class="ghost" onclick="LN.reveal()">Show me the answer</button>'
 if(L.solved){const ans=q.t==='m'?(L.opts.find(o=>o.ok)||{}).t:q.t==='n'?fmt(q.a):'';h+='<div class="ex en" dir="ltr">'+(ans?'<b>Answer:</b> '+ans+'<br>':'')+(q.x?esc(q.x):'')+'</div>'+(q.e?(L.arOn?'<div class="ex">'+q.e+'</div>':'<button class="ghost" onclick="LN.arx()">اشرحيها بالعربي</button>'):'')+'<button class="go" onclick="LN.next()" dir="ltr">'+(L.steps[L.s+1].k==='end'?'See result':L.steps[L.s+1].k==='note'?'Next concept':'Next question')+''+ic('next',18)+'</button>'}
 return h
}
function right(first){
 L.solved=true
 const xp=first?10:5,q=L.steps[L.s].q
 award(xp)
 L.arOn=true
 L.msg=first?pick(['كفووو يا '+esc(state.name)+'!','صح من أولها، عطّي سامي درس!','صح عليك! الدفتر يصفّق لك.','يا عيني عليك، هذي لك!']):'ضبطت معك! الحين قارنيها بمحاولتك الأولى.'
 chime(false);confetti(first?70:35,first?1:.7);banner(first?'كفو!':'ضبطتيها!','+'+xp+' XP')
 renderStep()
}
function wrongTry(hint){
 if(!L.tries){L.wrong++;(L.review??=[]).push(L.steps[L.s])}
 L.tries++
 L.msg=(hint||'Not quite. Try again.')
 sfx('bad')
 renderStep()
 const card=$q('.qc');card&&card.classList.add('shake')
}
function pickOpt(k){
 if(L.solved)return
 sfx('tap')
 const q=L.steps[L.s].q,o=L.opts[k]
 if(o.ok)return right(L.tries===0)
 o.off=true;wrongTry((q.wx&&q.wx[o.t])||'')
}
function arx(){L.arOn=true;renderStep()}
function hint(){L.hintOn=true;renderStep()}
function reveal(){const o=L.opts.find(x=>x.ok);o.off=false;L.solved=true;L.msg='This is the right answer:';renderStep()}
function check(){
 if(L.solved)return
 const q=L.steps[L.s].q
 if(q.t==='m'){
  if(L.sel==null)return
  const o=L.opts[L.sel];L.sel=null
  if(o.ok)return right(L.tries===0)
  o.off=true;const why=q.wx&&q.wx[o.t]
  wrongTry(why||'');return
 }
 if(q.t==='n'){
  const el=$q('#qa');const raw=(el.value||'').replace(/[,،٬\s]/g,'').replace(/[٠-٩]/g,d=>AR.indexOf(d)).replace(/٫/g,'.');const v=raw?Number(raw):NaN
  if(isNaN(v)){banner('Type a number first','');return}
  if(Math.abs(v-q.a)<=q.tol)return right(L.tries===0)
  if(L.tries>=2){L.solved=true;L.wrong+=0;L.msg='The answer is '+fmt(q.a)+':';renderStep();return}
  wrongTry(v<q.a?'The number is a bit higher.':'The number is a bit lower.')
  const e2=$q('#qa');e2&&(e2.value=el.value)
 }else if(q.t==='e'){
  const B=L.board,bad=[]
  q.rows.forEach(r=>{if(B.pl[r[0]]!==r[2])bad.push(r[0])})
  q.dis.forEach(d=>{if(B.pl[d])bad.push(d)})
  if(!bad.length)return right(L.tries===0)
  B.bad=bad
  if(L.tries>=2){q.rows.forEach(r=>B.pl[r[0]]=r[2]);q.dis.forEach(d=>delete B.pl[d]);B.bad=[];L.solved=true;L.msg='This is the correct entry:';renderStep();return}
  wrongTry('The red ones are in the wrong column.')
 }
}
function chipTap(nm){
 const B=L.board;if(L.solved)return
 sfx('tap')
 if(B.pl[nm]){delete B.pl[nm];B.sel=null}else B.sel=B.sel===nm?null:nm
 B.bad=[];L.msg='';renderStep()
}
function dropTap(side){
 const B=L.board;if(L.solved||!B.sel)return
 B.pl[B.sel]=side;B.sel=null;B.bad=[];L.msg='';sfx('pick')
 renderStep()
}
function next(){
 L.msg='';L.arOn=false;L.opts=null;L.sel=null;L.hintOn=false;L.board=null;L.tries=0;L.solved=false;L.s++;sfx('flip')
 stopVoice();renderStep()
}
function replayMissed(){
 if(!L.review?.length)return
 L={ch:L.ch,i:-1,steps:shuffle(L.review).concat({k:'end'}),s:0,wrong:0,tries:0,solved:false,firstTry:0,retry:true}
 renderStep()
}
function summaryScore(){
 const total=L.steps.filter(s=>s.k==='q').length
 return '<p dir="rtl">من أول محاولة <bdi dir="ltr">'+(total-L.wrong)+' / '+total+'</bdi></p>'+(L.review?.length?'<button class="go" onclick="LN.replayMissed()">راجعي أخطائي فقط · '+L.review.length+'</button>':'')
}
function endView(stars){
 if(L.drill!==undefined)return drillEnd()
 const {ch,i}=L,key=ch+'-'+i,prev=i<0?1:P.lessons[key],wasIsland=islandDone(ch)
 if(i>=0&&(!prev||prev.stars<stars)){P.lessons[key]={stars}}
 const bonus=prev?0:20
 if(!prev)award(bonus)
 savep()
 const nowIsland=islandDone(ch),first=nowIsland&&!wasIsland
 const txt=i<0?(L.wrong===0?'يا سلام! كلّها من أول محاولة.':'ركّزي على الأسئلة اللي احتجتي فيها محاولة ثانية.'):first?(perfect(ch)?CLIP.perfect:CLIP.island):stars===3?'ولا غلطة، كمّلي كذا.':stars===2?'حلو والله! غلطة وحدة بس، والغلط يعلّمك.':'خلّصتيها وهذا المهم. عيدي الفرع بعدين وخذي النجوم الثلاث.'
 for(let k=0;k<stars;k++)setTimeout(()=>sfx('star',k),350+k*230)
 setTimeout(()=>{chime(true);confetti(first?200:110,first?1.4:1);if(first)play(perfect(ch)?'perfect':'island');else if(stars===3)play('praise1')},120)
 const more=i>=0&&i+1<branches(ch).length
 return '<article class="lcard fin"><div class="big" aria-label="'+stars+' نجوم">'+[1,2,3].map(k=>'<span class="'+(k<=stars?'on':'')+'" style="animation-delay:'+k*.18+'s">'+ic('star',46)+'</span>').join('')+'</div><h3>'+(first?'خلّصتي '+ISLANDS[ch-1][0]+'!':(i<0?'خلّصتي اختبار الفصل':'خلّصتي «'+branchNames[ch-1][i]+'»'))+'</h3>'+summaryScore()+'<p>'+txt+'</p><small>'+(bonus?'+'+bonus+' نقطة على إنجاز الفرع':'نقاط الإجابات انضافت وقت الحل')+'</small></article>'+
 '<div class="endbtns">'+(more?'<button class="go" onclick="LN.lesson('+ch+','+(i+1)+')">الفرع الجاي · '+branchNames[ch-1][i+1]+''+ic('next',18)+'</button>':'<button class="go" onclick="LN.cmap('+ch+')">خريطة المفاهيم'+ic('next',18)+'</button>')+(i<0?'<button class="ghost" onclick="LN.quiz('+ch+')">اختبار جديد</button>':'')+'<button class="ghost" onclick="LN.island('+ch+')">رجوع للجزيرة</button></div>'
}
function say(n){
 const [,en,txt,rule]=noteOf(n)
 if(!readAloud(txt))banner('جهازك ما عنده صوت عربي','جرّبي من إعدادات الجهاز > اللغات')
}


/* ---------- interactive summary: every note of the chapter, tap to reveal the rule, tick when understood ---------- */
let S=null
P.sum=P.sum||{};P.sumDone=P.sumDone||{}
const chNotes=ch=>{const o=[];for(let n=pages[ch-1];n<pages[ch];n++)o.push(n);return o}
function summary(ch,focus=0){
 S={ch,q:'',rev:{}};view={name:'summary',ch}
 const total=chNotes(ch).length
 const chips=chapters.map((_,i)=>'<button class="cc'+(i+1===ch?' on':'')+'" onclick="LN.summary('+(i+1)+')" aria-label="الفصل '+(i+1)+'">'+(i+1)+'</button>').join('')
 const body='<div class="schips" dir="ltr">'+chips+'</div><div class="sprog" id="sprog"></div>'+
  '<label class="ssearch">'+ic('search',18)+'<input id="sq" placeholder="دوّري في ملخص الفصل" oninput="LN.sfind(this.value)" autocomplete="off"></label><div id="slist"></div>'
 shell('Chapter '+ch+' Summary','ملخص تفاعلي · '+chapters[ch-1]+' · '+ar(total)+' نقطة',body,'summ')
 listSummary()
 if(focus){const el=$q('#sn'+focus);el&&setTimeout(()=>el.scrollIntoView({block:'center'}),80)}
}
function sumCount(ch){return chNotes(ch).filter(n=>P.sum[n]).length}
function listSummary(){
 const {ch,q}=S,a=branches(ch),ql=q.trim().toLowerCase()
 const have=sumCount(ch),total=chNotes(ch).length
 $q('#sprog').innerHTML='<b>'+ar(have)+' من '+ar(total)+' فهمتيها</b><div class="bar"><i style="width:'+(have/total*100)+'%"></i></div>'+(have===total?'<small class="gd">كل الفصل عندك يا إمبراطورة</small>':'<small>اضغطي «فهمتها» على كل نقطة تخلّصينها</small>')
 let h=''
 a.forEach((v,i)=>{
  const end=branchEnd(ch,i),items=[];for(let n=v;n<=end;n++){const [,en,txt,rule]=noteOf(n);if(!ql||(en+' '+txt).toLowerCase().includes(ql))items.push(n)}
  if(!items.length)return
  const dn=items.filter(n=>P.sum[n]).length
  h+='<section class="ssec"><h3><span>'+branchNames[ch-1][i]+'</span><small>'+ar(dn)+'/'+ar(items.length)+'</small></h3>'+items.map(n=>{
   const [,en,txt,rule]=noteOf(n),ok=P.sum[n],rv=S.rev[n]
   return '<article class="sn'+(ok?' ok':'')+'" id="sn'+n+'"><div class="sh"><b dir="ltr">'+esc(en)+'</b><small>ص '+ar(n)+'</small></div><p>'+txt+'</p>'+
   (rv?'<div class="formula" dir="ltr">'+rule+'</div>':'<button class="rv" onclick="LN.rv('+n+')">'+ic('eye',16)+' اكشفي القاعدة</button>')+
   '<div class="sa"><button class="ck'+(ok?' on':'')+'" onclick="LN.mark('+n+')" aria-pressed="'+!!ok+'">'+ic('check',16)+' '+(ok?'فهمتها':'فهمتها؟')+'</button><button class="say" onclick="LN.lesson('+ch+','+i+','+(n-branches(ch)[i])+')">طبّقي</button></div></article>'}).join('')+
   '<button class="ghost try" onclick="LN.lesson('+ch+','+i+')">اختبري نفسك في «'+branchNames[ch-1][i]+'»</button></section>'
 })
 $q('#slist').innerHTML=h||'<p class="muted pad">ما لقيت شي بهالكلمة.</p>'
}
function sumFind(v){S.q=v;listSummary()}
function sumReveal(n){S.rev[n]=true;sfx('flip');const y=reader.scrollTop;listSummary();reader.scrollTop=y}
function sumMark(n){
 const was=P.sum[n];P.sum[n]=!was;savep()
 if(!was){sfx('coin');if(!P.sumXp)P.sumXp={};if(!P.sumXp[n]){P.sumXp[n]=1;award(2)}}else sfx('tap')
 const y=reader.scrollTop;listSummary();reader.scrollTop=y
 const ch=S.ch
 if(!was&&sumCount(ch)===chNotes(ch).length&&!P.sumDone[ch]){P.sumDone[ch]=1;savep();setTimeout(()=>{chime(true);confetti(150,1.2);banner('خلّصتي ملخص الفصل '+ch+'!','كل نقاط الملف عندك')},120)}
}

/* ---------- concept map ---------- */
let C=null
function cmap(ch){
 const M=CMAPS[ch-1];C={ch,M,fill:{},sel:null,wrong:0,done:!!P.cmaps[ch]}
 if(C.done)M.hide.forEach(h=>C.fill[h]=h)
 C.bank=shuffle(M.hide);view={name:'cmap',ch};renderMap()
}
function renderMap(){
 const {ch,M}=C,layers=Math.max(...M.n.map(n=>n[3]))+1
 const by={};M.n.forEach(n=>(by[n[3]]=by[n[3]]||[]).push(n))
 const pos={};Object.keys(by).forEach(l=>by[l].forEach((n,k)=>pos[n[0]]=[(k+.5)/by[l].length*100,(+l+.5)/layers*100]))
 const tight=Math.max(...Object.values(by).map(x=>x.length))>=4,H=layers*(tight?112:104)
 const edges=M.e.map(([a,b,t])=>{const p=pos[a],q=pos[b];return '<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" class="ed"/>'}).join('')
 const seen={};const labs=M.e.map(([a,b,t])=>{const p=pos[a],q=pos[b],k=b+t;if(seen[k]||(t==='يدخل'&&seen['in'+t]))return '';seen[k]=1;seen['in'+t]=1;return '<span class="el" style="left:'+(p[0]*.55+q[0]*.45)+'%;top:'+(p[1]*.55+q[1]*.45)+'%">'+t+'</span>'}).join('')
 const nodes=M.n.map(n=>{
  const hid=M.hide.includes(n[0]),got=C.fill[n[0]],p=pos[n[0]],cnt=by[n[3]].length
  const w='width:calc('+(100/cnt)+'% - 8px);max-width:118px;left:'+p[0]+'%;top:'+p[1]+'%'
  if(hid&&!got)return '<button class="cn blank'+(C.sel==='slot:'+n[0]?' sel':'')+'" style="'+w+'" onclick="LN.slot(\''+n[0]+'\')" aria-label="خانة فاضية"><b>؟</b></button>'
  const name=hid?M.n.find(x=>x[0]===got):n
  return '<button class="cn'+(hid?' filled':'')+(cnt>=4?' tt':'')+'" style="'+w+'" onclick="LN.jump('+n[4]+')"><b dir="ltr">'+esc(n[2])+'</b><small>'+n[1]+'</small></button>'
 }).join('')
 const left=M.hide.filter(h=>!C.fill[h])
 const bank=C.bank.filter(h=>!C.fill[h]).map(h=>{const n=M.n.find(x=>x[0]===h);return '<button class="chip'+(C.sel===h?' sel':'')+'" onclick="LN.cchip(\''+h+'\')"><b dir="ltr">'+esc(n[2])+'</b></button>'}).join('')
 const fin=!left.length
 const body='<p class="muted pad">'+(fin?'خريطتك كاملة. اضغطي أي فكرة وتفتح لك شرحها.':'في '+ar(left.length)+' خانات فاضية. اختاري المصطلح تحت وبعدين الخانة اللي تناسبه.')+'</p><div class="cmap" style="height:'+H+'px"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+edges+'</svg>'+labs+nodes+'</div>'+(fin?'<div class="endbtns"><button class="go" onclick="LN.island('+ch+')">رجوع للجزيرة'+ic('next',18)+'</button></div>':'<div class="bank sticky">'+bank+'</div>')
 shell('خريطة المفاهيم',ISLANDS[ch-1][0],body,'cmapv')
}
function cchip(h){sfx('tap');C.sel=C.sel===h?null:h;renderMap()}
function slot(id){
 if(C.sel&&C.sel.indexOf('slot:')!==0){
  if(C.sel===id){C.fill[id]=id;C.sel=null;sfx('coin');award(5)
   if(CMAPS[C.ch-1].hide.every(h=>C.fill[h])){P.cmaps[C.ch]=true;savep();renderMap();setTimeout(()=>{chime(true);confetti(160,1.2);play('praise2');banner('خريطتك كاملة يا إمبراطورة!','+5 لكل خانة')},80);return}
  }else{C.wrong++;sfx('bad');banner('مو مكانها، جرّبي ثانية','');}
  C.sel=null;renderMap()
 }else{C.sel=C.sel==='slot:'+id?null:'slot:'+id;renderMap()}
}
function jump(note){
 const a=branches(C.ch),k=Math.max(0,a.findLastIndex(x=>x<=note));lesson(C.ch,k,note-a[k])
}

/* ---------- lab (numbers lab kept from the original reader) ---------- */
function lab(ch){
 if(window.LABS)return LABS.open(ch)
 const l=labs[ch-1];view={name:'lab',ch}
 try{bookCh=ch}catch{}
 const body='<div class="lab"><b>'+l[0]+'</b><div class="formula" dir="ltr">'+l[8]+'</div><div id="bars"></div><label for="dial">'+l[1]+' <output id="units"></output></label><div class="dial" dir="ltr"><button onclick="adjustDial(-1)">−</button><input id="dial" type="range" min="0" max="'+l[2]+'" step="1" value="0" oninput="liveLab()"><button onclick="adjustDial(1)">+</button></div><div id="demoEntry"></div><p id="why"></p><button class="ghost" onclick="adjustDial(0)">رجّعيها للصفر</button></div>'
 shell('مختبر الأرقام',ISLANDS[ch-1][0],body,'labv')
 liveLab()
}

/* ---------- routing ---------- */
function back(){
 const n=view.name
 stopVoice();fxStop()
 if(n==='lesson'||n==='cmap'||n==='lab'||n==='summary'||n==='fmap')return island(view.ch)
 if(n==='island'||n==='part')return n==='part'?island(view.ch):world()
 reader.close()
}
window.LK={shell:(...a)=>shell(...a),ic,sfx,confetti,banner,chime,award,P,savep,branches,branchEnd,noteOf,lesson:(...a)=>lesson(...a),island:(c)=>island(c),summary:(...a)=>summary(...a),esc,ar,fmt,shuffle,pick,ISLANDS,get view(){return view},set view(v){view=v},stopVoice,readAloud,ambient,HUE:()=>HUE,chNotes}
window.studyPage=(ch,pg)=>{const a=branches(ch);let i=0;a.forEach((v,k)=>{if(v<=pg)i=k});document.querySelectorAll('dialog[open]').forEach(d=>{if(d!==reader)d.close()});if(!reader.open)reader.showModal();part(ch,i)}
window.LN={quiz,replayMissed,hint,reveal,sfx,summary,sfind:sumFind,rv:sumReveal,mark:sumMark,back,dive,island,lesson:(c,i,k)=>lesson(c,i,k),part,drill,arx,cmap,next,pick:pickOpt,check,chip:chipTap,drop:dropTap,say,cchip,slot,jump}
window.openBook=function(ch,pg=0,mode){
 try{walk=false;keys={};joy=[0,0]}catch{}
 if(!arguments.length)return world()
 ch=Math.min(9,Math.max(1,ch||1));try{bookCh=ch;bookPage=pg}catch{}
 if(mode==='lab')return lab(ch)
 if(mode==='all')return LN.cmap(ch)
 if(pg){const a=branches(ch),k=Math.max(0,a.findLastIndex(x=>x<=pg));return lesson(ch,k,pg-a[k])}
 return island(ch)
}

})()
