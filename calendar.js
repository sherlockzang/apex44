// Each round owns its driver/team pairs, including mid-season transfers.
function calendarScores(year,keys,teams=false,simulated=null){
 const races=new Map((seasons[year]||[]).map(r=>[r.key,r]))
 if(!keys.length||new Set(keys).size!==keys.length||keys.some(k=>!races.has(k)))throw Error('请选择同一赛季内不重复的分站')
 const rows=new Map()
 for(const [i,key] of keys.entries()){
  const race=races.get(key)
  for(const [id,team,actual,pts,sprint] of race.results){
   const entry=teams?team:id
   const item=rows.get(entry)||{entry,score:0,bonus:0,places:Array(30).fill(0),
    trend:Array(i).fill(0),race:Array(keys.length).fill(0),sprint:Array(keys.length).fill(0)}
   const alt=simulated?.get(key)?.find(r=>r.id===id)
   const place=alt?alt.rank:actual
   const regular=alt?.score??pts
   item.race[i]+=regular
   item.sprint[i]+=sprint
   item.score+=regular+sprint
   item.bonus+=sprint
   if(place)item.places[place]++
   rows.set(entry,item)
  }
  for(const item of rows.values())item.trend.push(item.score)
 }
 return [...rows.values()].sort((a,b)=>{
  if(b.score!==a.score)return b.score-a.score
  for(let n=1;n<a.places.length;n++)if(a.places[n]!==b.places[n])return b.places[n]-a.places[n]
  return a.entry.localeCompare(b.entry)
 })
}
function schedule(initial,recent=false){
 const store='apex44-schedules-v3'
 const dialog=$('studio')
 let year=initial,all,keys,saves=[],through,teams=false,source='',dirty=false,title=''
 try{saves=JSON.parse(localStorage.getItem(store)||'[]').filter(s=>{
  try{return typeof s.name==='string'&&!!calendarScores(s.year,s.keys)}catch{return false}
 })}catch{}
 let scenarios=[]
 try{scenarios=JSON.parse(localStorage.getItem('apex44-universes-1')).items.filter(s=>s.result?.races?.length===23)}catch{}
 function reset(y){
  year=y;all=seasons[y];keys=all.map(r=>r.key);through=keys.length;source='';dirty=false;title=''
 }
 reset(year)
 if(recent&&saves.length){
  const s=saves.at(-1);reset(s.year);keys=s.keys.slice();title=s.name;through=keys.length
 }
 const label=k=>all.find(r=>r.key===k).name
 const buttons=()=>keys.map((k,i)=>'<div class=leg><span>'+String(i+1).padStart(2,'0')+'</span><b>'+label(k)+(all.find(r=>r.key===k).sprint?' <small>冲刺</small>':'')+'</b>'+
 ['↑','↓','×'].map((t,j)=>'<button aria-label="'+['提前','推后','移除'][j]+label(k)+'" data-move="'+i+','+j+'" '+(j===0&&!i||j===1&&i===keys.length-1?'disabled':'')+'>'+t+'</button>').join('')+'</div>').join('')
 studio('自定义赛历','<div class=tools><select id=calYear aria-label="赛季">'+Object.keys(seasons).reverse().map(y=>'<option>'+y+'</option>').join('')+'</select><select id=calSaved aria-label="已保存的赛历"></select><input id=calTitle maxlength=28 placeholder="给这份赛历起名"><button id=calSave class=hot>保存赛历</button><button id=calDelete>删除存档</button></div><p id=calNote role=status></p><div class=calGrid><div><div class=tools><b id=calCount></b><button id=calAll>恢复全季</button><button id=calNone>清空选择</button></div><div id=legs></div><div id=remaining></div></div><div><div class=tools><select id=calBoard aria-label="积分榜"><option>车手积分</option><option>车队积分</option></select><select id=calSource aria-label="正赛结果来源"></select><select id=calThrough aria-label="累计至"></select></div><div id=calScores></div></div></div>')
 function score(){
  const part=keys.slice(0,through)
  if(!part.length){$('calScores').textContent='从左侧或上方添加分站即可计算积分。';return}
  const alt=source?new Map(scenarios[+source].result.races.map(r=>[r.key,r.rows])):null
  const list=calendarScores(year,part,teams,alt)
  const i=part.length-1,weekend=all.find(r=>r.key===part[i])
  const head='排名|'+(teams?'车队':'车手')+'|总积分|本站正赛'+(weekend.sprint?'|本站冲刺':'')+'|胜场'
  const body=list.map((r,n)=>[n+1,'<button data-split="'+n+'">'+esc(r.entry)+'</button>','<b>'+r.score+'</b>','+'+r.race[i],...(weekend.sprint?['+'+r.sprint[i]]:[]),r.places[1]])
  const box=$('calScores')
  box.innerHTML='<p>截至第 '+through+' 站 · '+label(part[i])+'　/　点击名称查看逐站得分</p><div id=calSplit hidden></div>'+sheet(head,body)+'<p>同分按正赛各名次次数依次比较，仍相同则按名称排列。冲刺沿用历史成绩。</p>'
  const detail=$('calSplit')
  box.onclick=e=>{
   const n=e.target.dataset.split
   if(n==null)return
   if(n==='close'){detail.hidden=true;return}
   const r=list[+n]
   const rows=part.map((key,j)=>[j+1+' · '+label(key),r.race[j],all.find(x=>x.key===key).sprint?r.sprint[j]:'—',r.trend[j]])
   detail.hidden=false
   detail.innerHTML='<div class=spread><strong>'+esc(r.entry)+' · '+r.score+' 分</strong><button data-split="close">收起明细</button></div>'+
    (part.length>1?graph([{id:esc(r.entry),vals:r.trend,bold:true}],false,part.map((_,j)=>'R'+(j+1))):'')+
    sheet('分站|正赛|冲刺|累计',rows)
   detail.scrollIntoView({block:'nearest'})
  }
 }
 function draw(note=''){
  $('calNote').textContent=note||'先选赛季，再用 ↑ ↓ 调整顺序。移除比赛后可从列表下方重新添加，原始赛历始终保留。'
  $('calYear').value=year;$('calTitle').value=title
  $('calSaved').innerHTML='<option value="">打开已存赛历…</option>'+saves.map((s,i)=>'<option value="'+i+'">'+s.year+' · '+esc(s.name)+'</option>').join('')
  $('calSaved').value=String(saves.findIndex(s=>s.name===title&&s.year===year))
  if(!$('calSaved').value)$('calSaved').selectedIndex=0
  $('calDelete').disabled=!$('calSaved').value
  $('calSource').innerHTML='<option value="">历史成绩</option>'+(year==='2026'?scenarios.map((s,i)=>'<option value="'+i+'">模拟 · '+esc(s.name)+'</option>').join(''):'')
  $('calSource').value=source
  $('calCount').textContent=keys.length+' / '+all.length+' 站'
  $('calSave').disabled=!keys.length
  $('legs').innerHTML=buttons()
  $('remaining').innerHTML=all.filter(r=>!keys.includes(r.key)).map(r=>'<button data-add="'+r.key+'">＋ '+r.name+'</button>').join('')
  $('calThrough').innerHTML=keys.map((k,i)=>'<option value="'+(i+1)+'">至第 '+(i+1)+' 站 · '+label(k)+'</option>').join('')
  $('calThrough').value=through;score()
 }
 function update(){through=keys.length;dirty=true;draw('已重算 · 变更尚未保存')}
 $('legs').onclick=e=>{
  if(!e.target.dataset.move)return
  const [i,j]=e.target.dataset.move.split(',').map(Number),to=i+(j?1:-1)
  if(j===2)keys.splice(i,1)
  else [keys[i],keys[to]]=[keys[to],keys[i]]
  update()
 }
 $('remaining').onclick=e=>{if(e.target.dataset.add){keys.push(+e.target.dataset.add);update()}}
 $('calAll').onclick=()=>{keys=all.map(r=>r.key);update()}
 $('calNone').onclick=()=>{keys=[];update()}
 $('calThrough').onchange=e=>{through=+e.target.value;score()}
 $('calSource').onchange=e=>{source=e.target.value;score()}
 $('calBoard').onchange=e=>{teams=!!e.target.selectedIndex;score()}
 $('calYear').onchange=e=>{if(dirty&&!confirm('放弃未保存的修改并切换年份？')){e.target.value=year;return}reset(e.target.value);draw()}
 $('calTitle').oninput=e=>{title=e.target.value;dirty=true;$('calDelete').disabled=true}
 $('calSaved').onchange=e=>{
  if(!e.target.value)return draw()
  if(dirty&&!confirm('放弃未保存的修改？'))return draw()
  const s=saves[+e.target.value];reset(s.year);keys=s.keys.slice();title=s.name;through=keys.length;draw()
 }
 function persist(next){
  try{localStorage.setItem(store,JSON.stringify(next));saves=next;dirty=false;draw('已保存到本机 · 存档仅包含分站与顺序')}
  catch{$('calNote').textContent='本机存储不可用，未保存。'}
 }
 $('calSave').onclick=()=>{
  title=title.trim()||year+' · '+keys.length+' 站'
  const rest=saves.filter(s=>s.name!==title||s.year!==year)
  if(rest.length<saves.length&&!confirm('覆盖同名赛历？'))return
  persist([...rest,{year,name:title,keys:keys.slice()}])
 }
 $('calDelete').onclick=()=>{if(confirm('删除已保存的赛历？')){const i=+$('calSaved').value;title='';persist(saves.filter((s,j)=>j!==i))}}
 const closeButton=dialog.querySelector('button')
 const close=()=>{if(!dirty||confirm('放弃本次未保存的赛历修改？'))dialog.close()}
 closeButton.onclick=close
 dialog.oncancel=e=>{e.preventDefault();close()}
 dialog.addEventListener('close',()=>{
  dialog.oncancel=null;closeButton.onclick=()=>dialog.close()
 },{once:true})
 draw()
}
