let deskFirst=true,expert=false
try{expert=localStorage.getItem('apex44-expert')==='yes'}catch{}
function installDesk(D,pause,year,serial){
 const setMode=on=>{
  expert=on;root.classList.toggle('guided',!on)
  $('switchMode').textContent=on?'使用简洁模式':'使用专家模式'
  $('switchMode').setAttribute('aria-pressed',String(on))
  try{localStorage.setItem('apex44-expert',on?'yes':'no')}catch{}
  window.onresize()
 }
 setMode(expert)
 $('switchMode').onclick=()=>setMode(!expert)
 $('customCalendar').onclick=()=>{pause();schedule(seasons[year]?year:'2026')}
 const tools=$('tools')
 tools.ontoggle=()=>{
  if(!tools.open)return
  const last=$('lastCalendar')
  last.hidden=true
  try{
   const save=JSON.parse(localStorage.getItem('apex44-schedules-v3'))?.at(-1)
   if(save&&calendarScores(save.year,save.keys)){
    last.textContent='继续赛历 · '+save.name
    last.hidden=false
    last.onclick=()=>{pause();schedule(year,true)}
   }
  }catch{}
 }
 $('toolMenu').onclick=e=>{if(e.target.closest('button'))tools.open=false}
 document.addEventListener('pointerdown',closeOutside)
 function closeOutside(e){
  if(!tools.isConnected)document.removeEventListener('pointerdown',closeOutside)
  else if(!tools.contains(e.target))tools.open=false
 }
 tools.onkeydown=e=>{if(e.key==='Escape'){tools.open=false;tools.querySelector('summary').focus()}}
 $('syncState').textContent=checkStatus
 if(deskFirst){
  deskFirst=false

  checkRaces()
  setInterval(checkRaces,30*60*1000)
  window.addEventListener('online',checkRaces)
 }
}
