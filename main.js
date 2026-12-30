const $=id=>document.getElementById(id)
const paths={
 family:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
 search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0',
 heart:'M12 21S2 15 2 8.5C2 3 9 1 12 6C15 1 22 3 22 8.5C22 15 12 21 12 21Z',
 info:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 11v6M12 7v.3',
 mute:'M9 17V5l10-2v12M9 17a3 3 0 1 1-6 0a3 3 0 1 1 6 0M19 15a3 3 0 1 1-6 0a3 3 0 1 1 6 0M2 2l20 20',
 close:'M5 5l14 14M19 5L5 19',done:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M7 12l3 3 7-7',
 todo:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0',
 arabic:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
 history:'M3 21h18M5 21v-8h14v8M8 13C2 8 10 6 12 3c2 3 10 5 4 10M10 21v-3q2-4 4 0v3',
 all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
}
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
document.querySelectorAll('i[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const artwork={
 family:['Watch together','All ages','<path fill="#ff9d65" d="M2 46V33a12 12 0 0 1 24 0v13"/><path fill="#81ccc4" d="M30 46V33a12 12 0 0 1 24 0v13"/><circle fill="#ffdb96" cx="14" cy="15" r="9"/><circle fill="#ffdb96" cx="42" cy="15" r="9"/><path fill="#ffd04c" d="M15 51v-7a13 13 0 0 1 26 0v7Z"/><circle fill="#ffe3ae" cx="28" cy="26" r="9"/>'],
 age4:['Little ones','Ages 4–6','<path fill="#96d65e" d="M27 35Q4 37 4 14Q27 12 27 35"/><path fill="#44bb83" d="M28 29Q28 6 52 5Q52 29 28 29"/><path fill="none" d="M28 47V29L41 16M28 36L15 24"/><path fill="#f9a864" d="M9 51Q28 35 47 51Z"/>'],
 age9:['Children','Ages 7–10','<path fill="#5fafe4" d="M2 14Q16 10 28 20Q40 10 54 14V49Q38 46 28 52Q18 46 2 49Z"/><path fill="#ffedc8" d="M6 7Q19 6 28 15Q37 6 50 7V42Q38 40 28 48Q18 40 6 42ZM28 15V48"/><path d="M12 17l10 3M12 25l10 3M34 20l10-3M34 28l10-3"/>'],
 age12:['Older children','Ages 11–13','<path fill="#ffb345" d="M14 33Q3 38 4 52Q17 51 23 42Z"/><path fill="#bda2e6" d="M10 29L3 28Q6 14 25 16L40 31Q42 48 27 53L26 44"/><path fill="#e8ddff" d="M10 29Q24 3 52 4Q53 30 26 45Z"/><circle fill="#69cfda" cx="34" cy="21" r="7"/><path d="M15 30L26 41M39 6L50 17"/>']
}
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
function controls(){
 const t=tabs[tab]
 $('tabs').innerHTML=tabs.map((item,i)=>'<button role="tab" aria-controls="library" id="tab'+i+'" data-tab="'+i+'">'+icon(item.id==='arabic'?'arabic':'history')+esc(item.title)+'</button>').join('')
 $('library').setAttribute('aria-labelledby','tab'+tab)
 const ages=bands
 if(!ages.includes(age))age=''
 $('ages').innerHTML=['',...ages].map(a=>{
 const art=Object.values(artwork)[bands.indexOf(a)]
 return '<button data-age="'+esc(a)+'">'+(art?'<svg aria-hidden="true" viewBox="0 0 56 56" stroke="#204947" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+art[2]+'</svg>':icon('all'))+esc(a?'Ages '+range(a):'All ages')+'</button>'
 }).join('')
 refreshTopics()
}
function refreshTopics(){
 const names=unique(tabs[tab].playlists.filter(p=>p.videos.some(acceptsAge)).map(p=>p.topic))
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
 const match=r=>(!only||r.music==='no')&&(global||starterMode||acceptsAge(r))
 const lists=collections().filter(p=>starterMode||!topic||topic===p.topic).map(p=>({...p,items:p.videos.filter(match)})).filter(p=>p.items.length)
 const selected=active!==null?collections()[active]:null
 document.querySelectorAll('[data-tab]').forEach((b,i)=>{
 b.setAttribute('aria-selected',!global&&!starterMode&&tab===i);b.tabIndex=i===tab?0:-1
 })
 document.querySelectorAll('[data-age]').forEach(b=>b.setAttribute('aria-pressed',age===b.dataset.age))
 $('family').hidden=$('ages').hidden=$('topics').hidden=$('starters').hidden=global||!!selected||starterMode
 $('back').hidden=!global&&!selected&&!starterMode
 $('back').textContent=selected&&!directFamily?(starterMode?'← Starter lists':'← Back to playlists'):'← Browse playlists'
 $('music').setAttribute('aria-pressed',only)
 $('saved').setAttribute('aria-pressed',favourites)
 const seen=new Set()
 const list=global?rows.filter(r=>{
 if(r.starter)return false
 if(favourites&&!saved.has(r.url)||!match(r)||q&&![r.title,r.channel,r.note,r.topic,r.collection].join(' ').toLowerCase().includes(q)||seen.has(r.url))return false
 seen.add(r.url);return true
 }):selected?selected.videos.filter(match):lists
 $('selection').hidden=!global&&!selected&&!starterMode
 $('selection').textContent=global?(favourites?'Saved videos':'Search results'):selected?[selected.title,selected.ageBand||(age?ageLabel([age]):'')].filter(Boolean).join(' · '):starterMode?'Family & age starters':''
 $('description').textContent=selected?.description||(!global&&starterMode&&!selected?'Seven original lists of 40 videos. Watch together or choose a starting age.':'')
 $('description').hidden=!$('description').textContent
 const pageTitle=$('selection').textContent||[tabs[tab].title,topic,age].filter(Boolean).join(' · ')
 document.title=document.querySelector('meta[name="application-name"]').content+' • '+pageTitle
 const n=list.length,isVideo=global||!!selected
 visibleVideos=isVideo?list:[]
 $('count').textContent=n+(isVideo?' video':' playlist')+(n===1?'':'s')
 $('progress').innerHTML=isVideo?progress(list):''
 $('grid').innerHTML=list.map(isVideo?card:cover).join('')||'<div class="empty"><h3>'+(favourites&&!saved.size?'No saved videos yet':'No matches')+'</h3><p>'+(favourites&&!saved.size?'Tap the heart on any video to save it here.':'Try another collection or clear your filters.')+'</p><button class="primary" id="clear">Browse all playlists</button></div>'
}
function browse(i){
 directFamily=false;starterMode=false;tab=i;active=null;favourites=false;$('query').value='';topic='';controls();render()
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
$('ages').onclick=e=>{const b=e.target.closest('button');if(b){age=b.dataset.age;refreshTopics();render()}}
$('topics').onchange=e=>{topic=e.target.value;render()}
$('family').onclick=()=>{
 directFamily=true;starterMode=true;active=0;render()
 $('back').focus({preventScroll:true});$('library').scrollIntoView()
}
$('starters').onclick=()=>{directFamily=false;starterMode=true;render();$('back').focus()}
$('query').oninput=()=>{directFamily=false;starterMode=false;favourites=false;active=null;render()}
$('saved').onclick=()=>{directFamily=false;starterMode=false;favourites=!favourites;active=null;$('query').value='';render()}
$('back').onclick=()=>{
 const previous=active,fromFamily=directFamily
 if(previous===null||fromFamily)starterMode=false
 directFamily=false
 active=null;favourites=false;$('query').value='';render()
 const target=fromFamily?$('family'):document.querySelector('[data-list="'+previous+'"]')||$('tab'+tab)
 target.focus({preventScroll:true});target.scrollIntoView({block:'center'})
}
$('music').onclick=()=>{only=!only;render()}
$('top').onclick=()=>window.scrollTo(0,0)
const modal=$('modal')
$('close').onclick=()=>modal.close()
modal.onclose=()=>{if(current)$("grid").querySelector(`[data-play="${current.id}"]`)?.focus();$('body').replaceChildren();current=null}
$('parents').onclick=()=>{
 $('body').innerHTML=$('guide').innerHTML
 $('reset').onclick=()=>{if(confirm('Clear all watched ticks on this device? Saved videos will stay.')){watched.clear();render();persist(watched);modal.close()}}
 modal.showModal()
}
function play(r){
 current=r
 const src='https://www.youtube-nocookie.com/embed/'+(r.video?r.video+'?':'videoseries?list='+r.playlist+'&')+'autoplay=1&playsinline=1&rel=0'
 $('body').innerHTML='<h2 id="heading" dir="auto">'+esc(r.title)+'</h2><iframe title="YouTube player" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen src="'+src+'"></iframe><p>'+esc([r.channel,r.duration,r.ageBands&&ageLabel(r.ageBands),r.flag].filter(Boolean).join(' · '))+'</p><p>'+esc(r.note)+'</p><div class="actions"><button class="primary" data-watch="'+r.id+'"></button><a target="_blank" rel="noopener" href="'+esc(r.url)+'">Open on YouTube ↗</a></div>'
 const position=visibleVideos.indexOf(r)
 if(visibleVideos.length>1&&position>=0){
  const controls=document.createElement('div')
  controls.className='sequence'
  controls.innerHTML='<button id="prev" class="outline">← Previous</button><span>'+(position+1)+' of '+visibleVideos.length+'</span><button id="next" class="outline">Next →</button>'
  $('body').append(controls)
  $('prev').disabled=position===0
  $('next').disabled=position===visibleVideos.length-1
  $('prev').onclick=()=>play(visibleVideos[position-1])
  $('next').onclick=()=>play(visibleVideos[position+1])
 }
 updateWatch()
 if(!modal.open)modal.showModal()
 else {$('heading').tabIndex=-1;$('heading').focus()}
 modal.scrollTop=0
}
function updateWatch(){
 const b=modal.querySelector('[data-watch]'),d=watched.has(current.url)
 b.setAttribute('aria-pressed',d);b.innerHTML=icon(d?'done':'todo')+(d?'Watched':'Mark as watched')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.id==='clear'){only=false;age="";browse(tab);return}
 if(b.dataset.list!==undefined){
 active=Number(b.dataset.list);render();$('back').focus({preventScroll:true});$('library').scrollIntoView();return
 }
 const {play:id,save,watch}=b.dataset
 if(id)return play(rows[id])
 if(!save&&!watch)return
 const set=save?saved:watched,url=rows[save||watch].url
 set.has(url)?set.delete(url):set.add(url)
 render();persist(set)
 if(current)updateWatch()
 else ($( 'grid').querySelector(save?'[data-save="'+save+'"]':'[data-watch="'+watch+'"]')||$('saved')).focus({preventScroll:true})
})
$('grid').addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true)
Promise.all(['library.json?v=4','starters.json','playlist-thumbnails.json'].map(async file=>{
 const response=await fetch(file)
 if(!response.ok)throw Error(file)
 return response.json()
})).then(([data,original,thumbs])=>{
 tabs=data.tabs
 starters=original
 // Starter items have no age metadata. Use all bands explicitly assigned
 // to the same URL in the main library, retaining each topic's own tags.
 const byUrl=new Map()
 for(const t of tabs){
  t.title+=' learning'
  for(const p of t.playlists)for(const r of p.videos){
   if(!byUrl.has(r.url))byUrl.set(r.url,new Set())
   for(const band of r.ageBands)byUrl.get(r.url).add(band)
  }
 }
 for(const p of starters)for(const r of p.videos){
  r.starter=true
  r.ageBands=bands.filter(b=>byUrl.get(r.url)?.has(b))
 }
 for(const lists of [...tabs.map(t=>t.playlists),starters])lists.forEach((p,index)=>{
 p.index=index
 for(const r of p.videos){
 const playlist=new URL(r.url).searchParams.get('list')
 const video=playlist?null:r.youtubeId
 const thumbnail=playlist?thumbs[playlist]:'https://i.ytimg.com/vi/'+video+'/mqdefault.jpg'
 Object.assign(r,{id:rows.length,flag:'Music: '+r.music[0].toUpperCase()+r.music.slice(1),topic:p.topic,collection:p.title,video,playlist,thumbnail})
 rows.push(r)
 }
 })
 controls();render()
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
