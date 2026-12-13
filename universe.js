function installUniverse(pause){
 const key='apex44-universes-1',modes={hist:'历史',ai:'AI 工程师',god:'上帝视角',manual:'手动'},finish={keep:'保留历史',restore:'恢复完赛',out:'指定退赛'}
 const ids=Object.keys(people).sort(),base=(mode='hist')=>({drivers:Object.fromEntries(ids.map(id=>[id,{mode,finish:'keep'}])),races:{},duel:true})
 const fresh=()=>({name:'新赛季',cfg:base()})
 let cancelPending
 let db={slot:0,items:[{...fresh(),name:'我的赛季'}]},busy=false,token=0,worker,section='edit',round=0,focus='HAM',issue='',unavailable=false
 try{db=JSON.parse(localStorage.getItem(key))||db}catch{}
 const current=()=>db.items[db.slot],cfg=()=>current().cfg
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(db));unavailable=false}catch{unavailable=true}}
 const opts=(map,x)=>Object.entries(map).map(([k,v])=>'<option value="'+esc(k)+'" '+(k==x?'selected':'')+'>'+esc(v)+'</option>').join('')
 const choose=(map,x,attr)=>'<select '+attr+'>'+opts(map,x)+'</select>'
 const button=(id,text,cl='')=>'<button id="'+id+'" class="'+cl+'">'+text+'</button>'
 const delta=x=>'<span class="'+(x>0?'up':x<0?'down':'')+'">'+(x>0?'+':'')+x+'</span>'
 const pos=x=>x?'P'+x:'—',plan=p=>p.map(([n,k])=>n+k).join(' → ')||'不停'
 const table=(head,body)=>'<div class=mvscroll><table><thead><tr>'+head.split('|').map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table></div>'
 const raceList=Object.fromEntries(calendar.map(r=>[r.round,'R'+r.round+' '+r.name]))
 const memo=new Map(),info=$('mvInfo'),content=$('mvBody')
 const setMsg=text=>info.textContent=text
 async function getRace(r){
  if(memo.has(r.key))return memo.get(r.key)
  let D,bonus={}
  if(globalThis.packs?.[r.key]){
   const bytes=Uint8Array.from(atob(packs[r.key]),c=>c.charCodeAt(0))
   D=JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text())
   for(let [id,,,,s] of r.results)bonus[id]=s
  }else{
   D=window.apex.D.key===r.key?structuredClone(window.apex.D):await readRace(r.key,true)
   if(r.sprint)for(const s of await session('session_result',r.sprint))bonus[D.roster[s.driver_number]?.name]=s.points||0
  }
  for(const c of D.cars){c.grid=c.pos?.[0]?.[1];for(const k of ['gap','pos','xy','seg'])delete c[k]}
  delete D.weather;delete D.flags
  Object.assign(D,{stock:insights[r.key].stock,passing:insights[r.key].passing})
  const item={D,bonus};memo.set(r.key,item);return item
 }
 function changed(){
  delete current().result;save()
  setMsg(unavailable?'浏览器无法保存，请保留当前页面。':'设置已修改 · 请重新推演')
  $('mvReport').disabled=true;$('mvReplay').disabled=true
 }
 let simple=!expert
 $('mvLevel').onclick=()=>{simple=!simple;section='edit';draw()}
 function guided(){
  const c=cfg(),active=ids.filter(id=>c.drivers[id].mode!=='hist')
  const custom=calendar.filter(r=>{
   const pick=c.races[r.key]
   return pick&&(Object.keys(pick.drivers||{}).length||pick.zones?.length)
  }).map(r=>r.name)
  const restored=ids.filter(id=>c.drivers[id].finish==='restore')
  const extras=ids.filter(id=>c.drivers[id].priority||c.drivers[id].clean)
  const type=active.length===0?'hist':active.length===1&&c.drivers[active[0]].mode==='god'?'one':active.length===ids.length&&active.every(id=>c.drivers[id].mode==='god')?'all':'other'
  if(type==='one')focus=active[0]
  const preset={hist:'按历史策略',one:'只优化一位车手',all:'优化所有车手'}
  if(type==='other')preset.other='自定组合 · '+active.length+' 人'
  const overrides=[
   custom.length?'单站优先 · '+custom.join('、'):'',
   restored.length?'尝试恢复完赛 · '+restored.join('、'):'',
   extras.length?'慢停修正或队内优先 · '+extras.join('、'):''
  ].filter(Boolean)
  const summary=type==='one'?focus+' 预知天气与旗况，其余车手沿用历史策略。':type==='all'?'所有车手都预知天气与旗况，重新选择进站圈和轮胎。':type==='hist'?'全季默认沿用历史进站计划。':active.map(id=>id+' · '+modes[c.drivers[id].mode]).join('，')
  content.innerHTML='<div class=seasonBrief><label>进站策略'+choose(preset,type,'id=quickType')+'</label>'+
   (type==='one'?'<label>目标车手'+choose(Object.fromEntries(ids.map(id=>[id,id+' · '+people[id][0]])),focus,'id=quickWho')+'</label>':'')+
   '<p>'+esc(summary)+'</p><label class=traffic><input id=quickDuel type=checkbox '+(c.duel?'checked':'')+'> 考虑车流与超车</label>'+
   (overrides.length?'<aside><b>同时生效</b>'+overrides.map(t=>'<p>'+esc(t)+'</p>').join('')+'</aside>':'')+'</div>'
  const apply=(mode,id)=>{
   if(current().result&&!confirm('修改会清除当前模拟结果。需要保留时请先复制设置。继续？'))return draw()
   focus=id
   for(const who of ids)c.drivers[who].mode=mode==='all'||mode==='one'&&who===focus?'god':'hist'
   changed();draw()
  }
  $('quickType').onchange=e=>apply(e.target.value,focus)
  if($('quickWho'))$('quickWho').onchange=e=>apply('one',e.target.value)
  $('quickDuel').onchange=e=>{
   if(current().result&&!confirm('更改后需要重新推演，继续？'))return draw()
   c.duel=e.target.checked;changed()
  }
 }
 function draw(){
  const brief=simple&&section==='edit'
  $('mv').classList.toggle('shortcut',brief)
  $('mvLevel').textContent=brief?'调整单站与车手':'返回简易设置'
  $('mvRun').textContent=brief?'推演 '+calendar.length+' 场正赛':'开始推演'
  const actions=$('mvSlot').parentElement
  if(brief)$('mvBody').after($('mvRun'))
  else actions.append($('mvRun'))
  $('mvLevel').hidden=section!=='edit'
  $('mvReplay').hidden=section!=='report'
  $('mvRun').hidden=section!=='edit'
  $('files').open=false
  $('mvTabs').style.display=brief&&current().result?'flex':''
  $('mvTabs').hidden=brief&&!current().result
  const u=current()
  $('mvSlot').innerHTML=opts(Object.fromEntries(db.items.map((x,i)=>[i,x.name])),db.slot)
  $('mvName').value=u.name
  $('mvReport').disabled=!u.result
  $('mvReplay').disabled=!u.result||u.result.version!==2
  $('mvTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.section===section))
  setMsg(issue||(unavailable?'存储空间不足，当前更改仅在本页有效。':u.result&&u.result.version!==2?'旧版存档 · 重新推演后可回放':brief?'2026 赛季 · '+calendar.length+' 场正赛，冲刺积分沿用历史':u.result?'已完成 23 场正赛 · 6 场冲刺赛积分沿用历史':'单站设置优先于全季默认。'))
  issue=''
  if(section==='edit')brief?guided():editor()
  if(section==='report')report()
  if(section==='compare')compare()
 }
 function editor(){
  const r=calendar[round-1],d=r&&memo.get(r.key)?.D
  const local=r?cfg().races[r.key]??={drivers:{},zones:[]}:null
  const list=d?d.cars.map(c=>c.name):['HAM',...ids.filter(x=>x!=='HAM')]
  const scope=local?local.drivers:cfg().drivers
  const modeMap=r?{...modes}:{hist:modes.hist,ai:modes.ai,god:modes.god}
  const restoreMap=r?finish:{keep:finish.keep,restore:finish.restore}
  const modeOptions=r?{inherit:'跟随全季',...modeMap}:modeMap
  const outOptions=r?{inherit:'跟随全季',...restoreMap}:restoreMap
  content.innerHTML='<div class=mvbar><strong>应用范围</strong>'+choose({'0':'全季默认',...raceList},round,'id=mvRound aria-label="设置范围"')+
   choose(modeMap,'god','id=mvAll aria-label="统一策略"')+button('mvApply','应用至全员')+
   button('mvRecover',r?'本站全员完赛':'全季恢复退赛')+(r?button('mvReset','清除本站干预'):'')+
   '<label><input type=checkbox id=mvDuel '+(cfg().duel?'checked':'')+'> 全场互动</label></div>'+
   '<p>'+(r?'本站 '+d.total+' 圈。正数加时，负数减时。手动输入进站圈和配方，如 15H 38M，留空表示不进站，干地完赛须使用两种配方。':'单站设置优先。选择具体分站可编辑进站、退赛、罚时、车损、天气和旗况。恢复完赛包含 DNS 和未分类。')+'</p>'+
   (r?zoneEditor(local,d):'')+
   table('车手|'+(r?'车队':'姓名')+'|'+(r?'历史结果|':'')+'策略|退赛处理|'+(r?'进站计划 / 退赛圈|加减秒数|车损秒/圈|':'')+'修正慢停|队内优先',
    list.map(id=>{
     const c=d?.cars.find(x=>x.name===id),o=scope[id]||{},parent=cfg().drivers[id],m=o.mode??parent.mode,f=o.finish??parent.finish
     const attr=k=>'data-field="'+k+'" aria-label="'+id+' '+k+'"'
     const mk=(k,txt)=>'<input type=checkbox '+attr(k)+' '+((o[k]??parent[k])?'checked':'')+' title="'+txt+'">'
     return '<tr data-driver="'+id+'"><td><b>'+id+'</b></td><td>'+esc(c?.team||people[id][0])+'</td>'+
      (r?'<td>'+(c.dns?'DNS':c.dnf?'DNF L'+(c.end.length-1):pos(c.rank))+'<br><small>估 S'+d.stock[id].S+' M'+d.stock[id].M+' H'+d.stock[id].H+'</small></td>':'')+
      '<td>'+choose(r?{...modeOptions,inherit:'沿用 · '+modes[parent.mode]}:modeMap,o.mode||'inherit',attr('mode'))+'</td><td>'+
      choose(r?{...outOptions,inherit:'沿用 · '+finish[parent.finish]}:restoreMap,o.finish||'inherit',attr('finish'))+'</td>'+
      (r?'<td>'+(m==='manual'?'<input type=text placeholder="15H 38M" '+attr('plan')+' value="'+(o.plan||[]).map(x=>x.join('')).join(' ')+'">':'')+
       (f==='out'?'<input type=number min=1 max='+d.total+' '+attr('lap')+' value="'+(o.lap||1)+'">':'')+'</td>'+
       ['penalty','damage'].map(k=>'<td><input type=number min="'+(k==='damage'?0:-120)+'" max="'+(k==='damage'?10:120)+'" step=.1 '+attr(k)+' value="'+(o[k]||0)+'"></td>').join(''):'')+
      '<td>'+mk('clean','消除高于基准的进站损失')+'</td><td>'+mk('priority','全场互动时队友让车')+'</td></tr>'
    }).join(''))
  $('mvRound').onchange=e=>selectRound(+e.target.value)
  $('mvDuel').onchange=e=>{cfg().duel=e.target.checked;changed()}
  $('mvApply').onclick=()=>{for(const id of list)(scope[id]??={}).mode=$('mvAll').value;editor();changed()}
  $('mvRecover').onclick=()=>{for(const id of list)(scope[id]??={}).finish='restore';editor();changed()}
  if(r){
   $('mvReset').onclick=()=>{delete cfg().races[r.key];editor();changed()}
   bindZones(local,d)
  }
  content.querySelectorAll('[data-field]').forEach(input=>input.onchange=()=>{
   const id=input.closest('tr').dataset.driver,k=input.dataset.field,o=scope[id]??={}
   let v=input.value
   if(input.type==='checkbox')v=input.checked
   if(input.type==='number'){
    if(!input.checkValidity()||!v){input.value=o[k]??(k==='lap'?1:0);setMsg('请输入范围内的有效数值');return}
    v=+v
   }
   if(k==='plan'){
    const arr=v.trim()?v.toUpperCase().trim().split(/[ ,，]+/):[]
    const parsed=arr.map(s=>[parseInt(s),s.at(-1)])
    if(arr.some((s,i)=>!/^\d{1,2}[SMHIW]$/.test(s)||parsed[i][0]<1||parsed[i][0]>=d.total||i&&parsed[i][0]<=parsed[i-1][0])){
     input.value=(o.plan||[]).map(x=>x.join('')).join(' ');setMsg('计划未保存。请按圈数递增输入，如 15H 38M。');return
    }
    v=parsed
   }
   if(v==='inherit')delete o[k];else o[k]=v
   if(k==='finish'&&v==='out')o.lap??=1
   if(k==='mode'||k==='finish'){
    const sc=content.querySelector('.mvscroll'),x=sc.scrollLeft,y=sc.scrollTop
    editor();content.querySelector('.mvscroll').scrollTo(x,y)
   }
   changed()
  })
 }
 function zoneEditor(local,d){
  return '<details id=mvEvents '+(local.zones.length?'open':'')+'><summary>赛会与天气 · '+local.zones.length+' 项覆盖</summary><p>从历史退赛恢复后，对应的安全车仍保留。可将原旗况区间覆盖为绿旗，后添加的同类设置优先。</p><div class=mvbar>'+
  choose({SC:'安全车',VSC:'虚拟安全车',RED:'红旗',GREEN:'恢复绿旗',dry:'干地',rain:'小雨',storm:'大雨'},'SC','id=mvKind')+
  '从 <input id=mvA type=number value=1 min=1 max='+d.total+'> 至 <input id=mvB type=number value=3 min=1 max='+d.total+'> 圈'+button('mvAdd','添加')+
  local.zones.map((e,i)=>'<button data-remove="'+i+'">'+e.label+' L'+e.a+'–'+e.b+' ×</button>').join('')+'</div><p>历史旗况　'+d.cond.map((v,i)=>v&&v!=='GREEN'&&d.cond[i-1]!==v?'L'+i+' '+v:'').filter(Boolean).join(' · ')+'</p></details>'
 }
 function bindZones(local,d){
  $('mvAdd').onclick=()=>{
   let a=+$('mvA').value,b=+$('mvB').value,kind=$('mvKind').value,level=({dry:0,rain:.5,storm:1})[kind]
   if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<a||b>d.total)return setMsg('请检查起止圈')
   local.zones.push({a,b,kind:level==null?kind:'wet',level,label:$('mvKind').selectedOptions[0].text})
   editor();changed()
  }
  content.querySelectorAll('[data-remove]').forEach(el=>el.onclick=()=>{local.zones.splice(+el.dataset.remove,1);editor();changed()})
 }
 function trend(races,id){
  let a=0,b=0,x=[0],y=[0]
  for(let race of races){
   let r=race.rows.find(q=>q.id===id)
   if(r){a+=r.points+r.bonus;b+=r.score+r.bonus}
   x.push(a);y.push(b)
  }
  const top=Math.max(1,a,b)
  const line=(v,c)=>'<polyline points="'+v.map((q,i)=>(30+i*29)+','+(112-101*q/top)).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="2.5"/>'
  return '<svg viewBox="0 0 720 135" width="100%" role="img" aria-label="'+id+' 逐站累计积分">'+
   '<g fill="currentColor" font-size="11"><text y="14">'+top+'</text><text y="113">0</text>'+
   [0,1,2,3].map(i=>'<path stroke="var(--rule)" d="M30 '+(112-i*33.67)+'h667"/>').join('')+
   [1,5,10,15,20,23].map(i=>'<text x="'+(19+i*29)+'" y="131">R'+i+'</text>').join('')+'</g>'+line(x,'var(--soft)')+line(y,'var(--accent)')+'</svg>'
 }
 let view='wdc',raceIndex=0
 function chase(list){
  const top=Math.max(1,list[0].score)
  const colors=['var(--accent)','var(--good)','var(--soft)']
  return '<details><summary>争冠走势　·　'+list[0].id+' '+(list[0].clinch?'R'+list[0].clinch+' 末锁定':'按名次决胜')+'</summary><div class=mvtrend>'+
   list.slice(0,3).map((x,i)=>'<b style="color:'+colors[i]+'">'+x.id+'</b>　').join('')+
   '<svg viewBox="0 0 720 135" width="100%" role="img" aria-label="前三名逐站积分"><g fill="currentColor" font-size="11"><text y="14">'+top+'</text><text y="113">0</text>'+
   [0,1,2,3].map(i=>'<path stroke="var(--rule)" d="M30 '+(112-i*33.67)+'h667"/>').join('')+
   [1,5,10,15,20,23].map(i=>'<text x="'+(19+i*29)+'" y="131">R'+i+'</text>').join('')+'</g>'+
   list.slice(0,3).map((x,i)=>'<polyline points="30,112 '+x.history.map((q,j)=>(59+j*29)+','+(112-101*q/top)).join(' ')+'" fill="none" stroke="'+colors[i]+'" stroke-width="2.5"/>').join('')+'</svg></div></details>'
 }
 function report(){
  const {races,lists}=current().result
  const d=lists[0].find(x=>x.id===focus)
  content.innerHTML='<div class=mvbar>'+choose({wdc:'车手积分榜',wcc:'车队积分榜',driver:'车手分析',race:'分站结果'},view,'id=mvView')+
   (view==='driver'?choose(Object.fromEntries(ids.map(id=>[id,id])),focus,'id=mvFocus'):view==='race'?choose(raceList,raceIndex+1,'id=mvPick'):'')+
   '<b>WDC　'+lists[0][0].id+'　'+lists[0][0].score+'</b><b>WCC　'+lists[1][0].id+'　'+lists[1][0].score+'</b>'+button('mvExport','导出 CSV')+'</div>'
  if(view==='driver'){
   content.innerHTML+='<div class=mvtrend><strong>'+focus+'　'+d.base+' → '+d.score+' 分　'+delta(d.score-d.base)+'</strong>　历史灰线 · 模拟红线'+trend(races,focus)+'</div>'+
   table('分站|历史|模拟|积分变化|策略|历史进站|模拟进站|状态',races.map((race,i)=>{
    const r=race.rows.find(x=>x.id===focus)
    return r?'<tr><td><button data-detail="'+i+'">'+raceList[i+1]+'</button></td><td>'+pos(r.actual)+'</td><td>'+pos(r.rank)+'</td><td>'+delta(r.delta)+'</td><td>'+modes[r.mode]+'</td><td>'+plan(r.history)+'</td><td>'+plan(r.plan)+'</td><td>'+r.status+'</td></tr>':''
   }).join(''))
  }else if(view==='race'){
   content.innerHTML+=table('模拟|车手|实际|正赛积分|变化|策略|起步|模拟进站|用时变化 / 补跑|状态|互动损失',races[raceIndex].rows.map(r=>
    '<tr><td>'+pos(r.rank)+'</td><td><button data-focus="'+r.id+'">'+r.id+'</button></td><td>'+pos(r.actual)+'</td><td>'+r.score+'</td><td>'+delta(r.delta)+'</td><td>'+modes[r.mode]+'</td><td>'+r.first+'</td><td>'+plan(r.plan)+'</td><td>'+(r.restore?'估算 '+r.missing+' 圈':r.out?'—':(r.elapsed-r.actualTime).toFixed(2)+' s')+'</td><td>'+r.status+'</td><td>'+r.traffic.toFixed(2)+' s</td></tr>').join(''))
  }else{
   const list=lists[view==='wdc'?0:1]
   content.innerHTML+=chase(list)+'<p>点车手查看逐站变化。冠军占比来自 500 次逐圈抽样，保留策略和退赛名单。胜场和领奖台仅计正赛。</p>'+
    table('模拟排名|'+(view==='wdc'?'车手':'车队')+'|原排名|原积分|模拟积分|变化|胜场|领奖台|冠军占比',list.map((x,i)=>'<tr><td>'+(i+1)+'</td><td>'+(view==='wdc'?'<button data-focus="'+x.id+'">'+x.id+'</button>':x.id)+'</td><td>'+x.baseRank+'</td><td>'+x.base+'</td><td><b>'+x.score+'</b></td><td>'+delta(x.score-x.base)+'</td><td>'+x.wins+'</td><td>'+x.podium+'</td><td>'+(x.odds/5).toFixed(1)+'%</td></tr>').join(''))
  }
  if(view==='driver'&&d){
   const changes=races.flatMap((race,i)=>{
    const r=race.rows.find(q=>q.id===focus)
    return r&&r.delta?[{r,i}]:[]
   }).sort((a,b)=>Math.abs(b.r.delta)-Math.abs(a.r.delta))
   const summary=document.createElement('div')
   summary.className='brief'
   summary.innerHTML='<strong>积分变化最大分站</strong>　'+(changes.slice(0,3).map(({r,i})=>'<button data-detail="'+i+'">'+raceList[i+1]+' '+(r.delta>0?'+':'')+r.delta+' 分</button>').join(' ' )||'各站积分不变')+'<p>点击分站核对进站、车流损失和退赛。模拟差值无法单独证明某次决策导致失分。</p>'
   content.querySelector('.mvtrend').after(summary)
  }
  if(view==='race'){
   const row=races[raceIndex].rows.find(q=>q.id===focus)
   if(row){
    const note=document.createElement('div')
    note.className='brief'
    note.textContent=focus+' · '+plan(row.history)+' → '+plan(row.plan)+' · 模拟车流损失 '+row.traffic.toFixed(2)+' 秒 · '+(row.status||'完赛')+' · 积分变化 '+row.delta+'。点击回放本站核对具体圈次。'
    content.querySelector('.mvbar').after(note)
   }
  }
  $('mvView').onchange=e=>{view=e.target.value;report()}
  if($('mvFocus'))$('mvFocus').onchange=e=>{focus=e.target.value;report()}
  if($('mvPick'))$('mvPick').onchange=e=>{raceIndex=e.target.value-1;report()}
  content.querySelectorAll('[data-focus]').forEach(b=>b.onclick=()=>{focus=b.dataset.focus;view='driver';report()})
  content.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>{raceIndex=+b.dataset.detail;view='race';report()})
  if(view==='race'){
   const b=document.createElement('button');b.textContent='回放本站';b.onclick=()=>playRace(raceIndex)
   $('mvExport').before(b)
  }
  $('mvExport').onclick=()=>{
   const csv=['series,rank,entry,historical,simulated,delta,wins,podiums,champion_share']
   lists.forEach((l,j)=>l.forEach((x,i)=>csv.push([j?'WCC':'WDC',i+1,x.id,x.base,x.score,x.score-x.base,x.wins,x.podium,x.odds/500].join(','))))
   const a=document.createElement('a');a.download='APEX44-2026-universe.csv';a.href=URL.createObjectURL(new Blob([csv.join('\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  }
 }
 function compare(){
  content.innerHTML='<div class=mvbar>比较车手 '+choose(Object.fromEntries(ids.map(id=>[id,id])),focus,'id=mvFocus')+'</div>'+
   table('存档|WDC|WCC|'+focus+' 排名|积分|变化|胜场|领奖台',db.items.map((u,i)=>{
    if(!u.result)return '<tr><td>'+esc(u.name)+'</td><td colspan=7>未推演</td></tr>'
    const [a,b]=u.result.lists,d=a.find(x=>x.id===focus)
    return '<tr><td><button data-slot="'+i+'">'+esc(u.name)+'</button></td><td>'+a[0].id+'</td><td>'+b[0].id+'</td><td>'+(a.indexOf(d)+1)+'</td><td>'+d.score+'</td><td>'+delta(d.score-d.base)+'</td><td>'+d.wins+'</td><td>'+d.podium+'</td></tr>'
   }).join(''))
  $('mvFocus').onchange=e=>{focus=e.target.value;compare()}
  const eligible=db.items.filter(s=>s.result)
  if(eligible.length>=2){
   const rows=calendar.map((r,i)=>[r.name,...eligible.map(s=>{
    const a=s.result.races[i]?.rows.find(x=>x.id===focus)
    return a?delta(a.delta):'—'
   })])
   content.insertAdjacentHTML('beforeend','<p>'+focus+' 各站相对历史积分变化 · 要单独评估车流影响，请复制同一方案后仅切换全场互动。</p>'+sheet(['分站',...eligible.map(s=>esc(s.name).replaceAll('|','／')+(s.cfg.duel?' · 互动':' · 独立'))].join('|'),rows))
  }
  content.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{db.slot=+b.dataset.slot;section='report';save();draw()})
 }
 function lock(on){
  $('busyHint').hidden=!on
  $('busyHint').textContent=current().name+' · 停止后保留已读取的数据和原有完整结果。'
  busy=on;$('mvControls').inert=on;$('mvCancel').hidden=!on;$('mvProgress').hidden=!on
  $('mvProgress').value=0
 }
 async function selectRound(n){
  const job=++token
  try{
   if(n&&!memo.has(calendar[n-1].key)){
    lock(true);setMsg('读取 '+raceList[n]+' …')
    await getRace(calendar[n-1])
   }
   if(job!==token)return
   round=n;editor()
  }catch(e){if(job===token){editor();setMsg('分站读取失败 · '+e.message);return}}
  finally{if(job===token)lock(false)}
  setMsg(n?'单站覆盖优先于全季设置。':'全季默认设置')
 }
 async function simulate(){
  const job=++token,settings={...structuredClone(cfg()),sample:true},races=[]
  lock(true)
  const source=runUniverse.toString()+'\n'+seasonReport.toString()+'\nonmessage=e=>{const {D,bonus,settings,races}=e.data;postMessage(races?seasonReport(races):runUniverse(D,settings,bonus))}'
  const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
  try{
   worker=new Worker(url)
   const compute=data=>new Promise((resolve,reject)=>{cancelPending=reject;worker.onmessage=e=>resolve(e.data);worker.onerror=e=>reject(Error(e.message));worker.postMessage(data)})
   for(const r of calendar){
    setMsg('推演 '+r.round+' / 23　'+r.name+'　·　已读取的分站会保留在本页')
    const inputs=await getRace(r)
    if(job!==token)return
    races.push(await compute({...inputs,settings}))
    if(job!==token)return
    $('mvProgress').value=r.round
   }
   setMsg('汇总积分 · 500 次逐圈抽样')
   const lists=await compute({races})
   if(job!==token)return
   for(const race of races)for(const r of race.rows){delete r.noise;delete r.risk}
   const optimized=ids.filter(id=>cfg().drivers[id].mode!=='hist');if(optimized.length===1)focus=optimized[0]
   current().result={races,lists,version:2};save();section='report';view=ids.filter(id=>cfg().drivers[id].mode!=='hist').length===1?'driver':'wdc';draw()
  }catch(e){if(job===token)setMsg('中断于 R'+(races.length+1)+' · '+e.message+' · 可再次运行')}
  finally{URL.revokeObjectURL(url);if(job===token){worker?.terminate();lock(false)}}
 }
 $('mvCancel').onclick=()=>{token++;cancelPending?.(Error('cancelled'));worker?.terminate();lock(false);draw();setMsg('已停止 · 保留之前的完整结果')}
 async function playRace(idx){
  const r=calendar[idx],job=++token
  lock(true);setMsg('重建 '+r.name+' 的逐圈计时…')
  try{
   const {D,bonus}=await getRace(r)
   if(job!==token)return
   parallel(D,cfg(),bonus,current().result.races[idx],playRace,focus)
   raceIndex=idx;setMsg('已核对完赛用时与名次')
  }catch(e){setMsg('无法回放 · '+e.message)}
  finally{if(job===token)lock(false)}
 }
 $('mvReplay').onclick=()=>playRace(view==='race'?raceIndex:Math.max(0,round?round-1:calendar.findIndex(e=>e.key===window.apex.D.key)))
 scenarioTransfer({current,msg:setMsg,append(item){
  if(busy||db.items.length>=8)return setMsg('请先停止推演并确保有空余存档。')
  db.items.push(item);db.slot=db.items.length-1;section='edit';round=0;save();draw()
 }})
 $('mvRun').onclick=simulate
 $('mvSlot').onchange=e=>{db.slot=+e.target.value;round=0;section=current().result?'report':'edit';save();draw()}
 $('mvName').onchange=e=>{current().name=e.target.value.trim()||'赛季 '+(db.slot+1);save();draw()}
 for(const id of ['mvNew','mvCopy'])$(id).onclick=()=>{
  if(db.items.length>=8)return setMsg('最多保留 8 个赛季，请先删除不用的存档。')
  db.items.push(id==='mvNew'?{...fresh(),name:'赛季 '+(db.items.length+1)}:{name:current().name+' 副本',cfg:structuredClone(cfg())})
  db.slot=db.items.length-1;round=0;section='edit';save();draw()
 }
 $('mvDelete').onclick=()=>{if(confirm('删除「'+current().name+'」及其模拟结果？')){db.items.splice(db.slot,1);if(!db.items.length)db.items.push(fresh());db.slot=0;round=0;section='edit';save();draw()}}
 $('mvTabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{section=b.dataset.section;draw()})
 $('universeBtn').onclick=()=>{pause();simple=!expert;$('mv').showModal();if(!busy)draw()}
 $('mv').oncancel=e=>{if(busy)e.preventDefault()}
 $('mvClose').onclick=()=>{if(busy){setMsg('当前正在计算。请先点击停止，或等待完成。');return}$('mv').close()}
}
