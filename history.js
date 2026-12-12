function registerRace(r){
 if(catalog[r.key])return true
 const ref=Object.values(catalog).find(x=>!x.archive&&x.city===r.city)
 const coords=extraTracks[r.city]||(ref&&[ref.track,ref.sector])
 if(!coords)return false
 const meta={key:r.key,date:r.date,round:r.round,title:r.name,flag:r.flag,city:r.city}
 catalog[r.key]={...meta,archive:true,track:coords[0],sector:coords[1],lane:ref?.lane||29}
 index.push(meta)
 return true
}
function registerArchive(){
 for(const [year,races] of Object.entries(seasons)){
  if(year==='2026')continue
  for(const r of races)registerRace(r)
 }
 index.sort((a,b)=>a.date.localeCompare(b.date))
 calendar.forEach((r,i)=>r.results=seasons[2026][i].results)
}
// Rolling validation uses only laps before each prediction, not the fitted full-race tyre curve.
function archiveModel(D,control,start){
 const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)]
 const L=D.total=Math.max(...D.cars.map(c=>c.end.length-1))
 if(!L)throw Error('等待赛后完整成绩')
 const lead=Array.from({length:L+1},(_,n)=>Math.min(...D.cars.map(c=>c.end[n]??Infinity)))
 D.pace=median(lead.slice(1).map((t,i)=>t-lead[i]))
 D.lane=median(D.cars.flatMap(c=>c.pit.map(p=>p[1])))||D.lane
 D.loss=+(Math.max(10,D.lane-7)).toFixed(2);D.lossCount=0
 D.fuel=2.79/L;D.wet=[0];D.rain=[0];D.cond=[0]
 const tyre=(c,n)=>c.st.findLast(a=>a[0]<=n)
 const yellow=new Set()
 let flag='GREEN',i=0
 for(let n=1;n<=L;n++){
  const t=lead[n-1],rain=D.weather.findLast(x=>x[0]<=t)?.[3]||0
  const active=D.cars.filter(c=>c.end[n]),share=active.filter(c=>'IW'.includes(tyre(c,n)[1])).length/active.length
  const w=.58*D.wet.at(-1)+.31*rain+.11*share
  D.rain.push(rain);D.wet.push(Math.min(1,Math.max(.78*share,share>.2?w:Math.min(.39,w))))
  while(i<control.length&&Date.parse(control[i].date)<=start+t*1000){
   const {message:m,flag:f,sector:s}=control[i++]
   if(/SAFETY CAR DEPLOYED/.test(m))flag=m.includes('VIRTUAL')?'VSC':'SC'
   if(f==='RED')flag='RED'
   if(f==='GREEN'&&!s||/SAFETY CAR ENDING|TRACK CLEAR|GREEN LIGHT/.test(m))flag='GREEN'
   if(f?.includes('YELLOW'))yellow.add(s)
   if(f==='CLEAR'||f==='GREEN')yellow.delete(s)
   if(m==='TRACK CLEAR')yellow.clear()
  }
  D.cond.push(lead[n]-t>D.pace*3?'RED':flag!=='GREEN'?flag:yellow.size?'YELLOW':'GREEN')
 }
 const slopes={S:[],M:[],H:[]},err=[],flat=[]
 for(const c of D.cars){
  let seq=[]
  for(let n=2;n<c.end.length;n++){
   const t=c.end[n]-c.end[n-1],st=tyre(c,n),k=st[1]
   if(st[0]===n)seq=[]
   if(!slopes[k]||D.wet[n]>.2||D.cond[n]!=='GREEN'||Math.abs(t-D.pace)>.14*D.pace||c.pit.some(([p])=>p===n||p+1===n)){seq=[];continue}
   if(seq.length>=4){
    const last=seq.slice(-4),mu=average(last),drift=Math.min(.17,Math.max(-.08,(last[3]-last[0])/3))
    err.push(Math.abs(t-mu-2.5*drift));flat.push(Math.abs(t-mu))
   }
   seq.push(t)
   if(seq.length>=4)slopes[k].push((t-seq.at(-4))/3+D.fuel)
  }
 }
 D.fit={}
 for(const [k,prior] of Object.entries({S:.095,M:.055,H:.035,I:.056,W:.08})){
  const a=slopes[k]||[],rate=((median(a)||0)*a.length+12*prior)/(a.length+12)
  D.fit[k]=[a.length,Math.max(.005,Math.min(.2,rate)),Math.round(({S:.22,M:.38,H:.5,I:.3,W:.3})[k]*L),.006,0,false]
 }
 D.test=[err.length,average(err),average(flat),err.sort((a,b)=>a-b)[Math.floor(.9*err.length)]].map(x=>x==null?'—':+x.toFixed(3))
 archiveModelCache(D)
}
function archiveModelCache(D){
 insights[D.key]={stock:Object.fromEntries(D.cars.map(c=>[c.name,{S:2,M:2,H:2}])),events:[],passing:.5}
}
let checkPending=false,checkStatus='已收录 2023 – 2026 赛季'
async function checkRaces(){
 if(checkPending||!navigator.onLine)return
 checkPending=true
 try{
  const year=new Date().getFullYear()
  const res=await fetch('https://api.openf1.org/v1/sessions?year='+year+'&session_name=Race',{signal:AbortSignal.timeout(12000),cache:'no-store'})
  if(!res.ok){checkStatus=res.status===429?'限流，稍后自动复查':'暂时无法检查新比赛';return}
  let pending=0
  const events=(await res.json()).filter(x=>x.session_name==='Race'&&!x.is_cancelled).sort((a,b)=>a.date_start.localeCompare(b.date_start))
  for(const [i,x] of events.entries()){
   if(catalog[x.session_key]||!(Date.parse(x.date_end)<=Date.now()))continue
   const city=x.circuit_short_name
   const ref=Object.values(catalog).find(r=>r.city===city)
   if(!ref||!Number.isInteger(x.session_key)){pending++;continue}
   const ready=await session('session_result',x.session_key).catch(()=>[])
   const winner=ready.find(r=>r.position===1&&r.number_of_laps)
   if(!winner){pending++;continue}
   // Verify essential timing coverage before offering a newly discovered replay.
   const required=['laps','stints','drivers','weather','position','race_control']
   const [laps,...details]=await Promise.all(required.map(e=>session(e,x.session_key).catch(()=>[])))
   const complete=laps.some(l=>l.driver_number===winner.driver_number&&l.lap_number===winner.number_of_laps)
   if(!complete||!laps.some(l=>l.lap_number===1&&l.date_start)||details.some(rows=>!rows.length)){
    pending++
    continue
   }
   registerRace({key:x.session_key,city,date:x.date_start.slice(0,10),round:i+1,name:ref.title,flag:ref.flag})
  }
  checkStatus=pending?pending+' 站等待赛后数据或赛道资料':'已检查赛后更新 · '+index.length+' 站可选'
  window.apex?.fillRaceMenu()
 }catch{checkStatus='无法检查更新，可继续使用已有赛历'}
 finally{checkPending=false;if($('syncState'))$('syncState').textContent=checkStatus}
}

// Session keys isolate rule changes from other seasons at the same circuit.
function checkHistoricalTyres(key,car,lo,plan,retired){
 const runs=car.st.filter(s=>s[0]<=lo).map(([n,,age])=>({start:n,age}))
 for(const p of plan)runs.push({start:p.lap+1,age:p.age||0})
 if(key===9979&&!retired&&runs.length<3)return '2025 摩纳哥至少使用三套轮胎，请在多停计划中补足。'
 const limit=({9221:18,9850:25})[key]
 if(limit){
  for(const [i,r] of runs.entries()){
   const end=runs[i+1]?.start??car.end.length
   if(end<=lo)continue
   if(end-r.start+r.age>limit)return '卡塔尔 L'+r.start+' 起的轮胎超过 '+limit+' 圈上限（含起始胎龄）'
  }
 }
 return ''
}
