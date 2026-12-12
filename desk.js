let deskFirst=true,expert=false
try{expert=localStorage.getItem('apex44-expert')==='yes'}catch{}
function installDesk(D,pause,year,serial){
 const shared=location.hash.startsWith('#season=')
 const home=$('home')
 const setMode=on=>{
  expert=on;root.classList.toggle('guided',!on)
  $('switchMode').textContent=on?'切换到引导模式':'专家模式'
  $('switchMode').setAttribute('aria-pressed',String(on))
  try{localStorage.setItem('apex44-expert',on?'yes':'no')}catch{}
  window.onresize()
 }
 setMode(expert)
 $('switchMode').onclick=()=>setMode(!expert)
 function showHome(){
  const last=$('lastCalendar')
  last.hidden=true
  try{
   const save=JSON.parse(localStorage.getItem('apex44-schedules-v3'))?.at(-1)
   if(save&&calendarScores(save.year,save.keys)){
    last.textContent='最近保存的赛历 · '+save.year+' / '+save.name+' →'
    last.hidden=false
    last.onclick=()=>{home.close();schedule(year,true)}
   }
  }catch{}
  pause();home.showModal()
 }
 $('taskBtn').onclick=showHome
 $('deskTheme').onclick=()=>$('theme').click()
 $('homeRace').textContent=year+' · '+D.title+'大奖赛'
 $('homeLaps').textContent=D.city+'   /   '+D.total+' LAPS'
 const xs=D.track.map(p=>p[1]),ys=D.track.map(p=>p[2])
 const min=a=>Math.min(...a),size=a=>Math.max(...a)-min(a)
 $('homeTrack').setAttribute('viewBox',[min(xs),min(ys),size(xs),size(ys)].join(' '))
 $('homeTrack').innerHTML='<path d="M'+D.track.map(p=>p.slice(1).join(',')).join(' L')+'Z" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke"/>'
 $('syncState').textContent=checkStatus
 const open=id=>{home.close();$(id).click()}
 home.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>open(b.dataset.open))
 $('resume').onclick=()=>home.close()
 $('seasonDesk').onclick=()=>{
  pause()
  const el=studio('重算赛季','<div class=choices><button id=customCalendar><b>自定义赛历</b><span>2023 – 2026　从同一年选站、排序，查看累计积分</span></button><button id=seasonSim><b>平行宇宙</b><span>2026　优化一人或全场，保留或修改退赛</span></button><button id=seasonBoard><b>策略积分榜</b><span>2026　查看在实验室计入赛季的单站方案</span></button></div>')
  $('customCalendar').onclick=()=>schedule(seasons[year]?year:'2026')
  $('seasonSim').onclick=()=>{el.close();$('universeBtn').click()}
  $('seasonBoard').onclick=()=>{el.close();$('champBtn').click()}
 }
 $('settingsBtn').onclick=()=>{
  pause()
  const el=studio('工具与帮助','<div class=choices>'+[['tourBtn','快速导引','分六步上手单站策略'],['modelBtn','模型与回测','本站样本、误差和估算假设'],['dataHub','离线数据','管理下载与本机缓存']].map(([id,t,h])=>'<button data-tool="'+id+'"><b>'+t+'</b><span>'+h+'</span></button>').join('')+'</div>')
  el.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{el.close();$(b.dataset.tool).click()})
 }
 if(deskFirst){
  deskFirst=false
  if(!shared&&!expert)showHome()
  checkRaces()
  setInterval(checkRaces,30*60*1000)
  window.addEventListener('online',checkRaces)
 }
}
