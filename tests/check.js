const state={name:'رنيم',idx:0,shifts:0,journal:[]},phase='number',escapeText=String,delivery={}
assert.equal(steps.length,71)
for(const m of steps){assert(!bannerFor(m,'story').includes('undefined'));assert(script[m.id]);if(m.tx){state.journal.push(m);const f=finance(state.journal);assert.equal(f.A,f.L+f.Q);assert(validPost(m.tx,m.tx));assert(!/undefined|NaN/.test(receipt(sourcePaper(m,true))))}}
for(let k of [1,2,3]){assert.equal(caseBank(k).length,100);for(const m of caseBank(k)){if(m.tx)assert.equal(sum(m.tx.map(t=>t[1])),0);assert(!/undefined|NaN/.test(receipt(sourcePaper(m,false,{ver:k}))))}}
for(const part of [23,25])assert.equal(paperName(sourcePaper(steps.find(m=>m.id===part))),part===23?'Card sale':'Card refund')
console.log('71 stages',state.journal.length,'entries, 3 x 100 final variants, 9 chapters',steps.filter(m=>m.level===steps.filter(t=>t.ch===m.ch).length).length)
assert.equal(fieldNotes.length,108);for(let [i,a] of paths.entries()){assert.equal(a[0],pages[i]);assert.equal(a.length,branchNames[i].length); const l=labs[i];for(let v=0;v<=l[2];v++){let values=l[10](v*l[3]);assert(values.every(n=>n>=0&&isFinite(n)));if(l[11])assert.equal(values[0]+values[1],l[11])}console.log(i+1,fieldNotes[a[0]-1][1],fieldNotes[pages[i+1]-2][1])}
assert(fieldNotes.every(n=>n.length===4))
