function studio(title,html){
 const el=$('studio')
 $('studioTitle').textContent=title
 $('studioMain').innerHTML=html
 if(!el.open)el.showModal()
 return el
}
const cols=['#e34d32','#2b9e99','#9b72df','#ca981d','#4085dd','#f079bc']
function sheet(head,rows){
 return '<div class=pan><table><thead><tr>'+head.split('|').map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+(v??'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
const showN=(v,n=2)=>v==null?'—':v.toFixed(n)
const average=vs=>{vs=vs.filter(Number.isFinite);return vs.length?vs.reduce((a,b)=>a+b,0)/vs.length:null}
function graph(series,invert=false,labels=[]){
 const vs=series.flatMap(s=>s.vals).filter(Number.isFinite)
 if(!vs.length)return '<p>还没有足够的计时数据。</p>'
 const width=900,height=invert?465:205,min=Math.min(...vs),max=Math.max(...vs),count=Math.max(...series.map(s=>s.vals.length))
 const X=i=>48+i*(width-98)/Math.max(1,count-1),Y=n=>16+(height-38)*(invert?n-min:max-n)/(max-min||1)
 const svg=['<svg viewBox="0 0 '+width+' '+(height+10)+'" class=trend>']
 for(let i=0;i<=4;i++){
  const val=min+(max-min)*i/4
  svg.push('<path d="M45 '+Y(val)+'H855" stroke="var(--rule)"/><text x="2" y="'+(Y(val)+4)+'">'+showN(val,invert?0:2)+'</text>')
 }
 for(let i=0;i<count;i+=Math.max(1,Math.ceil(count/12)))svg.push('<text x="'+X(i)+'" y="'+height+'" text-anchor="middle">'+(labels[i]||'L'+(i+1))+'</text>')
 for(let [i,s] of series.entries()){
  let path='',end=-1
  s.vals.forEach((v,j)=>{if(!Number.isFinite(v))return;path+=(end===j-1&&j?'L':'M')+X(j)+' '+Y(v);end=j})
  const color=s.color||cols[i%cols.length]
  if(end<0)continue
  svg.push('<path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="'+(s.bold?3.3:1.6)+'"><title>'+s.id+'</title></path><circle cx="'+X(end)+'" cy="'+Y(s.vals[end])+'" r="3" fill="'+color+'"/>')
  if(invert&&end===count-1)svg.push('<text x="859" y="'+(Y(s.vals[end])+4)+'">'+s.id+'</text>')
 }
 return svg.join('')+'</svg>'
}
function analysis(id='HAM',team=false){
 const records=calendar.map(r=>({...insights[r.key].stats[id],title:'R'+r.round+' '+r.name,passing:insights[r.key].passing})).filter(x=>x.team)
 const el=studio('分析中心　/　2026','<div class=tools><button id=driverTab>车手分析</button><button id=ratingTab>车队策略</button><select id=analystWho aria-label="分析车手">'+Object.keys(people).sort().map(x=>'<option>'+x+'</option>').join('')+'</select></div><div id=report></div>')
 $('analystWho').value=id;$('analystWho').hidden=team
 $('analystWho').onchange=e=>analysis(e.target.value)
 $('driverTab').onclick=()=>analysis(id);$('ratingTab').onclick=()=>analysis(id,true)
 $(team?'ratingTab':'driverTab').className='hot'
 const box=$('report')
 if(team){
  const teams={}
  for(const r of calendar)for(const a of Object.values(insights[r.key].stats)){
   if(!a.timing)continue
   const q=teams[a.team]??={timing:[],choice:[],sc:[]}
   for(const k in q)q[k].push(...a[k])
  }
  const rows=Object.entries(teams).map(([team,x])=>{
   const parts=Object.values(x).map(average)
   return [team,...parts.map((a,i)=>showN(a,1)+'　('+Object.values(x)[i].length+')'),showN(average(parts),1)]
  }).sort((a,b)=>b[4]-a[4])
  box.innerHTML='<h3>与模型推荐策略的一致度　/　100</h3>'+sheet('车队|进站时机|配方|赛会响应|平均分',rows)+'<p>括号内为样本数。只计已完赛车手，独立优化每位车手并固定对手。实停前后 5 圈内的首个推荐停站，每差一圈从 100 扣 10 分，未匹配计 30 分。匹配后同配方 100 分、不同 40 分。模型建议在 SC、VSC 或红旗下停站且实际相差不超过一圈得 100 分，否则 0 分。各有样本项等权，分数反映与模型的一致度。</p>'
  return
 }
 const sum=k=>records.reduce((z,x)=>z+(x[k]||0),0),gap=records.reduce((z,x)=>z+x.match*(x.gap||0),0)/sum('match')
 box.innerHTML='<div class=summary2><b>'+id+'　'+sum('n')+' 净圈</b><b>同胎对队友　'+(Number.isFinite(gap)?showN(gap,3)+' s':'—')+'</b><b>近距离跟车　'+sum('follow')+' 圈</b><b>逐站独立估计　'+(sum('gain')>0?'+':'')+sum('gain')+' 分</b></div>'+
 '<p>相对车群中位圈速 · 秒　负值更快</p>'+graph([{id,vals:records.map(x=>x.rel)}],false,records.map(x=>x.title.split(' ')[0]))+
 sheet('分站|净圈|平均秒|队友|同胎圈|差值 s|衰退 s/圈|跟车圈|额外用时 s|可变积分',records.map(x=>[x.title,x.n,showN(x.pace,3),x.mate,x.match,showN(x.gap,3),showN(x.wear,3),x.follow,showN(x.loss),x.gain]))+
 '<p>净圈排除首圈、进出站、非绿旗、湿地和异常圈时。差值仅比同圈同配方。衰退取同段间隔 5 圈的斜率中位数并修正油耗。跟车指上圈末落后同胎队友 1.1 秒内，额外用时按相对车群的表现与自身其他净圈比较，无法归因于阻挡。可变积分只改本人策略，固定其他车手及历史退赛。与平行宇宙开启全场互动后的结果有差异。</p>'+
 '<h3>按本站超车活跃度分组</h3>'+sheet('赛道组|站数|相对车群 s/圈|策略可变积分', ['低','中','高'].map((name,i)=>{
   const group=records.filter(x=>(x.passing<.4?0:x.passing<.75?1:2)===i)
   return [name,group.length,showN(average(group.map(x=>x.rel)),3),group.reduce((s,r)=>s+(r.gain||0),0)]
 }))+'<p>用干地净圈的计时线顺序交换量除以比赛圈数，按 0.4 和 0.75 分组。该指标也受当场车流影响。</p>'+
 '<h3>每次进站　/　换胎前后</h3>'+sheet('分站|进站|维修区 s|净圈改善 s/圈|优化建议',records.flatMap(x=>x.pit.map(([n,t,v])=>[x.title,'L'+n,showN(t),showN(v,3),x.opt?.map(q=>q.join('')).join(' → ')||'—'])))+
 '<p>比较进站前后各 5 圈窗口的净圈中位数，每侧至少两圈。正值表示换胎后更快，未扣除维修区用时。</p>'
}
function broadcast(D,t,lead,car){
 const events=[],place=(c,s)=>c.pos.findLast(x=>x[0]<=s)?.[1]
 const add=(j,text,kind,when=lead[j-1],hot=false)=>{if(when>=0)events.push({j,text,kind,when,hot})}
 for(const [n,k,text] of insights[D.key].events)add(n,text,k,lead[n])
 for(const c of D.cars){
  for(const [j] of c.pit)add(j,c.name+' 进站','进站',c.end[j])
  if(c.dnf)add(Math.max(1,c.end.length-1),c.name+' 退赛','退赛',c.end.at(-1))
 }
 for(let n=1;n<=D.total;n++){
  const a=lead[n-1],b=lead[n]
  if(n>1&&D.cond[n]!==D.cond[n-1])add(n,({GREEN:'恢复绿旗',YELLOW:'黄旗',RED:'红旗'})[D.cond[n]]||D.cond[n],'旗况')
  if(!!D.rain[n]!==!!D.rain[n-1])add(n,D.rain[n]?'开始降雨':'雨停','天气')
  const cars=D.cars.filter(c=>c.end[n]).sort((x,y)=>x.end[n]-y.end[n])
  if(cars[1]&&cars[1].end[n]-b<1)add(n,cars[1].name+' 紧追 '+cars[0].name+'，差 '+(cars[1].end[n]-b).toFixed(3)+' 秒','争冠',cars[1].end[n],true)
  if(n<2)continue
  for(let [i,c] of cars.entries()){
   const prev=place(c,a),next=place(c,b)
   if(prev>next&&next&& !c.pit.some(([j])=>j===n||j===n-1)){
    const passed=cars.find(x=>place(x,a)===next&&place(x,b)>next&&!x.pit.some(([j])=>j===n||j===n-1))
    if(passed)add(n,c.name+' 超过 '+passed.name+'，升至 P'+next,'超车估计',b,next===1)
   }
  }
 }
 return events.sort((a,b)=>a.when-b.when)
}
function showTiming(D,car,t,blind,events,jump){
 const liveRank=c=>c.pos.findLast(x=>x[0]<=t)?.[1]??c.pos[0]?.[1]??99
 const all=blind?D.cars.slice().sort((a,b)=>liveRank(a)-liveRank(b)||a.name.localeCompare(b.name)):D.cars
 const cut=blind?t:Infinity,limit=c=>Math.max(0,c.end.findLastIndex(x=>x<=cut)),L=Math.max(...all.map(limit)),selected=new Set([car.name,'HAM','LEC','VER','NOR'])
 const dial=studio('观赛数据　/　'+D.title,'<div class=tools><button id=feed>文字直播</button><button id=high>精彩片段</button><button id=tyres>全场轮胎</button><button id=ranks>排名变化</button><button id=multi>多车对比</button></div><div id=timingBox></div>')
 const box=$('timingBox')
 function view(id){
  for(const x of ['feed','high','tyres','ranks','multi'])$(x).classList.toggle('hot',x===id)
  if(id==='feed'||id==='high'){
   box.innerHTML='<p>点击事件跳到发生前 5 秒。超车按圈末排名互换推断，赛会事件按圈定位。'+(blind?' 防剧透已开启。':'')+'</p>'+events.filter(e=>e.when<=cut&&(id==='high'?e.hot:e.when<=t)).reverse().map(e=>'<button class=bullet data-sec="'+e.when+'"><b>L'+e.j+'</b><small>'+esc(e.kind)+'</small>'+esc(e.text)+'</button>').join('')
   if(!box.querySelector('button'))box.innerHTML+='<p>当前还没有可显示的事件。</p>'
   box.querySelectorAll('button').forEach(b=>b.onclick=()=>{dial.close();jump(Math.max(0,b.dataset.sec-5))})
   return
  }
  if(!L){box.textContent='请先完成一圈。';return}
  if(id==='tyres'){
   box.innerHTML='<p>胎段宽度按圈数比例显示 · S 软　M 中　H 硬　I 半雨　W 全雨</p>'+all.filter(limit).map(c=>'<div class=stints><b>'+c.name+'</b>'+c.st.filter(s=>s[0]<=limit(c)).map(([n,k],i)=>{
    const len=Math.min(limit(c)+1,c.st[i+1]?.[0]||Infinity)-n
    return '<span title="L'+n+'–'+(n+len-1)+'" class="compound c'+k+'" style="width:'+len/L*90+'%">'+k+' '+len+'</span>'
   }).join('')+'</div>').join('')
   return
  }
  const rank=id==='ranks'
  const group=all.filter(c=>rank||selected.has(c.name))
  const series=group.map((c,i)=>({id:c.name,color:rank?c.color:cols[i%6],bold:c===car,vals:Array.from({length:L},(_,j)=>{
   const n=j+1
   if(n>limit(c))return null
   return rank?all.filter(x=>x.end[n]<c.end[n]).length+1:n<=limit(car)?c.end[n]-car.end[n]:null
  })}))
  box.innerHTML='<p>'+(rank?'按每圈通过计时线的次序绘制。':'相对 '+car.name+' 的累计用时，正值代表落后。最多选 6 人。')+'</p>'+graph(series,rank)+'<div class=tools>'+all.map(c=>'<button data-id="'+c.name+'" style="border-bottom:3px solid '+(series.find(s=>s.id===c.name)?.color||'transparent')+'">'+c.name+'</button>').join('')+'</div>'
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const x=b.dataset.id;if(selected.has(x))selected.delete(x);else if(selected.size<6)selected.add(x);view('multi')})
 }
 for(const id of ['feed','high','tyres','ranks','multi'])$(id).onclick=()=>view(id)
 view('feed')
}
