// A small depth buffer just for the playable character. Each solid is an oriented
// ellipsoid. Its projected ellipse and front surface are solved per scanline.
const drawPlayer=(()=>{
 const tile=document.createElement('canvas'),g=tile.getContext('2d')
 let N=0,depth,img
 const dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2]
 const cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
 const unit=v=>{let r=Math.hypot(...v)||1;return v.map(x=>x/r)}
 return function(p,c,base){
  const {top,hair,skin,style,glasses,leg,height:h}=base
  const jump=p.y||0,step=p.step||0,s=p.speed||0,swing=sin(step)*s
  const run=race?1:(p.run||0),turn=clamp(p.turnRate||0,-1,1)
  const lift=(.038+.035*run)*s*(cos(step)**2-.42)+.005*sin(time*3),cy=1.07
  const [ox,oy,d]=proj(p.x,jump+h*cy,p.z)
  if(d<1.1||ox<-W*.3||ox>1.3*W)return
  const scale=h*F/d,boxSize=scale*3.12
  let n=Math.min(512,Math.max(192,Math.ceil(boxSize*1.23/32)*32))
  if(n!==N){N=n;tile.width=tile.height=N;img=g.createImageData(N,N);depth=new Float32Array(N*N)}
  depth.fill(-9);const data=img.data;data.fill(0)
  const S=N/3.12,pan=Math.atan2(sa,ca),angle=p.a-pan
  // Positive camera-local z points toward the viewer.
  let yawLocal=angle,A=cos(angle),B=sin(angle)
  function frame(x,y,z){let v=B*x+A*z;return [A*x-B*z,ct*y-st*v,ct*v+st*y]}
  function solid(x,y,z,rx,ry,rz,col,axis=null){
   let [u,v,w]=frame(x,y-cy,z)
   const f=1/(1-w*h/d),k=S*f
   const X=N/2+u*k+(ox-W/2)*(f-1)*S/scale,Y=N/2-v*k+(oy-H/2)*(f-1)*S/scale
   let i=[1,0,0],j=[0,1,0],l=[0,0,1]
   if(axis){j=unit(axis);i=unit(cross(j,Math.abs(j[2])>.94?[0,1,0]:[0,0,1]));l=cross(i,j)}
   const mat=[frame(...i),frame(...j),frame(...l)]
   const row=q=>[mat[0][q]*rx,mat[1][q]*ry,mat[2][q]*rz]
   const a=row(0),b=row(1),cc=row(2)
   const xx=dot(a,a),xy=dot(a,b),yy=dot(b,b),xz=dot(a,cc),yz=dot(b,cc),zz=dot(cc,cc)
   const det=xx*yy-xy*xy,ia=yy/det,ib=-xy/det,ic=xx/det
   const lx=xz*ia+yz*ib,ly=xz*ib+yz*ic,D=Math.sqrt(Math.max(0,zz-lx*xz-ly*yz))
   const radius=Math.sqrt(yy)*k,lo=Math.max(0,Math.ceil(Y-radius)),hi=Math.min(N-1,Math.floor(Y+radius))
   const color=parseInt(col.slice(1),16),r=color>>16,gr=(color>>8)&255,bl=color&255
   for(let iy=lo;iy<=hi;iy++){
    let dy=(Y-iy)/k,dx0=xy/yy*dy,rr=1-dy*dy/yy,ww=Math.sqrt(rr/ia)*k,x0=X+dx0*k
    let x1=Math.max(0,Math.ceil(x0-ww)),x2=Math.min(N-1,Math.floor(x0+ww))
    for(let ix=x1;ix<=x2;ix++){
     let dx=(ix-X)/k,t=Math.sqrt(Math.max(.0000001,rr-ia*(dx-dx0)**2)),z=w+lx*dx+ly*dy+D*t,index=iy*N+ix
     if(z<=depth[index])continue
     depth[index]=z
     let nx=D*(ia*dx+ib*dy)/t-lx,ny=D*(ib*dx+ic*dy)/t-ly,nz=1/Math.sqrt(1+nx*nx+ny*ny)
     let sun=(-.42*nx+.72*ny+.55)*nz,sh=.7+.45*Math.max(0,sun)+.06*sun
     let hiLight=13*Math.max(0,1-5*((nx+.33)**2+(ny-.48)**2))+12*(1-nz)**3
     let m=index*4;data[m]=r*sh+hiLight+4;data[m+1]=gr*sh+hiLight;data[m+2]=bl*(sh+.013)+hiLight+5;data[m+3]=255
    }
   }
  }
  function link(a,b,r,col,extra=r*.62){
   const v=b.map((x,i)=>x-a[i])
   solid(...a.map((x,i)=>x+v[i]*.5),r,Math.hypot(...v)*.5+extra,r,col,v)
  }
  const pearl='#fff6dd',gold='#ffbc4d',leather='#9e422c',ink='#341e2b',hood=style==='scarf'
  const holding=!race&&!conversation&&(carrying()||state.delivery&&!exam&&!trialStart)
  let torso=.99+lift,lean=s*(.027+.044*run),rock=.024*cos(step)*s+.038*turn
  for(let side of [-1,1]){
   // The planted foot travels back at walking speed. The free leg
   // bends at the knee before its heel lands on the next contact.
   const phase=(step+pi/2+(side<0?pi:0))%(2*pi),swinging=phase<pi
   const u=phase/pi,pace=side*swing,span=(.672+.21*run)*.5/h
   const arc=swinging?Math.sin(phase):0
   const stride=swinging?cos(phase):2*u-3
   const z=s*span*stride,up=arc*s*(.115+.079*run)+Math.min(1,jump)*(.094+side*.06)
   const x=side*.131,heel=arc*s*Math.max(0,cos(phase))*.12
   const hip=[x+rock*.34,.71+lift,0],ankle=[x,.14+up,z]
   const knee=[x+side*.012,.425+lift*.5+up*.61,z*.5-.047-up*.68]
   link(hip,knee,.116,leg);link(knee,ankle,.098,leg)
   solid(x,.073+up,z-.04,.124,.071,.188,'#d99881',[0,1,-heel])
   solid(x,.128+up,z-.048,.12,.102,.179,pearl,[0,1,-heel])
   solid(x,.18+up,z-.08,.088,.047,.068,top)
   const carry=holding&&side===1,arm=carry?-.22:pace*(.235+run*.06),reach=Math.min(jump,1)*.17
   let sh=[side*.25+rock,1.215+lift,-lean+arm*.16],el=[side*(.331+reach)+rock,.97+lift+reach,arm*.61+.025],hand=[side*(.341+reach)+rock,.76+Math.abs(arm)*.32+lift+reach*2+run*.062,arm-.065-run*.06]
   link(sh,el,.1,top);link(el,hand,.085,top);solid(...hand,.078,.093,.082,skin)
   if(carry){
    if(carrying()){
     solid(hand[0]+.032,hand[1]-.143,hand[2],.025,.203,.143,pearl)
     for(let k=0;k<4;k++)solid(hand[0]+.054,hand[1]-.11-k*.036,hand[2],.005,.007,.101,k?'#956659':'#119267')
    }else solid(.38,hand[1]-.148,hand[2],.148,.173,.17,'#cf7840')
   }
  }
  solid(rock*.58,torso,-lean,.303,.423,.214,top,[rock,1,-lean])
  solid(0,.749+lift,0,.305,.145,.226,top)
  if(hood)solid(0,.692+lift,.012,.329,.5,.236,top)
  solid(0,1.33+lift,-lean,.127,.162,.128,skin)
  // Satchel, two shoulder straps and a tiny front camera.
  for(const j of [-1,1]){
   link([j*.198,1.26+lift,.046],[j*.18,.83+lift,.164],.037,leather)
   link([j*.199,1.26+lift,.04],[j*.143,.949+lift,-.187-lean],.031,leather)
  }
  solid(0,torso,.216,.244,.294,.139,leather)
  solid(0,torso-.077,.316,.191,.132,.065,'#d46b37')
  solid(0,torso+.084,.323,.226,.121,.052,'#c85d32')
  solid(0,torso+.012,.375,.039,.052,.017,gold)
  solid(0,torso-.058,-.199-lean,.155,.092,.054,ink)
  solid(0,torso-.058,-.249-lean,.069,.069,.025,gold)
  solid(0,torso-.058,-.269-lean,.049,.049,.026,'#153d4b')
  solid(-.012,torso-.04,-.29-lean,.016,.016,.009,'#b2f8ec')
  // Head leads the torso a little when steering.
  yawLocal+=clamp(p.turnRate||0,-1,1)*.14+.033*sin(time*1.61)*(1-s)
  A=cos(yawLocal);B=sin(yawLocal)
  const y=1.688+lift+.008*sin(time*2.9),z=-lean-.004
  function head(x,dy,dz,...r){solid(x+rock,y+dy,z+dz,...r)}
  const brow='#462633',blink=time%4.07<.112
  head(0,0,-.041,.363,.385,.341,skin)
  head(0,.047,.071,.405,.416,.378,hair)
  head(0,.264,-.01,.376,.218,.362,hair)
  for(let j of [-1,1]){
   if(!hood){
    head(.341*j,-.078,-.004,.071,.088,.064,skin)
    head(.375*j,-.127,-.033,.028,.034,.026,gold)
   }
   head(j*.327,.129,-.052,hood?.096:.071,hood?.336:.185,.177,hair,[j*.06,1,.06])
   const eye=j*.131
   head(eye,.053,-.349,.014,.058,.014,brow,[1,-j*.095,j*.39])
   if(blink)head(eye,-.047,-.355,.012,.05,.015,ink,[1,0,j*.39])
   else{
    head(eye,-.044,-.347,.054,.072,.022,ink)
    head(eye,-.051,-.354,.047,.063,.023,'#512332')
    head(eye-.013,-.02,-.374,.016,.019,.009,pearl)
    head(eye+.014,-.082,-.372,.011,.009,.006,'#e9a460')
   }
   head(j*.202,-.124,-.304,.017,.049,.012,'#f59878',[1,-.2*j,.72*j])
   if(glasses){
    for(let q=0;q<24;q++){let t=q*pi/12;head(eye+.108*cos(t),-.037+.1*sin(t),-.399+j*.025*cos(t),.018,.016,.012,ink)}
    head(j*.319,-.013,-.205,.012,.191,.012,ink,[j*.086,.014,.18])
   }
  }
  if(glasses)head(0,-.025,-.412,.04,.013,.012,ink)
  head(0,-.105,-.366,.033,.024,.027,skin)
  for(let j=-4;j<=4;j++)head(j*.014,-.184+j*j*.00128,-.344+j*j*.00053,.012,.012,.01,'#913447')
  if(hood){
   head(0,-.31,.08,.365,.164,.304,hair)
   head(0,-.362,-.127,.105,.3,.155,hair,[1,.22,0])
   head(.253,-.31,-.203,.041,.043,.033,gold)
  }else{
   head(-.142,.262,-.231,.125,.232,.137,hair,[1,.38,-.17])
   head(.18,.253,-.208,.118,.17,.13,hair,[1,-.47,.22])
   if(style==='pony'){
    const sway=.021*sin(time*2.4)+sin(step-.6)*s*.07-.08*turn
    head(0,.287,.29,.168,.165,.186,hair)
    head(0,.244,.423,.132,.117,.09,gold)
    head(sway,.064,.489,.147,.259,.139,hair,[-sway,.23,-.038])
    head(1.5*sway,-.078,.52,.112,.143,.112,hair)
   }else{
    head(0,-.083,.169,.414,.37,.292,hair)
    for(let j of [-1,1])head(.335*j,-.077,.066,.106,.266,.225,hair)
    if(style==='curls')for(let j=0;j<16;j++){
     const t=j*pi/8;head(.31*cos(t),.293+.032*sin(t*3),.287*sin(t),.122,.136,.117,hair)
    }
   }
  }
  g.putImageData(img,0,0)
  c.drawImage(tile,ox-boxSize/2,oy-boxSize/2,boxSize,boxSize)
 }
})()
