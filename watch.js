function installReplay({D,pause,goTime,render,clockString,lead,get,viewSim}){
 const panel=$('app')
 let last='',prev='',view=false
 const events=broadcast(D,0,lead),blind=$('blind')
 try{blind.checked=localStorage.getItem('apexBlind')!=='no'}catch{}
 blind.onchange=()=>{last='';try{localStorage.setItem('apexBlind',blind.checked?'yes':'no')}catch{}paint()}
 $('timingMore').onclick=()=>{pause();const {car,t}=get();showTiming(D,car,t,blind.checked,events,goTime)}
 $('analytics').onclick=()=>{pause();analysis(get().car.name in people?get().car.name:'HAM')}
 $('dataHub').onclick=()=>{pause();openStorage()}
 function toggle(on,start=false){
  pause()
  if(on&&get().preview)viewSim(false)
  view=on
  const ordered=Array.from($('name').options).sort((a,b)=>on?a.text.localeCompare(b.text):+a.value-b.value)
  const selected=$('name').value
  $('name').replaceChildren(...ordered);$('name').value=selected
  panel.classList.toggle('watching',on)
  $('watch').classList.toggle('here',on)
  $('strategy').classList.toggle('here',!on)
  $('watch').setAttribute('aria-pressed',on)
  $('strategy').setAttribute('aria-pressed',!on)
  try{sessionStorage.setItem('apex-watch',on?'1':'0')}catch{}
  if(start)goTime(0)
  else render()
  window.onresize()
 }
 $('watch').onclick=()=>toggle(true,!view)
 $('strategy').onclick=$('takeover').onclick=()=>toggle(false)
 $('again').onclick=()=>goTime(0)
 $('fullscreen').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{panel.classList.toggle('focus');window.onresize()}
 }
 const paint=()=>{
  if(!view)return
  const {car,t}=get(),n=car.end.findLastIndex(x=>x<=t)
  const visible=events.filter(e=>e.when<=t)
  const key=car.name+':'+visible.length
  if(last!==key){
   const shown=(blind.checked?visible:events).filter(e=>e.hot||e.kind!=='超车估计'&&(e.kind!=='进站'||e.text.startsWith(car.name)))
   const label=e=>'L'+e.j+' '+esc(e.text)
   $('eventsBar').innerHTML=shown.map(e=>'<button title="'+label(e)+'" aria-label="'+label(e)+'" data-sec="'+e.when+'" style="left:'+Math.min(100,100*e.when/lead.at(-1))+'%"></button>').join('')
   $('moments').innerHTML=shown.map(e=>'<button data-sec="'+e.when+'">'+label(e)+'</button>').join('')||'等待比赛事件'
   $('liveLine').textContent=visible.length?'L'+visible.at(-1).j+' · '+visible.at(-1).text:'等待首条消息'
   last=key;prev=''
  }
  if(prev===n)return
  prev=n
  const laps=car.end.slice(1,n+1).map((x,i)=>x-car.end[i]),best=Math.min(...laps)
  $('paceList').innerHTML=laps.length?laps.slice(-6).reverse().map((x,i)=>'<div class=spread><span>L'+(n-i)+'</span><b>'+Math.floor(x/60)+':'+(x%60).toFixed(3).padStart(6,'0')+'</b><small>'+(x===best?'个人最快':'+ '+(x-best).toFixed(3))+'</small></div>').join(''):'等待首圈完成'
 }
 for(const id of ['eventsBar','moments'])$(id).onclick=e=>{if(e.target.dataset.sec)goTime(Math.max(0,e.target.dataset.sec-5))}
 let start=false
 try{start=sessionStorage.getItem('apex-watch')==='1'}catch{}
 return {paint,toggle,start}
}
