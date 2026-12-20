// Numbers Lab v2: three guided labs per chapter. Each one explains the idea in a few lines, lets you move the numbers,
// shows the journal entry live, then sets a small goal. Reaching the goal opens the next lab; the last one ends with a recap.
(()=>{
const K=window.LK,{ic,fmt,ar,esc,sfx,P,savep}=K
P.labs=P.labs||{};P.labWins=P.labWins||{}
const D=(k,l,min,max,step,v,mul=1,u='')=>({k,l,min,max,step,v,mul,u})
const B=(l,v,m)=>[l,v,m]
const R=(a,dr,cr)=>[a,dr,cr]

const LABS=[
// 1 Foundations
[
 {t:'Accounting Equation',intro:'أي شركة تمشي على معادلة وحدة: اللي تملكه (Assets) ينقسم بين اللي عليك للناس (Liabilities) واللي لأصحاب الشركة (Equity). حرّكي Assets و Liabilities وشوفي Equity تتغير لحالها.',f:'Assets = Liabilities + Equity',
  d:[D('a','Assets',0,20000,500,9000,1,'$'),D('l','Liabilities',0,20000,500,4000,1,'$')],goal:'خلّي Equity يساوي 7,000',ok:v=>v.a-v.l===7000,
  out:v=>({bars:[B('Assets',v.a,20000),B('Liabilities',v.l,20000),B('Equity',v.a-v.l,20000)],rows:[],why:v.a<v.l?'Liabilities أكبر من Assets: الشركة صافيها بالسالب.':'Equity = '+fmt(v.a)+' − '+fmt(v.l)+' = '+fmt(v.a-v.l)})},
 {t:'Owner Investment',intro:'لما المالكة تحط فلوس في الشركة مقابل أسهم، يزيد Cash (Asset) ويزيد Common Stock (حقوق ملاك). ما صار ربح ولا Revenue، بس تمويل.',f:'Dr Cash  ·  Cr Common Stock',
  d:[D('x','مبلغ الاستثمار (بالألف)',0,100,5,0,1000,'$')],goal:'استثمري 30,000',ok:v=>v.x===30000,
  out:v=>({bars:[B('Cash',v.x,100000),B('Common Stock',v.x,100000),B('Revenue',0,100000)],rows:v.x?[R('Cash',v.x,0),R('Common Stock',0,v.x)]:[],why:v.x?'الطرفين يزيدون بنفس المبلغ والمعادلة تبقى متوازنة.':'حرّكي المبلغ وشوفي القيد.'})},
 {t:'Net Income & Retained Earnings',intro:'الربح = Revenues − Expenses. وبعدين ننقله لـRetained Earnings، وننقص منه Dividends (Dividends) اللي طلعت للملاك.',f:'RE = Net income − Dividends',
  d:[D('r','Revenues',0,10000,250,8000,1,'$'),D('e','Expenses',0,10000,250,4000,1,'$'),D('dv','Dividends',0,3000,100,0,1,'$')],goal:'خلّي Net income = 3,000 و RE = 2,500',ok:v=>v.r-v.e===3000&&v.r-v.e-v.dv===2500,
  out:v=>({bars:[B('Revenues',v.r,10000),B('Expenses',v.e,10000),B('Net income',v.r-v.e,10000),B('Retained earnings',v.r-v.e-v.dv,10000)],rows:[],why:'Net income = '+fmt(v.r)+' − '+fmt(v.e)+' = '+fmt(v.r-v.e)+'. بعد Dividends: '+fmt(v.r-v.e-v.dv)})}
],
// 2 Transactions
[
 {t:'T-Account: Cash',intro:'حساب الـCash على شكل حرف T: اليسار Debit والمدخل يزيده، واليمين Credit والمخرج ينقصه. الرصيد هو الفرق بينهم.',f:'Balance = Debits − Credits',
  d:[D('dr','Debits (فلوس دخلت)',0,2000,100,0,1,'$'),D('cr','Credits (فلوس طلعت)',0,2000,100,0,1,'$')],goal:'خلّي Debits = 900 و Credits = 300',ok:v=>v.dr===900&&v.cr===300,
  out:v=>({bars:[B('Debits',v.dr,2000),B('Credits',v.cr,2000),B(v.dr>=v.cr?'Balance (Dr)':'Balance (Cr)',Math.abs(v.dr-v.cr),2000)],rows:[],why:'الرصيد = '+fmt(v.dr)+' − '+fmt(v.cr)+' = '+fmt(v.dr-v.cr)+(v.dr>=v.cr?' Dr':' أي '+fmt(v.cr-v.dr)+' Cr')})},
 {t:'Buy Supplies on Account',intro:'نشتري مستلزمات والمورّد يصبّر علينا: يزيد Asset Supplies بالـDebit، ويزيد علينا Liability Accounts Payable بالـCredit. ما دفعنا Cash ولا استهلكنا شي.',f:'Dr Supplies  ·  Cr Accounts Payable',
  d:[D('x','قيمة الطلب (بالمئة)',0,50,1,0,100,'$')],goal:'اشتري مستلزمات بـ 2,500',ok:v=>v.x===2500,
  out:v=>({bars:[B('Supplies',v.x,5000),B('Accounts Payable',v.x,5000),B('Cash',0,5000)],rows:v.x?[R('Supplies',v.x,0),R('Accounts Payable',0,v.x)]:[],why:'Cash ثابت: الشراء بالآجل.'})},
 {t:'Compound Entry',intro:'أحيانًا عملية وحدة تتوزع على أكثر من حساب. فاتورة وحدة فيها استشارة وإيجار معدات: حقك كامل في A/R Debit، وبالمقابل سطرين Credit.',f:'Dr A/R = Σ Cr revenues',
  d:[D('c','Consulting Revenue',0,3000,100,1000,1,'$'),D('rn','Rent Revenue',0,1000,50,0,1,'$')],goal:'خلّي الاستشارة 1,600 والإيجار 300',ok:v=>v.c===1600&&v.rn===300,
  out:v=>({bars:[B('A/R',v.c+v.rn,4000),B('Consulting',v.c,4000),B('Rent',v.rn,4000)],rows:[R('Accounts Receivable',v.c+v.rn,0)].concat(v.c?[R('Consulting Revenue',0,v.c)]:[],v.rn?[R('Rent Revenue',0,v.rn)]:[]),why:'مجموع Dr = '+fmt(v.c+v.rn)+' ومجموع Cr = '+fmt(v.c+v.rn)})}
],
// 3 Adjustments
[
 {t:'Prepaid Insurance',intro:'دفعتي 1,200 تأمين لسنة كاملة، فهو Asset (Prepaid). كل شهر يمر ننقل 100 من Asset لـExpense. هذي تسوية بدون ما يتحرك Cash.',f:'Expense = 1,200 ÷ 12 × months',
  d:[D('m','الشهور اللي انتهت',0,12,1,0)],goal:'سجّلي 6 شهور',ok:v=>v.m===6,
  out:v=>({bars:[B('Insurance Expense',v.m*100,1200),B('Prepaid Insurance',1200-v.m*100,1200)],rows:v.m?[R('Insurance Expense',v.m*100,0),R('Prepaid Insurance',0,v.m*100)]:[],why:'كل شهر = 100'})},
 {t:'Unearned → Earned Revenue',intro:'قبضتي 3,000 مقدّم قبل الخدمة، فهو Liability (Unearned Revenue). كل يوم نشتغل فيه نكسب 50، وننقلها من Liability لـRevenue.',f:'Earned = days × 50',
  d:[D('dy','أيام الخدمة اللي صارت',0,30,1,0)],goal:'اكسبي Revenue 250 (5 أيام)',ok:v=>v.dy===5,
  out:v=>({bars:[B('Service Revenue',v.dy*50,3000),B('Unearned Revenue',3000-v.dy*50,3000)],rows:v.dy?[R('Unearned Revenue',v.dy*50,0),R('Service Revenue',0,v.dy*50)]:[],why:'Cash ما تحرك: الفلوس دخلت من قبل.'})},
 {t:'Accrued Salaries',intro:'الفريق اشتغل أيام ولسه ما دفعنا. Expense يخص هالفترة (Accrual) فنسجله الحين، ويصير علينا Liability Salaries Payable.',f:'Dr Salaries Expense  ·  Cr Salaries Payable',
  d:[D('dy','أيام العمل اللي ما انصرفت',0,10,1,0)],goal:'سجّلي 3 أيام × 70',ok:v=>v.dy===3,
  out:v=>({bars:[B('Salaries Expense',v.dy*70,700),B('Salaries Payable',v.dy*70,700),B('Cash',0,700)],rows:v.dy?[R('Salaries Expense',v.dy*70,0),R('Salaries Payable',0,v.dy*70)]:[],why:'اليوم = 70'})}
],
// 4 Merchandising
[
 {t:'Gross Profit',intro:'المتجر يبيع العلبة بـ100 وتكلفته 60. مع كل بيع نسجل قيدين (في Perpetual): واحد لـSales وواحد لتكلفة المباع.',f:'Sales − COGS = Gross Profit',
  d:[D('x','علب مباعة',0,10,1,0)],goal:'بيعي 7 علب',ok:v=>v.x===7,
  out:v=>({bars:[B('Sales',v.x*100,1000),B('COGS',v.x*60,1000),B('Gross Profit',v.x*40,1000)],rows:v.x?[R('Cash',v.x*100,0),R('Sales Revenue',0,v.x*100),R('Cost of Goods Sold',v.x*60,0),R('Merchandise Inventory',0,v.x*60)]:[],why:'ربح العلبة = 40'})},
 {t:'Purchase Discount 2/10, n/30',intro:'فاتورة 1,000 بشروط 2/10, n/30 تعني: لو دفعتي خلال 10 أيام تاخذين خصم 2%، وبعدها تدفعين كامل المبلغ بحد أقصى 30 يوم.',f:'Pay = 1,000 × 98% (if ≤ 10 days)',
  d:[D('dy','اليوم اللي دفعتي فيه',0,30,1,15)],goal:'ادفعي بوقت يعطيك الخصم (980)',ok:v=>v.dy<=10,
  out:v=>({bars:[B('Cash paid',v.dy<=10?980:1000,1000),B('Discount',v.dy<=10?20:0,1000)],rows:[R('Accounts Payable',1000,0),R('Cash',0,v.dy<=10?980:1000)].concat(v.dy<=10?[R('Merchandise Inventory',0,20)]:[]),why:v.dy<=10?'داخل المهلة: وفّرتي 20.':'فاتت المهلة: دفعتي كامل.'})},
 {t:'Net Sales',intro:'Sales الكلية ما هي الصافي. ننقص منها المرتجعات (Returns) والخصومات (Discounts) عشان نطلع Net Sales.',f:'Net sales = Sales − Returns − Discounts',
  d:[D('s','Sales',0,20000,500,10000,1,'$'),D('r','Returns',0,3000,100,0,1,'$'),D('dc','Discounts',0,1000,50,0,1,'$')],goal:'خلّي Net Sales = 9,300',ok:v=>v.s-v.r-v.dc===9300,
  out:v=>({bars:[B('Sales',v.s,20000),B('Returns',v.r,20000),B('Discounts',v.dc,20000),B('Net sales',v.s-v.r-v.dc,20000)],rows:[],why:fmt(v.s)+' − '+fmt(v.r)+' − '+fmt(v.dc)+' = '+fmt(v.s-v.r-v.dc)})}
],
// 5 Inventory
[
 {t:'FIFO',intro:'عندك 5 علب بـ10 و5 علب بـ14. FIFO يعني أول داخل أول خارج: لما نبيع، نطلع التكلفة من أقدم دفعة أول.',f:'COGS = oldest costs first',
  d:[D('x','علب نبيعها',0,10,1,0)],goal:'بيعي 8 علب',ok:v=>v.x===8,
  out:v=>{const c=10*Math.min(5,v.x)+14*Math.max(0,v.x-5);return {bars:[B('COGS',c,120),B('Ending Inventory',120-c,120)],rows:v.x?[R('Cost of Goods Sold',c,0),R('Merchandise Inventory',0,c)]:[],why:'بعد الخامسة تتغير التكلفة من 10 إلى 14.'}}},
 {t:'LIFO',intro:'LIFO عكس FIFO: آخر داخل أول خارج. التكلفة تطلع من أحدث دفعة (14) أول، وبعدين الأقدم.',f:'COGS = newest costs first',
  d:[D('x','علب نبيعها',0,10,1,0)],goal:'بيعي 8 علب. قارني تكلفة LIFO مع $92 في FIFO',ok:v=>v.x===8,
  out:v=>{const c=14*Math.min(5,v.x)+10*Math.max(0,v.x-5);return {bars:[B('COGS',c,120),B('Ending Inventory',120-c,120)],rows:v.x?[R('Cost of Goods Sold',c,0),R('Merchandise Inventory',0,c)]:[],why:'نبدأ بـ $14. عند بيع 8 قطع، COGS = 5 × 14 + 3 × 10 = $100.'}}},
 {t:'Inventory Turnover',intro:'كم مرة بدّلتي مخزونك في السنة؟ نقسم تكلفة المباع على متوسط Inventory. كل ما زاد الرقم، البضاعة تتصرف أسرع.',f:'Turnover = COGS ÷ Average inventory',
  d:[D('c','COGS',0,40000,1000,20000,1,'$'),D('a','Average Inventory',1000,20000,500,5000,1,'$')],goal:'خلّي الدوران = 4 مرات',ok:v=>Math.abs(v.c/v.a-4)<.01,
  out:v=>({bars:[B('COGS',v.c,40000),B('Avg inventory',v.a,40000),B('Turnover (×)',+(v.c/v.a).toFixed(2),12)],rows:[],why:!v.c?'ما فيه مبيعات بتكلفة موجبة، ما نقدر نحسب الأيام.':'الدوران = '+(v.c/v.a).toFixed(2)+'، يعني كل '+Math.round(365/(v.c/v.a))+' يوم تقريبًا.'})}
],
// 6 Cash control
[
 {t:'Petty Cash',intro:'صندوق العهدة 200. كل ما صرفتي، تحتفظين بالإيصال. الإيصالات + الكاش الباقي لازم يساوي 200 دايمًا.',f:'Cash + Receipts = Fund',
  d:[D('x','Expense (إيصالات)',0,200,2,0,1,'$')],goal:'اصرفي 76 ثم لاحظي مبلغ التعويض',ok:v=>v.x===76,
  out:v=>({bars:[B('Receipts',v.x,200),B('Cash left',200-v.x,200)],rows:v.x?[R('Supplies Expense',v.x,0),R('Cash',0,v.x)]:[],why:'عند التعويض ندفع '+fmt(v.x)+' ونرجّع الصندوق 200.'})},
 {t:'Cash Short and Over',intro:'الكاشير يفترض عنده 625 حسب السجل، بس العدّ الفعلي مختلف. الفرق ما نخفيه: نسجله في Cash Short and Over.',f:'Shortage = Register − Counted',
  d:[D('c','الكاش اللي انعدّ',600,640,1,625,1,'$')],goal:'خلّي العدّ 621 (عجز 4)',ok:v=>v.c===621,
  out:v=>({bars:[B('Register',625,640),B('Counted',v.c,640),B('Short/Over',Math.abs(625-v.c),20)],rows:[R('Cash',v.c,0)].concat(625>v.c?[R('Cash Short and Over',625-v.c,0)]:[],[R('Sales Revenue',0,625)]).concat(v.c>625?[R('Cash Short and Over',0,v.c-625)]:[]),why:v.c===625?'متطابق.':625>v.c?'عجز Shortage: Expense Debit.':'زيادة Over: Credit.'})},
 {t:'Bank Reconciliation',intro:'رصيد البنك غير رصيد دفاترك. جهة البنك: نزيد الإيداعات في الطريق وننقص الشيكات المعلّقة. جهة الدفاتر: ننقص الرسوم. بعد التعديل لازم يتطابقون.',f:'Adjusted bank = Adjusted book',
  d:[D('dit','Deposits in transit',0,1000,100,0,1,'$'),D('oc','Outstanding checks',0,1500,100,0,1,'$'),D('fee','Bank service charge',0,100,10,0,1,'$')],goal:'خلّي الرصيدين المعدّلين متساويين (كل البنود أكبر من صفر)',ok:v=>v.dit>0&&v.oc>0&&v.fee>0&&5200+v.dit-v.oc===4850-v.fee,
  out:v=>({bars:[B('Adjusted bank',5200+v.dit-v.oc,6000),B('Adjusted book',4850-v.fee,6000)],rows:[],why:'بنك: 5,200 + '+fmt(v.dit)+' − '+fmt(v.oc)+' = '+fmt(5200+v.dit-v.oc)+'  |  دفاتر: 4,850 − '+fmt(v.fee)+' = '+fmt(4850-v.fee)})}
],
// 7 Receivables
[
 {t:'Allowance for Doubtful Accounts',intro:'نقدّر قد إيش من الذمم ما بينتحصل. إجمالي A/R ما يتغير، لكن نزيد Allowance فيقل الصافي، ونسجل Expense في نفس الفترة.',f:'Bad debts = A/R × rate',
  d:[D('r','نسبة التعثّر %',0,20,1,0)],goal:'قدّري 10% (200)',ok:v=>v.r===10,
  out:v=>{const b=20*v.r;return {bars:[B('Bad Debts Expense',b,400),B('Allowance',b,400),B('Net A/R',2000-b,2000)],rows:b?[R('Bad Debts Expense',b,0),R('Allowance for Doubtful Accounts',0,b)]:[],why:'A/R الإجمالي ثابت 2,000.'}}},
 {t:'Factoring Receivables',intro:'نبيع ذممنا لجهة تمويل عشان ناخذ الكاش بدري، والجهة تاخذ رسوم. الكاش اللي يوصلك = المبلغ − الرسوم.',f:'Cash = A/R × (1 − fee%)',
  d:[D('f','نسبة الرسوم %',0,10,1,0)],goal:'خلّي الرسوم 4% (19,200)',ok:v=>v.f===4,
  out:v=>({bars:[B('Cash received',20000*(1-v.f/100),20000),B('Fee',20000*v.f/100,20000)],rows:v.f?[R('Cash',20000*(1-v.f/100),0),R('Factoring Fee Expense',20000*v.f/100,0),R('Accounts Receivable',0,20000)]:[],why:'الرسوم = '+fmt(20000*v.f/100)})},
 {t:'Credit Card Sale',intro:'البيع بالبطاقة يتحصل بسرعة بس الجهة تاخذ رسوم. نسجل الرسوم كمصروف ونثبت Sales كاملة.',f:'Cash = Sales − fee',
  d:[D('f','رسوم البطاقة %',0,5,.5,0)],goal:'خلّي الرسوم 2% (Cash 490)',ok:v=>v.f===2,
  out:v=>({bars:[B('Cash',500*(1-v.f/100),500),B('Card fee',500*v.f/100,500)],rows:v.f?[R('Cash',500*(1-v.f/100),0),R('Credit Card Expense',500*v.f/100,0),R('Sales Revenue',0,500)]:[],why:'Sales 500 كاملة.'})}
],
// 8 Plant assets
[
 {t:'Straight-line Depreciation',intro:'آلة تكلفتها 10,000 وخردتها 1,000 وعمرها 5 سنوات. Depreciation نفسه كل سنة: (التكلفة − الخردة) ÷ العمر. القيمة الدفترية تنزل بالتدريج.',f:'(Cost − Salvage) ÷ Life',
  d:[D('y','سنوات الاستخدام',0,5,1,0)],goal:'وصّلي لسنة 3 (مجمع 5,400)',ok:v=>v.y===3,
  out:v=>({bars:[B('Accumulated Dep.',1800*v.y,10000),B('Book value',10000-1800*v.y,10000)],rows:v.y?[R('Depreciation Expense',1800*v.y,0),R('Accumulated Depreciation',0,1800*v.y)]:[],why:'1,800 كل سنة. توقّفي عند الخردة.'})},
 {t:'Units of Activity',intro:'بدل السنين، نوزّع التكلفة على الإنتاج الفعلي. Depreciation الوحدة = القابل لـDepreciation ÷ إجمالي الوحدات المتوقعة.',f:'9,000 ÷ 90,000 units × units made',
  d:[D('u','الوحدات المنتجة (بالألف)',0,90,5,0,1000)],goal:'أنتجي 20,000 وحدة (Depreciation 2,000)',ok:v=>v.u===20000,
  out:v=>({bars:[B('Depreciation',v.u/10,9000),B('Remaining',9000-v.u/10,9000)],rows:v.u?[R('Depreciation Expense',v.u/10,0),R('Accumulated Depreciation',0,v.u/10)]:[],why:'0.10 للوحدة.'})},
 {t:'Disposal: Gain or Loss',intro:'لما نبيع Asset نقارن سعر البيع بالقيمة الدفترية (Book value = التكلفة − المجمع). لو أعلى فهذا ربح، لو أقل فهذي خسارة.',f:'Gain/Loss = Price − Book value',
  d:[D('p','سعر البيع',0,4000,100,0,1,'$')],goal:'بيعيها بـ 2,500 (ربح 700)',ok:v=>v.p===2500,
  out:v=>{const g=v.p-1800;return {bars:[B('Book value',1800,4000),B('Sale price',v.p,4000),B(g>=0?'Gain':'Loss',Math.abs(g),4000)],rows:v.p?[R('Cash',v.p,0),R('Accumulated Depreciation',8200,0)].concat(g<0?[R('Loss on Disposal',-g,0)]:[],[R('Machine (cost)',0,10000)]).concat(g>0?[R('Gain on Disposal',0,g)]:[]):[],why:'Book value = 10,000 − 8,200 = 1,800'}}}
],
// 9 Liabilities
[
 {t:'Accrued Interest',intro:'اقترضنا 2,000 بفائدة 12% لمدة 60 يوم. لو الإقفال بعد كم يوم، الفائدة اللي مرّت علينا لازم نسجلها حتى لو ما دفعنا.',f:'2,000 × 12% × days ÷ 360',
  d:[D('dy','الأيام حتى الإقفال',0,60,1,0)],goal:'اقفلي بعد 15 يوم (فائدة 10)',ok:v=>v.dy===15,
  out:v=>{const i=+(2000*.12*v.dy/360).toFixed(2);return {bars:[B('Interest Expense',i,40),B('Interest Payable',i,40)],rows:v.dy?[R('Interest Expense',i,0),R('Interest Payable',0,i)]:[],why:'المتبقي للسنة الجاية.'}}},
 {t:'Sales Tax Payable',intro:'ضريبة Sales ما هي Revenue لنا، نحصلها عن الحكومة. نسجلها Liability Sales Tax Payable، و Sales الصافية لحالها.',f:'Tax = Net sales × 5%',
  d:[D('s','Sales الصافية',0,5000,100,1000,1,'$')],goal:'خلّي Sales 2,000 (ضريبة 100)',ok:v=>v.s===2000,
  out:v=>({bars:[B('Sales',v.s,5000),B('Sales Tax Payable',v.s*.05,5000),B('Cash',v.s*1.05,5500)],rows:[R('Cash',v.s*1.05,0),R('Sales Revenue',0,v.s),R('Sales Tax Payable',0,v.s*.05)],why:'الضريبة Liability مو Revenue.'})},
 {t:'Note Payable Interest',intro:'ورقة دفع 500 فيها نسبة فائدة ومدة بالأيام. الفائدة تتحسب على سنة 360 يوم عادةً.',f:'Interest = P × rate × days ÷ 360',
  d:[D('r','معدل الفائدة %',0,20,1,0),D('dy','الأيام',0,120,5,0)],goal:'خلّي المعدل 12% والمدة 60 يوم (فائدة 10)',ok:v=>v.r===12&&v.dy===60,
  out:v=>{const i=+(500*v.r/100*v.dy/360).toFixed(2);return {bars:[B('Principal',500,600),B('Interest',i,30)],rows:i?[R('Interest Expense',i,0),R('Cash',0,i)]:[],why:'500 × '+v.r+'% × '+v.dy+'/360 = '+fmt(i)}}}
]
]

const X=(i,l)=>LABS[i-1].push(...l)
const lab=(t,intro,f,d,goal,ok,out)=>({t,intro,f,d,goal,ok,out})
X(1,[
 lab('What Each Deal Does to the Equation','كل عملية تأثيرها على المعادلة مختلف. اختاري العملية وشوفي وش يتحرك: Assets، Liabilities، أو Equity.','A = L + E',[D('t','العملية: 1 شراء معدات كاش · 2 قرض · 3 استثمار مالكة',1,3,1,1)],'اختاري عملية فيها Liabilities ترتفع',v=>v.t===2,
  v=>({bars:[B('Assets',v.t===1?0:5000,5000),B('Liabilities',v.t===2?5000:0,5000),B('Equity',v.t===3?5000:0,5000)],rows:[],why:v.t===1?'Asset يبدل Asset، المجموع ما تغيّر.':v.t===2?'Cash يزيد و Liability Loan يزيد.':'Cash يزيد و Equity تزيد.'})),
 lab('Historical Cost Principle','الأرض تنسجل بتكلفة شرائها حتى لو سعرها بالسوق ارتفع. ما نعدّل Balance Sheet على كلام الجيران.','Record at cost, not market',[D('m','السعر بالسوق الحين',40000,90000,5000,50000,1,'$')],'خلي السوق 80,000 ولاحظي إن المسجّل ما تغيّر',v=>v.m===80000,
  v=>({bars:[B('Recorded (cost)',50000,90000),B('Market value',v.m,90000)],rows:[],why:'Balance Sheet تبقى 50,000 مهما تغيّر السوق.'})),
 lab('Materiality','البند الصغير جدًا ما يغيّر قرار المستثمر، فنتعامل معه ببساطة. افترضي الحد 1% من Net income 100,000.','Immaterial if ≤ 1% of Net income',[D('x','قيمة البند',0,5000,100,0,1,'$')],'أكبر مبلغ يعتبر غير جوهري (1,000)',v=>v.x===1000,
  v=>({bars:[B('Item',v.x,5000),B('Threshold',1000,5000)],rows:[],why:v.x<=1000?'غير جوهري: يمديك تبسّطين المعالجة.':'جوهري: لازم يتسجل بدقة ويتفصّح.'})),
 lab('Statements Linked Together','Net income يروح لـRetained Earnings، و Retained Earnings تدخل Balance Sheet. هذا الربط اللي يخلي القوائم تتكلم مع بعض.','End RE = Beginning RE + Net income',[D('r','Revenues',0,20000,500,10000,1,'$'),D('e','Expenses',0,20000,500,4000,1,'$')],'خلي Retained Earnings النهائية 16,000 (البداية 10,000)',v=>10000+v.r-v.e===16000,
  v=>({bars:[B('Net income',v.r-v.e,20000),B('Ending RE',10000+v.r-v.e,30000)],rows:[],why:'10,000 + ('+fmt(v.r)+' − '+fmt(v.e)+') = '+fmt(10000+v.r-v.e)})),
 lab('Cash vs Accrual','خدمة بـ1,000 انعملت اليوم. على أساس الاستحقاق Revenue 1,000 كامل، حتى لو القبض لسه ما جاء.','Accrual: revenue when earned',[D('c','المقبوض كاش اليوم',0,1000,100,0,1,'$')],'خلي المقبوض 400 وقارني',v=>v.c===400,
  v=>({bars:[B('Accrual revenue',1000,1000),B('Cash basis',v.c,1000)],rows:[R('Cash',v.c,0),R('Accounts Receivable',1000-v.c,0),R('Service Revenue',0,1000)].filter(x=>x[1]||x[2]),why:'الفرق '+fmt(1000-v.c)+' يظهر Accounts Receivable.'}))
])
X(2,[
 lab('Normal Balances','كل نوع حساب يزيد من جهة معينة. Assets و Expenses تزيد في Debit، والباقي في Credit.','Assets & Expenses ↑ Dr · others ↑ Cr',[D('k','النوع: 1 Asset · 2 Liability · 3 حقوق · 4 Revenue · 5 Expense',1,5,1,1),D('s','الجهة: 1 Debit · 2 Credit',1,2,1,1)],'اجعلي Revenue يزيد (Credit)',v=>v.k===4&&v.s===2,
  v=>{const dn=v.k===1||v.k===5,inc=(v.s===1)===dn;return {bars:[B(inc?'Increase':'Decrease',1,1)],rows:[],why:(['','Asset','Liability','Equity','Revenue','Expense'][v.k])+' '+(inc?'يزيد':'ينقص')+' بالـ'+(v.s===1?'Debit':'Credit')}}),
 lab('Trial Balance','مجموع Debit لازم يساوي مجموع Credit. لو ما تساووا فيه خطأ في التسجيل.','Σ Debits = Σ Credits',[D('cash','Cash (Dr)',0,20000,500,5000,1,'$')],'وازني الميزان (Debit = 15,000)',v=>v.cash+2000===15000,
  v=>({bars:[B('Debits',v.cash+2000,20000),B('Credits',15000,20000)],rows:[R('Cash',v.cash,0),R('Supplies',2000,0),R('A/P + Equity',0,15000)],why:v.cash+2000===15000?'متوازن.':'الفرق '+fmt(Math.abs(v.cash+2000-15000))})),
 lab('Pay Rent','دفعتي إيجار: Expense يزيد في Debit، والكاش ينقص في Credit. القيد دايمًا متوازن.','Dr Rent Expense · Cr Cash',[D('x','الإيجار',0,2000,100,0,1,'$')],'ادفعي 1,200',v=>v.x===1200,
  v=>({bars:[B('Rent Expense',v.x,2000),B('Cash decrease',v.x,2000)],rows:v.x?[R('Rent Expense',v.x,0),R('Cash',0,v.x)]:[],why:'Expense يقلل Equity.'})),
 lab('Collecting a Receivable','العميل دفع جزء من دينه. Cash يزيد وA/R ينقص، و Revenue ما يتكرر لأنه انسجل من قبل.','Dr Cash · Cr Accounts Receivable',[D('c','المقبوض',0,2000,100,0,1,'$')],'خلي الباقي على العميل 500',v=>2000-v.c===500,
  v=>({bars:[B('Collected',v.c,2000),B('Still owed',2000-v.c,2000)],rows:v.c?[R('Cash',v.c,0),R('Accounts Receivable',0,v.c)]:[],why:'ما فيه Revenue جديد.'}))
])
X(3,[
 lab('Depreciation Adjustment','معدات 12,000 عمرها 5 سنين، يعني 200 كل شهر. نسجل Depreciation بالتسوية حتى لو ما طلع كاش.','Dr Depreciation Expense · Cr Accumulated Dep.',[D('m','الشهور',0,12,1,0)],'سجّلي 3 شهور (600)',v=>v.m===3,
  v=>({bars:[B('Depreciation Expense',200*v.m,2400),B('Book value',12000-200*v.m,12000)],rows:v.m?[R('Depreciation Expense',200*v.m,0),R('Accumulated Depreciation',0,200*v.m)]:[],why:'200 × '+v.m})),
 lab('Supplies Used','اشتريتي مستلزمات 1,500. آخر الشهر عدّيتي الباقي. المستهلك هو الفرق ويصير Expense.','Used = Purchased − On hand',[D('l','الباقي بعد الجرد',0,1500,100,1500,1,'$')],'خلي الباقي 400',v=>v.l===400,
  v=>({bars:[B('Supplies Expense',1500-v.l,1500),B('Supplies (asset)',v.l,1500)],rows:v.l<1500?[R('Supplies Expense',1500-v.l,0),R('Supplies',0,1500-v.l)]:[],why:'المستهلك '+fmt(1500-v.l)})),
 lab('Accrued Revenue','اشتغلتي ساعات لعميل وما فوترتيه بعد. Revenue انكسب فنسجله الحين.','Dr Accounts Receivable · Cr Service Revenue',[D('h','ساعات (×40)',0,40,1,0)],'15 ساعة (600)',v=>v.h===15,
  v=>({bars:[B('Revenue earned',40*v.h,1600)],rows:v.h?[R('Accounts Receivable',40*v.h,0),R('Service Revenue',0,40*v.h)]:[],why:'ما انقبض كاش لسه.'})),
 lab('Unearned Revenue Earned Over Time','قبضتي 2,400 اشتراك سنة. كل شهر ينتقل 200 من Liability لـRevenue.','Earned = 2,400 ÷ 12 × months',[D('m','شهور مرّت',0,12,1,0)],'4 شهور (800)',v=>v.m===4,
  v=>({bars:[B('Revenue earned',200*v.m,2400),B('Unearned left',2400-200*v.m,2400)],rows:v.m?[R('Unearned Revenue',200*v.m,0),R('Service Revenue',0,200*v.m)]:[],why:'Liability ينقص بنفس المبلغ.'})),
 lab('Closing Entries','نقفل Revenues و Expenses و Dividends على Retained Earnings عشان تبدأ السنة الجاية من صفر.','RE change = Rev − Exp − Div',[D('dv','Dividends',0,3000,250,0,1,'$')],'Dividends 1,000 (RE +1,500)',v=>v.dv===1000,
  v=>({bars:[B('Revenues',9000,9000),B('Expenses',6500,9000),B('Dividends',v.dv,9000),B('RE change',9000-6500-v.dv,9000)],rows:[],why:'9,000 − 6,500 − '+fmt(v.dv)+' = '+fmt(9000-6500-v.dv)}))
])
X(4,[
 lab('Freight-In and FOB','لو الشحن FOB Shipping point، المشتري يتحمل الشحن ويضيفه لتكلفة Inventory. لو Destination، البائع يتحمل.','Inventory = Price + Freight (if buyer pays)',[D('t','الشروط: 1 Shipping point · 2 Destination',1,2,1,1),D('f','الشحن',0,200,20,0,1,'$')],'شروط 1 والشحن 80 (Inventory 1,080)',v=>v.t===1&&v.f===80,
  v=>({bars:[B('Inventory cost',1000+(v.t===1?v.f:0),1300),B('Freight paid by buyer',v.t===1?v.f:0,300)],rows:[R('Merchandise Inventory',1000+(v.t===1?v.f:0),0),R('Accounts Payable / Cash',0,1000+(v.t===1?v.f:0))],why:v.t===1?'المشتري يدفع الشحن.':'البائع هو اللي يدفع.'})),
 lab('Purchase Return','رجعتي بضاعة معيبة للمورد. ننقص Inventory وننقص اللي علينا له.','Dr Accounts Payable · Cr Inventory',[D('u','وحدات مرجّعة (×25)',0,10,1,0)],'رجّعي 4 وحدات (100)',v=>v.u===4,
  v=>({bars:[B('Returned value',25*v.u,250)],rows:v.u?[R('Accounts Payable',25*v.u,0),R('Merchandise Inventory',0,25*v.u)]:[],why:'Inventory ينقص بتكلفة المرتجع.'})),
 lab('Multi-step Income Statement','نطلع الربح خطوة خطوة: Gross profit أول، وبعده نطرح Expenses التشغيل.','Operating income = Gross profit − Opex',[D('o','Operating expenses',0,20000,500,5000,1,'$')],'خلي Operating income = 8,000',v=>20000-v.o===8000,
  v=>({bars:[B('Net sales',50000,50000),B('COGS',30000,50000),B('Gross profit',20000,50000),B('Operating income',Math.max(0,20000-v.o),50000)],rows:[],why:'20,000 − '+fmt(v.o)+' = '+fmt(20000-v.o)})),
 lab('Gross Profit Margin','بسعر بيع 100، كل ما زادت التكلفة نقص هامش الربح. الهامش = (البيع − التكلفة) ÷ البيع.','GP% = (Sales − COGS) ÷ Sales',[D('c','تكلفة الوحدة',0,100,5,60,1,'$')],'خلي الهامش 40%',v=>v.c===60,
  v=>({bars:[B('Gross profit %',100-v.c,100)],rows:[],why:'<bdi dir="ltr">(100 − '+v.c+') ÷ 100 = '+(100-v.c)+'%</bdi>'})),
 lab('Sales Return','العميل رجّع بضاعة. نقلل Sales (Sales Returns) وننقص الذمم أو الكاش.','Net sales = Sales − Returns',[D('r','المرتجع',0,1000,50,0,1,'$')],'مرتجع 150 (الصافي 850)',v=>v.r===150,
  v=>({bars:[B('Sales',1000,1000),B('Returns',v.r,1000),B('Net sales',1000-v.r,1000)],rows:v.r?[R('Sales Returns & Allowances',v.r,0),R('Accounts Receivable',0,v.r)]:[],why:'ننقص Sales مو ندخل Expense.'}))
])
X(5,[
 lab('Weighted Average','10 وحدات بـ10 و10 بـ14. المتوسط 12 للوحدة. كل مباع يطلع بنفس المتوسط.','Avg = Total cost ÷ Units',[D('x','وحدات مباعة',0,20,1,0)],'بيعي 8 وحدات (96)',v=>v.x===8,
  v=>({bars:[B('COGS',12*v.x,240),B('Ending inventory',240-12*v.x,240)],rows:v.x?[R('Cost of Goods Sold',12*v.x,0),R('Merchandise Inventory',0,12*v.x)]:[],why:'12 × '+v.x})),
 lab('Lower of Cost or NRV','لو صافي القيمة القابلة للتحقق أقل من التكلفة، ننزّل Inventory للأقل ونسجل خسارة.','Inventory = min(Cost, NRV)',[D('n','NRV',60,130,5,100,1,'$')],'خلي NRV 80 (خسارة 20)',v=>v.n===80,
  v=>({bars:[B('Cost',100,130),B('NRV',v.n,130),B('Reported',Math.min(100,v.n),130)],rows:v.n<100?[R('Loss on Inventory Write-down',100-v.n,0),R('Merchandise Inventory',0,100-v.n)]:[],why:v.n<100?'نكتب النقص.':'ما فيه تخفيض.'})),
 lab('Inventory Shrinkage','السجل يقول 500 وحدة والعدّ الفعلي أقل. الفرق ضياع نسجله بالتكلفة (8 للوحدة).','Shrink = (Book − Count) × cost',[D('c','العدّ الفعلي',440,500,5,500)],'عدّ 480 (ضياع 160)',v=>v.c===480,
  v=>({bars:[B('Shrinkage loss',(500-v.c)*8,480)],rows:v.c<500?[R('Inventory Shortage / COGS',(500-v.c)*8,0),R('Merchandise Inventory',0,(500-v.c)*8)]:[],why:(500-v.c)+' وحدة × 8'})),
 lab('Days in Inventory','كم يوم تقعد البضاعة عندك؟ نقسم 365 على معدل الدوران.','Days = 365 ÷ Turnover',[D('t','مرات الدوران',1,12,1,1)],'دوران 5 مرات (73 يوم)',v=>v.t===5,
  v=>({bars:[B('Days in inventory',Math.round(365/v.t),365)],rows:[],why:'365 ÷ '+v.t+' ≈ '+Math.round(365/v.t)+' يوم'}))
])
X(6,[
 lab('Outstanding Checks','الشيكات المعلقة ما وصلت البنك بعد، فننقصها من رصيد البنك عشان يطابق الدفاتر.','Bank − Outstanding checks',[D('oc','شيكات معلقة',0,1500,100,0,1,'$')],'عادلي الدفاتر (4,300): شيكات 700',v=>v.oc===700,
  v=>({bars:[B('Adjusted bank',5000-v.oc,5000),B('Book balance',4300,5000)],rows:[],why:'5,000 − '+fmt(v.oc)+' = '+fmt(5000-v.oc)})),
 lab('Control: Cost vs Benefit','الرقابة لازم تكلف أقل من الخسارة المتوقعة. لو التكلفة أكبر فهي مو منطقية.','Cost of control < Expected loss',[D('c','تكلفة الرقابة',0,2000,100,0,1,'$')],'اختاري رقابة تكلفتها 900',v=>v.c===900,
  v=>({bars:[B('Control cost',v.c,2000),B('Expected loss',1200,2000)],rows:[],why:v.c<1200?'مجدية.':'أغلى من الخسارة.'})),
 lab('Deposit in Transit','إيداع سجلناه بدفاترنا وما وصل البنك بعد. نضيفه لرصيد البنك.','Bank + Deposits in transit',[D('d','إيداع بالطريق',0,1000,100,0,1,'$')],'خلي الرصيد المعدّل 3,200 (إيداع 500)',v=>v.d===500,
  v=>({bars:[B('Adjusted bank',2700+v.d,4000),B('Book',3200,4000)],rows:[],why:'2,700 + '+fmt(v.d)+' = '+fmt(2700+v.d)})),
 lab('Replenish Petty Cash','عند التعويض ندفع مجموع الإيصالات ونسجل Expenses حسب نوعها.','Replenish = Σ receipts',[D('r','مجموع الإيصالات',0,300,20,0,1,'$')],'إيصالات 240',v=>v.r===240,
  v=>({bars:[B('Cash left',300-v.r,300),B('Replenish',v.r,300)],rows:v.r?[R('Expenses (by type)',v.r,0),R('Cash',0,v.r)]:[],why:'الصندوق يرجع 300.'}))
])
X(7,[
 lab('Aging of Receivables','الدين الأقدم أخطر. نطبّق نسبة تعثر أعلى على المتأخر ونسبة صغيرة على الجاري.','Allowance = Σ bucket × rate',[D('r','نسبة المتأخر %',0,50,5,10)],'نسبة 20% (Allowance 670)',v=>v.r===20,
  v=>({bars:[B('Current 7,000 × 1%',70,1500),B('Overdue 3,000 × '+v.r+'%',30*v.r,1500),B('Allowance',70+30*v.r,1500)],rows:[],why:'المجموع '+fmt(70+30*v.r)})),
 lab('Write-off','لما نتأكد إن العميل ما بيدفع نشطبه من Allowance. صافي الذمم ما يتغير.','Dr Allowance · Cr A/R',[D('w','قيمة الشطب',0,500,50,0,1,'$')],'اشطبي 300',v=>v.w===300,
  v=>({bars:[B('A/R',2000-v.w,2000),B('Allowance',400-v.w,2000),B('Net A/R',1600,2000)],rows:v.w?[R('Allowance for Doubtful Accounts',v.w,0),R('Accounts Receivable',0,v.w)]:[],why:'الصافي ثابت 1,600.'})),
 lab('Note Receivable Interest','ورقة قبض 5,000 بفائدة 8% سنويًا. الفائدة تتحسب على الشهور.','Interest = P × rate × months ÷ 12',[D('m','شهور',0,12,1,0)],'6 شهور (200)',v=>v.m===6,
  v=>({bars:[B('Interest revenue',5000*.08*v.m/12,400)],rows:v.m?[R('Interest Receivable / Cash',5000*.08*v.m/12,0),R('Interest Revenue',0,5000*.08*v.m/12)]:[],why:'5,000 × 8% × '+v.m+'/12'}))
])
X(8,[
 lab('Double-Declining Balance','تكلفة 10,000 وعمر 5 سنين. المعدل 40% يتطبق على القيمة الدفترية مو على التكلفة، فDepreciation ينزل كل سنة.','Dep = Book value × 2 ÷ Life',[D('y','السنة',1,3,1,1)],'السنة 2 (2,400)',v=>v.y===2,
  v=>{const a=[4000,2400,1440];return {bars:[B('Year '+v.y+' depreciation',a[v.y-1],4000),B('Book value end',10000-a.slice(0,v.y).reduce((s,x)=>s+x,0),10000)],rows:[R('Depreciation Expense',a[v.y-1],0),R('Accumulated Depreciation',0,a[v.y-1])],why:'40% × القيمة الدفترية بأول السنة'}}),
 lab('Repair or Improvement?','الصيانة العادية Expense. التحسين اللي يطوّل العمر أو يزيد الإنتاج يضاف لتكلفة Asset.','Ordinary → Expense · Betterment → Asset',[D('t','النوع: 1 صيانة عادية · 2 تحسين',1,2,1,1)],'اختاري تحسين (5,000 على Asset)',v=>v.t===2,
  v=>({bars:[B('Expense',v.t===1?5000:0,5000),B('Added to asset',v.t===2?5000:0,5000)],rows:[R(v.t===1?'Repairs Expense':'Equipment',5000,0),R('Cash',0,5000)],why:v.t===1?'تنزل على الدخل.':'تدخل في تكلفة Asset وتتهلك.'})),
 lab('Depletion of Natural Resources','حقل نفط تكلفته 600,000 وفيه 300,000 برميل. كل برميل مستخرج يحمل 2.','Depletion = Cost ÷ Total units × extracted',[D('b','براميل مستخرجة',0,100000,5000,0)],'استخرجي 50,000 برميل (100,000)',v=>v.b===50000,
  v=>({bars:[B('Depletion',2*v.b,200000)],rows:v.b?[R('Depletion Expense',2*v.b,0),R('Accumulated Depletion',0,2*v.b)]:[],why:'2 × '+fmt(v.b)})),
 lab('Amortization of Intangibles','براءة اختراع 20,000 على 10 سنين. نهلكها بالخط المستقيم 2,000 كل سنة.','Amortization = Cost ÷ Life',[D('y','سنوات',0,10,1,0)],'3 سنين (6,000)',v=>v.y===3,
  v=>({bars:[B('Amortization',2000*v.y,20000),B('Book value',20000-2000*v.y,20000)],rows:v.y?[R('Amortization Expense',2000*v.y,0),R('Patent',0,2000*v.y)]:[],why:'2,000 × '+v.y}))
])
X(9,[
 lab('Current Portion of Long-term Debt','قرض 60,000 نسدده 10,000 كل سنة. اللي يستحق خلال سنة يتصنف متداول، والباقي طويل الأجل.','Current = next 12 months',[D('y','سنوات مرّت',0,5,1,0)],'بعد سنتين (طويل الأجل 30,000)',v=>v.y===2,
  v=>({bars:[B('Current portion',10000,60000),B('Long-term',Math.max(0,60000-10000*v.y-10000),60000)],rows:[],why:'المتبقي '+fmt(60000-10000*v.y)})
 )
])

let S=null
const val=()=>Object.fromEntries(S.lab.d.map(x=>[x.k,S.v[x.k]*x.mul]))
function open(ch,i){
 const first=LABS[ch-1].findIndex((_,k)=>!P.labWins[ch+'-'+k]),done=first<0?LABS[ch-1].length:first
 S={ch,i:i===undefined?Math.min(done,LABS[ch-1].length):i,v:{},met:{}}
 K.view={name:'lab',ch}
 start()
}
function scenario(l,settings){
 return Object.fromEntries(l.d.map(d=>[d.k,settings[d.k]*d.mul]))
}
function start(){
 const labs=LABS[S.ch-1]
 if(S.i>=labs.length)return recap()
 S.lab=labs[S.i];S.v=Object.fromEntries(S.lab.d.map(x=>[x.k,x.v]))
 if(S.lab.ok(val())){
  for(const x of S.lab.d){
   const v=S.v[x.k];S.v[x.k]=x.min
   if(!S.lab.ok(val()))break
   S.v[x.k]=x.max
   if(!S.lab.ok(val()))break
   S.v[x.k]=v
  }
 }
 S.picked=new Set();S.initial={...S.v};S.base=S.lab.out(val()).bars;S.hit=false;S.tip=0;S.origin=null
 render();reader.scrollTop=0
}
function render(){
 const L=S.lab,ls=LABS[S.ch-1]
 const ctl=L.d.map(x=>'<div class="dl"><label for="d_'+x.k+'">'+esc(x.l)+' <output id="o_'+x.k+'" dir="ltr"></output></label><div class="dial" dir="ltr"><button onclick="LABS.step(\''+x.k+'\',-1)" aria-label="أقل">−</button><input id="d_'+x.k+'" type="range" min="'+x.min+'" max="'+x.max+'" step="'+x.step+'" value="'+S.v[x.k]+'" oninput="LABS.set(\''+x.k+'\',this.value)"><button onclick="LABS.step(\''+x.k+'\',1)" aria-label="أكثر">+</button></div></div>').join('')
 const menu='<div class="labChoose"><select dir="ltr" aria-label="تجارب الفصل" onchange="LABS.open('+S.ch+',+this.value)">'+ls.map((l,j)=>'<option '+(S.i===j?'selected':'')+' value="'+j+'">'+(P.labWins[S.ch+'-'+j]?'✓ ':'')+(j+1)+'. '+esc(l.t)+'</option>').join('')+'</select><b dir="ltr">'+(S.i+1)+' / '+ls.length+'</b></div>'
 const body=menu+'<div class="labBench"><section><div id="labGoal" class="goal" aria-live="polite"></div><p class="labIntro">'+L.intro+'</p><div class="benchFormula" dir="ltr">'+esc(L.f)+'</div><div id="shelfLab"></div>'+ctl+'<div class="handleLab"><button onclick="LABS.tip()">تلميح سامي</button><button onclick="LABS.compare()">ثبّتي الأرقام</button><button onclick="LABS.reset()">إعادة</button></div><div id="labHint" role="status"></div></section><section><div id="lo"></div><button class="go" id="nx" onclick="LABS.next()"></button></section></div>'
 K.shell('جرّبي بنفسك','Numbers Lab · Ch '+S.ch+' · '+K.ISLANDS[S.ch-1][0],body,'labv',false)
 upd(true)
}
function shelf(){
 const el=document.getElementById('shelfLab')
 if(S.ch!==4&&S.ch!==5||S.i>0&&!(S.ch===5&&S.i===1))return
 const fifo=S.ch===5,lifo=fifo&&S.i===1,n=S.v.x
 const order=Array.from({length:10},(_,i)=>lifo?9-i:i)
 if(S.picked.size!==n)S.picked=new Set(order.slice(0,n))
 const next=order.find(i=>!S.picked.has(i))
 const boxes=Array.from({length:10},(_,i)=>{
  const picked=S.picked.has(i)
  const ahead=i===next
  const code=fifo?(i<5?10:14):100
  return '<button class="labBox '+(picked?'out ':'')+(ahead?'next ':'')+(i>=5&&fifo?'hot':'')+'" onclick="LABS.box('+i+')" aria-label="علبة '+(i+1)+'، '+code+' دولار، '+(picked?'مباعة':'متاحة')+'"><b>'+(picked?'✓':'$'+code)+'</b></button>'
 }).join('')
 el.innerHTML='<div class="packBench"><div>'+(fifo?'اختاري العلبة حسب '+(lifo?'LIFO':'FIFO'):'المسي العلب عشان تبيعينها')+' <b dir="ltr">'+n+' / 10</b></div><div dir="ltr" class="packGrid">'+boxes+'</div><div class="packSub" dir="ltr">'+(fifo?'<span>OLD · 5 × $10</span><span>NEW · 5 × $14</span>':'<span>Price $100</span><span>Cost $60</span>')+'</div></div>'
}
function box(i){
 const lifo=S.ch===5&&S.i===1,n=S.v.x,k=lifo?9-i:i
 if(S.ch===5&&k<5&&n>5){
  document.getElementById('labHint').textContent='للتراجع، رجّعي آخر قطعة انباعت أولًا.'
  sfx('bad');return
 }
 if(S.ch===5&&k>=5&&n<5){
  document.getElementById('labHint').textContent=lifo?'ابدئي بتكلفة الدفعة الأحدث، $14 أولًا.':'ابدئي بتكلفة الدفعة الأقدم، $10 أولًا.'
  sfx('bad');return
 }
 const undo=S.picked.has(i)
 if(undo)S.picked.delete(i);else S.picked.add(i)
 step('x',undo?-1:1)
}
const number=v=>fmt(+Number(v).toFixed(2))
function calcLine(v,r){
 const k=S.ch+'-'+S.i,x=v.x
 const lines={
 '1-0':()=>number(v.a)+' − '+number(v.l)+' = '+number(v.a-v.l),
 '2-0':()=>number(v.dr)+' − '+number(v.cr)+' = '+number(v.dr-v.cr),
 '3-0':()=>'$1,200 ÷ 12 × '+v.m+' = $'+number(100*v.m),
 '4-0':()=>x+' × ($100 − $60) = $'+number(x*40),
 '4-1':()=>v.dy<=10?'$1,000 − $20 = $980':'$1,000 − $0 = $1,000',
 '4-2':()=>number(v.s)+' − '+number(v.r)+' − '+number(v.dc)+' = '+number(v.s-v.r-v.dc),
 '5-0':()=>Math.min(x,5)+' × $10 + '+Math.max(0,x-5)+' × $14 = $'+number(r.bars[0][1]),
 '5-1':()=>Math.min(x,5)+' × $14 + '+Math.max(0,x-5)+' × $10 = $'+number(r.bars[0][1]),
 '5-2':()=>number(v.c)+' ÷ '+number(v.a)+' = '+number(v.c/v.a)+'×',
 '6-3':()=>'$5,000 − $'+number(v.oc)+' = $'+number(5000-v.oc),
 '7-0':()=>'$2,000 × '+v.r+'% = $'+number(r.bars[0][1]),
 '8-0':()=>'$1,800 × '+v.y+' = $'+number(r.bars[0][1]),
 '9-0':()=>'$2,000 × 12% × '+v.dy+'/360 = $'+number(r.bars[0][1])
 }
 return lines[k]?'<div class="benchFormula resultLine" dir="ltr">'+lines[k]()+'</div>':''
}
function upd(first){
 const L=S.lab,v=val()
 L.d.forEach(x=>{
  const o=document.getElementById('o_'+x.k),el=document.getElementById('d_'+x.k)
  o.textContent=x.u+number(v[x.k]);el.value=S.v[x.k];el.setAttribute('aria-valuetext',o.textContent)
  el.previousElementSibling.disabled=S.v[x.k]<=x.min;el.nextElementSibling.disabled=S.v[x.k]>=x.max
 })
 shelf()
 const r=L.out(v),lo=document.getElementById('lo')
 const fmtVal=x=>x==null?'—':number(x)
 const rows=r.bars.map(([name,value,max],j)=>{
  const orig=S.base.find(b=>b[0]===name)?.[1]??S.base[j]?.[1]??0
  const delta=+(value-orig).toFixed(2),m=Math.max(Math.abs(orig),Math.abs(value),max,1)
  return '<div class="labMeter"><div><b>'+esc(name)+'</b><em class="'+(delta>0?'riseV':delta<0?'dropV':'')+'">'+(delta?(delta>0?'↑ +':'↓ ')+number(delta):'—')+'</em></div><div><small>'+fmtVal(orig)+'</small><span>→</span><strong>'+fmtVal(value)+'</strong></div><div class="labTrack"><i style="width:'+100*Math.abs(value)/m+'%;background:'+(value<0?'#ff7777':['#54edc1','#ffb15b','#aaa5ff','#fc89bf'][j%4])+'"></i><u style="left:'+Math.min(99,100*Math.abs(orig)/m)+'%"></u></div></div>'
 }).join('')
 lo.innerHTML='<div class="pairLab"><b>قبل ← بعد</b><small>'+(S.origin?'من آخر تثبيت':'من بداية التجربة')+'</small></div><div class="labRead" dir="ltr">'+rows+'</div>'+calcLine(v,r)+
  (r.rows.length?'<table class="ltab" dir="ltr"><thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead><tbody>'+r.rows.map(x=>'<tr><td class="'+(x[2]&&!x[1]?'cr':'')+'">'+esc(x[0])+'</td><td>'+(x[1]?number(x[1]):'—')+'</td><td>'+(x[2]?number(x[2]):'—')+'</td></tr>').join('')+'</tbody></table>':'')+
  '<p class="why" dir="auto">'+(r.why||'')+'</p>'
 const met=L.ok(v),g=document.getElementById('labGoal'),nx=document.getElementById('nx'),last=S.i===LABS[S.ch-1].length-1
 g.className='goal'+(met?' met':'');g.innerHTML=ic(met?'check':'flask',20)+'<span>'+(met?'ضبطتيها! ':'')+L.goal+'</span>'
 nx.innerHTML=(last?'نتائج الفصل':met||S.hit?'التجربة الجاية':'تجاوزي للتجربة الجاية')+ic('next',18)
 if(met&&!S.hit&&!first){
  const key=S.ch+'-'+S.i;S.hit=true;sfx('good');K.confetti(60,.8);K.banner('كفو! ضبطتي الأرقام','الهدف تحقّق')
  if(!P.labWins[key]){P.labWins[key]=true;K.award(5);savep()}
  document.getElementById('labHint').textContent='تمّ الهدف ✓ جرّبي تغيّرين رقم واحد وشوفي أثره.'
 }
}
function compare(){
 S.base=S.lab.out(val()).bars;S.origin={...S.v};sfx('pick');upd(true)
 document.getElementById('labHint').textContent='ثبّتّها لك. حرّكي رقم وشوفي الفرق عن الخط الأبيض.'
}
function reset(){start();sfx('flip')}
function tip(){
 const L=S.lab,el=document.getElementById('labHint')
 if(L.ok(val())){el.textContent='ما يحتاج تلميح، ضبطتيها قبلي!';return}
 const trial={},dims=L.d
 let best=Infinity,target
 function visit(i,distance){
  if(distance>=best)return
  if(i===dims.length){if(L.ok(scenario(L,trial))){best=distance;target={...trial}}return}
  const x=dims[i]
  for(let v=x.min;v<=x.max+.000001;v+=x.step){
   trial[x.k]=v;visit(i+1,distance+Math.abs(v-S.v[x.k])/x.step)
  }
 }
 visit(0,0)
 const dim=target&&dims.find(x=>Math.abs(target[x.k]-S.v[x.k])>.00001)
 if(!dim){el.textContent=L.f;return}
 const value=target[dim.k],up=value>S.v[dim.k]
 S.tip++
 el.textContent=(up?'زودي ↑ ':'نقّصي ↓ ')+dim.l+(S.tip===1?' وخلي عينك على النتيجة. اضغطي مرّة ثانية للرقم.':' إلى '+dim.u+number(value*dim.mul)+'. بعدها راجعي الهدف.')
 sfx('tap')
}
function set(k,x){S.v[k]=+x;S.tip=0;document.getElementById('labHint').textContent='';if(!S.tk||Date.now()-S.tk>70){S.tk=Date.now();sfx('tap')}upd()}
function step(k,d){const x=S.lab.d.find(q=>q.k===k);set(k,Math.min(x.max,Math.max(x.min,S.v[k]+d*x.step)))}
function next(){S.i++;start();reader.scrollTop=0}
function recap(){
 const labs=LABS[S.ch-1]
 const passed=labs.filter((_,k)=>P.labWins[S.ch+'-'+k]).length
 P.labs[S.ch]=passed;savep()
 const body='<article class="lcard fin"><div class="big">'+[1,2,3].map(k=>'<span class="'+(passed/labs.length>=k/3?'on':'')+'" style="animation-delay:'+k*.18+'s">'+ic('star',46)+'</span>').join('')+'</div><h3>Lab Recap</h3><p>حقّقتي '+passed+' من '+labs.length+' أهداف في Chapter '+S.ch+'.</p></article>'+
  '<div class="recap">'+labs.map((l,k)=>'<div class="rc"><b dir="ltr">'+esc(l.t)+'</b><div class="formula" dir="ltr">'+esc(l.f)+'</div><button class="ghost" onclick="LABS.open('+S.ch+','+k+')">جرّبيه من جديد</button></div>').join('')+'</div>'+
  '<div class="endbtns"><button class="go" onclick="LN.cmap('+S.ch+')">'+ic('graph',18)+' خريطة المفاهيم</button><button class="ghost" onclick="LN.island('+S.ch+')">رجوع للجزيرة</button></div>'
 K.shell('Lab Recap',K.ISLANDS[S.ch-1][0],body,'labv')
 if(passed===labs.length)setTimeout(()=>{sfx('win');K.confetti(120,1.1)},150)
}
const PM={1:[[],[],[4,5],[7],[0,3],[1],[2],[6]],2:[[],[3],[0],[5,6],[2,1],[],[4]],3:[[],[0,4],[1,6],[2,5],[3],[7],[],[]],4:[[0],[1,4],[3],[7],[2,5,6],[],[],[1]],5:[[5],[],[0],[1,3],[2,6],[0],[1,3,4]],6:[[4],[4],[],[],[0,1,6],[2,3,5],[]],7:[[],[2],[0],[3,4],[5],[1]],8:[[4],[0],[1,3],[2],[5],[6],[]],9:[[],[1],[0,2],[3]]}
window.LABS={forPart:(c,i)=>(PM[c]||[])[i]||[],open,set,step,next,tip,box,compare,reset,all:LABS}
})()
