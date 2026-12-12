
const osScheme=matchMedia('(prefers-color-scheme: light)')
function light(){return document.documentElement.dataset.theme==='light'}
function tone(name){return getComputedStyle(document.documentElement).getPropertyValue('--'+name).trim()}
function applyTheme(value){
 const current=value==='light'||value==='dark'?value:osScheme.matches?'light':'dark'
 document.documentElement.dataset.theme=current
 const button=document.getElementById('theme')
 if(!button)return
 button.dataset.mode=current
 const label=light()?'深色':'浅色'
 button.title='切换至'+label+'模式'
 button.setAttribute('aria-label',button.title)
 button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">'+(light()?'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>')+'</svg><span>'+label+'</span>'
}
let preference
try{preference=localStorage.getItem('apex44-appearance')}catch{}
applyTheme(preference)
osScheme.onchange=()=>{if(!preference){applyTheme();window.onresize?.()}}
window.$=id=>document.getElementById(id)
const index=[{"key": 11234, "date": "2026-03-08", "title": "\u6fb3\u5927\u5229\u4e9a", "flag": "\ud83c\udde6\ud83c\uddfa", "round": 1}, {"key": 11245, "date": "2026-03-15", "title": "\u4e2d\u56fd", "flag": "\ud83c\udde8\ud83c\uddf3", "round": 2}, {"key": 11253, "date": "2026-03-29", "title": "\u65e5\u672c", "flag": "\ud83c\uddef\ud83c\uddf5", "round": 3}, {"key": 11280, "date": "2026-05-03", "title": "\u8fc8\u963f\u5bc6", "flag": "\ud83c\uddfa\ud83c\uddf8", "round": 4}, {"key": 11291, "date": "2026-05-24", "title": "\u52a0\u62ff\u5927", "flag": "\ud83c\udde8\ud83c\udde6", "round": 5}, {"key": 11299, "date": "2026-06-07", "title": "\u6469\u7eb3\u54e5", "flag": "\ud83c\uddf2\ud83c\udde8", "round": 6}, {"key": 11307, "date": "2026-06-14", "title": "\u5df4\u585e\u7f57\u90a3", "flag": "\ud83c\uddea\ud83c\uddf8", "round": 7}, {"key": 11315, "date": "2026-06-28", "title": "\u5965\u5730\u5229", "flag": "\ud83c\udde6\ud83c\uddf9", "round": 8}, {"key": 11326, "date": "2026-07-05", "title": "\u82f1\u56fd", "flag": "\ud83c\uddec\ud83c\udde7", "round": 9}, {"key": 11334, "date": "2026-07-19", "title": "\u6bd4\u5229\u65f6", "flag": "\ud83c\udde7\ud83c\uddea", "round": 10}, {"key": 11342, "date": "2026-07-26", "title": "\u5308\u7259\u5229", "flag": "\ud83c\udded\ud83c\uddfa", "round": 11}, {"key": 11353, "date": "2026-08-23", "title": "\u8377\u5170", "flag": "\ud83c\uddf3\ud83c\uddf1", "round": 12}, {"key": 11361, "date": "2026-09-06", "title": "\u610f\u5927\u5229", "flag": "\ud83c\uddee\ud83c\uddf9", "round": 13}, {"key": 11369, "date": "2026-09-13", "title": "\u897f\u73ed\u7259", "flag": "\ud83c\uddea\ud83c\uddf8", "round": 14}, {"key": 11377, "date": "2026-09-26", "title": "\u963f\u585e\u62dc\u7586", "flag": "\ud83c\udde6\ud83c\uddff", "round": 15}, {"key": 11731, "date": "2026-10-04", "title": "\u5df4\u6797", "flag": "\ud83c\udde7\ud83c\udded", "round": 16}, {"key": 11388, "date": "2026-10-11", "title": "\u65b0\u52a0\u5761", "flag": "\ud83c\uddf8\ud83c\uddec", "round": 17}, {"key": 11396, "date": "2026-10-25", "title": "\u7f8e\u56fd", "flag": "\ud83c\uddfa\ud83c\uddf8", "round": 18}, {"key": 11404, "date": "2026-11-01", "title": "\u58a8\u897f\u54e5", "flag": "\ud83c\uddf2\ud83c\uddfd", "round": 19}, {"key": 11412, "date": "2026-11-08", "title": "\u5df4\u897f", "flag": "\ud83c\udde7\ud83c\uddf7", "round": 20}, {"key": 11420, "date": "2026-11-22", "title": "\u62c9\u65af\u7ef4\u52a0\u65af", "flag": "\ud83c\uddfa\ud83c\uddf8", "round": 21}, {"key": 11428, "date": "2026-11-29", "title": "\u5361\u5854\u5c14", "flag": "\ud83c\uddf6\ud83c\udde6", "round": 22}, {"key": 11436, "date": "2026-12-06", "title": "\u963f\u5e03\u624e\u6bd4", "flag": "\ud83c\udde6\ud83c\uddea", "round": 23}, {"key": 9558, "date": "2024-07-07", "title": "\u82f1\u56fd", "flag": "\ud83c\uddec\ud83c\udde7", "round": 12}],root=document.getElementById('app'),template=root.innerHTML
const [calendar,people]=[[{"key":11234,"flag":"🇦🇺","name":"澳大利亚","round":1,"sprint":null,"results":[]},{"key":11245,"flag":"🇨🇳","name":"中国","round":2,"sprint":11240,"results":[]},{"key":11253,"flag":"🇯🇵","name":"日本","round":3,"sprint":null,"results":[]},{"key":11280,"flag":"🇺🇸","name":"迈阿密","round":4,"sprint":11275,"results":[]},{"key":11291,"flag":"🇨🇦","name":"加拿大","round":5,"sprint":11286,"results":[]},{"key":11299,"flag":"🇲🇨","name":"摩纳哥","round":6,"sprint":null,"results":[]},{"key":11307,"flag":"🇪🇸","name":"巴塞罗那","round":7,"sprint":null,"results":[]},{"key":11315,"flag":"🇦🇹","name":"奥地利","round":8,"sprint":null,"results":[]},{"key":11326,"flag":"🇬🇧","name":"英国","round":9,"sprint":11321,"results":[]},{"key":11334,"flag":"🇧🇪","name":"比利时","round":10,"sprint":null,"results":[]},{"key":11342,"flag":"🇭🇺","name":"匈牙利","round":11,"sprint":null,"results":[]},{"key":11353,"flag":"🇳🇱","name":"荷兰","round":12,"sprint":11348,"results":[]},{"key":11361,"flag":"🇮🇹","name":"意大利","round":13,"sprint":null,"results":[]},{"key":11369,"flag":"🇪🇸","name":"西班牙","round":14,"sprint":null,"results":[]},{"key":11377,"flag":"🇦🇿","name":"阿塞拜疆","round":15,"sprint":null,"results":[]},{"key":11731,"flag":"🇧🇭","name":"巴林","round":16,"sprint":null,"results":[]},{"key":11388,"flag":"🇸🇬","name":"新加坡","round":17,"sprint":11383,"results":[]},{"key":11396,"flag":"🇺🇸","name":"美国","round":18,"sprint":null,"results":[]},{"key":11404,"flag":"🇲🇽","name":"墨西哥","round":19,"sprint":null,"results":[]},{"key":11412,"flag":"🇧🇷","name":"巴西","round":20,"sprint":null,"results":[]},{"key":11420,"flag":"🇺🇸","name":"拉斯维加斯","round":21,"sprint":null,"results":[]},{"key":11428,"flag":"🇶🇦","name":"卡塔尔","round":22,"sprint":null,"results":[]},{"key":11436,"flag":"🇦🇪","name":"阿布扎比","round":23,"sprint":null,"results":[]}],{"RUS":["George Russell","#00D7B6"],"ANT":["Kimi Antonelli","#00D7B6"],"LEC":["Charles Leclerc","#ED1131"],"HAM":["Lewis Hamilton","#ED1131"],"NOR":["Lando Norris","#F47600"],"VER":["Max Verstappen","#4781D7"],"BEA":["Oliver Bearman","#9C9FA2"],"LIN":["Arvid Lindblad","#6C98FF"],"BOR":["Gabriel Bortoleto","#F50537"],"GAS":["Pierre Gasly","#00A1E8"],"OCO":["Esteban Ocon","#9C9FA2"],"ALB":["Alexander Albon","#1868DB"],"LAW":["Liam Lawson","#6C98FF"],"COL":["Franco Colapinto","#00A1E8"],"SAI":["Carlos Sainz","#1868DB"],"PER":["Sergio Perez","#909090"],"STR":["Lance Stroll","#229971"],"ALO":["Fernando Alonso","#229971"],"BOT":["Valtteri Bottas","#909090"],"HAD":["Isack Hadjar","#4781D7"],"PIA":["Oscar Piastri","#F47600"],"HUL":["Nico Hulkenberg","#F50537"],"TSU":["Yuki Tsunoda","#6C98FF"],"HIR":["Ryo Hirakawa","#9C9FA2"],"CAM":["Rafael Camara","#9C9FA2"]}]
const STORE='apex44-lab-2026-1',copy=x=>JSON.parse(JSON.stringify(x)),esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
let vault={plans:[],slots:[{},{},{}],slot:0},permanent=true,backups=[]
try{const s=localStorage.getItem(STORE);if(s)vault=JSON.parse(s);localStorage.setItem(STORE,JSON.stringify(vault))}catch{permanent=false}
function persist(){
 try{localStorage.setItem(STORE,JSON.stringify(vault));permanent=true}catch{permanent=false}
 document.querySelectorAll('.storageNote').forEach(el=>el.textContent=permanent?'仅保存在当前浏览器的本地存储中。清理浏览数据或移动 HTML 文件可能使存档无法读取。':'浏览器未允许本地保存，当前修改仅在页面关闭前有效。')
}
function modify(fn){backups.push(copy(vault));if(backups.length>25)backups.shift();fn();persist()}
const racePoints=[25,18,15,12,10,8,6,4,2,1]
function totals(limit,parallel,teams){
 const entries={}
 for(let race of calendar.slice(0,limit)){
 const sub=parallel?vault.slots[vault.slot][race.key]:null
 for(let [id,team,actual,pts,bonus] of race.results){
 let code=teams?team:id,pos=sub?sub.order.indexOf(id)+1:actual
 const item=entries[code]??={code,score:0,wins:0,podium:0,places:Array(23).fill(0),color:people[id][1]}
 item.score+=bonus+(sub?(racePoints[pos-1]||0):pts)
 if(pos){item.places[pos]++;if(pos===1)item.wins++;if(pos<=3)item.podium++}
 }
 }
 const order='ANT VER RUS NOR HAM LEC PIA HAD LAW GAS LIN COL BEA BOR HUL SAI OCO ALO ALB TSU HIR STR BOT PER CAM'.split(' ')
 return Object.values(entries).sort((a,b)=>{
 if(b.score!==a.score)return b.score-a.score
 for(let i=1;i<23;i++)if(b.places[i]!=a.places[i])return b.places[i]-a.places[i]
 return order.indexOf(a.code)-order.indexOf(b.code)
 }).map((x,i)=>({...x,rank:i+1}))
}

let generation=0
async function openRace(key){
 const g=++generation
 document.getElementById('load').hidden=false
 try{
 const data=await readRace(key)
 if(g!==generation)return
 root.classList.remove('watching','focus');root.innerHTML=template
 document.getElementById('load').hidden=true
 init(data,g)
 document.title='APEX 44 · 3.3 · '+data.title+' '+data.date.slice(0,4)
 window.scrollTo(0,0)
 try{localStorage.setItem('apexRace',key)}catch{}
 }catch(e){if(g===generation){window.apex?.fillRaceMenu();failed(e,()=>openRace(key))}}
}
registerArchive()
let chosen=11307
try{chosen=Number(localStorage.getItem('apexRace'))||chosen}catch{}
openRace(catalog[chosen]&&(!globalThis.packs||packs[chosen]||navigator.onLine)?chosen:11307)
function init(D,serial){
let replay
const canAdopt=calendar.some(r=>r.key===D.key)
const L=D.total,C=D.cars,$=id=>document.getElementById(id)
const last=(a,t)=>{let l=0,r=a.length;while(l<r){let i=l+r>>1;if(a[i][0]<=t)l=i+1;else r=i}return a[l-1]},clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),colors={S:'#ff5365',M:'#ffda55',H:'#edf2f8',I:'#49df85',W:'#499dff'},names={S:'软胎',M:'中性胎',H:'硬胎',I:'半雨胎',W:'全雨胎'},mint='#37e7c2',ty=k=>'<i class=tire style="color:'+colors[k]+'">'+k+'</i>',finish=Math.max(...C.map(c=>c.end.at(-1))),lead=[0,...Array.from({length:L},(_,i)=>Math.min(...C.map(c=>c.end[i+1]??Infinity)))],lapAt=(c,t)=>{let i=c.end.findIndex(x=>x>t);return i<0?c.end.length-1:i},stint=(c,n)=>last(c.st,n),fmt=x=>typeof x=='number'?'+'+x.toFixed(3):x?.replace(' LAPS','L').replace(' LAP','L')||'—'
let car=C.find(c=>c.d===44&&c.end.length>=L*.6)||C[0],ref=C.find(c=>c!==car&&c.end.length>L*.8),t=lead[Math.max(0,Math.min(L-4,(car.st[1]?.[0]??Math.ceil(L*.45))-5))]+5,running=false,sim=null,pit,k,lo,hi,old,after,active,order=[],hits=[],hover=null
$('seek').max=finish
$('jump').innerHTML=lead.slice(1).map((_,i)=>'<option value="'+(i+1)+'">LAP '+(i+1)+'</option>').join('')+'<option value='+(L+1)+'>终点</option>'
$('list').innerHTML=C.map((c,i)=>'<button class=row id="r'+i+'" title="'+c.full+'"></button>').join('')
C.forEach((c,i)=>{$('r'+i).onclick=()=>{if(c.end.length<2)return;pause();simStop();car=c;if(ref==car)ref=car==C[0]?C[1]:C[0];sim=null;render(true)}})
function pause(){running=false;$('play').textContent='▶'}
function goTime(x){pause();simStop();t=clamp(x,0,finish);sim=null;render(true)}
$('theme').onclick=()=>{preference=light()?'dark':'light';try{localStorage.setItem('apex44-appearance',preference)}catch{}applyTheme(preference);drawMap();drawPlot();render()}
applyTheme(preference)
$('circuit').innerHTML='<strong>'+esc(D.city)+'</strong>'+D.date.replaceAll('-','.')
const season=D.date.slice(0,4)
function fillRaceMenu(){
const years=[...new Set(index.map(e=>e.date.slice(0,4)))].sort().reverse()
$('year').innerHTML=years.map(y=>'<option '+(y==season?'selected':'')+'>'+y+'</option>').join('')
$('round').innerHTML=index.filter(e=>e.date.startsWith(season)).map(e=>'<option value="'+e.key+'" '+(e.key===D.key?'selected':'')+'>'+e.flag+'  R'+String(e.round).padStart(2,'0')+'  '+e.title+'大奖赛'+(globalThis.packs&&!packs[e.key]?' · 联网':'')+'</option>').join('')
}
fillRaceMenu()
$('year').onchange=async e=>{
 const list=index.filter(v=>v.date.startsWith(e.target.value))
 const packed=list.find(v=>globalThis.packs?.[v.key])
 if(packed)return openRace(packed.key)
 if(!navigator.onLine&&'caches' in window){
  try{
   const saved=new Set((await (await caches.open('apex44-historical-1')).keys()).map(r=>r.url))
   const ready=list.find(v=>raceUrls(v).every(([ep,key])=>saved.has('https://api.openf1.org/v1/'+ep+'?session_key='+key)))
   if(ready)return openRace(ready.key)
  }catch{}
 }
 openRace(list[0].key)
}
$('round').onchange=e=>openRace(+e.target.value)
$('cityTag').textContent=D.city+'   /   '+D.date.replaceAll('-','.')
$('lapsTotal').textContent='/ '+L
$('rcScrub').max=L
$('name').innerHTML=C.map((c,i)=>'<option value="'+i+'" '+(c.end.length<2?'disabled':'')+'>'+c.full+'</option>').join('')
$('name').onchange=e=>$('r'+e.target.value).click()
$('gapMode').onclick=()=>{
 let el=$('gapMode')
 el.textContent=el.textContent.includes('领先')?'距前车 ⇄':'距领先 ⇄'
 document.querySelectorAll('.row').forEach(el=>el.classList.toggle('interval'))
}
let preview=false,previewTime=0,startPreview=0,simLead=[],simEnd=0,savedPlay=0
const nowTime=()=>preview?previewTime:t
const times=c=>preview?field.find(r=>r.c===c).times:c.end
const simStop=()=>{preview=false;$('simBtn').disabled=true;$('simBtn').classList.remove('on');$('histBtn').classList.add('on');$('seek').max=finish;$('seek').min=0}
function viewSim(on,playNow=false){
 pause()
 if(on&&!field)return
 if(on){
 simLead=[0,...Array.from({length:L},(_,i)=>Math.min(...field.map(r=>r.times[i+1]??Infinity)))]
 simEnd=Math.max(...field.map(r=>r.times.at(-1)))
 simLead=simLead.map(v=>Number.isFinite(v)?v:simEnd)
 startPreview=Math.min(t,simEnd);previewTime=startPreview
 }
 preview=on
 $('histBtn').classList.toggle('on',!on);$('simBtn').classList.toggle('on',on)
 $('seek').min=on?startPreview:0;$('seek').max=on?simEnd:finish
 render()
 if(playNow&&previewTime<simEnd){running=true;$('play').textContent='Ⅱ'}
}
$('histBtn').onclick=()=>viewSim(false)
$('simBtn').onclick=()=>viewSim(true,true)
function seekRace(x){
 if(!preview)return goTime(x)
 pause();previewTime=clamp(x,startPreview,simEnd);render()
}
$('seek').oninput=e=>seekRace(+e.target.value)
$('jump').onchange=e=>seekRace(+e.target.value===L+1?(preview?simEnd:finish):(preview?simLead:lead)[e.target.value-1])
$('prev').onclick=()=>seekRace((preview?simLead:lead)[Math.max(0,+$('jump').value-2)])
$('next').onclick=()=>seekRace(+$('jump').value>=L?(preview?simEnd:finish):(preview?simLead:lead)[+$('jump').value])
$('play').onclick=()=>{
 if(running)return pause()
 if(preview){if(previewTime>=simEnd)previewTime=startPreview}
 else{if(t>=finish)goTime(0);sim=null;render(true)}
 running=true;$('play').textContent='Ⅱ'
}
function tick(now){
 if(serial!==generation)return
 if(running){
 let inc=Math.min(.25,(now-then)/1000)*parseInt($('speed').value)
 if(preview)previewTime=Math.min(simEnd,previewTime+inc)
 else t=Math.min(finish,t+inc)
 let done=preview?previewTime>=simEnd:t>=finish
 if(now-updated>150||done){render();updated=now}else drawMap()
 if(done)pause()
 }
 then=now;requestAnimationFrame(tick)
}
function simState(c,x){
 let r=field.find(v=>v.c===c),a=r.times,n=a.findIndex(v=>v>x)
 let stop=n<0,lap=stop?a.length-1:n-1
 let elapsed=x-a[lap],duration=stop?0:a[n]-a[lap]
 let wait=redAt(lap)?.minutes*60||0
 let progress=stop?lap:lap+clamp((elapsed-wait)/Math.max(.001,duration-wait),0,.99999)
 return {c,r,a,l:stop?lap:n,lap,stop,progress,out:c.dns?'DNS':stop&&r.out<=L?'DNF':''}
}
function renderSim(){
 const x=previewTime,states=C.map(c=>simState(c,x)).sort((u,v)=>Number(!!u.out)-Number(!!v.out)||v.progress-u.progress||u.a.at(-1)-v.a.at(-1))
 if(x>=simEnd){
 const final=tableAt(field,L)
 states.sort((a,b)=>final.findIndex(r=>r.c===a.c)-final.findIndex(r=>r.c===b.c))
 for(let u of states)u.out=final.find(r=>r.c===u.c).state
 }
 order=states.map(r=>r.c)
 let n=simLead.findIndex(v=>v>x);if(n<0)n=L
 $('lap').textContent=String(n).padStart(2,'0');$('seek').value=x;$('jump').value=x>=simEnd?L+1:n
 $('clock').textContent=clockString(x)
 let p=last(D.weather,lead[n-1])||D.weather[0]
 $('tracktemp').textContent=p[1]+'°C';$('air').textContent=p[2]+'°C';$('rain').textContent=skyLabel(n)
 let paused=redAt(n-1)&&x<simLead[n-1]+redAt(n-1).minutes*60
 flagLabel(x>=simEnd?'FIN':paused?'RED':statusAt(n)==='GREEN'?D.cond[n]:statusAt(n)==='RED'?'GREEN':statusAt(n))
 function gap(u,v){
 if(!v||u===v||u.out)return '—'
 if(u.stop&&v.stop&&v.lap!==u.lap)return '+'+(v.lap-u.lap)+'L'
 if(u.stop&&v.stop)return fmt(u.a.at(-1)-v.a.at(-1))
 if(v.progress-u.progress>=1)return '+'+Math.floor(v.progress-u.progress)+'L'
 let j=Math.floor(u.progress)
 return '≈'+Math.max(0,x-(v.a[j]+(u.progress-j)*((v.a[j+1]??v.a[j])-v.a[j]))).toFixed(1)
 }
 for(let [i,u] of states.entries()){
 let c=u.c,row=$('r'+C.indexOf(c)),s=last(u.r.adjusted,Math.max(1,u.l))
 row.style.order=i;row._html=null;row.classList.toggle('sel',car===c)
 row.innerHTML=[i+1,'<strong>'+c.name+'</strong>',u.out||(i?gap(u,states[0]):'领先'),u.out||!i?'—':gap(u,states[i-1]),u.out?'—':ty(s[1])+' '+(u.l-s[0]+s[2]+1)].map(x=>'<span>'+x+'</span>').join('')
 if(c===car){
 $('team').textContent=c.team+' · '+(u.out||'P'+(i+1))
 $('current').innerHTML=ty(s[1])+' '+(names[s[1]]||'未知配方')+' · '+(u.l-s[0]+s[2]+1)+' 圈'
 $('car').style.setProperty('--ty',(colors[s[1]]||'#8994a3'))
 $('stops').textContent='模拟 · L'+u.l
 $('bars').innerHTML=u.r.adjusted.filter(v=>v[0]<=u.l).map(([a,b],i)=>'<span style="background:'+colors[b]+';flex:'+(Math.min(u.l+1,u.r.adjusted[i+1]?.[0]||999)-a)+'"></span>').join('')
 }
 }
 $('timingTitle').textContent='模拟排名'
 $('sceneTitle').textContent='模拟位置'
 drawMap()
}
function clockString(x){return [x/3600,x/60%60,x%60].map(v=>String(Math.floor(v)).padStart(2,'0')).join(':')}
function flagLabel(s){
 $('flag').textContent=({FIN:'🏁 完赛',GREEN:'● 绿旗',RED:'● 红旗',YELLOW:'● 黄旗',VSC:'VSC',SC:'SC'})[s]||'● 绿旗'
 $('flag').style.color=s==='RED'?tone('accent'):['YELLOW','VSC','SC'].includes(s)?tone('warn'):tone('good')
}
function along(c){
 let a=times(c),x=nowTime(),i=a.findIndex(v=>v>x)
 if(i<=0)return null
 let duration=a[i]-a[i-1],e=x-a[i-1]
 let freeze=(preview?redAt(i-1)?.minutes*60||0:0)
 if(duration-freeze>D.pace*3)freeze=Math.max(freeze,duration-D.pace*1.2)
 let progress=clamp((e-freeze)/(duration-freeze||1),0,.999)
 let s=c.seg[i],u=progress
 if(s&&s[0]&&s[1]&&c.end[i]-c.end[i-1]<D.pace*1.6){
 let orig=c.end[i]-c.end[i-1],b1=s[0]/orig,b2=(s[0]+s[1])/orig
 let [t1,t2]=D.sector
 if(b2<1)u=progress<b1?progress/b1*t1:progress<b2?t1+(progress-b1)/(b2-b1)*(t2-t1):t2+(progress-b2)/(1-b2)*(1-t2)
 }
 return clamp(u,0,.9999)
}
$('rival').onchange=e=>{ref=C[e.target.value];drawPlot()}
const redText=e=>'L'+e.a+' 末红旗 · '+e.minutes+' 分钟 · '+(e.start==='grid'?'静止':'滚动')+'重启'
const redAt=n=>events.find(e=>e.kind==='RED'&&e.a===n)
const redWeather={auto:'沿用历史',dry:'转干',damp:'小雨',wet:'大雨'}
function redRow(e){
 const row=document.createElement('div')
 row.className='redRow'
 const select=(prop,label,opts)=>'<label>'+label+'<select data-key="'+prop+'" aria-label="'+label+'">'+Object.entries(opts).map(([key,val])=>'<option value="'+key+'" '+(key===e[prop]?'selected':'')+'>'+val+'</option>').join('')+'</select></label>'
 row.innerHTML='<div class=spread><strong>⚑ 红旗 · 圈末暂停</strong><button aria-label="删除红旗">×</button></div><div class=redGrid><label>暂停圈<select aria-label="红旗圈" data-key="a">'+options(lo,L-1,e.a)+'</select></label><label>暂停分钟<input type=number min=1 max=180 step=1 aria-label="暂停分钟" value="'+e.minutes+'"></label>'+select('start','重启方式',{grid:'静止发车',rolling:'滚动发车'})+select('weather','重启天气',redWeather)+'</div>'+select('tyre',car.name+' 暂停期间换胎',{plan:'按计划 · 同圈换胎免时损',stay:'保留当前胎 · 取消同圈换胎',...Object.fromEntries(Object.entries(names).map(([k,v])=>[k,'换新胎 · '+k+' '+v]))})
 let planned=keepOut?[]:stopsToRun(),due=planned.find(p=>p.lap===e.a),later=planned.find(p=>p.lap>e.a)
 let out=working.some(x=>x.kind==='DNF'&&x.id===car.d&&x.a<=e.a)||e.a>=car.end.length-1
 let chosen=e.tyre==='plan'?due?.tyre:e.tyre==='stay'?null:e.tyre
 row.innerHTML+='<p>'+(out?'该车无后续比赛圈。':'L'+(e.a+1)+' 重启 · '+(chosen?names[chosen]+'，不计进站耗时':'沿用当前胎')+(later?'。保留 L'+later.lap+' 进站，可在进站计划中删除。':'。后续无常规进站。'))+'</p>'
 for(let el of row.querySelectorAll('select'))el.onchange=()=>{
 let key=el.dataset.key
 if(key==='a')e.b=e.a=+el.value
 else e[key]=el.value
 rcEdit()
 }
 let minutes=row.querySelector('input')
 minutes.oninput=()=>{e.minutes=clamp(Math.round(+minutes.value),1,180);if(!$('applyRC').disabled)$('rcInfo').textContent=working.filter(x=>x.kind!=='DNF').map(rcText).join(' · ')}
 minutes.onchange=()=>{minutes.value=e.minutes}
 row.querySelector('button').onclick=()=>{working.splice(working.indexOf(e),1);rcEdit()}
 $('zoneRows').append(row)
}
$('addRed').onclick=()=>{
 let free=n=>n<L&&!working.some(e=>e.kind!=='DNF'&&e.a<=n&&n<=e.b)
 let a=working.filter(e=>e.kind==='DNF').reverse().map(e=>e.a).find(free)??Array.from({length:L-lo},(_,i)=>lo+i).filter(free).sort((x,y)=>Math.abs(x-lo-1)-Math.abs(y-lo-1))[0]
 if(a==null)return
 working.push({kind:'RED',a,b:a,minutes:15,start:'grid',weather:'auto',tyre:'plan'});rcEdit()
}
function redPrep(r,plan,override,baseline){
 r.rubbers=r.c===car?[...car.st.filter(s=>s[0]<=lo),...plan.map(p=>[p.lap+1,p.tyre,p.age])]:r.c.st
 r.adjusted=r.rubbers.slice();r.clock=0;r.restarts=[]
 if(override)return
 for(let e of events.filter(x=>x.kind==='RED').sort((x,y)=>x.a-y.a)){
 if(e.a>=r.out||e.a>=r.c.end.length-1)continue
 const choice=r.c===car&&!baseline?e.tyre:'plan'
 if(choice!=='plan'){
 r.adjusted=r.adjusted.filter(s=>s[0]!==e.a+1)
 if(choice!=='stay')r.adjusted.push([e.a+1,choice,0])
 r.adjusted.sort((a,b)=>a[0]-b[0])
 }
 }
}
function redPace(r,n){
 const e=r.restarts.at(-1)
 if(!e)return 0
 let orig=last(r.rubbers,n),s=last(r.adjusted,n),d=n-e.a
 const moisture={dry:0,damp:.64,wet:1}[e.weather]??wet(n)
 const w=wet(n)+(moisture-wet(n))*Math.max(0,1-(d-1)/4)
 const warm=d===1?Math.min(1,e.minutes/20)*({S:.3,M:.6,H:1,I:.35,W:.45}[s[1]]??.6):0
 return cost(s[1],n-s[0]+s[2]+1,n,w)-cost(orig[1],n-orig[0]+orig[2]+1,n)+warm+8*(w-wet(n))
}
let events=[],working=[],field=null,keepOut=false
const gold='#ffcd66',rcActive=()=>events.length>0,rcFirst=()=>Math.min(...events.map(e=>e.a)),rcDriver=id=>C.find(c=>c.d===id),rcText=e=>e.kind==='RED'?redText(e):e.kind==='DNF'?rcDriver(e.id).name+' L'+e.a+' 退赛':e.kind+' L'+e.a+'–'+e.b
function options(a,b,value){
 return Array.from({length:Math.max(0,b-a+1)},(_,i)=>'<option value="'+(i+a)+'" '+(i+a===value?'selected':'')+'>L'+(i+a)+'</option>').join('')
}
function possible(){return C.filter(c=>c.end.length>lo&&c.end.length>1)}
function rcEdit(){
 let outs=working.filter(e=>e.kind==='DNF'),zones=working.filter(e=>e.kind!=='DNF')
 let available=possible()
 $('addOut').disabled=outs.length>=available.length
 $('outRows').innerHTML=outs.length?'':'<small>无额外退赛</small>'
 $('zoneRows').innerHTML=zones.length?'':'<small>全程绿旗</small>'
 for(let e of working){
 if(e.kind==="RED"){redRow(e);continue}
 let row=document.createElement('div'),ret=e.kind==='DNF';row.className='rcRow'
 row.innerHTML=ret?'<select aria-label="退赛车手">'+available.map(c=>'<option value="'+c.d+'" '+(c.d===e.id?'selected':outs.some(x=>x.id==c.d)?'disabled':'')+'>'+c.name+' #'+c.d+'</option>').join('')+'</select><span>退赛圈</span><select aria-label="退赛圈">'+options(lo,rcDriver(e.id).end.length-1,e.a)+'</select>':'<select aria-label="赛道状态"><option '+(e.kind==='SC'?'selected':'')+'>SC</option><option '+(e.kind==='VSC'?'selected':'')+'>VSC</option></select><select aria-label="开始圈">'+options(lo,L,e.a)+'</select> 至 <select aria-label="结束圈">'+options(e.a,L,e.b)+'</select>'
 row.innerHTML+='<button aria-label="删除事件">×</button>'
 let [one,two,three]=row.querySelectorAll('select')
 one.onchange=()=>{if(ret){e.id=+one.value;e.a=Math.min(e.a,rcDriver(e.id).end.length-1)}else e.kind=one.value;rcEdit()}
 two.onchange=()=>{let count=e.b-e.a;e.a=+two.value;if(!ret)e.b=Math.min(L,e.a+count);rcEdit()}
 if(three)three.onchange=()=>{e.b=+three.value;rcEdit()}
 row.querySelector('button').onclick=()=>{working.splice(working.indexOf(e),1);rcEdit()}
 $(ret?'outRows':'zoneRows').append(row)
 }
 let conflict=false,free=0
 $('rcTrack').innerHTML=Array.from({length:L+1-lo},(_,i)=>{
 let n=i+lo,here=zones.filter(e=>e.a<=n&&n<=e.b),ret=outs.some(e=>e.a==n)
 if(here.length>1)conflict=true
 if(!here.length)free++
 return '<i title="L'+n+'" style="background:'+(here.length>1?'#ff6472':here[0]?.kind==='RED'?'#ff5269':here[0]?.kind==='SC'?gold:here.length?'#9990ff':'#299c8a')+';border-top:4px solid '+(ret?'#fa535b':'transparent')+'"></i>'
 }).join('')
 $('applyRC').disabled=conflict
 $('addRed').disabled=!Array.from({length:L-lo},(_,i)=>lo+i).some(n=>!zones.some(e=>e.a<=n&&n<=e.b))
 $('addSC').disabled=$('addVSC').disabled=!free
 $('rcInfo').textContent=conflict?'区间重叠，请调整起止圈。':zones.map(rcText).join(' · ')||'绿旗'
 $('rcInfo').style.color=conflict?'#ff8491':gold
 $('applyRC').textContent=working.length?'运行事件模拟 →':'使用绿旗运行 →'
}
$('raceBtn').onclick=()=>{
 keepOut=old===null&&!custom&&!sim&&!quickEdited
 pause();working=events.map(e=>({...e}))
 $('rcTitle2').textContent=car.name+' · 第 '+lo+' 圈接管　 /　'+(keepOut?'不再进站':stopsToRun().map(s=>'L'+s.lap+' '+s.tyre).join(' → ')||'不再进站')
 rcEdit();$('control').showModal()
}
$('emptyRC').onclick=()=>{working=[];rcEdit()}
$('addOut').onclick=()=>{
 let c=possible().find(c=>c!==car&&!working.some(e=>e.id===c.d))||car
 working.push({kind:'DNF',id:c.d,a:Math.min(lo+1,c.end.length-1)});rcEdit()
}
function addZone(kind){
 let free=n=>!working.some(e=>e.kind!=='DNF'&&n>=e.a&&n<=e.b)
 let a=working.filter(e=>e.kind==='DNF').map(e=>e.a).reverse().find(free)??Math.min(lo+1,L)
 if(!free(a)){a=lo;while(a<=L&&!free(a))a++}
 let b=a;while(b<L&&b<a+(kind==='SC'?2:1)&&free(b+1))b++
 working.push({kind,a,b});rcEdit()
}
$('addSC').onclick=()=>addZone('SC')
$('addVSC').onclick=()=>addZone('VSC')
$('applyRC').onclick=()=>{
 if(keepOut)custom=[]
 events=working.map(e=>({...e}));$('control').close();form();run()
 if(field)showStandings()
}
function statusAt(n,override){
 let z=events.find(e=>e.kind!=='DNF'&&n>=e.a&&n<=e.b)
 return z?(override||z.kind):'GREEN'
}
function raceModel(raw,plan,override,baseline=false){
 const rows=C.map(c=>{
 let out=Math.min(events.find(e=>e.id===c.d)?.a??Infinity,c.dnf?c.end.length:Infinity)
 let stops=c===car?[...c.pit.filter(p=>p[0]<lo).map(([lap,d])=>({lap,fee:pitFee(d)})),...plan]:c.pit.map(([lap,d])=>({lap,fee:pitFee(d)}))
 const row={c,out,stops,times:[0],raw:c===car?raw:c.end,save:0}
 redPrep(row,plan,override,baseline)
 return row
 })
 for(let n=1;n<=L;n++){
 const live=rows.filter(r=>r.c.end.length>n&&r.out>n),phase=statusAt(n,override)
 if(!live.length)continue
 live.sort((a,b)=>a.times[n-1]-b.times[n-1]||a.raw[n]-b.raw[n])
 const restart=!override&&redAt(n-1)
 const first=live[0].times[n-1],common=Math.max(85,lead[n]-lead[n-1])+(phase==='SC'?42:28)
 let previous=-Infinity
 for(let [i,r] of live.entries()){
 let prior=r.times[n-1],stop=r.stops.find(p=>p.lap===n-1),fee=stop?.fee??0
 const discount=({SC:.48,VSC:.34,GREEN:0,RED:1})[statusAt(n-1,override)]*fee
 if(restart){
 r.restarts.push(restart)
 r.clock+=restart.minutes*60
 const pace=clamp(lead[n]-lead[n-1],85,110)
 const deficit=Math.floor((prior-first)/pace)*pace
 prior=first+deficit+restart.minutes*60+i*(restart.start==='grid'?.32:1.05)
 }
 const saving=restart&&r.c===car&&!baseline&&restart.tyre==='stay'?0:discount
 r.save+=saving
 let time
 if(phase==='GREEN'||phase==='RED'){
 time=(prior===r.raw[n-1]?r.raw[n]:prior+(r.raw[n]-r.raw[n-1]))+redPace(r,n)
 if(restart)time+=(restart.start==='grid'?4:1)-(stop?.extra||0)
 }
 else{
 const close=phase==='SC'?Math.min(22,Math.max(0,(prior-first-i*1.1)*.68)):0
 let rolling=prior+common-close
 if(phase==='SC')rolling=Math.max(rolling,previous+.6)
 previous=rolling
 time=rolling+fee+(restart?0:stop?.extra||0)
 }
 r.times.push(Math.max(r.times.at(-1)+1,time-discount+((phase==='GREEN'||phase==='RED')?wetEffect(r,n,baseline):0)))
 }
 }
 return rows
}
function tableAt(rows,n){
 return rows.map(r=>{
 let lap=Math.min(n,r.times.length-1),state=r.c.dns?'DNS':r.out<=n?'DNF':''
 let forced=events.some(e=>e.id===r.c.d&&e.a<=n)
 let classified=n===L&&r.c.rank&&!forced
 if(n===L&&!r.c.rank&&!state)state='NC'
 return {...r,lap,state:classified?'':state,time:r.times[lap],same:Math.abs(r.times[lap]-r.c.end[lap])<.0001&&!forced}
 }).sort((a,b)=>Number(!!a.state)-Number(!!b.state)||b.lap-a.lap||(n===L&&a.same&&b.same?C.indexOf(a.c)-C.indexOf(b.c):a.time-b.time))
}
function place(rows,c,n=L){
 let list=tableAt(rows,n),idx=list.findIndex(r=>r.c===c)
 return list[idx].state||'P'+(idx+1)
}
function fieldResult(raw,plan){
 field=raceModel(raw,plan)
 let self=field.find(r=>r.c===car)
 sim=self.times
 let baseline=raceModel(car.end,historyPlan(),undefined,true).find(r=>r.c===car)
 let diff=self.times.at(-1)-baseline.times.at(-1),out=self.out<=L,net=self.times.at(-1)-car.end.at(-1)
 $('simBtn').disabled=false
 $('result').innerHTML='<div class=spread><div><small>实际 → 模拟</small><b>'+(car.rank?'P'+car.rank:car.dnf?'DNF':'NC')+' → '+place(field,car)+'</b></div><div><small>策略用时差</small><b class=mint>'+(out?'—':(diff>.0001?'+':'')+diff.toFixed(2)+'s')+'</b></div><button class=link id=rcCSV>CSV ↓</button></div><div class=actions><button id=watchSim>▶ 看模拟</button><button id=standBtn>全场排名 ›</button></div><p>对比同天气、同事件的原进站方案。'+(!out&&(bands.length||events.length)?'含事件相对实况 '+(net>0?'+':'')+net.toFixed(2)+' 秒。':'')+'</p>'
 $('strategyNote').textContent='可保存当前结果、比较方案'+(canAdopt?'或计入平行赛季。':'。')
 $('advanced').open=false
 $('standBtn').onclick=showStandings
 $('watchSim').onclick=()=>{viewSim(true,true);document.querySelector('.map').scrollIntoView({block:'nearest'})}
 if(plan.length&&!out){
  const moves=[-1,0,1].map(offset=>{
   const moved=copy(plan),lap=moved[0].lap+=offset
   if(lap<Math.max(1,lo)||lap>car.end.length-2||lap>=moved[1]?.lap||tyreIssue(moved))return ''
   const item=solve(moved),change=item.time-self.times.at(-1)
   return '<div class=spread><span>L'+lap+' · '+(offset<0?'早一圈':offset?'晚一圈':'当前')+'</span><b>'+item.place+'</b><span>'+(offset?(change>0?'+':'')+change.toFixed(2)+' s':'基准')+'</span></div>'
  })
  $('result').insertAdjacentHTML('beforeend','<details id=pitRange><summary>早停或晚停一圈会怎样？</summary>'+moves.join('')+'<p>仅移动计划首停，其他条件不变。负值代表比当前方案更快。</p></details>')
 }
 $('rcCSV').onclick=()=>{
 let lines=['lap,phase,position,driver,completed_laps,time_s,status,red_minutes,restart,tyre']
 for(let n=lo;n<=L;n++)tableAt(field,n).forEach((r,i)=>lines.push([n,statusAt(n),r.state?'':i+1,r.c.name,r.lap,r.time.toFixed(3),r.state||'RUN',redAt(n)?.minutes??'',redAt(n-1)?.start??'',r.state?'':last(r.adjusted,r.lap)?.[1]].join(',')))
 let a=document.createElement('a');a.download='APEX44-RaceControl.csv';a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 }
 drawPlot()
}
function showStandings(){
 let me=field.find(r=>r.c===car)
 $('rcHead').textContent=car.name+' · 完赛情景对比'
 $('compare').parentElement.querySelector('#redSummary').nextElementSibling.hidden=!events.length
 $('compare').hidden=!events.length
 $('rcHead').textContent=car.name+' · '+place(field,car)+'　模拟排名'
 $('compare').innerHTML=['GREEN','VSC','SC',...(events.some(e=>e.kind==='RED')?['CUSTOM']:[])].map((phase,i)=>{
 let rows=phase==='CUSTOM'?field:raceModel(me.raw,stopsToRun(),phase),self=rows.find(r=>r.c===car)
 return '<div><small>'+['绿旗','VSC','SC','含红旗'][i]+'</small><b>'+place(rows,car)+'</b><small>进站省 '+self.save.toFixed(1)+'s</small></div>'
 }).join('')
 let reds=events.filter(e=>e.kind==='RED').sort((a,b)=>a.a-b.a)
 $('compare').classList.toggle('four',!!reds.length)
 $('redSummary').innerHTML=reds.map(e=>{
 const s=me.adjusted.find(s=>s[0]===e.a+1)
 return redText(e)+' · '+redWeather[e.weather]+'<br>'+car.name+' '+(me.times.length<=e.a+1?'未参与重启':('L'+(e.a+1)+' '+(s?'换上'+(names[s[1]]||'未知配方')+' · 免进站时损':'保留当前胎')))
 }).join('<br>')
 $('rcScrub').min=lo;$('rcScrub').value=L;showLap()
 $('rcTable').scrollTop=0;$('classification').showModal();$('classification').scrollTop=0
}
function showLap(){
 const n=+$('rcScrub').value,rows=tableAt(field,n)
 $('rcLap').textContent='L'+n+' / '+L
 $('rcFlag').textContent=(redAt(n)?'红旗 · 暂停 '+redAt(n).minutes+' 分钟':(redAt(n-1)?'重启 · ':'')+(statusAt(n)==='GREEN'?D.cond[n]:statusAt(n)).replace('GREEN','绿旗'))+'　'+events.filter(e=>e.kind==='DNF'&&e.a===n).map(rcText).join(' ')
 $('rcTable').innerHTML='<div class=rcLine><small>位</small><small>车手</small><small>历史排名</small><small>模拟距领先</small></div>'+rows.map((r,i)=>{
 const gap=rows[0].lap-r.lap
 return '<div class="rcLine '+(r.c===car?'me':'')+'"><span>'+(r.state?'—':i+1)+'</span><strong style="border-left:3px solid '+r.c.color+';padding-left:6px">'+r.c.name+'</strong><span>'+(r.c.dns?'DNS':n===L&&r.c.rank?'P'+r.c.rank:r.c.dnf&&n>=r.c.end.length?'DNF':n===L?'NC':'P'+(last(r.c.pos,r.c.end[Math.min(n,r.c.end.length-1)])?.[1]??'—'))+'</span><span>'+(r.state||(i?gap?'+'+gap+'L':fmt(r.time-rows[0].time):'LEADER'))+'</span></div>'
 }).join('')
}
$('rcScrub').oninput=showLap
$('rcFinish').onclick=()=>{$('rcScrub').value=L;showLap()}
let bands=[],weatherDraft=[],drain=.27,kg=0,water=D.wet
function wetSeries(zones,rate){
 let y=D.wet.slice(),edited=false
 for(let n=lo;n<=L;n++){
 const band=zones.find(z=>z.a<=n&&z.b>=n)
 if(!edited&&!band)continue
 edited=true;const rain=band?+band.r:D.rain[n]
 let prev=y[n-1]||0
 y[n]=rain?Math.min(1,prev+(1-prev)*rain*.64):Math.max(0,prev-rate)
 if(!band)y[n]+=(D.wet[n]-y[n])*.32
 }
 return y
}
const skyLabel=n=>{let rain=bands.find(b=>b.a<=n&&n<=b.b)?.r??D.rain[n];return +rain===0?'无雨':+rain<.5?'小雨':+rain<1?'中雨':bands.some(b=>b.a<=n&&n<=b.b)?'大雨':'有雨'}
function paintSky(){
 $('rainBands').innerHTML=weatherDraft.map(z=>'<div><select aria-label="降雨开始圈">'+options(lo,L,z.a)+'</select>至<select aria-label="降雨结束圈">'+options(z.a,L,z.b)+'</select><select aria-label="降雨强度">'+['无雨','小雨','中雨','大雨'].map((x,i)=>'<option value="'+[0,.28,.58,1][i]+'" '+(z.r==[0,.28,.58,1][i]?'selected':'')+'>'+x+'</option>').join('')+'</select><button aria-label="删除时间段">×</button></div>').join('')||'<p>沿用本站实际天气</p>'
 for(let [i,el] of Array.from($('rainBands').children).entries()){
 let z=weatherDraft[i];if(!z)break
 let [a,b,r]=el.querySelectorAll('select')
 a.onchange=()=>{z.b=Math.min(L,+a.value+z.b-z.a);z.a=+a.value;paintSky()}
 b.onchange=()=>{z.b=+b.value;paintSky()};r.onchange=()=>{z.r=+r.value;paintSky()}
 el.querySelector('button').onclick=()=>{weatherDraft.splice(i,1);paintSky()}
 }
 const w=wetSeries(weatherDraft,+$('dry').value)
 let conflict=false,free=0
 $('waterbar').innerHTML=w.slice(lo).map((v,i)=>{
 let q=weatherDraft.filter(z=>z.a<=i+lo&&z.b>=i+lo).length
 if(q>1)conflict=true;if(!q)free++
 return '<i title="L'+(i+lo)+' · '+Math.round(v*100)+'%" style="height:'+Math.max(4,v*100)+'%;background:'+(q>1?'#ff5668':q?'#66baff':'#556680')+'"></i>'
 }).join('')
 $('skyWarn').textContent=conflict?'时间段重叠，请调整':''
 $('applySky').disabled=conflict;$('addRain').disabled=!free
}
$('addRain').onclick=()=>{let available=n=>!weatherDraft.some(z=>n>=z.a&&n<=z.b)
 let a=lo;while(!available(a))a++
 let b=a;while(b<L&&b<a+5&&available(b+1))b++
 weatherDraft.push({a,b,r:.58});paintSky()}
$('dry').onchange=paintSky
$('sky').onclick=()=>{
 pause();weatherDraft=bands.map(z=>({...z}));$('dry').value=String(drain);$('fuel').value=kg
 $('waterStart').textContent='L'+lo;$('waterEnd').textContent='L'+L;$('fuelLabel').textContent=car.name+' 接管时载油变化（kg）'
 $('climateRange').textContent='从第 '+lo+' 圈起修改天气，蓝色柱表示自定义区间。'
 paintSky();$('climate').showModal()
}
$('resetSky').onclick=()=>{weatherDraft=[];$('dry').value='.27';$('fuel').value=0;paintSky()}
$('applySky').onclick=()=>{
 bands=weatherDraft;kg=clamp(Math.round(+$('fuel').value),-15,15);drain=+$('dry').value;water=wetSeries(bands,drain)
 $('climate').close();form()
}
function wetEffect(r,n,baseline){
 if(n<lo)return 0
 const s=last(r.adjusted,n)
 let w=water[n],v=wet(n),age=n-s[0]+s[2]+1
 const fuel=r.c===car&&!baseline?kg*.031*(L-n+1)/(L-lo+1):0
 if(r.restarts.length&&n-r.restarts.at(-1).a<=4&&r.restarts.at(-1).weather!=='auto')return fuel
 return fuel+cost(s[1],age,n,w)-cost(s[1],age,n,v)+8*(w-v)
}
function modelInfo(){
 const [count,mae,flat,p90]=D.test; const [N,A,B,wins]=[12108, 0.5246, 0.5246, 10]
 $('notes').innerHTML='<p>'+D.date+' · '+D.city+' · '+C.length+' 位车手 · '+L+' 圈</p><h4>本站回测</h4><p>在符合条件的干地胎段中，用前 4 圈估计基础速度，每次预测后 3 圈。各轮只用截至当时的圈速重新拟合。排除非绿旗、进出站和异常慢圈，误差仅代表筛选后的样本。</p><table><tr><th>有效预测</th><th>平均绝对误差</th><th>恒速基准</th><th>90% 分位</th></tr><tr><td>'+count+' 圈</td><td>'+mae+' s</td><td>'+flat+' s</td><td>'+p90+' s</td></tr></table><p>'+(mae<flat?'本站误差低于恒速基准。':'本站未优于恒速基准，谨慎解读。')+' 此项只检验短期圈速，无法验证未发生的策略或名次。</p><details><summary>2026 全季回测 · 23 站</summary><p>共 '+N+' 个有效预测圈。模型平均绝对误差 '+A.toFixed(4)+' 秒，恒速基准 '+B.toFixed(4)+' 秒。按分站统计，模型在 '+wins+' 站误差更小。尚未显示稳定的预测优势。</p></details><h4>轮胎与燃油</h4><table><tr><th>配方</th><th>样本段</th><th>基础衰退</th><th>加速衰退起点</th><th>后段样本</th></tr>'+Object.entries(D.fit).map(([x,[count,s,k,q,m,found]])=>'<tr><td>'+ty(x)+'</td><td>'+count+'</td><td>'+s.toFixed(3)+' s/圈</td><td>'+k+' 圈'+(found?'':' *')+'</td><td>'+m+'</td></tr>').join('')+'</table><p>按胎段取相隔至少 3 圈的斜率中位数，用载油消耗假设修正后与经验先验加权。比较同一胎段前后窗口的衰退速度。至少 4 段且多数明显加速时选用本站拐点，否则沿用圈数比例先验（*）。拐点后增加二次损失。零样本使用先验，雨胎为经验参数。假设全程消耗 90 kg，每公斤影响 0.031 秒/圈，实车油量未知。</p><p>本站净进站损失估计 '+D.loss+' 秒，'+D.lossCount+' 个可用样本。用进出站两圈相对附近干净圈估算，缺样本时取维修区耗时减 7 秒。天气湿度根据降雨和轮胎使用比例估算。修改天气后对手不会主动换胎。</p><details><summary>数据来源与限制</summary><p>OpenF1 '+D.key+' · 以最终分类校准完成时间。'+D.missing+' 条缺失圈时按相邻计时点估计。'+('以 '+C[0].name+' 第 '+D.reference+' 圈定位点绘图，各车位置按分段时间插值。')+' 模拟位置按圈时推算。排名按完成圈数及用时排序，保留实际退赛和套圈结果，不推演解套、对手主动反应或判罚变化。原始比赛的旗况及中断已包含在历史圈时中，自定义事件叠加在此基础上。</p><p><a target="_blank" href="https://api.openf1.org/v1/session_result?session_key='+D.key+'">OpenF1 原始成绩 ↗</a>　<a target="_blank" href="https://www.formula1.com/en/results/'+season+'/races">F1 赛季成绩 ↗</a></p></details>'
if(D.archive)$('notes').innerHTML='<p>'+D.date+' · '+D.city+' · '+L+' 圈</p><h4>干地单圈回测</h4><p>用前四个连续净圈的平均值与限幅趋势预测下一圈。排除进出站、湿地和受控圈。有效样本 '+count+'，平均绝对误差 '+mae+' 秒，恒速基准 '+flat+' 秒，90% 分位 '+p90+' 秒。缺样本显示 —。</p><p>同一赛道复用历史轮廓，按分段计时估位。干胎按本站相隔三圈的斜率、燃油修正和经验值估计。库存默认每款干胎两套，换胎损失按维修区中位时间减七秒估计。旗况按圈近似。回测不验证策略收益。</p>'
}
let quickEdited=false,custom=null,draft=[]
function pitFee(d){return clamp(D.loss+(d??D.lane)-D.lane,5,55)}
function historyPlan(){
 return car.st.filter(s=>s[0]>lo).map(([a,b,age])=>({lap:a-1,tyre:b,age,fee:pitFee(car.pit.find(p=>p[0]===a-1)?.[1]),extra:0}))
}
function stopsToRun(){
 if(custom)return custom
 if(!old&&!quickEdited)return []
 const h=historyPlan()
 return [{lap:pit,tyre:k,extra:clamp(+$('delay').value,-5,15),fee:h[0]?.fee??D.loss,age:k==h[0]?.tyre?h[0].age:0},...(longRun()?[]:h.slice(1))]
}
function spans(plan){
 return [{lap:lo-1,tyre:stint(car,lo)[1]},...plan].map((p,i)=>({...p,from:p.lap+1,to:plan[i]?.lap??car.end.length-1}))
}
function strips(plan){
 let a=spans(plan)
 return '<div class=strips>'+a.map(s=>'<span style="flex:'+(s.to-s.lap)+';background:'+colors[s.tyre]+'"></span>').join('')+'</div>'+a.map((s,i)=>'<div class="spread seg">'+ty(s.tyre)+'<span>'+(i?names[s.tyre]:'当前胎')+' · L'+s.from+'–'+s.to+'</span><b>'+(s.to-s.lap)+' 圈</b></div>').join('')+(a.some(s=>'SMH'.includes(s.tyre)&&water.slice(s.from,s.to+1).some(v=>v>.48))?'<em>干胎将经过湿地阶段，估算误差可能较大。</em>':'')
}
function paintEditor(){
 const max=car.end.length-2
 $('who').textContent=car.name+'　/　L'+lo+' – '+(max+1)
 $('pitRows').innerHTML=draft.length?draft.map((p,i)=>{
 const a=i?draft[i-1].lap+1:lo,b=draft[i+1]?draft[i+1].lap-1:max
 return '<div class=pitRow><select aria-label="第'+(i+1)+'停圈数" data-prop="lap">'+Array.from({length:b-a+1},(_,j)=>'<option value="'+(j+a)+'" '+(j+a===p.lap?'selected':'')+'>L'+(j+a)+'</option>').join('')+'</select><select aria-label="第'+(i+1)+'停配方" style="color:'+colors[p.tyre]+'" data-prop="tyre">'+Object.keys(names).map(x=>'<option '+(x==p.tyre?'selected':'')+' value="'+x+'">'+x+' '+names[x]+'</option>').join('')+'</select><input aria-label="第'+(i+1)+'停额外秒数" type=number min=-5 max=15 step=.1 value="'+p.extra+'"><button aria-label="删除第'+(i+1)+'停">×</button></div>'
 }).join(''):'<p>后续不进站。当前轮胎的胎龄会继续累积。</p>'
 Array.from($('pitRows').querySelectorAll('.pitRow')).forEach((row,i)=>{
 for(let select of row.querySelectorAll('select'))select.onchange=()=>{
 let p=draft[i]
 if(select.dataset.prop=='lap')p.lap=+select.value
 else{p.tyre=select.value;p.age=p.tyre===p.original?p.originalAge:0}
 paintEditor()
 }
 let input=row.querySelector('input');input.oninput=()=>{draft[i].extra=clamp(+input.value,-5,15)}
 input.onchange=()=>input.value=draft[i].extra
 row.querySelector('button').onclick=()=>{draft.splice(i,1);paintEditor()}
 })
 const issue=tyreIssue(draft)
 $('sequence').innerHTML=strips(draft)+(issue?'<em>'+esc(issue)+'</em>':'')
 $('commit').disabled=!!issue
 $('addStop').disabled=draft.length>=max-lo+1
 $('commit').textContent='模拟 · 后续 '+draft.length+' 停 →'
}
$('editPlan').onclick=()=>{
 pause()
 draft=(custom??(old===null&&!sim?[]:stopsToRun())).map(p=>({...p,original:p.original??p.tyre,originalAge:p.originalAge??p.age}))
 paintEditor();$('editor').showModal()
}
$('stock').onclick=()=>{draft=historyPlan().map(p=>({...p,original:p.tyre,originalAge:p.age}));paintEditor()}
$('clearStops').onclick=()=>{draft=[];paintEditor()}
$('addStop').onclick=()=>{
 let space=spans(draft).sort((a,b)=>(b.to-b.lap)-(a.to-a.lap))[0]
 let lap=Math.floor((space.from+space.to-1)/2)
 draft.push({lap,tyre:space.tyre=='M'?'H':'M',fee:D.loss,extra:0,age:0})
 draft.sort((a,b)=>a.lap-b.lap);paintEditor()
}
$('commit').onclick=()=>{
 custom=draft.map(p=>({...p}));$('editor').close();form();run()
 $('result').scrollIntoView({block:'nearest'})
}
let toFinish=false
const longRun=()=>toFinish
function laterStops(){return old?car.pit.filter(([n])=>n>old):[]}
function limits(){
 const later=laterStops()
 hi=longRun()||!later.length?car.end.length-2:later[0][0]-1
 pit=Math.min(hi,pit)
}
for(const id of ['keep','end'])$(id).onclick=()=>{pause();toFinish=id==='end';limits();form()}
function setPlan(){
 events=[];field=null;quickEdited=false;water=D.wet;bands=[];kg=0;drain=.27;simStop()
 custom=null
 toFinish=false
 active=lapAt(car,t);lo=active;let idx=car.st.findIndex(s=>s[0]>active);after=car.st[idx];old=after?after[0]-1:null;hi=(car.st[idx+1]&&idx>=0?car.st[idx+1][0]-2:car.end.length-2)
 pit=old??Math.min(hi,lo+1);k=after?.[1]??'M';$('delay').value=0
 $('rival').innerHTML=C.map((c,i)=>c==car||c.end.length<2?'':'<option value='+i+(ref==c?' selected':'')+'>'+c.name+'</option>').join('')
 form()
}
function form(){
 if(preview){pause();simStop();render()}
 simStop();sim=null;field=null;let disabled=lo>hi;
 $('sky').disabled=disabled;$('sky').classList.toggle('active',!!bands.length||!!kg)
 $('raceBtn').classList.toggle('active',!!events.length)
 $('advLabel').textContent=bands.length||kg||events.length?'更多设置 · 已自定义':'更多设置 · 天气 / 赛会 / 耗时'
 $('delay').parentElement.hidden=!!custom
 $('plan').hidden=disabled
 $('strategyNote').textContent=disabled?'该车已无进站窗口，回到较早圈数或换车。':'点排名切换车手。跳圈或重新播放历史会重置方案。'
 
 $('raceBtn').hidden=disabled
 $('raceBtn').textContent=events.length?'赛会控制 · '+events.length+' 个事件 · 编辑':'赛会控制 · 退赛 / SC / VSC / 红旗'
 $('pitlap').textContent=disabled?'已结束':'LAP '+pit;$('minus').disabled=disabled||pit<=lo;$('plus').disabled=disabled||pit>=hi;$('go').disabled=disabled
 $('pitlabel').textContent=(old?'替换下一停 · 实际 L'+old+' '+after[1]:'新增一次进站')
 $('compound').textContent=names[k];$('rubber').innerHTML=Object.keys(names).map(x=>'<button title="'+names[x]+'" aria-label="'+names[x]+'" class="'+(k==x?'chosen':'')+'">'+ty(x)+'<small>'+names[x]+'</small></button>').join('')
 Array.from($('rubber').children).forEach((b,i)=>b.onclick=()=>{pause();quickEdited=true;k=Object.keys(names)[i];form()})
 let later=laterStops(),endLap=longRun()||!later.length?car.end.length-1:later[0][0]
 $('mode').hidden=disabled||!later.length||!!custom
 $('keep').setAttribute('aria-pressed',!toFinish);$('end').setAttribute('aria-pressed',toFinish)
 $('plan').hidden=disabled
 $('plan').innerHTML=ty(k)+'　L'+(pit+1)+'–'+endLap+' · <strong class=mint>'+ (endLap-pit)+' 圈</strong><br>'+(longRun()&&later.length?'取消后续进站 '+later.map(a=>'L'+a[0]).join('、'):later.length?'下一停 L'+endLap+' · 换'+names[stint(car,endLap+1)[1]]:'这套胎跑到终点')+('SMH'.includes(k)&&water.slice(pit+1,endLap+1).some(v=>v>.48)?'<em>预计经过湿地阶段，干胎可能损失较多时间。</em>':'')
 $('result').innerHTML=''
 if(!old&&!quickEdited&&!custom&&!disabled)$('plan').textContent='当前胎跑到终点。改圈数或选胎可加一停。'
 $('go').textContent='运行模拟'
  $('editPlan').hidden=disabled
 $('editPlan').closest('.form').classList.toggle('free',!!custom)
 if(custom){
 $('pitlabel').textContent='自定义 · 后续 '+custom.length+' 停'
 $('plan').innerHTML=strips(custom)
 }
 const issue=disabled?'':tyreIssue(stopsToRun())
 $('tyreNote').textContent=issue
 $('tyreNote').hidden=!issue
 if(issue)$('go').disabled=true
 drawPlot()
}
$('minus').onclick=()=>{pause();quickEdited=true;pit--;form()};$('plus').onclick=()=>{pause();quickEdited=true;pit++;form()};$('reset').onclick=()=>{pause();setPlan();$('advanced').open=false}
$('delay').oninput=()=>{pause();quickEdited=true;form()}
function render(reset=false){
 if(preview&&!reset)return renderSim()
 $('timingTitle').textContent='历史排名'
 $('sceneTitle').textContent='分段估位'+(D.inferredStops?' · 进站按胎段推算':'')+(D.inferredGaps?' · 圈末车距':'')
 $('name').value=C.indexOf(car)
 let n=lead.findIndex(x=>x>t);if(n<0)n=L
 $('lap').textContent=String(n).padStart(2,'0');$('seek').value=t;$('jump').value=t>=finish?L+1:n
 $('clock').textContent=[t/3600,t/60%60,t%60].map(x=>('0'+Math.floor(x)).slice(-2)).join(':')
 let [,tr,air,rain]=last(D.weather,t)||D.weather[0];$('tracktemp').textContent=tr+'°C';$('air').textContent=air+'°C';$('rain').textContent=rain?'有雨':'无雨'
 flagLabel(t>=lead[L]?'FIN':D.cond[n])
 const rank=c=>t>=finish?C.indexOf(c)+1:c.dns?100:c.dnf&&t>=c.end.at(-1)?90+C.indexOf(c)*.1:last(c.pos,t)?.[1]??c.pos[0]?.[1]??99
 order=C.slice().sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name))
 order.forEach((c,i)=>{
 let row=$('r'+C.indexOf(c)),l=lapAt(c,t),out=c.dns?'DNS':c.dnf&&t>=c.end.at(-1)?'DNF':t>=finish&&!c.rank?'NC':'',s=stint(c,l),g=last(c.gap,t>=finish?Infinity:t)
 row.style.order=i;row.style.setProperty('--c',c.color);row.classList.toggle('sel',c==car);row.disabled=c.end.length<2
 let gi=c.gap.indexOf(g),ahead=order[i-1],prevGap=last(ahead?.gap||[],t)?.[1],interval=g?.[2]
 if(interval==null&&typeof g?.[1]=='number'&&typeof prevGap=='number'&&g[1]>prevGap)interval=g[1]-prevGap
 if(interval==null&&gi>0&&g[0]-c.gap[gi-1][0]<10)interval=c.gap[gi-1][2]
 let html=[i+1,'<strong>'+c.name+'</strong>',out||(i?fmt(t>=finish?c.final:g?.[1]):'LEADER'),out||!i?'—':fmt(interval),out?'—':ty(s[1])+' '+(l-s[0]+s[2]+1)].map(x=>'<span>'+x+'</span>').join('')
 if(row._html!==html){row.innerHTML=html;row._html=html}
 })
 let l=lapAt(car,t),s=stint(car,l),p=car.pit.filter(a=>a[0]<l)
 $('team').textContent=car.team+' · P'+(order.indexOf(car)+1);$('num').textContent=$('badge').textContent=car.d;$('num').style.color=$('car').style.color=car.color;$('car').style.setProperty('--ty',(colors[s[1]]||'#8994a3'))
 $('current').innerHTML=ty(s[1])+' '+(names[s[1]]||'未知配方')+' · '+(l-s[0]+s[2]+1)+' 圈';$('stops').textContent=p.length+' 次进站'
 $('bars').innerHTML=car.st.filter(a=>a[0]<=l).map(([a,b],i)=>'<span style="background:'+colors[b]+';flex:'+(Math.min(l+1,car.st[i+1]?.[0]||99)-a)+'"></span>').join('')
 $('history').textContent=p.length?'维修区 '+p.map(a=>'L'+a[0]+' · '+(D.inferredStops?'估时 ':'' )+a[1].toFixed(1)+'s').join('　'):'尚未进站'
 $('past').textContent=$('history').textContent
 if(reset||active!=l)setPlan()
 replay?.paint()
 $('minus').disabled=lo>hi||pit<=lo;$('plus').disabled=lo>hi||pit>=hi
 drawMap();drawPlot()
}
function ctx(id){
 const el=$(id),w=el.clientWidth,h=el.clientHeight,r=devicePixelRatio
 if(el.width!=Math.round(w*r)||el.height!=Math.round(h*r)){el.width=w*r;el.height=h*r}
 let g=el.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);g.lineJoin=g.lineCap='round';return [g,w,h]
}
const xs=D.track.map(p=>p[1]),ys=D.track.map(p=>p[2]),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys)
function drawMap(){
 let [g,w,h]=ctx('map'),scale=Math.min((w-67)/(xmax-xmin),(h-92)/(ymax-ymin)),proj=([x,y])=>[w/2+(x-(xmin+xmax)/2)*scale,h/2+12+(y-(ymin+ymax)/2)*scale],pts=D.track.map(a=>proj(a.slice(1)))
 function line(a,b,color,size){g.beginPath();for(let i=a;i<=b;i++)g.lineTo(...pts[i%pts.length]);g.strokeStyle=color;g.lineWidth=size;g.stroke()}
 let N=pts.length;line(0,N,tone('edge'),12);line(0,N,tone('route'),10)
 let i1=D.track.findIndex(a=>a[0]>D.sector[0]),i2=D.track.findIndex(a=>a[0]>D.sector[1])
 line(0,i1,tone('track'),4);line(i1,i2,tone('sect'),4);line(i2,N,tone('accent'),4)
 let [sx,sy]=pts[0];for(let i=0;i<4;i++)for(let j=0;j<3;j++){g.fillStyle=(i+j)%2?'#fff':'#000';g.fillRect(sx+i*3-6,sy+j*3-5,3,3)}
 g.font='10px Menlo';g.fillStyle='#92a0b5';g.textAlign='center'
 hits=[];let labels=[]
 for(let c of order.slice().reverse().filter(c=>c!=car).concat(car)){
 let u=along(c);if(u===null)continue
 let i=Math.floor(t*2),a=!preview&&c.xy?.[i],b=!preview&&c.xy?.[i+1]
 let idx=D.track.findIndex(p=>p[0]>u);if(idx<0)idx=0
 let prior=(idx+N-1)%N,ratio=idx?clamp((u-D.track[prior][0])/(D.track[idx][0]-D.track[prior][0]),0,1):1
 let [x,y]=a&&b?proj(a.map((v,j)=>v+(b[j]-v)*(t*2-i))):pts[prior].map((v,j)=>v+(pts[idx][j]-v)*ratio)
 if(x<0||x>w||y<0||y>h)[x,y]=pts[idx]
 let chosen=c==car;hits.push({x,y,c});g.fillStyle=c.color;g.strokeStyle='#060a11';g.lineWidth=2;g.beginPath();g.arc(x,y,chosen?7:5.5,0,7);g.fill();g.stroke()
 if(chosen){g.strokeStyle=c.color;g.beginPath();g.arc(x,y,11,0,7);g.stroke()}
 if(chosen||c==ref||order.indexOf(c)<(w>500?3:2)||hover==c)labels.unshift({x,y,c})
 }
 if(nowTime()>=(preview?simEnd:finish)){g.fillStyle='#0a111af2';g.beginPath();g.roundRect(w/2-111,h/2-33,222,66,9);g.fill();g.fillStyle=mint;g.font='bold 15px Menlo';g.fillText('🏁  '+order[0].name+'   '+clockString(times(order[0]).at(-1)),w/2,h/2-6);g.fillStyle='#e6edf8';g.font='12px Menlo';g.fillText('P2  '+order[1].name+'    P3  '+order[2].name,w/2,h/2+15)}
 let used=[]
 for(let {x,y,c} of labels){
 let a=clamp(x,24,w-24),b=y<42?y+29:y-28
 for(let q=0;q<12&&used.some(([xx,yy])=>Math.abs(xx-a)<44&&Math.abs(yy-b)<21);q++){b+=y<42?22:-22;if(b<11||b>h-11){b=y<42?15:y+27;a=clamp(a+43,24,w-24)}}
 b=clamp(b,12,h-12);used.push([a,b]);g.strokeStyle=c.color;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke();g.beginPath();g.roundRect(a-20,b-10,40,20,4);g.fillStyle=c==car?'#202224':'#fff';g.fill();g.stroke();g.fillStyle=c==car?'white':'#14191d';g.font='bold 12px Menlo';g.fillText(c.name,a,b+4)
 }
}
function hit(e){return hits.slice().reverse().find(p=>Math.hypot(e.offsetX-p.x,e.offsetY-p.y)<12)?.c}
$('map').onmousemove=e=>{hover=hit(e);$('map').style.cursor=hover?'pointer':'default';drawMap()}
$('map').onmouseleave=()=>{hover=null;drawMap()};$('map').onclick=e=>{let c=hit(e);if(c)$('r'+C.indexOf(c)).click()}
const wet=n=>D.wet[n]||0
function cost(c,age,n,w=wet(n)){
 if(!D.fit[c])return 0
 const [,rate,knee,tail]=D.fit[c],a=Math.max(0,age-1)
 const base=({S:-.42,M:0,H:.42,I:5.6,W:10})[c]
 const rain=c==='I'?-9*w:c==='W'?-12*w:13*w*w
 const warm=({S:.25,M:.65,H:1.15,I:.3,W:.4})[c]*Math.max(0,1-a/2)
 return base+rate*a+tail*Math.max(0,a-knee)**2+warm+rain
}
function tyreIssue(plan){
 const used=car.st.filter(s=>s[0]<=lo).map(s=>s[1]),available={I:4,W:3,...insights[D.key].stock[car.name]}
 const past=historyPlan()
 if(plan.length===past.length&&plan.every((p,i)=>p.lap===past[i].lap&&p.tyre===past[i].tyre))return ''
 const rule=checkHistoricalTyres(D.key,car,lo,plan,car.dnf||!car.rank||events.some(e=>e.kind==='DNF'&&e.id===car.d))
 if(rule)return rule
 for(const p of plan){
  if(used.filter(x=>x===p.tyre).length>=available[p.tyre]&&!past.some(q=>q.lap===p.lap&&q.tyre===p.tyre))return '超出 '+p.tyre+' 胎估计库存'
  used.push(p.tyre)
 }
 if(!car.dnf&&car.rank&&!events.some(e=>e.kind==='DNF'&&e.id===car.d)&&!used.some(x=>x==='I'||x==='W')&&new Set(used).size<2)return '干地完赛至少使用两种配方'
 return ''
}
function run(){
 pause();if(preview)viewSim(false);let extra=clamp(+$('delay').value,-5,15);$('delay').value=extra
 const plan=stopsToRun()
 if(tyreIssue(plan))return
 return fieldResult(planTimes(plan),plan)
}
function planTimes(plan){
 const history=historyPlan(),base=car.end,ds=[0]
 let delta=0,effect=0,p=stint(car,lo)
 const changed=plan.length!==history.length||plan.some((x,i)=>x.lap!==history[i].lap||x.tyre!==history[i].tyre||x.age!==history[i].age||x.fee!==history[i].fee)
 for(let n=1;n<base.length;n++){
 if(n>lo){
 let orig=history.find(x=>x.lap===n-1),stop=plan.find(x=>x.lap===n-1)
 if(orig)delta-=orig.fee
 if(stop){delta+=stop.fee+stop.extra;p=[n,stop.tyre,stop.age]}
 let s=stint(car,n)
 if(p[0]!=s[0]||p[1]!=s[1]||p[2]!=s[2]){
 delta+=cost(p[1],n-p[0]+p[2]+1,n)-cost(s[1],n-s[0]+s[2]+1,n)
 effect++
 }
 }
 ds.push(delta)
 }
 return base.map((x,i)=>x+ds[i])
}
$('go').onclick=run
function drawPlot(){
 $('gapname').textContent=car.name+' / '+ref.name
 let [g,w,h]=ctx('plot')
 if(!sim&&t<car.end[2]){g.fillStyle=tone('soft');g.font='13px sans-serif';g.textAlign='center';g.fillText('完成两圈后显示逐圈车距',w/2,h/2);$('tip').hidden=true;$('plot').onmousemove=null;return}
 let opp=field?field.find(r=>r.c===ref).times:ref.end
 let end=Math.min(car.end.length,ref.end.length,sim?.length??99,opp.length)-1
 if(end<2){$('tip').hidden=true;$('plot').onmousemove=null;g.fillStyle=tone('soft');g.textAlign='center';g.fillText('退赛前不足两圈，无法比较车距',w/2,h/2);return}
 let b=sim?end:Math.min(end,Math.max(2,lapAt(car,t)-(t>=car.end.at(-1)?0:1))),a=sim?Math.min(b-1,Math.max(1,Math.min(custom?.[0]?.lap??(custom?lo:pit),old??99,rcFirst())-2)):Math.max(1,b-14)
 let v=ref.end.map((x,i)=>x-car.end[i]),z=sim&&opp.map((x,i)=>x-sim[i]),all=v.slice(a,b+1).concat(z?z.slice(a,b+1):[]),min=Math.min(...all),max=Math.max(...all),pad=Math.max(.2,(max-min)*.11)
 // Anchor filled gaps to parity. Keep the unfilled comparison zoomed.
 let ticks=[]
 if(!z){
  const low=Math.min(0,min-pad),high=Math.max(0,max+pad)
  const raw=(high-low)/4,unit=10**Math.floor(Math.log10(raw))
  const step=[1,1.25,1.5,2,2.5,3,4,5,6,8,10].find(k=>k*unit>=raw)*unit
  const first=min>=0?0:Math.floor(low/step),last=max<=0?0:Math.ceil(high/step)
  for(let n=first;n<=last;n++)ticks.push(n*step)
  min=ticks[0];max=ticks.at(-1)
 }else{
  min-=pad;max+=pad
  ticks=Array.from({length:5},(_,i)=>min+(max-min)*i/4)
 }
 let X=n=>44+(w-59)*(n-a)/(b-a),Y=x=>10+(h-35)*(max-x)/(max-min)
 if(field)for(let e of events){
 if(e.kind==='DNF'||e.a>b||e.b<a)continue
 g.fillStyle=e.kind==='RED'?'#ff455e55':e.kind==='SC'?'#ffca5228':'#978bff33'
 let x=X(Math.max(a,e.a-1));g.fillRect(x,10,X(Math.min(b,e.b))-x,h-35)
 }
 g.font='10px Menlo';g.textAlign='right'
 for(const x of ticks){
  const zero=x===0
  g.fillStyle=tone(zero?'plot':'soft')
  g.fillText(zero?'0':x.toFixed(1),38,Y(x)+3)
  g.strokeStyle=tone(zero?'soft':'rule');g.lineWidth=zero?1.5:1
  g.beginPath();g.moveTo(44,Y(x));g.lineTo(w-15,Y(x));g.stroke()
 }
 g.fillStyle=tone('soft')
 g.textAlign='center';for(let n=a;n<=b;n+=Math.max(1,Math.ceil((b-a)/(w/50))))g.fillText('L'+n,X(n),h-7)
 function line(data,color){
 g.strokeStyle=color;g.lineWidth=2.2;g.beginPath();for(let i=a;i<=b;i++)g.lineTo(X(i),Y(data[i]));g.stroke()
 if(!z){
  g.lineTo(X(b),Y(0));g.lineTo(X(a),Y(0));g.closePath()
  g.save();g.fillStyle=color;g.globalAlpha=0.16;g.fill('evenodd');g.restore()
 }
 for(let i=a;i<=b;i++){g.beginPath();g.arc(X(i),Y(data[i]),i==b?3.5:2,0,7);g.fillStyle=color;g.fill()}
 }
 line(v,tone('plot'));if(z)line(z,tone('accent'))
 let tip=$('tip');tip.hidden=true
 $('plot').onmousemove=e=>{let n=clamp(Math.round(a+(e.offsetX-44)/(w-59)*(b-a)),a,b);tip.hidden=false;tip.style.left=clamp(X(n)-60,0,w-130)+'px';tip.style.top='0px';tip.textContent='L'+n+'  实际 '+v[n].toFixed(3)+'s'+(z?'\n     模拟 '+z[n].toFixed(3)+'s':'')}
 $('plot').onmouseleave=()=>tip.hidden=true
}
modelInfo()
 $('modelBtn').onclick=()=>{pause();$('help').showModal()}
 let then=performance.now(),updated=0
const guideEl=$('guide'),focusBox=$('focusBox')
let stepNo=0,saved,targets=[]
function placeTour(){
 if(!guideEl.open)return
 const w=innerWidth,h=innerHeight,cw=guideEl.offsetWidth,ch=guideEl.offsetHeight
 let left=(w-cw)/2,top=(h-ch)/2
 if(!targets.length){Object.assign(focusBox.style,{left:'-10px',top:'-10px',width:'1px',height:'1px'})}
 else{
 let rect=()=>{let rs=targets.map(el=>el.getBoundingClientRect());return {x:Math.min(...rs.map(r=>r.left))-4,y:Math.min(...rs.map(r=>r.top))-4,x2:Math.max(...rs.map(r=>r.right))+4,y2:Math.max(...rs.map(r=>r.bottom))+4}}
 let a=rect(),side=a.x>cw+32||w-a.x2>cw+32
 let offset=side?(h-a.y2+a.y)/2:Math.max(12,(h-ch-20-a.y2+a.y)/2)
 if(!side||a.y<8||a.y2>h-8)window.scrollBy(0,a.y-offset)
 a=rect()
 Object.assign(focusBox.style,{left:a.x+'px',top:a.y+'px',width:(a.x2-a.x)+'px',height:(a.y2-a.y)+'px'})
 if(side){left=a.x>cw+32?a.x-cw-18:a.x2+18;top=(a.y+a.y2-ch)/2}
 else top=a.y>ch+24?a.y-ch-14:a.y2+14
 }
 guideEl.style.left=clamp(left,10,w-cw-10)+'px';guideEl.style.top=clamp(top,10,h-ch-10)+'px'
}
function showStep(i){
 stepNo=i
 const pages=[
 [['#meet'],'选择比赛','先选赛季，再选分站。每站使用自己的赛道、圈数和车手阵容。'],
 [['#name'],'选择要接管的车手','点这里或排名里的车手。点击「距领先」可改看与前车的间距。'],
 [['.playback'],'选择接管时刻','先暂停，再拖动时间条或选圈。换车、跳转历史或重播历史会重置当前策略。'],
 [['.form'],'决定下一次进站','用 − / ＋ 改进站圈，选软、中、硬、半雨或全雨胎。多停计划可以删除后续进站，甚至用当前胎直接跑完。'],
 [['#advanced'],'需要时再打开更多设置','这里能改降雨、燃油和进站耗时，也能指定退赛、安全车或红旗。'],
 [['#swap'],'对比比赛走向','运行模拟后，点「模拟」观看新排名和车距变化。点「历史」回到原比赛。顶部的「模型与回测」可查看本站预测误差。']]
 let [sels,title,desc]=pages[i]
 targets=sels.map(s=>document.querySelector(s))
 $('count').textContent='快速上手　'+(i+1)+' / 6'
 $('progress').value=i+1;$('heading').textContent=title
 $('explain').innerHTML='<p>'+desc+'</p>'
 $('skip').textContent='关闭 ×'
 $('back').style.visibility=i?'visible':'hidden'
 $('forward').textContent=i===5?'开始体验':'下一步 →'
 guideEl.scrollTop=0;$('forward').focus({preventScroll:true});placeTour()
}
$('tourBtn').onclick=()=>{replay.toggle(false);pause();saved=scrollY;focusBox.hidden=false;guideEl.showModal();showStep(0)}
function done(){guideEl.close();focusBox.hidden=true;scrollTo(0,saved)}
$('skip').onclick=done
$('back').onclick=()=>showStep(Math.max(0,stepNo-1))
$('forward').onclick=()=>stepNo===5?done():showStep(stepNo+1)
guideEl.oncancel=e=>{e.preventDefault();done()}
$('notes').innerHTML+='<h4>赛会控制 · 整圈近似</h4><p>纯假设模型。指定圈开始退赛，起止圈均包含。VSC 和 SC 分别在历史领先圈时基础上增加 28、42 秒作为统一圈时。VSC 保留车距，SC 每圈消除 68% 超出每车 1.1 秒的差距，最多追回 22 秒。受控期间忽略胎速差。进站按入站圈判断，VSC / SC 分别少损失 34% / 48% 的基础进站时间，额外耗时不打折，计入下一圈。三种对照只替换已设置的区间。</p><p>全场按相同圈号推演，未处理解套、对手主动改策略及退赛后的交通变化。维持历史完赛圈数与原退赛，所有退赛车手标记为 DNF。模拟车距截至双方最后共同完成圈，黄色和紫色底纹对应 SC 与 VSC。</p>'
$('notes').innerHTML+='<h4>红旗 · 假设模型</h4><p>圈末暂停 1–180 分钟，下一圈按顺序重启。按重启圈的历史圈时近似保留整圈落后差距。暂停时间在重启圈计入模拟总时钟，不新增圈数。静止与滚动重启按每车 0.32 / 1.05 秒排列，另加 4 / 1 秒起步时间。暂停越久，首圈冷胎影响越大，20 分钟封顶。天气选项改变重启湿度，4 圈后回归历史。以上均为原型假设。</p><p>对手保留原定换胎，同圈换胎全场免进站时损。所选车手可改用新胎或保留旧胎，替代同圈计划，后续进站仍保留。对照组不执行红旗专属换胎。红色底纹表示圈末红旗，未模拟真实维修区行驶、解套或赛事时限。</p>'
window.onresize=()=>{drawMap();drawPlot();placeTour()};render(true);requestAnimationFrame(tick)
 replay=installReplay({D,pause,goTime,render,clockString,lead,get:()=>({car,t,preview}),viewSim})
 installUniverse(pause)
 if(replay.start)replay.toggle(true,true)
let labMode='opt',champMode='drivers',currentRecord=null,search=null
function deltaLabel(x,dec=0,lower=false){
 const v=+x.toFixed(dec)
 return '<span class="'+(v===0?'dim':(v<0)===lower?'win':'lose')+'">'+(v>0?'+':'')+v.toFixed(dec)+'</span>'
}
const planLabel=plan=>plan.length?plan.map(x=>'L'+x.lap+' '+x.tyre).join(' → '):'不再进站'
const labelKey=key=>index.find(e=>e.key===key)
function solve(plan){
 const result=raceModel(planTimes(plan),plan),me=result.find(r=>r.c===car)
 const order=tableAt(result,L).filter(r=>!r.state).map(r=>r.c.name)
 return {time:me.times.at(-1),place:place(result,car),order}
}
function snapshot(){
 const plan=stopsToRun()
 return copy({key:D.key,t,driver:car.name,lo,plan,bands,drain,kg,events,...solve(plan)})
}
function loadSnapshot(s){
 replay.toggle(false)
 pause();simStop();car=C.find(c=>c.name===s.driver)
 ref=C.find(c=>c!==car&&c.end.length>L*.8)||C.find(c=>c!==car)
 goTime(s.t);custom=copy(s.plan);events=copy(s.events);bands=copy(s.bands);kg=s.kg;drain=s.drain;water=wetSeries(bands,drain)
 form();run();$('result').scrollIntoView({block:'nearest'})
}
async function jumpTo(s){
 $('lab').close();$('champ').close()
 if(s.key!==D.key){await openRace(s.key);if(window.apex.D.key!==s.key)return}
 window.apex.loadSnapshot(s)
}
function pickCandidate(p){
 const record={...currentRecord,plan:p}
 jumpTo(record)
}
function optimize(){
 const area=$('matrix'),best=$('best')
 area.innerHTML='';best.innerHTML=''
 if(!currentRecord||car.dnf||!car.rank||!currentRecord.place.startsWith('P')){best.textContent='该车没有可比较的完整完赛窗口。可在方案库载入其他策略。';return}
 const source=currentRecord.plan,tail=source.slice(1),first=source[0],until=(tail[0]?.lap??car.end.length-1)-1
 const choices=[],grid=[]
 const add=(plan,label)=>{
 if(tyreIssue(plan))return null
 const score=solve(plan),v={plan,label,dt:score.time-currentRecord.time,place:score.place}
 choices.push(v);return v
 }
 for(let n=lo;n<=until;n++){
 const row=[]
 for(let tyre of ['S','M','H','I','W']){
 const stop={lap:n,tyre,fee:first?.fee??D.loss,extra:first?.extra??0,age:first?.tyre===tyre?first.age:0}
 row.push(add([stop,...tail],'L'+n+' · '+names[tyre]))
 }
 grid.push(row)
 }
 if(!tail.length)add([],'不再进站')
 choices.sort((a,b)=>a.dt-b.dt)
 const top=choices[0]
 if(!top)return
 best.innerHTML='<div class="spread wrap"><div><small>'+choices.length+' 种方案 · 模型用时最短</small><div style="margin-top:5px"><strong>'+top.label+'　'+top.place+'</strong>　'+deltaLabel(top.dt,2,true)+' 秒</div></div><button class=primary id=useBest>载入并模拟 →</button></div>'
 $('useBest').onclick=()=>pickCandidate(top.plan)
 area.innerHTML='<table><thead><tr><th>圈末</th>'+['S','M','H','I','W'].map(x=>'<th>'+ty(x)+'</th>').join('')+'</tr></thead><tbody>'+grid.map((row,i)=>'<tr><td>L'+(lo+i)+'</td>'+row.map((v,j)=>{
 if(!v)return '<td title="配方或估计库存受限">—</td>'
 const strength=Math.min(.55,.08+Math.abs(v.dt)*.035)
 return '<td><button class="'+(v===top?'pick':'')+'" data-i="'+i+'" data-j="'+j+'" title="'+v.label+' · '+v.place+' · '+v.dt.toFixed(3)+' 秒" style="background:rgba('+(v.dt<-.005?'27,166,127':v.dt>.005?'195,67,79':'146,164,188')+','+strength+')">'+(v.dt>.005?'+':'')+v.dt.toFixed(1)+'</button></td>'
 }).join('')+'</tr>').join('')+'</tbody></table>'
 area.querySelectorAll('button').forEach(b=>b.onclick=()=>pickCandidate(grid[b.dataset.i][b.dataset.j].plan))
 area.scrollTop=Math.max(0,((top.plan[0]?.lap??lo)-lo-4)*34)
}
const slotName=()=>['A','B','C'][vault.slot]
function drawBook(){
 const all=$('filterBook').value==='all'
 const data=vault.plans.filter(q=>all||q.driver===car.name&&q.key===D.key)
 const body=$('book')
 if(!data.length){body.innerHTML='<p>暂无保存方案。用上面的「保存当前方案」记录接管时间、轮胎、天气和赛会事件。</p>';return}
 body.innerHTML='<div class=tableWrap><table><thead><tr><th>方案 / 分站</th><th>进站</th><th>名次</th><th>比当前方案</th><th>操作</th></tr></thead><tbody>'+data.map((x,i)=>{
 const e=labelKey(x.key),same=x.driver===car.name&&x.key===D.key&&currentRecord&&x.place.startsWith('P')&&currentRecord.place.startsWith('P')
 return '<tr><td class=left>'+esc(x.label)+'<br><small>'+e.date.slice(0,4)+' '+e.title+' · '+x.driver+' L'+x.lo+'</small></td><td>'+planLabel(x.plan)+'<br><small>'+x.events.length+' 事件 · '+x.bands.length+' 天气段 · '+x.kg+' kg</small></td><td>'+x.place+'</td><td>'+(same?deltaLabel(x.time-currentRecord.time,2,true)+' s':'—')+'</td><td><button class=action data-load="'+i+'">载入</button><button class=action data-remove="'+i+'">删除</button></td></tr>'
 }).join('')+'</tbody></table></div>'
 body.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>jumpTo(data[b.dataset.load]))
 body.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{modify(()=>vault.plans.splice(vault.plans.indexOf(data[b.dataset.remove]),1));labTab('book');$('labMsg').textContent='已删除，可撤销。'})
}
function labTab(mode){
 labMode=mode
 for(let id of ['opt','book']){$(id+'Area').hidden=id!==mode;$(id+'Tab').classList.toggle('active',id===mode)}
 $('bookTab').textContent='方案库 · '+vault.plans.length
 $('undoLab').disabled=!backups.length
 if(mode==='book')drawBook();else optimize()
}
$('labBtn').onclick=()=>{if($('app').classList.contains('watching'))replay.toggle(false);
 pause();persist();currentRecord=lo<=hi&&!tyreIssue(stopsToRun())?snapshot():null
 $('labContext').textContent=season+' '+D.title+' · '+car.name+' · 第 '+lo+' 圈'
 $('planBrief').innerHTML=currentRecord?'<div class="spread wrap"><span>当前方案　<strong>'+planLabel(currentRecord.plan)+'</strong></span><b class=mint>'+currentRecord.place+'</b></div><p>'+events.length+' 个事件 · '+bands.length+' 个天气段 · 载油变化 '+kg+' kg</p>':'回到较早圈数，再打开实验室搜索或保存。'
 $('savePlan').disabled=!currentRecord;$('adopt').disabled=!currentRecord||!canAdopt
 $('planName').value=''
 $('labMsg').textContent=canAdopt?(vault.slots[vault.slot][D.key]?'将替换赛季 '+slotName()+' 的本站成绩，可撤销。':'计入后只修改赛季 '+slotName()+' 的本站成绩。'):'非 2026 分站可保存策略，历史积分在自定义赛历查看。'
 $('adopt').textContent='计入赛季 '+slotName()+' →'
 $('lab').showModal();$('lab').scrollTop=0;labTab(currentRecord&&!car.dnf&&currentRecord.place.startsWith('P')?'opt':'book')
}
$('savePlan').onclick=()=>{
 let label=$('planName').value.trim()||car.name+' · '+planLabel(currentRecord.plan)
 modify(()=>vault.plans.unshift({...currentRecord,label}))
 $('filterBook').value='local';labTab('book');$('labMsg').textContent='已保存「'+label+'」'
}
$('optTab').onclick=()=>labTab('opt')
$('bookTab').onclick=()=>labTab('book')
$('filterBook').onchange=drawBook
function undo(){
 if(!backups.length)return
 vault=backups.pop();persist()
 if($('lab').open){labTab('book');$('labMsg').textContent='已撤销上次存档操作。';$('adopt').textContent='计入赛季 '+slotName()+' →'}
 if($('champ').open)showChamp()
}
$('undoLab').onclick=$('undoSeason').onclick=undo
$('adopt').onclick=()=>{
 if(!currentRecord||!canAdopt)return
 modify(()=>vault.slots[vault.slot][D.key]={...currentRecord,label:$('planName').value.trim()||planLabel(currentRecord.plan)})
 $('lab').close();$('through').value=23;champMode='drivers';$('champBtn').click()
}
$('through').innerHTML=calendar.map(e=>'<option value="'+e.round+'">R'+e.round+'　'+e.name+'</option>').join('')
$('through').value=23
function showChamp(){
 const limit=+$('through').value,slot=vault.slots[vault.slot]
 $('slot').value=vault.slot;$('undoSeason').disabled=!backups.length
 const count=calendar.slice(0,limit).filter(r=>slot[r.key]).length
 $('changedCount').textContent='已替换 '+count+' / '+limit+' 站'
 const lists=[false,true].map(team=>[false,true].map(parallel=>totals(limit,parallel,team)))
 $('summaryCards').innerHTML=['HAM','Ferrari'].map((code,i)=>{
 let [orig,alt]=lists[i].map(l=>l.find(x=>x.code===code))
 return '<div><small>'+(i?'Ferrari · WCC':'Hamilton · WDC')+'</small><b>P'+alt.rank+'　'+alt.score+' 分</b><small>实际 P'+orig.rank+' · '+orig.score+' 分　</small>'+deltaLabel(alt.score-orig.score)+'</div>'
 }).join('')
 for(let key of ['drivers','teams','race'])$(key+'Tab').classList.toggle('active',key===champMode)
 let pane=$('champTable')
 if(champMode==='race'){
 pane.innerHTML='<table><thead><tr><th>赛历</th><th>方案</th><th>HAM 名次</th><th>HAM 积分变化</th><th>操作</th></tr></thead><tbody>'+calendar.slice(0,limit).map(r=>{
 const x=slot[r.key],h=r.results.find(c=>c[0]==='HAM'),j=x?x.order.indexOf('HAM')+1:h[2]
 return '<tr class="'+(x?'hi':'')+'"><td>'+r.flag+' R'+r.round+' '+r.name+(r.sprint?' · 冲刺':'')+'</td><td>'+(x?x.driver+' · '+esc(x.label):'历史')+'</td><td>'+(h[2]?'P'+h[2]:'未分类')+(x?' → '+(j?'P'+j:'未分类'):'')+'</td><td>'+deltaLabel((racePoints[j-1]||0)-h[3])+'</td><td><button class=action data-open="'+r.key+'">'+(x?'载入':'前往')+'</button>'+(x?'<button class=action data-revert="'+r.key+'">还原</button>':'')+'</td></tr>'
 }).join('')+'</tbody></table>'
 pane.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{let key=+b.dataset.open;if(slot[key])return jumpTo(slot[key]);$('champ').close();openRace(key)})
 pane.querySelectorAll('[data-revert]').forEach(b=>b.onclick=()=>{modify(()=>delete slot[b.dataset.revert]);showChamp()})
 }else{
 const [original,alt]=lists[champMode==='teams'?1:0]
 pane.innerHTML='<table><thead><tr><th>排名</th><th class=left>'+(champMode==='teams'?'车队':'车手')+'</th><th>实际</th><th>模拟</th><th>变化</th><th>胜场</th><th>领奖台</th></tr></thead><tbody>'+alt.map(x=>{
 const orig=original.find(z=>z.code===x.code)
 return '<tr class="'+(['HAM','Ferrari'].includes(x.code)?'hi':'')+'"><td>'+x.rank+'</td><td class=left><strong style="border-left:3px solid '+x.color+';padding-left:7px">'+'<span class=longName>'+(people[x.code]?.[0]||x.code)+'</span><span class=shortName>'+x.code+'</span>'+'</strong></td><td>'+orig.score+'</td><td><b>'+x.score+'</b></td><td>'+deltaLabel(x.score-orig.score)+'</td><td>'+x.wins+'</td><td>'+x.podium+'</td></tr>'
 }).join('')+'</tbody></table>'
 }
 $('seasonHint').textContent='23 场正赛与 6 场冲刺赛。仅替换已计入的正赛，全场重新分配前十积分。冲刺赛保持实际成绩。平分按正赛各名次次数排序，仍相同沿用年度顺序。分站方案中可还原单站。'
}
$('champBtn').onclick=async()=>{pause();persist();try{await ensureCalendar()}catch(e){failed(e,()=>$('champBtn').click(),true);return}$('champ').showModal();showChamp();$('champ').scrollTop=0}
$('slot').onchange=()=>{vault.slot=+$('slot').value;persist();showChamp()}
$('through').onchange=showChamp
for(let key of ['drivers','teams','race'])$(key+'Tab').onclick=()=>{champMode=key;showChamp();$('champTable').scrollTop=0}
$('seasonCSV').onclick=()=>{
 const n=+$('through').value,lines=['standings,rank,name,actual,scenario,delta,wins,podiums']
 for(let team of [false,true]){
 const base=totals(n,false,team)
 for(let x of totals(n,true,team)){
 const prev=base.find(b=>b.code===x.code).score
 lines.push([team?'WCC':'WDC',x.rank,x.code,prev,x.score,x.score-prev,x.wins,x.podium].join(','))
 }}
 const a=document.createElement('a');a.download='APEX44-2026-'+slotName()+'-R'+n+'.csv'
 a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}

window.apex={D,C,fillRaceMenu,goTime,run,viewSim,loadSnapshot,get state(){return {car,ref,field,sim,lo,pit,t,preview,water,events}}}
installDesk(D,pause,season,serial)
}
