const {test}=require('node:test')
const assert=require('node:assert/strict')
const vm=require('node:vm'),fs=require('node:fs')
const ctx={}
vm.runInNewContext(fs.readFileSync(__dirname+'/history.js','utf8'),ctx)
const check=(key,laps,plan,age=0,retired=false)=>ctx.checkHistoricalTyres(key,{st:[[1,'M',age]],end:Array(laps+1)},1,plan.map(lap=>({lap})),retired)
test('Monaco three-set requirement is scoped to 2025 finishers',()=>{
 assert.match(check(9979,78,[40]),/三套/)
 assert.equal(check(9979,78,[40,41]),'')
 assert.equal(check(9979,12,[],0,true),'')
 assert.equal(check(9523,78,[40]),'')
})
test('Qatar limits include initial age and final lap',()=>{
 assert.equal(check(9221,36,[18]),'')
 assert.match(check(9221,36,[18],1),/18 圈/)
 assert.match(check(9850,51,[25]),/25 圈/)
 assert.equal(check(9850,50,[25]),'')
 assert.equal(check(9655,50,[26]),'')
})
test('new races wait for complete timing and are registered only once',async()=>{
 const race={session_key:100001,session_name:'Race',date_start:'2026-03-01',date_end:'2026-03-02',circuit_short_name:'Test'}
 const catalog={1:{city:'Test',title:'测试',track:[],sector:[]}},index=[]
 let ready=false
 const context={catalog,index,extraTracks:{},window:{},navigator:{onLine:true},AbortSignal,$:()=>null,
  fetch:async()=>({ok:true,json:async()=>[race,{...race,session_key:100002,is_cancelled:true}]}),
  session:async e=>e==='session_result'?[{driver_number:4,position:1,number_of_laps:52}]:
   e==='laps'?[{lap_number:1,date_start:race.date_start},{lap_number:ready?52:51,driver_number:4}]:[{}]}
 vm.runInNewContext(fs.readFileSync(__dirname+'/history.js','utf8'),context)
 await context.checkRaces()
 assert.equal(index.length,0)
 ready=true
 await context.checkRaces()
 await context.checkRaces()
 assert.equal(index.length,1)
 assert.equal(index[0].key,100001)
})
