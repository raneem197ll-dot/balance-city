// Collectibles live outside the accounting model. Both the album and the street use the same drawings.
const pals=['لوزة','فنجال','شمسة','غيمة','تمّورة','فلاش','وردة','لولو','شوشو']
const finishes=['العسل','التوت','البحر','اللافندر','النعناع','الغروب','الورد','منتصف الليل']
const coats=['#ffba39','#e94970','#2eacf0','#a478ff','#2bc6a4','#ff8051','#fb86c2','#485494']
const kudos=[
'يا زين شغلك يا NAME!','يا بعد حيّي يا NAME، أبدعتي!','كفو يا NAME، يا شيخة الدفاتر!','يا NAME، مين قدّك؟','يا سلام على التركيز يا NAME!','بيّض الله وجهك يا NAME!','يا ذكيّة يا NAME، ضبطتيها!','NAME، يا فخر الفريق!','هذي مديرتنا يا جماعة!','يا عيني عليك يا NAME!','وربي إنك قدّها يا NAME!','عاش شغلك يا NAME!']
const wins={
0:'فرّقتي بين استثمار مها وبين Revenue. أول قيد لك يرفع الراس!',1:'الأرض صارت Land في الدفتر. يا زين البداية!',2:'فرزتي مواردنا والتزاماتنا. الحين عندنا عنوان على الخريطة!',3:'رتّبتي شغلنا من أول ورقة لآخر تقرير. حتى أنا فهمت الترتيب!',4:'طلعتي حق الملّاك من بين الأرقام. هذي عين محاسبة.',5:'كل رقم وصل قائمته. باعرضها وأنا واثقة.',
6:'زادت حصّة مها ودفترك موزون.',7:'جهّزتي المقر وسجّلتي Equipment. كرسي سامي للحين مو على الفاتورة.',8:'حفظتي حق محمّد لين نسدّده. محد يضيّع فاتورة عندك.',service:'عرفتي متى تثبتين Revenue حتى لو التحويل بكرة.',9:'حصّلتي من جود بدون ما تكرّرين Revenue. حركة محترفة!',10:'كل حساب في جهته. حتى الميزان يصفّق لك.',11:'لقطتي الفرق. سامي كان بيشتري آلة حاسبة ثانية.',12:'حفظتي قيمة التغطية اللي لسه ما استخدمناها.',13:'حسبتي الشهر اللي مرّ بس. ضبطتي التوقيت!',14:'فلوس جود وصلت، وعرفتي إن علينا شغل لسه.',15:'الحين استحقّينا المبلغ. توقيتك مضبوط.',16:'حفظتي حق نواف قبل يوم التحويل.',payroll:'وصل راتبي وما كرّرتي Expense. العشا عليّ!',17:'عرفتي وش استهلكنا من اللي بقي. الجرد في أمان.',18:'قفّلتي الفترة وخليتي الحسابات الدائمة تكمل معنا.',
19:'رتّبتي دورة البضاعة، يلا نفتح المتجر!',20:'أول شحنة وصلت للدفتر والرف.',21:'مسكتي فاتورة الآجل. الحين نلحق الخصم!',22:'وفّرتي علينا 20 دولار. سامي من أمس يلمّح إنّه يبي قهوة.',23:'ثبّتي البيع والتكلفة، ولا ضاع منك القيد الثاني!',24:'سجّلتي حقنا عند فيصل وتكلفة العلب مع بعض.',collect:'دخل المبلغ وقفّلتي الفاتورة، بدون ما نعدّ البيع مرتين.',25:'رجّعتي المبلغ لجود والقطعة لـInventory. ما فاتك ولا طرف!',26:'وصلتي لـ Gross Profit بدون ما تخلطينه مع Net Income.',27:'خصم ومرتجع وشحن في ورقة وحدة، وفكّيتيها!',
28:'عرفتي مين يملك الشحنة حتى وهي بالطريق.',29:'سحبتي الأقدم أول وحسبتي تكلفته صح.',30:'قلبتي ترتيب السحب لـ LIFO بدون لخبطه.',31:'حسبتي تكلفة الوحدة من إجمالي الدفعات.',32:'اخترتي القيمة المناسبة لـInventory.',33:'طلعتي سرعة دوران Inventory من متوسط الرصيد.',34:'حتى الكرتون اللي مو لنا ما مشى عليك!',
35:'فصلتي المسؤوليات. سامي زعل إنّه ما يقدر يراجع نفسه.',36:'رجّعتي الصندوق لحدّه بالضبط.',37:'لقطتي فرق الأربعة. عينك على كل دولار!',38:'كل بند راح لطرفه الصحيح.',39:'ضبطتي جهة البنك.',40:'وصلتي لرصيد الدفاتر المعدّل رغم كل الحركات.',
41:'طلبية فيصل الكبيرة صارت موثّقة من الجهتين.',42:'عرفتي الرصيد المطلوب قبل التعديل.',43:'انتبهتي للرصيد السابق. هذي اللي تفرق!',44:'حسبتي مخاطرة كل فئة لحالها.',reserve:'ثبّتي التقدير قبل ما نتأكد من الشطب.',45:'شطبتي الجزء المتعثر، وحفظتي لنا باقي حقنا.',46:'رجّعتي الحساب ثم حصّلتي المبلغ. ترتيب يدرّس!',47:'فرّقتي Asset السند عن فائدته.',
48:'عرفتي وش يجهّز الآلة ووش يخص التشغيل.',49:'وزّعتي السعر حسب القيم النسبية.',machine:'دخلتي التركيب ضمن تكلفة الآلة. أقدر أشغّلها وأنا مرتاح!',50:'انتبهتي للقيمة المتبقية قبل القسمة.',51:'حسبتي فترة الاستخدام الفعلية بس.',52:'ختمتي العلب وحسبتي نصيبها من Depreciation. يد وعقل!',53:'ضبطتي أول سنة من DDB.',54:'قارنتي سعر البيع بالقيمة الدفترية.',55:'كل Asset أخذ طريقته.',56:'ربطتي التكلفة بالوحدات المستخرجة.',depr:'آلتنا كملت سنة، وانتي ماسكة الدفتر من أول يوم.',
57:'رتّبتي المواعيد قبل لا يدقّون علينا كلهم.',58:'عرفتي إن التمويل Liability، مو Sales.',59:'فصلتي حقنا عن Sales Tax. حتى الهللة ما تضيع عليك.',60:'غيّرتي نوع Liability بدون تحويل وهمي.',61:'حسبتي فائدة الستين يوم بالضبط.',settle:'قفّلتي أول فاتورة لمحمّد بدون تكرار الفائدة.',62:'وقفتي الحساب عند نهاية السنة بالضبط.',63:'من أول صورة إلى آخر سند. المدينة كلها تشهد لك يا NAME!',
side0:'العلب مختومة والطلبية مدفوعة. من اليوم بطلبك بالاسم.',side1:'حفظتي حق نواف في الوردية الإضافية.',side2:'وصلتني الحوالة. دامك المديرة أنا أداوم بكرة بدري.'}
function makePal(n){
 let i=(n*5)%72
 return {kind:i%9,skin:Math.floor(i/9)}
}
function palName(p){return pals[p.kind]+' · '+finishes[p.skin]}
function palArt(c,k,t){
 const col=coats[t],ink=t===7?'#fff5c3':'#39243b'
 c.save();c.lineCap='round';c.lineJoin='round'
 function oval(x,y,w,h,color,angle=0){c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);c.fillStyle=color;c.fill()}
 function path(d,color,stroke=0){let a=new Path2D(d);if(stroke){c.strokeStyle=color;c.lineWidth=stroke;c.stroke(a)}else{c.fillStyle=color;c.fill(a)}}
 let grad=c.createRadialGradient(42,27,1,52,50,43);grad.addColorStop(0,'#fff8d7');grad.addColorStop(.49,col);grad.addColorStop(.84,col);grad.addColorStop(1,'#64345a')
 let white='#fff7e8',brown='#603336'
 oval(50,87,29,4,'#290f4626')
 for(let x of [34,66])oval(x,80,9,5,col)
 if(k===0){path('M19 47 Q10 -3 40 24 L60 24 Q90 -3 81 48Z',col);path('M23 34L22 20L35 26 M77 34L78 20L65 26','#fd8f8e')}
 if(k===1){oval(78,52,19,17,col);oval(79,52,10,10,white);path('M37 22Q30 18 37 10 M53 20Q46 15 54 6','#f1aa4a',3)}
 if(k===2)for(let i=0;i<12;i++)oval(50+40*Math.sin(i*.524),48+40*Math.cos(i*.524),4,8,col,-i*.524)
 if(k===3)for(let i=0;i<3;i++)oval(27+i*23,50-(i===1?15:0),23,23,white)
 if(k===4){for(let i=-2;i<=2;i++)oval(50+i*7,18+Math.abs(i)*2,6,15,'#18866b',i*.77)}
 if(k===6)for(let i=0;i<8;i++)oval(50+31*Math.sin(i*.785),49+31*Math.cos(i*.785),14,15,col)
 if(k===7){path('M35 26V14H65V26Z',brown);path('M33 18V7H67V18Z','#ffc64d')}
 if(k===8){for(let j of [-1,1]){oval(50+22*j,26,10,24,col,j*.32);oval(50+22*j,24,4,14,'#ffaeae',j*.32)}}
 if(k===1){path('M16 32H82Q80 84 51 84Q18 84 16 32',grad);oval(49,32,33,8,white);oval(49,33,28,5,brown)}
 else if(k===5){path('M12 33H29L37 21H63L70 33H88Q94 33 94 44V72Q94 81 81 81H19Q6 81 6 72V44Q6 33 12 33',grad);oval(50,56,27,26,'#393658');oval(50,56,23,22,'#aeeaf1');oval(79,43,6,4,white)}
 else oval(50,52,k===4?27:k===3?42:k===6?27:34,k===6?27:32,k===6?'#ffdc69':grad)
 let eye=k===5?'#39243b':k===6?'#573133':ink
 for(let x of [39,61]){oval(x,54,3.7,5.4,eye);oval(x-1,52,1.3,1.5,eye===white?'#432142':'#fff');oval(x+(x<50?-5:5),62,5,2.8,'#ff837a')}
 path('M45 61 Q50 68 55 61',eye,2.5)
 if(k===0){for(let x of [0,5,10])path('M'+(43+x)+' 22l2 8',brown,2)}
 if(k!==1&&k!==5)oval(36,35,6,3,'#ffffff95',-.58)
 path('M86 10L89 17L96 20L89 23L86 30L83 23L76 20L83 17Z','#ffc443')
 c.restore()
}
const palCache=new Map()
function sprite(p){
 let id=p.kind+'-'+p.skin
 if(!palCache.has(id)){let a=document.createElement('canvas');a.width=a.height=360;let c=a.getContext('2d');c.scale(3.6,3.6);palArt(c,p.kind,p.skin);palCache.set(id,a)}
 return palCache.get(id)
}
function paintGifts(){document.querySelectorAll('canvas[data-pal]').forEach(a=>{let g=state.parcels[+a.dataset.pal];if(g&&g.open)a.getContext('2d').drawImage(sprite(g),0,0,200,200)})}
function followPal(){
 let p=state.parcels[state.pal];if(!p?.open)return
 let side=sami.side===-1?1:-1,d=side*(1.04+.08*sin(time*2)),x=hero.x+d*ca,z=hero.z+d*sa
 let [u,v,b]=proj(x,1.53+hero.y+.09*sin(time*3),z)
 if(b<.7)return
 let size=clamp(.68*F/b,28,105)
 ctx.save();ctx.translate(u,v);ctx.rotate(.12*sin(time*2));ctx.drawImage(sprite(p),-size/2,-size/2,size,size);ctx.restore()
}
function giftFor(m,assisted=false,back=false){
 let n=state.parcels.length
 let g={...makePal(n),ch:m.ch,title:m.title,from:speakerOf(m),id:m.id,assisted,open:false}
 if(m.final)g.final=true
 state.parcels.push(g)
 if(!back){save();giftBadge()}
 return n
}
function initGifts(){
 if(!state.parcels){
 state.parcels=[]
 for(let m of steps.slice(0,state.idx+(state.delivery?1:0)))giftFor(m,false,true)
 for(let m of cases){let rec=season.log[m.id];if(rec?.solved)for(let i=0;i<Math.max(1,rec.times||1);i++)giftFor(m,!!rec.weak,true)}
 for(let q of state.journal){
 let n=['تغليف الصور','وردية نواف','تحويل الراتب'].indexOf(q.title)
 if(n>=0)giftFor({...q,id:'side'+n},false,true)
 }
 save()
 }
 giftBadge()
}
function giftBadge(){
 let n=state.parcels.filter(g=>!g.open).length
 $('giftCount').textContent=n||'';$('giftCount').hidden=!n
}
function praise(i){
 const g=state.parcels[i]
 let lead=kudos[(i*7+g.ch)%kudos.length]
 let tail=g.final?['فكّيتي ملف «TITLE» خطوة خطوة، هذي لك منّي!','ملف «TITLE» صار في جيبك. أراهن عليك في الفاينل!','قفّلتي «TITLE». سامي يقول وين زر التصفيق؟','مهمّة «TITLE» خلصت على يدك. من قدّنا فيك؟'][i%4]:wins[g.id]||'أنجزتي «TITLE»، والمشروع محظوظ فيك.'
 if(g.assisted)lead=['يا NAME، أعجبني إنك رجعتي وضبطتيها!','ما وقفتي عند الصعب يا NAME، كفو!','يا NAME، هذي عزيمة المديرة اللي نعرفها!'][i%3]
 return escapeText((lead+' '+tail).replaceAll('TITLE',g.title).replaceAll('NAME',()=>state.name))
}
function wrapped(){return '<span class="parcel" aria-hidden="true"><i></i><b></b></span>'}
function giftBar(i){
 let g=state.parcels[i]
 return '<div class="rewardStrip" dir="rtl">'+portrait(g.from,48)+'<div><small>'+actorInfo(g.from).name+' · هدية المهمة #'+(i+1)+'</small><strong>'+praise(i)+'</strong></div><button onclick="showPrize('+i+')">'+wrapped()+'<span id="unlock'+i+'">افتحي هديتك</span></button></div>'
}
const giftCanvas=i=>'<canvas width="200" height="200" data-pal="'+i+'"></canvas>'
function showPrize(i){
 let g=state.parcels[i],fresh=!g.open
 g.open=true;giftBadge();save()
 if(fresh){[523,659,784,1047,1319].forEach((f,j)=>tone(f,.29,.055,j*.095))}
 if($('unlock'+i))$('unlock'+i).textContent='شوفي هديتك'
 let box=$('goodies')
 let bits=Array.from({length:28},(_,n)=>'<em aria-hidden="true" style="--x:'+((n*43)%101)+'%;--r:'+n*32+'deg;--t:'+(n%8)*.095+'s;background:'+coats[n%8]+'"></em>').join('')
 box.innerHTML='<div class="party '+(fresh?'burst':'')+'"><button class="xbox" onclick="closePrize()" aria-label="إغلاق الهدية">×</button><small>'+(g.final?'FINAL RUN':'BALANCE CITY')+' • CH '+g.ch+' • #'+(i+1)+'</small><div class="shine">'+giftCanvas(i)+(fresh?bits:'')+'</div><h2>'+palName(g)+'</h2><div class="cheer">'+portrait(g.from,49)+'<div><b>'+actorInfo(g.from).name+' · '+escapeText(g.title)+'</b><br>'+praise(i)+'</div></div><div class="prizeActions"><button class="gold" onclick="equipPal('+i+')">'+(state.pal===i?'يرتاح في الألبوم':'خلّيه يمشي معي')+'</button><button class="soft" onclick="closePrize()">كمّلي</button></div></div>'
 paintPortraits();paintGifts();if(!box.open)box.showModal()
}
function closePrize(){$('goodies').close();$('goodies').innerHTML='';if($('album'))album()}
function equipPal(i){state.pal=state.pal===i?null:i;save();closePrize()}
function album(){
 const all=state.parcels,n=all.filter(p=>!p.open).length
 const unique=new Set(all.filter(g=>g.open).map(g=>g.kind+'-'+g.skin))
 show(head('هدايا '+escapeText(state.name),'COLLECTION • '+unique.size+' / 72')+'<main id="album"><div class="albumTop"><b>'+(n?'عندك '+n+' هدية تنتظر تفتحينها':'كل مهمة تخلصينها تجيب لك هدية')+'</b><p>٩ رفاق × ٨ ألوان. اختاري واحد يطير جنبك في المدينة. بعد ٧٢ هدية تتكرّر الأشكال.</p>'+(state.parcels[state.pal]?'<button class="soft" onclick="equipPal('+state.pal+')">رجّعي '+palName(all[state.pal])+' للألبوم</button>':'')+'</div><div class="palGrid">'+all.map((g,i)=>'<button onclick="showPrize('+i+')" class="'+(state.pal===i?'equipped':'')+'">'+(g.open?giftCanvas(i):wrapped())+'<b>'+(g.open?palName(g):'افتحيني')+'</b><small>'+(state.pal===i?'معك الحين · ':'')+'Ch '+g.ch+' · #'+(i+1)+'</small></button>').reverse().join('')+'</div></main>')
 paintGifts()
}
