// The same joint rig drives the street, close-ups, wardrobe and dialogue portraits.
const people={
 19:{name:'نور',job:'الكاشير',skin:'#dd935e',top:'#15643d',leg:'#40161e',style:'scarf',hair:'#15643d',glasses:true,accent:'#16634d',height:1},
 '-2':{name:'سامي',job:'شريكك',skin:'#cd8052',top:'#f19925',leg:'#15633c',hair:'#382229',style:'cap',accent:'#057d41',height:1},
 14:{name:'جود',job:'صاحبة متجر العطور',skin:'#f4b384',top:'#804864',leg:'#573245',hair:'#ce87ab',style:'scarf',accent:'#9e4672',height:.96},
 15:{name:'نواف',job:'مسؤول التشغيل',skin:'#a96240',top:'#119553',leg:'#68212f',hair:'#2d2026',style:'hardhat',accent:'#008442',height:1.06},
 16:{name:'محمّد',job:'المورّد',skin:'#c88257',top:'#ede5d2',leg:'#d7d0bb',hair:'#302128',style:'ghutra',accent:'#a7343d',height:1.08},
 17:{name:'فيصل',job:'منظّم السوق',skin:'#edac78',top:'#247a4f',leg:'#503241',hair:'#472827',style:'curls',accent:'#18604c',height:1.04,glasses:true},
 18:{name:'مها',job:'المستثمرة',skin:'#b96b4b',top:'#49262d',leg:'#38181f',hair:'#bb5940',style:'scarf',accent:'#a53b32',height:1.035,glasses:true}
}
const extraPeople=Array.from({length:14},(_,i)=>({name:'',top:['#d26152','#8b3e4e','#42a88b','#da9555','#a7527d','#527f68','#d86683'][i%7],leg:['#55212b','#59424e','#443437'][i%3],style:['short','scarf','curls','bob','short','cap','bob'][i%7],hair:['#43293c','#6e474f','#2c1e21','#773c2d','#382430'][i%5],skin:['#f5b07f','#a65e3f','#ce875f','#b57258'][i%4],accent:'#77303e',height:.86+(i%6)*.04,glasses:i%5===0}))
function actorInfo(id){
 if(id===-1)return {name:state.name,job:'صاحبة المشروع',skin:state.skin||'#f6b88a',top:state.outfit,leg:'#42262c',hair:state.look==='scarf'?state.outfit:state.hair||'#512b3b',style:state.look||'pony',accent:'#983b61',height:.97,glasses:state.glasses}
 return people[id]||extraPeople[id]
}
const swatch={}
function shade(c,k){let key=c+k;if(swatch[key])return swatch[key];let n=parseInt(c.slice(1),16)
 return swatch[key]='rgb('+[n>>16,n>>8&255,n&255].map((v,i)=>Math.round(k<1?v*k+[2,1,7][i]:v+(255-v)*(k-1))).join(',')+')'}
function actor(p,id,c=ctx,portrait=false,preview=false){
 const base=actorInfo(id),{skin,top,leg,hair,style,glasses}=base,mine=id===-1,named=mine||!!people[id]
 if(mine&&!portrait)return drawPlayer(p,c,base)
 const h=base.height,spd=portrait?0:p.speed,step=p.step||0,run=sin(step)*spd,hop=p.y||0,moving=spd>.12
 const near=portrait||cam(p.x,1,p.z)[2]<12,rich=near&&named
 const singing=(conversation&&conversation.speaker===id&&time<conversation.until)||(!conversation&&id===-2&&time<sayUntil&&hero.speed<.5&&!modal.open)
 const blinking=!portrait&&((time+14+id*.77)%4.18<.115),idle=sin(time*2.55+id)*.009
 let a=portrait?pi:p.a
 let turn=portrait?0:delta(a,Math.atan2(CX-p.x,p.z-CZ))
 let glance=portrait?0:clamp(turn,-.43,.43)*(singing?.70:conversation?.48:0)+(!moving&&near?.055*sin(time*1.77+id):0)
 if(conversation&&glasses&&!portrait)glance=clamp(turn,-.6,.6)*.91
 let headA=a+glance,face=cos(turn-glance)
 const baseY=hop+h*(Math.abs(cos(step))*.042*spd+idle)
 function at(x,y,z,rot=a){
 let X=x*cos(rot)-z*sin(rot),Z=x*sin(rot)+z*cos(rot)
 if(portrait){let s=preview?c.canvas.height*.424:c.canvas.height*.995;return [c.canvas.width/2+X*s,(preview?c.canvas.height*.944:c.canvas.height*2.228)-y*s,Z,s]}
 let q=proj(p.x+h*X,baseY+h*y,p.z+h*Z);q[3]=h*F/Math.max(.15,q[2]);return q
 }
 const ref=at(0,1,0)
 if(!portrait&&(ref[2]<.63||ref[0]<-ref[3]||ref[0]>W+ref[3]))return
 c.save();c.lineJoin='round';c.lineCap='round'
 function dot(q,w,hue,col,rot=0,glow=false){
  let [x,y,,s]=q,r=s*w,v=s*hue
  if(r<.02||v<.02)return
  if(glow&&near){let g=c.createRadialGradient(x-r*.3,y-v*.5,0,x,y,Math.max(r,v)*1.09)
   g.addColorStop(0,shade(col,1.25));g.addColorStop(.68,col);g.addColorStop(1,shade(col,.7));c.fillStyle=g
  }else c.fillStyle=col
  c.beginPath();c.ellipse(x,y,r,v,rot,0,2*pi);c.fill()
 }
 function line(u,v,r,col,shine=false){
  let w=(u[3]+v[3])*r
  if(w<.25)return
  if(shine&&near){let g=c.createLinearGradient(u[0]-w*.5,u[1],u[0]+w*.5,u[1]);g.addColorStop(0,shade(col,.73));g.addColorStop(.38,shade(col,1.15));g.addColorStop(.8,col);g.addColorStop(1,shade(col,.82));c.strokeStyle=g}else c.strokeStyle=col
  c.lineWidth=w;c.beginPath();c.moveTo(u[0],u[1]);c.lineTo(v[0],v[1]);c.stroke()
 }
 function curved(u,w,v,r,col){c.beginPath();c.moveTo(...u.slice(0,2));c.quadraticCurveTo(w[0],w[1],v[0],v[1]);c.lineWidth=Math.max(.55,r*u[3]);c.strokeStyle=col;c.stroke()}
 function mesh(rings,col,ang=a){
  let count=near?14:7,pts=[]
  for(let [y,rx,rz,z=0] of rings){for(let j=0;j<count;j++){let t=2*pi*j/count;pts.push(at(rx*cos(t),y,z+rz*sin(t),ang))}}
  pts.sort((u,v)=>u[0]-v[0]||u[1]-v[1]);let outer=[]
  function hull(points){let stack=[];for(let q of points){while(stack.length>1){let u=stack[stack.length-2],v=stack[stack.length-1];if((v[0]-u[0])*(q[1]-u[1])>(v[1]-u[1])*(q[0]-u[0]))break;stack.pop()}stack.push(q)}stack.pop();return stack}
  outer=hull(pts).concat(hull(pts.reverse()))
  if(near){let g=c.createLinearGradient(pts.at(-1)[0],0,pts[0][0],0);g.addColorStop(0,shade(col,.66));g.addColorStop(.28,shade(col,1.12));g.addColorStop(.65,col);g.addColorStop(1,shade(col,.73));c.fillStyle=g}else c.fillStyle=col
  c.beginPath();for(let q of outer)c.lineTo(q[0],q[1]);c.closePath();c.fill()
 }
 const sides=sin(turn)>0?[-1,1]:[1,-1],coat=style==='scarf'||style==='ghutra',front=cos(turn)>0
 function arm(j){
  let wave=rich&&j===1&&!moving&&(singing||arc&&arc.npc===id),paperHand=mine&&j===1&&!portrait&&!conversation&&carrying(),carry=paperHand||mine&&state.delivery&&!exam&&!trialStart&&j===1
  let swing=j*run*.29,reach=hop>0?.15:0,pose=wave?.14*sin(time*7):0
  const shoulder=at(j*.29,1.18,0),elbow=at(j*(wave?.45:.376+reach),wave?1.01:.943+reach,carry?-.17:swing*.45)
  const wrist=at(j*(wave?.55+pose:.373+reach),wave?1.34:carry?.89:.728+Math.abs(swing)*.23+reach*2,carry?-.31:wave?-.19:swing)
  line(shoulder,elbow,.107,top,true);line(elbow,wrist,.087,top,true);dot(wrist,.091,.105,skin,0,true)
  if(paperHand){
   let u=at(.54,.50,-.22),v=at(.54,.865,-.245)
   line(u,v,.124,'#fffef1');for(let d of [.57,.63,.69,.75])line(at(.54,d,-.204),at(.54,d+.008,-.204),.059,d===.75?'#008f48':'#b09298')
  }else if(carry||id===16&&near&&!conversation&&j===1){
   let u=at(.456,.57,-.21),v=at(.456,.79,-.21);line(u,v,.165,'#c67232',true);line(u,v,.036,'#ffdfa4')
  }
  if(id>=0&&id<14&&j===1&&id%2===0){
    let b=at(.46,.38,swing),q=at(.46,.52,swing);line(b,q,.146,'#cc6a32',true);curved(q,wrist,q,.036,'#744132')
  }
 }
 function lower(j){
   let bend=Math.max(0,j*run),lift=.164*bend+Math.min(1,hop)*(.055+j*.035)
   let hip=at(j*.145,.68,0),knee=at(j*.158,.407+lift*.53,-j*run*.127-.055),foot=at(j*.164,.144+lift,-j*run*.243)
   let sole=at(j*.164,.08+lift,-j*run*.243-.058),toe=at(j*.164,.132+lift,-j*run*.243-.08)
   line(hip,knee,.127,leg,true);line(knee,foot,.104,leg,true)
   dot(sole,.152+Math.abs(sin(turn))*.05,.075,'#dbb6bd');dot(toe,.146+Math.abs(sin(turn))*.057,.099,'#fffcf3',0,true)
   if(near)line(foot,at(j*.164,.16+lift,-j*run*.243-.095),.047,top)
 }
 if(!portrait||preview){
  lower(sides[0]);lower(sides[1]);arm(sides[0])
  if(coat)mesh([[.23,.345,.277],[.29,.389,.289],[1.23,.29,.188],[1.31,.22,.153]],top)
  else mesh([[.62,.28,.205],[.67,.329,.234],[1.22,.32,.217],[1.34,.21,.155]],top)
  if(front&&near){
   line(at(0,coat?.45:.68,-.223),at(0,1.29,-.223),.012,shade(top,.74))
   if(id===15){for(let j of [-1,1])line(at(.177*j,.72,-.2),at(.182*j,1.22,-.193),.042,'#ffca53')}
   if(id===19||id===18){line(at(-.19,1.11,-.212),at(-.06,1.11,-.212),.035,'#ffe5a6');dot(at(.15,1.16,-.219),.048,.05,'#ffbd4e',0,true)}
   if(id===14){line(at(.24,1.23,-.15),at(-.25,.77,-.22),.033,'#f6cd92');line(at(-.26,.74,-.27),at(-.05,.74,-.27),.111,'#b24567',true);dot(at(-.15,.74,-.39),.032,.033,'#ffe198')}
   if(mine){for(let j of [-1,1])line(at(.165*j,1.245,-.178),at(j*.088,.923,-.258),.018,'#936038')
    line(at(-.135,.865,-.255),at(.135,.865,-.255),.098,'#392126',true);dot(at(0,.865,-.35),.094,.096,'#efc6ce');dot(at(0,.865,-.357),.074,.076,'#4a1721');dot(at(-.02,.888,-.36),.026,.024,'#80f0b8')}
   if(id===-2){for(let j of [-1,1])line(at(.084*j,1.249,-.204),at(.1*j,1.045,-.224),.009,'#ffefc1');line(at(-.1,.802,-.222),at(.1,.802,-.222),.054,shade(top,.88))}
  }
  if(mine&&!front){
   line(at(0,.882,.199),at(0,1.082,.199),.252,'#903f2c',true)
   line(at(0,.873,.317),at(0,.95,.317),.162,'#db7f42',true)
   line(at(-.12,.998,.379),at(.12,.998,.379),.031,'#ffc083')
   dot(at(0,.985,.399),.033,.04,'#fff0b3')
  }
  arm(sides[1])
 }else{dot(at(0,1.037,0),.53,.35,top,0,true)}
 let bob=(singing&&!portrait?.022*sin(time*6):0)+.013*sin(time*3+id)+.015*spd*sin(step*2)+(singing?.018*sin(time*9):0)
 const pt=(x,y,z)=>at(x,y+bob,z,headA)
 let center=pt(0,1.682,0),dirX=sin(turn-glance),hood=style==='scarf'||style==='ghutra',cap=style==='cap'||style==='hardhat',scarf=style==='ghutra'?'#f5e5d5':hair
 function pony(){
   let s=.034*sin(time*2.6)+run*.12
   line(pt(.02,1.938,.31),pt(.04+s,1.576,.499),.141,hair,true)
   dot(pt(.016,1.896,.362),.15,.085,'#ffb937',.2,true)
   dot(pt(s,1.606,.492),.16,.226,hair,s,true)
   dot(pt(.01,2.012,.224),.197,.193,hair,.1,true)
 }
 if(style==='pony'&&face>.04)pony()
 if(hood){dot(pt(0,1.68,.061),.447,.474,scarf,0,true);line(pt(0,1.342,.06),pt(0,1.49,.075),.339,scarf,true)}
 if(style==='bob')dot(pt(0,1.612,.063),.427,.464,hair,0,true)
 if(!hood)for(let j of sides)dot(pt(j*.366,1.61,.008),.08,.102,skin,0,true)
 dot(center,.385,.399,skin,0,true)
 const lenses=[]
 function surface(x,y,out=.002){
  let z=-Math.sqrt(Math.max(.001,.388**2-x*x-(y-1.682)**2))-out
  return pt(x,y,z)
 }
 if(face>-.29){
  for(let j of sides){
   if(face*.89+j*dirX*.41<-.09)continue
   let X=j*.143,q=surface(X,1.648)
   if(near){
    let blush=surface(j*.212,1.545)
    if(face>.14||j*dirX>0)dot(blush,.06,.029,'#df816e',0,false)
    curved(surface(X-.063,1.739),surface(X,1.772+(singing?.035:0)),surface(X+.063,1.734),.02,'#45212a')
   }
   if(blinking)line(surface(X-.032,1.64),surface(X+.032,1.64),.011,'#38232b')
   else{
    dot(q,.052,.071,'#fff5f0');dot(surface(X+.012*sin(id+1.7*time),1.65,.008),.042,.063,id===14?'#542d49':id===19?'#165234':'#362231')
    if(near&&(mine||id===14||id===19||id===18))curved(surface(X-.042*j,1.689),surface(X+.022*j,1.733),surface(X+.069*j,1.71),.014,'#452132')
    if(near){dot(surface(X-.01,1.671,.01),.015,.018,'#ffffff');dot(surface(X+.007,1.619,.006),.014,.009,'#935244')}
   }
   if(glasses&&near){lenses.push(surface(X,1.65,.02))}
  }
  if(face>0){
   if(glasses)line(surface(-.033,1.658),surface(.033,1.658),.009,'#392638')
   if(id===16||id===17)curved(surface(-.17,1.481),surface(0,1.288),surface(.17,1.481),.058,'#4a2930')
   if(singing&&!portrait)dot(surface(0,1.493),.052,.023+.027*Math.abs(sin(time*12)),'#842f39')
   else curved(surface(-.066,1.501),surface(0,1.44),surface(.066,1.501),.019,'#773039')
   dot(surface(0,1.572,.015),.022,.014,shade(skin,.73))
  }
 }
 // Hair and headwear wrap around the same head as the view rotates.
 if(face<.98){
  let q=pt(0,1.715,.155)
  if(face<-.36)dot(q,.405,.411,hood?scarf:hair,0,true)
  else if(face<.45)dot(pt(0,1.73,.23),.275,.367,hood?scarf:hair,0,true)
 }
 if(hood){
  for(let j of sides){
   let x=.362*j;line(pt(x*.93,1.9,-.028),pt(x,1.428,-.045),.084,scarf,true)
   if(style==='ghutra'){for(let k=0;k<5;k++)line(pt(x-.05,1.805-k*.108,-.084),pt(x+.044,1.75-k*.108,-.084),.022,'#bf3d49')}
  }
  dot(pt(0,1.956,.017),.397,.2,scarf,0,true)
  if(style==='ghutra'){dot(pt(0,2.039,.03),.416,.118,'#382b32');dot(pt(0,2.097,.02),.331,.068,'#f7e7d0')}
  else if(face>0)curved(pt(-.31,1.482,-.13),pt(-.08,1.162,-.181),pt(.314,1.421,-.161),.094,shade(hair,1.1))
 }else{
  dot(pt(0,1.915,.042),.406,.213,hair,0,true)
  if(!cap){
   for(let j of sides)dot(pt(j*.333,1.811,.003),.088,.188,hair,j*.2,true)
   if(face>-.55){
    dot(pt(-.145,1.958,-.194),.239,.126,hair,-.32,true)
    dot(pt(.194,1.938,-.154),.192,.113,hair,.38,true)
   }
   if(style==='curls')for(let n=-2;n<=2;n++)dot(pt(n*.139,2.026-.032*n*n,-.12),.157,.156,hair,n*.22,true)
  }
  if(cap){
    let hat=style==='cap'?(id===-2?'#058f4a':top):'#ffad1b'
    dot(pt(0,1.992,.015),.425,.24,hat,0,true)
    dot(pt(0,1.89,-.165),.459,.088,shade(hat,.88),0,true)
    if(style==='cap')dot(pt(0,2.213,0),.055,.038,shade(hat,.7))
    if(face>.12){dot(pt(0,2.031,-.375),.086,.078,'#fff2be');dot(pt(0,2.031,-.379),.041,.04,hat)}
  }
 }
 if(face>.04)for(const lens of lenses){c.strokeStyle='#392638';c.lineWidth=.015*lens[3];c.beginPath();c.ellipse(lens[0],lens[1],lens[3]*.112*Math.max(.43,face),lens[3]*.097,0,0,2*pi);c.stroke()}
 if(near&&face>.25&&hood){let color=id===14?'#ffe6ac':id===19?'#9cf2c7':'#fdf3fc';for(let j of [-1,1])dot(pt(.309+j*.036,1.465,-.232),.036,.04,color,0,true);dot(pt(.309,1.465,-.252),.026,.028,'#fba331')}
 if(style==='pony'&&face<=.04)pony()
 c.restore()
}
function portraitCanvas(canvas,id,large=false){
 if(!canvas)return
 let c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height)
 actor({speed:0,step:0},id,c,true,large)
}
function paintPortraits(){document.querySelectorAll('canvas[data-person]').forEach(el=>portraitCanvas(el,+el.dataset.person,el.hasAttribute('data-full')))}
function portrait(id,size=48){return '<canvas data-person="'+id+'" width="144" height="144" style="width:'+size+'px;height:'+size+'px" class="avatar" aria-hidden="true"></canvas>'}
