// Numbers Lab v2: three guided labs per chapter. Each one explains the idea in a few lines, lets you move the numbers,
// shows the journal entry live, then sets a small goal. Reaching the goal opens the next lab; the last one ends with a recap.
(()=>{
const K=window.LK,{ic,fmt,ar,esc,sfx,P,savep}=K
P.labs=P.labs||{}
const D=(k,l,min,max,step,v,mul=1,u='')=>({k,l,min,max,step,v,mul,u})
const B=(l,v,m)=>[l,v,m]
const R=(a,dr,cr)=>[a,dr,cr]

const LABS=[
// 1 Foundations
[
 {t:'Accounting Equation',intro:'أي شركة تمشي على معادلة وحدة: اللي تملكه (Assets) ينقسم بين اللي عليك للناس (Liabilities) واللي لأصحاب الشركة (Equity). حرّكي الأصول والالتزامات وشوفي حقوق الملاك تتغير لحالها.',f:'Assets = Liabilities + Equity',
  d:[D('a','الأصول Assets',0,20000,500,9000,1,'$'),D('l','الالتزامات Liabilities',0,20000,500,4000,1,'$')],goal:'خلّي Equity يساوي 7,000',ok:v=>v.a-v.l===7000,
  out:v=>({bars:[B('Assets',v.a,20000),B('Liabilities',v.l,20000),B('Equity',Math.max(0,v.a-v.l),20000)],rows:[],why:v.a<v.l?'الالتزامات أكبر من الأصول: الشركة صافيها بالسالب.':'Equity = '+fmt(v.a)+' − '+fmt(v.l)+' = '+fmt(v.a-v.l)})},
 {t:'Owner Investment',intro:'لما المالكة تحط فلوس في الشركة مقابل أسهم، يزيد Cash (أصل) ويزيد Common Stock (حقوق ملاك). ما صار ربح ولا Revenue، بس تمويل.',f:'Dr Cash  ·  Cr Common Stock',
  d:[D('x','مبلغ الاستثمار (بالألف)',0,100,5,0,1000,'$')],goal:'استثمري 30,000',ok:v=>v.x===30000,
  out:v=>({bars:[B('Cash',v.x,100000),B('Common Stock',v.x,100000),B('Revenue',0,100000)],rows:v.x?[R('Cash',v.x,0),R('Common Stock',0,v.x)]:[],why:v.x?'الطرفين يزيدون بنفس المبلغ والمعادلة تبقى متوازنة.':'حرّكي المبلغ وشوفي القيد.'})},
 {t:'Net Income & Retained Earnings',intro:'الربح = Revenues − Expenses. وبعدين ننقله للأرباح المبقاة Retained Earnings، وننقص منه التوزيعات (Dividends) اللي طلعت للملاك.',f:'RE = Net income − Dividends',
  d:[D('r','الإيرادات Revenues',0,10000,250,8000,1,'$'),D('e','المصاريف Expenses',0,10000,250,4000,1,'$'),D('dv','التوزيعات Dividends',0,3000,100,0,1,'$')],goal:'خلّي Net income = 3,000 و RE = 2,500',ok:v=>v.r-v.e===3000&&v.r-v.e-v.dv===2500,
  out:v=>({bars:[B('Revenues',v.r,10000),B('Expenses',v.e,10000),B('Net income',Math.max(0,v.r-v.e),10000),B('Retained earnings',Math.max(0,v.r-v.e-v.dv),10000)],rows:[],why:'Net income = '+fmt(v.r)+' − '+fmt(v.e)+' = '+fmt(v.r-v.e)+'. بعد التوزيعات: '+fmt(v.r-v.e-v.dv)})}
],
// 2 Transactions
[
 {t:'T-Account: Cash',intro:'حساب الـCash على شكل حرف T: اليسار Debit والمدخل يزيده، واليمين Credit والمخرج ينقصه. الرصيد هو الفرق بينهم.',f:'Balance = Debits − Credits',
  d:[D('dr','Debits (فلوس دخلت)',0,2000,100,0,1,'$'),D('cr','Credits (فلوس طلعت)',0,2000,100,0,1,'$')],goal:'خلّي Debits = 900 و Credits = 300',ok:v=>v.dr===900&&v.cr===300,
  out:v=>({bars:[B('Debits',v.dr,2000),B('Credits',v.cr,2000),B('Balance (Dr)',Math.max(0,v.dr-v.cr),2000)],rows:[],why:'الرصيد = '+fmt(v.dr)+' − '+fmt(v.cr)+' = '+fmt(v.dr-v.cr)+(v.dr>=v.cr?' Dr':' Cr')})},
 {t:'Buy Supplies on Account',intro:'نشتري مستلزمات والمورّد يصبّر علينا: يزيد الأصل Supplies بالـDebit، ويزيد علينا التزام Accounts Payable بالـCredit. ما دفعنا Cash ولا استهلكنا شي.',f:'Dr Supplies  ·  Cr Accounts Payable',
  d:[D('x','قيمة الطلب (بالمئة)',0,50,1,0,100,'$')],goal:'اشتري مستلزمات بـ 2,500',ok:v=>v.x===2500,
  out:v=>({bars:[B('Supplies',v.x,5000),B('Accounts Payable',v.x,5000),B('Cash',0,5000)],rows:v.x?[R('Supplies',v.x,0),R('Accounts Payable',0,v.x)]:[],why:'Cash ثابت: الشراء بالآجل.'})},
 {t:'Compound Entry',intro:'أحيانًا عملية وحدة تتوزع على أكثر من حساب. فاتورة وحدة فيها استشارة وإيجار معدات: حقك كامل في A/R مدين، وبالمقابل سطرين Credit.',f:'Dr A/R = Σ Cr revenues',
  d:[D('c','Consulting Revenue',0,3000,100,1000,1,'$'),D('rn','Rent Revenue',0,1000,50,0,1,'$')],goal:'خلّي الاستشارة 1,600 والإيجار 300',ok:v=>v.c===1600&&v.rn===300,
  out:v=>({bars:[B('A/R',v.c+v.rn,4000),B('Consulting',v.c,4000),B('Rent',v.rn,4000)],rows:[R('Accounts Receivable',v.c+v.rn,0)].concat(v.c?[R('Consulting Revenue',0,v.c)]:[],v.rn?[R('Rent Revenue',0,v.rn)]:[]),why:'مجموع Dr = '+fmt(v.c+v.rn)+' ومجموع Cr = '+fmt(v.c+v.rn)})}
],
// 3 Adjustments
[
 {t:'Prepaid Insurance',intro:'دفعتي 1,200 تأمين لسنة كاملة، فهو أصل (Prepaid). كل شهر يمر ننقل 100 من الأصل للمصروف. هذي تسوية بدون ما يتحرك Cash.',f:'Expense = 1,200 ÷ 12 × months',
  d:[D('m','الشهور اللي انتهت',0,12,1,0)],goal:'سجّلي 6 شهور',ok:v=>v.m===6,
  out:v=>({bars:[B('Insurance Expense',v.m*100,1200),B('Prepaid Insurance',1200-v.m*100,1200)],rows:v.m?[R('Insurance Expense',v.m*100,0),R('Prepaid Insurance',0,v.m*100)]:[],why:'كل شهر = 100'})},
 {t:'Unearned → Earned Revenue',intro:'قبضتي 3,000 مقدّم قبل الخدمة، فهو التزام (Unearned Revenue). كل يوم نشتغل فيه نكسب 50، وننقلها من الالتزام للإيراد.',f:'Earned = days × 50',
  d:[D('dy','أيام الخدمة اللي صارت',0,30,1,0)],goal:'اكسبي إيراد 250 (5 أيام)',ok:v=>v.dy===5,
  out:v=>({bars:[B('Service Revenue',v.dy*50,3000),B('Unearned Revenue',3000-v.dy*50,3000)],rows:v.dy?[R('Unearned Revenue',v.dy*50,0),R('Service Revenue',0,v.dy*50)]:[],why:'Cash ما تحرك: الفلوس دخلت من قبل.'})},
 {t:'Accrued Salaries',intro:'الفريق اشتغل أيام ولسه ما دفعنا. المصروف يخص هالفترة (Accrual) فنسجله الحين، ويصير علينا التزام Salaries Payable.',f:'Dr Salaries Expense  ·  Cr Salaries Payable',
  d:[D('dy','أيام العمل اللي ما انصرفت',0,10,1,0)],goal:'سجّلي 3 أيام × 70',ok:v=>v.dy===3,
  out:v=>({bars:[B('Salaries Expense',v.dy*70,700),B('Salaries Payable',v.dy*70,700),B('Cash',0,700)],rows:v.dy?[R('Salaries Expense',v.dy*70,0),R('Salaries Payable',0,v.dy*70)]:[],why:'اليوم = 70'})}
],
// 4 Merchandising
[
 {t:'Gross Profit',intro:'المتجر يبيع العلبة بـ100 وتكلفته 60. مع كل بيع نسجل قيدين (في Perpetual): واحد للمبيعات وواحد لتكلفة المباع.',f:'Sales − COGS = Gross Profit',
  d:[D('x','علب مباعة',0,10,1,0)],goal:'بيعي 7 علب',ok:v=>v.x===7,
  out:v=>({bars:[B('Sales',v.x*100,1000),B('COGS',v.x*60,1000),B('Gross Profit',v.x*40,1000)],rows:v.x?[R('Cash',v.x*100,0),R('Sales Revenue',0,v.x*100),R('Cost of Goods Sold',v.x*60,0),R('Merchandise Inventory',0,v.x*60)]:[],why:'ربح العلبة = 40'})},
 {t:'Purchase Discount 2/10, n/30',intro:'فاتورة 1,000 بشروط 2/10, n/30 تعني: لو دفعتي خلال 10 أيام تاخذين خصم 2%، وبعدها تدفعين كامل المبلغ بحد أقصى 30 يوم.',f:'Pay = 1,000 × 98% (if ≤ 10 days)',
  d:[D('dy','اليوم اللي دفعتي فيه',0,30,1,15)],goal:'ادفعي بوقت يعطيك الخصم (980)',ok:v=>v.dy<=10,
  out:v=>({bars:[B('Cash paid',v.dy<=10?980:1000,1000),B('Discount',v.dy<=10?20:0,1000)],rows:[R('Accounts Payable',1000,0),R('Cash',0,v.dy<=10?980:1000)].concat(v.dy<=10?[R('Merchandise Inventory',0,20)]:[]),why:v.dy<=10?'داخل المهلة: وفّرتي 20.':'فاتت المهلة: دفعتي كامل.'})},
 {t:'Net Sales',intro:'المبيعات الكلية ما هي الصافي. ننقص منها المرتجعات (Returns) والخصومات (Discounts) عشان نطلع Net Sales.',f:'Net sales = Sales − Returns − Discounts',
  d:[D('s','Sales',0,20000,500,10000,1,'$'),D('r','Returns',0,3000,100,0,1,'$'),D('dc','Discounts',0,1000,50,0,1,'$')],goal:'خلّي Net Sales = 9,300',ok:v=>v.s-v.r-v.dc===9300,
  out:v=>({bars:[B('Sales',v.s,20000),B('Returns',v.r,20000),B('Discounts',v.dc,20000),B('Net sales',v.s-v.r-v.dc,20000)],rows:[],why:fmt(v.s)+' − '+fmt(v.r)+' − '+fmt(v.dc)+' = '+fmt(v.s-v.r-v.dc)})}
],
// 5 Inventory
[
 {t:'FIFO',intro:'عندك 5 علب بـ10 و5 علب بـ14. FIFO يعني أول داخل أول خارج: لما نبيع، نطلع التكلفة من أقدم دفعة أول.',f:'COGS = oldest costs first',
  d:[D('x','علب نبيعها',0,10,1,0)],goal:'بيعي 8 علب',ok:v=>v.x===8,
  out:v=>{const c=10*Math.min(5,v.x)+14*Math.max(0,v.x-5);return {bars:[B('COGS',c,120),B('Ending Inventory',120-c,120)],rows:v.x?[R('Cost of Goods Sold',c,0),R('Merchandise Inventory',0,c)]:[],why:'بعد الخامسة تتغير التكلفة من 10 إلى 14.'}}},
 {t:'LIFO',intro:'LIFO عكس FIFO: آخر داخل أول خارج. التكلفة تطلع من أحدث دفعة (14) أول، وبعدين الأقدم.',f:'COGS = newest costs first',
  d:[D('x','علب نبيعها',0,10,1,0)],goal:'بيعي 8 علب ولاحظي الفرق عن FIFO (100)',ok:v=>v.x===8,
  out:v=>{const c=14*Math.min(5,v.x)+10*Math.max(0,v.x-5);return {bars:[B('COGS',c,120),B('Ending Inventory',120-c,120)],rows:v.x?[R('Cost of Goods Sold',c,0),R('Merchandise Inventory',0,c)]:[],why:'نفس البيع بس COGS أكبر لأن الأسعار طالعة.'}}},
 {t:'Inventory Turnover',intro:'كم مرة بدّلتي مخزونك في السنة؟ نقسم تكلفة المباع على متوسط المخزون. كل ما زاد الرقم، البضاعة تتصرف أسرع.',f:'Turnover = COGS ÷ Average inventory',
  d:[D('c','COGS',0,40000,1000,20000,1,'$'),D('a','Average Inventory',1000,20000,500,5000,1,'$')],goal:'خلّي الدوران = 4 مرات',ok:v=>Math.abs(v.c/v.a-4)<.01,
  out:v=>({bars:[B('COGS',v.c,40000),B('Avg inventory',v.a,40000),B('Turnover (×)',+(v.c/v.a).toFixed(2),12)],rows:[],why:'الدوران = '+(v.c/v.a).toFixed(2)+'، يعني كل '+Math.round(365/(v.c/v.a))+' يوم تقريبًا.'})}
],
// 6 Cash control
[
 {t:'Petty Cash',intro:'صندوق العهدة 200. كل ما صرفتي، تحتفظين بالإيصال. الإيصالات + الكاش الباقي لازم يساوي 200 دايمًا.',f:'Cash + Receipts = Fund',
  d:[D('x','المصروف (إيصالات)',0,200,2,0,1,'$')],goal:'اصرفي 76 ثم لاحظي مبلغ التعويض',ok:v=>v.x===76,
  out:v=>({bars:[B('Receipts',v.x,200),B('Cash left',200-v.x,200)],rows:v.x?[R('Supplies Expense',v.x,0),R('Cash',0,v.x)]:[],why:'عند التعويض ندفع '+fmt(v.x)+' ونرجّع الصندوق 200.'})},
 {t:'Cash Short and Over',intro:'الكاشير يفترض عنده 625 حسب السجل، بس العدّ الفعلي مختلف. الفرق ما نخفيه: نسجله في Cash Short and Over.',f:'Shortage = Register − Counted',
  d:[D('c','الكاش اللي انعدّ',600,640,1,625,1,'$')],goal:'خلّي العدّ 621 (عجز 4)',ok:v=>v.c===621,
  out:v=>({bars:[B('Register',625,640),B('Counted',v.c,640),B('Short/Over',Math.abs(625-v.c),20)],rows:[R('Cash',v.c,0)].concat(625>v.c?[R('Cash Short and Over',625-v.c,0)]:[],[R('Sales Revenue',0,625)]).concat(v.c>625?[R('Cash Short and Over',0,v.c-625)]:[]),why:v.c===625?'متطابق.':625>v.c?'عجز Shortage: مصروف مدين.':'زيادة Over: دائن.'})},
 {t:'Bank Reconciliation',intro:'رصيد البنك غير رصيد دفاترك. جهة البنك: نزيد الإيداعات في الطريق وننقص الشيكات المعلّقة. جهة الدفاتر: ننقص الرسوم. بعد التعديل لازم يتطابقون.',f:'Adjusted bank = Adjusted book',
  d:[D('dit','Deposits in transit',0,1000,100,0,1,'$'),D('oc','Outstanding checks',0,1500,100,0,1,'$'),D('fee','Bank service charge',0,100,10,0,1,'$')],goal:'خلّي الرصيدين المعدّلين متساويين (كل البنود أكبر من صفر)',ok:v=>v.dit>0&&v.oc>0&&v.fee>0&&5200+v.dit-v.oc===4850-v.fee,
  out:v=>({bars:[B('Adjusted bank',5200+v.dit-v.oc,6000),B('Adjusted book',4850-v.fee,6000)],rows:[],why:'بنك: 5,200 + '+fmt(v.dit)+' − '+fmt(v.oc)+' = '+fmt(5200+v.dit-v.oc)+'  |  دفاتر: 4,850 − '+fmt(v.fee)+' = '+fmt(4850-v.fee)})}
],
// 7 Receivables
[
 {t:'Allowance for Doubtful Accounts',intro:'نقدّر قد إيش من الذمم ما بينتحصل. إجمالي A/R ما يتغير، لكن نزيد المخصص فيقل الصافي، ونسجل المصروف في نفس الفترة.',f:'Bad debts = A/R × rate',
  d:[D('r','نسبة التعثّر %',0,20,1,0)],goal:'قدّري 10% (200)',ok:v=>v.r===10,
  out:v=>{const b=20*v.r;return {bars:[B('Bad Debts Expense',b,400),B('Allowance',b,400),B('Net A/R',2000-b,2000)],rows:b?[R('Bad Debts Expense',b,0),R('Allowance for Doubtful Accounts',0,b)]:[],why:'A/R الإجمالي ثابت 2,000.'}}},
 {t:'Factoring Receivables',intro:'نبيع ذممنا لجهة تمويل عشان ناخذ الكاش بدري، والجهة تاخذ رسوم. الكاش اللي يوصلك = المبلغ − الرسوم.',f:'Cash = A/R × (1 − fee%)',
  d:[D('f','نسبة الرسوم %',0,10,1,0)],goal:'خلّي الرسوم 4% (19,200)',ok:v=>v.f===4,
  out:v=>({bars:[B('Cash received',20000*(1-v.f/100),20000),B('Fee',20000*v.f/100,20000)],rows:v.f?[R('Cash',20000*(1-v.f/100),0),R('Factoring Fee Expense',20000*v.f/100,0),R('Accounts Receivable',0,20000)]:[],why:'الرسوم = '+fmt(20000*v.f/100)})},
 {t:'Credit Card Sale',intro:'البيع بالبطاقة يتحصل بسرعة بس الجهة تاخذ رسوم. نسجل الرسوم كمصروف ونثبت المبيعات كاملة.',f:'Cash = Sales − fee',
  d:[D('f','رسوم البطاقة %',0,5,.5,0)],goal:'خلّي الرسوم 2% (Cash 490)',ok:v=>v.f===2,
  out:v=>({bars:[B('Cash',500*(1-v.f/100),500),B('Card fee',500*v.f/100,500)],rows:v.f?[R('Cash',500*(1-v.f/100),0),R('Credit Card Expense',500*v.f/100,0),R('Sales Revenue',0,500)]:[],why:'المبيعات 500 كاملة.'})}
],
// 8 Plant assets
[
 {t:'Straight-line Depreciation',intro:'آلة تكلفتها 10,000 وخردتها 1,000 وعمرها 5 سنوات. الإهلاك نفسه كل سنة: (التكلفة − الخردة) ÷ العمر. القيمة الدفترية تنزل بالتدريج.',f:'(Cost − Salvage) ÷ Life',
  d:[D('y','سنوات الاستخدام',0,5,1,0)],goal:'وصّلي لسنة 3 (مجمع 5,400)',ok:v=>v.y===3,
  out:v=>({bars:[B('Accumulated Dep.',1800*v.y,10000),B('Book value',10000-1800*v.y,10000)],rows:v.y?[R('Depreciation Expense',1800*v.y,0),R('Accumulated Depreciation',0,1800*v.y)]:[],why:'1,800 كل سنة. توقّفي عند الخردة.'})},
 {t:'Units of Activity',intro:'بدل السنين، نوزّع التكلفة على الإنتاج الفعلي. إهلاك الوحدة = القابل للإهلاك ÷ إجمالي الوحدات المتوقعة.',f:'9,000 ÷ 90,000 units × units made',
  d:[D('u','الوحدات المنتجة (بالألف)',0,90,5,0,1000)],goal:'أنتجي 20,000 وحدة (إهلاك 2,000)',ok:v=>v.u===20000,
  out:v=>({bars:[B('Depreciation',v.u/10,9000),B('Remaining',9000-v.u/10,9000)],rows:v.u?[R('Depreciation Expense',v.u/10,0),R('Accumulated Depreciation',0,v.u/10)]:[],why:'0.10 للوحدة.'})},
 {t:'Disposal: Gain or Loss',intro:'لما نبيع الأصل نقارن سعر البيع بالقيمة الدفترية (Book value = التكلفة − المجمع). لو أعلى فهذا ربح، لو أقل فهذي خسارة.',f:'Gain/Loss = Price − Book value',
  d:[D('p','سعر البيع',0,4000,100,0,1,'$')],goal:'بيعيها بـ 2,500 (ربح 700)',ok:v=>v.p===2500,
  out:v=>{const g=v.p-1800;return {bars:[B('Book value',1800,4000),B('Sale price',v.p,4000),B(g>=0?'Gain':'Loss',Math.abs(g),4000)],rows:v.p?[R('Cash',v.p,0),R('Accumulated Depreciation',8200,0)].concat(g<0?[R('Loss on Disposal',-g,0)]:[],[R('Machine (cost)',0,10000)]).concat(g>0?[R('Gain on Disposal',0,g)]:[]):[],why:'Book value = 10,000 − 8,200 = 1,800'}}}
],
// 9 Liabilities
[
 {t:'Accrued Interest',intro:'اقترضنا 2,000 بفائدة 12% لمدة 60 يوم. لو الإقفال بعد كم يوم، الفائدة اللي مرّت علينا لازم نسجلها حتى لو ما دفعنا.',f:'2,000 × 12% × days ÷ 360',
  d:[D('dy','الأيام حتى الإقفال',0,60,1,0)],goal:'اقفلي بعد 15 يوم (فائدة 10)',ok:v=>v.dy===15,
  out:v=>{const i=+(2000*.12*v.dy/360).toFixed(2);return {bars:[B('Interest Expense',i,40),B('Interest Payable',i,40)],rows:v.dy?[R('Interest Expense',i,0),R('Interest Payable',0,i)]:[],why:'المتبقي للسنة الجاية.'}}},
 {t:'Sales Tax Payable',intro:'ضريبة المبيعات ما هي إيراد لنا، نحصلها عن الحكومة. نسجلها التزام Sales Tax Payable، والمبيعات الصافية لحالها.',f:'Tax = Net sales × 5%',
  d:[D('s','المبيعات الصافية',0,5000,100,1000,1,'$')],goal:'خلّي المبيعات 2,000 (ضريبة 100)',ok:v=>v.s===2000,
  out:v=>({bars:[B('Sales',v.s,5000),B('Sales Tax Payable',v.s*.05,5000),B('Cash',v.s*1.05,5500)],rows:[R('Cash',v.s*1.05,0),R('Sales Revenue',0,v.s),R('Sales Tax Payable',0,v.s*.05)],why:'الضريبة التزام مو إيراد.'})},
 {t:'Note Payable Interest',intro:'ورقة دفع 500 فيها نسبة فائدة ومدة بالأيام. الفائدة تتحسب على سنة 360 يوم عادةً.',f:'Interest = P × rate × days ÷ 360',
  d:[D('r','معدل الفائدة %',0,20,1,0),D('dy','الأيام',0,120,5,0)],goal:'خلّي المعدل 12% والمدة 60 يوم (فائدة 10)',ok:v=>v.r===12&&v.dy===60,
  out:v=>{const i=+(500*v.r/100*v.dy/360).toFixed(2);return {bars:[B('Principal',500,600),B('Interest',i,30)],rows:i?[R('Interest Expense',i,0),R('Cash',0,i)]:[],why:'500 × '+v.r+'% × '+v.dy+'/360 = '+fmt(i)}}}
]
]

let S=null
const val=()=>Object.fromEntries(S.lab.d.map(x=>[x.k,S.v[x.k]*x.mul]))
function open(ch,i){
 const done=P.labs[ch]||0
 S={ch,i:i===undefined?Math.min(done,LABS[ch-1].length):i,v:{},met:{}}
 K.view={name:'lab',ch}
 start()
}
function start(){
 const labs=LABS[S.ch-1]
 if(S.i>=labs.length)return recap()
 S.lab=labs[S.i];S.v={};S.lab.d.forEach(x=>S.v[x.k]=x.v);S.hit=false
 render()
}
function dots(){return '<div class="dots" aria-hidden="true">'+LABS[S.ch-1].map((_,k)=>'<i class="'+(k<S.i||(P.labs[S.ch]||0)>k?'ok':k===S.i?'on':'')+'"></i>').join('')+'<i class="q'+(S.i>=LABS[S.ch-1].length?' on':'')+'"></i></div>'}
function render(){
 const L=S.lab,n=LABS[S.ch-1].length
 const ctl=L.d.map(x=>'<div class="dl"><label for="d_'+x.k+'">'+x.l+' <output id="o_'+x.k+'" dir="ltr"></output></label><div class="dial" dir="ltr"><button onclick="LABS.step(\''+x.k+'\',-1)" aria-label="أقل">−</button><input id="d_'+x.k+'" type="range" min="'+x.min+'" max="'+x.max+'" step="'+x.step+'" value="'+S.v[x.k]+'" oninput="LABS.set(\''+x.k+'\',this.value)"><button onclick="LABS.step(\''+x.k+'\',1)" aria-label="أكثر">+</button></div></div>').join('')
 const body=dots()+'<article class="lcard lbx"><small>Lab '+ar(S.i+1)+' من '+ar(n)+'</small><h3 dir="ltr">'+esc(L.t)+'</h3><p class="intro">'+L.intro+'</p><div class="formula" dir="ltr">'+esc(L.f)+'</div>'+
  '<div class="try">'+ic('flask',16)+' يلا جرّبي: حرّكي الأرقام وشوفي وش يصير</div>'+ctl+'<div id="lo"></div><div id="goal" class="goal"></div></article>'+
  '<button class="go" id="nx" disabled onclick="LABS.next()"></button>'
 K.shell('Numbers Lab',K.ISLANDS[S.ch-1][0]+' · '+ar(S.i+1)+' / '+ar(n),body,'labv')
 upd(true)
}
function upd(first){
 const L=S.lab,v=val()
 L.d.forEach(x=>{const o=document.getElementById('o_'+x.k);if(o)o.textContent=x.u+fmt(S.v[x.k]*x.mul)})
 const r=L.out(v)
 const mx=b=>Math.max(b[2],1)
 document.getElementById('lo').innerHTML='<div class="lbars">'+r.bars.map(b=>'<div class="lb2" dir="ltr"><b>'+esc(b[0])+'</b><span>'+fmt(+(+b[1]).toFixed(2))+'</span><i style="width:'+Math.min(100,Math.max(0,b[1]/mx(b)*100))+'%"></i></div>').join('')+'</div>'+
  (r.rows.length?'<table class="ltab" dir="ltr"><tr><th>Account</th><th>Debit</th><th>Credit</th></tr>'+r.rows.map(x=>'<tr><td class="'+(x[2]&&!x[1]?'cr':'')+'">'+esc(x[0])+'</td><td>'+(x[1]?fmt(+(+x[1]).toFixed(2)):'')+'</td><td>'+(x[2]?fmt(+(+x[2]).toFixed(2)):'')+'</td></tr>').join('')+'</table>':'')+
  '<p class="why">'+(r.why||'')+'</p>'
 const met=L.ok(v),g=document.getElementById('goal'),nx=document.getElementById('nx'),last=S.i===LABS[S.ch-1].length-1
 g.className='goal'+(met?' met':'');g.innerHTML=(met?ic('check',18):ic('flask',18))+'<span>الهدف: '+L.goal+'</span>'
 nx.disabled=!met&&!S.hit;nx.innerHTML=(S.hit||met?(last?'ملخص المختبر':'المختبر الجاي'):'حقّقي الهدف عشان تكملين')+(S.hit||met?ic('next',18):'')
 if(met&&!S.hit&&!first){S.hit=true;sfx('good');K.confetti(60,.8);K.banner('طلع معك','الهدف تحقق');K.award(5);P.labs[S.ch]=Math.max(P.labs[S.ch]||0,S.i+1);savep()}
 if(met&&first)S.hit=S.hit||false
}
function set(k,x){S.v[k]=+x;const L=S.lab;if(!S.tk||Date.now()-S.tk>70){S.tk=Date.now();sfx('tap')}upd()}
function step(k,d){const x=S.lab.d.find(q=>q.k===k),nv=Math.min(x.max,Math.max(x.min,S.v[k]+d*x.step));S.v[k]=nv;const el=document.getElementById('d_'+k);el.value=nv;sfx('tap');upd()}
function next(){sfx('flip');S.i++;start();reader.scrollTop=0}
function recap(){
 const labs=LABS[S.ch-1]
 P.labs[S.ch]=labs.length;savep()
 const body=dots()+'<article class="lcard fin"><div class="big">'+[1,2,3].map(k=>'<span class="on" style="animation-delay:'+k*.18+'s">'+ic('star',46)+'</span>').join('')+'</div><h3>Lab Recap</h3><p>كل اللي جرّبتيه في فصل '+S.ch+' في مكان واحد:</p></article>'+
  '<div class="recap">'+labs.map((l,k)=>'<div class="rc"><b dir="ltr">'+esc(l.t)+'</b><div class="formula" dir="ltr">'+esc(l.f)+'</div><button class="ghost" onclick="LABS.open('+S.ch+','+k+')">جرّبيه من جديد</button></div>').join('')+'</div>'+
  '<div class="endbtns"><button class="go" onclick="LN.cmap('+S.ch+')">'+ic('graph',18)+' خريطة المفاهيم</button><button class="ghost" onclick="LN.island('+S.ch+')">رجوع للجزيرة</button></div>'
 K.shell('Lab Recap',K.ISLANDS[S.ch-1][0],body,'labv')
 setTimeout(()=>{sfx('win');K.confetti(120,1.1)},150)
}
window.LABS={open,set,step,next,all:LABS}
})()
