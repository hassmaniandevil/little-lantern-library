const $=id=>document.getElementById(id)
const paths={
 search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0',
 heart:'M12 21S2 15 2 8.5C2 3 9 1 12 6C15 1 22 3 22 8.5C22 15 12 21 12 21Z',
 info:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 11v6M12 7v.3',
 mute:'M9 17V5l10-2v12M9 17a3 3 0 1 1-6 0a3 3 0 1 1 6 0M19 15a3 3 0 1 1-6 0a3 3 0 1 1 6 0M2 2l20 20',
 close:'M5 5l14 14M19 5L5 19',done:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M7 12l3 3 7-7',
 todo:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0',
}
const paintedIcons={
 family:'<path fill="#4c998c" d="M2 26Q0 14 10 14Q20 15 19 27Z"/><path fill="#df7940" d="M15 27Q13 16 23 14Q31 14 30 26Z"/><circle cx="9" cy="10" r="5" fill="#ffefc4"/><circle cx="23" cy="10" r="5" fill="#f6d89c"/><path fill="#fff4ce" d="M9 29Q8 20 16 20Q24 20 23 29Z"/><circle cx="16" cy="18" r="4.5" fill="#ffdc99"/>',
 history:'<path fill="#ffedbd" d="M6 27V15h20v12Z"/><path fill="#55c0ab" d="M6 15C3 10 13 8 16 3Q19 7 24 10Q28 13 25 15Z"/><path fill="#f1aa41" d="M4 15h24v3H4Z"/><path fill="#18534a" d="M13 27v-4q3-6 6 0v4Z"/><path d="M8 12q4-3 6-4" stroke="white"/>',
 arabic:'<path fill="#dd754b" d="M2 9l14 3 14-4-1 18-13 3-14-3Z"/><path fill="#ffefc3" d="M4 5q8 0 12 4 6-5 12-4l-1 17q-7 0-11 4-4-4-12-4ZM16 9v17"/><path stroke="#b36943" d="M8 11l5 2M8 15l4 2M20 13l5-2M20 17l4-2"/>',
 all:'<path fill="#ffcb55" d="M15 2Q17 1 18 5L21 11L29 12Q32 13 28 17L23 21L24 28Q24 31 20 28L16 25L9 29Q6 30 7 26L8 20L2 15Q0 12 5 12L11 11Z"/><path d="M12 16v1m8-1v1m-7 3q3 3 6 0" fill="none"/><path d="M6 14l6-1" stroke="#fff5bc"/>',
 starters:'<path fill="#ee9657" d="M5 4L26 7L23 29L2 26Z"/><path fill="#ffefcd" d="M9 6L29 3L30 25L11 28Z"/><path fill="#479b87" d="M14 6L20 5L21 15L18 13L15 16Z"/><path d="M15 20l10-2m-9 5 8-2" stroke="#aa714c"/>'
}
const icon=name=>paintedIcons[name]?'<svg aria-hidden="true" viewBox="0 0 32 32" stroke="#204947" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">'+paintedIcons[name]+'</svg>':'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
document.querySelectorAll('i[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const artwork=[
 // The tabby from the masthead
 '<path fill="#ec923e" d="M6 24L5 5L20 14Q28 11 36 14L51 4L49 25Q57 45 28 50Q-1 47 6 24Z"/><path fill="#ffedc3" stroke="none" d="M7 35Q12 25 20 31Q25 31 28 25Q34 32 38 30Q48 25 49 36Q44 48 28 48Q11 45 7 35"/><path fill="#a1492d" stroke="none" d="M18 15L25 25L23 14M27 14L29 24L33 14M35 15L34 24L40 15M10 21L9 12L17 17M40 17L48 11L46 21"/><path fill="none" d="M13 27q3 5 8 0M35 27q4 5 8 0M26 33h4l-2 2ZM24 39q4 0 4-4q1 5 5 3M12 34L1 32M13 38L2 41M44 34L55 32M44 38L54 41"/>',
 // Diamond kite
 '<path fill="none" d="M24 39Q27 54 12 50Q2 47 8 40"/><path fill="#ef924b" d="M25 40L10 12L37 3L52 23Z"/><path fill="#fff0bc" d="M25 40L31 18L10 12ZM37 3L31 18L52 23Z"/><path fill="#68b3a1" d="M16 39L25 43L31 39L30 50L25 44L15 49Z"/>',
 // A little stack of books
 '<path fill="#e88545" d="M9 34L49 32L48 46L10 49Q2 44 9 34Z"/><path fill="#fff0cc" d="M15 37L48 35L48 43L14 46Z"/><path fill="#65af9e" d="M5 19L44 22Q52 26 44 36L4 32Z"/><path fill="#fff0cc" d="M6 22L38 25L37 32L5 29Z"/><path fill="#f8bf4c" d="M14 10L47 4L50 17L15 23Q7 19 14 10Z"/><path fill="#fff0cc" d="M19 12L47 7L49 14L20 19Z"/><path fill="#bd5b43" d="M13 24L20 25L19 37L15 33L11 36Z"/>',
 // Brass telescope
 '<path d="M27 28L13 51M27 28L41 50M27 28L26 46" stroke-width="4"/><path fill="#ec9547" d="M4 27L17 21L21 30L8 36Z"/><path fill="#f9c653" d="M14 19L42 5L50 21L21 32Z"/><path fill="#68b4a7" d="M37 7L44 3L53 21L46 24Z"/><circle fill="#fff1c9" cx="27" cy="29" r="5"/><path fill="#edaa2e" stroke="none" d="M10 1L13 8L20 10L13 12L10 19L8 12L1 10L8 8Z"/>'
]
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const read=k=>{try{return new Set(JSON.parse(localStorage.getItem('lantern-'+k)||'[]'))}catch{return new Set()}}
const watched=read('watched'),saved=read('saved')
function persist(set){try{localStorage.setItem('lantern-'+(set===saved?'saved':'watched'),JSON.stringify([...set]))}catch{$('count').textContent='Storage unavailable. Changes last until reload.'}}
let tabs=[],rows=[],tab=0,age='',topic='',active=null,only=false,favourites=false,current
const bands=['3-5','6-8','9-11','12-14']
let starters=[],starterMode=false,directFamily=false,visibleVideos=[]
const range=a=>a.replace('-','–')
const ageLabel=values=>'Ages '+values.map(range).join(', ')
const acceptsAge=r=>!age||r.ageBands.includes(age)
const collections=()=>starterMode?starters:tabs[tab].playlists
const unique=arr=>[...new Set(arr)]
function preference(key,fallback){
 try{return JSON.parse(localStorage.getItem('yw-'+key)??'null')??fallback}catch{return fallback}
}
function remember(key,value){
 try{localStorage.setItem('yw-'+key,JSON.stringify(value))}catch{}
}
age=preference('age','')
only=preference('music',false)
let compact=preference('compact',false),resume=preference('resume',null)
const matches=r=>acceptsAge(r)&&(!only||r.music==='no')
function snapshot(){
 return {yw:true,tab,topic,starterMode,directFamily,active,favourites,query:$('query').value}
}
function address(){
 const slug=active!==null?collections()[active].id:starterMode?'starters':favourites?'saved':tabs[tab].id
 return location.pathname+'#'+slug
}
function navigate(replace=false){
 const s=snapshot()
 s.depth=(history.state?.depth||0)+(replace?0:1)
 history[replace?'replaceState':'pushState'](s,'',address())
}
function restore(state){
 if(!tabs.length)return
 if(modal.open){modal.close();if(current)return}
 const slug=location.hash.slice(1)
 if(state?.yw){
  ;({tab,topic,starterMode,directFamily,active,favourites}=state)
  $('query').value=state.query
 }else{
  tab=Math.max(0,tabs.findIndex(t=>t.id===slug||t.playlists.some(p=>p.id===slug)))
  starterMode=slug==='starters'||starters.some(p=>p.id===slug)
  directFamily=slug==='family'
  active=collections().find(p=>p.id===slug)?.index??null
  topic='';favourites=slug==='saved';$('query').value=''
 }
 controls();render()
 if(!state?.yw||state.viewer)navigate(true)
}
let returning=false
window.addEventListener('popstate',e=>{if(returning){returning=false;return}restore(e.state)})
function showResume(){
 const item=resume&&rows.find(r=>r.listId===resume.list&&r.youtubeId===resume.id&&matches(r))
 $('resume').hidden=!item||favourites||!!$('query').value||(active!==null&&collections()[active].id!==item.listId)||(starterMode&&active===null)
 if($('resume').hidden)return
 const time=Math.floor(resume.seconds/60)+':'+String(resume.seconds%60).padStart(2,'0')
 $('continue').innerHTML='<img alt="" src="'+item.thumbnail+'"><span><strong>Continue watching · '+time+'</strong>'+esc(item.title)+'</span>'
 $('continue').onclick=()=>{
  if(!matches(item))return
  if(active!==null)return play(item,resume)
  starterMode=!!item.starter;directFamily=item.listId==='family'
  if(!starterMode)tab=tabs.findIndex(t=>t.playlists.some(p=>p.id===item.listId))
  active=collections().find(p=>p.id===item.listId).index
  topic='';controls();render();navigate();play(item,resume)
 }
}
$('forget').onclick=()=>{resume=null;remember('resume',null);showResume()}
$('share').onclick=async()=>{
 const link=location.origin+address()
 try{await navigator.clipboard.writeText(link);$('shareResult').textContent='Playlist link copied'}
 catch{window.prompt('Copy this playlist link',link)}
}
$('compact').onclick=()=>{compact=!compact;remember('compact',compact);render()}
function controls(){
 const t=tabs[tab]
 $('tabs').innerHTML=tabs.map((item,i)=>'<button role="tab" aria-controls="library" id="tab'+i+'" data-tab="'+i+'">'+icon(item.id==='arabic'?'arabic':'history')+esc(item.title)+'</button>').join('')
 $('library').setAttribute('aria-labelledby','tab'+tab)
 const ages=bands
 if(!ages.includes(age))age=''
 $('ages').innerHTML=['',...ages].map(a=>{
 const art=artwork[bands.indexOf(a)]
 return '<button data-age="'+esc(a)+'">'+(art?'<svg aria-hidden="true" viewBox="0 0 56 56" stroke="#204947" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>':icon('all'))+esc(a==='12-14'&&t.id==='islamic'?'Teens 12–14':a?'Ages '+range(a):'All ages')+'</button>'
 }).join('')
 refreshTopics()
}
// Sort a copy so shared links, history and player queues keep their original indices.
function displayOrder(lists){
 if(age!=='12-14'||tabs[tab].id!=='islamic')return lists
 return [...lists].sort((a,b)=>Number(b.id.startsWith('teen-'))-Number(a.id.startsWith('teen-')))
}
function refreshTopics(){
 const names=unique(displayOrder(tabs[tab].playlists).filter(p=>p.videos.some(acceptsAge)).map(p=>p.topic))
 if(!names.includes(topic))topic=''
 $('topics').innerHTML='<option value="">All topics</option>'+names.map(t=>'<option>'+esc(t)+'</option>').join('')
 $('topics').value=topic
}
function progress(list){
 const n=list.length,w=list.filter(r=>watched.has(r.url)).length
 return n?'<progress aria-label="Watched" max="'+n+'" value="'+w+'"></progress>'+w+' of '+n+' watched':''
}
function cover(p){
 const image=p.items[0]
 const label=p.ageBand||(age?ageLabel([age]):ageLabel(p.ageBands))
 return '<button class="cover" data-list="'+p.index+'"><span class="thumb">'+(image?'<img loading="lazy" alt="" src="'+image.thumbnail+'">':'')+'<span class="time">▶ &nbsp;'+p.items.length+' video'+(p.items.length===1?'':'s')+'</span></span><span class="desc"><span class="band">'+esc(label)+'</span><strong>'+esc(p.title)+'</strong><span class="meter">'+progress(p.items)+'</span></span></button>'
}
function card(r){
 const done=watched.has(r.url)
 return '<article><button class="play" data-play="'+r.id+'" title="'+esc(r.title)+'"><span class="thumb">'+(r.thumbnail?'<img alt="" loading="lazy" src="'+r.thumbnail+'">':'')+(r.playlist||r.duration?'<span class="time">'+esc(r.playlist?'▶ Playlist':r.duration)+'</span>':'')+'</span><span class="title" dir="auto">'+esc(r.title)+'</span></button><button class="heart" data-save="'+r.id+'" aria-label="Save '+esc(r.title)+'" aria-pressed="'+saved.has(r.url)+'">'+icon('heart')+'</button><p class="channel">'+esc(r.channel)+'</p>'+(r.ageBands?'<p class="videoAges">'+ageLabel(r.ageBands)+'</p>':'')+'<p class="note">'+esc(r.note)+'</p><div class="meta"><span class="'+(r.flag==='Music: No'?'no':'')+'">'+esc(r.flag)+'</span><button data-watch="'+r.id+'" aria-pressed="'+done+'">'+icon(done?'done':'todo')+'Watched</button></div></article>'
}
function render(){
 if(!tabs.length)return
 const q=$('query').value.trim().toLowerCase(),global=!!q||favourites
 const match=matches
 $('library').classList.toggle('inside',global||active!==null||starterMode)
 const lists=(starterMode?starters:displayOrder(collections())).filter(p=>starterMode||!topic||topic===p.topic).map(p=>({...p,items:p.videos.filter(match)})).filter(p=>p.items.length)
 const selected=active!==null?collections()[active]:null
 document.querySelectorAll('[data-tab]').forEach((b,i)=>{
 b.setAttribute('aria-selected',!global&&!starterMode&&tab===i);b.tabIndex=i===tab?0:-1
 })
 document.querySelectorAll('[data-age]').forEach(b=>b.setAttribute('aria-pressed',age===b.dataset.age))
 $('family').hidden=$('topics').hidden=$('starters').hidden=global||!!selected||starterMode
 $('back').hidden=!global&&!selected&&!starterMode
 $('back').textContent=selected&&!directFamily?(starterMode?'← Starter lists':'← Back to playlists'):'← Browse playlists'
 $('music').setAttribute('aria-pressed',only)
 $('saved').setAttribute('aria-pressed',favourites)
 const seen=new Set()
 const list=global?rows.filter(r=>{
 if(r.starter)return false
 if(favourites&&!saved.has(r.url)||!match(r)||q&&![r.title,r.channel,r.note,r.topic,r.collection].join(' ').toLowerCase().includes(q)||seen.has(r.youtubeId))return false
 seen.add(r.youtubeId);return true
 }):selected?selected.videos.filter(match):lists
 $('selection').hidden=!global&&!selected&&!starterMode
 $('selection').textContent=global?(favourites?'Saved videos':'Search results'):selected?[selected.title,selected.ageBand||(age?ageLabel([age]):'')].filter(Boolean).join(' · '):starterMode?'Family & age starters':''
 $('description').textContent=selected?.description||(!global&&starterMode&&!selected?starters.length+' starter lists. Watch together or choose a starting age.':'')
 $('description').hidden=!$('description').textContent
 const pageTitle=$('selection').textContent||[tabs[tab].title,topic,age].filter(Boolean).join(' · ')
 document.title=document.querySelector('meta[name="application-name"]').content+' • '+pageTitle
 const n=list.length,isVideo=global||!!selected
 visibleVideos=isVideo?list:[]
 $('tools').hidden=!isVideo
 $('share').hidden=!selected
 $('shareResult').textContent=''
 $('compact').setAttribute('aria-pressed',compact)
 $('grid').classList.toggle('compact',isVideo&&compact)
 showResume()
 $('count').textContent=n+(isVideo?' video':' playlist')+(n===1?'':'s')
 if(!isVideo&&!starterMode&&n){
  const total=new Set(list.flatMap(p=>p.items.map(v=>v.youtubeId))).size
  $('count').textContent+=' · '+total+(total===1?' video':' videos')
 }
 $('progress').innerHTML=isVideo?progress(list):''
 const emptySaved=favourites&&!saved.size
 const reason=emptySaved?'Tap the heart on a video to save it here.':only?'Only videos explicitly marked “Music: No” are included. Unconfirmed videos are hidden.':age?'No videos match the selected age band.':'Try another topic or search term.'
 const action=emptySaved?'Browse playlists':age?'Show all ages':only?'Turn off no music filter':'Browse playlists'
 $('grid').innerHTML=list.map(isVideo?card:cover).join('')||'<div class="empty"><h3>'+(emptySaved?'No saved videos yet':'No matches')+'</h3><p>'+reason+'</p><button class="primary" id="clear">'+action+'</button></div>'
}
function browse(i){
 directFamily=false;starterMode=false;tab=i;active=null;favourites=false;$('query').value='';topic='';controls();render();navigate()
}
$('tabs').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 browse(Number(b.dataset.tab));$('tab'+tab).focus({preventScroll:true})
}
$('tabs').onkeydown=e=>{
 if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
 e.preventDefault();$('tab'+(e.key==='Home'?0:e.key==='End'?1:1-tab)).click()
 }
}
$('ages').onclick=e=>{const b=e.target.closest('button');if(b){age=b.dataset.age;remember('age',age);refreshTopics();render();navigate(true)}}
$('topics').onchange=e=>{topic=e.target.value;render();navigate(true)}
$('family').onclick=()=>{
 directFamily=true;starterMode=true;active=0;render();navigate()
 $('back').focus({preventScroll:true});$('library').scrollIntoView()
}
$('starters').onclick=()=>{directFamily=false;starterMode=true;render();navigate();$('back').focus()}
$('query').oninput=()=>{directFamily=false;starterMode=false;favourites=false;active=null;render();navigate(!!history.state?.query)}
$('saved').onclick=()=>{directFamily=false;starterMode=false;favourites=!favourites;active=null;$('query').value='';render();navigate()}
$('back').onclick=()=>{
 if(history.state?.depth){history.back();return}
 const previous=active,fromFamily=directFamily
 if(previous===null||fromFamily)starterMode=false
 directFamily=false
 active=null;favourites=false;$('query').value='';render()
 navigate(true)
 const target=fromFamily?$('family'):document.querySelector('[data-list="'+previous+'"]')||$('tab'+tab)
 target.focus({preventScroll:true});target.scrollIntoView({block:'center'})
}
$('music').onclick=()=>{only=!only;remember('music',only);render()}
$('top').onclick=()=>window.scrollTo(0,0)
const modal=$('modal')
$('close').onclick=()=>modal.close()
let stopViewer
modal.onclose=()=>{stopViewer?.();stopViewer=null;if(current&&history.state?.viewer){returning=true;history.back()}showResume();if(current)$("grid").querySelector(`[data-play="${current.id}"]`)?.focus();$('body').replaceChildren();current=null}
$('parents').onclick=()=>{
 $('body').innerHTML=$('guide').innerHTML
 $('reset').onclick=()=>{if(confirm('Clear all watched ticks on this device? Saved videos will stay.')){watched.clear();resume=null;remember('resume',null);render();persist(watched);modal.close()}}
 modal.showModal()
}
function play(r,offset=null){
 const queue=visibleVideos.slice()
 $('body').innerHTML=`<h2 id="heading" aria-live="polite"></h2>
 <div id="screen"></div>
 <div id="notice"><span role="status" id="playerMessage"></span><button id="retry">Try again</button></div>
 <div class="sequence"><button id="prev" class="outline">← Previous</button><span id="position"></span><button id="next" class="outline">Next →</button></div>
 <div class="actions"><button class="primary" id="mark"></button><label><input type="checkbox" id="autoplay" checked> Autoplay next</label></div>
 <p id="videoInfo"></p><p id="videoNote"></p>`
 $('autoplay').checked=preference('autoplay',true)
 $('autoplay').onchange=()=>remember('autoplay',$('autoplay').checked)
 history.pushState({...history.state,viewer:true},'',location.href)
 modal.showModal()
 stopViewer=createViewer(queue,queue.indexOf(r),item=>{
  current=item
  $('heading').textContent=item.title
  $('heading').dir='auto'
  $('videoInfo').textContent=[item.channel,item.duration,item.ageBands&&ageLabel(item.ageBands),item.flag].filter(Boolean).join(' · ')
  $('videoNote').textContent=item.note
  $('mark').dataset.watch=item.id
  updateWatch()
  modal.scrollTop=0
 },offset,(item,seconds,part)=>{
  if(seconds===null){
   if(resume?.id!==item.youtubeId)return
   resume=null
  }else resume={list:item.listId,id:item.youtubeId,seconds,part}
  remember('resume',resume)
 })
}
function updateWatch(){
 const b=modal.querySelector('[data-watch]'),d=watched.has(current.url)
 b.setAttribute('aria-pressed',d);b.innerHTML=icon(d?'done':'todo')+(d?'Watched':'Mark as watched')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.id==='clear'){
  if(favourites&&!saved.size){browse(tab);return}
  if(age){age='';remember('age',age);controls();render();navigate(true)}
  else if(only)$('music').click()
  else browse(tab)
  return
 }
 if(b.dataset.list!==undefined){
 active=Number(b.dataset.list);render();navigate();$('back').focus({preventScroll:true});$('library').scrollIntoView();return
 }
 const {play:id,save,watch}=b.dataset
 if(id)return play(rows[id],resume?.id===rows[id].youtubeId?resume:null)
 if(!save&&!watch)return
 const set=save?saved:watched,url=rows[save||watch].url
 set.has(url)?set.delete(url):set.add(url)
 render();persist(set)
 if(current)updateWatch()
 else ($( 'grid').querySelector(save?'[data-save="'+save+'"]':'[data-watch="'+watch+'"]')||$('saved')).focus({preventScroll:true})
})
$('grid').addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true)
Promise.all(['library.json?v=update4','starters.json?v=update4','playlist-thumbnails.json'].map(async file=>{
 const response=await fetch(file)
 if(!response.ok)throw Error(file)
 return response.json()
})).then(([data,original,thumbs])=>{
 tabs=data.tabs
 starters=original
 // Starter items have no age metadata. Use all bands explicitly assigned
 // to the same URL in the main library, retaining each topic's own tags.
 const byId=new Map(),validUrls=new Set()
 function distinct(list){
  const seen=new Set()
  return list.filter(r=>{
   if(seen.has(r.youtubeId))return false
   seen.add(r.youtubeId);return true
  })
 }
 for(const t of tabs){
  t.title+=' learning'
  for(const p of t.playlists){
   p.videos=distinct(p.videos)
   for(const r of p.videos){
    validUrls.add(r.url)
    if(!byId.has(r.youtubeId))byId.set(r.youtubeId,new Set())
    for(const band of r.ageBands)byId.get(r.youtubeId).add(band)
   }
  }
 }
 for(const set of [saved,watched]){
  const size=set.size
  for(const url of set)if(!validUrls.has(url))set.delete(url)
  if(size!==set.size)persist(set)
 }
 const total=byId.size
 const milestone=total>=1000?Math.floor(total/1000)*1000+'+':String(total)
 $('headline').innerHTML=milestone+' video <span>library!</span>'
 const playlistCount=tabs.reduce((n,t)=>n+t.playlists.length,0)
 const embedded=[...validUrls].filter(url=>new URL(url).searchParams.has('list')).length
 const fmt=n=>n.toLocaleString('en-GB')
 $('guide').content.querySelector('#libraryTotals').textContent=fmt(playlistCount)+' collections contain '+fmt(total)+' unique links, including '+fmt(total-embedded)+' individual videos and '+fmt(embedded)+' YouTube playlists.'
 for(const p of starters){
  p.videos=distinct(p.videos.filter(r=>byId.has(r.youtubeId)&&validUrls.has(r.url)))
 }
 for(const p of starters)for(const r of p.videos){
  r.starter=true
  r.ageBands=bands.filter(b=>byId.get(r.youtubeId)?.has(b))
 }
 for(const lists of [...tabs.map(t=>t.playlists),starters])lists.forEach((p,index)=>{
 p.index=index
 p.id??=index===0?'family':'starter-'+index
 for(const r of p.videos){
 const playlist=new URL(r.url).searchParams.get('list')
 const video=playlist?null:r.youtubeId
 const thumbnail=playlist?thumbs[playlist]:'https://i.ytimg.com/vi/'+video+'/mqdefault.jpg'
 Object.assign(r,{id:rows.length,listId:p.id,flag:'Music: '+r.music[0].toUpperCase()+r.music.slice(1),topic:p.topic,collection:p.title,video,playlist,thumbnail})
 rows.push(r)
 }
 })
 // Follow a moved video to its new collection without losing its playback time.
 if(resume&&!rows.some(r=>r.listId===resume.list&&r.youtubeId===resume.id)){
  const moved=rows.find(r=>r.youtubeId===resume.id&&!r.starter)
  resume=moved?{...resume,list:moved.listId}:null
  remember('resume',resume)
 }
 restore(history.state)
}).catch(()=>{$('count').textContent='Could not load videos. Please refresh the page.'})
document.addEventListener('keydown',event=>{
 if(modal.open||event.altKey||event.ctrlKey||event.metaKey||!event.key.startsWith('Arrow'))return
 const button=event.target.closest('button')
 if(!button)return
 const article=button.closest('article,.cover')
 const container=button.closest('nav')
 if(!article&&!container)return
 const columns=article?getComputedStyle($('grid')).gridTemplateColumns.split(' ').length:0
 const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[event.key]
 if(!offset)return
 const items=[...(article?$('grid'):container).children]
 const target=items[items.indexOf(article||button)+offset]
 if(!target)return
 event.preventDefault()
 ;(article&&!target.matches('.cover')?target.querySelector(button.matches('.play')?'.play':button.matches('.heart')?'.heart':'[data-watch]'):target).focus()
})
