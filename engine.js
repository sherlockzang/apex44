// All timing deltas are in seconds. No classifier for retirement causes.
function runUniverse(D,settings,bonus={},reference=null,pass=1){
 const L=D.total,C=D.cars,local=settings.races[D.key]||{},grid=Array.from({length:L+1},(_,i)=>i)
 const median=(v,f=0)=>v.length?v.sort((a,b)=>a-b)[v.length>>1]:f
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
 const wet=D.wet.slice(),flags=D.cond.slice(),prices=[0,25,18,15,12,10,8,6,4,2,1]
 const discount=f=>({RED:0,SC:.52,VSC:.66})[f]??1
 for(const e of local.zones||[])for(let i=e.a;i<=e.b;i++){
  if(e.kind==='wet')wet[i]=e.level
  else flags[i]=e.kind
 }
 const tyre=(k,a,w)=>{
  let [,rate,knee,tail]=D.fit[k]||[0,.055,25,.005]
  // Shrink noisy compound-specific rates toward priors.
  rate=.35*rate+.65*({S:.075,M:.046,H:.028}[k]??rate)
  return ({S:-.27,M:0,H:.28,I:5.6,W:10}[k]||0)+Math.min(2.7,rate*a+.5*tail*Math.max(0,a-knee)**2)+
   ({S:.25,M:.65,H:1.15,I:.3,W:.4}[k]||0)*Math.max(0,1-a/2)+(k==='I'?-9*w:k==='W'?-12*w:13*w*w)
 }
 const time=(c,n)=>c.end[n]-c.end[n-1]
 const mid=grid.map(n=>median(C.filter(c=>c.end[n]).map(c=>time(c,n)),D.pace))
 const offsets=C.map(c=>median(c.end.slice(1).map((_,i)=>time(c,i+1)-mid[i+1]).filter(x=>Math.abs(x)<4),NaN))
 const stocks=['S','M','H','I','W'],cache=new Map()
 let supply
 const allowed=(s,k)=>s.filter(x=>x===k).length<supply[k]
 const passing=D.passing??.5
 const valid=s=>s.some(k=>'IW'.includes(k))||new Set(s).size>=2
 const fee=n=>discount(flags[n])*D.loss
 function god(first,age,limit,c,must){
  const id=[first,age,limit,must,...stocks.map(k=>supply[k]),reference?c.name:0].join('/')
  if(cache.has(id))return cache.get(id)
  // Bounded dynamic programming over lap, available sets and current stint.
  let dp=grid.map(()=>new Map()),best=Infinity,answer=[]
  dp[0].set('',{sum:0,used:[],plan:[]})
  for(let start=0;start<limit;start++){
   for(const k of (start?stocks:[first])){
    if(k==='W'&&start&&wet[start+1]<.7||k==='I'&&start&&wet[start+1]<.15)continue
    let cost=start?fee(start):0
    if(start&&reference){
     const exit=reference[c.name][start]+cost
     const queue=Object.values(reference).filter(times=>times!==reference[c.name]&&exit>=times[start]&&exit-times[start]<1.8)
     cost+=Math.min(3,queue.length*1.2)
    }
    const options=[]
    for(const state of dp[start].values()){
     if(!allowed(state.used,k)||state.used.length>=6)continue
     const used=state.used.concat(k),key=used.slice().sort().join('')
     options.push({used,key,plan:start?state.plan.concat([[start,k]]):[],sum:state.sum,legal:valid(used)})
    }
    for(let n=start+1;n<=limit;n++){
     cost+=tyre(k,n-start-1+(start?0:age),wet[n])
     for(const o of options){
      let sum=cost+o.sum
      if(n===limit){
       if((o.legal||!must)&&sum<best){best=sum;answer=o.plan}
      }else if(sum<(dp[n].get(o.key)?.sum??Infinity))dp[n].set(o.key,{...o,sum})
     }
    }
   }
  }
  cache.set(id,answer);return answer
 }
 // Online policy uses only current conditions, elapsed tyre life and scheduled distance.
 function engineer(first,age,c){
  const used=[first],plan=[]
  for(let n=1;n<L;n++){
   const k=used.at(-1),left=L-n,w=wet[n];age++
   const target=w>=.85?'W':w>=.43?'I':left<=12?'S':left<=26?'M':'H'
   const life=({S:15,M:26,H:38,I:28,W:30})[k]
   const weather=target!==k&&('IW'.includes(target)||'IW'.includes(k))
   const due=age>=life&&left>=8||!valid(used)&&left<=Math.ceil(L*.37)||discount(flags[n])<1&&age>life*.45&&left>6
   if(!weather&&!due)continue
   // Only inspect gaps already visible on this lap.
   if(reference&&!weather&&left>3&&age<=life+2&&flags[n]==='GREEN'){
    const exit=reference[c.name][n]+22
    if(Object.values(reference).some(times=>exit>=times[n]&&exit-times[n]<1.5))continue
   }
   const next=[target,'H','M','S'].find(x=>allowed(used,x)&&(valid(used)||x!==first||'IW'.includes(x)))
   if(next){plan.push([n,next]);used.push(next);age=0}
  }
  return plan
 }
 const rows=C.map((c,i)=>{
  const id=c.name,opt={...settings.drivers[id],...local.drivers?.[id]},mode=opt.mode||'hist'
  const done=c.end.length-1,out=!!(c.dnf||c.dns||!c.rank),restore=out&&opt.finish==='restore'
  const stop=opt.finish==='out'?Math.min(done,opt.lap-1):null
  const N=stop??(restore?L:done),first=stocks.includes(c.st[0][1])?c.st[0][1]:'M',age=c.st[0][2]
  const must=stop===null&&(!out||restore)
  supply={S:2,M:2,H:2,I:4,W:3,...D.stock?.[id]}
  const mate=C.findIndex(x=>x.team===c.team&&x!==c)
  const clean=(driver,n)=>driver?.end[n]&&n>1&&!driver.pit.some(([j])=>j===n||j===n-1)&&D.cond[n]==='GREEN'&&Math.abs(time(driver,n)-mid[n])<4
  const cleanIds=grid.filter(n=>clean(c,n)),both=cleanIds.filter(n=>clean(C[mate],n))
  const rel=median(both.map(n=>time(c,n)-time(C[mate],n)))
  const ally=Number.isFinite(offsets[mate])?offsets[mate]+rel:0
  const weight=cleanIds.length/(cleanIds.length+6)
  const pace=weight*median(cleanIds.map(n=>time(c,n)-mid[n]))+(1-weight)*ally
  const history=c.st.slice(1).map(([n,k])=>[n-1,k]).filter(([n])=>n<N)
  const stock=history.slice()
  if(restore&&N>done){
   const last=c.st.at(-1)
   for(let lap=Math.max(1,done+1);lap<N;lap++){
    let k=stock.at(-1)?.[1]||first,used=lap-(stock.at(-1)?.[0]||0)
    if(used>=({S:18,M:28,H:37}[k]||26)&&N-lap>6||!stock.length&&lap>=L*.6)
     stock.push([lap,wet[lap]>.43?'I':k==='H'?'M':'H'])
   }
  }
  let plan=mode==='god'?god(first,age,N,c,must):mode==='ai'?engineer(first,age,c).filter(([n])=>n<N):mode==='manual'?(opt.plan||[]).filter(([n])=>n<N):stock
  const used=()=>[first,...plan.map(x=>x[1])]
  if(must&&mode!=='manual'&&(mode!=='hist'||restore)&&!valid(used())&&N>1){
   const compound=['H','M','S'].find(k=>k!==first&&allowed(used(),k))
   if(compound)plan=plan.filter(x=>x[0]<N-1).concat([[N-1,compound]])
  }
  if(mode==='manual'&&N){
   if((opt.plan||[]).length!==plan.length)throw Error(id+' 进站圈超出有效圈数')
   if(must&&!valid(used()))throw Error(id+' 干地完赛需要至少两种配方')
   if(!used().every((k,j)=>allowed(used().slice(0,j),k)))throw Error(id+' 超出本站估计库存')
  }
  const historicalFee=n=>{
   const p=c.pit.find(x=>x[0]===n)
   return p?Math.max(0,D.loss+clamp(p[1]-D.lane,-5,15))*discount(D.cond[n]):n>=done?fee(n):0
  }
  function delta(p){
   let k=first,birth=-age,ds=[0]
   for(let n=1;n<=N;n++){
    const h=c.st.findLast(x=>x[0]<=n),base=stock.find(x=>x[0]===n-1),pit=p.find(x=>x[0]===n-1)
    let original=h[1],a=n-h[0]+h[2]
    if(n>done){const u=stock.findLast(x=>x[0]<n);if(u){original=u[1];a=n-u[0]-1}}
    let d=0
    if(base)d-=historicalFee(n-1)
    if(pit){
     k=pit[1];birth=n-1
     if(base&&base[1]===k&&n<=done)birth-=h[2]
     d+=base&&flags[n-1]===D.cond[n-1]?historicalFee(n-1):fee(n-1)
    }
    if(n<=done&&original==='?')original=first
    d+=tyre(k,n-1-birth,wet[n])-tyre(original,a,D.wet[n])
    if(opt.clean&&base&&pit)d-=Math.max(0,historicalFee(n-1)-fee(n-1))
    if(flags[n]!==D.cond[n])d+=({SC:42,VSC:28,RED:900}[flags[n]]||0)+D.pace-mid[n]
    ds.push(d)
   }
   return ds
  }
  const untouched=mode==='hist'&&!restore&&!opt.clean&&!local.zones?.length
  let ds=untouched?Array(N+1).fill(0):delta(plan)
  const inventory=[first,...stock.map(x=>x[1])]
  if(mode==='god'&&!restore&&valid(inventory)&&inventory.length<=6&&inventory.every((k,i)=>allowed(inventory.slice(0,i),k))){
   const baseline=delta(stock)
   if(ds.reduce((a,b)=>a+b,0)>baseline.reduce((a,b)=>a+b,0)){plan=stock;ds=baseline}
  }
  const laps=[0]
  let carry=0
  for(let n=1;n<=N;n++){
   let base=n<=done?time(c,n):mid[n]+(clean(C[mate],n) ? .65*pace+.35*(time(C[mate],n)-mid[n]+rel):pace)+(stock.some(([j])=>j===n-1)?fee(n-1):0)
   if(restore&&n===done&&base-mid[n]>12&&!history.some(([j])=>j===n-1))base=mid[n]+pace
   // Historical neutralisations already compress the original time gaps.
   const shrink=flags[n]===D.cond[n]?(flags[n]==='RED'?1:flags[n]==='SC'?.5:0):0
   const shift=ds[n]+(opt.damage||0)-shrink*carry
   carry+=shift
   laps.push(Math.max(.001,base+shift))
  }
  const changed=restore||stop!==null||ds.some(d=>Math.abs(d)>.0001)||!!opt.damage||!!opt.penalty
  return {id,team:c.team,actual:c.rank,points:c.points||0,bonus:bonus[id]||0,mode,first,history,plan,N,laps,
   elapsed:0,changed,restore,missing:Math.max(0,N-done),out:stop!==null||out&&!restore,
   status:stop!==null?'DNF':restore?'补跑':c.dns?'DNS':c.dnf?'DNF':!c.rank?'NC':'',
   eligible:stop!==null?N>=Math.floor(.9*L):restore||!!c.rank,penalty:opt.penalty||0,
   actualTime:c.end.at(-1),traffic:0,priority:opt.priority||0}
 })
 const responding=settings.duel&&pass<5&&rows.some(r=>r.mode==='god'||r.mode==='ai')
 const snapshots=responding||settings.trace?Object.fromEntries(rows.map(r=>[r.id,[0]])):null
 let order=rows.slice()
 for(let n=1;n<=L;n++){
  const active=order.filter(r=>r.N>=n)
  for(const r of active)r.elapsed+=r.laps[n]
  for(let i=1;i<active.length;i++){
   const r=active[i],front=active[i-1],gap=r.elapsed-front.elapsed
   const pit=r.plan.some(p=>p[0]===n-1)||front.plan.some(p=>p[0]===n-1)
   if(!pit&&flags[n]!==D.cond[n]&&['SC','RED','VSC'].includes(flags[n])){
    r.elapsed=front.elapsed+(flags[n]==='RED'?.35:flags[n]==='SC'?1+Math.max(0,gap-1)*.32:Math.max(.3,gap))
   }else if(!pit&&settings.duel&&(r.changed||front.changed)&&gap<1&&gap>-1.3){
    const team=r.team===front.team&&r.priority>front.priority
    const advantage=front.laps[n]-r.laps[n]
    const threshold=.25+.85*(1-passing)-clamp(advantage*.22,-.3,.35)
    const loss=team?0:gap < -threshold ? .08+.16*(1-passing):Math.max(.08,.12+.16*(1-passing)-gap)
    r.elapsed+=loss;r.traffic+=loss
    if(team&&gap>0){front.elapsed+=gap+.2;front.traffic+=gap+.2}
   }
  }
  if(snapshots)for(const r of active)snapshots[r.id].push(r.elapsed)
  order=active.sort((a,b)=>a.elapsed-b.elapsed)
 }
 const signature=JSON.stringify(rows.map(r=>r.plan))
 if(responding&&signature!==reference?.signature){
  Object.defineProperty(snapshots,'signature',{value:signature})
  return runUniverse(D,settings,bonus,snapshots,pass+1)
 }
 if(settings.trace)for(const r of rows)r.ends=snapshots[r.id]
 if(settings.sample)for(const r of rows){
  r.noise=r.laps.map((dt,n)=>n&&flags[n]==='GREEN'?(n>r.N-r.missing?1.3:.27):.07)
  r.risk=r.plan.map(([n])=>n)
 }
 const changed=rows.some(r=>r.changed)
 for(const r of rows){r.elapsed+=r.penalty;delete r.laps}
 if(changed)rows.sort((a,b)=>b.eligible-a.eligible||b.N-a.N||a.elapsed-b.elapsed)
 let rank=0
 for(const r of rows){
  r.rank=changed?(r.eligible?++rank:null):r.actual
  r.score=changed?(prices[r.rank]||0):r.points
  r.delta=r.score-r.points
 }
 return {key:D.key,rows,pass,passing,...(settings.trace?{flags,wet}:{}),sprint:Object.values(bonus).some(x=>x>0)}
}

// Seeded lap, incident and pit uncertainty conditional on each strategy.
function seasonReport(races,reps=500){
 const pts=[0,25,18,15,12,10,8,6,4,2,1],drivers={},teams={}
 let seed=19444
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)+.5)/4294967296
 const init=(table,id)=>table[id]??={id,score:0,base:0,wins:0,podium:0,count:[],history:[],odds:0,baseCount:[]}
 function compare(a,b,score='score',counts='count'){
  if(b[score]!==a[score])return b[score]-a[score]
  for(let n=1;n<=22;n++){const v=(b[counts][n]||0)-(a[counts][n]||0);if(v)return v}
  return a.id.localeCompare(b.id)
 }
 for(const {rows} of races){
  for(const r of rows){
   for(const t of [init(drivers,r.id),init(teams,r.team)]){
    t.score+=r.score+r.bonus;t.base+=r.points+r.bonus
    if(r.rank){t.wins+=+(r.rank===1);t.podium+=+(r.rank<=3);t.count[r.rank]=(t.count[r.rank]||0)+1}
    if(r.actual)t.baseCount[r.actual]=(t.baseCount[r.actual]||0)+1
   }
  }
  for(const t of [...Object.values(drivers),...Object.values(teams)]){while(t.history.length<races.findIndex(x=>x.rows===rows))t.history.push(0);t.history.push(t.score)}
 }
 const a=Object.values(drivers),b=Object.values(teams)
 for(const list of [a,b]){
  list.sort((x,y)=>compare(x,y,'base','baseCount')).forEach((x,i)=>x.baseRank=i+1)
  list.sort((x,y)=>compare(x,y))
 }
 for(const list of [a,b]){
  const leader=list[0]
  let left=0
  for(let i=races.length-1;i>=0;i--){
   const gap=leader.history[i]-Math.max(...list.slice(1).map(x=>x.history[i]||0))
   if(gap>left)leader.clinch=i+1
   left+=(list===a?25:43)+(races[i].sprint?(list===a?8:15):0)
  }
 }
 for(let trial=0;trial<reps;trial++){
  for(const x of [...a,...b]){x.trial=0;x.places=[]}
  for(const {rows} of races){
   const incident=rand()<.18?1+Math.floor(rand()*Math.max(...rows.map(r=>r.N))):0
   let order=rows.filter(x=>x.eligible).map(r=>{
    if(r.noise&&(r.changed||r.traffic)){
     let d=0
     for(let n=1;n<=r.N;n++){
      if(n===incident)d*=.5
      d+=(rand()+rand()+rand()-1.5)*2*r.noise[n]
     }
     for(const p of r.risk){
      d+=(rand()-.5)*1.4+(rand()<.05?1+rand()*3:0)
      if(incident&&p>=incident&&p<=incident+1)d-=6
     }
     if(r.traffic)d+=(rand()-.5)*Math.min(4,r.traffic)
     return {r,t:r.elapsed+d}
    }
    const sigma=r.changed||r.traffic?Math.sqrt(r.missing*2+r.N*.12+r.plan.length*.5):0
    return {r,t:r.elapsed+sigma*Math.sqrt(-2*Math.log(rand()))*Math.cos(6.283185*rand())}
   })
   if(order.some(x=>x.r.changed||x.r.traffic))order.sort((x,y)=>y.r.N-x.r.N||x.t-y.t)
   order.forEach(({r},i)=>{
    for(const x of [drivers[r.id],teams[r.team]]){x.trial+=pts[i+1]||0;x.places[i+1]=(x.places[i+1]||0)+1}
   })
   for(const r of rows){drivers[r.id].trial+=r.bonus;teams[r.team].trial+=r.bonus}
  }
  for(const list of [a,b])list.reduce((x,y)=>compare(x,y,'trial','places')<0?x:y).odds++
 }
 return [a,b]
}
