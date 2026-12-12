// Recompute one round from the saved settings, keeping lap traces out of localStorage.
function parallel(D,cfg,bonus,saved,onSelect,follow='HAM'){
 const sim=runUniverse(D,{...cfg,trace:true},bonus)
 if(sim.rows.some(x=>!saved.rows.some(y=>y.id===x.id&&x.rank===y.rank&&Math.abs(x.elapsed-y.elapsed)<.01)))throw Error('计时版本不同，请重新推演该赛季')
 const byName=Object.fromEntries(D.cars.map(c=>[c.name,c]))
 const sides=[D.cars.map(c=>({id:c.name,ends:c.end,rank:c.rank,first:c.st[0][1],plan:c.st.slice(1).map(([n,k])=>[n-1,k]),out:c.dnf||c.dns,status:c.dns?'DNS':c.dnf?'DNF':''})),sim.rows]
 const end=Math.max(...sides.flat().map(c=>c.ends.at(-1)))
 const dlg=studio('双屏回放　/　'+D.title,'<div class=tools><select id=prRound aria-label="回放分站">'+calendar.map(e=>'<option value="'+e.key+'" '+(e.key===D.key?'selected':'')+'>R'+e.round+' '+e.name+'</option>').join('')+'</select><select id=prDriver aria-label="跟随车手">'+sides[0].map(c=>'<option '+(c.id===follow?'selected':'')+'>'+c.id+'</option>').join('')+'</select><button id=prSingle>只看模拟</button><button id=prPlay class=hot>▶ 播放</button><select id=prSpeed aria-label="回放倍速">'+[1,5,10,30,60,120].map(n=>'<option value="'+n+'" '+(n===30?'selected':'')+'>'+n+'×</option>').join('')+'</select><b id=prTime></b></div><input type=range id=prSeek aria-label="同步比赛时间" min=0 max="'+end+'" step=any value=0><div id=prGain class=brief></div><div class=duo>'+['历史','模拟'].map((title,i)=>'<section><h3>'+title+'<small id=prLap'+i+'></small></h3><canvas id=prMap'+i+'></canvas><div id=prStint'+i+'></div><div id=prRank'+i+'></div></section>').join('')+'</div><p>共用比赛时钟。地图按每圈用时沿赛道插值，途中排名按完成圈数和圈内进度估算。停表时间计入该圈，最终排名按结算和罚时显示。</p>')
 let t=0,playing=false,last=performance.now(),frame
 const track=D.track,xs=track.map(p=>p[1]),ys=track.map(p=>p[2]),x0=Math.min(...xs),y0=Math.min(...ys),dx=Math.max(...xs)-x0,dy=Math.max(...ys)-y0
 function draw(i,rows){
  const canvas=$('prMap'+i),w=canvas.clientWidth,h=canvas.clientHeight
  if(!w)return
  const scale=Math.min((w-50)/dx,(h-35)/dy),p=([u,x,y])=>[w/2+(x-x0-dx/2)*scale,h/2+(y-y0-dy/2)*scale]
  const g=canvas.getContext('2d')
  canvas.width=w*2;canvas.height=h*2;g.scale(2,2)
  g.beginPath();for(const q of track)g.lineTo(...p(q));g.closePath();g.lineWidth=4;g.strokeStyle=tone('soft');g.stroke()
  for(const r of rows.slice().sort((a,b)=>Number(a.id===$('prDriver').value)-Number(b.id===$('prDriver').value))){
   if(r.done&&r.out)continue
   const u=r.progress%1,j=track.findIndex(a=>a[0]>=u),a=track[j>0?j-1:0],b=track[j<0?0:j],f=j<=0?0:(u-a[0])/(b[0]-a[0]||1)
   const [x,y]=p(a.map((z,k)=>z+f*(b[k]-z))),follow=r.id===$('prDriver').value
   g.fillStyle=byName[r.id].color;g.strokeStyle=tone('ink');g.lineWidth=follow?2:1
   g.beginPath();g.arc(x,y,follow?7:4,0,7);g.fill();g.stroke()
   if(follow){g.font='bold 12px monospace';g.textAlign='center';g.fillStyle=tone('ink');g.fillText(r.id,x,y-10)}
  }
 }
 function paint(){
  $('prTime').textContent=new Date(1000*t).toISOString().slice(11,19);$('prSeek').value=t
  const id=$('prDriver').value,actual=byName[id].end,other=sim.rows.find(c=>c.id===id).ends
  const lap=Math.min(actual.findLastIndex(x=>x<=t),other.findLastIndex(x=>x<=t))
  const gain=n=>actual[n]-other[n],fmt=x=>(x>=0?'快 ':'慢 ')+Math.abs(x).toFixed(2)+' 秒'
  $('prGain').textContent=lap>0?id+' · 同圈对比 L'+lap+'　模拟本圈'+fmt(gain(lap)-gain(lap-1))+'　累计'+fmt(gain(lap))+'（不含赛后罚时）':'双方完成首圈后显示同圈用时差'
  sides.forEach((entries,i)=>{
   const rows=entries.map(c=>{
    const n=c.ends.findLastIndex(x=>x<=t),done=n===c.ends.length-1
    const progress=n+(done?0:(t-c.ends[n])/(c.ends[n+1]-c.ends[n]))
    const pit=c.plan.findLast(([j])=>j<=n)
    return {...c,n,progress,done,tyre:pit?.[1]||c.first,age:n-(pit?.[0]||0)+(done?0:1)}
   })
   const finished=rows.every(r=>r.done)
   rows.sort((a,b)=>finished?(a.rank||99)-(b.rank||99):b.progress-a.progress||a.ends[a.n]-b.ends[b.n]||(byName[a.id].grid||99)-(byName[b.id].grid||99))
   const n=Math.min(D.total,rows[0].n+1),focus=rows.find(c=>c.id===$('prDriver').value)
   $('prLap'+i).textContent=finished?'完赛':'L'+n+' / '+D.total+' · '+(i?sim.flags:D.cond)[n]
   draw(i,rows)
   $('prStint'+i).textContent=focus.id+'　'+focus.first+' → '+(focus.plan.map(p=>'L'+p.join(' ')).join(' → ')||'不停')
   const html=rows.map((r,j)=>'<button data-follow="'+r.id+'" class="'+(r===focus?'chosen':'')+'"><span>'+(finished?(r.rank||'—'):j+1)+'</span><strong>'+r.id+'</strong><span>'+(r.done&&r.out?r.status:r.done?'完赛':'L'+(r.n+1))+'</span><b>'+r.tyre+' '+r.age+'</b><span>'+r.plan.filter(x=>x[0]<=r.n).length+' 停</span></button>').join('')
   const board=$('prRank'+i)
   if(board._rows!==html){board.innerHTML=html;board._rows=html}
  })
 }
 const stop=()=>{playing=false;cancelAnimationFrame(frame);$('prPlay').textContent='▶ 播放'}
 function tick(now){
  if(!playing||!dlg.open)return
  if(now-last>=40){t=Math.min(end,t+(now-last)*$('prSpeed').value/1000);last=now;paint()}
  if(t===end)stop();else frame=requestAnimationFrame(tick)
 }
 $('prPlay').onclick=()=>{if(playing)return stop();if(t===end)t=0;playing=true;last=performance.now();$('prPlay').textContent='暂停';frame=requestAnimationFrame(tick)}
 $('prDriver').onchange=paint
 $('prSeek').oninput=e=>{stop();t=+e.target.value;paint()}
 $('prSingle').onclick=e=>{e.target.textContent=dlg.querySelector('.duo').classList.toggle('single')?'双屏对比':'只看模拟';paint()}
 $('prRound').onchange=e=>{stop();dlg.close();onSelect(calendar.findIndex(x=>x.key===+e.target.value))}
 dlg.querySelector('.duo').onclick=e=>{const b=e.target.closest('[data-follow]');if(b){$('prDriver').value=b.dataset.follow;paint()}}
 const resize=new ResizeObserver(paint);resize.observe($('prMap1'))
 dlg.addEventListener('close',()=>{playing=false;cancelAnimationFrame(frame);resize.disconnect()},{once:true})
 paint()
}
