// Fictional trading papers. Keep internal cost data off the customer copy.
const paperKinds={
 INV:'Invoice',REC:'Receipt',PAY:'Payment voucher',CR:'Credit memo',ORD:'Order confirmation',BNK:'Bank advice',MEM:'Internal memo',ADJ:'Adjustment',CNT:'Count sheet',SAL:'Payroll',NTE:'Promissory note',DLV:'Delivery note',REF:'Refund receipt',DB:'Debit memo',WKS:'Workpaper',TAX:'Tax remittance',APP:'Appraisal',POS:'Cash sale',PO:'Purchase order',DEP:'Deposit receipt',SHP:'Freight bill',DUE:'Remittance advice'
}
function paperName(d){
 if(d.term.includes('mada')||d.term==='Bank card'){
  if(d.k==='POS')return 'Card sale'
  if(d.k==='REF')return 'Card refund'
 }
 return paperKinds[d.k]
}
function sourcePaper(m,posted=false,custom={}){
 const id=m.id,idx=m.demo?steps.findIndex(x=>x.id===23):steps.indexOf(m),biz=custom.biz||brand()+' Studio',set=custom.set||product(),j='Joud Perfumes',f='Faisal Events',v='M. Paper Co.',bank='City Bank',team='Finance Office',clerk='Nawaf',buyer=m.npc===14&&m.ch===4||id==='f7-6'?'Joud Perfumes':speakerOf(m)===17?'Faisal Events':'Market Client'
 const sid=custom.sid??(state.shifts+1)
 const ver=custom.ver||season.active?.factor||1
 let seq=m.final?'F'+m.ch+'-'+String(m.level).padStart(2,'0')+'-'+ver:idx<0?'S'+String(sid).padStart(3,'0'):String(idx+1).padStart(3,'0')

 let ref=(kind,i)=>kind+'-'+String(steps.findIndex(u=>u.id===i)+1).padStart(3,'0')
 let data=m.data||[],a=Array.from(m.en.matchAll(/\$([\d,.]*\d)/g),match=>Number(match[1].replaceAll(',','')))
 const format=(k,from,to,term,rows=[],extra='',rel='',title='Total')=>({k,from,to,term,rows,extra,rel,title})
 const shop=(k,client,term,rows,extra='',rel='')=>format(k,biz,client,term,rows,extra,rel)
 const buy=(term,rows,extra='',rel='')=>format('INV',v,biz,term,rows,extra,rel)
 const memo=(k,party,tag,rows=[],rel='',title='Amount')=>format(k,party,biz,tag,rows,'',rel,title)
 let d
 switch(id){
 case 0:case 6:d=shop('REC','Maha','Equity funding',[['Common stock subscription',1,id===0?10000:3000]]);break
 case 1:d=shop('PAY','Land Office','Cash',[['Studio plot • Lot 04',1,3000]]);break
 case 7:d=format('INV','Nawaf Fit-Out',biz,'Cash',[['Display shelves',2,450],['Service counter',1,900]],'Vendor invoice #001');break
 case 8:d=buy('On account',[['Photo paper · ream',5,60],['Wrapping paper · roll',10,20]]);break
 case 'service':d=shop('INV',j,'On account',[['Product photography',3,100]],'Delivery complete · Payment tomorrow');break
 case 9:d=shop('REC',j,'Transfer received',[['Invoice settlement',1,300]],'',ref('INV','service'));break
 case 12:d=format('REC','Lens Cover',biz,'Prepaid',[['Studio insurance · month',3,200]]);break
 case 13:d=memo('ADJ',team,'Month end',[['Coverage expired · month',1,200]],ref('REC',12));break
 case 14:d=shop('DEP',j,'Advance paid',[['Eid campaign · booking',1,400]],'Session not yet delivered');break
 case 15:d=shop('DLV',j,'Prepaid',[['Eid campaign · delivered',1,400]],'Paid earlier · No new cash',ref('DEP',14));break
 case 16:case 'side1':d=shop('SAL',clerk,'Unpaid',[['Work completed',1,id===16?250:50]]);break
 case 'payroll':case 'side2':d=shop('PAY',clerk,'Salary transfer',[['Accrued salary',1,id==='payroll'?250:Math.abs(m.tx[0][1])]],'',id==='payroll'?ref('SAL',16):'');break
 case 'side0':d=shop('POS',j,'Cash',[['Gift wrapping',1,m.tx[0][1]]]);break
 case 17:d=memo('CNT','Studio Depot','Physical count',[],ref('INV',8));break
 case 20:d=buy('Cash',[['Mini gift sets',4,40],['Deluxe gift sets',4,110]]);break
 case 21:d=buy('2/10, n/30',[['Mini · Batch B',5,40],['Market · Batch B',16,50]],'On account · Discount window starts today');break
 case 22:d=format('DUE',biz,v,'2/10, n/30',[['Batch B · unpaid',1,1000]],posted?'Day 8 · 2% discount $20.00 · Paid $980.00':'Payment on day 8 · Calculate transfer',ref('INV',21),'Invoice face value');break
 case 23:d=shop('POS',j,'Cash',[[set+' · Mini',2,100],[set+' · Deluxe',2,150]],'Cost ticket · 2 × $40 + 2 × $110 = $300');break
 case 24:d=shop('INV',f,'On account',[[set+' · Mini',3,100]],'Cost ticket · 3 × $40 = $120');break
 case 'collect':d=shop('REC',f,'Bank transfer',[['Guest order settlement',1,300]],'',ref('INV',24));break
 case 25:d=shop('REF',j,'Cash refund',[[set+' · Mini',1,100]],'Return to stock · Cost $40',ref('POS',23));break
 case 27:d=format('PO',biz,v,'2% discount',[['Merchandise · lot',1,2000]],'Return $200 · Freight-in $80','','Gross order');break
 case 41:d=shop('INV',f,'On account',[[set+' · Market',5,140]],'Cost ticket · 5 × $50 = $250');break
 case 'reserve':case 45:d=memo('ADJ',team,id===45?'Write-off':'Estimate',[[id===45?'Uncollectible portion':'Estimated default',1,100]],ref('INV',41));break
 case 46:d=shop('REC',f,'Recovery',[['Previously written off',1,100]],'',ref('INV',41));break
 case 49:d=memo('APP','Property Office','Bundle price');break
 case 'machine':d=format('INV','Pack Works',biz,'Cash',[['Packing press · KP4',1,1600],['Required installation',1,200]]);break
 case 'depr':d=memo('ADJ','Asset Register','Year 1',[],ref('INV','machine'));break
 case 58:d=memo('BNK',bank,'Loan proceeds',[['Short-term loan',1,2000]]);break
 case 59:d=shop('POS',j,'Cash + 5% tax',[['Gift wrap',10,20]],'Sales tax · 5% of subtotal');d.tax=5;break
 case 60:d=shop('NTE',v,'60 days · 12%',[['Principal',1,500]],'Replaces unpaid invoice',ref('INV',8));break
 case 61:d=memo('ADJ',team,'Interest · 360 days',[],ref('NTE',60));break
 case 'settle':d=shop('PAY',v,'Maturity',[['Note principal',1,500],['Accrued interest',1,10]],'',ref('NTE',60));break
 case 'f4-5':case 'f4-6':case 'f4-19':d=format('DUE',biz,v,id==='f4-19'?'Net method':'2/10, n/30',[['Merchandise',1,a[0]]],'','','Gross amount');break
 case 'f4-8':d=format('SHP','City Freight',biz,'FOB shipping point',[['Inbound freight',1,a[0]]]);break
 case 'f4-9':case 'f4-10':case 'f4-20':d=shop('INV',buyer,id==='f4-9'?'On account':'2/10, n/30',[['Box set',10,a[0]/10]]);break
 case 'f4-11':d=shop('CR',buyer,'Allowance',[['Price adjustment',1,a[0]]]);break
 case 'f4-12':d=shop('REF',buyer,'Cash refund',[['Goods returned',1,a[0]]]);break
 case 'f4-15':case 'f5-4':case 'f8-2':d=buy(id==='f4-15'?'On account':'List price',[[id==='f8-2'?'Production unit':'Inventory lot',1,a[0]]]);break
 case 'f4-16':d=shop('DB',v,'Purchase return',[['Goods returned',1,a[0]]]);break
 case 'f4-17':case 'f7-4':case 'f9-7':d=shop('POS',buyer,id==='f7-4'?'Bank card':'Cash',[['Market order',1,a[0]]]);if(id==='f9-7')d.tax=5;break
 case 'f7-6':case 'f7-11':d=shop('REC',buyer,'Recovery',[['Collection',1,a[0]]]);break
 case 'f7-19':d=memo('BNK',bank,'Factoring',[['Receivables',1,a[0]]],'','Face value');break
 case 'f8-15':d=shop('POS',buyer,'Cash',[['Used equipment',1,a[2]]]);break
 case 'f9-6':d=shop('SAL',clerk,'Unpaid',[]);break
 case 'f9-9':d=shop('TAX','Tax Office','Cash',[['Tax remitted',1,a[0]]]);break
 case 'f9-10':case 'f9-11':d=shop(id==='f9-10'?'DEP':'DLV',buyer,id==='f9-10'?'Advance paid':'First event',id==='f9-10'?[['Event bundle',1,a[0]]]:[]);break
 case 'f9-13':d=shop('DUE',v,'Split payment',[['Balance payable',1,a[0]]]);break
 case 'f9-14':case 'f9-16':case 'f9-18':case 'f9-20':d=format('NTE',biz,bank,'Loan terms',[['Principal',1,a[0]]],'','','Face value');break
 default:d=memo(m.tx?'ADJ':'WKS',m.final?districts[m.ch][1]:chapters[m.ch-1],m.final?'Final Run':'Ch '+m.ch)
 }
 const gameDate=idx<0?'CH '+m.ch+' / '+(m.final?'CASE '+m.level:'SHIFT '+sid):'CYCLE '+m.ch+' · FILE '+String(m.level).padStart(2,'0')
 const dates={0:'01 Jan',1:'02 Jan',6:'05 Jan',7:'06 Jan',8:'07 Jan',service:'08 Jan',9:'09 Jan',12:'01 Feb',13:'28 Feb',14:'03 Mar',15:'06 Mar',16:'31 Mar',payroll:'01 Apr',17:'01 Apr',20:'03 Apr',21:'04 Apr',22:'12 Apr',23:'13 Apr',24:'14 Apr',collect:'15 Apr',25:'16 Apr',41:'01 Jun',reserve:'30 Jun',45:'03 Jul',46:'04 Jul',machine:'01 Aug',depr:'31 Jul',58:'01 Sep',59:'02 Sep',60:'15 Sep',61:'14 Nov',settle:'14 Nov'}
 const printed=dates[id]?dates[id]+' · Y'+(idx>=steps.findIndex(u=>u.id==='depr')?2:1):gameDate
 const byCard=[7,20,23,25,'machine','side0','f4-17'].includes(id)
 if(byCard){d.term=(id===25?'Refund · ':'')+'mada • 0427 · Instant';if(!d.extra)d.extra='Simulated payment · No fee'}
 const headline=d.k+'-'+(m.demo?'DEMO-':'')+seq
 const net=d.rows.reduce((s,[_,qty,u])=>s+qty*u,0)
 let customer=['POS','INV','REF','CR','DB','REC','DEP','SHP','DLV'].includes(d.k)
 const evidence=d.extra.startsWith('Cost')||d.extra.startsWith('Return to stock')?d.extra:''
 const different=posted||!d.tax||m.id===59&&phase==='post'&&journey()?.stage==='scan'
 let internal=(evidence?evidence+' · ':'')+(m.final||!d.rows.length||[20,21,23,24,25,41,46,'machine','depr'].includes(id)?m.en:'')
 if([23,24,25,41].includes(id))internal=evidence+' · Perpetual inventory'
 if(byCard)internal=(internal?internal+' · ':'')+'Instant settlement → Cash · No fees'
 let detail=evidence?'':d.extra
 if(posted&&id===22)detail='Settlement • Discount $20.00 • Paid $980.00'
 if(id==='f4-5')detail='Return processed '+usd(a[1])+' · Paid on day 8'
 if(id==='f4-10')detail='Collection advice · Day 7'
 if(id==='f4-6')detail='Payment day 14'
 if(id==='f4-19')detail='2% discount missed'
 if(posted&&id===61)detail='Accrued interest $10.00'
 if(posted&&id===17)detail='Supplies used $320.00'
 if(posted&&id==='depr')detail='Annual depreciation $400.00'
 if(posted&&id==='side2'){
 let prev=state.journal.slice(0,custom.before??state.journal.length).reverse().find(z=>z.title==='وردية نواف')
 if(prev)d.rel=archivedDoc(prev)?.headline||''
 }
 let raw={...d,net,seq,headline,gameDate:printed,customer,internal,detail,data,posted,different,practice:!!m.final||!!m.demo||!m.tx,approved:custom.name||state.name}
 return raw
}
function usd(x){return '$'+x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function receipt(d,full=false){
 const {k,term,rows,net,gameDate,headline,from,to,rel,detail,tax,posted}=d
 if((k==='POS'||k==='REF')&&term.includes('mada'))return tillReceipt(d)+(d.internal&&!full?'<aside class="privateNote">INTERNAL ONLY<br><strong>'+escapeText(d.internal)+'</strong></aside>':'')
 const band=['POS','REC','DEP','PAY','REF'].includes(k)?'thermal':k==='INV'?'invoice':'office'
 const mark=k==='SAL'?'UNPAID':k==='DUE'?'REVIEW':k==='PO'?'ORDER':k==='REF'?'REFUNDED':k==='CR'?'CREDIT':k==='DB'?'DEBIT':term==='On account'||term==='2/10, n/30'||term==='Unpaid'?'ON CREDIT':term.includes('mada')||term==='Cash'||['REC','DEP','POS'].includes(k)?'PAID':term==='Advance paid'?'RECEIVED':k==='INV'?'TERMS':'FILE COPY'
 const x=escapeText
 const label=tax?'Subtotal':d.title
 const stamp=(posted?'POSTED':mark)
 const tape=Array.from(headline).map(c=>'<i style="width:'+(1+c.charCodeAt(0)%3)+'px"></i><i style="width:'+(1+c.charCodeAt(0)%2)+'px"></i><i></i>').join('')
 return '<article dir="ltr" class="bill '+band+'"><div class="docCap"><div><b>'+paperName(d)+'</b><span>'+headline+'</span></div><div class="stamp '+(posted?'sealed':'')+'">'+stamp+'</div></div><div class="dateLine">'+gameDate+'<span>USD · '+(d.practice?'PRACTICE':'GAME COPY')+'</span></div><div class="parties"><span>FROM<b dir="auto">'+x(from)+'</b></span><span>TO<b dir="auto">'+x(to)+'</b></span></div><div class="docTerm">'+x(term)+(rel?' · Ref '+rel:'')+'</div>'+
 (rows.length?'<div class="billGrid titles"><b>Item</b><b>Qty</b><b>Rate</b><b>Amount</b></div>'+rows.map(([item,q,p])=>'<div class="billGrid"><span dir="auto">'+x(item)+'</span><span>'+q+'</span><span>'+usd(p)+'</span><b>'+usd(q*p)+'</b></div>').join('')+'<div class="docSum"><span>'+label+'</span><b>'+usd(net)+'</b></div>':'')+
 (tax?'<div class="docSum">Tax '+tax+'%<b>'+(d.different?usd(net*tax/100):'____')+'</b></div><div class="docSum">Total<b>'+(d.different?usd(net*(1+tax/100)):'____')+'</b></div>':'')+
 (detail?'<div class="docTerm">'+x(detail)+'</div>':'')+
 (!rows.length?'<div class="briefEn">'+x(d.internal)+'</div>'+d.data.map(([name,n])=>'<div class="docSum">'+x(name)+'<b>'+x(n)+'</b></div>').join(''):'')+
 '<div class="billFoot"><div><div class="bars" aria-hidden="true">'+tape+'</div>'+headline+'</div><div>'+(posted?'<b class="signature" dir="auto">'+x(d.approved)+'</b>Approved':'BALANCE CITY<br>SIMULATION')+'</div></div></article>'+
 (rows.length&&d.internal&&!full?'<aside class="privateNote">INTERNAL ONLY<br><strong>'+x(d.internal)+'</strong></aside>':'')
}
function sourceSlip(m){
 let d=sourcePaper(m)
 return receipt(d)+'<button class="enlarge" onclick="zoomDocument()">تكبير المستند ↗</button>'
}
function zoomDocument(index=-1){
 let item=state.journal[index],d=index<0?sourcePaper(current()):archivedDoc(item)
 if(!d)return
 let view=$('docview')
 let r=d.rel&&state.journal.findIndex(x=>archivedDoc(x)?.headline===d.rel)
 let linked=index<0?'':state.journal.map((q,i)=>{let child=archivedDoc(q);return child?.rel===d.headline?'<button class="soft" onclick="zoomDocument('+i+')">'+child.headline+' ↗</button>':''}).join('')
 view.innerHTML='<div class="docTools"><button class="soft" onclick="document.getElementById(\'docview\').close()">إغلاق</button>'+(index>=0?'<button class="gold" onclick="window.print()">طباعة المستند</button>':'')+(r!==''&&r>=0?'<button class="soft" onclick="zoomDocument('+r+')">'+d.rel+' ↗</button>':'')+linked+'</div>'+receipt(d,true)+(index>=0?'<div class="bookCopy" dir="ltr">'+journalRows(item.tx)+'</div>':'')
 if(!view.open)view.showModal()
 view.scrollTop=0
}
function archivedDoc(item){
 if(!item)return null
 if(item.doc)return item.doc
 const m=steps[item.index]
 if(m&&m.title===item.title)return sourcePaper(m,true)
 const index=['تغليف الصور','وردية نواف','تحويل الراتب'].indexOf(item.title)
 if(index<0)return null
 let sid=state.journal.slice(0,state.journal.indexOf(item)+1).filter(q=>['تغليف الصور','وردية نواف','تحويل الراتب'].includes(q.title)).length
 return sourcePaper({...item,id:'side'+index,level:'+',en:'Shift settlement'},true,{sid,before:state.journal.indexOf(item)})
}
function docButton(item,i){
 let d=archivedDoc(item)
 return d?'<button class="linkDoc" onclick="zoomDocument('+i+')">'+d.headline+' ↗</button>':''
}
function archiveDocs(list){
 return list.map((a,i)=>{let d=archivedDoc(a);return d?'<button class="fileBill" onclick="zoomDocument('+i+')"><b>'+paperName(d)+' · '+d.headline+'</b><span>'+escapeText(a.title)+'</span><small>'+d.gameDate+' ↗</small></button>':''}).reverse().join('')||'<p dir="rtl">أول ما ترحّلين قيد، تلقين مستنده هنا.</p>'
}
