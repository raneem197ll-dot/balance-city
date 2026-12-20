(function(){
// Interactive learning data: islands, questions (2 per branch), concept maps.
// Question helpers. m = multiple choice (first option is the correct one, shuffled at runtime),
// n = number, e = build the journal entry by placing account chips on Debit / Credit.
const m=(q,ok,w1,w2,e)=>({t:'m',q,o:[ok,w1,w2],e})
const n=(q,a,e,tol=.5)=>({t:'n',q,a,e,tol})
const e=(q,rows,e,dis=[])=>({t:'e',q,rows,e,dis})

const ISLANDS=[
 ['Lighthouse Isle','Foundations','تنوّر لك الطريق قبل ما تبدأ'],
 ['Ledger Isle','Transactions','كل عملية تنكتب مرتين: يسار ويمين'],
 ['Clocktower Isle','Adjustments','الوقت يمشي والأرقام لازم تلحقه'],
 ['Market Isle','Merchandising','نشتري ونبيع وتطلع لنا الأرباح'],
 ['Warehouse Isle','Inventory','وين راحت كل علبة وبكم'],
 ['Vault Isle','Cash Control','الفلوس تنحرس بالنظام مو بالثقة'],
 ['Post Office Isle','Receivables','اللي لنا عند الناس'],
 ['Workshop Isle','Plant Assets','الآلات تشتغل سنين وتنهلك شوي شوي'],
 ['Harbor Isle','Liabilities','اللي علينا ومتى نسدده']
]

// QZ[chapter-1][branch] = [question, question]. Questions and options are in English (exam language); explanations stay Arabic.
const QZ=[
// ---- Chapter 1
[
 [m('Who is an INTERNAL user of accounting information?','The marketing manager','The external auditor','An investor thinking of buying shares','المستخدم الداخلي يشتغل داخل الشركة: إدارة وتسويق وإنتاج. المدقق والمستثمر من برا.'),
  m('What is the correct order of the accounting function?','Identify, record, communicate','Record, communicate, identify','Communicate, identify, record','نحدد وش صار، نسجله بمبلغ وتاريخ، وبعدها نوصّله بتقرير.')],
 [m('Information is useful when it is…','Relevant and faithfully represented','Larger profit and more detail','Long and complicated','الصفتين الأساسيتين: Relevance وFaithful representation.'),
  m('Which body issues IFRS?','IASB','FASB','SEC','IASB يصدر IFRS للمقارنة دوليًا، وFASB يضع المعايير الأمريكية.')],
 [m('You bought land for $200,000 and a neighbor says it is worth $300,000. At what amount do you record it?','$200,000 (historical cost)','$300,000 (market value)','$250,000 (average)','Historical Cost: نبدأ بتكلفة الشراء الفعلية، ما نرفع الأرض لأن الجار قال غليت.'),
  m('A customer pays in advance, before you deliver the service. You record it as…','Unearned Revenue (a liability)','Service Revenue','Prepaid Expense','Revenue يتسجل وقت تقديم الخدمة. الدفع المقدّم Liability عليك لين تنفذين.')],
 [m('Should your personal coffee be recorded as an expense of the studio?','No, because of the business entity assumption','Yes, you work in the studio','Yes, if it costs under $50','افتراض الكيان المنفصل Business Entity.'),
  m('Which form of business has limited liability and is a separate legal entity?','Corporation','Sole proprietorship','General partnership','الشركة المساهمة كيان مستقل بأسهم ومسؤولية محدودة. الفردية والشراكة المسؤولية شخصية.')],
 [n('Assets are $9,000 and liabilities are $4,000. What is owner\'s equity ($)?',5000,'Equity = Assets − Liabilities = 9,000 − 4,000 = 5,000.'),
  m('Which is the accounting equation?','Assets = Liabilities + Equity','Assets = Liabilities − Equity','Equity = Assets + Liabilities','Assets تتمول من Creditors ومن الملاك.')],
 [e('An owner invests $30,000 cash in exchange for common stock.',[['Cash',30000,'Dr'],['Common Stock',30000,'Cr']],'Cash Asset زاد فيزيد يسار. Common Stock حقوق ملاك زادت فتزيد يمين.',['Revenue','Supplies']),
  m('You delivered the service today but have not been paid yet. What do you record?','Dr Accounts Receivable, Cr Service Revenue','Dr Cash, Cr Service Revenue','Nothing until cash is received','سجلي Revenue اليوم سواء قبضتي أو لا. Earn ≠ Collect.')],
 [n('Revenues are $8,150 and expenses are $4,365. What is net income ($)?',3785,'Net income = Revenues − Expenses = 8,150 − 4,365 = 3,785.'),
  m('Ending Retained Earnings equals…','Beginning RE + Net income − Dividends','Beginning RE + Revenues','Net income + Dividends','ننقل الربح لقائمة RE وننقص Dividends.')],
 [m('Which report is the annual report filed by a public company with the SEC?','Form 10-K','Form 10-Q','Form 8-K','10-K سنوي و10-Q ربع سنوي.'),
  m('Which statement reports a single date rather than a period?','Balance Sheet','Income Statement','Statement of Cash Flows','Balance Sheet لقطة بتاريخ محدد، والباقي تغطي فترة.')]
],
// ---- Chapter 2
[
 [m('What is the first step after receiving a source document?','Identify the accounts affected','Post to the ledger','Prepare the financial statements','المستند هو الدليل. منه نحدد الحسابات ثم نحلل ونسجل ونرحّل.'),
  m('Cash increases because you received money. Which side?','Debit','Credit','It depends on the supplier','Assets تزيد يسار.')],
 [m('Which side is the Debit and which is the Credit?','Debit = left, Credit = right','Debit = right, Credit = left','Both are on the right','اليسار Debit واليمين Credit.'),
  m('Why does a Debit not always mean an increase?','The effect depends on the account type','Debit always means a decrease','Debit applies only to assets','Debit يزيد Assets و Expenses ويقلل Liabilities و Revenues.')],
 [n('The Cash account has Debits of $900 and Credits of $300. What is the balance (Dr, $)?',600,'900 − 300 = 600 Dr.'),
  m('Which is the correct format of a journal entry?','Date, Debit, indented Credit, then explanation','Credit first, then Debit','Explanation first','نكتب Debit أول، وتحته Credit بمسافة، وبعدها شرح مختصر.')],
 [e('Purchased supplies for $500 cash.',[['Supplies',500,'Dr'],['Cash',500,'Cr']],'Asset الجديد Dr وCash ينقص Cr. المستلزمات Asset لين نستهلكها.',['Supplies Expense','Accounts Payable']),
  e('Paid this month\'s rent of $1,200 in cash.',[['Rent Expense',1200,'Dr'],['Cash',1200,'Cr']],'الإيجار المستهلك Expense يزيد Dr وCash ينقص Cr.',['Prepaid Rent','Service Revenue'])],
 [e('One invoice: consulting $1,600 and equipment rental $300, both on account.',[['Accounts Receivable',1900,'Dr'],['Consulting Revenue',1600,'Cr'],['Rent Revenue',300,'Cr']],'حقك كامل في A/R Debit، وبالمقابل سطرين Credit بحسب مصدر الدخل.',['Cash']),
  m('A journal entry with three or more accounts is called…','A compound entry','An adjusting entry','A closing entry','Compound entry.')],
 [e('Received $3,000 in advance from a client before doing the work.',[['Cash',3000,'Dr'],['Unearned Revenue',3000,'Cr']],'دخول الفلوس لحاله ما يعني ربح. صار عليك Liability بتقديم الخدمة.',['Service Revenue','Accounts Receivable']),
  n('A $2,400 insurance policy covers 24 months. How much is one month ($)?',100,'2,400 ÷ 24 = 100.')],
 [m('The trial balance is balanced. This means…','Total debits equal total credits, but a missing transaction may still go unnoticed','All accounts are 100% correct','There are no errors at all','التساوي ما يكشف عملية منسية كاملة.'),
  n('Net income is $3,395, dividends $200, beginning RE is zero. Ending Retained Earnings ($)?',3195,'0 + 3,395 − 200 = 3,195.')]
],
// ---- Chapter 3
[
 [m('Cash basis records at… and accrual basis records at…','Cash received/paid; when earned/incurred','When earned; when cash moves','They are the same','النقدي يتبع الفلوس، والاستحقاق يتبع الأداء.'),
  m('A calendar year ends in…','December','June','Any month the owner picks','Calendar Year ينتهي في ديسمبر. Fiscal Year يختاره المشروع.')],
 [e('One month after paying $2,400 for 24 months of insurance, record the amount used.',[['Insurance Expense',100,'Dr'],['Prepaid Insurance',100,'Cr']],'نسجل بس الجزء المستخدم ونبقي الباقي Asset.',['Cash','Insurance Payable']),
  n('Supplies available were $9,720 and a count shows $8,670 left. Supplies used ($)?',1050,'9,720 − 8,670 = 1,050.')],
 [e('Of the $3,000 received in advance, $250 was earned after 5 days of service.',[['Unearned Revenue',250,'Dr'],['Service Revenue',250,'Cr']],'ينقص Liability ويزيد Revenue المكتسب. Cash ما يتحرك.',['Cash','Accounts Receivable']),
  e('The team worked 3 days at $70 per day and has not been paid yet.',[['Salaries Expense',210,'Dr'],['Salaries Payable',210,'Cr']],'Expense يخص الشهر و Liability علينا.',['Cash','Prepaid Salaries'])],
 [m('A typical adjusting entry affects Cash?','Never: no adjusting entry touches Cash','Always','Sometimes it increases','التسوية تربط الأرصدة بالواقع، ما فيها حركة نقد.'),
  n('An account has $1,000 Dr and an adjustment adds $200 on the same side. Adjusted balance ($)?',1200,'نفس الجانب نجمع: 1,000 + 200.')],
 [m('Which is a temporary (nominal) account?','Rent Expense','Cash','Retained Earnings','المؤقتة: Revenues و Expenses و Dividends.'),
  m('After closing, Dividends are transferred to…','Retained Earnings directly','Income Summary','Service Revenue','Dividends تتخطى Income Summary: Dr RE وCr Dividends.')],
 [e('Close Service Revenue of $5,000 to Income Summary.',[['Service Revenue',5000,'Dr'],['Income Summary',5000,'Cr']],'نصفّر Revenue بالـ Debit ونحوله للملخص.',['Retained Earnings','Cash']),
  e('Close net income of $1,800 to Retained Earnings.',[['Income Summary',1800,'Dr'],['Retained Earnings',1800,'Cr']],'الربح يرفع RE فنزيده Credit.',['Dividends','Service Revenue'])],
 [m('The last trial balance in the cycle is the…','Post-closing trial balance','Adjusted trial balance','Unadjusted trial balance','Post-closing trial balance.'),
  m('A post-closing trial balance contains…','Permanent accounts only','Revenues and expenses','Dividends','لو شفتي Rent Expense فيه راجعي قيد الإقفال.')],
 [m('The cutoff between current and non-current is…','The longer of one year or the operating cycle','One month','Three years','هذا هو الـ cutoff.'),
  m('The portion of a long-term loan due within the next year is classified as…','A current liability','A long-term liability','Equity','نفصل الجزء القريب ونحطه متداول.')]
],
// ---- Chapter 4
[
 [m('Unlike a service company, a merchandiser deducts first…','Cost of Goods Sold','Rent expense','Salaries expense','Sales − COGS = Gross Profit.'),
  n('Sales are $500 and cost of goods sold is $300. Gross profit ($)?',200,'500 − 300 = 200.')],
 [e('Bought merchandise for $600 cash (perpetual system).',[['Merchandise Inventory',600,'Dr'],['Cash',600,'Cr']],'في المستمر الشراء يرفع Inventory مباشرة.',['Purchases','Cost of Goods Sold']),
  n('Invoice $1,000, terms 2/10, n/30. You pay on day 8. How much do you pay ($)?',980,'خصم 2% = 20 فتدفعين 980.')],
 [m('FOB Shipping Point: the freight cost is paid by…','The buyer, and added to inventory','The seller','Nobody','الملكية تنتقل عند الخروج والمشتري يحمّل الشحن.'),
  e('Cash sale of $500 with a cost of $300 (perpetual). Record the FIRST entry.',[['Cash',500,'Dr'],['Sales Revenue',500,'Cr']],'أول نثبت حقنا بسعر البيع، والتالي نحرك التكلفة.',['Cost of Goods Sold','Merchandise Inventory'])],
 [m('Sales Returns and Allowances is…','A contra-revenue account with a debit balance','An expense','An asset','حسابات عكس Revenue طبيعتها Dr.'),
  e('Record the cost side of a $300-cost sale (perpetual).',[['Cost of Goods Sold',300,'Dr'],['Merchandise Inventory',300,'Cr']],'اللي بعتيه تكلفته تصير Expense.',['Sales Revenue','Cash'])],
 [n('Net sales are $1,400 and COGS is $900. Gross profit ($)?',500,'1,400 − 900 = 500.'),
  m('Gross profit minus operating expenses equals…','Operating income','Net sales','COGS','هذي درجة من سلّم الأرباح.')],
 [m('In a periodic system, a purchase is recorded as a debit to…','Purchases','Merchandise Inventory','Cost of Goods Sold','بالدوري نستخدم حساب Purchases.'),
  m('Which system updates the inventory balance with every sale and purchase?','Perpetual','Periodic','Both','الدوري يحسب بالجرد في النهاية.')],
 [m('When closing in a periodic system, we debit Income Summary for…','Beginning inventory and purchases','Only revenues','Nothing: inventory is not affected','أول المدة والمشتريات والشحن Dr على Income Summary.'),
  m('Purchase returns and allowances are closed…','On the credit side','On the debit side','They are not closed','هذي تنقص تكلفة المشتريات فتجي Cr.')],
 [n('Invoice $500 with a 2% discount. Under the net method, inventory is recorded at ($)?',490,'500 − 10 = 490.'),
  n('You pay a $500 invoice within the 2% discount period. Cash paid ($)?',490,'الخصم 10 والدفع 490.')]
],
// ---- Chapter 5
[
 [m('Goods in transit, FOB shipping point, already belong to you. Do you count them in inventory?','Yes','No','Only after they arrive','عدّي اللي تملكينه حتى لو بالطريق.'),
  m('Goods on consignment at a dealer are counted in the inventory of the…','Consignor (the owner)','Consignee (the dealer)','Neither','الأمانة تبقى لصاحبها.')],
 [m('Specific identification suits…','Unique, high-value items such as jewelry','Grain','Nails','نتبع رقم كل قطعة.'),
  m('Cost of goods sold under specific identification is…','The actual cost of the units sold','The average cost','Always the oldest cost','نجمع تكلفة القطع اللي انباعت.')],
 [n('5 units at $10, then 5 units at $14. You sell 8 units using FIFO. COGS ($)?',92,'5×10 + 3×14 = 50 + 42 = 92.'),
  n('Same purchases. FIFO ending inventory after selling 8 units ($)?',28,'بقي 2 من الدفعة الثانية: 2×14 = 28.')],
 [n('Same purchases. LIFO COGS for 8 units ($)?',100,'5×14 + 3×10 = 70 + 30 = 100.'),
  n('Weighted-average cost per unit: 5 units at $10 and 5 units at $14 ($)?',12,'120 ÷ 10 = 12.')],
 [m('Inventory turnover =','COGS ÷ average inventory','Sales ÷ COGS','Inventory ÷ COGS','نستخدم متوسط أول وآخر المدة.'),
  n('Inventory cost is $450 and market is $400. Under lower of cost or market it is reported at ($)?',400,'الأقل بين التكلفة والسوق.')],
 [m('Under a periodic FIFO system, we calculate on…','The whole period','Each sale separately','The last day only','الدوري نشتغل على الفترة كاملة.'),
  m('Under periodic FIFO, ending inventory consists of…','The most recent purchases','The oldest purchases','The average','الأقدم يتباع أول فيبقى الأحدث.')],
 [m('Under periodic LIFO, ending inventory consists of…','The oldest purchases','The most recent purchases','The average','الأحدث يتباع أول فيبقى الأقدم.'),
  n('Goods available: $5,990 for 55 units. Periodic weighted-average cost per unit ($, nearest dollar)?',109,'5,990 ÷ 55 ≈ 108.91.',1)]
],
// ---- Chapter 6
[
 [m('Why do we separate the cashier from the accountant?','It reduces errors and fraud','It saves salaries','It speeds up sales','Separation of duties.'),
  m('Pre-numbered documents help to…','Detect missing documents and keep evidence','Increase sales','Reduce taxes','الرقم المتسلسل يكشف الناقص.')],
 [m('The fraud triangle: pressure, opportunity and…','Rationalization','Wealth','Fear','Pressure • Opportunity • Rationalization.'),
  m('Internal control mainly reduces…','Opportunity','Pressure','Rationalization','الرقابة تقلل الفرصة ولا تمنع التواطؤ كليًا.')],
 [n('The register should hold $625 but the count is $621. What is the shortage ($)?',4,'625 − 621 = 4.'),
  m('A cash shortage is recorded in…','Cash Short and Over (debit)','Service Revenue','Cash only','العجز Expense يزيد Dr.')],
 [m('Who should open the mail?','Two employees, with a list of receipts','The cashier alone','The accountant alone','عشان ما يتلاعب واحد.'),
  m('Cash received by mail goes to…','The cashier for deposit','The accountant','The manager only','نسخة للتسجيل ونسخة للمطابقة والنقد للإيداع.')],
 [n('The petty cash fund is $100: $24 cash left and $76 receipts. Replenishment amount ($)?',76,'نعوّض Expense 76.'),
  e('Establish a $200 petty cash fund with a check.',[['Petty Cash',200,'Dr'],['Cash',200,'Cr']],'Asset بـAsset.',['Supplies Expense','Cash Short and Over'])],
 [m('In a bank reconciliation, deposits in transit are…','Added to the bank balance','Added to the book balance','Ignored','من جهة البنك نزيد الإيداعات ونقص الشيكات المعلقة.'),
  m('Bank service charges are deducted from the…','Book balance','Bank balance','Both','الرسوم تظهر عند البنك أول، فندخلها في دفاترنا.')],
 [m('After a voucher is paid we…','Mark it Paid so it cannot be paid twice','Pay it again next month','File it without a mark','عشان ما ينصرف مرتين.'),
  m('Before paying, we verify…','The purchase order, invoice and receiving report','The invoice only','Nothing','طابقي المستندات قبل أي دفع.')]
],
// ---- Chapter 7
[
 [e('Credit sale of $2,000 to a customer.',[['Accounts Receivable',2000,'Dr'],['Sales Revenue',2000,'Cr']],'حقك على العميلة Asset يزيد Dr و Sales Cr.',['Cash','Bad Debts Expense']),
  m('The total of the subsidiary ledger must equal…','The Accounts Receivable control account','Cash','Sales','Subsidiary ledger = control account.')],
 [n('A $500 sale on a credit card with a 2% fee, settled immediately. Cash received ($)?',490,'الرسوم 10 فيجي Cash 490.'),
  e('Direct write-off of a $300 account that will not pay.',[['Bad Debts Expense',300,'Dr'],['Accounts Receivable',300,'Cr']],'في الشطب المباشر ننقل لـExpense وقت التأكد.',['Allowance for Doubtful Accounts','Cash'])],
 [e('Estimate bad debts of $400 (allowance method).',[['Bad Debts Expense',400,'Dr'],['Allowance for Doubtful Accounts',400,'Cr']],'نقدّر الخسارة في فترة البيع.',['Accounts Receivable','Cash']),
  m('A write-off under the allowance method (Dr Allowance, Cr A/R) makes Net Realizable Value…','Stay the same','Decrease','Increase','ينقص الاثنين بالتساوي فالصافي ما يتغير.')],
 [m('A customer pays after being written off. What is the first step?','Reverse the write-off (Dr A/R, Cr Allowance)','Record Cash directly','Do nothing','نرجّع الحساب أول وبعدها التحصيل.'),
  m('In an aging schedule, each age group is multiplied by…','Its own estimated uncollectible rate','The same rate for all','Zero','كل ما تأخر العميل زادت النسبة.')],
 [m('The percentage-of-sales method determines…','Bad debts expense directly','The ending balance of the allowance','Interest','تركز على Income Statement.'),
  m('The percentage-of-receivables (aging) method determines…','The target balance of the allowance','Sales','Interest only','تركز على Balance Sheet.')],
 [n('Factor $20,000 of receivables with a 4% fee. Cash received ($)?',19200,'الرسوم 800 فيجي 19,200.'),
  m('Pledging receivables means…','Using them as collateral for a loan while you keep them','Selling them outright','Cancelling them','الفرق بين Factoring وPledging.')]
],
// ---- Chapter 8
[
 [m('Which cost is included in the cost of a machine?','Purchase price, freight, installation and testing','Routine maintenance','Administrative salaries','كل ما يوصلها للحالة والمكان المناسبين.'),
  m('Ordinary repairs and maintenance are recorded as…','Expense','Capitalized cost','Asset','التحسين اللي يزيد العمر يُرسمل.')],
 [n('A machine costs $10,000, salvage $1,000, life 5 years. Straight-line annual depreciation ($)?',1800,'(10,000 − 1,000) ÷ 5 = 1,800.'),
  m('Is land depreciated?','Generally no','Yes','Only for half a year','الأرض ما تستهلك عادة. المواقف والسياج تُهلك.')],
 [n('Depreciable cost $9,000, 90,000 units expected, 20,000 produced. Units-of-activity depreciation ($)?',2000,'9,000 ÷ 90,000 × 20,000 = 2,000.'),
  n('Double-declining-balance: cost $10,000, straight-line rate 20%. Year-1 depreciation ($)?',4000,'نسبة مضاعفة 40% × 10,000 = 4,000.')],
 [m('On disposal we remove the asset cost with a… and the accumulated depreciation with a…','Credit; Debit','Debit; Credit','Credit; Credit','Asset ينقص Cr والمجمع يتصفّر Dr.'),
  n('Cost $10,000, accumulated depreciation $8,200, sold for $2,500. Gain on disposal ($)?',700,'القيمة الدفترية 1,800 والبيع 2,500 فالمكسب 700.')],
 [m('Depletion of a mine allocates cost over…','The units expected to be extracted','The years','The area','نضرب بالمستخرج.'),
  n('Depletable cost $90,000, 30,000 tons expected, 5,000 tons extracted. Depletion ($)?',15000,'90,000 ÷ 30,000 × 5,000 = 15,000.')],
 [m('Limited-life intangible assets are amortized over…','Their useful life, not exceeding the legal life','One year','They are never amortized','Amortization.'),
  m('Patents, trademarks and franchises are examples of…','Intangible assets','Land','Inventory','حقوق بلا جسم.')],
 [m('Goodwill is recorded when…','A business is purchased for more than the fair value of its net assets','A company builds its own reputation','Land is sold','Goodwill تظهر عند الشراء فقط.'),
  m('Internally generated goodwill is…','Not recorded','Recorded at cost','Depreciated','ما نسجل سمعتنا اللي بنيناها.')]
],
// ---- Chapter 9
[
 [m('A current liability is due within…','One year or the operating cycle, whichever is longer','Five years','Two days','هذا حد المتداول.'),
  m('A liability arises from…','A past event requiring settlement','A future intention','An expected profit','لازم يكون الحدث صار.')],
 [n('Sales including 5% sales tax total $210. Net sales ($)?',200,'210 ÷ 1.05 = 200 والضريبة 10.'),
  m('Sales tax collected from customers is…','A liability owed to the government','Revenue','An expense','نحصلها لحساب الجهة.')],
 [n('$500 note at 12% for 60 days (360-day year). Interest ($)?',10,'500 × 12% × 60/360 = 10.'),
  e('Replace a $1,000 account payable with a written note.',[['Accounts Payable',1000,'Dr'],['Notes Payable',1000,'Cr']],'ينقص A/P ويزيد Notes Payable.',['Cash','Interest Expense'])],
 [n('A $2,000 note at 12% runs 60 days; 15 days fall in the first year. Interest for that year ($)?',10,'2,000 × 12% × 15/360 = 10.'),
  e('Record $10 of accrued interest at year-end.',[['Interest Expense',10,'Dr'],['Interest Payable',10,'Cr']],'Expense يخص السنة و Liability علينا.',['Cash','Notes Payable'])]
]
]

// Concept maps: nodes [id, arabic, english, layer, note#], edges [from, to, label], hide = ids to fill in.
const CMAPS=[
{n:[['a','المحاسبة','Accounting',0,1],['u','المستخدمون','Users',1,2],['g','المعايير','GAAP',1,3],['c','التكلفة التاريخية','Historical Cost',1,5],['s','الافتراضات','Assumptions',2,7],['q','Assets = L + E','Equation',2,9],['t','القوائم','Statements',3,14],['i','Net income','Net income',4,14],['r','Retained Earnings','Retained earnings',5,15]],
 e:[['a','u','يخدم'],['a','g','تحكمها'],['a','c','تقيس بـ'],['g','s','تفترض'],['c','q','تغذّي'],['q','t','تظهر في'],['t','i','تنتج'],['i','r','يضاف إلى']],hide:['g','q','i']},
{n:[['d','المستند','Source document',0,17],['j','General Journal','General Journal',1,24],['dr','Dr','Debit (left)',2,21],['cr','Cr','Credit (right)',2,21],['l','General Ledger','Ledger',3,20],['tb','Trial Balance','Trial balance',4,32],['f','القوائم','Statements',5,33]],
 e:[['d','j','يُسجَّل في'],['j','dr','طرف'],['j','cr','طرف'],['dr','l','يُرحَّل'],['cr','l','يُرحَّل'],['l','tb','تُجمع الأرصدة'],['tb','f','تبني']],hide:['dr','l','tb']},
{n:[['a','التسويات','Adjustments',0,35],['de','مؤجّل','Deferral',1,35],['ac','مستحق','Accrual',1,35],['p','تأمين مدفوع مقدّمًا','Prepaid',2,36],['u','Revenue غير مكتسب','Unearned',2,39],['dp','Depreciation','Depreciation',2,38],['x','Expense مستحق','Accrued expense',2,40],['rv','Revenue مستحق','Accrued revenue',2,42],['at','ميزان معدّل','Adjusted TB',3,43],['c','الإقفال','Closing',4,46]],
 e:[['a','de','الفلوس سبقت الأداء'],['a','ac','الأداء سبق الفلوس'],['de','p','Asset يُستهلك'],['de','u','Liability يُكتسب'],['de','dp','توزيع تكلفة'],['ac','x','Dr Expense'],['ac','rv','Cr Revenue'],['p','at','يدخل'],['u','at','يدخل'],['dp','at','يدخل'],['x','at','يدخل'],['rv','at','يدخل'],['at','c','بعدها']],hide:['p','x','at']},
{n:[['m','المتجر','Merchandiser',0,54],['p','الشراء','Purchases',1,56],['s','البيع','Sales',1,60],['dc','خصم 2/10','Purchase discount',2,56],['sh','الشحن FOB','Shipping',2,58],['sd','خصم ومردود Sales','Sales discount',2,60],['n','صافي Sales','Net sales',3,62],['cg','تكلفة المباع','COGS',3,54],['g','Gross profit','Gross profit',4,62]],
 e:[['m','p','يشتري'],['m','s','يبيع'],['p','dc','ينقصه'],['p','sh','يزيده'],['s','sd','ينقصه'],['sd','n','يعطي'],['s','n','يعطي'],['dc','cg','تدخل'],['sh','cg','تدخل'],['n','g','ناقص'],['cg','g','ناقص']],hide:['dc','n','g']},
{n:[['i','Inventory','Inventory',0,70],['o','الملكية','Ownership',1,70],['c','طرق التكلفة','Cost methods',1,73],['si','تحديد فعلي','Specific ID',2,71],['fi','الأقدم أول','FIFO',2,73],['li','الأحدث أول','LIFO',2,74],['wa','المتوسط','Weighted avg',2,74],['sy','مستمر أو دوري','System',3,76],['t','دوران Inventory','Turnover',4,75],['l','أقل من التكلفة والسوق','LCM',4,75]],
 e:[['i','o','نعدّ ما نملك'],['i','c','نوزّع التكلفة'],['c','si','قطعة بقطعة'],['c','fi','الأقدم'],['c','li','الأحدث'],['c','wa','متوسط'],['fi','sy','تُطبّق'],['li','sy','تُطبّق'],['wa','sy','تُطبّق'],['sy','t','نقيس'],['sy','l','نقيّم']],hide:['fi','sy','l']},
{n:[['ic','الرقابة الداخلية','Internal control',0,78],['sp','فصل المهام','Separation',1,78],['sf','حماية Assets','Safeguards',1,80],['rg','الدرج والكاش','Register',2,82],['ck','الشيك','Check',2,84],['pt','الصندوق الصغير','Petty cash',2,85],['bk','مطابقة البنك','Bank rec',3,87],['vc','نظام السند','Voucher',3,89]],
 e:[['ic','sp','أساس'],['ic','sf','تتضمن'],['sp','rg','يحمي'],['sp','ck','يحمي'],['sf','pt','عهدة'],['ck','bk','يطابق'],['pt','vc','مدعوم بـ']],hide:['sp','pt','bk']},
{n:[['ar','Accounts Receivable','Receivables',0,90],['sb','سجل العميل','Subsidiary ledger',1,90],['cd','بيع بالبطاقة','Card sale',1,91],['dw','شطب مباشر','Direct write-off',2,91],['al','Allowance الخسارة','Allowance',2,92],['ag','Aging','Aging',3,93],['pc','% من Sales','% of sales',3,94],['fc','بيع أو رهن','Factor / Pledge',4,95]],
 e:[['ar','sb','يُفصَّل في'],['ar','cd','يتحصل عبر'],['sb','dw','تعثّر مؤكد'],['sb','al','تقدير مسبق'],['al','ag','طريقة'],['al','pc','طريقة'],['ag','fc','لسيولة'],['pc','fc','لسيولة']],hide:['al','ag','fc']},
{n:[['pp','Assets الثابتة','Plant assets',0,96],['ct','التكلفة','Cost',1,96],['ld','الأرض','Land',1,98],['dp','Depreciation','Depreciation',2,99],['sl','القسط الثابت','Straight-line',3,99],['up','وحدات الإنتاج','Units',3,101],['dd','المتناقص المضاعف','DDB',3,101],['ds','البيع والاستبعاد','Disposal',4,102],['nr','الموارد والحقوق','Resources',4,103]],
 e:[['pp','ct','تبدأ بـ'],['pp','ld','منها'],['ct','dp','توزَّع'],['ld','dp','ما تُهلك'],['dp','sl','طريقة'],['dp','up','طريقة'],['dp','dd','طريقة'],['sl','ds','حتى التصرف'],['up','ds','حتى التصرف'],['dd','ds','حتى التصرف'],['pp','nr','عائلة']],hide:['dp','up','ds']},
{n:[['l','Liabilities','Liabilities',0,105],['cu','متداولة','Current',1,105],['ap','موردون','A/P',1,106],['tx','ضريبة Sales','Sales tax',2,106],['un','مقدم عميل','Unearned',2,106],['np','أوراق دفع','Notes payable',2,107],['it','الفائدة','Interest',3,107],['ip','فائدة مستحقة','Interest payable',4,108]],
 e:[['l','cu','تُقاس'],['cu','ap','منها'],['cu','tx','منها'],['cu','un','منها'],['ap','np','تتحول إلى'],['np','it','تحمل'],['it','ip','توزَّع بين سنتين']],hide:['cu','np','ip']}
]

window.LD={ISLANDS,QZ,CMAPS}
})()
