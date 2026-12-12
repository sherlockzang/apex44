const offlineEdition=typeof readRace==='undefined'
const endpoints=['session_result','laps','stints','pit','weather','position','intervals']
const raceUrls=r=>(catalog[r.key]?.archive?[...endpoints,'drivers','race_control']:endpoints).map(e=>[e,r.key]).concat(r.sprint?[['session_result',r.sprint]]:[])
let downloadJob=null
function openStorage(){
 const modal=studio('数据与离线使用',offlineEdition?'<p>独立 HTML 已内置所有分站。赛季方案可在「平行宇宙」导入、导出与分享。</p>':'<div class=tools><select id=cacheYear aria-label="离线赛季"><option>2026</option><option>2025</option><option>2024</option><option>2023</option></select><button id=downloadAll class=hot>下载所选赛季</button><button id=stopDownload>暂停</button><button id=clearData>清除比赛缓存</button></div><progress id=storeProgress></progress><p id=dlState role=status></p><div id=cacheRows></div><p>保存在当前浏览器，空间不足时系统可能回收缓存。清除比赛缓存不会删除策略存档。可用浏览器安装菜单或添加到主屏幕。打开「平行宇宙」可导出、导入和分享当前方案。</p>')
 if(offlineEdition)return
 let list=calendar
 $('cacheYear').onchange=e=>{list=e.target.value==='2026'?calendar:seasons[e.target.value];display().catch(fail)}
 if(globalThis.packs){$('studioMain').innerHTML='<p>独立版已内置 2026 全季、2025 澳大利亚、2024 银石和 2023 巴林。其他分站首次回放需要联网。全部赛历和历史积分可离线查看。</p>';return}
 const link=([e,k])=>'https://api.openf1.org/v1/'+e+'?session_key='+k
 const state=$('dlState'),rows=$('cacheRows')
 const display=async()=>{
  const cache=await caches.open('apex44-historical-1'),hits=new Set((await cache.keys()).map(r=>r.url))
  if(!modal.open||!$('downloadAll'))return
  rows.innerHTML=sheet('分站|已缓存|操作',list.map(r=>{
   const parts=raceUrls(r),n=parts.filter(q=>hits.has(link(q))).length
   return [r.name,n+' / '+parts.length,'<button data-key="'+r.key+'" '+(n===parts.length||downloadJob?'disabled':'')+'>'+(n===parts.length?'已就绪':'预载')+'</button>']
  }))
  rows.querySelectorAll('button').forEach(b=>b.onclick=()=>download(list.filter(x=>x.key==b.dataset.key)))
  $('cacheYear').disabled=$('downloadAll').disabled=$('clearData').disabled=!!downloadJob
  $('stopDownload').disabled=!downloadJob
  const progress=$('storeProgress')
  progress.max=list.flatMap(raceUrls).length;progress.value=list.flatMap(raceUrls).filter(x=>hits.has(link(x))).length
  state.textContent=downloadJob?.label||('已缓存 '+progress.value+' / '+progress.max+' 个全季数据文件。下载支持断点续传。')
 }
 const fail=e=>state.textContent='无法写入缓存，请检查空间和浏览器权限。'+e.message
 async function download(races){
  if(downloadJob)return
  const job=downloadJob={label:'准备下载…',stop:false}
  let result='下载完成'
  try{
   const cache=await caches.open('apex44-historical-1'),hits=new Set((await cache.keys()).map(r=>r.url))
   const items=races.flatMap(r=>raceUrls(r).map(q=>[r,q])).filter(([,q])=>!hits.has(link(q)))
   const start=Date.now()
   for(const [i,[r,q]] of items.entries()){
    if(job.stop){result='已暂停';break}
    job.label=r.name+' · '+(i+1)+' / '+items.length+' · 预计剩余 '+Math.ceil((items.length-i)*Math.max(2.2,i?(Date.now()-start)/1000/i:3)/60)+' 分钟'
    await display()
    const data=await session(...q)
    if(!await cache.match(link(q)))await cache.put(link(q),new Response(JSON.stringify(data)))
   }
  }catch(e){result='已暂停，可继续下载。'+e.message}
  finally{downloadJob=null;await display().catch(fail);state.textContent=result}
 }
 $('downloadAll').onclick=()=>download(list)
 $('stopDownload').onclick=()=>{if(downloadJob){downloadJob.stop=true;state.textContent='当前文件完成后暂停'}}
 $('clearData').onclick=async()=>{
  if(!confirm('仅删除本站已下载的比赛数据？策略存档保留。'))return
  await caches.delete('apex44-historical-1');recent.clear();await display()
 }
 display().catch(fail)
}
function scenarioTransfer({current,append,msg}){
 const payload=()=>JSON.stringify({version:2,name:current().name,cfg:current().cfg})
 function validate(text){
  if(text.length>200000)throw Error('文件过大')
  const x=JSON.parse(text),bad=()=>{throw Error('数据格式或取值无效')}
  if(x?.version!==2||typeof x.name!=='string'||typeof x.cfg?.duel!=='boolean')bad()
  const cfg={drivers:{},races:{},duel:x.cfg.duel}
  function drivers(source,L){
   const d={}
   for(const [id,o] of Object.entries(source)){
    if(!Object.hasOwn(people,id))bad()
    const a=d[id]={}
    for(let k of ['mode','finish'])if(k in o){
     const allowed=k==='mode'?['god','hist','ai',...(L?['manual']:[])]:['keep','restore',...(L?['out']:[])]
     if(!allowed.includes(o[k]))bad();a[k]=o[k]
    }
    for(let k of ['priority','clean'])if(k in o)a[k]=!!o[k]
    for(let [k,min,max] of [['lap',1,L],['penalty',-120,120],['damage',0,10]])if(k in o){
     if(!L||!Number.isFinite(o[k])||o[k]<min||o[k]>max||k==='lap'&&!Number.isInteger(o[k]))bad();a[k]=o[k]
    }
    if(a.finish==='out'&&!a.lap)bad()
    if(o.plan){
     if(!L||!Array.isArray(o.plan))bad()
     a.plan=o.plan.map(([n,t],i)=>{if(!Number.isInteger(n)||n<1||n>=L||i&&n<=o.plan[i-1][0]||typeof t!=='string'||!(/^[SMHIW]$/).test(t))bad();return [n,t]})
    }
   }
   return d
  }
  cfg.drivers=drivers(x.cfg.drivers,0)
  for(const id of Object.keys(people))cfg.drivers[id]={mode:'hist',finish:'keep',...cfg.drivers[id]}
  for(const [k,r] of Object.entries(x.cfg.races)){
   if(!calendar.some(y=>String(y.key)===k))bad()
   const L=insights[k].total
   cfg.races[k]={drivers:drivers(r.drivers,L),zones:r.zones.map(({a,b,level,kind})=>{
    if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<a||b>L||!['SC','VSC','RED','GREEN','wet'].includes(kind)||kind==='wet'&&![0,.5,1].includes(level))bad()
    return {a,b,level,kind,label:kind==='wet'?({'0':'干地','0.5':'小雨','1':'大雨'})[level]:kind}
   })}
  }
  return {name:x.name.slice(0,24),cfg}
 }
 $('mvBackup').onclick=()=>{
  const a=document.createElement('a');a.download='APEX44-2026.json';a.href=URL.createObjectURL(new Blob([payload()],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 $('mvImport').onclick=()=>$('mvFile').click()
 $('mvFile').onchange=async e=>{
  try{const f=e.target.files[0];if(f){if(f.size>500000)throw Error('文件过大');append(validate(await f.text()))}}catch(e){msg('导入失败 · '+e.message)}
  e.target.value=''
 }
 $('mvShare').onclick=async()=>{
  try{
   const data=new Blob([payload()]).stream().pipeThrough(new CompressionStream('gzip'))
   const hash=btoa(String.fromCharCode(...new Uint8Array(await new Response(data).arrayBuffer())))
   const url='https://sherlockzang.github.io/apex44/#season='+hash
   try{await navigator.clipboard.writeText(url);msg('已复制当前设置链接 · 不含结果或其他存档')}catch{prompt('复制方案链接',url)}
  }catch{msg('链接不可用，请导出 JSON 文件')}
 }
 if(location.hash.startsWith('#season=')){
  const hash=location.hash.slice(8)
  history.replaceState(null,'',location.pathname+location.search)
  setTimeout(async()=>{
   try{
    if(hash.length>50000)throw Error('链接过长')
    const reader=new Blob([Uint8Array.from(atob(hash),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip')).getReader()
    let bytes=0,chunks=[]
    while(true){const {done,value}=await reader.read();if(done)break;if((bytes+=value.length)>500000){reader.cancel();throw Error('文件过大')}chunks.push(value)}
    const item=validate(await new Blob(chunks).text())
    if(confirm('将「'+item.name+'」作为新方案导入平行宇宙？')){$('universeBtn').click();append(item)}
   }catch(e){alert('无法打开方案 · '+e.message)}
  },0)
 }
}
