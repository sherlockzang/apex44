// Read historical sessions directly into the visitor's browser.
let nextRequest=0
const starts=[],recent=new Map()
const sleep=ms=>new Promise(done=>setTimeout(done,ms))
async function session(endpoint,key,attempt=0){
 const url='https://api.openf1.org/v1/'+endpoint+'?session_key='+key
 // Do not persist provisional results for races still awaiting complete timing.
 const provisional=!catalog[key]&&!calendar.some(r=>r.sprint===key)
 if(!provisional&&recent.has(url))return recent.get(url)
 let cache
 try{
  cache=await caches.open('apex44-historical-1')
  const hit=!provisional&&await cache.match(url)
  if(hit)return await hit.json()
 }catch{}
 const start=Math.max(Date.now(),nextRequest,starts.length>=28?starts.shift()+61000:0)
 starts.push(start)
 nextRequest=start+650
 await sleep(start-Date.now())
 let response
 try{response=await fetch(url,{signal:AbortSignal.timeout(45000)})}
 catch(e){if(attempt<1)return session(endpoint,key,attempt+1);throw e}
 if((response.status===429||response.status>=500)&&attempt<2){
  const delay=response.status===429?Math.max(60000,Number(response.headers.get('retry-after')||0)*1000||0):3000
  nextRequest=Math.max(nextRequest,Date.now()+delay)
  const msg=response.status===429?'OpenF1 限流 · 约一分钟后自动重试':'OpenF1 暂时不可用 · 正在重试'
  if(!$('load').hidden)$('load').textContent=msg
  else if($('mv')?.open)$('mvInfo').textContent=msg
  return session(endpoint,key,attempt+1)
 }
 if(response.status===404&&['pit','intervals'].includes(endpoint)){
  try{await cache.put(url,new Response('[]'))}catch{}
  return []
 }
 if(!response.ok)throw Error(response.status===429?'OpenF1 请求过多，请等一分钟再试。':'OpenF1 · '+endpoint+' · HTTP '+response.status)
 const rows=await response.json()
 if(!Array.isArray(rows)||(!rows.length&&!['pit','intervals'].includes(endpoint)))throw Error('暂无数据 · '+endpoint)
 if(provisional)return rows
 if(endpoint!=='intervals')recent.set(url,rows)
 try{await cache.put(url,new Response(JSON.stringify(rows)))}catch{}
 return rows
}
function progress(title,n,max){
 $('load').hidden=false
 $('load').innerHTML='<div><b>APEX 44</b>'+esc(title)+'<progress max="'+max+'" value="'+n+'"></progress>OpenF1　'+n+' / '+max+'　·　首次读取后会在本机缓存</div>'
}
function failed(error,retry,season=false){
 const el=$('load')
 el.hidden=false
 el.innerHTML='<div><b>APEX 44</b>无法载入比赛数据<p>'+esc(error.message)+'</p><button>重试</button> <button>返回</button><p id="savedRaces"></p></div>'
 if(globalThis.packs&&!window.apex){
  const back=document.createElement('button')
  back.textContent='打开内置比赛';back.onclick=()=>openRace(11307);$('savedRaces').append(back)
 }
 if(!window.apex&&'caches'in window)caches.open('apex44-historical-1').then(async cache=>{
  const urls=new Set((await cache.keys()).map(x=>x.url))
  for(const r of index){
   if(!endpoints.every(e=>urls.has('https://api.openf1.org/v1/'+e+'?session_key='+r.key)))continue
   const btn=document.createElement('button')
   btn.textContent='离线 · '+r.date.slice(0,4)+' '+r.title;btn.onclick=()=>openRace(r.key)
   $('savedRaces')?.append(btn)
  }
 }).catch(()=>{})
 const calendarButton=document.createElement('button')
 calendarButton.textContent='离线查看赛历与积分'
 calendarButton.onclick=()=>schedule('2026')
 el.append(calendarButton)
 el.querySelector('button').onclick=retry
 el.querySelectorAll('button')[1].onclick=()=>{if(window.apex&&season)el.hidden=true;else openRace(window.apex?.D.key||11307)}
}
async function readRace(key,compact=false){
 if(globalThis.packs?.[key]){
  const bytes=Uint8Array.from(atob(packs[key]),c=>c.charCodeAt(0))
  const data=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
  if(data.archive)archiveModelCache(data)
  else data.roster=catalog[key].roster
  return data
 }
 const D=structuredClone(catalog[key])
 const list=['session_result','laps','stints','pit','weather','position','intervals']
 let loaded=0
 if(D.archive)list.push('drivers','race_control');else if(compact)list.length=4
 const update=()=>!compact&&progress(D.title+'大奖赛 · '+D.date,loaded,list.length)
 update()
 const [results,laps,stints,pit,weather=[],position=[],intervals=[],drivers=[],control=[]]=await Promise.all(list.map(async endpoint=>{
  const rows=await session(endpoint,key)
  loaded++
  if(!compact&&!$('load').querySelector('button'))update()
  return rows
 }))
 if(D.archive){
  D.roster=Object.fromEntries(drivers.map(d=>[d.driver_number,{d:d.driver_number,name:d.name_acronym,full:d.full_name,team:d.team_name,color:/^[0-9a-f]{6}$/i.test(d.team_colour)?'#'+d.team_colour:'#919196'}]))
  D.missing=laps.filter(a=>!a.lap_duration).length
 }
 const first=laps.filter(a=>a.lap_number===1&&a.date_start)
 const start=Date.parse((first.find(a=>a.driver_number===results[0].driver_number)||first[0])?.date_start)
 if(!Number.isFinite(start))throw Error('缺少起始圈计时')
 const sec=date=>(Date.parse(date)-start)/1000
 const gap=x=>typeof x==='number'||/^\+?\d+ LAPS?$/i.test(x)?x:null
 D.weather=weather.map(a=>[sec(a.date),+a.track_temperature,+a.air_temperature,+a.rainfall,+a.humidity])
 D.cars=results.map(r=>{
  const d=r.driver_number,n=r.number_of_laps||0,rows=data=>data.filter(a=>a.driver_number===d)
  const lap=Object.fromEntries(rows(laps).map(a=>[a.lap_number,a]))
  const end=[0],seg=[null]
  for(let j=1;j<=n;j++){
   const a=lap[j]||{},prev=end.at(-1),time=a.lap_duration
   const t=lap[j+1]?.date_start?sec(lap[j+1].date_start):prev+(time||90)
   end.push(+((!time||Math.abs(t-prev-time)>5)?Math.max(prev+1,t):prev+time).toFixed(3))
   seg.push([a.duration_sector_1||0,a.duration_sector_2||0])
  }
  if(n&&r.duration){
   const diff=r.duration-end[n]
   if(Math.abs(diff)<2)for(let j=1;j<=n;j++)end[j]=+(end[j]+diff).toFixed(3)
   else end[n]=r.duration
  }
  const st=[]
  for(const a of rows(stints)){
   const j=a.lap_start||1,c=a.compound?.[0]||'?'
   if(j>n)continue
   if(st.at(-1)?.[0]===j)st.pop()
   st.push([j,'SMHIW'.includes(c)?c:'?',a.tyre_age_at_start||0])
  }
  if(!st.length||st[0][0]>1)st.unshift([1,'?',0])
  return {d,name:String(d),full:'Car '+d,team:'—',color:'#919196',...D.roster[d],end,seg,st,rank:r.position,points:r.points,dns:r.dns,dnf:r.dnf,final:gap(r.gap_to_leader),
   pit:rows(pit).filter(a=>a.lap_number&&a.lap_number<n).map(a=>[a.lap_number,a.lane_duration||a.pit_duration||D.lane]).sort((a,b)=>a[0]-b[0]),
   pos:rows(position).map(a=>[sec(a.date),a.position]),
   gap:rows(intervals).map(a=>[sec(a.date),gap(a.gap_to_leader),gap(a.interval)]).filter(a=>a[0]>=0)}
 })
 if(D.archive){
  if(!pit.length){
   D.inferredStops=true
   for(const c of D.cars)c.pit=c.st.slice(1).map(([n])=>[n-1,D.lane])
  }
  if(!intervals.length){
   D.inferredGaps=true
   for(const c of D.cars)c.gap=c.end.slice(1).map((t,i)=>{
    const ends=D.cars.map(x=>x.end[i+1]).filter(Number.isFinite).sort((a,b)=>a-b)
    return [t,t-ends[0],t-(ends[ends.indexOf(t)-1]??t)]
   })
  }
  archiveModel(D,control,start)
 }
 return D
}
async function ensureCalendar(){
 for(const [i,r] of calendar.entries()){
  if(r.results.length)continue
  progress('平行赛季 · '+r.name,i,calendar.length)
  const result=await session('session_result',r.key)
  const sprint=r.sprint?await session('session_result',r.sprint):[]
  r.results=result.map(x=>{
   const driver=catalog[r.key].roster[x.driver_number]
   return [driver.name,driver.team,x.position,x.points||0,sprint.find(a=>a.driver_number===x.driver_number)?.points||0]
  })
 }
 $('load').hidden=true
}
