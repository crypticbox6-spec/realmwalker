(()=>{const $=id=>document.getElementById(id);
function renderCue(name){
 const rate=32000,pcm=new Float32Array(rate*2),tau=2*Math.PI
 let end=0,seed=148615
 function rand(){seed=Math.imul(seed,1664525)+1013904223|0;return seed/2147483648}
 function layer(at,seconds,amp,attack,decay,sample){
  const offset=Math.round(at*rate),n=Math.round(seconds*rate)
  end=Math.max(end,offset+n)
  for(let i=0;i<n;i++){
   const u=i/n,t=i/rate
   pcm[offset+i]+=amp*Math.min(1,t/attack,(seconds-t)/.012)*Math.exp(-decay*u)*sample(t,u)
  }
 }
 function note(at,hz,len,amp,to=hz,attack=.003,decay=5){
  let phase=0
  layer(at,len,amp,attack,decay,(t,u)=>{
   phase+=tau*(to+(hz-to)*(1-u)**3)/rate
   return Math.sin(phase)
  })
 }
 function air(at,len,amp,low,high,rise=.004,decay=4){
  let a=0,b=0
  const l=1-Math.exp(-tau*low/rate),h=1-Math.exp(-tau*high/rate)
  layer(at,len,amp,rise,decay,()=>{
   const x=rand();a+=(x-a)*h;b+=(x-b)*l
   return (a-b)*2
  })
 }
 function bell(at,hz,amp,len=.65){
  note(at,hz,len,amp,hz,.007)
  note(at,hz*2.004,len*.62,amp*.38)
  note(at,hz*3.02,len*.29,amp*.16)
 }
 function chord(notes,spacing,amp){notes.forEach((f,i)=>bell(i*spacing,f,amp,.77))}
 function thud(at,f=175,amp=.57){
  note(at,f,.22,amp,65);note(at,2*f,.092,amp*.44,135)
  air(at,.135,.32,210,2800)
 }
 function metal(at,f,amp){
  air(at,.07,.31,1450,8600)
  ;[1,1.61,2.36,3.47,4.66].forEach((k,i)=>note(at,f*k,.54-i*.067,amp/(1+i*.5),f*k*.997))
 }
 function sweep(len,amp){
  air(0,len,amp,140,1750,len*.56,1.35)
  air(len*.26,len*.72,amp*.49,1080,6400,len*.38,1.6)
 }
 function water(at,size){
  air(at,.41,.26*size,330,4400,.028)
  for(let i=0;i<12;i++){
   const f=390+450*(1+rand())
   note(at+i*.026,f,.064,.095*size,f*1.68)
  }
 }
 function growl(f,len){
  air(0,len,.32,80,980,.08,2.5)
  for(let i=1;i<7;i++)layer(0,len,.32/i,.063,2.3,(t,u)=>Math.sin(tau*f*i*t*(1.23-.31*u)+.38*i*Math.sin(127*t)+.16*rand()))
 }
 switch(name){
  case 'spawn':chord([392,587],.105,.25);break
  case 'goblin':growl(188,.33);note(.1,620,.24,.16,334);break
  case 'wolf':growl(105,.65);break
  case 'highwayman':sweep(.35,.4);metal(.13,690,.17);break
  case 'inferno':growl(67,.58);air(.11,.88,.68,180,4200,.21,.55);thud(.45,97,.52);break
  case 'flamebolt':note(0,145,.47,.36,489,.05,1.7);air(.08,.52,.52,160,3200,.13);thud(.49,94,.53);break
  case 'rake':air(0,.113,.5,1150,5800,.011);thud(.055,173,.32);break
  case 'boss':growl(71,1.23);thud(.09,120);note(.14,185,1.18,.23,82,.12,2);break
  case 'strike':sweep(.3,.48);break
  case 'sword':sweep(.32,.68);note(.045,1360,.26,.12,420,.094,1.6);break
  case 'smite':sweep(.29,.45);note(0,523,.22,.19,1046,.025);note(.25,1046,.4,.22,1046,.014);note(.3,1568,.36,.14,1568,.016);break
  case 'staff':sweep(.37,.57);note(0,185,.32,.37,854,.05,2);note(.08,610,.31,.15,1470,.035);break
  case 'bow':note(0,345,.19,.39,132);note(0,710,.135,.18,420);air(.025,.27,.33,710,5500,.049);break
  case 'brace':thud(.015);metal(.014,570,.32);break
  case 'hit':thud(.002,247);air(.01,.13,.26,700,6400);break
  case 'counter':air(0,.15,.29,200,2800,.065,1.4);thud(.115,135);break
  case 'fall':air(0,.45,.25,95,1370,.09);thud(.195,141,.51);break
  case 'victory':chord([392,494,587,784],.11,.34);bell(.33,392,.21,1);break
  case 'defeat':chord([330,294,220,165],.15,.34);break
  case 'chop':thud(0,302,.41);note(0,573,.119,.32,445);air(.004,.121,.38,900,4500);note(.027,220,.145,.36,160);break
  case 'timber':air(0,.54,.29,240,2200,.085,1.6);for(let i=0;i<9;i++)air(i*.035,.032,.31,470,5000);thud(.34,156);break
  case 'mine':thud(0,235,.36);metal(.002,831,.29);air(.062,.22,.19,740,5200);break
  case 'crumble':for(let i=0;i<9;i++){const f=155+rand()*77;note(i*.046,f*2,.111,.29,f);air(i*.046,.13,.23,270,2500)}break
  case 'cast':sweep(.27,.39);water(.286,.9);break
  case 'bite':water(0,.45);bell(.03,880,.29,.36);bell(.13,1320,.25,.38);break
  case 'reel':water(0,1.3);for(let i=0;i<13;i++)air(.12+i*.034,.029,.16,1150,6100);bell(.84,659,.24);bell(.93,988,.22);break
  case 'heal':chord([523,659,784],.11,.26);note(0,310,.64,.24,810,.09,2.4);break
  case 'coin':metal(0,1440,.21);metal(.082,1810,.19);break
  case 'reward':chord([659,988,1318],.093,.25);break
  case 'equip':air(0,.18,.3,360,1900);metal(.05,640,.19);break
  case 'craft':metal(0,580,.24);metal(.205,860,.23);bell(.34,1175,.19);break
  case 'knock':thud(0,206,.36);note(0,428,.12,.26,328);break
  case 'door':thud(0,133,.34);note(.06,167,.51,.12,102);air(.08,.42,.16,210,960);break
  case 'inn':chord([330,494,554,659],.11,.23);break
  case 'fire':air(0,.66,.35,130,1850,.081,2.1);for(let i=0;i<8;i++)air(.06+i*.08,.045,.24,800,5800);break
  case 'menu':note(0,442,.082,.19,300);note(.022,735,.075,.11);break
 }
 const out=pcm.slice(0,end)
 for(let i=0;i<end;i++)out[i]=.66*Math.tanh(out[i]*1.45)
 return {out,rate}
}

const effects=(()=>{
 const Audio=window.AudioContext||window.webkitAudioContext
 const pref='vale.preview.muted'
 let ctx,muted=false,variation=0
 const buffers=new Map(),playing=new Set()
 try{muted=localStorage.getItem(pref)==='1'}catch{}
 const soundButton=$('mapSound')
 const themes={boss:{file:'../crown-of-cinders.mp3',seconds:128*60/144},inn:{file:'../stag-and-sparrow.mp3',seconds:40}}
 let music=null,wantsMusic=''
 const themeLevel=.32
 function fadeTheme(immediate=false){
  if(!music)return
  const {source,level}=music
  music=null
  const now=ctx.currentTime
  level.gain.cancelScheduledValues(now)
  level.gain.setValueAtTime(immediate?0:level.gain.value,now)
  if(!immediate)level.gain.linearRampToValueAtTime(0,now+.48)
  source.stop(now+(immediate?0:.5))
 }
 function cueTheme(){
  if(!ctx||!wantsMusic||music||muted||document.hidden||ctx.state==='closed')return
  const theme=themes[wantsMusic]
  if(!theme.buffer){
   if(theme.loading||typeof fetch!=='function')return
   theme.loading=fetch(theme.file).then(r=>{
    if(!r.ok)throw Error('Theme unavailable')
    return r.arrayBuffer()
   }).then(data=>ctx.decodeAudioData(data)).then(buffer=>{
    theme.buffer=buffer;cueTheme()
   }).catch(()=>{}).finally(()=>{theme.loading=null})
   return
  }
  const source=ctx.createBufferSource(),level=ctx.createGain()
  source.buffer=theme.buffer;source.loop=true
  source.loopEnd=Math.min(theme.buffer.duration,theme.seconds)
  level.gain.setValueAtTime(0,ctx.currentTime)
  level.gain.linearRampToValueAtTime(themeLevel,ctx.currentTime+.32)
  source.connect(level);level.connect(ctx.destination)
  source.onended=()=>{source.disconnect();level.disconnect()}
  music={source,level}
  source.start()
 }
 function bossMusic(on){setTheme(on?'boss':'')}
 function setTheme(key){
  if(wantsMusic!==key)fadeTheme()
  wantsMusic=key
  cueTheme()
 }
 function sync(){
  if(soundButton){
   const b=soundButton
   b.hidden=!Audio
   b.setAttribute?.('aria-label',muted?'Enable sound and music':'Mute sound and music')
   b.setAttribute?.('aria-pressed',String(!muted))
   b.classList.toggle('muted',muted)
  }
 }
 function unlock(){
  if(!Audio||muted||document.hidden)return
  try{
   if(!ctx||ctx.state==='closed'){ctx=new Audio();buffers.clear()}
   if(ctx.state!=='running')ctx.resume().catch(()=>{})
   cueTheme()
  }catch{}
 }
 function stop(){
  for(const source of playing)try{source.stop()}catch{}
  playing.clear()
 }
 function play(name,delay=0){
  if(!ctx||muted||document.hidden||ctx.state==='closed')return
  try{
   if(!buffers.has(name)){
    const {out,rate}=renderCue(name)
    if(!out.length)return
    const buffer=ctx.createBuffer(1,out.length,rate)
    buffer.getChannelData(0).set(out);buffers.set(name,buffer)
   }
   const source=ctx.createBufferSource()
   source.buffer=buffers.get(name)
   source.playbackRate.value=1+Math.sin(++variation*2.4)*.025
   source.connect(ctx.destination)
   source.onended=()=>{source.disconnect();playing.delete(source)}
   playing.add(source);source.start(ctx.currentTime+delay)
  }catch{}
 }
 function toggle(){
  muted=!muted
  try{localStorage.setItem(pref,muted?'1':'0')}catch{}
  sync()
  if(muted){fadeTheme(true);stop()}
  else{unlock();play('menu')}
 }
 if(Audio){
  for(const event of ['pointerdown','touchend','keydown','click'])document.addEventListener(event,unlock,true)
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden){stop();if(ctx?.suspend)ctx.suspend().catch(()=>{})}
   else if(ctx)unlock()
  })
  window.addEventListener('pagehide',()=>{stop();ctx?.suspend?.().catch(()=>{})})
  window.addEventListener('pageshow',()=>{if(ctx)unlock()})
  document.addEventListener('click',e=>{
   if(e.target.closest?.('footer nav button,.tabs button,.skillTile,.slot,.inspectDrop')&&!e.target.closest('button:disabled'))play('menu')
  },true)
  soundButton?.addEventListener('click',toggle)
 }
 sync()
 return {play,stop,toggle,muted:()=>muted,bossMusic,innMusic:()=>setTheme('inn')}
})()
window.score=effects})()