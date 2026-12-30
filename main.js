const $=id=>document.getElementById(id)
const paths={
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
const groups={
 family:['Watch together','All ages','<path fill="#ff9d65" d="M2 46V33a12 12 0 0 1 24 0v13"/><path fill="#81ccc4" d="M30 46V33a12 12 0 0 1 24 0v13"/><circle fill="#ffdb96" cx="14" cy="15" r="9"/><circle fill="#ffdb96" cx="42" cy="15" r="9"/><path fill="#ffd04c" d="M15 51v-7a13 13 0 0 1 26 0v7Z"/><circle fill="#ffe3ae" cx="28" cy="26" r="9"/>'],
 age4:['Little ones','Ages 4–6','<path fill="#96d65e" d="M27 35Q4 37 4 14Q27 12 27 35"/><path fill="#44bb83" d="M28 29Q28 6 52 5Q52 29 28 29"/><path fill="none" d="M28 47V29L41 16M28 36L15 24"/><path fill="#f9a864" d="M9 51Q28 35 47 51Z"/>'],
 age9:['Children','Ages 7–10','<path fill="#5fafe4" d="M2 14Q16 10 28 20Q40 10 54 14V49Q38 46 28 52Q18 46 2 49Z"/><path fill="#ffedc8" d="M6 7Q19 6 28 15Q37 6 50 7V42Q38 40 28 48Q18 40 6 42ZM28 15V48"/><path d="M12 17l10 3M12 25l10 3M34 20l10-3M34 28l10-3"/>'],
 age12:['Older children','Ages 11–13','<path fill="#ffb345" d="M14 33Q3 38 4 52Q17 51 23 42Z"/><path fill="#bda2e6" d="M10 29L3 28Q6 14 25 16L40 31Q42 48 27 53L26 44"/><path fill="#e8ddff" d="M10 29Q24 3 52 4Q53 30 26 45Z"/><circle fill="#69cfda" cx="34" cy="21" r="7"/><path d="M15 30L26 41M39 6L50 17"/>']
}
const topics={all:'All videos',arabic:'Arabic',history:'Islamic history'}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const read=k=>{try{return new Set(JSON.parse(localStorage.getItem('lantern-'+k)||'[]'))}catch{return new Set()}}
const watched=read('watched'),saved=read('saved')
function persist(set){try{localStorage.setItem('lantern-'+(set===saved?'saved':'watched'),JSON.stringify([...set]))}catch{$('count').textContent='Storage unavailable. Changes last until reload.'}}
let group='family',subject='all',only=false,favourites=false,rows=[],current
$('ages').innerHTML=Object.entries(groups).map(([k,[title,age,art]])=>'<button data-g="'+k+'"><svg aria-hidden="true" viewBox="0 0 56 56" stroke="#204947" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg><span>'+title+'<small>'+age+'</small></span></button>').join('')
$('topics').innerHTML=Object.entries(topics).map(([k,t])=>'<button data-t="'+k+'">'+icon(k)+t+'</button>').join('')
function card(r){
 const done=watched.has(r.url)
 return '<article><button class="play" data-play="'+r.id+'" title="'+esc(r.title)+'"><span class="thumb">'+(r.video?'<img alt="" loading="lazy" src="https://i.ytimg.com/vi/'+r.video+'/mqdefault.jpg">':'')+'<span class="time">'+esc(r.video?r.duration:'Playlist')+'</span></span><span class="title" dir="auto">'+esc(r.title)+'</span></button><button class="heart" data-save="'+r.id+'" aria-label="Save '+esc(r.title)+'" aria-pressed="'+saved.has(r.url)+'">'+icon('heart')+'</button><p class="channel">'+esc(r.channel)+'</p><p class="note">'+esc(r.note)+'</p><div class="meta"><span class="'+(r.flag==='Music: No'?'no':'')+'">'+esc(r.flag)+'</span><button data-watch="'+r.id+'" aria-pressed="'+done+'">'+icon(done?'done':'todo')+'Watched</button></div></article>'
}
function render(){
 const q=$('query').value.trim().toLowerCase(),global=!!q||favourites
 document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',!global&&group===b.dataset.g))
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',subject===b.dataset.t))
 $('music').setAttribute('aria-pressed',only)
 $('saved').setAttribute('aria-pressed',favourites)
 const seen=new Set()
 const list=rows.filter(r=>{
 if(!global&&r.group!==group||favourites&&!saved.has(r.url)||subject!=='all'&&r.subject!==subject||only&&r.flag!=='Music: No'||q&&!(r.title+' '+r.channel+' '+r.note).toLowerCase().includes(q)||seen.has(r.url))return false
 seen.add(r.url);return true
 })
 const n=list.length,w=list.filter(r=>watched.has(r.url)).length
 $('count').textContent=n+(favourites?' saved':q?' result'+(n===1?'':'s'):' video'+(n===1?'':'s'))
 $('progress').innerHTML=n?'<progress aria-label="Watched" max="'+n+'" value="'+w+'"></progress>'+w+' of '+n+' watched':''
 $('grid').innerHTML=list.map(card).join('')||'<div class="empty"><h3>'+(favourites&&!saved.size?'No saved videos yet':'No matching videos')+'</h3><p>'+(favourites&&!saved.size?'Tap the heart on any video to save it here.':'Try another collection or clear your filters.')+'</p><button class="primary" id="clear">Browse videos</button></div>'
}
function browse(k){group=k;favourites=false;$('query').value='';subject='all';render()}
$('ages').onclick=e=>{const b=e.target.closest('button');if(b)browse(b.dataset.g)}
$('topics').onclick=e=>{const b=e.target.closest('button');if(b){subject=b.dataset.t;render()}}
$('query').oninput=()=>{favourites=false;subject='all';render()}
$('saved').onclick=()=>{favourites=!favourites;$('query').value='';subject='all';render()}
$('music').onclick=()=>{only=!only;render()}
$('top').onclick=()=>window.scrollTo(0,0)
const modal=$('modal')
$('close').onclick=()=>modal.close()
modal.onclose=()=>{if(current)$("grid").querySelector(`[data-play="${current.id}"]`)?.focus({preventScroll:true});$('body').replaceChildren();current=null}
$('parents').onclick=()=>{
 $('body').innerHTML=$('guide').innerHTML
 $('reset').onclick=()=>{if(confirm('Clear all watched ticks on this device? Saved videos will stay.')){watched.clear();render();persist(watched);modal.close()}}
 modal.showModal()
}
function play(r){
 current=r
 const src='https://www.youtube-nocookie.com/embed/'+(r.video?r.video+'?':'videoseries?list='+r.playlist+'&')+'autoplay=1&playsinline=1&rel=0'
 $('body').innerHTML='<h2 id="heading" dir="auto">'+esc(r.title)+'</h2><iframe title="YouTube player" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen src="'+src+'"></iframe><p>'+esc(r.channel+' · '+r.duration+' · '+r.flag)+'</p><p>'+esc(r.note)+'</p><div class="actions"><button class="primary" data-watch="'+r.id+'"></button><a target="_blank" rel="noopener" href="'+esc(r.url)+'">Open on YouTube ↗</a></div>'
 updateWatch();modal.showModal();modal.scrollTop=0
}
function updateWatch(){
 const b=modal.querySelector('[data-watch]'),d=watched.has(current.url)
 b.setAttribute('aria-pressed',d);b.innerHTML=icon(d?'done':'todo')+(d?'Watched':'Mark as watched')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.id==='clear'){only=false;browse(group);return}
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
fetch('videos.json').then(r=>r.json()).then(data=>{
 rows=data.map((r,id)=>{
 const [channel,duration,detail]=r.detail.split(' · '),[flag,...rest]=detail.split(' — '),params=new URL(r.url).searchParams
 return {...r,id,channel,duration,flag,note:rest.join(' — '),video:params.get('v'),playlist:params.get('list')}
 });render()
}).catch(()=>{$('count').textContent='Could not load videos. Please refresh the page.'})
document.addEventListener('keydown',event=>{
 if(modal.open||event.altKey||event.ctrlKey||event.metaKey||!event.key.startsWith('Arrow'))return
 const button=event.target.closest('button')
 if(!button)return
 const article=button.closest('article')
 const container=button.closest('nav,#topics')
 if(!article&&!container)return
 const columns=article?getComputedStyle($('grid')).gridTemplateColumns.split(' ').length:0
 const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[event.key]
 if(!offset)return
 const items=[...(article?$('grid'):container).children]
 const target=items[items.indexOf(article||button)+offset]
 if(!target)return
 event.preventDefault()
 ;(article?target.querySelector(button.matches('.play')?'.play':button.matches('.heart')?'.heart':'[data-watch]'):target).focus()
})
