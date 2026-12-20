// Perspective, right-handed world. All dimensions in metres.
const sites=[
 ['HQ','مقرّك',1,2,'#1ab367'],['LEDGER','مكتب القيود',-1,-10,'#c05f72'],['STUDIO','الاستديو',1,-10,'#e7875d'],
 ['MARKET','المتجر',-1,-22,'#e65257'],['DEPOT','المستودع',1,-22,'#d98d36'],['VAULT','الخزنة',-1,-34,'#25995f'],
 ['CREDIT','مكتب العملاء',1,-34,'#d14d67'],['FACTORY','المصنع',1,-46,'#b05281'],['BANK','البنك',-1,2,'#b0314a'],
 ['EXCHANGE','البورصة',-1,-46,'#237e51'],['CAFE','المقهى',1,14,'#ae5f54'],['BAKERY','المخبز',-1,14,'#ea8f50']
].map(([en,ar,s,z,c],i)=>({en,ar,s,z,c,x:s*6.6,i}))
const pi=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,clamp=(a,b,c)=>Math.max(b,Math.min(c,a)),lerp=(a,b,t)=>a+(b-a)*t,delta=(a,b)=>Math.atan2(sin(b-a),cos(b-a)),dir=(a,b)=>Math.atan2(b.x-a.x,a.z-b.z),dist=(a,b)=>hyp(a.x-b.x,a.z-b.z)
const backdrop=document.createElement("canvas"),bgContext=backdrop.getContext("2d",{alpha:false});let previousCamera=""
const scene=document.getElementById('scene'),ctx=scene.getContext('2d',{alpha:false,willReadFrequently:true}),mini=document.getElementById('mini').getContext('2d')
let W,H,F,CX,CY,CZ,ca,sa,ct,st,faces=[],time=0,roof=0,now=0,buildLevel=0,oldBuild=0,arc=null,walk=false,keys={},joy=[0,0],yaw=-.42,pitch=.28,zoom=5.8
const hero={x:0,z:13,a:yaw,y:0,v:0,step:0,speed:0},sami={x:2.2,z:10.8,a:-2,step:0,speed:0},crowd=Array.from({length:19},(_,i)=>({x:0,z:0,i,a:0,step:0,speed:1}))
const palette=['#e2546f','#ffa72e','#008945','#ca5d73','#e73558','#e75836','#1bbe6d','#5f2d37']
const tintCache={}
function tint(col,k){if(k===1)return col;let key=col+k;if(tintCache[key])return tintCache[key];let n=parseInt(col.slice(1),16);return tintCache[key]='rgb('+[n>>16,n>>8&255,n&255].map((v,i)=>Math.min(255,Math.round(v*k+(k<1?[16,4,0][i]:k>1?[9,4,0][i]:0)))).join(',')+')'}
function cam(x,y,z){let dx=x-CX,dz=z-CZ,dy=y-CY,f=sa*dx-ca*dz;return [ca*dx+sa*dz,ct*dy+st*f,ct*f-st*dy]}
function proj(x,y,z){let p=cam(x,y,z);return [W/2+F*p[0]/p[2],H/2-F*p[1]/p[2],p[2]]}
function poly(pts,col){let first=true;ctx.beginPath();for(let i=0;i<pts.length;i++){let a=pts[i],b=pts[(i+1)%pts.length];if(a[2]>=.18){let x=W/2+F*a[0]/a[2],y=H/2-F*a[1]/a[2];if(first)ctx.moveTo(x,y);else ctx.lineTo(x,y);first=false}
 if((a[2]<.18)!=(b[2]<.18)){let v=(.18-a[2])/(b[2]-a[2]),x=W/2+F*lerp(a[0],b[0],v)/.18,y=H/2-F*lerp(a[1],b[1],v)/.18;if(first)ctx.moveTo(x,y);else ctx.lineTo(x,y);first=false}}
 if(first)return;ctx.closePath();ctx.fillStyle=col;ctx.fill()}
function ground(x,z,w,l,col,y=0){poly([cam(x-w/2,y,z-l/2),cam(x+w/2,y,z-l/2),cam(x+w/2,y,z+l/2),cam(x-w/2,y,z+l/2)],col)}
function oval(x,z,w,d,col,y=.018,n=16){let ps=[];for(let i=0;i<n;i++)ps.push(cam(x+cos(i*pi*2/n)*w,y,z+d*sin(i*pi*2/n)));poly(ps,col)}
function box(x,y,z,w,h,d,c,a=0,priority=0){
 let co=cos(a),si=sin(a),dx=CX-x,dz=CZ-z,X=dx*co+dz*si,Z=dz*co-dx*si,b=cam(x,y+h/2,z),r=(w+h+d)*.56
 if(b[2]<-r||Math.abs(b[0])>W*.5/F*(b[2]+r)+r||Math.abs(b[1])>H*.5/F*(b[2]+r)+r)return
 w/=2;d/=2
 let v=(i,j,k)=>cam(x+i*co-k*si,y+j,z+i*si+k*co)
 let add=(p,q,l,m,t)=>{faces.push([(p[2]+q[2]+l[2]+m[2])/4-priority,[p,q,l,m],tint(c,t)])}
 if(Math.abs(X)>w){let k=X>0?w:-w;add(v(k,0,-d),v(k,h,-d),v(k,h,d),v(k,0,d),X>0?.78:.93)}
 if(Math.abs(Z)>d){let k=Z>0?d:-d;add(v(-w,0,k),v(-w,h,k),v(w,h,k),v(w,0,k),Z>0?1:.73)}
 if(CY>y+h)add(v(-w,h,-d),v(-w,h,d),v(w,h,d),v(w,h,-d),1.12)
 else if(CY<y)add(v(-w,0,-d),v(-w,0,d),v(w,0,d),v(w,0,-d),.62)
}
const fogCache={}
function fog(col,d){
 const t=Math.min(.6,Math.max(0,(d-15)/100));if(t<.03||(col[0]==='#'&&col.length>7))return col
 const q=Math.round(t*20)/20,key=col+q;if(fogCache[key])return fogCache[key]
 let r,g,b;if(col[0]==='#'){const n=parseInt(col.slice(1,7),16);r=n>>16;g=n>>8&255;b=n&255}else[r,g,b]=col.match(/\d+/g).map(Number)
 return fogCache[key]='rgb('+[r+(252-r)*q|0,g+(204-g)*q|0,b+(160-b)*q|0]+')'
}
function flush(){faces.sort((a,b)=>b[0]-a[0]);for(let [d,p,c]of faces)poly(p,fog(c,d));faces.length=0}
function sky(){
 let h=H/2-F*st/ct,g=ctx.createLinearGradient(0,0,0,Math.max(1,h+40));g.addColorStop(0,'#b94a68');g.addColorStop(.35,'#e9785a');g.addColorStop(.7,'#ffb872');g.addColorStop(1,'#fff0cf');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
 for(let i=0;i<34;i++){let an=i*2*pi/34;let u=proj(CX+sin(an)*95,10+9*(1+sin(17*i)),CZ-cos(an)*95);if(u[2]<2||u[0]<-300||u[0]>W+300)continue;let k=F/u[2];ctx.fillStyle='#fff0dcdd';for(let j=-2;j<=2;j++){ctx.beginPath();ctx.ellipse(u[0]+j*k*3,u[1]+Math.abs(j)*k,4*k,(3-Math.abs(j)*.78)*k,0,0,pi*2);ctx.fill()}}
 for(let i=0;i<80;i++){let a=i*2*pi/80,r=110,y=6+13*(1+sin(i*843))*.55;box(CX+sin(a)*r,-2,CZ-cos(a)*r,10,y+2,11,i%3?'#a8607a':'#c97a80',a)}flush()
}
function street(){
 ground(0,-17,240,240,'#d4ad89')
 ground(0,-16,20,83,'#e0bd9f')
 ground(0,-16,9,83,'#e9cbae')
 for(let i=-28;i<13;i++){
 ground(0,i*2,19,.027,'#cba58c')
 for(let s of [-1,1]){ground(s*4.6,i*2,.22,1.99,'#fff3ce');ground(s*5,i*2,.12,1.99,'#a28371');ground(s*7.65,i*2,2.3,1.97,'#f4d4ae');if(i%2===0)ground(s*4.22,i*2,.26,.26,'#fff4cf')}
 }
 for(let i=-4;i<=4;i++)ground(i*2,-16,.023,83,'#cfae92')
 for(let s of [-1,1])for(let i=-4;i<2;i++){let z=i*12+2;ground(s*8.48,z-.6,s===1?2:2.9,10.4,'#65486825');ground(s*7.87,z,2.18,2.4,'#ffe6c1')}
 for(let i=-4;i<3;i++){let z=-4+i*12;for(let s of [-1,1]){ground(s*9.5,z,7,2.3,'#d6a383');oval(s*6.4-1,z+.1,2.35,1.22,'#57406832')}}
}
// Sign artwork lives on the storefront plane. Sample it in strips so both
// top and bottom edges follow the same perspective as the wall.
const signCache=new Map()
function shopBoard(o,name,bg){
 const sale=name==='FOR SALE',key=[o.i,name,bg].join('|')
 if(signCache.has(key))return signCache.get(key)
 const art=document.createElement('canvas')
 art.width=1040;art.height=156
 const c=art.getContext('2d')
 const themes=['#165647','#732c49','#80411f','#982b41','#80501d','#225643','#77355a','#4c365a','#6f2333','#185457','#633036','#994521']
 const shade=sale?'#1d5948':themes[o.i]
 const paint=c.createLinearGradient(0,0,0,156)
 paint.addColorStop(0,shade);paint.addColorStop(1,'#221b30')
 c.fillStyle=paint;c.fillRect(0,0,1040,156)
 c.fillStyle='#ffc570';c.fillRect(0,0,1040,6);c.fillRect(0,149,1040,7)
 c.strokeStyle='#ffd88b';c.lineWidth=2;c.strokeRect(14,14,1012,128)
 const icons=[
 'M5 19V8L16 1L27 8V28H5Z M12 28V17H20V28',
 'M16 7Q9 2 2 5V25Q10 22 16 27Q22 22 30 25V5Q23 2 16 7V27 M6 11L12 12M20 12L26 11 M6 16L12 17M20 17L26 16',
 'M2 9H9L12 4H20L23 9H30V27H2Z M22 17A6 6 0 1 1 10 17A6 6 0 1 1 22 17',
 'M3 13L6 4H26L29 13Q25 18 20 13Q16 18 12 13Q8 18 3 13M6 16V28H26V16 M13 28V20H20V28',
 'M2 8L16 2L30 8V23L16 30L2 23Z M2 8L16 15L30 8 M16 15V30M9 5L23 12',
 'M3 3H29V29H3Z M23 16A7 7 0 1 1 9 16A7 7 0 1 1 23 16 M16 16L20 12',
 'M2 6H30V26H2Z M2 6L16 18L30 6M2 26L12 16M30 26L20 16',
 'M2 28V13L11 6V13L21 6V13H25V3H30V28ZM7 20H10M15 20H18M23 20H25',
 'M2 10L16 2L30 10ZM6 14V24M16 14V24M26 14V24M2 28H30',
 'M3 4V28H30 M7 21L15 13L20 17L29 6M21 6H29V14',
 'M3 11H23V19Q23 26 13 26Q3 26 3 19ZM23 12H26Q33 16 23 20M1 30H26 M9 7L8 2 M16 7L15 2',
 'M6 26Q0 16 7 10Q7 2 16 4Q25 2 25 10Q32 16 26 26Z M10 14L13 18 M16 12L19 16 M22 12L25 16']
 for(const x of [97,943]){
  c.save();c.translate(x,78);c.fillStyle='#ffce76';c.beginPath();c.arc(0,0,49,0,2*pi);c.fill()
  c.scale(2.08,2.08);c.translate(-16,-16);c.strokeStyle=shade;c.lineWidth=2.05;c.lineJoin=c.lineCap='round'
  c.stroke(new Path2D(icons[o.i]));c.restore()
 }
 c.fillStyle='#fff2ce';c.font='bold 92px City,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle'
 c.direction=/[ء-ي]/.test(name)?'rtl':'ltr';c.fillText(name,520,81,690)
 if(signCache.size>23)signCache.clear()
 signCache.set(key,art);return art
}
function sign(o,name,y,w,bg){
 if(o.s*CX>7.96)return
 const half=name==='FOR SALE'?.49:.391
 const onFace=(u,v)=>proj(o.s*8.015,y+v,o.z+(u-.5)*w*o.s)
 let start=0,end=1
 const left=onFace(0,half)[2],right=onFace(1,half)[2]
 if(Math.max(left,right)<.48)return
 if(left<.48)start=(.48-left)/(right-left)
 if(right<.48)end=(left-.48)/(left-right)
 let a=onFace(start,half),b=onFace(end,half),c=onFace(end,-half),d=onFace(start,-half)
 if(Math.min(...[a,b,c,d].map(v=>v[0]))>W||Math.max(...[a,b,c,d].map(v=>v[0]))<0||Math.max(a[1],b[1],c[1],d[1])<0)return
 const art=shopBoard(o,name,bg),n=clamp(Math.ceil(Math.abs(a[0]-b[0])/19),6,66)
 ctx.save();ctx.beginPath();for(let p of [a,b,c,d])ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.clip()
 ctx.fillStyle='#48283a';ctx.fill()
 for(let i=0;i<n;i++){
  const t=start+(end-start)*i/n,u=start+(end-start)*(i+1)/n,m=(u+t)/2
  const l=onFace(t,0),r=onFace(u,0),x=onFace(m,half),v=onFace(m,-half)
  const dx=r[0]-l[0],dy=r[1]-l[1],slop=Math.min(.15,.82/Math.max(1,hyp(dx,dy)))
  const begin=Math.max(0,t-slop*(u-t)),finish=Math.min(1,u+slop*(u-t))
  ctx.save();ctx.transform(dx,dy,v[0]-x[0],v[1]-x[1],l[0],l[1])
  ctx.drawImage(art,begin*art.width,0,(finish-begin)*art.width,art.height,(begin-t)/(u-t),-.51,(finish-begin)/(u-t),1.02)
  ctx.restore()
 }
 ctx.restore()
}
function house(o){
 let {s,z,c,i}=o,far=cam(s*9,3,z)[2]>31,high=[2,3,2,2,1,3,2,1,3,3,2,2][i],height=4.4+(high-1)*2.8
 let block=(u,y,v,w,h,d,col)=>box(s*u,y,z+v,d,h,w,col)
 let cream='#fff1d4',glass='#782d3c',isBank=i===8,finished=i!==0||roof>=.97
 if(i===0&&roof<.02){
 block(12,0,0,9,.12,6,'#bd916e')
 for(let k of [-1,1]){block(8.85,.1,k*3.45,.16,1.4,.18,'#744435');block(8.85,.6,k*3.45,2.3,.45,.24,'#ffb536');block(8.84,.6,k*3.45,.42,.46,.26,'#fff6e1')}
 block(9,0,0,.2,2,.2,'#995a39');block(8.33,1.28,0,4,1.15,.2,'#147a47');flush();sign(o,'FOR SALE',1.86,3.9,'#147a47');return}
 let h=i===0?height*roof:height
 block(12.2,0,0,10.25,h,6.6,isBank?'#fae4bd':c);flush()
 block(12.2,h,0,10.62,.3,7.15,cream);block(12.2,h+.3,0,10.1,.28,6.8,c)
 if(!finished){block(8.76,.1,0,9,h*.78,.24,'#61927a');for(let k=-4;k<=4;k+=2)block(8.52,0,k,.22,h+.6,.3,cream);flush();return}
 if(far){
 for(let j=1;j<high;j++){block(8.62,4.6+(j-1)*2.8,0,9.5,1.64,.24,glass);block(8.78,4.1+(j-1)*2.8,0,10.44,.23,.56,cream)}
 block(8.62,.14,0,9.45,2.92,.24,glass);block(8.49,3.26,0,10.62,.77,1.33,cream)
 for(let k=-5;k<=5;k+=2)block(8.38,0,k,.26,h,.18,c)
 flush();return}
 for(let j=1;j<high;j++){
 let y=4.2+(j-1)*2.8
 block(8.8,y-.03,0,10.44,.22,.7,cream)
 for(let k=-4;k<=4;k+=2){block(8.81,y+.55,k,1.38,1.88,.29,isBank?'#b9916e':cream);block(8.62,y+.67,k,1.13,1.59,.2,glass);if(!far){block(8.49,y+.75,k,.085,1.53,.12,cream);block(8.55,y+1.82,k,1.08,.31,.17,'#67cd9a');block(8.42,y+.52,k,1.59,.14,.52,cream)}}
 for(let k of [-1,1])for(let n=0;n<3;n++)block(10.2+n*1.85,y+.7,k*5.14,.09,1.4,.96,glass)
 }
 block(8.78,0,0,10.23,.46,.56,cream);block(8.81,.42,0,9.7,2.7,.24,glass);flush()
 for(let k=-4;k<=4;k+=2){block(8.55,.56,k,1.76,2.47,.15,k===0?'#5a1e2a':'#47ae7b');block(8.42,2.2,k,1.7,.64,.09,'#8bd7b1')
 if(!far){block(8.4,.76,k,.085,2.07,.08,cream);block(8.38,.66,k,1.72,.38,.07,'#762636')}}
 for(let k of [-4.82,-1.1,1.1,4.82]){block(8.42,0,k,.38,3.37,.61,cream);block(8.4,0,k,.6,.52,.78,'#c59973')}
 block(8.45,3.35,0,10.6,.9,.78,isBank?c:'#ffefcf')
 block(8.41,4.19,0,10.72,.22,1,cream)
 block(8.092,3.365,0,6.21,.856,.124,'#683c2a')
 for(const side of [-1,1]){
   block(8.04,3.4,side*3.06,.085,.78,.17,'#ffce83')
   block(8.16,1.2,side*.142,.058,.49,.091,'#ffdd90')
   for(let j=0;j<3;j++)block(8.016,3.682,side*(3.55+j*.47),.19,.19,.095,'#ffce76')
 }
 block(8.12,.02,0,2.8,.11,1.52,'#f6ddbb')
 if(!isBank&&i!==7&&i!==4){for(let k=-7;k<=7;k++){block(7.97,3.08,k*.68,.681,.21,1.7,k%2?cream:c);block(7.19,2.86,k*.68,.683,.29,.15,k%2?cream:c)}}
 else {block(8.03,3.16,0,10.5,.27,1.54,cream);for(let k of [-4.2,-2.45,2.45,4.2]){block(7.91,.18,k,.46,3.06,.46,cream);block(7.91,.12,k,.79,.39,.77,'#e9bb89');block(7.91,2.8,k,.8,.34,.72,'#e9bb89')}}
 if(i===7){block(12,h,2,1,4,1,'#aa6b60');block(12,h+3.6,2,1.2,.5,1.2,cream)}
 flush();sign(o,i===0?brand():i===3&&state.productName?product():o.en,3.79,6.05,isBank?'#7d1e31':c)
}
function palm(x,z,i){
 box(x,0,z,1.6,.33,1.55,'#b3785a');box(x,.33,z,1.75,.16,1.7,'#f9e2bd');box(x,.49,z,1.46,.32,1.42,'#53a669');let h=4.2+sin(i)*.5
 for(let k=0;k<6;k++)box(x,.67+k*h/6,z,.38-k*.016,h/6+.03,.38-k*.016,k%2?'#996443':'#ad7353',k*.1)
 flush()
 for(let j=0;j<11;j++){let a=j*2.4+i,r=1.85+.55*sin(j*5.1),y=h+.6,b=y+.72+sin(j*7.5)*.42
 let v=(l,Y,d)=>cam(x+l*sin(a)+d*cos(a),Y,z-l*cos(a)+d*sin(a)),p=v(0,y,0),q=v(.5*r,b,0),t=v(r,y-.58+.54*sin(j),0)
 for(let s of [-1,1]){let m=v(.51*r,b-.31,s*.52);faces.push([m[2],[p,q,t,m],s>0?['#278760','#4ea955','#8ec954'][j%3]:['#1a7057','#349260','#63aa42'][j%3]])}}
 flush()
}
function bench(x,z){box(x,.4,z,.75,.15,2.12,'#b66938');for(let s of [-.85,.85])box(x,0,z+s,.5,.4,.15,'#64343e');box(x+Math.sign(x)*.29,.55,z,.14,.49,2.12,'#d28a4f');flush()}
function lamp(x,z){box(x,0,z,.34,.3,.34,'#531c27');box(x,.25,z,.105,3.3,.105,'#632733');box(x,3.42,z,.45,.54,.45,'#fff4b9');box(x,3.92,z,.6,.13,.61,'#57252f');box(x,4,z,.3,.22,.3,'#22593e');flush()}
let aim=null,scanArrival=null
function move(p,dx,dz,v,dt){
 const l=hyp(dx,dz),active=l>.03,player=p===hero
 const turn=active?delta(p.a,Math.atan2(dx,-dz)):0
 const da=clamp(turn*(1-Math.exp(-dt*(player?13:16))),-10*dt,10*dt)
 p.turnRate=lerp(p.turnRate||0,da/dt*.1,1-Math.exp(-dt*15))
 p.a+=da
 let x=p.x,z=p.z
 if(active){
  const thrust=player?Math.max(.035,cos(Math.min(pi/2,Math.abs(turn)*.85))):1
  const r=Math.min(v*dt*thrust,l)/l
  p.x=clamp(x+dx*r,-6.98,6.98);p.z=clamp(z+dz*r,-50,17)
  for(let q=-40;q<=8;q+=12)if(Math.abs(p.z-q)<1.12&&Math.abs(p.x)>5.25){
    if(Math.abs(z-q)>=1.12)p.z=q+Math.sign(z-q)*1.121
    else p.x=Math.sign(p.x)*5.25
  }
 }
 const travel=hyp(p.x-x,p.z-z)
 const velocity=travel/Math.max(dt,.0001)
 p.speed=lerp(p.speed,Math.min(1,velocity/(player?1.77:3)),1-Math.exp(-dt*17))
 if(player){
   p.run=lerp(p.run||0,clamp((velocity-2.96)/1.65,0,1),1-Math.exp(-dt*9))
   if(!p.y){
    const old=Math.floor((p.step+pi/2)/pi)
    p.step+=travel*pi/(.672+.21*p.run)
    if(old!==Math.floor((p.step+pi/2)/pi)&&p.speed>.22&&time-lastStep>.12){lastStep=time;tone(79+old%2*18,.05,.023)}
   }
 }else p.step+=travel*2.87
}

function faceGoal(){aim=dir(hero,target())}
function leap(){if(!race&&hero.y<=0){hero.v=5.4;tone(530,.085)}}
let lastStep=0,prevDistance=0
function update(dt){
 if(race)return raceUpdate(dt)
 if(conversation)return
 const g=conversation?.obj||(arc?arc.obj:target()),k=(...a)=>a.some(q=>keys[q])?1:0
 if(!arc&&!production){
 let u=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft')+joy[0],f=k('KeyW','ArrowUp')-k('KeyS','ArrowDown')-joy[1],speed=keys.ShiftLeft?4.85:2.69
 yaw+=dt*2.1*(k('KeyX')-k('KeyZ'));if(hyp(u,f)>.06){walk=false;aim=null;scanArrival=null}
 if(walk||k('KeyX','KeyZ'))aim=null
 if(aim!=null){yaw+=delta(yaw,aim)*(1-Math.exp(-dt*6));pitch=lerp(pitch,.26,1-Math.exp(-dt*7));if(Math.abs(delta(yaw,aim))<.005)aim=null}
 if(walk){let dest=g;if(Math.abs(g.z-hero.z)>3&&Math.abs(hero.x)>4.6)dest={x:Math.sign(hero.x)*3.85,z:hero.z+Math.sign(g.z-hero.z)*1.6}
 else if(Math.abs(g.z-hero.z)>4)dest={x:g.s*3.8,z:g.z+Math.sign(hero.z-g.z)*2.5}
 yaw+=delta(yaw,dir(hero,dest))*(1-Math.exp(-4*dt));pitch=lerp(pitch,.255,dt*4)
 move(hero,dest.x-hero.x,dest.z-hero.z,Math.min(4.85,dist(hero,dest)*1.92),dt);if(dist(g,hero)<1.5){walk=false;tone(830,.1);if(carrying()&&journey().stage==="walk")scanArrival=journey()}
 }else move(hero,(cos(yaw)*u+sin(yaw)*f)*3,(sin(yaw)*u-cos(yaw)*f)*3,speed*Math.min(1,hyp(u,f)),dt)

 hero.v-=14*dt;hero.y=Math.max(0,hero.y+hero.v*dt);if(!hero.y)hero.v=0
 }
 let side=sami.side||1
 if(hero.x*cos(yaw)>4.6)side=-1
 if(hero.x*cos(yaw)<-4.6)side=1
 if(Math.abs(hero.x)<1&&Math.abs(cos(yaw))>.3)side=1
 sami.side=side
 let partner={x:clamp(hero.x+side*2.09*cos(yaw)+1.36*sin(yaw),-6.6,6.6),z:clamp(hero.z+side*2.09*sin(yaw)-1.36*cos(yaw),-49,16)}
 if(!production&&dist(g,hero)<3.5&&g.s*partner.x>4.8){partner.x=g.s*4.12;partner.z=clamp(g.z-g.s*1.84,-49,16)}
 if(production){partner.x=4.26;partner.z=g.z-2.32}
 if(dist(partner,sami)>.23)move(sami,partner.x-sami.x,partner.z-sami.z,Math.min(9,dist(partner,sami)*3),dt)
 else{move(sami,0,0,0,dt);sami.a+=delta(sami.a,production?1.98:dir(sami,hero))*dt*6}
 for(let p of crowd){let n=p.i,shift=(time*(1.03+.11*(n%4))+n*9.76)%122;p.x=(n%2?-1:1)*(2.2+(n%4)*.58)+.45*sin(n+time*.77);p.z=-47+Math.abs(shift-61);p.a=shift<61?0:pi;p.step=time*4.5+n
 if(n>=14){
 let store=sites[[3,7,4,6,8][n-14]],k=time*.46+n*2.1,served=arc&&arc.npc===n,meet=served||resident()===n&&!arc
 let goal=meet?{x:g.x-g.s*(served?Math.min(arc.t*3,6):.8),z:g.z+(served?1.45+arc.t*.6:1.45)*g.s}:{x:store.x-store.s*(1.2+1.2*cos(k)),z:store.z+2.75*sin(k)}
 if(!p.ready||meet&&!served&&!p.meeting&&hyp(p.xx-hero.x,p.zz-hero.z)>10&&hyp(p.xx-goal.x,p.zz-goal.z)>10){p.xx=goal.x;p.zz=goal.z;p.ready=true}
 p.meeting=!!meet;let d=hyp(goal.x-p.xx,goal.z-p.zz)
 p.speed=Math.min(1,d*2);let angle=d>.18?Math.atan2(goal.x-p.xx,p.zz-goal.z):dir(goal,hero);p.facing=(p.facing??angle)+delta(p.facing??angle,angle)*Math.min(1,9*dt);p.a=p.facing
 p.x=p.xx=lerp(p.xx,goal.x,Math.min(1,dt*3/Math.max(.35,d)));p.z=p.zz=lerp(p.zz,goal.z,Math.min(1,dt*3/Math.max(.35,d)))}
 }
}
// Fade the finished character, never its eyes and limbs separately.
const fadeTile=document.createElement("canvas"),fadePen=fadeTile.getContext("2d")
function fadeActor(p,id,alpha){
 const [x,y,d]=proj(p.x,1.12,p.z),r=Math.ceil(1.85*F/d)
 let size=Math.min(640,Math.ceil(r/16)*32)
 if(fadeTile.width!==size)fadeTile.width=fadeTile.height=size
 fadePen.clearRect(0,0,size,size)
 fadePen.save();fadePen.scale(size/(2*r),size/(2*r));fadePen.translate(r-x,r-y)
 actor(p,id,fadePen);fadePen.restore()
 ctx.globalAlpha=alpha;ctx.drawImage(fadeTile,x-r,y-r,2*r,2*r);ctx.globalAlpha=1
}
function render(dt){
 if(race)return raceRender()
 let h=hero,g=conversation?.obj||(arc?arc.obj:target()),a=yaw,b=pitch,v=zoom,tx=h.x,tz=h.z,ty=1.37+h.y*.21
 if(!$('lobby').hidden){a+=.15*sin(time*.4);b=.21;v=7.5}
 if(arc){
 arc.t+=dt;let p=clamp(arc.t/arc.len,0,1),u=sin(pi*Math.min(1,p*1.55)/2)**2*(p<.72?1:cos((p-.72)/.28*pi/2)**2),o=arc.obj
 a+=delta(a,o.s*pi/2-.6+p*.93)*u;b=lerp(b,.37,u);v=lerp(v,arc.big?14:8.5,u)
 tx=lerp(tx,o.s*(arc.big?8.9:6.25),u);tz=lerp(tz,o.z,u);ty=lerp(ty,arc.big?2.65:1.35,u)
 roof=lerp(oldBuild,buildLevel,clamp((p-.12)*2.1,0,1))
 if(p===1){arc=null;document.body.classList.remove('film');$('subtitles').textContent='';nextScene();g=target()}}
 else roof=buildLevel
 if(conversation){
  let [f,az]=poseScene(g,dt)
  a+=delta(a,az)*f;b=lerp(b,.055,f);v=lerp(v,innerWidth<620?3.52:3.75,f)
  tx=lerp(tx,g.s*5.62,f);tz=lerp(tz,g.z,f);ty=lerp(ty,innerWidth<620?.61:.88,f)
 }
 if(production){a=pi/2;b=.42;v=7.1;tx=5.6;tz=target().z;ty=1.17}
 if(!arc&&!production&&!conversation){
  // Frame a little more of the street during a run, without camera bob.
  v+=.24*(hero.run||0)
  // Pull in and lift the boom gradually along a wall. Preserve the projected size.
  let side=Math.max(0,-sin(a)*tx),wall=clamp((side-1.85)/5.2,0,1)
  wall*=wall*(3-2*wall)
  ty+=wall*.08;b=lerp(b,Math.max(.59,b),wall)
  v=lerp(v,Math.max(4.45,v*.78),wall)
 }
 ca=cos(a);sa=sin(a);ct=cos(b);st=sin(b)
 if(arc||production||conversation){
   let maxV=(7.68+Math.sign(sa)*tx)/Math.max(.001,Math.abs(sa)*ct)
   v=Math.min(v,Math.max(3.55,maxV))
 }
 CX=tx-sa*v*ct;CZ=tz+ca*v*ct;CY=ty+v*st+.61
 F=Math.min(H*.91,Math.max(W*.81,H*.52))
 let cameraKey=[W,H,CX,CY,CZ,a,b,roof,brand(),sites[0].c,product()].join('/')
 const cacheHit=cameraKey===previousCamera
 if(cacheHit)ctx.drawImage(backdrop,0,0)
 else{sky();street()}
 let env=[],moving=[]
 function push(list,x,z,r,fn,y=1){let p=cam(x,y,z);if(p[2]+r<.15||Math.abs(p[0])>(p[2]+r)*W*.5/F+r)return;list.push([p[2],fn])}
 if(!cacheHit)for(let o of sites)if(o.s*CX<7.55||Math.abs(CZ-o.z)>6.9||o.s*sa>0)push(env,o.s*10,o.z,8,()=>house(o),3)
 if(!cacheHit)for(let s of [-1,1]){for(let i=0;i<7;i++){let x=(i-3)*8,z=s===1?22:-56
 push(env,x,z,6,()=>{let h=6+cos(i*5.51)*3;box(x,0,z,7.9,h,5,['#e99c7c','#e5c587','#75b897'][i%3]);flush();for(let j=0;j<3;j++)for(let y=1;y<h-1.5;y+=2.4)box(x-2+j*2,y,z-s*2.56,1.3,1.55,.2,'#864351');box(x,h,z,8.15,.36,5.5,'#ffe8c9');flush()},3)}}
 function draw(list){list.sort((a,b)=>b[0]-a[0]);for(let [d,fn]of list){fn()}ctx.globalAlpha=1}
 if(!cacheHit){
 draw(env)
 if(conversation&&conversation.t>=.62||!arc&&!walk&&hero.speed<.02&&!hero.y){bgContext.drawImage(scene,0,0);previousCamera=cameraKey}
 }
 for(let s of [-1,1])for(let j=-4;j<2;j++){let z=-4+12*j
 if(hyp(CX-s*6.4,CZ-z)<2.8||Math.abs(z-hero.z)>36)continue
 let tree=cam(s*6.4,1.6,z)
 if(tree[2]<v&&Math.abs(tree[0])<1.35)continue
 push(moving,s*6.4,z,3,()=>palm(s*6.4,z,j),2.6)
 push(moving,s*7.5,z+2.28,2,()=>bench(s*7.5,z+2.28))
 push(moving,s*7.15,z-2.02,2,()=>lamp(s*7.15,z-2.02),2)
 }
 if(!arc&&!production&&!conversation){
 if(carrying())push(moving,g.x,g.z,2,()=>deskModel(g))
 oval(g.x,g.z,1.39,1.39,'#ffbb2855');oval(g.x,g.z,1.07+sin(time*3)*.08,1.07+sin(time*3)*.08,'#ffdc60');oval(g.x,g.z,.88,.88,'#fff0a7')
 if(walk||dist(hero,g)>3){let angle=dir(hero,g);for(let j=1;j<=Math.min(13,dist(hero,g)-1);j++){let l=j+(time*1.8)%1;oval(hero.x+sin(angle)*l,hero.z-cos(angle)*l,.086,.086,'#fff6c5')}}
 }else if(arc){for(let k=0;k<18;k++){let t=(arc.t*.82+k*.41)%1;box(g.x+cos(k*47)*t*2,1+t*3,g.z+sin(k*47)*t*2,.1,.12,.085,k%2?'#ffe849':'#20e884',time*3+k)}flush()}
 if(conversation){
  conversation.actors.forEach((p,i)=>{
   let id=i?conversation.who:-1
   oval(p.x-.14,p.z,.54,.29,'#44283944')
   push(moving,p.x,p.z,1,()=>actor(p,id))
  })
 }else for(let p of [hero,sami,...crowd]){
  let id=p===hero?-1:p===sami?-2:p.i,dep=cam(p.x,1,p.z)[2]
  if(dep<.7||dep>34||production&&id>=0)continue
  let alpha=1
  if(id!==-1){
    let between=cam(p.x,1,p.z)
    let cameraFade=clamp((dep-2.32)/1.85,0,1)
    let behind=dep<cam(hero.x,1,hero.z)[2]?clamp((Math.abs(between[0])-.35)/.94,0,1):1
    alpha=Math.min(cameraFade,behind,clamp((dist(p,hero)-.67)/.87,0,1))
    if(id>=0)alpha=Math.min(alpha,clamp((dist(p,sami)-.63)/.56,0,1))
    if(id>=0&&id<14)for(let q of crowd)if(q!==p&&(q.i<id||q.i>=14))alpha=Math.min(alpha,clamp((dist(q,p)-.65)/.6,0,1))
    if(alpha<.03)continue
  }
  ctx.globalAlpha=alpha
  oval(p.x-.12,p.z,.47,.255,'#44254332');oval(p.x,p.z,.285,.172,'#34223332')
  ctx.globalAlpha=1
  push(moving,p.x,p.z,1,()=>{if(alpha>.985)actor(p,id)
   else fadeActor(p,id,alpha)})

 }
 for(let j=0;j<state.boxes;j++){let x=6.91,z=-24-j%2*.83;push(moving,x,z,1,()=>{box(x,.04+Math.floor(j/2)*.72,z,.73,.7,.8,'#d59251');box(x,.04+Math.floor(j/2)*.72,z,.76,.714,.15,'#ffe1a4');flush()})}
 if(production||state.machine&&Math.abs(h.z+46)<18)push(moving,6.1,production?g.z:-46,3.4,()=>conveyor(production?g.z:-46))
 if(state.shelf)push(moving,7,4.6,2,()=>{for(let k=0;k<3;k++){box(7,.18+k*.66,4.6,.74,.125,2.3,'#ac693f');for(let j=0;j<3;j++)box(7,.31+k*.66,3.89+j*.69,.55,.43,.54,palette[j+k])}for(let k of [3.45,5.75])box(7,0,k,.52,2,.09,'#7d4930');flush()})
 draw(moving)
 if(!arc&&!production&&!conversation){followPal();labels();if(now-lastMap>.08){radar();lastMap=now}}
}
let lastMap=-1
function conveyor(z){
 let x=6.25,travel=production?beltPoint():2.33*sin(time)
 box(x,.54,z,1.4,.28,6,'#5a1523')
 for(let k of [-1,1]){box(x+k*.73,.73,z,.1,.23,6,'#ee9942');for(let j of [-1,1])box(x+k*.57,.02,z+j*2.65,.18,.67,.2,'#54222c')}
 for(let j=-11;j<=11;j++)box(x,.83,z+j*.25,1.32,.074,.18,'#bc9da3')
 box(x,.92,z,1.32,.06,1.58,'#29da9e')
 box(x+.61,.82,z,.33,1.69,.63,'#146b40')
 box(x,2.46,z,1.5,.22,1.18,'#2b9460')
 let press=production?clamp(1-(time-production.hit)*3.7,0,1):0
 box(x,2.01-press*.5,z,.77,.43+press*.5,.82,'#ffb23f')
 box(x,.97,z+travel,.68,.5,.69,state.productName==='نخل العوالي'?'#108149':'#d1873b');box(x,.97,z+travel,.71,.52,.15,state.ribbon||'#ffe6b2');flush()
}
function radar(){
 let c=mini;c.fillStyle='#789f8c';c.fillRect(0,0,300,300);c.save();c.translate(150,150);c.scale(8.8,8.8);c.rotate(-yaw);c.translate(-hero.x,-hero.z);c.fillStyle='#f4d6ae';c.fillRect(-9,-53,18,73);c.fillStyle='#dcb896';c.fillRect(-4,-53,8,73)
 for(let o of sites){c.fillStyle=o.c;c.fillRect(o.s*12-4,o.z-5,8,10)}
 let g=target(),d=dist(g,hero),l=Math.min(1,14.3/d),x=lerp(hero.x,g.x,l),z=lerp(hero.z,g.z,l);c.lineWidth=.32;c.strokeStyle='#ffe257';c.setLineDash([.6,.52]);c.beginPath();c.moveTo(hero.x,hero.z);c.lineTo(x,z);c.stroke();c.setLineDash([]);c.beginPath();c.arc(x,z,1.5,0,pi*2);c.fillStyle='#ffd343';c.fill();c.strokeStyle='#784e11';c.stroke();c.restore()
 c.fillStyle='#751427';c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(150,122);c.lineTo(170,170);c.lineTo(150,161);c.lineTo(130,170);c.closePath();c.fill();c.stroke()
}
function resize(){
 const w=Math.max(1,scene.clientWidth),h=Math.max(1,scene.clientHeight)
 const d=Math.min(window.devicePixelRatio||1,1.75,Math.sqrt(2450000/(w*h)))
 const width=Math.round(w*d),height=Math.round(h*d)
 if(W===width&&H===height&&scene.width===width&&scene.height===height)return
 W=scene.width=width;H=scene.height=height;backdrop.width=W;backdrop.height=H;previousCamera=''
}
function frames(ms){let dt=Math.min((ms*.001-now)||.016,.55);now=ms*.001
 if(!modal.open&&!reader.open&&!$('goodies').open&&!$('docview').open&&!document.hidden){dt=Math.min(dt,.11);let n=Math.max(1,Math.ceil(dt/.038));for(let i=0;i<n;i++){time+=dt/n;update(dt/n)}render(dt)}requestAnimationFrame(frames)}
function startWorld(){
 resize();window.addEventListener('resize',resize)
 if(window.ResizeObserver)new ResizeObserver(resize).observe(scene)
 window.visualViewport?.addEventListener('resize',resize)
 let drag=null,stick=$('joystick')
 scene.onpointerdown=e=>{unlock();drag=[e.clientX,e.clientY,yaw,pitch];scene.setPointerCapture(e.pointerId)}
 scene.onpointermove=e=>{if(!drag||arc||production)return;let dx=e.clientX-drag[0];if(Math.abs(dx)>4){walk=false;aim=null};yaw=drag[2]-dx*.006;pitch=clamp(drag[3]+(e.clientY-drag[1])*.004,-.07,.79)}
 scene.onpointerup=e=>{if(!production&&!arc&&!conversation&&drag&&hyp(drag[0]-e.clientX,drag[1]-e.clientY)<7){let p=proj(sami.x,1.28,sami.z);if(p[2]>0&&hyp(e.clientX-p[0]*innerWidth/W,e.clientY-p[1]*innerHeight/H)<88){banter()}
 else if(!exam&&!done()&&!state.delivery&&!journey()&&resident()>=0&&dist(hero,target())<4){
  let guest=crowd[resident()],pt=proj(guest.x,1.4,guest.z)
  if(pt[2]>0&&hyp(e.clientX-pt[0]*innerWidth/W,e.clientY-pt[1]*innerHeight/H)<96)startScene(heard(current()))
 }}drag=null}
 scene.onpointercancel=()=>drag=null
 scene.onwheel=e=>zoom=clamp(zoom+e.deltaY*.007,3.7,9)
 stick.onpointerdown=e=>{unlock();stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
 stick.onpointermove=e=>{if(!stick.hasPointerCapture(e.pointerId))return;let b=stick.getBoundingClientRect(),x=(e.clientX-b.left-b.width/2)/35,y=(e.clientY-b.top-b.height/2)/35,l=Math.max(1,hyp(x,y));joy=[x/l,y/l];stick.firstChild.style.transform='translate('+joy[0]*32+'px,'+joy[1]*32+'px)'}
 stick.onlostpointercapture=()=>{joy=[0,0];stick.firstChild.style.transform=''}
 window.addEventListener('keydown',e=>{if(race)return raceKey(e);if(!$('lobby').hidden||modal.open||reader.open||$('goodies').open||$('docview').open||arc)return;if(trialStart&&e.code==='Escape')return exitDemo();if(trialStart&&['KeyM','KeyJ','KeyB','KeyR'].includes(e.code))return;if(e.code==='Space'&&document.activeElement?.tagName==='BUTTON')document.activeElement.blur();if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();if(sceneControl(e))return;unlock();keys[e.code]=true;if(!e.repeat){if(production&&e.code!=='KeyE'){if(e.code==='Escape')$('quitLine').click();return}if(e.code==='Space'){e.preventDefault();leap()}if(e.code==='KeyE')act();if(e.code==='KeyR')finalHub();if(e.code==='KeyM')mapView();if(e.code==='KeyJ')reports();if(e.code==='KeyB')openBook();if(e.code==='KeyF')faceGoal()}})
 window.onkeyup=e=>delete keys[e.code];window.onblur=()=>{if(race)racePause(true);keys={};joy=[0,0];walk=false}
 $('center').onclick=faceGoal;$('jump').onclick=leap;requestAnimationFrame(frames)
}
