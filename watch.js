function installReplay({D,pause,goTime,render,clockString,lead,get,viewSim}){
 const panel=$('app')
 let last='',prev='',view=false
 function toggle(on,start=false){
  pause()
  if(on&&get().preview)viewSim(false)
  view=on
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
  if(last!==car.name){
   let events=[]
   for(let j=1;j<=D.total;j++){
    if(j>1&&D.cond[j]!==D.cond[j-1])events.push([j,({GREEN:'恢复绿旗',RED:'红旗',YELLOW:'黄旗'})[D.cond[j]]||D.cond[j]])
    if(!!D.rain[j]!==!!D.rain[j-1])events.push([j,D.rain[j]?'降雨':'雨停'])
   }
   for(let [j] of car.pit)events.push([j,car.name+' 进站'])
   $('eventsBar').innerHTML=events.sort((a,b)=>a[0]-b[0]).map(([j,text])=>'<button title="L'+j+' '+text+'" aria-label="L'+j+' '+text+'" data-lap="'+j+'" style="left:'+100*lead[j-1]/lead.at(-1)+'%"></button>').join('')
   $('moments').innerHTML=events.map(([j,text])=>'<button data-lap="'+j+'">L'+j+'　'+text+'</button>').join('')||'无事件'
   last=car.name;prev=''
  }
  if(prev===n)return
  prev=n
  const laps=car.end.slice(1,n+1).map((x,i)=>x-car.end[i]),best=Math.min(...laps)
  $('paceList').innerHTML=laps.length?laps.slice(-6).reverse().map((x,i)=>'<div class=spread><span>L'+(n-i)+'</span><b>'+Math.floor(x/60)+':'+(x%60).toFixed(3).padStart(6,'0')+'</b><small>'+(x===best?'个人最快':'+ '+(x-best).toFixed(3))+'</small></div>').join(''):'等待首圈完成'
 }
 for(const id of ['eventsBar','moments'])$(id).onclick=e=>{if(e.target.dataset.lap)goTime(lead[+e.target.dataset.lap-1])}
 let start=false
 try{start=sessionStorage.getItem('apex-watch')==='1'}catch{}
 return {paint,toggle,start}
}
