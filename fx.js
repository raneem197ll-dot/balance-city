// Living light: a slow day cycle that shifts the colour grade, a sun that drifts across the sky,
// a lantern of light that follows the pointer, light shafts, dust in the air and a camera that breathes.
(()=>{
const sc=document.getElementById('scene');if(!sc)return
const g=document.createElement('div');g.id='glow'
g.innerHTML='<i class="gr"></i><i class="sun"></i><i class="sh a"></i><i class="sh b"></i><i class="lan"></i><i class="vg"></i><canvas class="dust"></canvas>'
sc.after(g)
const $=s=>g.querySelector(s),gr=$('.gr'),sun=$('.sun'),sa=$('.sh.a'),sb=$('.sh.b'),lan=$('.lan'),vg=$('.vg'),cv=$('.dust'),x=cv.getContext('2d')
let W=0,H=0,px=.5,py=.45,tx=.5,ty=.45,mx=0,my=0,zoomK=0,P=[]
const size=()=>{W=cv.width=innerWidth>>1;H=cv.height=innerHeight>>1}
size();addEventListener('resize',size)
for(let i=0;i<70;i++)P.push({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.8,s:.01+Math.random()*.03,p:Math.random()*7})
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=e.clientY/innerHeight},{passive:true})
// colour palette the grade moves through (all warm: honey, rose-copper, amber, olive-gold)
const STOPS=[[40,95,62],[18,85,58],[2,70,56],[30,92,60],[78,50,52],[40,95,62]]
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
function grade(t){
 const n=STOPS.length-1,u=(t/14)%n,i=Math.floor(u),k=u-i,s=mix(STOPS[i],STOPS[i+1],k*k*(3-2*k))
 return s
}
let t0=performance.now()
function loop(now){
 requestAnimationFrame(loop)
 if(document.hidden||(typeof reader!=='undefined'&&reader.open))return
 const t=(now-t0)/1000
 px+=(tx-px)*.06;py+=(ty-py)*.06
 const c=grade(t),col='hsl('+c[0]+' '+c[1]+'% '+c[2]+'%)'
 gr.style.background='linear-gradient(180deg,hsl('+c[0]+' '+c[1]+'% '+(c[2]+8)+'% /.5),hsl('+((c[0]+340)%360)+' 70% 45% /.28))'
 const sx=50+38*Math.sin(t*.09),sy=14+7*Math.cos(t*.07)
 sun.style.background='radial-gradient(circle at '+sx+'% '+sy+'%,hsl('+(c[0]+6)+' 100% 82% /.85),hsl('+c[0]+' 95% 62% /.28) 22%,transparent 46%)'
 const d=Math.sin(t*.11)*12
 sa.style.transform='translateX('+(d+px*30-15)+'%) skewX(-24deg)';sb.style.transform='translateX('+(-d*.8+px*18)+'%) skewX(-24deg)'
 sa.style.opacity=.1+.06*Math.sin(t*.3);sb.style.opacity=.07+.05*Math.cos(t*.23)
 lan.style.background='radial-gradient(circle at '+px*100+'% '+py*100+'%,hsl('+(c[0]+4)+' 100% 78% /.32),hsl('+c[0]+' 100% 60% /.12) 16%,transparent 34%)'
 vg.style.opacity=.85+.1*Math.sin(t*.5)
 // camera: parallax toward the pointer, slow breath, small punch while running
 const run=(typeof hero!=='undefined'&&hero.speed>.5)?1:0
 zoomK+=(run-zoomK)*.05
 const bx=(px-.5)*-12+Math.sin(t*.31)*3,by=(py-.5)*-7+Math.cos(t*.27)*2.4,rot=Math.sin(t*.2)*.12
 sc.style.transform='translate('+bx+'px,'+by+'px) scale('+(1.03+.012*Math.sin(t*.4)+.035*zoomK)+') rotate('+rot+'deg)'
 sc.style.transformOrigin='50% 60%'
 // dust, brightest near the sun and the lantern
 x.clearRect(0,0,W,H)
 for(const p of P){
  p.y-=p.s*.004;p.x+=Math.sin(t*.4+p.p)*.0004;if(p.y<-.02){p.y=1.02;p.x=Math.random()}
  const ds=Math.hypot(p.x-sx/100,p.y-sy/100),dl=Math.hypot(p.x-px,p.y-py),a=Math.min(.75,.15+Math.max(0,.5-ds)*.6+Math.max(0,.3-dl)*1.6)
  x.fillStyle='hsl('+(c[0]+8)+' 100% 85% /'+a+')';x.beginPath();x.arc(p.x*W,p.y*H,p.r,0,7);x.fill()
 }
}
requestAnimationFrame(loop)
})()
