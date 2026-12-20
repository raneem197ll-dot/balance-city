// Each delivery connects the last task of the preceding chapter to the first
// task of the next one. The reader can replay it without changing the campaign.
const passages=[
 [18,'صورة باب الحارة','من لقطة إلى مشروع','يا NAME، صورة الباب وقّفتني. أبيها على علب هدايا ليلة السوق. نبدأ باستديو صغير؟','قبل ما نشتري أي شيء، نعرف مين موّل المشروع وإيش صار ملكه.','Assets = Liabilities + Equity','Investment'],
 [18,'ملفّ العرض','مها رجعت للبنك','عرضك أقنعني. بزيد استثماري في BRAND بثلاثة آلاف. أبي أشوفها في الدفتر اليوم.','نحوّل قرار التمويل إلى قيد. Cash يزيد وCommon Stock يزيد. هذي مساهمة من المالكة، مو Sales.','Dr Cash 3,000  •  Cr Common Stock 3,000','Journal entry'],
 [-2,'ميزان المراجعة','الميزان متساوي… بس لحظة','الحسابات متوازنة يا NAME. ونواف من الفرح رفع العدسة فوق راسه. بسرعة، وين وثيقة التأمين؟','ندفع تغطية ٣ شهور الحين. نبدأ بـ Prepaid Insurance وننقل الجزء المستهلك إلى Expense كل شهر.','Prepaid Insurance → Insurance Expense','Adjustments'],
 [17,'ألبوم جود','صوركم بتصير بضاعة','جود ورّتني تصويركم بعد ما قفلتوا أول فترة. عندي ركن بالسوق. وش رأيك نبيع الصور على علب؟','في الاستديو بعنا خدمة. في المتجر عندنا Inventory. لما نبيع بنظام Perpetual نسجّل البيع وتكلفة العلب مع بعض.','Net Sales − COGS = Gross Profit','Merchandising'],
 [16,'عرض الشحنة','شاحنتين عند الباب','حسبتي صافي تكلفة العرض. الحين وصلت شحنتين بعقدين مختلفين، ونواف عدّهم كلهم حتى كرسي السواق.','قبل تحسبين تكلفة كل وحدة، حددي ملكية الشحنة. في FOB Shipping Point تنتقل عند الشحن. في FOB Destination عند الوصول.','Ownership → Inventory → COGS','Inventory'],
 [19,'محضر الجرد','الكرتون لقيناه… والفرق؟','ضبطنا الكراتين يا NAME. يوم عدّيت الكاش لقيت فرق. وسامي يبي يستلم ويسجّل ويراجع لحاله!','نفصل بين حفظ Cash وتسجيله ومراجعته. بعدها نقارن رصيد الدفاتر بكشف البنك ونفسّر كل فرق.','Custody ≠ Recording ≠ Review','Internal Control'],
 [17,'كشف البنك','فيصل يطلب مهلة','مها قالت ضبطتوا المطابقة. أبي دفعة أكبر من PRODUCT، بس أحوّل لكم بعد التسليم. تمشّيها لي؟','بعد التسليم يثبت حقنا عند فيصل في Accounts Receivable. يوم يحوّل نقفل حقنا، ما نكرر Sales Revenue.','Credit sale → Receivable → Collection','Receivables'],
 [15,'طلبية فيصل','نواف يطلب خط إنتاج','طلبات فيصل كبرت. يا NAME، لو بغلّفها بيدي، بنسلّمهم الموسم الجاي… حق السنة اللي بعدها.','الآلة بتخدمنا أكثر من فترة. نجمع تكاليف تجهيزها للاستخدام، وبعدها نوزّع التكلفة القابلة للإهلاك على عمرها.','Cost − Salvage Value = Depreciable Cost','Plant Assets'],
 [18,'بطاقة الآلة','قبل افتتاح الجناح','مرّت سنة على خط التغليف. وثّقنا Depreciation، ومحمّد عنده فواتير قرب موعدها. نفتح السوق وإحنا عارفين وش علينا.','نفصل المستحق قريبًا عن الباقي، ونحسب Interest للفترة اللي مرّت فقط. تذكّري إننا هنا الطرف اللي يدفع.','Principal × Annual Rate × Time = Interest','Liabilities']
]
function chapterParcel(ch,live=false){
 const [speaker,token,title,msg,lesson,rule,label]=passages[ch-1],next=steps.find(m=>m.ch===ch)
 const esc=v=>escapeText(storyText(v)),dest=sites[next.place]
 const rail=passages.map((_,i)=>'<i class="'+(i+1<ch?'past':ch===i+1?'here':'')+'">'+(i+1)+'</i>').join('')
 return '<div class="parcelScene" dir="rtl"><div class="routeDots" dir="ltr">'+rail+'</div><div class="passBadge">'+(live&&ch>1?'ختمتي Chapter '+(ch-1)+'  ✓　':'')+'Chapter '+ch+' · '+label+'</div><div class="paperCut"><small>'+token+'</small><h2>'+title+'</h2><div class="passMsg">'+portrait(speaker,58)+'<div><strong>'+actorInfo(speaker).name+'</strong><p>'+esc(msg)+'</p></div></div></div><details '+(live?'':'open')+'><summary>وش الرابط المحاسبي؟</summary><p>'+esc(lesson)+'</p><bdi dir="ltr">'+rule+'</bdi></details>'+(live?'<button class="goPass" onclick="goChapter('+ch+')">نروح '+dest.ar+' · '+escapeText(next.title)+' ←</button>':'')+'</div>'
}
function goChapter(ch){
 if(current().ch!==ch||done()||manual||exam||replay)return
 modal.close();oldAction='';lastPos=false;keys={};joy=[0,0]
 if(dist(hero,target())>2.35){walk=true;aim=null;speak()}
 else act()
}
function welcomeChapter(ch){
 if(state.quick||done()||manual||exam||replay||state.delivery||modal.open||reader.open||current().ch!==ch)return
 show(head(episodes[ch-1],'BALANCE CITY  /  CH '+ch)+chapterParcel(ch,true))
 party();tone(587,.23);tone(784,.25,.055,.15)
}
function episodeReview(ch){
 LK.view={name:'episode',ch}
 LK.shell(episodes[ch-1],'قصة المشروع · Chapter '+ch,chapterParcel(ch)+'<div class="passTurn">'+(ch>1?'<button onclick="episodeReview('+(ch-1)+')">السابق</button>':'')+'<button onclick="LN.island('+ch+')">محطات الفصل</button>'+(ch<9?'<button onclick="episodeReview('+(ch+1)+')">الفصل التالي</button>':'<button onclick="openBook()">الجزر التسع</button>')+'</div>','episodeView',false)
 paintPortraits()
}
