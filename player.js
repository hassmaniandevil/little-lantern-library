// Load YouTube's API only after a viewer opens a video. The iframe can still
// play manually if a privacy setting or network error blocks the API script.
let apiPromise
function youtubeApi(){
 if(window.YT?.Player)return Promise.resolve(window.YT)
 if(!apiPromise)apiPromise=new Promise((resolve,reject)=>{
  window.onYouTubeIframeAPIReady=()=>resolve(window.YT)
  const script=document.createElement('script')
  script.src='https://www.youtube.com/iframe_api'
  script.onerror=()=>{apiPromise=null;reject(new Error('Player controls unavailable'))}
  document.head.append(script)
 })
 return apiPromise
}

function createViewer(queue,start,showItem,offset,save){
 let index=start,player=null,frame=null,skipTimer,loadTimer,playing=false,ready=false,skipping=false
 const message=document.getElementById('playerMessage')
 const slot=document.getElementById('screen')
 const previous=document.getElementById('prev'),next=document.getElementById('next')
 const autoplay=document.getElementById('autoplay')
 function checkpoint(){
  if(!ready||!playing||skipping)return
  const seconds=Math.floor(player.getCurrentTime())
  if(seconds>0&&Number.isFinite(seconds))save(queue[index],seconds,queue[index].playlist?Math.max(0,player.getPlaylistIndex()):0)
 }
 const timer=setInterval(checkpoint,4000)
 window.addEventListener('pagehide',checkpoint)
 document.addEventListener('visibilitychange',checkpoint)
 function clear(){
  checkpoint()
  clearTimeout(loadTimer);clearTimeout(skipTimer)
  ready=false;playing=false;skipping=false
  const old=player
  player=null;frame=null
  old?.destroy?.()
  slot.replaceChildren()
 }
 function unavailable(code){
  if(skipping)return
  clearTimeout(loadTimer)
  const blocked=[2,100,101,150].includes(code)
  if(!blocked){
   message.textContent='The player couldn’t load this video. Try again or choose another video.'
   return
  }
  skipping=true
  playing=false
  const advance=autoplay.checked&&index+1<queue.length
  message.textContent=advance?'This video can’t play here. Skipping to the next one…':'This video can’t play here. Please choose another video.'
  slot.hidden=true
  if(advance)skipTimer=setTimeout(()=>{
   if(autoplay.checked)go(index+1)
   else message.textContent='This video can’t play here. Please choose another video.'
  },2200)
 }
 function state(event){
  if(event.target!==player||skipping)return
  if(event.data===2)checkpoint()
  if(event.data===3){
   clearTimeout(loadTimer)
   loadTimer=setTimeout(()=>{message.textContent='Still loading. You can retry or choose another video.'},15000)
  }else clearTimeout(loadTimer)
  if(event.data===1){
   playing=true;clearTimeout(loadTimer);message.textContent=''
  }
  if(event.data!==0||!playing)return
  playing=false
  // Let the embedded playlist finish its own videos before advancing.
  if(queue[index].playlist){
   const items=player.getPlaylist()
   if(items?.length&&player.getPlaylistIndex()<items.length-1)return
  }
  save(queue[index],null)
  if(index+1===queue.length){message.textContent='You’ve reached the end of this list.';return}
  if(autoplay.checked)go(index+1,true)
  else message.textContent='Choose Next when you’re ready.'
 }
 function mount(item){
  const src=new URL('https://www.youtube-nocookie.com/embed/'+(item.playlist?'videoseries':item.video))
  if(item.playlist)src.searchParams.set('list',item.playlist)
  for(const [key,value] of Object.entries({playsinline:1,rel:0,modestbranding:1,autoplay:1,enablejsapi:1,origin:location.origin}))src.searchParams.set(key,value)
  if(offset?.id===item.youtubeId){
   src.searchParams.set('start',offset.seconds)
   if(item.playlist&&offset.part)src.searchParams.set('index',offset.part)
  }
  offset=null
  const iframe=document.createElement('iframe')
  iframe.title='YouTube player'
  iframe.referrerPolicy='strict-origin-when-cross-origin'
  iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
  iframe.allowFullscreen=true
  iframe.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation')
  iframe.src=src.href
  frame=iframe;slot.replaceChildren(iframe)
  loadTimer=setTimeout(()=>{
   if(!ready)message.textContent='If the player hasn’t loaded, try again or choose another video.'
  },12000)
  youtubeApi().then(YT=>{
   if(frame!==iframe)return
   player=new YT.Player(iframe,{host:'https://www.youtube-nocookie.com',events:{
    onReady:e=>{
     if(e.target!==player)return
     ready=true;clearTimeout(loadTimer)
     state({target:player,data:player.getPlayerState()})
    },
    onStateChange:state,
    onAutoplayBlocked:e=>{
     if(e.target===player&&!skipping){clearTimeout(loadTimer);message.textContent='Tap Play in the video to continue.'}
    },
    onError:e=>{if(e.target===player)unavailable(e.data)}
   }})
  }).catch(()=>{
   if(frame===iframe){clearTimeout(loadTimer);message.textContent='Automatic playback is unavailable. Use the player controls and Next.'}
  })
 }
 function go(position,automatic=false){
  if(position<0||position>=queue.length)return
  const item=queue[position]
  // Reuse the playing frame for continuous playback on mobile Safari.
  const reuse=automatic&&ready&&queue[index].video&&item.video
  if(!reuse)clear()
  index=position
  message.textContent='';slot.hidden=false
  previous.disabled=index===0;next.disabled=index===queue.length-1
  document.getElementById('position').textContent=(index+1)+' of '+queue.length
  showItem(item)
  if(reuse)player.loadVideoById(item.video)
  else mount(item)
 }
 previous.onclick=()=>go(index-1)
 next.onclick=()=>go(index+1)
 document.getElementById('retry').onclick=()=>go(index)
 go(start)
 return ()=>{
  clearInterval(timer)
  window.removeEventListener('pagehide',checkpoint)
  document.removeEventListener('visibilitychange',checkpoint)
  clear()
 }
}
