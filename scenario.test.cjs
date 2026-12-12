// Synthetic data only. Run with node --test scenario.test.cjs
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const sim={}
vm.runInNewContext(fs.readFileSync(__dirname+'/engine.js','utf8'),sim)
const points=[25,18,15,12,10,8,6,4,2,1,0,0]
function race(){
 const total=50
 return {key:7,pace:90,loss:20,lane:25,total,cond:Array(51).fill('GREEN'),wet:Array(51).fill(0),fit:{},cars:points.map((p,i)=>({
  name:'D'+i,team:'T'+Math.floor(i/2),rank:i<10?i+1:null,points:p,dns:i===11,dnf:i===10,
  end:Array.from({length:i===11?1:i===10?12:51},(_,n)=>n*(90+i*.1)+(n>21?20:0)),
  st:i<10?[[1,'M',0],[22,'H',0]]:[[1,'M',0]],pit:i<10?[[21,25]]:[]
 }))}
}
const run=(drivers={},zones=[],duel=false,D=race())=>sim.runUniverse(D,{races:{7:{drivers,zones}},drivers:{},duel},{D0:8,D10:2})
const find=(x,id)=>x.rows.find(r=>r.id===id)
test('history retains finish, DNS, DNF, sprint and constructor points',()=>{
 const x=run(),board=sim.seasonReport([x])
 for(const r of x.rows){assert.equal(r.actual,r.rank);assert.equal(r.score,r.points);assert(Math.abs(r.actualTime-r.elapsed)<.001)}
 assert.equal(find(x,'D11').status,'DNS');assert.equal(find(x,'D10').status,'DNF')
 for(const l of board){assert.equal(l.reduce((a,r)=>a+r.score,0),111);assert.equal(l.reduce((a,r)=>a+r.odds,0),500)}
})
test('restoration and forced retirement are driver-specific',()=>{
 const x=run({D10:{finish:'restore'},D0:{finish:'out',lap:4}})
 assert.equal(find(x,'D0').N,3);assert.equal(find(x,'D0').score,0)
 assert.equal(find(x,'D10').missing,39);assert.equal(find(x,'D10').N,50)
 assert.equal(find(x,'D11').N,0)
})
test('manual pit plan, penalties, flags and rain affect the shared race',()=>{
 const drivers={D0:{mode:'manual',plan:[[18,'S'],[32,'H']]},D1:{penalty:60}}
 const x=run(drivers),y=run(drivers,[{kind:'SC',a:18,b:20},{kind:'wet',a:30,b:35,level:.9}],true)
 assert.equal(find(x,'D0').plan.length,2);assert(find(x,'D1').rank>2)
 assert.notEqual(find(x,'D0').elapsed,find(y,'D0').elapsed)
})
test('engineer does not anticipate rain, hindsight solver respects inventory',()=>{
 const drivers={D0:{mode:'ai'},D1:{mode:'god'}}
 const x=run(drivers),y=run(drivers,[{kind:'wet',a:29,b:37,level:1}])
 const before=result=>JSON.stringify(find(result,'D0').plan.filter(([n])=>n<29))
 assert.equal(before(x),before(y))
 for(const r of [x,y]){
  const t=find(r,'D1'),k=[t.first,...t.plan.map(p=>p[1])]
  assert(k.length<=6);assert(new Set(k).size>1)
  for(const tyre of 'SMH')assert(k.filter(x=>x===tyre).length<=2)
 }
})
test('lapped finishers still need two dry compounds; DNF is independent',()=>{
 const D=race()
 D.cars[3].end.pop();D.loss=200
 for(const mode of ['ai','god']){
  const r=find(run({D3:{mode}},[],true,D),'D3')
  assert.equal(r.N,49)
  assert(r.plan.some(([n,k])=>k!==r.first&&n<49))
 }
 assert.throws(()=>run({D3:{mode:'manual',plan:[]}},[],false,D),/配方/)
 assert.equal(find(run({D3:{mode:'manual',finish:'out',lap:9}},[],false,D),'D3').status,'DNF')
})
test('stock limits and wet exception apply to user strategies',()=>{
 const d=race()
 d.stock={D3:{M:1,S:1,H:1}}
 assert.throws(()=>run({D3:{mode:'manual',plan:[[3,'M'],[33,'H']]}},[],false,d),/库存/)
 assert.equal(find(run({D3:{mode:'manual',plan:[[19,'I']]}},[],false,d),'D3').plan[0][1],'I')
})
test('same scenario with traces has identical ranks and monotone lap clocks',()=>{
 const settings={drivers:{D0:{mode:'god'},D1:{mode:'ai'},D11:{finish:'restore'}},races:{},duel:true}
 const a=sim.runUniverse(race(),settings),b=sim.runUniverse(race(),{...settings,trace:true,sample:true})
 assert(b.pass>=2&&b.pass<=5)
 for(const row of b.rows){
  assert.equal(row.rank,find(a,row.id).rank)
  assert.equal(row.ends.length,row.N+1)
  assert.equal(row.ends.at(-1),row.elapsed)
  assert(row.ends.every((v,i)=>!i||v>row.ends[i-1]))
 }
 assert.equal(JSON.stringify(sim.seasonReport([b],50)),JSON.stringify(sim.seasonReport([b],50)))
})
test('a repeated tyre cannot substitute for two dry compounds on a lapped finisher',()=>{
 const D=race()
 D.cars[4].end.length=48
 assert.throws(()=>run({D4:{mode:'manual',plan:[[12,'M']]}},[],true,D),/配方/)
})
