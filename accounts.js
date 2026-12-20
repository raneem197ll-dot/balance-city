const chapters=['Foundations','Transactions','Adjustments','Merchandising','Inventory','Cash Control','Receivables','Plant Assets','Liabilities'],pages=[1,17,34,54,70,78,90,96,105,109]
const cash='Cash',ar='Accounts Receivable',ap='Accounts Payable',sp='Salaries Payable',inv='Merchandise Inventory',allow='Allowance for Doubtful Accounts',note='Notes Payable'
const groups={Assets:[cash,ar,allow,'Supplies','Prepaid Insurance',inv,'Land','Equipment','Accumulated Depreciation'],Liabilities:[ap,'Unearned Revenue',sp,note,'Interest Payable','Sales Tax Payable'],Equity:['Common Stock'],Income:['Service Revenue','Sales Revenue','Sales Returns'],Expenses:['Salaries Expense','Insurance Expense','Supplies Expense','COGS','Bad Debts Expense','Depreciation Expense','Interest Expense']}
const accounts=Object.values(groups).flat().sort()
const at=[8,0,0,1,9,0,8,0,4,0,1,1,2,2,0,2,0,4,1,3,4,4,8,3,3,3,0,4,4,4,4,4,4,3,4,5,5,3,5,8,5,6,6,6,0,6,6,8,7,0,7,7,7,7,7,7,7,1,8,3,6,8,1,8]
const steps=[]
function add(id,ch,place,title,ar,en,tx,hint,npc=-1){steps.push({id,ch,place,title,ar,en,tx,hint,npc,ex:hint})}
for(let m of story){
 let i=m.id;m.place=at[i];m.npc=[9,14,15,23,24,25,41,46].includes(i)?14:[7,16,35,48,52].includes(i)?15:[8,20,21,22,28,60].includes(i)?16:-1
 if(i===9){add('service',2,2,'أول عميلة عندك','جود طلبت تصوير منتجاتها بـ $300. سلّمنا الصور اليوم، وبتحوّل لنا بكرة.','Photo service completed on account, $300.',[[ar,300],['Service Revenue',-300]],'الخدمة تمت، فزيدي Accounts Receivable و Service Revenue. ما استلمنا Cash للحين.',14);m.tx=[[cash,300],[ar,-300]];m.ar='جود حوّلت الـ $300 حقت التصوير. لو سجلنا Revenue مرتين، جود بتطلب جلسة ثانية مجانًا.'}
 if(i===15){m.ar='سلّمنا صور الطلب اللي دفعه العميل مقدمًا بـ $400. الحين استحقينا المبلغ.';m.tx[1][0]='Service Revenue';m.ex='Dr Unearned Revenue 400 / Cr Service Revenue 400.'}
 if(i===17)m.tx=[['Supplies Expense',320],['Supplies',-320]]
 if(i===23||i===24||i===25)m.ar=m.ar.split('مرري')[0]
 if(i===41){m.ar='فيصل أخذ بضاعة بـ $700 على الحساب. تكلفتها علينا $250. سجّلي البيع وخروج البضاعة.';m.en='Credit sale $700. Merchandise cost $250. Perpetual inventory.';m.hint='أول قيد للفاتورة، والثاني يطلع التكلفة من Inventory.';m.ex='Dr Accounts Receivable 700 / Cr Sales Revenue 700. Dr COGS 250 / Cr Merchandise Inventory 250.'}
 if(i===45){add('reserve',7,1,'تقدير الديون','تقرير Aging يقدّر إن $100 من رصيد عملائنا ما يرجع. ما عندنا Allowance سابق.','Aging estimate $100. No existing allowance.',[['Bad Debts Expense',100],[allow,-100]],'زيدي Bad Debts Expense وارفعي Allowance. لا تخفضين حساب شخص بعينه للحين.');m.tx=[[allow,100],[ar,-100]]}
 if(i===46)m.tx=[[ar,100],[allow,-100],[cash,100],[ar,-100]]
 if(i===50)add('machine',8,7,'ركّبي آلة التغليف','اشترينا آلة مستعملة بـ $1,600 ودفعنا $200 لتركيبها نقدًا. ركّبيها وشغّلي الخط.','Machine $1,600 + necessary installation $200. Paid in cash.',[['Equipment',1800],[cash,-1800]],'كل تكلفة ضرورية عشان تشتغل الآلة تضاف إلى Equipment.',15)
 if(i===59){m.tx=[[cash,210],['Service Revenue',-200],['Sales Tax Payable',-10]];m.ar='عميل دفع لنا سعر خدمة تغليف $200 وفوقها 5% Sales Tax. كم حق الضريبة؟';m.en='Cash service sale $200 plus 5% sales tax.';m.npc=14}
 if(i===60)m.tx=[[ap,500],[note,-500]]
 if(i===61)m.tx=[['Interest Expense',10],['Interest Payable',-10]]
 steps.push(m)
 if(i===16)add('payroll',3,8,'يوم الرواتب','وصل يوم التحويل! نواف واقف عند البنك، يبغى الـ $250 اللي سجلناها له.','Pay the $250 salary accrued earlier.',[[sp,250],[cash,-250]],'Expense تسجّل يوم اشتغل نواف. اليوم ينقص Salaries Payable وينقص Cash.',15)
 if(i===24)add('collect',4,6,'حصّلي قيمة الطلب','رجع العميل يحوّل الـ $300 حقت الطلب الآجل. طابقيها مع حسابه.','Collect the outstanding $300 trade receivable.',[[cash,300],[ar,-300]],'زيدي Cash وخفّضي Accounts Receivable. البيع تسجل قبل.',14)
 if(i===56)add('depr',8,7,'نهاية سنة الإنتاج','الآلة اللي كلّفتنا $1,800 لها 4 سنوات خدمة وقيمتها النهائية $200. سجلي أول سنة كاملة بطريقة Straight-line.','Machine cost $1,800. Salvage $200. Four years.',[['Depreciation Expense',400],['Accumulated Depreciation',-400]],'($1,800 − $200) ÷ 4. خلي Equipment بتكلفتها وسجّلي المقابل في Accumulated Depreciation.')
 if(i===61)add('settle',9,8,'سددي السند','انتهت مدة سند المورد. حوّلي له Asset الـ $500 ومعاه $10 فائدة سجّلناها قبل شوي.','Settle $500 principal and $10 of accrued interest.',[[note,500],['Interest Payable',10],[cash,-510]],'اقفلي الجزء المستحق من Notes Payable ومعه Interest Payable. مجموعهم يطلع من Cash.',16)
}
steps.forEach((s,i)=>{s.level=steps.slice(0,i+1).filter(x=>x.ch===s.ch).length})
const sum=v=>v.reduce((a,b)=>a+b,0)
function finance(journal){
 const bal=Object.fromEntries(accounts.map(a=>[a,0]))
 for(let record of journal)for(let [a,n]of record.tx)bal[a]+=n
 const total=group=>sum(groups[group].map(a=>bal[a])),A=total('Assets'),L=-total('Liabilities'),R=-total('Income'),E=total('Expenses'),NI=R-E,Q=-total('Equity')+NI
 return {bal,A,L,R,E,NI,Q}
}
function validPost(expected,entry,pair=expected.length===4){
 if(entry.length!==expected.length||entry.some(([a,n])=>!a||!Number.isFinite(n)||n===0))return false
 function match(a,b){let eq=x=>JSON.stringify(x.slice().sort((i,j)=>i[0].localeCompare(j[0])||i[1]-j[1]));return eq(a)===eq(b)}
 if(pair)return match(expected.slice(0,2),entry.slice(0,2))&&match(expected.slice(2),entry.slice(2))
 return match(expected,entry)
}
