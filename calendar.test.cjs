const {test}=require('node:test')
const assert=require('node:assert/strict')
const vm=require('node:vm'),fs=require('node:fs')
const {seasons,calendarScores}=vm.runInNewContext(['archive','calendar'].map(f=>fs.readFileSync(__dirname+'/'+f+'.js','utf8')).join('\n')+';({seasons,calendarScores})')
for(const [year,n,driver,points,team,total] of [
 [2023,22,'VER',575,'Red Bull',860],[2024,24,'VER',437,'McLaren',666],[2025,24,'NOR',423,'McLaren',833],[2026,23,'ANT',442,'Mercedes',736]
]){
 const all=seasons[year],keys=all.map(r=>r.key)
 test(year+' season totals, countback and sprint scoring',()=>{
  assert.equal(keys.length,n)
  assert.equal(all.filter(r=>r.sprint).length,6)
  for(const teams of [false,true]){
   const rows=calendarScores(year,keys,teams)
   assert.equal(rows[0].entry,teams?team:driver)
   assert.equal(rows[0].score,teams?total:points)
   assert.equal(rows.reduce((sum,r)=>sum+r.bonus,0),216)
   const compact=xs=>xs.map(r=>[r.entry,r.score])
   assert.deepEqual(compact(rows),compact(calendarScores(year,keys.slice().reverse(),teams)))
   const sprint=all.find(r=>r.sprint)
   const part=calendarScores(year,keys.filter(k=>k!==sprint.key),teams)
   for(const item of rows){
    const lost=sprint.results.filter(x=>x[+teams]===item.entry).reduce((sum,x)=>sum+x[3]+x[4],0)
    assert.equal(item.score-(part.find(x=>x.entry===item.entry)?.score||0),lost)
   }
  }
 })
}
test('reject empty, duplicate and mixed years',()=>{
 for(const ids of [[],[9558,9558],[9558,9693]])assert.throws(()=>calendarScores(2024,ids))
})
test('simulated zero points replace historical results and keep sprint points',()=>{
 const row=calendarScores(2026,[11245],false,new Map([[11245,[{id:'ANT',score:0,rank:null}]]])).find(r=>r.entry==='ANT')
 assert.equal(row.score,row.bonus);assert.ok(row.bonus>0)
})
test('per-round charts align late arrivals and preserve sprint and transfer totals',()=>{
 const keys=seasons[2024].map(r=>r.key)
 for(const team of [false,true]){
  const rows=calendarScores(2024,keys,team)
  for(const row of rows){
   assert.equal(row.trend.length,keys.length)
   row.trend.forEach((total,i)=>assert.equal(total,(row.trend[i-1]||0)+row.race[i]+row.sprint[i]))
  }
  if(!team)assert.equal(rows.find(r=>r.entry==='BEA').trend[0],0)
 }
})
