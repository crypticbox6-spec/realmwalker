const $=id=>document.getElementById(id),key='realmwalker.road.4'
// Original one-shot effects, rendered once on demand and shared between plays.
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
 const pref='realmwalker.muted'
 let ctx,muted=false,variation=0
 const buffers=new Map(),playing=new Set()
 try{muted=localStorage.getItem(pref)==='1'}catch{}
 const soundButton=$('mapSound')
 const themes={boss:{file:'crown-of-cinders.mp3',seconds:128*60/144},inn:{file:'stag-and-sparrow.mp3',seconds:40}}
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
 return {play,stop,bossMusic,innMusic:()=>setTheme('inn')}
})()
const sound=effects.play

const s={cooking:0,cooked:0,woodHelm:0,wizardHat:0,leatherHelm:0,sword:0,staff:0,bow:0,weapon:'',bones:0,meat:0,camping:0,bigLogs:0,tally:{},rewarded:{},wildDistance:0,dry:0,range:0,magic:0,bossing:0,craft:0,mining:0,mana:100,ether:1,bandages:0,ores:0,gems:0,claims:{},hp:100,wood:0,combat:0,fishing:0,travel:0,gold:0,logs:0,pelts:0,fish:0,potions:3,head:0,body:0,helm:0,armor:0,guild:'',distance:0,rolls:0,kills:0,wins:{},foe:null}
// Retire pre-reset saves. Older tabs can only write to the retired keys.
for(const version of [1,2,3]){
 try{localStorage.removeItem('realmwalker.road.'+version)}catch{}
 try{sessionStorage.removeItem('realmwalker.fire.'+version)}catch{}
}
let existing
try{existing=JSON.parse(localStorage.getItem(key));Object.assign(s,existing)}catch{}
if(!existing)s.lesson='create'
// Merge legacy goblin fish into the same stack as fresh catches.
if(Number.isSafeInteger(s.rawFish)&&s.rawFish>0)s.fish+=s.rawFish
delete s.rawFish
for(const k of ['melee','magic','range']){
 s.combat+=s[k]||0;delete s[k]
 if(s.guild===k)s.guild='combat'
}
s.diamonds??=0;s.extraSlots??=0;s.held??={}
s.role??=''
s.kit??={}
s.pastCombat??=0
s.look??={gender:'Male',skin:'Honey',cut:'Swept',hair:'Chestnut',coat:'Teal'}
if(s.foe?.partyBattle){s.foe=null;if(s.hp<=0)s.hp=50}
if(s.foe)delete s.foe.hits
s.look.tint??='#49291b'
s.look.beard??='Clean-shaven'
let lastFix=0,session=0,watch=null,anchor=null,statusText='',page='',active=null,accuracyM=Infinity,arrival=''
const live=()=>watch!==null

const thresholds=[0,0]
for(let l=1;l<100;l++)thresholds.push(thresholds[l]+Math.round(100*2**(Math.max(0,l-4)/7)))
function lvl(x){
 let lo=1,hi=100
 while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(x>=thresholds[mid])lo=mid;else hi=mid-1}
 return lo
}
const totalXP=()=>s.pastCombat+skills.reduce((sum,[k])=>sum+s[k],0)
const level=()=>lvl(totalXP()+(s.levelCredit||0))
function xpBar(x){
 const n=lvl(x)
 return n===100?bar(1,1):bar(x-thresholds[n],thresholds[n+1]-thresholds[n])
}
function nextXP(x){
 const n=lvl(x)
 return n===100?'Max level':(thresholds[n+1]-x).toLocaleString()+' XP to Lv '+(n+1)
}

const maxHP=()=>100+(level()-1)*5
window.wardenGear=()=>draft&&previewGear?gearKit(draft):draft?{...draft,role:s.role,head:previewGear?s.head:0,body:previewGear?s.body:0}:gearKit()
const plates=['','armor','pineMail','sunPlate','tidePlate','duskPlate','emberPlate']
const defenses=[0,4,6,9,13,18,24]
const armor=()=>Math.round(((s.head===1?2:0)+defenses[s.body||0]+wornPieces().reduce((n,x)=>n+(x.slot==='weapon'?0:x.stat),0))*(s.role==='Warrior'&&synergy()>=2?1.1:1))
const gold=n=>n.toLocaleString()+' g'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const kitCells={2:5,15:6,33:8,34:7,36:9,37:10,38:11}
const gearArt=(cell,cls='',color='')=>'<span aria-hidden="true" class="art kitArt '+cls+(color?' dyed':'')+'" style="background-position:'+cell%4*100/3+'% '+Math.floor(cell/4)*50+'%;'+(color?'--dye:'+color:'')+'"></span>'
const art=(i,cls='')=>
 i>=80?relicArt(i,cls):
 i===78?'<span class="art portalArt '+cls+'" aria-hidden="true"></span>':
 i>=70?'<span aria-hidden="true" class="art plateArt plate'+i+' '+cls+'" style="background-position:'+Math.min(2,i-70)*50+'% 50%"></span>':
 i>=41?'<span aria-hidden="true" class="art tierArt '+cls+'" style="background-position:'+(i-41)%5*25+'% '+Math.floor((i-41)/5)*25+'%"></span>':
 [12,39,40].includes(i)?'<span aria-hidden="true" class="art cookArt '+cls+'" style="background-position:'+(i===12?0:i===39?50:100)+'% 50%"></span>':kitCells[i]!==undefined?gearArt(kitCells[i],cls):i===35?'<span aria-hidden="true" class="art rangerHelm '+cls+'"></span>':i>=30?'<span class="art trophy '+cls+'" style="background-position:'+(i-30)*50+'% 50%"></span>':i===29?'<span class="art fireArt '+cls+'"></span>':i>=20?'<span class="art skillArt '+cls+'" style="background-position:'+(i-20)%3*50+'% '+Math.floor((i-20)/3)*50+'%"></span>':i>=16?'<span class="art loot '+cls+'" style="background-position:'+i%2*100+'% '+Math.floor((i-16)/2)*100+'%"></span>':`<span aria-hidden="true" class="art ${cls}" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></span>`
const btn=(label,fn,cls='primary',off=false)=>`<button class="${cls}" onclick="${fn}" ${off?'disabled':''}>${label}</button>`
const row=(icon,name,detail,action='')=>`<div class="row">${art(icon)}<div><strong>${name}</strong><em>${detail}</em></div>${action}</div>`
const bar=(n,max)=>`<div class="meter"><b style="width:${Math.min(100,100*n/max)}%"></b></div>`
// Compare calendar dates, independent of the length of a local day.
function localDay(){
 const d=new Date(Date.now())
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
}
function syncDay(){
 const today=localDay(),old=s.daily
 if(old?.date===today)return false
 const day=old?.date===today-1&&old.won?old.day+1:1
 s.daily={date:today,day,meters:0,won:false}
 s.boxes??=0
 return true
}
const stepsToday=()=>Math.floor(s.daily.meters/.75)
const boxesText=n=>n+(n===1?' box':' boxes')
function addSteps(m){
 syncDay()
 const d=s.daily
 d.meters+=m
 if(!d.won&&stepsToday()>=100*d.day){
  d.won=true
  s.boxes+=d.day
 }
}
function drawSteps(){
 const d=s.daily,n=stepsToday(),goal=d.day*100
 $('stepText').textContent=n+'/'+goal+' steps'
 $('stepFill').style.width=Math.min(100,n/goal*100)+'%'
 $('boxCount').textContent=s.boxes?boxesText(s.boxes):'Day '+d.day
 $('steps').classList.toggle('ready',s.boxes>0)
 if($('dailyStatus')&&$('sheet').open){
  $('dailyStatus').textContent=dailyStatus()
  $('dailyBar').style.width=$('stepFill').style.width
  $('dailyOpen').disabled=!s.boxes
  $('dailyOpen').textContent=s.boxes?'Open '+boxesText(s.boxes):'No boxes saved'
 }
}
function dailyStatus(){
 const {day,won}=s.daily
 return 'Day '+day+' · '+stepsToday()+'/'+day*100+' steps. '+(won?'Earned '+boxesText(day)+'! Tomorrow’s goal is '+(day+1)*100+' steps.':'Reach your goal for '+boxesText(day)+'.')
}
function dailyPanel(){
 enterMenu('dailyPanel',dailyPanel)
 draw()
 show('Daily steps','<strong id="dailyStatus"></strong><div class="meter dailyProgress"><b id="dailyBar"></b></div><button class="primary" id="dailyOpen" onclick="openBoxes()"></button><p>Each day you finish adds 100 steps and one tavern box to tomorrow’s challenge. Miss a day and the goal returns to 100. Unopened boxes stay yours.</p><em>Resets at local midnight. Steps are estimated from GPS while the game is visible, using 0.75 m per step.</em>','','Tavern rewards')
 drawSteps()
}
function openBoxes(){
 if(!s.boxes)return
 const totals={},count=s.boxes
 sound('reward');s.boxes=0
 for(let i=0;i<count;i++)for(const [k,n] of tavernDrops())totals[k]=(totals[k]||0)+n
 for(const [k,n] of Object.entries(totals))giveItem(k,n)
 draw()
 enterMenu('rewards',dailyPanel)
 show('Tavern rewards','<div id="dailyLoot">'+dropMarkup(Object.entries(totals))+'</div>',btn('Done','hide()'),boxesText(count)+' opened')
}
function refreshDay(){if(syncDay()){anchor=null;draw()}}
setInterval(refreshDay,10000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDay()})

function draw(){
 deliverHeld()
 if(s.lesson)mapHint()
 syncDay();drawSteps()
 try{localStorage.setItem(key,JSON.stringify(s))}catch{$('saveWarning').hidden=false}
 document.documentElement.classList.toggle('waiting',!live()||!lastFix)
 $('hp').style.width=100*s.hp/maxHP()+'%'
 $('level').textContent='Lv '+level()+' · '+s.hp+' HP'
 $('coins').textContent=gold(s.gold)+' · '+s.mana+' MP';$('mp').style.width=s.mana+'%'
 if(s.foe?.boss&&s.foe.slot!==cycle())s.foe=null
 $('mentor').hidden=!classQuest()
 const tracked=pinnedRecipe()
 $('craftBadge').hidden=tracked<0||!canMake(recipes[tracked])
 $('questBadge').hidden=!classQuest()&&!quests.some(ready)
 const f=s.foe
 window.realm?.foe?.(f?.boss?null:f?.icon,f?.serial,f?.boss?f.id:null)
 $('encounter').hidden=!f
 $('encounter').innerHTML=f?'<span>'+f.name+' · Lv '+f.level+'</span>':''
}
const lessons={
 bag:[0,'Backpack','See what you collected from the goblin, oak, pond and outcrop.'],
 shop:[3,'Shop','Visit the General Store to see what gold can buy.'],
 quests:[4,'Quests','Turn in your first three quests for gold and Combat XP.'],
 weapon:[0,'Backpack','Find your new class weapon. Tap it, then choose Equip.'],
 character:[2,'Character','Open Character, then Equipment to see what you are wearing.'],
 headgear:[0,'Backpack','Equip your class headgear.'],
 supplies:[3,'Shop','Spend your quest gold on a helm and five Cooked River Trout.']
}
const trainingQuests=[
 ['First timber','Chop down an oak',23,100,25],
 ['First catch','Reel in a trout',24,100,25],
 ['First victory','Defeat the goblin',4,165,50]
]
function lessonStart(){
 const name=$('playerName').value.trim().replace(/\s+/g,' ')
 if(!name||name.length>20){$('nameHelp').textContent='Enter a name with 1–20 characters.';$('playerName').focus();return}
 s.playerName=name;s.look={...draft};draft=null
 s.lesson='fight';draw();hide()
}
const mapLessons={
 fight:['Goblin','Tap the goblin to start your first battle.'],
 fish:['Fishing spot','Tap the fish to cast your line.'],
 tree:['Ancient oak','Tap the oak to chop your first tree.'],
 rock:['Iron outcrop','Tap the iron outcrop to mine ore.']
}
window.trainingStage=()=>s.lesson||''
function mapHint(){
 const lesson=mapLessons[s.lesson]
 if(!lesson)return
 const ready=live()&&lastFix>0
 $('coachTitle').textContent=ready?lesson[0]:'Finding your location'
 $('coachText').textContent=ready?lesson[1]+' No walking needed.':'Allow precise location to start training on your map.'
 $('retryTraining').hidden=ready
 if(!ready)$('lessonPin').hidden=true
}
function retryTraining(){
 if(!mapLessons[s.lesson])return
 stopGPS();startGPS(true);mapHint()
}
function trainAt(kind){
 if(kind!==s.lesson||!mapLessons[kind]||!live()||!lastFix||$('sheet').open)return
 if(kind==='fight')return battle('Defeat the goblin.')
 visitSite({id:'lesson-'+kind,kind,training:true})
}
function resumeLesson(){
 const stage=s.lesson,tip=lessons[stage]
 if(!stage)return
 const outdoor=!!mapLessons[stage]
 document.documentElement.classList.add('learning')
 document.documentElement.classList.toggle('fieldLesson',outdoor)
 $('lessonPin').hidden=true
 $('retryTraining').hidden=true
 if(stage==='create')return customize()
 if(outdoor){
  if(stage==='fight'&&!s.foe)spawn({icon:4,name:'Goblin',level:1,training:true})
  $('coach').hidden=false
  if(!live())startGPS(true)
  mapHint()
  window.realm.repaint()
  return
 }
 window.realm.repaint()
 if(stage==='class')return journal()
 if(stage==='complete')return graduation()
 if(!tip)return
 $('coach').hidden=false
 $('coachTitle').textContent=tip[1]
 const gearName=items[lessonHat()][1]
 $('coachText').textContent=stage==='headgear'?'Tap the '+gearName+', then Equip.':stage==='supplies'?(s.lessonHatPaid?'Buy five Cooked River Trout for 50 gold.':'Buy the '+gearName+' for 45 gold.'):tip[2]
 document.querySelectorAll('footer nav button').forEach((b,i)=>{
  b.disabled=i!==tip[0];b.classList.toggle('guided',i===tip[0])
 })
}
function lessonNext(stage){
 s.lesson=stage;draw();hide()
}
function lessonJournal(){
 const n=s.trainingClaims||0
 const rows=trainingQuests.map(([name,objective,icon,xp,g],i)=>row(icon,name,objective+'<br>+'+xp+' Combat XP · '+gold(g),i<n?'<span class="done">✓ Done</span>':btn('Claim','turnIn('+i+')','buy guideAction',i!==n))).join('')
 const next=n===3?row(20,'Choose your class','Talk to Rowan to receive your weapon.',btn('Talk','meetRowan()','buy guideAction')):''
 show('Quest journal',notice(n===3?'Combat 5 reached! Rowan is ready to train you.':'Claim each reward to reach Combat 5.')+next+rows,'','First steps · '+n+' / 3')
}
function turnIn(i){
 if(s.lesson!=='quests'||i!==(s.trainingClaims||0)||!trainingQuests[i])return
 const [,,,xp,g]=trainingQuests[i]
 sound(i===2?'victory':'reward');s.trainingClaims=i+1;s.combat+=xp;s.gold+=g
 if(i===2)s.lesson='class'
 draw();lessonJournal()
}
function lessonHat(){
 return ({Priest:'diadem',Archer:'leatherHelm',Warrior:'helm',Mage:'wizardHat'})[s.role]||'helm'
}
// Carry forward the original 45 gold purchase if this save is midway through training.
if(['headgear','supplies'].includes(s.lesson)&&!s.lessonHatPaid&&s.helm){
 const hat=lessonHat()
 if(hat!=='helm'){
  s.helm--;s[hat]++
  if(s.head===1)s.head=hat
 }
 s.lessonHatPaid=true
}
function lessonOutfitter(){
 const preview=s.lesson==='shop',hat=lessonHat(),[icon,name]=items[hat],paid=!!s.lessonHatPaid
 const intro=preview?'The General Store sells equipment and food. Claim your quest rewards next to earn 100 gold.':!paid?'Buy the '+name+' and equip it from your backpack.':'Buy five Cooked River Trout for 50 gold. Each restores 20 HP.'
 const helm=preview?'':row(icon,name,craftStats(hat),paid?'<span class="done">Purchased</span>':btn('45 g',"buy('"+hat+"')",'buy guideAction',s.gold<45))
 const food=row(39,'Cooked River Trout × 5','20 HP each',btn('50 g',"buy('cooked')",'buy guideAction',preview||!paid))
 show('Shop',notice(intro)+helm+food,preview?btn('Find your quests',"lessonNext('quests')"):'','General Store · '+gold(s.gold))
}
function graduation(){
 show('Ready for the road',art(39,'large')+'<p>Five Cooked River Trout are in your backpack. Use one when you need health.</p><p>'+esc(s.playerName)+', check Quests for your next adventure. Gather supplies, fight monsters and earn XP to grow stronger.</p><em>Stay on public paths and stop before playing.</em>',btn('Explore the map','finishLessons()'),'Training complete · '+s.role)
}
function finishLessons(){
 if(s.lesson!=='complete')return
 s.lesson='';delete s.lessonHatPaid;draw()
 document.documentElement.classList.remove('learning')
 $('coach').hidden=true
 document.querySelectorAll('footer nav button').forEach(b=>{b.disabled=false;b.classList.remove('guided')})
 hide();startGPS();window.realm.repaint()
}

// Keep render callbacks, never transactions, in the menu trail.
const menuTrail=[]
function clearTrail(){
 menuTrail.length=0
 $('panelBack').hidden=true
}
function enterMenu(key,render){
 if(!$('sheet').open)clearTrail()
 const current=menuTrail[menuTrail.length-1]
 if(current){
  current.scroll=$(visit?.menu?'tradeList':'content').scrollTop
  if(!visit?.menu&&visit?.view.dataset.seated)current.seated=true
 }
 const index=menuTrail.findIndex(entry=>entry.key===key)
 if(index>=0)menuTrail.length=index
 menuTrail.push({key,render,scroll:0})
 $('panelBack').hidden=menuTrail.length<2
}
function menuBack(){
 if(menuTrail.length<2)return
 menuTrail.pop()
 const parent=menuTrail[menuTrail.length-1],scroll=parent.scroll
 parent.render()
 $(visit?.menu?'tradeList':'content').scrollTop=scroll
 if(parent.seated&&visit&&inInn(visit)){
  visit.phase='seated'
  visit.view.dataset.seated=String(performance.now()-5000)
  updateInn()
 }
}
function hide(){if(visit?.menu)return closeInnTrade();closeInnTrade();effects.bossMusic(false);clearTrail();visit=null;$('sheet').classList.remove('innScene','siege');if($('sheet').classList.contains?.('duel'))effects.stop();harvest=null;dismissRecovery();draft=null;$('sheet').close();page='';if(photoURL){URL.revokeObjectURL(photoURL);photoURL=''}if(s.lesson)resumeLesson()}
function show(title,body,actions='',tag='Realmwalker'){
 if(visit?.menu&&inInn(visit)){
  dismissRecovery()
  if(title!=='Customize')draft=null
  const dlg=$('innTrade'),list=$('tradeList')
  $('tradeGold').textContent=tag
  list.innerHTML='<h2>'+title+'</h2>'+body+actions
  if(body.includes('id="modelPreview"'))bindTurntable($('modelPreview'))
  if(!dlg.open)dlg.showModal()
  list.scrollTop=0
  return
 }
 closeInnTrade()
 effects.bossMusic(false)
 harvest=null;dismissRecovery()
 if(title!=='Customize')draft=null
 const sheet=$('sheet')
 sheet.classList.remove('duel','recap','innScene','siege');visit=null
 $('sheetTag').textContent=tag
 $('content').innerHTML='<h2>'+title+'</h2>'+body+actions
 if(body.includes('id="modelPreview"'))bindTurntable($('modelPreview'))
 if(!sheet.open)sheet.showModal()
 $(visit?.menu?'tradeList':'content').scrollTop=0
}
const notice=msg=>msg?'<p class="notice">'+msg+'</p>':''
const items={
 crozier:[81,'Dawn crozier',12],diadem:[82,'Sun diadem',20],scaleShard:[84,'Dragon scale',80],moonFang:[85,'Moon fang',80],hellHeart:[86,'Demon heart',80],
 portalScroll:[78,'Boss Portal Scroll',0],
 cooked:[39,'Cooked River Trout',0],
 woodHelm:[33,'Wooden helm',20],wizardHat:[34,'Wizard hat',20],leatherHelm:[35,'Leather helm',20],
 sword:[36,'Sword',12],staff:[37,'Staff',12],bow:[38,'Bow',12],
 bandages:[16,'Bandages',0],ether:[17,'Mana potion',0],ores:[18,'Iron ore',15],gems:[19,'Gems',40],
 potions:[14,'Healing draught',0],fish:[12,'Raw River Trout',8],logs:[13,'Oak logs',6],bones:[30,'Bones',3],meat:[32,'Wolf meat',7],pelts:[31,'Wolf pelts',12],
 bigLogs:[13,'Big Logs',0],helm:[15,'Warden helm',0],armor:[2,'Warden plate',0]
}
const skills=[
 ['combat',20,'Combat','Win fights to gain Combat XP. A mentor will find you at Combat level 5.'],
 ['wood',23,'Woodcutting','Chop trees that appear while walking or visit an enchanted forest.'],
 ['fishing',24,'Fishing','Cast once per trout. When the bobber dips and glows green, tap to reel in. After the last catch, a new spot appears elsewhere on the same water after five minutes.'],
 ['travel',25,'Exploration','Explore on foot with GPS enabled.'],
 ['bossing',26,'Bossing','Defeat tavern bosses to gain XP and bonus boss damage.'],
 ['craft',27,'Crafting','Turn supplies into equipment or remedies.'],
 ['mining',28,'Mining','Tap a veined rock on the map and break it for ore.'],
 ['camping',29,'Camping','Light a fire with 10 Big Logs.'],
 ['cooking',40,'Cooking','Cook Raw River Trout at your campfire to make food that restores 20 HP.']
]
// The first four levels keep their old costs for the class tutorial.
if(!s.curve){
 const convert=x=>{
  const n=Math.min(100,1+Math.floor(x/100))
  return n===100?thresholds[100]+x-9900:thresholds[n]+Math.floor((thresholds[n+1]-thresholds[n])*(x%100)/100)
 }
 const total=convert(totalXP())
 for(const [k] of skills)s[k]=convert(s[k])
 // Keep the old overall character level even when XP was split between skills.
 s.levelCredit=total-totalXP()
 s.curve=1
}
const gates=[1,10,20,35,55,80]
const catches=['fish','bass','salmon','rockfish','tuna','moonfin']
const meals=['cooked','grilledBass','grilledSalmon','grilledRockfish','grilledTuna','grilledMoonfin']
const metals=['ores','silverOre','goldOre','tideOre','amethyst','emberOre']
const woods=['logs','pine','willow','maple','frostCedar','starwood']
const species=['River Trout','Bass','Salmon','Rockfish','Tuna','Moonfin']
const treeNames=['Ancient oak','Pine','Golden willow','Red maple','Frost cedar','Starwood']
const oreNames=['Iron','Silver','Gold','Tide crystal','Amethyst','Emberstone']
const plateNames=['Warden plate','Pineguard mail','Sun plate','Tide plate','Dusk plate','Ember plate']
const fishHP=[20,27,35,45,60,85],fishXP=[15,30,55,95,165,290]
const woodXP=[18,35,60,110,190,335],oreXP=[22,40,70,125,215,380]
for(let i=1;i<gates.length;i++){
 const price=[0,15,25,45,80,140][i]
 items[catches[i]]=[40+i,'Raw '+species[i],price]
 items[meals[i]]=[45+i,'Cooked '+species[i],price+6]
 items[metals[i]]=[50+i,oreNames[i]+' ore',price*2]
 items[woods[i]]=[60+i,treeNames[i]+' logs',price]
 items[plates[i+1]]=[69+i,plateNames[i],price*16]
}
for(const key of Object.keys(items))s[key]??=0
// Newly unlocked materials are common while lower tiers remain available.
const walkRules={resourceStep:12,resourceChance:.5,treeShare:.5,resourcePity:3,foeStep:18,foeChance:.4,foePity:5}
const newestChance=.45
const maxTier=n=>gates.filter(g=>g<=n).length-1
function tierChance(level,i){
 const top=maxTier(level)
 if(i>top)return 0
 if(!top)return 1
 return i===top?newestChance:(1-newestChance)/top
}
const tierOf=(skill,roll=Math.random())=>{
 const top=maxTier(lvl(s[skill]))
 return !top||roll<newestChance?top:Math.min(top-1,Math.floor((roll-newestChance)*top/(1-newestChance)))
}
function nodeTier(o){
 if(o.training)return 0
 const skill=o.kind==='rock'?'mining':'wood'
 if(o.tier===undefined||!(gates[o.tier]<=lvl(s[skill])))o.tier=tierOf(skill)
 return o.tier
}
window.nodeTier=nodeTier
function newResource(skill,earned){
 const n=lvl(s[skill]),i=gates.indexOf(n)
 if(i<=0||lvl(s[skill]-earned)===n)return ''
 return ' · Unlocked '+({fishing:species,wood:treeNames,mining:oreNames})[skill][i]
}
const quests=[
 ['trail','First steps','Walk # m',5,100,20],
 ['timber','Timber for the inn','Chop # trees',3,3,25],
 ['ore','Under the ridge','Mine # rocks',8,3,30],
 ['made','The apprentice','Craft # items',7,2,35],
 ['angler','River supper','Catch # fish',4,3,25],
 ['knocks','A warm welcome','Collect tavern loot # times',5,2,20],
 ['duel','Stand your ground','Land # attacks',0,5,20],
 ['archer','Keep watch','Win # encounters',0,5,20],
 ['spell','Hold the line','Brace # times',0,4,25],
 ['boss','Break the siege','Defeat # tavern bosses',6,1,150]
]
function progress(k,n=1){s.tally[k]=(s.tally[k]||0)+n}
// Older saves used true for the first claim. Keep lifetime totals, including overflow.
const tiersClaimed=id=>Number(s.rewarded[id]||0)
function questState([id,,,icon,base,coins]){
 const claimed=tiersClaimed(id),scale=2**claimed
 const lifetime=Math.max(s.tally[id]||0,id==='archer'?s.kills:0)
 const total=base*scale,prior=base*(scale-1)
 const count=Math.max(0,Math.min(total,Math.floor(lifetime-prior)))
 return {tier:claimed+1,count,total,reward:coins*scale,ready:count===total}
}
const ready=q=>questState(q).ready
function journal(msg=''){
 enterMenu('journal',journal)
 if(['quests','class'].includes(s.lesson))return lessonJournal()
 const mentor=s.role||classQuest()?row(20,'Choose your class',s.role?'Training complete · '+s.role:'Speak to Rowan, the waving trailkeeper.',s.role?'<span class="done">✓ Done</span>':btn('Talk','meetRowan()','buy')):''
 const completed=quests.reduce((n,[id])=>n+tiersClaimed(id),0)
 const sorted=quests.slice().sort((a,b)=>Number(ready(b))-Number(ready(a)))
 show('Quest journal',notice(msg)+mentor+sorted.map(q=>{
  const [id,title,goal,i]=q,{tier,count,total,reward,ready}=questState(q)
  const objective=id==='boss'&&total===1?'Defeat 1 tavern boss':goal.replace('#',total.toLocaleString())
  const label='<span class="questTier">Tier '+tier+'</span>'+title
  const detail=objective+'<br>'+count.toLocaleString()+' / '+total.toLocaleString()+bar(count,total)
  return row(20+i,label,detail,ready?btn('Claim '+gold(reward),"claimQuest('"+id+"',"+tier+")",'buy'):'<span class="reward">'+gold(reward)+'</span>')
 }).join(''),' ',completed+' tier'+(completed===1?'':'s')+' claimed')
}
function claimQuest(id,expectedTier){
 const q=quests.find(q=>q[0]===id)
 if(!q||s.lesson)return
 const {tier,reward,ready}=questState(q)
 if(!ready||expectedTier!=null&&expectedTier!==tier)return
 sound('reward');s.rewarded[id]=tier;s.gold+=reward
 draw();journal(q[1]+' · Tier '+tier+' complete · +'+gold(reward))
}
const recipes=[
 ['bandages',{pelts:1},15],['potions',{fish:1,logs:1},20],['ether',{gems:1},25],
 ['helm',{ores:3,logs:1},40],['armor',{ores:6,pelts:2},65],
 ...gates.slice(1).map((g,i)=>[plates[i+2],{[metals[i+1]]:6,[woods[i+1]]:3,pelts:2},100*(i+1),g]),
 ['woodHelm',{logs:6,ores:1},45,3],['wizardHat',{pelts:2,gems:1},45,3],['leatherHelm',{pelts:3,logs:1},45,3]
]
recipes.push(['diadem',{gems:1,ores:2},45,3],['crozier',{logs:3,gems:1},45,1])
const orders={
 Warrior:'Ironguard|Steelguard|Sunsteel|Frostguard|Bloodsteel|Obsidian|Titan|Dreadknight|Infernal|Dragonlord|Divine Champion|Dragonscale|Bloodfang|Hellforged',
 Archer:'Leather|Studded Leather|Greenwood|Wolfhide|Shadowhide|Dragonhide|Nightstalker|Wyvern|Phoenix|Windrunner|Eclipse Hunter|Elder Dragonhide|Direwolf|Soulstalker',
 Mage:'Apprentice|Enchanter|Pyromancer|Frostweaver|Stormcaller|Archmage|Voidweaver|Celestial|Eternal Flame|Astral|Sovereign|Dragonfire|Moonweaver|Demonic',
 Priest:'Acolyte|Dawnkeeper|Sunseeker|Mistcaller|Sanctuary|Seraph|Lightbinder|Oracle|Everlight|Star Shepherd|Ascendant|Dawnscale|Moonlit Grace|Ashen Saint'
}
const regalia={},patterns=[],slots=['head','chest','gloves','belt','trousers','boots','weapon']
const catalysts=['scaleShard','moonFang','hellHeart']
const setColors=['#acada3','#769bac','#edb53c','#68d6ef','#cb394a','#8354ac','#d28246','#554994','#ff622e','#4eedb5','#ffe79d','#cc6040','#92b7ec','#d342a1']
const boons={
 Warrior:['+10% defense','Reflect 10% of damage','Flaming Taunt deals 130% damage'],
 Archer:['+10% damage','Third shot ignites for +30% power','Five-arrow Volley · 240% damage'],
 Mage:['+15% damage','Spells cost 20% less','Every third attack adds a meteor hit'],
 Priest:['+10% healing','Heal costs 20% less','Heal also restores 10 MP to the target']
}
for(const [col,role] of Object.keys(orders).entries()){
 orders[role].split('|').forEach((name,t)=>{
  const level=[5,10,20,30,40,50,60,70,80,90,100,40,60,80][t],rank=t<11?t:[6,8,10][t-11]
  const rarity=['Common','Uncommon','Rare','Rare','Epic','Epic','Legendary','Legendary','Mythic','Mythic','Divine','Legendary','Mythic','Divine'][t]
  const set={role,name,col,t,level,rank,rarity,color:setColors[t]}
  const mat=gates.findLastIndex(n=>n<=level)
  slots.forEach((slot,i)=>{
   const icon=100+patterns.length,k='kit'+icon
   const label=[['Helm','Hood','Crown','Diadem'][col],['Plate','Jerkin','Robe','Vestment'][col],'Gloves','Belt','Leggings','Boots',['Blade','Bow','Staff','Crozier'][col]][i]
   const stat=i===6?6+rank*2:i===1?4+rank*2:1+Math.floor(rank/2)
   const piece={...set,slot,stat,i,k}
   s[k]??=0;regalia[k]=piece;patterns.push(piece)
   items[k]=[icon,name+' '+label,20+rank*15]
   const needs={[metals[mat]]:(i===1||i===6?4:2)+Math.floor(rank/3),[woods[mat]]:2+Math.floor(rank/3)}
   if(t>=11)needs[catalysts[t-11]]=1
   else if(rank>=2)needs.gems=Math.ceil(rank/3)
   recipes.push([k,needs,50*(rank+1),t===0?1:level])
  })
 })
}
function relicArt(i,cls){
 const p=patterns[i-100],size=i<84?2:4,cell=p?p.i%4*4+p.col:i<84?i-80:12+i-84
 const img=p&&p.i<4?'regalia':i<84?'priest':'relics'
 const step=100/(size-1)
 return '<span aria-hidden="true" class="art relic '+cls+'" style="background:url('+img+'.webp) '+cell%size*step+'% '+Math.floor(cell/size)*step+'% / '+size*100+'% '+size*100+'% no-repeat;'+(p?'filter:hue-rotate('+[0,190,20,165,335,242,40,270,350,120,55,12,160,292][p.t]+'deg);box-shadow:inset 0 0 0 1px '+p.color:'')+'"></span>'
}
function eligible(k){
 const p=regalia[k]
 return p?p.role===s.role&&lvl(s.combat)>=p.level:k==='crozier'?s.role==='Priest':!hatClass[k]||hatClass[k]===s.role
}
function checkKit(){
 for(const [slot,k] of Object.entries(s.kit))if(!s[k]||regalia[k]?.slot!==slot||!eligible(k))delete s.kit[slot]
 if((regalia[s.weapon]||s.weapon==='crozier')&&(!s[s.weapon]||!eligible(s.weapon)))s.weapon=''
 if(s.craftPin&&!eligible(s.craftPin))s.craftPin=''
}
function wornPieces(){return [...Object.values(s.kit),s.weapon].map(k=>regalia[k]).filter(Boolean)}
function matching(p){return wornPieces().filter(x=>x.name===p.name).length}
function synergy(){
 const counts={}
 for(const x of wornPieces())counts[x.name]=(counts[x.name]||0)+1
 return Math.max(0,...Object.values(counts))
}
function basicMotion(role,weapon){return role==='Priest'&&weapon==='staff'?'smite':weapon||'punch'}
function weaponMotion(){return regalia[s.weapon]||s.weapon==='crozier'?({Warrior:'sword',Mage:'staff',Archer:'bow',Priest:'staff'})[s.role]:s.weapon}
function gearKit(look=s.look){
 const gear={...look,role:s.role,head:s.head,body:s.body,weapon:weaponMotion(),holy:s.role==='Priest'&&weaponMotion()==='staff',trim:{},colors:{...look.colors}}
 for(const p of wornPieces()){
  gear.trim[p.slot]=p.color
  if(p.slot==='head'){gear.head=[1,'leatherHelm','wizardHat','diadem'][p.col];gear.colors[gear.head===1?'helm':gear.head]=p.color}
  if(p.slot==='chest'){gear.body=1;gear.colors.armor=p.color}
  gear.colors[p.slot]=p.color
 }
 return gear
}
function pieceInfo(p){
 const n=matching(p)
 return '<p>'+p.rarity+' · '+p.role+' · Combat '+p.level+'<br>'+craftStats(p.k)+'</p><strong>'+p.name+' · '+n+'/7</strong>'+boons[p.role].map((text,i)=>'<p style="margin:4px;color:'+(n>=2*i+2?'#9af2b5':'#dac59f')+'">'+(i*2+2)+' pieces · '+text+'</p>').join('')
}
function kitItem(k){
 const p=regalia[k]
 const button=eligible(k)?btn(worn(k)?'Remove':'Equip',"wearPiece('"+k+"')"):''
 show(items[k][1],art(items[k][0],'large')+pieceInfo(p),button+sellGear(k)+btn('Back',"panel('bag')",''))
}
function wearPiece(k){
 if(!regalia[k]||!eligible(k)||!s[k])return
 const slot=regalia[k].slot
 if(slot==='weapon')s.weapon=worn(k)?'':k
 else if(worn(k))delete s.kit[slot]
 else{
  if(slot==='head')s.head=0
  if(slot==='chest')s.body=0
  s.kit[slot]=k
 }
 sound('equip');draw();panel('bag',items[k][1]+(worn(k)?' equipped.':' removed.'))
}
const isArmor=k=>plates.includes(k)||k==='helm'
const pinnedRecipe=()=>recipes.findIndex(([k])=>k===s.craftPin&&eligible(k))
const recipeLevel=i=>recipes[i][3]||1
function craftLimit([k,needs,,gate=1]){
 if(!eligible(k)||lvl(s.craft)<gate)return 0
 return Math.min(...Object.entries(needs).map(([key,n])=>Math.floor(s[key]/n)))
}
function canMake(recipe){return craftLimit(recipe)>0}
function craftStats(k){
 if(regalia[k])return '+'+regalia[k].stat+(regalia[k].slot==='weapon'?' Attack':' Defense')+' · '+regalia[k].rarity
 if(k==='crozier')return '+3 Attack · Priest'
 if(hatClass[k])return '+5 Combat · '+hatClass[k]
 if(k==='helm')return '+2 Defense · Head'
 if(plates.includes(k))return '+'+defenses[plates.indexOf(k)]+' Defense · Chest'
 return 'Restores '+restores[k]+(k==='ether'?' MP':' HP')
}
function gearChange(k){
 if(worn(k))return 'Currently equipped'
 if(regalia[k])return regalia[k].role+' · Combat '+regalia[k].level+' · '+matching(regalia[k])+'/7 worn'
 if(k==='crozier')return 'Priest weapon'
 if(hatClass[k]&&hatClass[k]!==s.role)return 'Only '+hatClass[k]+'s can equip this item.'
 if(!isArmor(k)&&!hatClass[k])return 'Use from your backpack or during combat.'
 const head=k==='helm'||hatClass[k]
 const old=head?(s.head===1?'helm':s.head):plates[s.body]
 if(!old)return 'Your '+(head?'head':'chest')+' slot is empty.'
 return 'Wearing '+items[old][1]+' · '+craftStats(old).split(' · ')[0]
}
function materialSource(k){
 if(catalysts.includes(k))return 'Defeat the '+['Dragon','Werewolf','Demon'][catalysts.indexOf(k)]
 if(metals.includes(k))return 'Mining · Lv '+gates[metals.indexOf(k)]
 if(woods.includes(k))return 'Woodcutting · Lv '+gates[woods.indexOf(k)]
 return {fish:'Fishing · Lv 1',gems:'Tavern chests',pelts:'Defeat wolves'}[k]
}
function recipePin(){
 const i=pinnedRecipe()
 if(i<0)return ''
 const [k,needs]=recipes[i],missing=Object.entries(needs).filter(([key,n])=>s[key]<n).map(([key,n])=>(n-s[key])+' '+items[key][1])
 if(lvl(s.craft)<recipeLevel(i))missing.unshift('Crafting Lv '+recipeLevel(i))
 return btn(art(items[k][0])+'<span><small>TRACKING</small><strong>'+items[k][1]+'</strong><em>'+(missing.length?'Need '+missing.join(' · '):'Ready to craft')+'</em></span><b>›</b>','recipeView('+i+')','craftPin')
}
function workshop(tab='Armor',group='all'){
 enterMenu('workshop',()=>workshop(tab,group))
 const readyCount=recipes.filter(canMake).length
 const sets=patterns.filter(p=>p.i===0&&eligible(p.k))
 const selector=tab==='Armor'&&sets.length?'<select class="setFilter" aria-label="Choose equipment set" onchange="workshop(\'Armor\',this.value)"><option value="all">All usable gear · '+s.role+'</option><option '+(group==='Basics'?'selected':'')+'>Basics</option>'+sets.map(p=>'<option value="'+p.name+'" '+(group===p.name?'selected':'')+'>'+p.name+' · Lv '+p.level+(p.t>=11?' · Boss':'')+'</option>').join('')+'</select>':''
 const tabs=['Armor','Supplies','Ready'].map(t=>btn(t+(t==='Ready'?' · '+readyCount:''),"workshop('"+t+"')",t===tab?'active':'')).join('')
 const cards=recipes.map((_,i)=>i).filter(i=>eligible(recipes[i][0])).filter(i=>tab==='Ready'?canMake(recipes[i]):tab==='Armor'?i>=3&&(group==="all"||(regalia[recipes[i][0]]?.name||"Basics")===group):i<3)
 cards.sort((a,b)=>recipeLevel(a)-recipeLevel(b))
 const list=cards.map(i=>{
  const [k,needs]=recipes[i],limit=craftLimit(recipes[i]),gate=recipeLevel(i)
  const locked=lvl(s.craft)<gate
  const state=locked?'Lv '+gate:limit?'Ready':'Gather'
  const mini=Object.entries(needs).map(([key,n])=>'<span class="'+(s[key]>=n?'met':'')+'">'+art(items[key][0])+' '+n+'</span>').join('')
  return btn(art(items[k][0])+'<span><strong>'+items[k][1]+'</strong><em>'+craftStats(k)+'</em><span class="parts">'+mini+'</span></span><span class="forgeState">'+state+' ›</span>','recipeView('+i+')','recipeCard '+(limit?'available':locked?'dormant':''))
 }).join('')
 const cover='<div class="forgeCover"><small>CRAFTING · LV '+lvl(s.craft)+'</small><h3>Workshop</h3>'+xpBar(s.craft)+'<span>'+nextXP(s.craft)+'</span></div>'
 const empty='<p>No recipes are ready yet. Choose a recipe to see which materials you need and where to find them.</p>'+btn('Browse recipes',"workshop('Armor')")
 show('Crafting',cover+recipePin()+'<div class="tabs forgeTabs">'+tabs+'</div>'+selector+'<div class="recipeBook">'+(list||empty)+'</div>',btn('Backpack',"panel('bag')",''),s.craft.toLocaleString()+' Crafting XP')
}
function pinCraft(i,qty){
 if(!recipes[i]||!eligible(recipes[i][0]))return
 const k=recipes[i][0]
 s.craftPin=s.craftPin===k?'':k
 draw();recipeView(i,qty,true)
}
function recipeView(i,qty=1,keep=false){
 const r=recipes[i]
 if(!r||!eligible(r[0]))return
 const [k,needs,xp,gate=1]=r,max=craftLimit(r),locked=lvl(s.craft)<gate
 const scroll=keep?$(visit?.menu?'tradeList':'content').scrollTop:0
 qty=Math.max(1,Math.min(qty,max))
 enterMenu('recipe',()=>recipeView(i,qty))
 const preview='<div class="forgePreview">'+art(items[k][0])+'<strong>'+craftStats(k)+'</strong><em>'+gearChange(k)+'</em></div>'
 const materials=Object.entries(needs).map(([key,n])=>{
  const need=qty*n
  return '<div class="ingredient">'+art(items[key][0])+'<span><strong>'+items[key][1]+'</strong><em>'+materialSource(key)+'</em></span><b class="'+(s[key]>=need?'met':'short')+'">'+s[key]+' / '+need+'</b></div>'
 }).join('')
 const info='<div class="partsTitle"><b>Materials · +'+skillXP('craft',xp)+' XP each</b><span>Owned / Needed</span></div>'+materials
 const qtyButtons=max>1?'<div class="craftStep">'+btn('−','recipeView('+i+','+(qty-1)+',true)','',qty===1)+'<b>× '+qty+'</b>'+btn('+','recipeView('+i+','+(qty+1)+',true)','',qty===max)+btn('Max','recipeView('+i+','+max+',true)','',qty===max)+'</div>':''
 const action=locked?'Requires Crafting Lv '+gate:!max?'Missing materials':'Craft '+qty+' · +'+(skillXP('craft',xp)*qty).toLocaleString()+' XP'
 const track=btn(s.craftPin===k?'Untrack recipe':'Track recipe','pinCraft('+i+','+qty+')','trackRecipe')
 const controls='<div class="forgeActions">'+qtyButtons+btn(action,'makeItem('+i+','+qty+',this)','primary',!max)+track+'</div>'
 show(items[k][1],preview+(regalia[k]?pieceInfo(regalia[k]):'')+info+controls,'','Crafting Lv '+gate+' · '+s[k]+' in bag')
 $(visit?.menu?'tradeList':'content').scrollTop=scroll
}
function makeItem(i,count=1,button){
 const r=recipes[i]
 if(!r||!Number.isSafeInteger(count)||count<1||count>craftLimit(r))return
 if(button){
  if(button.disabled||!button.isConnected)return
  button.disabled=true
 }
 const [k,needs,amount]=r,old=lvl(s.craft)
 for(const [key,n] of Object.entries(needs))s[key]-=n*count
 const xp=skillXP('craft',amount)*count
 giveItem(k,count);s.craft+=xp;progress('made',count)
 if(s.craftPin===k)s.craftPin=''
 sound('craft');draw()
 const unlocked=recipes.filter(([key,,,gate])=>eligible(key)&&gate>old&&gate<=lvl(s.craft)).map(([key])=>items[key][1])
 const news=lvl(s.craft)>old?'<p>Crafting level '+lvl(s.craft)+(unlocked.length?'<br>Unlocked '+unlocked.join(', '):'')+'</p>':''
 const result='<div class="forgePreview finished">'+art(items[k][0])+'<strong>'+items[k][1]+' × '+count+'</strong><em>'+(s.held[k]?'Held until space opens':'Added to backpack · '+s[k]+' owned')+'</em></div><div role="status" class="craftGain">+'+xp.toLocaleString()+' Crafting XP</div>'+xpBar(s.craft)+nextXP(s.craft)+news
 const tab=i<3?'Supplies':'Armor'
 show('Craft complete',result,'<div class="forgeActions">'+btn('Backpack',"panel('bag')")+btn('More recipes',"workshop('"+tab+"')",'')+'</div>','Crafting · Lv '+lvl(s.craft))
}
const pct=p=>Number((100*p).toFixed(2))+'%'
function oddsRow(icon,name,text,value,dim=false){
 return '<div class="oddsRow'+(dim?' future':'')+'">'+art(icon)+'<span><strong>'+name+'</strong><em>'+text+'</em></span><b>'+value+'</b></div>'
}
function guideBody(k,n){
 const r=walkRules,forced=s.dry>=r.resourcePity-1
 const resource=forced?1:r.resourceChance,trees=resource*r.treeShare,rocks=resource*(1-r.treeShare)
 const encounter=s.rolls>=r.foePity-1?1:r.foeChance
 const rule='<p>Every '+r.resourceStep+' m of GPS walking gives a '+pct(r.resourceChance)+' chance of a tree or rock. After two misses the next check is guaranteed. Both types are equally likely.</p>'
 const summary=msg=>'<div class="guideNote">'+msg+'</div>'
 if(['wood','mining','fishing'].includes(k)){
  const fish=k==='fishing',wood=k==='wood',group=wood?trees:rocks
  const list=fish?catches:wood?woods:metals,points=fish?fishXP:wood?woodXP:oreXP
  const explain=fish?summary('Each new fishing spot holds 1–5 fish. These odds apply per fish when the spot fills. Walking does not roll for fish.')+ '<p>Cast near mapped water. Tap when the bobber dips and glows green. Once the spot empties, another appears on the same water after five minutes.</p>':
    summary('Next '+r.resourceStep+' m check · '+pct(group)+' chance of a '+(wood?'tree':'rock')+(forced?' · Guaranteed resource':''))+rule
  const label=fish?'Per fish':wood?'Per tree':'Per rock'
  const rows=list.map((key,i)=>{
   const p=tierChance(n,i),icon=wood&&i?55+i:items[key][0]
   const detail='Lv '+gates[i]+' · '+skillXP(k,points[i])+' XP'
   const rate=!p?'Locked':pct(p)+(fish?'':'<em>'+pct(group*p)+' per check</em>')
   return oddsRow(icon,wood?treeNames[i]:fish?species[i]:items[key][1],detail,rate,!p)
  }).join('')
  return explain+'<div class="guideLabels"><b>Unlocks</b><b>'+label+'</b></div>'+rows+
   '<p>From level 10, the newest tier gets '+pct(newestChance)+' of the rolls. Earlier tiers split the rest equally.</p>'
 }
 if(k==='travel')return summary('+'+skillXP(k,3)+' Exploration XP every '+r.foeStep+' m of GPS walking')+rule+
  oddsRow(23,'Tree','Next '+r.resourceStep+' m check',pct(trees))+oddsRow(28,'Mining rock','Next '+r.resourceStep+' m check',pct(rocks))+
  oddsRow(4,'Monster','Next eligible '+r.foeStep+' m check',pct(encounter))+'<p>Exploration level does not change spawn rates. Taverns, parks and fishing spots follow real map features.</p>'
 if(k==='combat')return summary('Next eligible '+r.foeStep+' m check · '+pct(encounter)+' chance of a monster')+
  '<p>With no active monster, every '+r.foeStep+' m gives a '+pct(r.foeChance)+' chance. After four misses the fifth check is guaranteed. Monsters can also appear while you stand still.</p>'+
  [4,5,6].map(i=>oddsRow(i,names[i-4],'Per roaming encounter · '+skillXP(k,35)+' XP','⅓')).join('')+
  '<p>Combat level 5 unlocks class training with Rowan. Roaming enemy levels follow your character level.</p>'
 if(k==='bossing')return summary('Each eligible tavern has a 25% chance of a boss every two hours.')+
  [8,9,10].map(i=>oddsRow(i,names[i-4],'Lv 25–100 · '+bossMoves[i],'⅓')).join('')+
  '<p>Bossing adds one damage per level against bosses. A win grants '+skillXP(k,100)+' Bossing XP. Defeated bosses stay gone until the next rotation. The three test bosses start near your first GPS fix. Each returns at the next rotation after defeat. The test tavern stays peaceful.</p>'
 if(k==='craft')return summary('Crafting uses materials in your backpack. Recipes unlock by Crafting level.')+
  recipes.map((_,i)=>i).filter(i=>eligible(recipes[i][0])).sort((a,b)=>recipeLevel(a)-recipeLevel(b)).map(i=>{
   const [key,,xp]=recipes[i],gate=recipeLevel(i)
   return oddsRow(items[key][0],items[key][1],'Lv '+gate+' · '+skillXP(k,xp)+' XP',n>=gate?'Available':'Locked',n<gate)
  }).join('')
 if(k==='camping')return summary('Light a campfire with 10 Big Logs · +'+skillXP(k,40)+' Camping XP')+
  oddsRow(13,'Big Log','One per tree you chop','100%')+oddsRow(29,'Campfire','Stay within 65 m','15 min')+
  '<p>Light a fire from level 1. Rest, cook fish or turn on the lure for encounters every 10–19 seconds between battles.</p>'
 if(k==='cooking')return summary('Every fish can be cooked from Cooking level 1. The catch depends on your Fishing level.')+
  meals.map((key,i)=>oddsRow(items[key][0],species[i],'Fishing Lv '+gates[i]+' · '+cookXP(i)+' Cooking XP','+'+fishHP[i]+' HP')).join('')
}
function guidePreview(index,n){
 const [k]=skills[index]
 return '<div class="guideTarget">'+thresholds[n].toLocaleString()+' total XP for Lv '+n+(n>lvl(s[k])?' · '+(thresholds[n]-s[k]).toLocaleString()+' to go':'')+'</div>'+guideBody(k,n)
}
function skillInfo(index){
 const [k,i,name]=skills[index],now=lvl(s[k])
 enterMenu('skillInfo',()=>skillInfo(index))
 const levels=Array.from({length:100},(_,i)=>'<option value="'+(i+1)+'"'+(i+1===now?' selected':'')+'>Lv '+(i+1)+(i+1===now?' · You':'')+'</option>').join('')
 const lead='<div class="guideHead">'+art(i)+'<span><strong>Level '+now+' · '+s[k].toLocaleString()+' XP</strong>'+xpBar(s[k])+'<em>'+nextXP(s[k])+'</em></span></div>'
 const select='<label class="guideSelect">Preview level<select id="previewLevel" onchange="refreshGuide()">'+levels+'</select></label>'
 const action=k==='craft'?btn('Open workshop','workshop()'):['cooking','camping'].includes(k)?btn('Campfire','campPanel()'):''
 show(name,lead+select+'<div id="guidePreview" data-index="'+index+'">'+guidePreview(index,now)+'</div>',action+btn('All skills',"panel('skills')",''),'Skill guide')
}
function refreshGuide(){
 const guide=$('guidePreview'),level=$('previewLevel')
 if(!guide||!level||!level.value||guide.dataset.index===undefined)return
 guide.innerHTML=guidePreview(Number(guide.dataset.index),Number(level.value))
}
function skillPanel(){
 enterMenu('skillPanel',skillPanel)
 show('Skills','<em class="guideHint">Tap a skill for levels, unlocks and encounter odds.</em><div class="skillGrid">'+skills.map(([k,i,name],index)=>btn(art(i)+'<strong>'+name+'</strong><span>Lv '+(k==='combat'?combatLabel():lvl(s[k]))+'</span>'+xpBar(s[k])+'<em>'+nextXP(s[k])+'</em>','skillInfo('+index+')','skillTile')).join('')+'</div>',btn('Crafting','workshop()')+btn('Guild hall',"panel('guild')",''),'Character level '+level())
}
let harvest=null
// Sites can be rebuilt as the map moves. Keep unfinished work by site ID.
const unfinished=new Map()
function workProgress(o){
 const id=o.training?'lesson-'+o.kind:o.id??o
 if(!unfinished.has(id)){
  if(unfinished.size>=64)unfinished.delete(unfinished.keys().next().value)
  unfinished.set(id,{id,goal:1+Math.floor(Math.random()*10),hits:0})
 }
 return unfinished.get(id)
}
function zoomNode(o){
 enterMenu('site',()=>zoomNode(o))
 const rock=o.kind==='rock',fish=o.kind==='fish',skill=fish?'fishing':rock?'mining':'wood'
 if(!inReach(o)||!o.training&&!fish&&o.kind!=='forest'&&!window.realm.accessible(o))return show('Out of reach','<p>Look for a fresh resource nearby. Stay on public paths.</p>',btn('Map','hide()'))
 const work=fish?null:workProgress(o)
 const goal=work?.goal??1,hits=work?.hits??0
 const tier=fish?0:nodeTier(o)
 harvest={o,rock,fish,skill,hits,goal,tier,work}
 if(fish&&retiredPool(o))return show('The fish have moved','<p>Check Nearby for another fishing spot.</p>',btn('Nearby','nearbyPanel()'))
 if(fish){
  const stock=harvest.stock=o.training?{size:1,left:1}:fishingStock(o)
  stock.types??=Array.from({length:stock.size},()=>o.training?0:tierOf('fishing'))
  draw()
 }
 const name=fish?'Fishing waters':(rock?oreNames[tier]+' outcrop':treeNames[tier])+' · Lv '+gates[tier],action=fish?'Cast line':rock?'Mine':'Chop'
 const scene=window.realm.model
  ? '<canvas id="arena" data-job="'+skill+'" data-tier="'+tier+'" width="540" height="720" '+(fish?'onclick="workHit()" ':'')+'aria-label="'+name+'"></canvas>'
  : fish?'<button class="art fieldFallback" onclick="workHit()" aria-label="Cast line">'+art(12,'large')+'</button>':'<div class="art fieldFallback">'+art(tier?(rock?50:55)+tier:rock?28:23,'large')+'</div>'
 const tap=fish?'':'<button id="harvestTap" aria-label="'+action+' '+name+'" onclick="workHit()"></button>'
 const top='<div class="foeStats"><small>'+(fish?'Fishing':rock?'Mining':'Woodcutting')+' · Lv '+lvl(s[skill])+'</small><h2>'+name+'</h2><div class="meter"><b id="workBar" style="width:'+100*hits/goal+'%"></b></div><span id="workCount">'+(fish?'Ready to cast':(o.training?'Tap anywhere · ':'')+hits+' / '+goal)+'</span></div>'
 const fishing=fish?'<div id="workNote" role="status" class="heroStats"></div><button class="primary" id="workAction" onclick="workHit()">Cast line</button>':''
 const exit=o.training?'':btn('Return to map','hide()','fieldExit')
 const controls=fishing||exit?'<div class="commands">'+fishing+exit+'</div>':''
 const sheet=$('sheet')
 dismissRecovery();sheet.classList.remove('recap','siege','innScene');sheet.classList.add('duel')
 $('content').innerHTML=scene+tap+top+controls
 if(!sheet.open)sheet.showModal()
 $(visit?.menu?'tradeList':'content').scrollTop=0
 if(fish){
  const stock=harvest.stock
  fishingPhase(harvest,stock.left?'idle':'empty',stock.left?'Cast, then wait for green':'Restocks in '+clockText(stock.refill-Date.now()))
 }
}
function workHit(){
 const h=harvest
 if(!h||h.busy||h.hits>=h.goal)return
 if(h.fish)return gather()
 if(!inReach(h.o)||!h.o.training&&h.o.kind!=='forest'&&!window.realm.accessible(h.o)){harvest=null;return show('Out of reach','<p>This resource is no longer available.</p>',btn('Close','hide()'))}
 h.hits=++h.work.hits
 const done=h.hits===h.goal
 playTool(h,done)
 sound('strike',h.rock?.105:.178)
 sound(h.rock?'mine':'chop',.405)
 if(done)sound(h.rock?'crumble':'timber',.49)
 const count=1+Math.floor(lvl(s[h.skill])/10),k=(h.rock?metals:woods)[h.tier]
 let xp
 if(done){
  unfinished.delete(h.work.id)
  if(!h.o.training&&h.o.kind!=='forest'&&!window.realm.collect(h.o))return show('Already gathered','',btn('Map','hide()'))
  xp=gain(h.skill,(h.rock?oreXP:woodXP)[h.tier])
  if(h.o.kind==='forest')delete h.o.tier
  if(!h.rock)giveItem('bigLogs',1)
  if(h.o.training)s.lesson=h.rock?'bag':s.tally.angler?'rock':'fish'
  progress(h.rock?'ore':'timber');giveItem(k,count);draw()
 }
 setTimeout(()=>{
  if(h!==harvest||!$('sheet').open)return
  $('workCount').textContent=h.hits+' / '+h.goal
  $('workBar').style.width=100*h.hits/h.goal+'%'
 },405)
 setTimeout(()=>{
  if(h!==harvest||!$('sheet').open)return
  if(!done){h.busy=false;$('harvestTap').disabled=false;return}
  harvest=null
  const recap=()=>show(h.rock?'Ore gathered':'Timber gathered',art(items[k][0],'large')+'<p>+'+count+' '+items[k][1]+(h.rock?'':' · +1 Big Log ('+s.bigLogs+'/10)')+' · +'+xp+' XP'+newResource(h.skill,xp)+'</p>',(!h.rock&&s.bigLogs>=10?btn('Camp','campPanel()'):'')+(h.o.kind==='forest'?btn('Chop again','zoomNode(active)'):'')+btn(h.o.training?(h.rock?'Check your loot':'Return to map'):'Return to map','hide()'))
  enterMenu('site',recap)
  recap()
 },h.rock?(done?990:720):(done?1020:810))
}
function playTool(h,done=false){
 h.busy=true;$('harvestTap').disabled=true
 const a=$('arena')
 if(a?.dataset&&window.realm.model){
  a.dataset.at=performance.now()
  if(done)a.dataset.done='1'
 }
}
const starters={crozier:'Smite',sword:'Sword swing',staff:'Air blast',bow:'Arrow shot'}
const weaponLabel=k=>k==='staff'&&s.role==='Priest'?'Smite':starters[k]
const classWeapons={Priest:'crozier',Warrior:'sword',Mage:'staff',Archer:'bow'}
function grantClassWeapon(){
 const k=classWeapons[s.role]
 if(!k||s.welcome==='claimed')return ''
 s.welcome='claimed'
 if(!s[k])giveItem(k,1)
 return k
}
function worn(k){
 return !!k&&(Object.values(s.kit).includes(k)||s.weapon===k||s.head===k||k==='helm'&&s.head===1||k===plates[s.body])
}
const outfitCells={scarf:0,cape:1,belt:2,boots:3,trousers:4,chest:5,head:6,weapon:9}
function equipmentView(){
 enterMenu('equipmentView',equipmentView)
 const colors=outfitDefaults(),lesson=s.lesson==='character'
 function slot(label,key,itemKey){
  itemKey=s.kit[key]||itemKey
  const base=itemKey===undefined,empty=!base&&!itemKey
  const tint=s.look.colors?.[key],color=base?(validDye(tint)?tint:colors[key]):'none'
  const image=base||empty?gearArt(outfitCells[key],'',base?color:''):art(items[itemKey][0])
  const title=base?label:empty?'Empty':items[itemKey][1]
  return '<div class="wearSlot '+(base?'cloth':empty?'vacant':'worn')+'" aria-label="'+label+' · '+title+'">'+image+'<span>'+label+'</span>'+(base?'':'<strong>'+title+'</strong>')+'</div>'
 }
 const left=slot('Head','head',s.head===1?'helm':s.head)+(s.kit.gloves?slot('Gloves','gloves'):slot('Scarf','scarf'))+slot('Chest','chest',plates[s.body])+slot('Weapon','weapon',s.weapon)
 const right=slot('Cape','cape')+slot('Belt','belt')+slot('Pants','trousers')+slot('Boots','boots')
 const rack='<div class="loadout"><div>'+left+'</div><div class="wearModel">'+model()+'</div><div>'+right+'</div></div>'
 const next=lesson?btn('Find the shop',"lessonNext('supplies')"):btn('Backpack',"panel('bag')")+btn('Character','character()','')
 show('Equipment',rack,next,(s.role||'Adventurer')+' · Defense +'+armor()+' · Combat '+combatLabel())
}
function wearWeapon(k){
 if(!eligible(k)||!starters[k]||!s[k])return
 if(s.lesson==='weapon'){
  if(k!==classWeapons[s.role])return
  sound('equip');s.weapon=k;return lessonNext('character')
 }
 sound('equip');s.weapon=s.weapon===k?'':k
 draw();panel('bag',items[k][1]+(worn(k)?' equipped.':' removed.'))
}

const bagSize=()=>15+s.extraSlots
const bagUsed=()=>Object.keys(items).filter(k=>s[k]>0).length
function bagFits(keys){
 const needed=[...new Set(keys)].filter(k=>items[k]&&!s[k]).length
 return !needed||bagUsed()+needed<=bagSize()
}
function giveItem(k,n){
 if(!items[k]||bagFits([k]))s[k]+=n
 else s.held[k]=(s.held[k]||0)+n
}
function deliverHeld(){
 for(const [k,n] of Object.entries(s.held)){
  if(items[k]&&bagFits([k])){s[k]+=n;delete s.held[k]}
 }
}
function bagNotice(){
 const held=Object.entries(s.held).map(([k,n])=>items[k][1]+' × '+n)
 if(held.length)return notice('Held until space opens · '+held.join(', '))
 return bagUsed()>=bagSize()?notice('Backpack full. Existing stacks still accept items.'):''
}
const diamondIcon='<i class="cutGem" aria-hidden="true"></i>'
const diamonds=n=>'<span class="crystals">'+diamondIcon+n.toLocaleString()+'<span class="goldUnit"> diamonds</span></span>'
const diamondPacks=[[100,'0.99'],[550,'4.99'],[1200,'9.99'],[2600,'19.99'],[7000,'49.99']]
const offers=[
 ...[[5,100],[10,180],[25,400],[50,700]].map(([slots,cost])=>({slots,cost,title:'+'+slots+' slots',icon:0})),
 ...[['Food',39,{cooked:10}],['Potion',14,{potions:5,ether:5}],['Crafting',18,{logs:10,ores:5,gems:2}]].flatMap(([name,icon,base])=>
  [['Small',1,30],['Medium',3,75],['Large',7,150]].map(([size,mult,cost])=>({
   title:size+' '+name.toLowerCase()+' pack',icon,cost,group:name,
   contents:Object.fromEntries(Object.entries(base).map(([k,n])=>[k,n*mult]))
  }))),
 ...[[1,50],[5,225],[10,400],[25,900]].map(([n,cost])=>({title:'Boss Portal Scroll'+(n===1?'':'s')+' × '+n,icon:78,cost,contents:{portalScroll:n}}))
]
let pendingOffer=null
const packText=o=>o.slots?'Permanent backpack expansion · '+bagSize()+' → '+(bagSize()+o.slots)+' slots':o.icon===78?o.contents.portalScroll+(o.contents.portalScroll===1?' scroll':' scrolls')+' · One fight per scroll within 10 miles. Spent when combat begins.':Object.entries(o.contents).map(([k,n])=>items[k][1]+' × '+n).join(' · ')
function marketView(){
 pendingOffer=null
 const cards=group=>'<div class="bundleGrid">'+offers.map((o,i)=>{
  if((o.group||(o.slots?'Inventory':'Portal'))!==group)return ''
  return btn(art(o.icon)+'<strong>'+o.title+'</strong>'+diamonds(o.cost),'reviewOffer('+i+')','bundle')
 }).join('')+'</div>'
 return '<section class="premium"><h3>Diamond packs</h3><div class="diamondPacks">'+diamondPacks.map(([n,usd])=>'<div>'+diamonds(n)+'<strong>$'+usd+'</strong></div>').join('')+'</div><p>USD price preview · Real payments are off.</p>'+testWallet()+
 '<h3>Inventory · '+bagUsed()+' / '+bagSize()+' slots</h3>'+cards('Inventory')+
 ['Food','Potion','Crafting'].map(k=>'<h3>'+k+' packs</h3>'+cards(k)).join('')+
 '<h3>Boss portals</h3>'+cards('Portal')+
 (s.portalScroll?btn('Find bosses · '+s.portalScroll+' scrolls','portalList()',''):'')+'</section>'
}
function testWallet(){
 return s.testGrant?'<em>Test diamonds · Saved on this device</em>':btn('Claim 500 free test diamonds','claimTestDiamonds()','primary')
}
function claimTestDiamonds(){
 if(s.testGrant||s.lesson)return
 s.testGrant=true;s.diamonds+=500;draw();panel('market','500 test diamonds added. No charge.')
}
function reviewOffer(i){
 const o=offers[i]
 if(!o)return
 pendingOffer=i
 enterMenu('offer',()=>reviewOffer(i))
 const why=s.diamonds<o.cost?'Need '+(o.cost-s.diamonds)+' more diamonds':o.contents&&!bagFits(Object.keys(o.contents))?'Free up backpack slots first':''
 show(o.title,art(o.icon,'large')+'<p>'+packText(o)+'</p><p>'+diamonds(s.diamonds)+' available</p>'+notice(why),btn('Buy · '+diamonds(o.cost),'purchaseOffer('+i+')','primary',!!why)+btn('Back to Market',"panel('market')",''),'Diamond Market')
}
function purchaseOffer(i){
 const o=offers[i]
 if(!o||pendingOffer!==i||s.lesson||s.diamonds<o.cost||o.contents&&!bagFits(Object.keys(o.contents)))return
 pendingOffer=null
 s.diamonds-=o.cost
 if(o.slots)s.extraSlots+=o.slots
 else for(const [k,n] of Object.entries(o.contents))giveItem(k,n)
 sound('reward');draw();panel('market',o.title+' purchased · '+s.diamonds+' diamonds left')
}

let counter={mode:'',key:'',qty:1}
const coin=n=>'<span class="mint"><i aria-hidden="true">✦</i>'+n.toLocaleString()+'<span class="goldUnit"> gold</span></span>'
const shopPrice=k=>k==='cooked'?50:prices[k]
const uniqueStock=k=>['sword','bow','staff','helm','armor'].includes(k)
const rotationMs=600000
const rotationSlot=()=>Math.floor(Date.now()/rotationMs)
const specialPairs=[['ether','logs'],['bandages','ores'],['fish','gems'],['ether','ores'],['bandages','fish'],['gems','logs']]
const specialInfo={ether:'Restores 40 MP',bandages:'Restores 20 HP',logs:'Oak wood for crafting',ores:'Iron for crafting',fish:'Cook at a campfire',gems:'Craft mana potions'}
const shopKeys=slot=>[...specialPairs[slot%specialPairs.length],'cooked','potions','helm','sword','staff','bow','armor']
function refreshMerchant(){
 const timer=document.querySelector?.('#stockTime')
 if(!timer||document.hidden||counter.mode!=='shop'||!($('sheet').open&&(!inInn(visit)||$('innTrade').open)))return
 if(counter.slot!==rotationSlot())return panel('shop','Two new offers are here.')
 timer.textContent=clockText((counter.slot+1)*rotationMs-Date.now())
}
setInterval(refreshMerchant,1000)
document.addEventListener('visibilitychange',refreshMerchant)
function tradeLimit(k){
 if(counter.mode==='sell')return sellable(k)
 if(!bagFits([k]))return 0
 const affordable=Math.floor(s.gold/shopPrice(k))
 return uniqueStock(k)?Math.min(affordable,s[k]?0:1):affordable
}
function displayStock(mode,msg){
 const selling=mode==='sell',slot=rotationSlot()
 const keys=selling?Object.keys(items).filter(k=>items[k][2]&&sellable(k)>0):shopKeys(slot)
 if(counter.mode!==mode||!keys.includes(counter.key))counter={mode,key:keys[0],qty:1}
 counter.slot=slot
 counter.qty=1
 const tiles=keys.map(k=>{
  const [icon,name,value]=items[k],owned=!selling&&uniqueStock(k)&&s[k]>0
  const badge=selling?'×'+sellable(k):k==='cooked'?'×5':specialInfo[k]?'Timed':''
  return `<button class="stockTile" data-stock="${k}" aria-pressed="${counter.key===k}" onclick="selectStock('${k}')"><span class="stockName">${name}</span>${art(icon)}${badge?'<b>'+badge+'</b>':''}<span class="stockCost">${owned?'Owned':coin(selling?value:shopPrice(k))}</span></button>`
 }).join('')
 const note=msg||(!selling&&!s.role&&s.welcome!=='claimed'?'Choose a class at Combat 5 for a free weapon.':'')
 const clock=selling?'':'<div class="offerClock">Timed offers refresh in <strong id="stockTime">'+clockText((slot+1)*rotationMs-Date.now())+'</strong></div>'
 return '<section class="storefront">'+clock+(note?'<div role="status" class="receipt">'+note+'</div>':'')+(keys.length?'<div id="stockGrid">'+tiles+'</div><div id="checkout">'+checkoutView()+'</div>':'<p>No spare items to sell. Equipped gear stays with you.</p>')+'</section>'
}
function checkoutView(){
 const {mode,key:k}=counter,selling=mode==='sell',limit=tradeLimit(k)
 const [icon,name,value]=items[k],unit=selling?value:shopPrice(k)
 const detail=selling?sellable(k)+' available · '+gold(value)+' each'+(worn(k)?' · Equipped copy kept':''):k==='cooked'?'Pack of 5 · Restores 20 HP per fish':k==='potions'?'Restores 45 HP':specialInfo[k]?specialInfo[k]:starters[k]?weaponLabel(k)+' · +3 attack':k==='helm'?'+2 defense · Head':'+4 defense · Chest'
 const qty=counter.qty=Math.max(1,Math.min(limit,counter.qty))
 const action=limit?(selling?'Sell':'Buy'):!selling&&uniqueStock(k)&&s[k]?'Owned':!bagFits([k])?'Bag full':'Need '+gold(unit-s.gold)
 const controls=selling||!uniqueStock(k)?`<div class="stockQty"><button aria-label="Decrease quantity" onclick="changeStock(-1)" ${qty<=1?'disabled':''}>−</button><strong>${qty}</strong><button aria-label="Increase quantity" onclick="changeStock(1)" ${qty>=limit?'disabled':''}>+</button><button onclick="changeStock(Infinity)" ${qty>=limit?'disabled':''}>Max</button></div>`:''
 return `<div class="stockInfo">${art(icon)}<div><strong>${name}</strong><span>${detail}</span></div></div><div class="stockOrder">${controls}${btn(action+(limit?' '+coin(qty*unit):''),'tradeStock()','primary pay',!limit)}</div>`
}
function selectStock(k){
 counter.key=k;counter.qty=1
 document.querySelectorAll('[data-stock]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.stock===k)))
 changeStock(0)
}
function changeStock(by){
 counter.qty+=by
 $('checkout').innerHTML=checkoutView()
}
function tradeStock(){
 const {mode,key,qty}=counter
 if(mode==='shop'&&counter.slot!==rotationSlot())return panel('shop','Offers refreshed. Check the new selection.')
 if(s.lesson||!Number.isSafeInteger(qty)||qty<1||qty>tradeLimit(key))return
 if(mode==='sell')sell(key,false,qty)
 else buy(key,qty)
}
function openInnMenu(open){
 if(!inInn(visit))return
 visit.menu={trail:menuTrail.splice(0),page}
 open()
}
function innBack(){
 if(visit?.menu&&menuTrail.length>1)menuBack()
 else closeInnTrade()
}
function closeInnTrade(){
 const dlg=$('innTrade')
 if(dlg.open)dlg.close()
 $('tradeList').innerHTML=''
 if(!visit?.menu)return
 draft=null;dismissRecovery()
 page=visit.menu.page
 menuTrail.splice(0,menuTrail.length,...visit.menu.trail)
 visit.menu=null
 $('panelBack').hidden=menuTrail.length<2
 updateInn()
}
$('innTrade').addEventListener?.('cancel',event=>{event.preventDefault();innBack()})
function panel(id,msg=''){
 const trading=['shop','sell','market','guild'].includes(id)&&inInn(visit)&&!s.lesson
 if((!trading||visit?.menu)&&['shop','sell','market','guild'].includes(id))enterMenu('shopTabs',()=>panel(id))
 if(id==='gps'||id==='bag')enterMenu(id,()=>panel(id))
 if(!trading||visit?.menu)page=id
 if(id==='shop'&&['shop','supplies'].includes(s.lesson))return lessonOutfitter()
 if(id==='equipment')return equipmentView()
 if(id==='gps')return show('Location','<p>'+esc(statusText||'GPS paused')+'</p><p>Stay on public paths and stop before interacting. You can play from nearby. No need to enter buildings or approach the water.</p><p>OpenFreeMap, Esri and local GIS services receive your IP and map area. The photo view requests the mapped shop area from Oregon OSIP or USGS. Exact GPS fixes stay in memory. A lit fire saves its approximate spot in this tab until expiry. Progress pauses above 25 m uncertainty.</p>',live()?btn('Pause GPS','stopGPS();hide()'):btn('Retry GPS','startGPS()'))
 if(id==='bag'){
  const slots=Object.entries(items).filter(([k])=>s[k]>0).map(([k,[i,n]])=>btn(art(i)+'<b>'+s[k]+'</b><span>'+n+'</span>',"item('"+k+"')",worn(k)?'slot wearing':'slot'))
  if(['bag','weapon','headgear'].includes(s.lesson)){
   const guided=s.lesson!=='bag',target=s.lesson==='headgear'?lessonHat():classWeapons[s.role]
   const grid=Object.entries(items).filter(([k])=>s[k]>0).map(([k,[i,n]])=>btn(art(i)+'<b>'+s[k]+'</b><span>'+n+'</span>',"item('"+k+"')",k===target?'slot guideAction':'slot',k!==target)).join('')
   return show('Backpack',notice(guided?'Tap your '+items[target][1].toLowerCase()+', then Equip.':'Here are your first drops, logs, Raw River Trout and iron ore.')+'<div class="grid lessonGrid">'+grid+'</div>',guided?'':btn('Find the shop',"lessonNext('shop')"),gold(s.gold)+' · First steps')
  }
  show('Backpack',notice(msg)+bagNotice()+recipePin()+'<div class="grid">'+slots.join('')+'<div class="slot empty"></div>'.repeat(Math.min(50,Math.max(0,bagSize()-slots.length)))+'</div><p>Tap gear to equip or remove it. A checkmark means it’s equipped.</p>',btn('Sell items',"panel('sell')",'')+btn('Diamond Market',"panel('market')"),gold(s.gold)+' • '+slots.length+' / '+bagSize()+' slots')
 }
 if(id==='skills')return skillPanel()

 if(['shop','sell','market','guild'].includes(id)){
  const tabs='<div class="tabs">'+[['shop','General Store'],['market','Market'],['guild','Guilds']].map(([k,n])=>btn(n,"panel('"+k+"')",(id===k||id==='sell'&&k==='shop')?'active':'')).join('')+'</div>'
  let body=''
  if(id==='market')body=notice(msg)+marketView()
  if(id==='shop'||id==='sell')body='<div class="storeSwitch">'+btn('Buy',"panel('shop')",id==='shop'?'active':'')+btn('Sell',"panel('sell')",id==='sell'?'active':'')+'</div>'+displayStock(id,msg)
  if(id==='guild'){
   body='<p>Join one guild at a time. Earn 25% more XP in its specialty. Switch freely.</p>'
   for(const [k,i,n] of skills)body+=row(i,guilds[k],n,btn(s.guild===k?'Joined':'Join',"join('"+k+"')",'buy',s.guild===k))
  }
  const title=id==='market'?'Market':id==='guild'?'Guild hall':'General Store'
  const tag=id==='guild'?gold(s.gold)+' • Level '+level():id==='market'?'Market '+diamonds(s.diamonds):'Gold '+coin(s.gold)
  const priorScroll=msg?($('stockGrid')?.scrollTop||0):0
  const stock=tabs+(id==='guild'?notice(msg):'')+body
  if(trading){
   const dlg=$('innTrade'),list=$('tradeList'),scroll=msg?list.scrollTop:0
   $('tradeGold').innerHTML=tag
   list.innerHTML=stock
   if(!dlg.open)dlg.showModal()
   list.scrollTop=scroll
   if(priorScroll&&$('stockGrid'))$('stockGrid').scrollTop=priorScroll
   return
  }
  show(title,stock,'',tag)
  if(id!=='guild')$('sheetTag').innerHTML=tag
  if(priorScroll&&$('stockGrid'))$('stockGrid').scrollTop=priorScroll
 }
}
const prices={sword:25,staff:25,bow:25,helm:45,armor:100,potions:12,ether:14,bandages:6,logs:12,ores:30,fish:16,gems:80}
const guilds={cooking:'Hearth Keepers',camping:'Ember Keepers',combat:'Iron Vigil',bossing:'Crown Hunters',craft:'Copper Hands',mining:'Deepdelvers',wood:'Greenwardens',fishing:'Tidecallers',travel:'Wayfinders'}
const skillXP=(k,x)=>Math.round(x*(s.guild===k?1.25:1))
function gain(k,x){const xp=skillXP(k,x);s[k]+=xp;return xp}
function join(k){s.guild=k;draw();panel('guild','Welcome to the '+guilds[k]+'.')}
function buy(k,qty=1){
 if(!s.lesson&&!bagFits([k]))return panel('shop','Backpack full. Free a slot first.')
 if(!Number.isSafeInteger(qty)||qty<1||(s.lesson||uniqueStock(k))&&qty!==1)return
 if(s.lesson){
  if(s.lesson!=='supplies'||k!==(s.lessonHatPaid?'cooked':lessonHat()))return
  if(!s.lessonHatPaid){
   if(s.gold<45)return
   sound('coin');s.gold-=45;s[k]++;s.lessonHatPaid=true
   return lessonNext('headgear')
  }
 }
 if(k==='cooked'){
  if(s.gold<50*qty)return
  sound('coin');s.gold-=50*qty;s.cooked+=5*qty
  if(s.lesson)return lessonNext('complete')
  draw();return panel('shop',(5*qty)+' Cooked River Trout added to your backpack.')
 }
 if(!shopKeys(rotationSlot()).includes(k)||prices[k]*qty>s.gold||uniqueStock(k)&&s[k])return
 sound('coin');s.gold-=prices[k]*qty;s[k]+=qty
 draw();panel('shop',items[k][1]+(qty>1?' × '+qty:'')+' added to your backpack.')
}
function sellable(k){
 return Math.max(0,s[k]-Number(worn(k)))
}
function sell(k,one=false,amount=Infinity){
 if(amount!==Infinity&&(!Number.isSafeInteger(amount)||amount<1))return
 if(s.lesson||!items[k]?.[2])return
 const count=Math.min(sellable(k),one?1:amount),total=count*items[k][2]
 if(!total)return
 sound('coin');s.gold+=total;s[k]-=count;draw()
 panel(one?'bag':'sell','Sold '+items[k][1]+' × '+count+' for '+gold(total)+'.')
}
function sellGear(k){
 return !s.lesson&&sellable(k)?btn('Sell one · '+gold(items[k][2]),"sell('"+k+"',true)",'buy'):''
}

const hatClass={diadem:'Priest',woodHelm:'Warrior',wizardHat:'Mage',leatherHelm:'Archer'}
const classHats=Object.keys(hatClass),goblinHats=classHats.filter(k=>k!=='diadem')
function checkHeadgear(){
 checkKit()
 if(classHats.includes(s.head)&&(!s[s.head]||hatClass[s.head]!==s.role))s.head=0
}
checkHeadgear()
const combatBonus=()=>classHats.includes(s.head)&&s[s.head]>0&&hatClass[s.head]===s.role?5:0
const combatLabel=()=>lvl(s.combat)+(combatBonus()?' +5':'')
function goblinLoot(random=Math.random){
 const loot=[['gold',1+Math.floor(random()*10)],['bones',1]]
 if(random()<.20)loot.push(['fish',1])
 for(const k of goblinHats)if(random()<.1)loot.push([k,1])
 return loot
}

function equip(k){
 if(!s[k])return
 if(plates.includes(k)){delete s.kit.chest;s.body=worn(k)?0:plates.indexOf(k)}
 else if(k==='helm'||classHats.includes(k)){
  if(k!=='helm'&&hatClass[k]!==s.role)return
  delete s.kit.head
  const id=k==='helm'?1:k
  s.head=s.head===id?0:id
 }else return
 sound('equip')
 if(s.lesson==='headgear'&&k===lessonHat()&&worn(k))return lessonNext('supplies')
 draw();panel('bag',items[k][1]+(worn(k)?' equipped.':' removed.'))
}

function item(k){
 if(k==='portalScroll')return portalList()
 if(k!=='bigLogs')enterMenu('item',()=>s[k]?item(k):panel('bag'))
 if(regalia[k])return kitItem(k)
 if(classHats.includes(k)){
  const wear=hatClass[k]===s.role?btn(s.head===k?'Remove':'Equip',"equip('"+k+"')"):''
  return show(items[k][1],art(items[k][0],'large')+'<p>Owned × '+s[k]+'<br>'+lootNotes[k]+'</p>',wear+sellGear(k)+btn('Back',"panel('bag')",''))
 }

 if(starters[k])return show(items[k][1],art(items[k][0],'large')+'<p>'+weaponLabel(k)+' · +3 attack<br>'+(k==='crozier'?'Priest only':'All classes')+'</p>',(eligible(k)?btn(s.weapon===k?'Remove':'Equip',"wearWeapon('"+k+"')"):'')+sellGear(k)+btn('Back',"panel('bag')",''))
 if(catches.includes(k))return show(items[k][1],art(items[k][0],'large')+'<p>Owned × '+s[k]+'<br>Cook at a campfire to restore '+fishHP[catches.indexOf(k)]+' HP per meal.'+'</p>',btn('Campfire','campPanel()')+btn('Sell',"panel('sell')",''))
 if(k==='bigLogs')return campPanel()
 const [i,n,c]=items[k],eat=Object.prototype.hasOwnProperty.call(restores,k),wear=isArmor(k)
 show(n,art(i,'large')+'<p>Owned × '+s[k]+'<br>'+(eat?'Restores '+restores[k]+(k==='ether'?' MP':' HP'):wear?(k==='helm'?'+2 defense · Head':'+'+defenses[plates.indexOf(k)]+' defense · Chest'):'Market value · '+gold(c)+' each')+'</p>',(eat?btn('Use',"consume('"+k+"')",'primary',k==='ether'?s.mana>=100:s.hp>=maxHP()):wear?btn(worn(k)?'Remove':'Equip',"equip('"+k+"')"):btn('Sell',"panel('sell')"))+btn('Back',"panel('bag')",''))
}

const restores={...Object.fromEntries(meals.map((key,i)=>[key,fishHP[i]])),bandages:20,potions:45,ether:40}
let recoveryRun=0
function dismissRecovery(){
 recoveryRun++
 $('recovery').hidden=true
}
function recover(k,inBattle=false){
 if(party&&inBattle)return submitParty(k)
 const mana=k==='ether',stat=mana?'mana':'hp',cap=mana?100:maxHP(),before=s[stat]
 if(!Object.prototype.hasOwnProperty.call(restores,k)||!s[k]||before>=cap)return
 const after=Math.min(cap,before+restores[k])
 sound('heal');s[k]--;s[stat]=after
 draw()
 if(inBattle)battle(items[k][1]+' · +'+(after-before)+(mana?' MP':' HP'))
 else panel('bag')
 const box=$('recovery'),run=++recoveryRun,unit=mana?'MP':'HP'
 const target=inBattle?$('heroStats').getBoundingClientRect():null
 box.style.left=target?target.left+target.width/2+'px':'50%'
 box.style.top=target?Math.max(0,target.bottom-59)+'px':'6px'
 box.style.width=target?Math.min(294,$('commands').getBoundingClientRect().width)+'px':''
 $('recoverGain').textContent='+'+(after-before)+' '+unit
 $('recoverName').textContent=(s.role||'Adventurer')+' · Lv '+level()
 box.setAttribute('aria-label',items[k][1]+' restored '+(after-before)+' '+unit+'. '+after+' of '+cap+' '+unit)
 const ctx=$('recoverFace').getContext('2d')
 ctx.clearRect(0,0,128,128)
 ctx.drawImage($('portrait'),0,0)
 const fill=$('recoverBase'),gain=$('recoverGreen')
 fill.style.background=mana?'linear-gradient(#74d9ff,#1665bc)':'linear-gradient(#ff9460,#b32615)'
 fill.style.width=100*before/cap+'%'
 gain.style.left=fill.style.width
 box.hidden=false
 const duration=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:1200
 const start=performance.now()
 function frame(t){
  if(run!==recoveryRun)return
  const elapsed=t-start,p=duration?Math.min(1,Math.max(0,elapsed-100)/duration):1
  const amount=(after-before)*p*(2-p)
  gain.style.width=100*amount/cap+'%'
  $('recoverCount').textContent=Math.floor(before+amount)+' / '+cap+' '+unit
  box.style.opacity=Math.min(1,Math.max(0,(duration+1200-elapsed)/280))
  if(elapsed<duration+1200)requestAnimationFrame(frame)
  else dismissRecovery()
 }
 frame(start)
}
function consume(k){recover(k)}
function bindTurntable(canvas){
 if(!canvas)return
 if(draft&&canvas.dataset)canvas.dataset.focus="face"
 let id=null,x=0
 const angle=()=>Number(canvas.dataset.yaw||0)
 const rotate=value=>{
  canvas.dataset.yaw=String(value%(Math.PI*2))
  canvas.setAttribute('aria-label','Character preview · '+Math.round((value*180/Math.PI%360+360)%360)+' degrees')
 }
 canvas.onpointerdown=e=>{
  if(id!==null)return
  id=e.pointerId;x=e.clientX
  try{canvas.setPointerCapture(id)}catch{}
  rotate(angle())
 }
 canvas.onpointermove=e=>{
  if(id!==e.pointerId)return
  rotate(angle()+(e.clientX-x)*Math.PI*2/Math.max(1,canvas.clientWidth));x=e.clientX
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===id)id=null}
 canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
  e.preventDefault()
  rotate(e.key==='Home'?0:angle()+(e.key==='ArrowRight'?1:-1)*Math.PI/6)
 }
 canvas.turn=n=>rotate(n?angle()+n*Math.PI/4:0)
}
function model(){
 if(!window.realm?.model)return '<img src="hero.webp" alt="Road warden">'
 return '<div class="turntable"><button aria-label="Turn left" onclick="$(\'modelPreview\').turn(-1)">‹</button><canvas id="modelPreview" tabindex="0" aria-label="Character preview" width="420" height="420"></canvas><button aria-label="Turn right" onclick="$(\'modelPreview\').turn(1)">›</button></div><em class="rotateHint">Drag to rotate · 360°</em>'
}

const paths={
 Priest:[80,'Restore 30% of your health or choose a living ally during a siege.','Smite','Heal',20,0],
 Warrior:[20,'Deflect 3 damage from each hit.','Strike','Shield slam',15,1.9],
 Mage:[22,'Restore 15 mana with each spark.','Spark','Starfall',25,2.6],
 Archer:[21,'Every third attack deals double damage.','Quick shot','Volley',20,1.7]
}
const classQuest=()=>!s.role&&lvl(s.combat)>=5
const styleOptions={gender:['Male','Female'],skin:['Honey','Ivory','Bronze','Umber','Ebony'],cut:['Bald','Comb Over','Slick Back','Ponytail','Mohawk','Fade','Curly','Long Curls','Long Straight','Long Braid','Braided','Split','Swept','Crop'],beard:['Clean-shaven','Stubble','Goatee','Trimmed','Full']}
let draft=null
function character(){
 enterMenu('character',character)
 draft=null
 if(s.lesson==='character')return show('Character',model()+'<p>'+esc(s.playerName)+' · '+s.role+'</p><p>Tap Equipment to check your new weapon.</p>',btn('Equipment',"panel('equipment')",'primary guideAction'),'Combat '+combatLabel())
 const role=s.role||'Adventurer'
 const choice=s.role?btn('Change class','classes()',''):classQuest()?btn('Choose your class','meetRowan()'):'<p>Reach Combat 5 to choose your class.</p>'
 show('Character',model()+'<strong>'+(s.playerName?esc(s.playerName)+' · ':'')+role+' · Combat '+combatLabel()+'</strong><p>'+(styleOptions.gender.includes(s.look.gender)?s.look.gender+' · ':'')+'Level '+level()+' · '+s.kills+' victories<br>'+esc(guilds[s.guild]||'No guild')+'</p>'+choice,
 '<div class="tabs">'+btn('Equipment',"panel('equipment')",'')+btn('Customize','customize()','')+btn('Guild hall',"panel('guild')",'')+'</div>','Road warden')
}
const hairPresets={Chestnut:'#49291b',Black:'#211b21',Copper:'#b84316',Gold:'#e4ac55',Silver:'#d3cfc5'}
const coatPresets={Teal:'#236773',Crimson:'#8e2936',Sage:'#467547',Violet:'#644486',Cobalt:'#264e91'}
const validDye=v=>/^#[a-f0-9]{6}$/i.test(v)
let previewGear=false
function outfitDefaults(){
 const cloth={Mage:'#7643c5',Archer:'#398148',Warrior:'#b51e18'}[s.role]||'#a51919'
 return {tunic:coatPresets[s.look.coat]||coatPresets.Teal,trousers:'#172736',boots:'#57301e',gloves:'#57301e',belt:'#57301e',scarf:cloth,cape:cloth,pack:'#663623',trim:'#e2a347',helm:'#647986',armor:'#647986',woodHelm:'#b67736',leatherHelm:'#894124',wizardHat:'#48317b'}
}
function picker(key,label,color){
 return '<label class="swatch">'+label+'<input type="color" name="'+key+'" value="'+color+'" oninput="dress(this.name,this.value)" onchange="dress(this.name,this.value)"></label>'
}
function customize(){
 enterMenu('customize',customize)
 previewGear=false
 draft={...s.look,colors:{...s.look.colors}}
 if(draft.hair!=='Custom'||!validDye(draft.tint))draft.tint=hairPresets[draft.hair]||hairPresets.Chestnut
 draft.hair='Custom'
 const first=s.lesson==='create'
 const name=first?'<label class="nameField">Adventurer name<input id="playerName" autocomplete="off" maxlength="20" placeholder="Choose a name" enterkeyhint="done" onkeydown="if(event.key===&quot;Enter&quot;)this.blur()"><span id="nameHelp" role="alert"></span></label>':''
 const fields={gender:'Gender',skin:'Skin tone',cut:'Hair style',beard:'Beard'}
 const styles=Object.entries(fields).map(([k,label])=>'<label'+(k==='beard'?' id="beardField"'+(draft.gender==='Male'?'':' hidden'):'')+'>'+label+'<select onchange="dress(this.name,this.value)" name="'+k+'">'+(k==='gender'&&!styleOptions.gender.includes(draft.gender)?'<option disabled hidden selected>Choose</option>':'')+styleOptions[k].map(v=>'<option'+(v===draft[k]?' selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('')
 const labels={tunic:'Tunic',trousers:'Trousers',boots:'Boots',gloves:'Gloves',belt:'Belt',scarf:'Scarf',cape:'Cape',pack:'Backpack',trim:'Trim'}
 if(s.head&&s.head!=='diadem'){const k=s.head===1?'helm':s.head;labels[k]=items[k][1]}
 if(s.body)labels.armor=items[plates[s.body]][1]
 const defaults=outfitDefaults()
 const colors=Object.entries(labels).map(([k,label])=>picker(k,label,validDye(draft.colors[k])?draft.colors[k]:defaults[k])).join('')
 const preview='<div class="dyePreview">'+model()+'<div class="lookModes"><button id="faceMode" onclick="toggleFace(this)">Show full body</button>'+((s.head||s.body||wornPieces().length)?'<button id="gearMode" onclick="setGearView(!previewGear)">Show gear</button>':'')+'</div></div>'
 const tabs='<div class="tabs styleTabs" role="group" aria-label="Customization"><button id="featuresTab" aria-pressed="true" class="active" onclick="styleTab(false)">Appearance</button><button id="outfitTab" aria-pressed="false" onclick="styleTab(true)">Outfit colors</button></div>'
 show('Customize',name+preview+tabs+'<div id="featuresList" class="wardrobe">'+styles+picker('tint','Hair color',draft.tint)+'</div><div hidden id="outfitList" class="wardrobe dyeGrid">'+colors+'</div>',
 first?btn('Begin training','lessonStart()'):btn('Save look','saveLook()')+btn('Cancel','character()',''),first?'Welcome to Realmwalker':'Appearance')
}
function styleTab(outfit){
 $('featuresList').hidden=outfit
 $('outfitList').hidden=!outfit
 for(const [id,active] of [['featuresTab',!outfit],['outfitTab',outfit]]){
  $(id).classList.toggle('active',active)
  $(id).setAttribute('aria-pressed',String(active))
 }
 dyeView(!outfit,false)
}
function setGearView(worn){
 previewGear=!!worn
 if($('gearMode'))$('gearMode').textContent=previewGear?'Hide gear':'Show gear'
}
function dyeView(face,gear){
 const canvas=$('modelPreview')
 if(canvas?.dataset)canvas.dataset.focus=face?'face':'full'
 $('faceMode').textContent=face?'Show full body':'Show face'
 setGearView(gear)
}
function toggleFace(button){
 const canvas=$('modelPreview')
 if(!canvas)return
 const full=canvas.dataset.focus==='face'
 canvas.dataset.focus=full?'full':'face'
 button.textContent=full?'Show face':'Show full body'
}
function dress(k,v){
 if(draft&&k==='tint'&&validDye(v)){draft.tint=v;dyeView(true,false);return}
 if(draft&&Object.prototype.hasOwnProperty.call(outfitDefaults(),k)&&validDye(v)){
  draft.colors[k]=v
  const head=k==='helm'||classHats.includes(k)
  dyeView(head,head||k==='armor')
  return
 }
 if(!draft||!styleOptions[k]?.includes(v))return
 draft[k]=v
 if(k==='cut'||k==='beard')dyeView(true,false)
 if(k==='gender')$('beardField').hidden=v!=='Male'
}
function saveLook(){if(!draft)return;s.look={...draft};draft=null;draw();character()}
function meetRowan(){
 enterMenu('meetRowan',meetRowan)
 if(!classQuest())return character()
 show('Choose your class','<div class="mentorScene"><canvas id="mentorFace" width="420" height="420"></canvas></div><div class="speech"><strong>Rowan · Trailkeeper</strong><p>“You’ve grown strong, traveler. You’re ready to choose your class. Will you walk the path of the Warrior, the Mage, the Archer, or the Priest?”</p><p>“Your first choice keeps your training. You can change classes anytime from Character, but each switch sells your old class gear and resets Combat to level 1.”</p></div>',btn('See the classes','classes()')+btn('Later','hide()',''),'Combat 5 · Quest')
}
function classes(){
 enterMenu('classes',classes)
 if(!s.role&&!classQuest())return character()
 show(s.role?'Change class':'Choose your class','<p>'+(s.role?'Switching sells your current class gear and resets Combat to level 1. Review the sale before confirming.':'Your first choice keeps all Combat XP.')+'</p>'+Object.entries(paths).map(([role,[icon,desc,hit,special,cost]])=>row(icon,role,hit+' · '+special+' ('+cost+' MP)<br>'+desc+(!s.role&&s.welcome!=='claimed'?'<br>Includes '+items[classWeapons[role]][1]:' '),btn(s.role===role?'Current':'Select',"confirmRole('"+role+"')",'buy',s.role===role))).join(''),btn('Back',s.role?'character()':'meetRowan()',''),'Class training')
}
// Equipped gear is part of the backpack count. Only overflow is stored separately.
function classSale(next){
 const lines=[]
 let count=0,total=0
 for(const [k,[icon,name,price]] of Object.entries(items)){
  if(k!==classWeapons[s.role]&&k!==lessonHat()&&hatClass[k]!==s.role&&regalia[k]?.role!==s.role)continue
  const held=s.held[k]||0,qty=(s[k]||0)+held
  if(!qty)continue
  const value=qty*(k==='helm'?20:price)
  lines.push({k,icon,name,qty,value,held,equipped:worn(k)})
  count+=qty;total+=value
 }
 return {from:s.role,next,xp:s.combat,lines,count,total}
}
function confirmRole(role,changed=false){
 if(!Object.hasOwn(paths,role)||s.role===role||(!s.role&&!classQuest()))return
 enterMenu('confirmRole',()=>confirmRole(role))
 const cancel=btn('Cancel','classes()','')
 if(!s.role){
  const detail='Your first choice keeps Combat at level '+lvl(s.combat)+'. Later class changes sell your outgoing class gear and reset Combat to level 1.'
  return show('Become a '+role+'?',art(paths[role][0],'large')+'<p>'+detail+'</p>'+(s.welcome!=='claimed'?'<p>Starter weapon · '+items[classWeapons[role]][1]+'</p>':''),btn('Choose '+role,"chooseRole('"+role+"')")+cancel,'Class training')
 }
 const sale=classSale(role)
 menuTrail.at(-1).sale=sale
 const warning=notice('Combat resets from level '+lvl(s.combat)+' to level 1. You lose all '+s.combat.toLocaleString()+' Combat XP. This cannot be undone.')
 const summary=sale.count?'All '+s.role+' gear listed below will be sold for <strong>'+gold(sale.total)+'</strong>.':'You have no '+s.role+' gear to sell. You will receive 0 g.'
 const list=sale.lines.map(x=>row(x.icon,x.name+' × '+x.qty,(x.equipped?'Equipped · ':'')+(x.held?x.held+' held · ':'')+gold(x.value/x.qty)+' each','<strong>+'+gold(x.value)+'</strong>')).join('')
 const detail=(changed?notice('Your gear or Combat XP changed. Review the updated totals.'):'')+warning+'<p>'+summary+'</p>'+list+
  '<p>Your character level, other skills and unlisted items stay the same.</p><p><strong>Gold · '+gold(s.gold)+' → '+gold(s.gold+sale.total)+'</strong></p>'
 const action=sale.count?'Sell for '+gold(sale.total)+' & reset Combat':'Reset Combat & switch'
 show(s.role+' → '+role,detail,btn(action,"chooseRole('"+role+"')")+cancel,'Final confirmation')
}
function chooseRole(role){
 if(!Object.hasOwn(paths,role)||s.role===role||(!s.role&&!classQuest()))return
 const first=!s.role
 let receipt=''
 if(!first){
  const menu=menuTrail.at(-1)
  if(menu?.key!=='confirmRole'||menu.sale?.next!==role||!$(visit?.menu?'innTrade':'sheet').open)return
  const sale=classSale(role)
  if(JSON.stringify(menu.sale)!==JSON.stringify(sale))return confirmRole(role,true)
  delete menu.sale
  for(const {k} of sale.lines){
   if(s.weapon===k)s.weapon=''
   if(s.head===k||(s.head===1&&k==='helm'))s.head=0
   s[k]=0
   delete s.held[k]
  }
  s.gold+=sale.total
  s.pastCombat+=s.combat;s.combat=0
  receipt=notice('Combat reset to level 1.'+(sale.count?' Sold '+sale.count+' '+sale.from+' item'+(sale.count===1?'':'s')+' for '+gold(sale.total)+'.':''))
 }
 sound('victory');s.role=role;checkHeadgear()
 while(['meetRowan','classes','confirmRole'].includes(menuTrail[menuTrail.length-1]?.key))menuTrail.pop()
 enterMenu('classResult',character)
 const reward=first&&grantClassWeapon()
 if(s.lesson==='class')s.lesson='weapon'
 if(s.foe){s.foe.guard=false;s.foe.shots=0}
 draw()
 show(role,receipt+art(paths[role][0],'large')+(reward?'<p>'+items[reward][1]+(s.weapon===reward?' equipped':' in your backpack')+'</p>':'')+'<p>'+paths[role][1]+'</p><p>Combat level '+lvl(s.combat)+'</p>',btn('Continue','hide()'),first?'Quest complete · Choose your class':'Class changed')
}
function abilityArt(role){
 if(role==='Priest')return art(83)
 if(role==='Taunt')return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#772114"/><path d="M8 15L32 5 56 15Q55 47 32 59Q9 47 8 15Z" fill="#c5421a" stroke="#f8cc6d" stroke-width="4"/><path fill="#fff3c5" d="M27 15H37L35 36H29ZM28 40H36V48H28Z"/></svg>'
 const volley=role==='Archer',star=role==='Mage',slam=role==='Warrior'
 const color=volley?'#23c59a':star?'#9851ed':slam?'#ee7025':'#3879cb'
 const arrow='<path fill="#fffbdc" stroke="#1a4041" stroke-width="1" d="M0 -27L8 -9 2 -12 2 14 6 18 6 27 0 23 -6 27 -6 18 -2 14 -2 -12 -8 -9Z"/><path fill="#ffc559" d="M0 -24V21L5 24V18L1 14V-14L6 -11Z"/>'
 const shield='<path d="M32 6Q45 14 54 13C54 34 51 44 32 57C13 44 10 34 10 13Q19 14 32 6Z" fill="#ffe29a" stroke="#422916" stroke-width="2"/><path d="M32 11L49 17Q49 39 32 51Q15 39 15 17Z" fill="'+(slam?'#972b21':'#214474')+'"/><path d="M32 11V51Q49 39 49 17Z" fill="#ffffff38"/><path d="M32 16L36 25 44 28 36 32 32 44 28 32 20 28 28 25Z" fill="#ffedb6"/>'
 const figure=volley?[-1,1,0].map(i=>'<g transform="translate('+(32+i*14)+' '+(i?35:29)+') rotate('+i*22+') scale('+(i?.85:1)+')">'+arrow+'</g>').join(''):
 star?'<path d="M59 3L33 42 13 52 20 31Z" fill="#ac90ff"/><path d="M54 8L24 41 10 44Z" fill="#eee7ff"/><path d="M20 20L25 34 40 40 25 44 20 60 16 45 2 40 15 35Z M43 6L45 13 52 15 45 17 43 24 41 17 34 15 41 13Z" fill="#fff6cd"/>':
 slam?'<path d="M0 13L20 24 6 3 34 20 52 1 45 28 64 17 49 43 61 59 21 47 0 61 10 33Z" fill="#ffb447"/><g transform="translate(8 0) rotate(14 32 32) scale(.9)">'+shield+'</g>':shield
 return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="glint'+role+'"><stop stop-color="'+color+'"/><stop offset="1" stop-color="#080f20"/></radialGradient></defs><rect width="64" height="64" fill="url(#glint'+role+')"/>'+figure+'</svg>'
}
function combatSlot(role,action,label,cost,desc,locked){
 const info=label+' · '+cost+' MP'
 return `<button class="abilityKey" data-move="${action}" aria-label="${info}. ${desc}" aria-disabled="${locked}" data-title="${info}" data-info="${desc}"><span>${abilityArt(role)}${cost?'<b>'+cost+'</b>':''}</span>${label}</button>`
}
function moves(f){
 if(f.training)return '<div class="tapHint">Tap anywhere to attack</div>'
 const role=paths[s.role]
 const desc={Archer:synergy()>=6?'Rain five arrows down':'Rain three arrows down',Mage:'Call down a falling star',Warrior:'Slam the enemy with your shield'}
 const cost=spellCost(s.role,synergy())
 const special=s.role==='Priest'?combatSlot('Priest',3,'Heal',cost,'Restore '+(synergy()>=2?33:30)+'% HP to yourself or a living ally.',s.mana<cost||!(party?party.members.some(hurt):s.hp<maxHP())):role?combatSlot(s.role,3,role[3],cost,desc[s.role]+' for '+(s.role==='Archer'&&synergy()>=6?240:Math.round(role[5]*100))+'% of normal damage.'+(s.mana<cost?' Not enough mana.':''),s.mana<cost):''
 const taunt=party&&s.role==='Warrior'?combatSlot('Taunt',4,'Taunt',10,'Draw the next boss strike, reducing it by 30%. Deal '+(synergy()>=6?130:65)+'% attack damage.',s.mana<10):''
 const wait=braceWait(f)
 const brace=combatSlot('Brace',1,wait&&!f.guard?'Brace · '+wait:'Brace',0,(f.boss?'Halve the next hit and double your attack. Once per three boss attacks.':'Block this turn and double your next attack.')+(f.guard?' Already braced.':wait?' Ready in '+wait+' boss '+(wait===1?'attack.':'attacks.'):''),!!f.guard||wait>0)
 const supplies=Object.entries(restores).filter(([k])=>s[k]>0).map(([k,n])=>{
  const [icon,label]=items[k],mana=k==='ether',full=mana?s.mana>=100:s.hp>=maxHP()
  const info='Restores '+n+(mana?' MP.':' HP.')+(full?' Already full.':'')
  return `<button class="quickUse" data-use="${k}" data-title="${label} × ${s[k]}" data-info="${info}" aria-label="${label} × ${s[k]}. ${info}" aria-disabled="${full}">${art(icon)}<b>${s[k]}</b></button>`
 }).join('')
 return '<div class="actionBar">'+special+taunt+brace+'</div>'+(supplies?'<div id="quickItems" aria-label="Combat supplies">'+supplies+'</div>':'')
}
function bindCombatKey(button,tip){
 let timer,pointer,x,y,skip=false
 const clear=()=>{clearTimeout(timer);pointer=null}
 const inspect=()=>{
  if(!button.isConnected)return
  tip.innerHTML='<strong>'+button.dataset.title+'</strong>'+button.dataset.info
  tip.hidden=false
 }
 button.oncontextmenu=e=>e.preventDefault()
 button.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return
  clear();skip=false;tip.hidden=true
  pointer=e.pointerId;x=e.clientX;y=e.clientY
  button.setPointerCapture?.(pointer)
  timer=setTimeout(()=>{skip=true;inspect()},450)
 }
 button.onpointermove=e=>{
  if(pointer===e.pointerId&&Math.hypot(e.clientX-x,e.clientY-y)>9){skip=true;clear()}
 }
 button.onpointercancel=()=>{skip=true;clear()}
 button.onpointerup=button.onlostpointercapture=clear
 button.onkeydown=e=>{
  if(e.key==='Escape')tip.hidden=true
  if(e.key==='?'){e.preventDefault();inspect()}
 }
 button.onclick=e=>{
  e.stopPropagation();clear()
  if(skip&&e.detail!==0){skip=false;return}
  skip=false
  if(button.getAttribute('aria-disabled')==='true')return inspect()
  tip.hidden=true
  const f=s.foe,view=$('arena')||$('enemyHP')
  if(!f||f.training||!view||view.dataset.motion)return
  if(button.dataset.use)recover(button.dataset.use,true)
  else playMove(Number(button.dataset.move))
 }
}
function bindCombatBar(scroll){
 const tip=$('combatTip'),strip=$('quickItems')
 if(strip)strip.scrollLeft=scroll
 for(const button of document.querySelectorAll('#commands [data-move],#commands [data-use]'))bindCombatKey(button,tip)
 if(tip)tip.onclick=()=>{tip.hidden=true}
}

const period=7200000
const cycle=()=>Math.floor(Date.now()/period)
function hash(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);h=Math.imul(h^(h>>>16),2246822507);return (h^(h>>>13))>>>0}
const names=['Goblin','Wolf','Highwayman','Tavern','Dragon','Werewolf','Demon']
const testBossIcons=new Map([['test-dragon',8],['test-werewolf',9],['test-demon',10]])
function bossFor(id){
 if(id==='test-inn')return null
 const slot=cycle(),seed=id+'/'+slot
 const fixed=testBossIcons.get(id)
 if(s.wins[id]===slot||(!fixed&&hash(seed)%4!==0))return null
 const icon=fixed??(8+hash(seed+'type')%3)
 return {name:names[icon-4],icon,level:25+hash(seed+'level')%76,slot,id,boss:true}
}
const validFix=()=>live()&&lastFix>0&&accuracyM<=25&&Date.now()-lastFix<90000
const inReach=o=>o.training?o.kind===s.lesson:validFix()&&window.realm.range(o)<=65
function siteName(o){return o.kind==='camp'?'Your campfire': o.kind==='tree'?treeNames[nodeTier(o)]:o.kind==='rock'?oreNames[nodeTier(o)]+' outcrop': o.kind==='inn'?'The Golden Stag':o.kind==='fish'?'Fishing waters':'Enchanted forest'}
let siteList=[]
function onSites(list,scouting){
 if(s.lesson)return
 if(scouting||!validFix()||document.hidden)return
 const inn=list.find(o=>o.kind==='inn'&&!o.test&&inReach(o))
 if(!inn){if(!list.some(o=>o.id===arrival&&window.realm.range(o)<85))arrival='';return}
 if(list.some(o=>o.id===arrival&&window.realm.range(o)<85)||$('sheet').open||engaged())return
 arrival=inn.id
 visitSite(inn)
}
function nearbyPanel(){
 enterMenu('nearbyPanel',nearbyPanel)
 siteList=window.realm.sites().filter(o=>o.kind!=='camp').sort((a,b)=>Number(!!b.test)-Number(!!a.test)||window.realm.range(a)-window.realm.range(b)).slice(0,10)
 if(currentCamp()&&lastFix)siteList.unshift(camp)
 const setup=currentCamp()&&lastFix?'':row(29,'Camping',s.bigLogs+' / 10 Big Logs',btn('Set up','campPanel()','buy'))
 const list=siteList.map((o,i)=>{
  const boss=o.kind==='inn'&&bossFor(o.id)
  const label=boss?boss.name+' · Lv '+boss.level:siteName(o)
  const detail=Math.round(window.realm.range(o))+' m'+(o.label?' · '+esc(o.label):'')
  const actions=btn('View','focusSite('+i+',false)','buy')+btn('Track','focusSite('+i+',true)','buy')
  const access=inReach(o)||o.kind==='camp'?btn('Open','visitSite(siteList['+i+'])','buy'):''
  return row(o.kind==='camp'?29:o.kind==='rock'?(nodeTier(o)?50+o.tier:28):o.kind==='tree'?(nodeTier(o)?55+o.tier:23):boss?boss.icon:o.kind==='inn'?7:o.kind==='fish'?12:11,label,detail,'<span class="directions">'+actions+access+'</span>')
 }).join('')
 show('Nearby',(s.foe?btn(s.foe.name+' · Lv '+s.foe.level,'battle()'):'')+setup+(list||'<p>Explore to discover shops, parks and water.</p>')+'<em>Turquoise trails follow mapped streets toward the destination. Use public paths and check crossings. A bearing alone shows direction.</em>',btn('Map guide','mapInfo()'),'Within the map area')
}
function focusSite(i,track){
 const o=siteList[i]
 if(!o||!lastFix)return nearbyPanel()
 const boss=o.kind==='inn'&&bossFor(o.id)
 hide()
 window.realm.mark(o,boss?boss.name:siteName(o),track)
}
function openTrail(){
 const o=window.realm.targetHere()
 if(!o)return window.realm.stopTrack()
 if(inReach(o))return visitSite(o)
 window.realm.mark(o,siteName(o),false)
}
function visitSite(o,msg=''){
 if(o.kind==='camp')return campPanel()
 active=o
 if(o.kind==='tree'||o.kind==='rock'||(['forest','fish'].includes(o.kind)&&inReach(o)))return zoomNode(o)
 enterMenu('site',()=>visitSite(o))
 const boss=o.kind==='inn'&&bossFor(o.id)
 const near=inReach(o)
 const detail=near?'Within reach':!validFix()?'Waiting for precise GPS':'Within 65 m to interact · '+Math.round(window.realm.range(o))+' m away'
 const label=esc(o.label||siteName(o))
 if(boss){
  const mins=Math.max(1,Math.ceil(((boss.slot+1)*period-Date.now())/60000))
  return show(boss.name+' · Lv '+boss.level,(window.realm.model?'<canvas class="bossView" width="420" height="420" data-kind="'+boss.icon+'"></canvas>':art(boss.icon,'large'))+'<p>'+label+'<br>'+detail+'<br>Combat Lv '+lvl(s.combat)+(incomingDamage({...boss,turn:0,guard:true})>=maxHP()?' · Lethal even with Brace':bossGap(boss)?' · Boss hits harder and resists damage':'')+'<br>Every third attack · '+bossMoves[boss.icon]+'<br>Boss departs in '+mins+' min</p>'+notice(msg),btn('Challenge','challenge()','primary',!near||engaged())+(engaged()?btn('Current encounter','battle()',''):''),'Tavern siege')
 }
 if(o.testBoss)return show('Boss defeated','<p>Returns at the next two-hour rotation.</p>',btn('Nearby','nearbyPanel()'))
 if(o.kind==='inn'){
  if(near){arrival=o.id;return innView(o)}
  return show('The Golden Stag',art(7,'large')+'<p>'+label+' · '+detail+'</p>',btn('Close','hide()'),'Wayside tavern')
 }
 const fish=o.kind==='fish'
 show(siteName(o),art(fish?12:11,'large')+notice(msg)+'<p>'+detail+'<br>Stay on a public path to gather.</p>',btn(fish?'Cast line':'Chop oak','gather()','primary',!near)+btn('Backpack',"panel('bag')",''),fish?'Fishing':'Woodcutting')
}
const testPools={}
window.poolRecord=o=>(o.test?testPools:s.pools)?.[o.id||'water']
function retiredPool(o){
 const stock=window.poolRecord(o)
 if(!stock)return false
 return !stock.left&&Date.now()<stock.refill||stock.point&&(stock.point.gx!==o.gx||stock.point.gy!==o.gy)
}
// Wake the map when a school returns even if the player stands still.
const poolTimers=new Map()
function wakePool(id,at){
 clearTimeout(poolTimers.get(id))
 poolTimers.set(id,setTimeout(()=>{
  poolTimers.delete(id)
  window.realm.repaint()
 },Math.max(0,at-Date.now())))
}
for(const [id,pool] of Object.entries(s.pools||{}))if(pool.refill>Date.now())wakePool(id,pool.refill)
function fishingStock(o){
 const pools=o.test?testPools:(s.pools??={})
 const id=o.id||'water'
 let stock=pools[id]
 if(!stock||(!stock.left&&Date.now()>=stock.refill)){
  const size=1+Math.floor(Math.random()*5)
  stock=pools[id]={size,left:size,point:stock?.point}
  if(!o.test)draw()
 }
 return stock
}
function fishingPhase(h,phase,note){
 if(phase==='waiting')sound('cast')
 if(phase==='bite')sound('bite')
 if(phase==='reeling')sound('reel')
 h.phase=phase;h.busy=phase==='waiting'||phase==='reeling'||phase==='empty'
 const a=$('arena'),button=$('workAction'),stock=h.stock
 if(a?.dataset){
  a.dataset.phase=phase
  a.dataset.types=stock.types.join('')
  a.dataset.stock=String(stock.left)
  a.dataset.at=performance.now()
 }
 button.disabled=h.busy
 button.classList.toggle('bite',phase==='bite')
 button.textContent={idle:stock.left===stock.size?'Cast line':'Cast again',waiting:'Waiting for a bite…',bite:'Reel in!',reeling:'Reeling in…',empty:'No fish left'}[phase]
 $('workNote').textContent=note
 $('workCount').textContent=stock.left+' fish left · '+catches.reduce((n,k)=>n+s[k],0)+' raw in bag'
 $('workBar').style.width=100*stock.left/stock.size+'%'
}
function gather(){
 const h=harvest
 if(!h?.fish||h.busy||!h.stock.left||!$('sheet').open)return
 if(!inReach(h.o))return visitSite(h.o)
 if(h.phase==='idle'){
  fishingPhase(h,'waiting','Watch for the green bobber')
  setTimeout(()=>{
   if(h!==harvest||!$('sheet').open||h.phase!=='waiting')return
   if(!inReach(h.o))return visitSite(h.o)
   fishingPhase(h,'bite','A bite! Tap to pull it in')
  },2000+Math.floor(Math.random()*3001))
  return
 }
 if(h.phase!=='bite')return
 h.stock.left--
 if(h.o.training)s.lesson=s.tally.timber?'rock':'tree'
 else if(!h.stock.left){
  h.stock.refill=Date.now()+300000
  h.stock.point=window.realm.drainFishingSpot?.(h.o)
  wakePool(h.o.id,h.stock.refill)
 }
 const tier=h.stock.types[h.stock.left],key=catches[tier]
 giveItem(key,1);progress('angler',1);const xp=gain('fishing',fishXP[tier]);draw()
 fishingPhase(h,'reeling','On the hook!')
 setTimeout(()=>{
  if(h!==harvest||!$('sheet').open)return
  fishingPhase(h,h.stock.left?'idle':'empty','+1 '+items[key][1]+' · +'+xp+' XP'+newResource('fishing',xp))
  if(!h.stock.left)setTimeout(()=>{if(h===harvest&&$('sheet').open)hide()},1550)
 },1150)
}
let portalSearch=null
const portalRadius=16093.44
function portalOpen(p){
 return !!p&&portalSearch===p&&$('sheet').open&&!!document.querySelector?.('#portalResults')
}
function portalRemaining(p){
 const sec=Math.max(0,Math.ceil(((p.slot+1)*period-Date.now())/1000))
 return Math.floor(sec/3600)+'h '+String(Math.floor(sec/60)%60).padStart(2,'0')+'m '+String(sec%60).padStart(2,'0')+'s'
}
function portalList(msg=''){
 enterMenu('portal',()=>portalList())
 const p=portalSearch={slot:cycle(),sites:new Map()}
 show('Boss portals',notice(msg)+'<p>Within 10 miles · '+s.portalScroll+' scrolls</p><em>One scroll is spent when the battle starts.</em><div id="portalStatus" role="status"></div><div id="portalResults"></div>',btn('Search again','portalList()',''),'Boss Portal Scroll')
 const status=$('portalStatus')
 if(!s.portalScroll||!validFix()||engaged()){
  status.textContent=!s.portalScroll?'No scrolls left.':engaged()?'Finish your current encounter first.':'Waiting for precise GPS. Try again with a fresh fix.'
  return
 }
 const alive=()=>portalOpen(p)&&cycle()===p.slot
 const results=(sites,done,total,missed)=>{
  if(!alive())return
  const list=sites.filter(o=>window.realm.range(o)<=portalRadius&&bossFor(o.id)).sort((a,b)=>window.realm.range(a)-window.realm.range(b))
  p.sites=new Map(list.map(o=>[o.id,o]))
  status.textContent=list.length+' bosses · '+(done<total?'Searching '+Math.round(done/total*100)+'%':missed?'Partial coverage · retry for missing areas':'Search complete')
  $('portalResults').innerHTML=list.map(o=>{
   const b=bossFor(o.id)
   return row(b.icon,b.name+' · Lv '+b.level,esc(o.label||'The Golden Stag')+' · '+(window.realm.range(o)/1609.344).toFixed(2)+' mi<br><span class="siegeTime">'+portalRemaining(p)+'</span> left',btn('View',"portalPreview('"+o.id+"')",'buy'))
  }).join('')
 }
 window.realm.portalSites(alive,results).catch(()=>{if(alive())status.textContent='Map unavailable. Try again once the map loads.'})
}
setInterval(()=>{
 const p=portalSearch
 if(!p||document.hidden||!$('sheet').open)return
 if(cycle()!==p.slot&&portalOpen(p))return portalList('A new siege has begun.')
 document.querySelectorAll('.siegeTime').forEach(el=>el.textContent=portalRemaining(p))
},1000)
function portalTarget(id){
 const p=portalSearch,o=p?.sites.get(id)
 if(!o||p.slot!==cycle()||!validFix()||!s.portalScroll||engaged()||!(window.realm.range(o)<=portalRadius))return null
 return bossFor(id)
}
function portalPreview(id){
 const b=portalTarget(id)
 if(!b)return portalList('That portal is unavailable. Your scroll is safe.')
 portalSearch.selected=id
 enterMenu('portalPreview',()=>portalPreview(id))
 show(b.name+' · Lv '+b.level,art(b.icon,'large')+'<p>'+esc(portalSearch.sites.get(id).label||'The Golden Stag')+'<br><span class="siegeTime">'+portalRemaining(portalSearch)+'</span> left · '+bossMoves[b.icon]+'</p>'+notice(incomingDamage({...b,turn:0,guard:true})>=maxHP()?'Lethal even with Brace':'Combat Lv '+lvl(s.combat))+'<p>Retreating will not return the scroll.</p>',btn('Join lobby · 1 scroll',"enterPortal('"+id+"')")+btn('Back','portalList()',''),'Remote encounter')
}
function enterPortal(id){
 if(!portalSearch||portalSearch.selected!==id)return
 const boss=portalTarget(id)
 if(!boss)return portalList('This fight is unavailable. No scroll spent.')
 portalSearch=null
 if(visit?.menu)closeInnTrade()
 hide()
 openParty(boss,true)
}

// Five-seat parties. The host sends turn decisions, never a new balance, loot or HP value.
let party=null
const partySize=5,waitMs=120000,moveMs=10000
function ownMember(id){
 return {id,role:s.role||'Adventurer',level:lvl(s.combat),max:maxHP(),hp:s.hp,mp:s.mana,def:armor(),power:attackPower({boss:true}),bonus:synergy(),weapon:weaponMotion()||'punch',ready:false}
}
function memberName(m){
 return m.id===party.self?'You':m.id==='tank'?'Bram':m.id==='caster'?'Lyra':'Player '+(party.members.indexOf(m)+1)
}
function fillParty(p){
 const humans=p.members.filter(m=>!m.bot),host=humans[0]
 p.members=humans.concat(['Warrior','Mage'].slice(0,partySize-humans.length).map((role,i)=>{
  const hp=Math.round(host.max*(i?.92:1.42))
  return {role,level:host.level,max:hp,hp,mp:100,power:Math.round(host.power*(i?.86:.63)),def:i?0:12,weapon:i?'staff':'sword',id:i?'caster':'tank',ready:host.ready,bot:true}
 }))
}
function openParty(boss,remote){
 if(party||engaged()||!boss)return
 clearTrail()
 party={boss,remote,phase:'lobby',until:Date.now()+waitMs,members:[ownMember('host')],self:'host',links:new Map(),message:''}
 fillParty(party);lobbyView()
}
function lobbyView(){
 const p=party,me=p.members.find(m=>m.id===p.self)
 const slots=Array.from({length:partySize},(_,i)=>{
  const m=p.members[i]
  if(!m)return '<div class="seat emptySeat">◆ &nbsp; Open seat</div>'
  const role=partyRole(m)
  return '<div class="seat">'+art(paths[m.role]?.[0]||20)+'<div><strong>'+memberName(m)+' · '+m.role+'</strong><em>Lv '+m.level+' · '+role+(m.bot?' · Bot':'')+'</em></div><b>'+(m.ready?'Ready':'Waiting')+'</b></div>'
 }).join('')
 const net=p.code?'<strong class="invite">Party code · '+p.code+'</strong>':p.connecting?'Connecting…':p.self==='host'&&!p.peer?'<details class="share"><summary>Invite or join friends</summary><em>Use the same boss. Direct WebRTC shares network addresses and combat stats with party members. PeerJS connects the group. Only play with people you trust.</em>'+btn('Host online','connectParty()','')+'<input id="inviteCode" maxlength="8" placeholder="Code" aria-label="Party code" autocapitalize="characters">'+btn('Join','connectParty(true)','')+'</details>':''
 show(p.boss.name+' · Lv '+p.boss.level,'<div class="lobby"><div id="partyClock"></div>'+slots+'<div class="partyNote">'+(p.remote?'1 scroll spent at battle start · ':'')+'Ready together or start at zero. Each turn lasts 10s. Timeout uses a basic attack.</div>'+net+notice(p.message)+'</div>',btn(me?.ready?'Ready ✓':'Ready up','partyReady()','primary',!!me?.ready||p.connecting)+btn('Leave','leaveParty()',''),'Boss lobby · '+p.members.length+' / 5')
 partyClock()
}
function leaveParty(reason=''){
 const p=party
 if(!p)return
 party=null
 if(p.peer)p.peer.destroy()
 if(p.phase!=='lobby'){s.foe=null;if(s.hp<=0)s.hp=Math.ceil(maxHP()/2);draw();window.realm.repaint()}
 hide()
 if(reason)show('Party ended',notice(reason),btn('Continue','hide()'))
}
function partyReady(){
 const p=party
 if(p?.phase!=='lobby'||p.connecting)return
 if(p.self!=='host')return partySend(p.host,{type:'ready'})
 markReady(p,p.self)
}
function markReady(p,id){
 if(p.phase!=='lobby')return
 const m=p.members.find(a=>a.id===id)
 if(!m)return
 m.ready=true;fillParty(p);syncLobby(p)
 if(p.members.every(a=>a.ready))startParty(p)
}
function startParty(p){
 if(p!==party||p.phase!=='lobby')return
 const boss=bossFor(p.boss.id)
 if(!boss||p.boss.slot!==cycle()||p.remote&&!s.portalScroll)return leaveParty('This encounter expired. No scroll spent.')
 if(p.self==='host'){p.connecting=false;broadcast(p,{type:'start'})}
 p.phase='turn';p.index=0;p.turn=0;p.seq=0;p.note='';p.until=Date.now()+moveMs
 if(p.remote)s.portalScroll--
 p.members.forEach(m=>{m.shots=0;m.braceAt=0;m.guard=false})
 const total=Math.round(bossHealth(boss.level)*(1+.48*(p.members.length-1)))
 s.foe={...boss,max:total,hp:total,engaged:true,partyBattle:true,remote:p.remote,turn:0}
 draw();sound('boss');partyView()
}
function partyTarget(p){
 const alive=p.members.filter(m=>m.hp>0)
 return alive.find(m=>m.id===p.taunt)||alive.find(m=>m.role==='Warrior')||alive[0]
}
function partyHit(m,p){
 const f=p.boss,gap=Math.max(0,f.level-m.level)
 const raw=Math.max(1,Math.round(14+f.level*1.6+gap*(1.8+.16*gap+.014*f.level)-m.def-(m.role==='Warrior'?3:0)))*(p.turn%3===2?2:1)
 const focused=partyTarget(p)===m
 return Math.ceil(raw*(focused?(p.taunt===m.id?.7:1):.18)*(m.guard?.5:1))
}
function partyPower(m,a,p){
 const gap=Math.max(0,p.boss.level-m.level),resistance=1+.045*gap+.003*gap*gap
 const crit=m.role==='Archer'&&m.shots%3===2
 const mult=a===4?(m.bonus>=6?1.3:.65):spellMultiplier(m.role,m.bonus,m.shots,a)
 return Math.max(1,Math.round(m.power*mult*(crit?2:1)*(m.guard?2:1)/resistance))
}
function spellCost(role,n){
 return (paths[role]?.[4]||0)*(n>=4&&['Mage','Priest'].includes(role)?.8:1)
}
function spellMultiplier(role,n,shots,a){
 const third=shots%3===2
 let mult=a===3?paths[role][5]:1
 if(role==='Archer'){
  if(n>=6&&a===3)mult=2.4
  if(n>=4&&third)mult+=.15
 }
 if(role==='Mage'&&n>=6&&third)mult+=1
 return mult
}
function partyRole(m){return m.role==='Priest'?'Healer':m.role==='Warrior'?'Tank':'Damage'}
function hurt(m){return !!m&&m.hp>0&&m.hp<m.max}
function healAmount(max,n){return Math.ceil(max*(n>=2?.33:.30))}
function healChoices(p){
 return '<div id="healChoices"><section><strong>Heal · Choose an ally</strong>'+p.members.map((x,i)=>
  '<button onclick="submitParty('+(10+i)+')" '+(hurt(x)?'':'disabled')+'><canvas width="112" height="112" class="healFace" data-member="'+i+'"></canvas><span>'+memberName(x)+' · '+x.role+'<small>'+partyRole(x)+' · '+x.hp+' / '+x.max+' HP</small>'+bar(x.hp,x.max)+'</span><b>'+(hurt(x)?'+'+Math.min(x.max-x.hp,healAmount(x.max,synergy())):x.hp?'Full':'Down')+'</b></button>'
 ).join('')+'<button onclick="this.closest(\'#healChoices\').remove()">Cancel</button></section></div>'
}
function priestHeal(){
 const f=s.foe,n=synergy(),cost=spellCost('Priest',n)
 if(!f||f.training||s.mana<cost||s.hp<=0||$('arena')?.dataset.motion)return
 if(party){
  const p=party
  if(p.phase!=='turn'||p.members[p.index]?.id!==p.self||!p.members.some(hurt)||document.querySelector('#healChoices'))return
  $('content').insertAdjacentHTML('beforeend',healChoices(p))
  return
 }
 const gain=Math.min(maxHP()-s.hp,healAmount(maxHP(),n))
 if(gain<=0)return
 s.hp+=gain;s.mana-=cost-(n>=6?10:0)
 progress('spell');sound('heal');draw();battle('Heal · +'+gain+' HP')
 $('heroStats')?.animate?.([{filter:'drop-shadow(0 0 16px #64ff95)'},{filter:'none'}],750)
}
function legalPartyMove(m,a,p){
 if(!m||m.hp<=0)return false
 if(Number.isInteger(a)&&a>=10)return m.role==='Priest'&&m.mp>=spellCost(m.role,m.bonus)&&hurt(p.members[a-10])
 if(typeof a==='string')return Object.hasOwn(restores,a)&&(a==='ether'?m.mp<100:m.hp<m.max)
 return a===0||a===1&&p.turn>=m.braceAt||a===3&&m.role!=='Priest'&&!!paths[m.role]&&m.mp>=spellCost(m.role,m.bonus)||a===4&&m.role==='Warrior'&&m.mp>=10
}
function submitParty(a){
 const p=party,m=p?.members[p.index]
 if(p?.phase!=='turn'||p.self!==m?.id||Date.now()>=p.until||!legalPartyMove(m,a,p)||typeof a==='string'&&!s[a])return
 if(p.self==='host')hostAction(p,a)
 else {p.requested=a;partySend(p.host,{type:'move',seq:p.seq,a})}
}
function hostAction(p,a){
 if(p.phase!=='turn'||p.self!=='host')return
 if(p.index<p.members.length&&!legalPartyMove(p.members[p.index],a,p))return
 broadcast(p,{type:'act',seq:p.seq,a})
 resolveParty(p,a)
}
function resolveParty(p,a){
 const f=s.foe,m=p.members[p.index],boss=!m
 if(p.phase!=='turn'||!f||m&&!legalPartyMove(m,a,p))return
 if(m?.id===p.self&&p.self!=='host'&&a!==0&&a!==p.requested)return leaveParty('The turn could not be verified.')
 p.requested=null
 const actor=p.index
 let motion='',power=0,delay=950,losses=[],target=-1,special=''
 p.phase='acting'
 if(boss){
  target=p.members.indexOf(partyTarget(p))
  special=bossMove(f)
  losses=p.members.map(x=>x.hp>0?Math.min(x.hp,partyHit(x,p)):0)
  power=Math.min(f.hp,p.members.reduce((sum,x,i)=>sum+(x.role==='Warrior'&&x.bonus>=4?Math.floor(losses[i]*.1):0),0))
  p.members.forEach((x,i)=>{x.hp-=losses[i];x.guard=false})
  p.note=(special||'Boss strike')+' · '+memberName(p.members[target])+' −'+losses[target]
  motion='counter';delay=special?1780:1190
  if(special&&f.icon===9)for(const {at} of bossHits(f))sound('rake',(at-55)/1000)
  else sound(special?f.icon===8?'inferno':'flamebolt':'counter',.55)
 }else if(Number.isInteger(a)&&a>=10){
  target=a-10
  const ally=p.members[target],gain=Math.min(ally.max-ally.hp,healAmount(ally.max,m.bonus))
  m.mp-=spellCost('Priest',m.bonus)
  ally.hp+=gain
  if(m.bonus>=6)ally.mp=Math.min(100,ally.mp+10)
  motion='heal';p.note=memberName(m)+' healed '+memberName(ally)+' · +'+gain+' HP'
  if(m.id===p.self)progress('spell')
  sound('heal')
 }else if(typeof a==='string'){
  if(m.id===p.self)s[a]--
  if(a==='ether')m.mp=Math.min(100,m.mp+restores[a])
  else m.hp=Math.min(m.max,m.hp+restores[a])
  motion='brace';p.note=memberName(m)+' · '+items[a][1];sound('heal')
 }else{
  if(a===1){m.guard=true;m.braceAt=p.turn+3;if(m.id===p.self)progress('spell')}
  if(a===4){p.taunt=m.id;m.mp-=10}
  if(a===3)m.mp-=spellCost(m.role,m.bonus)
  if(a===0)m.mp=Math.min(100,m.mp+(m.role==='Mage'?15:5))
  motion=a===1?'brace':a===3&&m.role==='Archer'?'volley':a===4?'taunt':a===0?basicMotion(m.role,m.weapon):m.weapon
  if(motion==='volley')delay=1500
  if(a!==1){
   power=Math.min(f.hp,partyPower(m,a,p));m.shots++
   if(m.id===p.self)progress('duel')
  }
  const label=a===1?'Brace':a===4?'Taunt':a===3?paths[m.role][3]:motion==='smite'?'Smite':'Attack'
  p.note=memberName(m)+' · '+label+(power?' −'+power:'')
  sound(motion==='smite'?'smite':a===1||a===4?'brace':m.weapon==='punch'?'strike':m.weapon)
  if(power)sound('hit',motion==='volley'?1.16:.36)
 }
 const mine=p.members.find(x=>x.id===p.self)
 s.hp=mine.hp;s.mana=mine.mp
 p.event={motion,actor,target,special,losses,down:power>=f.hp}
 if(p.event.down){delay+=600;sound('fall',.52)}
 p.until=Date.now()+delay
 partyView()
 if(power&&!boss){
  const before={...f,shots:m.shots-1},event=p.event
  setTimeout(()=>{
   if(party!==p||p.event!==event||p.phase!=='acting')return
   impact(before,power)
   if(event.down){p.note=f.name+' defeated!';partyClock()}
  },motion==='volley'?1160:360)
 }
 f.hp-=power;draw()
}
function nextParty(p){
 const f=s.foe
 if(p.phase!=='acting'||!f)return
 if(f.hp<=0||!p.members.some(m=>m.hp>0)){
  party=null
  if(p.peer)setTimeout(()=>p.peer.destroy(),1200)
  if(s.hp<=0)s.hp=Math.ceil(maxHP()/2)
  if(f.hp<=0)return victory(f)
  sound('defeat');s.foe=null;draw();window.realm.repaint()
  return show('Party defeated','<p>All party members fell. Your remaining items are safe.</p>',btn('Continue','hide()'))
 }
 if(p.index===p.members.length){
  p.turn++;p.index=0;p.taunt=null;f.turn=p.turn
 }else p.index++
 while(p.index<p.members.length&&p.members[p.index].hp<=0)p.index++
 const actor=p.members[p.index]
 p.phase='turn';p.seq++;p.event=null;p.note=''
 p.until=Date.now()+(actor&&!actor.bot?moveMs:850)
 partyView()
}
function partyClock(){
 const p=party
 if(!p)return
 const clock=$('partyClock'),remaining=Math.max(0,p.until-Date.now())
 if(!clock)return
 if(p.phase==='lobby'){clock.textContent='Starts in '+clockText(remaining);return}
 const m=p.members[p.index]
 clock.textContent=p.phase==='acting'?p.note:!m?(bossMove(s.foe)||'Boss strike')+' → '+memberName(partyTarget(p)):m.id===p.self?'Your turn · '+Math.ceil(remaining/1000)+'s · Tap to attack':memberName(m)+' · '+m.role+(m.bot?' acts':' · '+Math.ceil(remaining/1000)+'s')
}
function partyView(){
 const p=party,f=s.foe,m=p.members[p.index],mine=p.members.find(x=>x.id===p.self)
 f.shots=mine.shots;f.guard=mine.guard;f.braceAt=mine.braceAt
 const controls=p.phase==='turn'&&m===mine
 const strip=p.members.map((x,i)=>'<div class="ally '+(x.hp<=0?'fallen':i===p.index?'current':'')+'"><strong>'+memberName(x)+'</strong><em>'+(x.hp?x.hp+' HP':'Down')+'</em>'+bar(x.hp,x.max)+(p.event?.losses[i]?'<b>−'+p.event.losses[i]+'</b>':'')+'</div>').join('')
 duelView(f,'Round '+(p.turn+1),false,{strip,controls})
 const arena=$('arena')
 if(arena){
  arena.squad={members:p.members,self:p.self,index:p.index,event:p.event}
  if(p.event){
   const e=p.event
   arena.dataset.motion=e.motion;arena.dataset.at=performance.now()
   if(e.motion==='volley'&&m?.bonus>=6)arena.dataset.five='1'
   if(e.special)arena.dataset.special=e.special
   if(!m)arena.dataset.reply='1'
   if(e.down)arena.dataset.down='1'
   if(m?.role==='Archer'&&m.shots&&m.shots%3===0)arena.dataset.empowered='1'
  }
 }
 partyClock()
}
function partyTick(){
 const p=party
 if(!p)return
 if(p.boss.slot!==cycle())return leaveParty('The siege has ended.')
 partyClock()
 if(p.self!=='host'&&Date.now()>p.until+20000)return leaveParty('Host stopped responding.')
 if(p.self!=='host'||Date.now()<p.until)return
 if(p.phase==='lobby')return startParty(p)
 if(p.phase==='acting'){
  broadcast(p,{type:'next',seq:p.seq})
  return nextParty(p)
 }
 const m=p.members[p.index]
 const action=m?.bot&&m.role==='Warrior'&&!p.taunt&&m.mp>=10?4:m?.bot&&m.role==='Mage'&&m.mp>=25?3:0
 hostAction(p,action)
}
setInterval(partyTick,150)
// Code-based private lobby. Only explicitly hosting or joining starts the WebRTC client.
function partySend(c,msg){if(c?.open)c.send(msg)}
function broadcast(p,msg){for(const c of p.links.values())partySend(c,msg)}
function syncLobby(p){
 broadcast(p,{type:'roster',members:p.members,ms:p.until-Date.now()})
 lobbyView()
}
function safeMember(x,id,bot=false){
 if(!x||!['Adventurer','Archer','Mage','Warrior','Priest'].includes(x.role)||!['sword','bow','staff','punch'].includes(x.weapon))return null
 const m={id,role:x.role,weapon:x.weapon,bot,ready:x.ready===true}
 m.bonus=Number.isInteger(x.bonus)&&x.bonus>=0&&x.bonus<=7?x.bonus:0
 for(const [key,min,max] of [['level',1,100],['max',1,1200],['hp',1,1200],['mp',0,100],['power',1,800],['def',0,65]]){
  if(!Number.isInteger(x[key])||x[key]<min||x[key]>max)return null
  m[key]=x[key]
 }
 return m.hp<=m.max?m:null
}
function acceptPartyLink(p,c){
 const id=c.peer
 if(!/^rw81-[0-9A-F]{16}$/.test(id)||p.self!=='host'||p.phase!=='lobby')return c.close()
 c.on('data',d=>{
  if(p!==party||!d)return
  if(d.type==='hello'&&p.phase==='lobby'&&!p.links.has(id)){
   const m=safeMember(d.member,id)
   if(!m||p.links.size>=4||d.boss!==hash(p.boss.id+'/'+p.boss.slot))return partySend(c,{type:'reject'})
   m.ready=false;p.links.set(id,c);p.members.push(m);fillParty(p);syncLobby(p)
  }else if(p.links.get(id)===c){
   if(d.type==='ready')markReady(p,id)
   if(d.type==='move'&&d.seq===p.seq&&p.members[p.index]?.id===id&&Date.now()<p.until)hostAction(p,d.a)
  }
 })
 c.on('close',()=>{
  if(p!==party||p.links.get(id)!==c)return
  p.links.delete(id)
  if(p.phase==='lobby'){
   p.members=p.members.filter(x=>x.id!==id);fillParty(p);syncLobby(p)
   if(p.members.every(m=>m.ready))startParty(p)
  }else{
   broadcast(p,{type:'left',id})
   p.members.find(m=>m.id===id).bot=true
  }
 })
}
function guestPacket(p,d){
 if(p!==party||!d)return
 p.lastPacket=Date.now()
 if(p.phase==='lobby'){
  if(d.type==='reject')return leaveParty('Party full or different boss. No scroll spent.')
  if(d.type==='roster'&&Array.isArray(d.members)&&d.members.length<=5&&Number.isFinite(d.ms)){
   const rows=d.members.map(x=>x&&/^(host|tank|caster|rw81-[0-9A-F]{16})$/.test(x.id)?safeMember(x,String(x.id),!!x.bot):null)
   if(rows.some(x=>!x)||!rows.some(m=>m.id===p.self)||rows[0]?.id!=='host'||new Set(rows.map(m=>m.id)).size!==rows.length)return
   const me=rows.findIndex(x=>x.id===p.self)
   rows[me]={...ownMember(p.self),ready:rows[me].ready}
   p.members=rows;p.connecting=false;p.until=Date.now()+Math.max(0,Math.min(waitMs,d.ms));lobbyView()
  }
  if(d.type==='start'&&!p.connecting)startParty(p)
  return
 }
 if(d.type==='left'){
  const m=p.members.find(m=>m.id===d.id)
  if(m&&m.id!==p.self)m.bot=true
 }
 if(d.seq!==p.seq)return
 if(d.type==='act')resolveParty(p,d.a)
 if(d.type==='next')nextParty(p)
}
function connectParty(join=false){
 const p=party
 if(!p||p.peer||p.connecting||p.phase!=='lobby')return
 const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(4)),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()
 const code=join?$('inviteCode').value.trim().toUpperCase():random()
 if(!/^[A-F0-9]{8}$/.test(code)){p.message='Enter the 8-character party code.';return lobbyView()}
 if(!window.Peer||!window.RTCPeerConnection){p.message='Online unavailable. You can still play with bots.';return lobbyView()}
 const id='rw81-'+(join?random()+random():code)
 const peer=p.peer=new window.Peer(id,{secure:true,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}})
 p.connecting=true;p.message='';lobbyView()
 const fail=()=>{
  if(p!==party||p.peer!==peer)return
  if(p.phase!=='lobby'||p.links.size)return leaveParty('Party connection lost.')
  p.peer=null;peer.destroy();p.self='host';p.connecting=false;p.code='';p.members=[ownMember('host')];fillParty(p)
  p.message='Unable to connect. Check the code or play with bots.';lobbyView()
 }
 setTimeout(()=>{if(p.connecting)fail()},16000)
 peer.on('error',fail)
 peer.on('connection',c=>acceptPartyLink(p,c))
 peer.on('open',()=>{
  if(p!==party||p.peer!==peer||p.phase!=='lobby')return
  p.code=code
  if(!join){p.connecting=false;return lobbyView()}
  p.self=id
  const c=p.host=peer.connect('rw81-'+code,{reliable:true,serialization:'json'})
  c.on('open',()=>partySend(c,{type:'hello',member:ownMember(id),boss:hash(p.boss.id+'/'+p.boss.slot)}))
  c.on('data',d=>guestPacket(p,d))
  c.on('error',fail);c.on('close',fail)
 })
}
function challenge(){
 const boss=bossFor(active.id)
 if(!boss||!inReach(active)||engaged())return visitSite(active)
 openParty(boss,false)
}
const campKey='realmwalker.fire.4'
let camp=null
try{camp=JSON.parse(sessionStorage.getItem(campKey))}catch{}
function rememberCamp(){
 try{
  if(camp)sessionStorage.setItem(campKey,JSON.stringify(camp))
  else sessionStorage.removeItem(campKey)
 }catch{}
}
function currentCamp(){
 if(camp&&!(camp.expires>Date.now())){camp=null;rememberCamp();window.realm?.repaint()}
 return camp
}
const campingHere=()=>!!currentCamp()&&live()&&!!lastFix&&accuracyM<=45&&window.realm.range(camp)<=65
const engaged=()=>!!party||!!(s.foe&&(s.foe.engaged||s.foe.boss||s.foe.turn))
function lightFire(){
 if(currentCamp()||s.bigLogs<10||!validFix())return campPanel()
 const spot=window.realm.campSpot()
 if(!spot)return campPanel()
 sound('fire');s.bigLogs-=10
 const xp=gain('camping',40)
 camp={...spot,kind:'camp',id:'camp',expires:Date.now()+900000,lure:false}
 rememberCamp();draw();window.realm.repaint();campPanel('Campfire lit · +'+xp+' Camping XP')
}
function toggleLure(){
 if(!campingHere())return campPanel()
 camp.lure=!camp.lure
 rememberCamp();window.realm.repaint();campPanel()
}
const cookXP=i=>skillXP('cooking',fishXP[i])
function cookFish(i,all=false){
 const key=catches[i],meal=meals[i]
 if(!campingHere()||!key||!s[key])return campPanel()
 const count=all?s[key]:1,xp=cookXP(i)*count
 s[key]-=count;giveItem(meal,count);s.cooking+=xp
 sound('reward');draw()
 campPanel('+'+count+' '+items[meal][1]+' · +'+xp+' Cooking XP')
}
function campKitchen(){
 const available=catches.map((k,i)=>s[k]?i:-1).filter(i=>i>=0)
 return '<section class="campKitchen"><strong>Cooking · Lv '+lvl(s.cooking)+' · '+nextXP(s.cooking)+'</strong>'+
 (available.length?available:[0]).map(i=>{
  const n=s[catches[i]]
  return row(items[catches[i]][0],items[catches[i]][1]+' × '+n,'+'+cookXP(i)+' Cooking XP each')+
   row(items[meals[i]][0],items[meals[i]][1]+' × '+s[meals[i]],'Restores '+fishHP[i]+' HP each')+
   '<div class="tabs">'+btn('Cook 1','cookFish('+i+')','primary cookOne',!n||!campingHere())+btn('Cook all ('+n+')','cookFish('+i+',true)','cookAll',n<2||!campingHere())+'</div>'
 }).join('')+(!available.length?'<em>Catch a fish or find one in goblin loot.</em>':'')+'</section>'
}
function campPanel(msg=''){
 enterMenu('campPanel',campPanel)
 const fire=currentCamp()
 show(fire?'Your campfire':'Camping',notice(msg)+
  '<div class="campScene">'+art(29,'large')+'</div><strong id="campTime"></strong><p id="campInfo"></p>'+
  (fire?campKitchen()+'<p>Within 65 m, recover HP and mana between fights. Lure mode attracts monsters every 10–20 seconds.</p><button id="lure" onclick="toggleLure()"></button><button class="primary" id="campFight" onclick="battle()"></button>':
   '<p>Chop trees for Big Logs. Spend 10 to light a 15-minute fire at your location. Cook trout, rest or lure monsters. Only taverns give gifts.</p><button class="primary" id="ignite" onclick="lightFire()">Light campfire · 10 Big Logs</button>'),
  btn('Return to map','hide()',''),'Camping · Lv '+lvl(s.camping)+' · '+s.camping+' XP')
 updateCampPanel()
}
function updateCampPanel(){
 if(!$('sheet').open||!$('campTime'))return
 const fire=currentCamp()
 if(!!fire!==!!$('lure'))return campPanel(fire?'':'The fire has gone out.')
 if(!fire){
  $('campTime').textContent=s.bigLogs+' / 10 Big Logs'
  $('campInfo').textContent=validFix()?'The fire stays at this spot in this tab.':'Waiting for precise GPS.'
  $('ignite').disabled=s.bigLogs<10||!validFix()
  return
 }
 const near=campingHere()
 $('campTime').textContent=clockText(fire.expires-Date.now())+' left · Lure '+(fire.lure?(near?'on':'paused'):'off')
 $('campInfo').textContent=near?(engaged()?'Recovery paused during combat':s.hp+' / '+maxHP()+' HP · '+s.mana+' / 100 MP'):'Return within 65 m with GPS active.'
 const visible=catches.filter(k=>s[k])
 document.querySelectorAll('.campKitchen .tabs').forEach((el,i)=>{
  const count=s[visible[i]]||0
  el.children[0].disabled=!near||!count
  el.children[1].disabled=!near||count<2
 })
 $('lure').disabled=!near
 $('lure').textContent=fire.lure?'Turn lure off':'Turn lure on'
 $('campFight').disabled=!s.foe
 $('campFight').textContent=s.foe?'Fight '+s.foe.name+' · Lv '+s.foe.level:'Watching the trail…'
}
let nextEnemy=0,wasLuring=false,serial=0
function roam(){
 const rank=level(),icon=4+Math.floor(Math.random()*3)
 const enemy=Math.max(1,Math.min(rank<=10?10:100,rank+Math.floor(Math.random()*3)-1))
 spawn({icon,name:names[icon-4],level:enemy,serial:++serial})
 if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  $('encounter').animate?.([{opacity:.25,boxShadow:'0 0 32px #ffb43e'},{opacity:1}],550)
}
function delayEnemy(lure){
 wasLuring=lure
 nextEnemy=Date.now()+Math.floor(lure?10000+Math.random()*9001:35000+Math.random()*20001)
}
function checkEncounters(){
 if(s.lesson)return
 currentCamp()
 if(!live()||!lastFix||document.hidden){nextEnemy=0;return}
 if(engaged())return
 const lure=!!(campingHere()&&camp.lure)
 if(!nextEnemy){
  delayEnemy(lure)
  if(!s.foe)nextEnemy=Math.min(nextEnemy,Date.now()+8000)
 }else if(lure!==wasLuring){
  const old=nextEnemy
  delayEnemy(lure)
  if(lure)nextEnemy=Math.min(old,nextEnemy)
 }
 if(Date.now()>=nextEnemy)roam()
}
setInterval(()=>{checkEncounters();updateCampPanel()},1000)

const bossHealth=rank=>200+34*rank
// Preserve the fraction remaining for battles saved before the rebalance.
if(s.foe?.boss&&s.foe.max===120+s.foe.level*8){
 const f=s.foe,max=bossHealth(f.level)
 f.hp=Math.ceil(f.hp*max/f.max);f.max=max
}
function spawn(f){
 if(!f.boss&&!$('sheet').open)sound('spawn')
 delayEnemy(!!(campingHere()&&camp.lure))
 const hp=f.boss?bossHealth(f.level):24+f.level*5
 s.foe={...f,hp,max:hp,guard:false,turn:0};draw()
}
function walk(m){
 if(s.lesson)return
 const r=walkRules
 addSteps(m)
 progress('trail',m)
 s.wildDistance+=m
 while(s.wildDistance>=r.resourceStep){
  s.wildDistance-=r.resourceStep
  if(Math.random()<r.resourceChance||++s.dry>=r.resourcePity){
   if(window.realm?.findResource?.(Math.random()<r.treeShare?'tree':'rock'))s.dry=0
  }
 }
 s.distance+=m
 while(s.distance>=r.foeStep){
  s.distance-=r.foeStep;gain('travel',3)
  if(s.foe)continue
  if(Math.random()<r.foeChance||++s.rolls>=r.foePity){
   s.rolls=0
   roam()
  }
 }
 draw();refreshGuide()
}
const attackPower=f=>Math.round((12+(regalia[s.weapon]?.stat||(s.weapon?3:0))+level()*2+lvl(s.combat)+combatBonus()+(f.boss?lvl(s.bossing):0))*(synergy()>=2?(s.role==='Mage'?1.15:s.role==='Archer'?1.1:1):1))
let duelId=0
const empoweredShot=f=>s.role==='Archer'&&(f.shots||0)%3===2
// Use trained Combat so gathering XP and gear cannot erase a boss level gap.
const bossGap=f=>f.boss?Math.max(0,f.level-lvl(s.combat)):0
const braceWait=f=>f.boss?Math.max(0,(f.braceAt||0)-f.turn):0
function damageFor(f,action){
 const gap=bossGap(f),resistance=1+.045*gap+.003*gap*gap
 const crit=empoweredShot(f)
 return Math.min(f.hp,Math.max(1,Math.round(attackPower(f)*(f.guard?2:1)*spellMultiplier(s.role,synergy(),f.shots||0,action)*(crit?2:1)/resistance)))
}
function enemyMeter(f){
 const width=100*f.hp/f.max+'%'
 return '<div class="meter"><span id="lostHP" style="width:'+width+'"></span><b id="remainingHP" style="width:'+width+'"></b></div>'
}
function impact(f,damage){
 const left=f.hp-damage
 $('remainingHP').style.width=100*left/f.max+'%'
 $('lostHP').style.width=100*left/f.max+'%'
 $('enemyHP').textContent=left+' / '+f.max+' HP'
 const splat=$('splat')
 if(party?party.members[party.index]?.role==='Archer'&&f.shots%3===2:empoweredShot(f))splat.classList.add('empowered')
 splat.textContent='−'+damage;splat.hidden=false
 if(!left&&!party)$('content').querySelector('.roundNote').textContent=f.name+' defeated!'
}
const bossMoves={8:'Fire Breath',9:'Multi Scratch',10:'Fireball'}
const bossMove=f=>f.boss&&f.turn%3===2?bossMoves[f.icon]:''
function bossHits(f){
 const total=incomingDamage(f)
 const times=f.icon===9?[840,990,1140,1290]:[f.icon===8?1060:1190]
 return times.map((at,i)=>({at,damage:Math.floor(total/times.length)+(i<total%times.length?1:0)}))
}
function playMove(action){
 if(action===3&&s.role==='Priest')return priestHeal()
 if(party)return submitParty(action)
 const f=s.foe,view=$('arena')||$('enemyHP')
 if(!f||!view||view.dataset.motion)return
 if(action===2)return fight(action)
 if(action===1&&(f.guard||braceWait(f)))return
 if(action===3&&(!s.role||s.mana<spellCost(s.role,synergy())))return
 const reduced=!window.realm.model||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const power=action===1?0:damageFor(f,action)
 const reply=action!==1&&f.hp>power,down=action!==1&&!reply
 view.dataset.motion=action===1?'brace':action===0?basicMotion(s.role,weaponMotion()):s.role==='Mage'||s.role==='Archer'?'cast':'strike'
 if(view.dataset.motion==='punch')view.dataset.hand=(f.shots||0)%2?'1':'-1'
 const volley=action===3&&s.role==='Archer'&&!reduced
 const delay=volley?820:0
 if(volley)view.dataset.motion='volley'
 if(volley&&synergy()>=6)view.dataset.five='1'
 if(power&&empoweredShot(f))view.dataset.empowered='1'
 const cue=action===1?'brace':action===3?({Archer:'bow',Mage:'staff',Warrior:'brace'})[s.role]:view.dataset.motion==='smite'?'smite':weaponMotion()||'strike'
 sound(cue,volley?.285:view.dataset.motion==='punch'&&!reduced?.215:0)
 if(volley){
  sound('strike',.84)
  sound('hit',1.105);sound('hit',1.18);sound('hit',1.255)
 }else if(power)sound('hit',reduced?.055:.36)
 const retaliation=reply&&bossMove(f)
 if(retaliation){
  view.dataset.special=retaliation
  if(reduced)sound('counter',.27)
  else if(f.icon===9)for(const {at} of bossHits(f))sound('rake',(delay+at-55)/1000)
  else sound(f.icon===8?'inferno':'flamebolt',(delay+(f.icon===8?570:680))/1000)
 }else if(reply)sound('counter',reduced?.27:.615+delay/1000)
 if(down)sound('fall',reduced?.14:.505+delay/1000)
 view.dataset.at=performance.now()
 if(reply)view.dataset.reply='1'
 if(down)view.dataset.down='1'
 const activeRound=()=>s.foe===f&&$('sheet').open&&($('arena')||$('enemyHP'))===view
 for(const b of $('content').querySelectorAll('button'))b.disabled=true
 if(power)setTimeout(()=>{if(activeRound())impact(f,power)},reduced?0:360+delay)
 if(retaliation&&!reduced){
  let remaining=s.hp
  for(const {at,damage} of bossHits(f))setTimeout(()=>{
   if(!activeRound()||!damage)return
   remaining=Math.max(0,remaining-damage)
   const hp=$('heroStats').querySelector?.('.battleMeter')
   if(hp?.querySelector){
    hp.querySelector('span').style.width=100*remaining/maxHP()+'%'
    hp.querySelector('strong').textContent=remaining+' / '+maxHP()
   }
   const label=$('content').querySelector('.roundNote')
   label.textContent=retaliation+' · −'+damage+' HP'
   label.animate?.([{color:'#fff',background:'#c13416',transform:'scale(1.12)'},{color:'#ffdb98',background:'#361516',transform:'scale(1)'}],{duration:145,fill:'forwards'})
  },delay+at)
 }
 setTimeout(()=>{
  if(activeRound())fight(action,power)
 },reduced?650:delay+(down?1390:retaliation?1680:reply?1130:510))
}

function incomingDamage(f){
 const gap=bossGap(f)
 const base=(f.boss?14+f.level*1.6+gap*(1.8+.16*gap+.014*f.level):6+f.level*.86)-armor()-(s.role==='Warrior'?3:0)
 const raw=Math.max(1,Math.round(base))*(f.turn%3===2?2:1)
 return f.boss&&f.guard?Math.ceil(raw/2):raw
}
function combatVitals(f){
 const max=maxHP(),next=party?partyHit(party.members.find(m=>m.id===party.self),party):incomingDamage(f),lethal=next>=s.hp,low=s.hp<=max*.25
 const warning=lethal?'Next hit lethal':low?'Low HP':''
 const meter=(label,value,cap,detail)=>`<div class="battleMeter" role="meter" aria-label="Your ${label}" aria-valuemin="0" aria-valuemax="${cap}" aria-valuenow="${value}"><span style="width:${100*value/cap}%"></span><b>${label}</b><strong>${value} / ${cap}</strong><em>${detail}</em></div>`
 return `<div class="heroStats battleVitals${warning?' danger':''}" id="heroStats">${meter('HP',s.hp,max,warning||s.role||'Adventurer')}${meter('Mana',s.mana,100,'')}</div>`
}
function duelView(f,note,warning,partyUI=null){
 effects.bossMusic(!!f.boss)
 clearTrail()
 dismissRecovery()
 const again=!!note&&$('sheet').open&&$('arena')
 if(!again)duelId++
 const scene=window.realm.model?'<canvas id="arena" width="540" height="720" data-kind="'+f.icon+'" data-unarmed="'+(s.weapon?0:1)+'" data-fight="'+duelId+'"></canvas>':art(f.icon,'large')
 const msg=bossMove(f)?bossMove(f)+(f.guard?' · Braced':braceWait(f)?' incoming · Brace recovering':' incoming · Brace now'):f.guard?'Counter ready · Double damage':warning&&!f.training?'Heavy attack coming · Brace now':note
 const actions=moves(f),scroll=again?$('quickItems')?.scrollLeft||0:0
 const top='<div class="foeStats"><small>'+(partyUI?'Round '+(party.turn+1)+' · '+(bossMove(f)||'Tavern siege'):f.boss?'Tavern siege':'Wild encounter')+'</small><h2>'+f.name+' · Lv '+f.level+'</h2>'+enemyMeter(f)+'<span id="enemyHP">'+f.hp+' / '+f.max+' HP</span></div>'
 const status=combatVitals(f)
 const lower='<div class="commands" id="commands">'+(partyUI?'<div class="partyBar">'+partyUI.strip+'</div><div id="partyClock"></div>':'<div class="roundNote">'+msg+'</div>')+actions+status+'<div id="combatTip" role="status" hidden></div></div>'
 const sheet=$('sheet')
 sheet.classList.remove('recap');sheet.classList.add('duel')
 sheet.classList.toggle('siege',!!f.boss)
 const basic=basicMotion(s.role,weaponMotion())==='smite'?'Smite':'Regular attack'
 const stage=partyUI?'<div class="partyStage">'+scene+'</div>':scene
 $('content').innerHTML=stage+'<button id="battlefield" aria-label="'+basic+'" onclick="playMove(0)"></button><span id="splat" role="status" hidden></span>'+top+lower
 bindCombatBar(scroll)
 if(partyUI&&!partyUI.controls)for(const button of document.querySelectorAll('#commands button,#battlefield'))button.disabled=true
 if(!sheet.open)sheet.showModal()
 $(visit?.menu?'tradeList':'content').scrollTop=0
}

function battle(note=''){
 if(party)return party.phase==='lobby'?lobbyView():partyView()
 const f=s.foe
 if(!f)return hide()
 if(f.boss&&f.slot!==cycle()){s.foe=null;delayEnemy(!!(campingHere()&&camp.lure));draw();return show('The siege has ended','<p>The tavern is quiet again.</p>')}
 if(!note||!f.engaged)sound(f.boss?'boss':({4:'goblin',5:'wolf',6:'highwayman'})[f.icon]||'spawn')
 if(!f.engaged){f.engaged=true;draw()}
 const warning=f.turn%3===2
 duelView(f,note,warning)
}
function closePanel(){
 if(party)return leaveParty()
 if(s.foe&&!s.foe.training&&document.getElementById('battlefield'))return retreat()
 hide()
}
function retreat(){if(party)return leaveParty();s.foe=null;delayEnemy(!!(campingHere()&&camp.lure));draw();hide();window.realm.repaint()}
function victory(f){
 sound('victory')
 const before=classQuest(),base=f.boss?160:35
 const combat=gain('combat',base),bossing=f.boss?gain('bossing',100):0
 const bonus=combat-base+bossing-(f.boss?100:0)
 const reward=f.boss?100+f.level*3:8+f.level*2
 const loot=f.icon===4?goblinLoot():[['gold',reward]]
 if(f.icon===5)loot.push(['bones',1],['pelts',1],['meat',1])
 if(f.icon===6)loot.push(['bandages',1])
 if(f.boss){
  progress('boss');s.wins[f.id]=cycle()
  loot.push(['gems',2],['ores',3])
  if(catalysts[f.icon-8])loot.push([catalysts[f.icon-8],1])
 }
 for(const [k,n] of loot)giveItem(k,n)
 if(f.training)s.lesson='fish'
 s.kills++;s.foe=null
 delayEnemy(!!(campingHere()&&camp.lure));draw();window.realm.repaint()
 const line=(label,n)=>'<div class="xpRow"><span>'+label+'</span><b>+'+n+' XP</b></div>'
 const summary='<details open><summary>Total '+(combat+bossing)+' XP</summary>'+line('Combat',base)+(f.boss?line('Bossing',100):'')+(bonus?line('Guild bonus',bonus):'')+'</details>'
 const figure=window.realm.model?'<canvas class="bossView defeated" width="420" height="420" data-kind="'+f.icon+'"></canvas>':art(f.icon,'large')
 const news=!before&&classQuest()?'<p class="unlocked">New quest · Choose your class</p>':''
 show(f.name+' defeated',figure+'<div class="spoils">'+summary+'<h3>Loot collected</h3><div class="prizes">'+dropMarkup(loot)+'</div>'+news+'</div>',btn(f.training?'Find the fishing spot':'Continue','hide()'),'Victory · Level '+f.level)
 $('sheet').classList.add('recap');$('sheet').classList.toggle('siege',!!f.boss)
}

function fight(action,rolled){
 if(action===3&&s.role==='Priest')return priestHeal()
 if(party)return submitParty(action)
 const f=s.foe
 if(!f)return
 if(f.boss&&f.slot!==cycle())return battle()
 if(action===1){
  if(f.guard||braceWait(f))return
  progress('spell');f.guard=true
  if(f.boss)f.braceAt=f.turn+3
  else f.turn++
  draw();return battle(f.boss?'Braced for the next hit.':'Blocked the attack.')
 }
 if(action===2)return recover('potions',true)
 if(action!==0&&action!==3)return
 const special=action===3,role=paths[s.role]
 if(special&&(!role||s.mana<spellCost(s.role,synergy())))return
 if(special)s.mana-=spellCost(s.role,synergy())
 else s.mana=Math.min(100,s.mana+(s.role==='Mage'?15:5))
 progress('duel')
 const damageOut=rolled??damageFor(f,action)
 f.shots=(f.shots||0)+1
 f.hp-=damageOut
 if(f.hp<=0)return victory(f)
 const damage=incomingDamage(f),enemyAction=bossMove(f)
 if(s.role==='Warrior'&&synergy()>=4)f.hp-=Math.floor(damage*.1)
 f.guard=false;f.turn++
 s.hp-=damage
 if(s.hp<=0){
  sound('defeat');s.hp=Math.ceil(maxHP()/2);s.foe=null;delayEnemy(!!(campingHere()&&camp.lure));draw()
  return show('You withdrew','<p>You recover at half health. Your items are safe.</p>',btn('Continue','hide()'))
 }
 if(f.hp<=0)return victory(f)
 draw();battle(enemyAction?enemyAction+' · Took '+damage+' damage':'Dealt '+damageOut+' · Took '+damage+' damage')
}

function stopGPS(resume=false){
 if(live())navigator.geolocation.clearWatch(watch)
 session++;nextEnemy=0;lastFix=0;watch=null;anchor=null;window.realm?.clear(undefined,resume);draw()
}
function gpsFix({coords:c,timestamp:t}){
 if(!live()||document.hidden)return
 if(t<=lastFix)return
 accuracyM=c.accuracy
 statusText='±'+Math.round(c.accuracy)+' m'
 if(c.accuracy>45){
  anchor=null;lastFix=0;window.realm?.clear('Waiting for precise GPS');return draw()
 }
 lastFix=t
 checkEncounters()
 if(c.speed>.35&&c.speed<4&&c.accuracy<=25)window.realm?.stride()
 window.realm?.locate(c.latitude,c.longitude,c.accuracy,c.speed>0.7?c.heading:null)
 if(c.accuracy>25){anchor=null;return draw()}
 const now={lat:c.latitude,lon:c.longitude,t,acc:c.accuracy}
 if(anchor){
  const dt=(t-anchor.t)/1000
  const m=111195*Math.hypot(now.lat-anchor.lat,(now.lon-anchor.lon)*Math.cos(now.lat*Math.PI/180))
  if(dt<=0)return
  if(dt>45||m/dt>4||c.speed>4){anchor=now;return draw()}
  if(m<Math.max(4,c.accuracy,anchor.acc))return draw()
  walk(m);window.realm?.stride()
 }
 anchor=now;draw()
}
function startGPS(resume=false){
 if(live())return
 if(s.lesson&&(!window.isSecureContext||!navigator.geolocation))return mapHint()
 if(!window.isSecureContext||!navigator.geolocation)return show('GPS unavailable','<p>Open this game in Safari over HTTPS with location services enabled.</p>',btn('Close','hide()'))
 if(!resume)hide();statusText='Finding'
 const current=++session
 watch=navigator.geolocation.watchPosition(fix=>{if(current===session)gpsFix(fix)},err=>{
  if(!live()||current!==session)return
  if(err.code===3&&lastFix){anchor=null;statusText="Waiting for a fresh GPS fix";return}
  if(err.code!==1){
   statusText='Searching';anchor=null;lastFix=0;window.realm?.clear('Looking for GPS…');draw();return
  }
  stopGPS();if(s.lesson)return mapHint()
  show('Allow location','<p>Enable location for this site in Safari and switch on Precise Location. The game needs a real position to show your street.</p>',btn('Retry GPS','startGPS()'))
 },{enableHighAccuracy:true,maximumAge:0,timeout:25000})
 draw()
}
document.addEventListener('visibilitychange',()=>{
 anchor=null
 if(!document.hidden&&live()){stopGPS(true);startGPS(true)}
})
function mapInfo(){
 enterMenu('mapInfo',mapInfo)
 show('Explore the realm','<p>'+esc(window.realm.details())+'</p>'+row(7,'Taverns','Clusters of shops share a stop. Rest within 65 m. Every two hours some taverns host a boss.')+row(11,'Enchanted forests','Tap a marked oak or visit a mapped park to gather wood.')+row(12,'Fishing','Cast from a public path within 65 m of mapped water.')+'<p>Swipe to turn. Hold then drag to pan, or pinch to zoom. Tap the compass for north and Return to me to face your route. Walking can reveal marked oaks and ore. Tap them to gather.</p><em>Local GIS data by Jackson County, Ashland, Medford and RVCOG. Map coverage varies. Stop walking before interacting.</em>',btn('Location',"panel('gps')")+btn('Refresh map','realm.retry();hide()',''))
}
function inspectSite(k){
 enterMenu('building',()=>inspectSite(k))
 if(k===4)return show('Timber shed','<p>This marks a small mapped building. Its real use is unknown.</p>',btn('Nearby','nearbyPanel()'))
 show(['Building footprint','Wayside tavern','Large building'][k],'<p>Buildings follow mapped footprints. Look for a tankard or boss marker to visit a tavern.</p>',btn('Nearby','nearbyPanel()'))
}
let photoURL=''
const cooldown=id=>Math.max(0,(s.claims[id]||0)-Date.now())
const clockText=ms=>Math.floor(Math.ceil(ms/1000)/60)+':'+String(Math.ceil(ms/1000)%60).padStart(2,'0')
function hearth(){
 const v=inInn(visit)?visit:null
 const paused=document.hidden||engaged()
 const hp=s.hp,mp=s.mana
 if(v){
  if(!v.view.dataset.seated||paused||!inReach(v.site)||bossFor(v.site.id)){
   v.lastRest=null
   return false
  }
  // Twenty seated ticks fill both health and mana.
  const now=Date.now()
  if(v.lastRest==null||now<v.lastRest)v.lastRest=now
  const ticks=Math.floor((now-v.lastRest)/6000)
  if(!ticks)return true
  v.lastRest+=6000*ticks
  const cap=maxHP(),points=(v.hpRemainder||0)+cap*5*ticks
  s.hp=Math.min(cap,hp+Math.floor(points/100))
  v.hpRemainder=s.hp===cap?0:points%100
  s.mana=Math.min(100,mp+5*ticks)
 }else{
  if(paused||!campingHere())return false
  s.hp=Math.min(maxHP(),hp+Math.ceil(maxHP()/10))
  s.mana=Math.min(100,mp+10)
 }
 if(s.hp!==hp||s.mana!==mp)draw()
 return true
}
document.addEventListener('visibilitychange',()=>{if(visit)visit.lastRest=null})
function innMeter(key,label){
 return `<div class="innMeter ${key}"><div class="innFill" id="${key}Fill"></div><span class="innShine" id="${key}Shine"></span><strong>${label}</strong><span id="${key}Value"></span><span class="innGain" id="${key}Gain"></span></div>`
}
function paintInnMeter(key,value,max,before){
 const fill=$(key+'Fill'),gain=$(key+'Gain'),shine=$(key+'Shine')
 const delta=value-before
 fill.style.width=(100*value/max)+'%'
 $(key+'Value').textContent=value+' / '+max
 gain.textContent=delta>0?'+'+delta:value===max?'✓':''
 if(delta<=0||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 shine.animate?.([{transform:'translateX(-115%)'},{transform:'translateX(405%)'}],{duration:820,easing:'ease-in-out'})
 gain.animate?.([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'none',offset:.24},{opacity:1}],640)
}
function updateInn(){
 const hp=s.hp,mp=s.mana
 const ready=hearth(),v=visit
 if(!inInn(v))return
 paintInnMeter('innHP',s.hp,maxHP(),hp)
 paintInnMeter('innMP',s.mana,100,mp)
 for(const id of ['questBadge','craftBadge'])if($('inn'+id))$('inn'+id).hidden=$(id).hidden
 const seated=!!v.view.dataset.seated
 const hpTicks=Math.ceil(((maxHP()-s.hp)*100-(v.hpRemainder||0))/(5*maxHP()))
 const mpTicks=Math.ceil((100-s.mana)/5)
 const remaining=Math.max(hpTicks,mpTicks)
 const bars=hpTicks&&mpTicks?'HP & MP':hpTicks?'HP':'MP'
 $('resting').textContent=!seated?'Sit to restore HP & MP · 2 min':!ready?'Recovery paused':!remaining?'Fully restored':'Full '+bars+' in '+clockText(Math.max(0,6000*remaining-(Date.now()-v.lastRest)))
 const wait=cooldown(v.site.id),near=inReach(v.site)&&!bossFor(v.site.id)
 if(wait&&!v.view.dataset.opened)v.view.dataset.empty='1'
 else delete v.view.dataset.empty
 if(!wait&&v.phase==='seated'&&v.view.dataset.opened){delete v.view.dataset.opened;$('drops').innerHTML=''}
 const action=$('innAction')
 action.hidden=v.phase==='entering'||v.phase==='opening'||(v.phase==='seated'&&!!wait)
 action.disabled=!near
 action.textContent=v.phase==='door'?'Knock on the door':'Open chest'
 $('timer').textContent=!near?'Tavern out of reach':v.phase==='entering'?'A table awaits…':v.phase==='opening'?'Opening chest…':wait?'Next chest in '+clockText(wait):v.phase==='seated'?'Your chest is ready':''
}
setInterval(updateInn,1000)
let visit=null
function inInn(v){
 return !!v&&visit===v&&active===v.site&&$('sheet').open&&$('innStage')===v.view
}
function innButtons(){
 return [["panel('bag')",0,'Backpack'],["panel('skills')",1,'Skills'],['character()',2,'Character'],["panel('shop')",3,'Shop'],['journal()',-1,'Quests'],['workshop()',27,'Crafting']].map(([fn,i,name])=>{
  const badge=i===-1?'questBadge':i===27?'craftBadge':''
  const mark=badge?'<b id="inn'+badge+'" '+($(badge).hidden?'hidden':'')+'>'+(i===27?'✓':'!')+'</b>':''
  const icon=i===-1?'<span class="art questArt"></span>':i===2?'<span class="art" style="background-position:66.6667% 0"></span>':art(i)
  return btn(icon+mark+name,'openInnMenu(()=>'+fn+')','innKey')
 }).join('')
}
function innView(o){
 const sheet=$('sheet')
 show('The Golden Stag','','')
 sheet.classList.add('duel','innScene')
 $('content').innerHTML=`<div class="innBackdrop" style="background-image:url(tavern.webp)"></div>
 <canvas id="innStage" aria-label="The Golden Stag tavern"></canvas>
 <div class="innVitals" aria-label="Recovery">${innMeter('innHP','HP')}${innMeter('innMP','Mana')}</div>
 <div class="innTitle"><small>${esc(o.label||'Wayside tavern')}</small><h2>The Golden Stag</h2><div id="resting"></div></div>
 <div class="innMenu"><div id="drops" aria-live="polite"></div><div id="timer" role="status"></div>
 <button class="primary" id="innAction" onclick="tapTavern()">Knock on the door</button>
 <div class="innLinks"><button onclick="innPhoto()">Location</button><button onclick="hide()">Leave</button></div></div>
 <nav id="innDock" aria-label="Tavern menus">${innButtons()}</nav>`
 const view=$('innStage')
 visit={site:o,view,phase:'door',short:!window.realm.model||!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
 view.onclick=tapTavern
 updateInn()
}
function tapTavern(){
 const v=visit
 if(!inInn(v)||!inReach(v.site)||bossFor(v.site.id))return
 if(v.phase==='seated')return openInnChest(v)
 if(v.phase!=='door')return
 v.phase='entering'
 effects.innMusic()
 const data=v.view.dataset
 if(!v.short)data.at=String(performance.now())
 if(v.short)sound('knock')
 else{
  for(const delay of [.28,.545,.81])sound('knock',delay)
  sound('door',.95)
 }
 updateInn()
 setTimeout(()=>{
  if(!inInn(v))return
  v.phase='seated';data.seated=String(performance.now())
  sound('inn')
  updateInn()
  openInnChest(v)
 },v.short?180:4160)
}
function openInnChest(v){
 if(!inInn(v)||v.phase!=='seated'||cooldown(v.site.id)||!inReach(v.site)||bossFor(v.site.id))return
 v.phase='opening'
 $('drops').innerHTML=''
 v.view.dataset.opened=String(performance.now()-(v.short?800:0))
 sound('coin');updateInn()
 setTimeout(()=>{
  if(!inInn(v))return
  v.phase='seated'
  const loot=inReach(v.site)&&!bossFor(v.site.id)?rollLoot(v.site.id):[]
  if(loot.length){sound('reward');$('drops').innerHTML=dropMarkup(loot)}
  else delete v.view.dataset.opened
  updateInn()
 },v.short?50:650)
}
function imagery(o){
 const east=(o.gx/16384-.5)*40075016.686,north=(.5-o.gy/16384)*40075016.686
 const lat=Math.atan(Math.sinh(north/6378137))*180/Math.PI,lon=east/111319.490793
 if(lat<24||lat>50||lon< -125||lon> -66)return null
 const oregon=lat>=42&&lat<=46.3&&lon>=-124.7&&lon<=-116.45
 const base=oregon?'https://imagery.oregonexplorer.info/arcgis/rest/services/OSIP_2024/OSIP_2024_WM':'https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery'
 return {url:base+'/ImageServer/exportImage?bbox='+[east-48,north-27,east+48,north+27].map(Math.round).join(',')+'&bboxSR=3857&imageSR=3857&size=480,270&format=jpg&f=image',name:oregon?'Oregon OSIP 2024':'USGS NAIP'}
}
function localPhoto(id,file){
 return new Promise((resolve,reject)=>{
 const req=indexedDB.open('realmwalker.tavern.photos',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('photos')
 req.onerror=()=>reject(req.error)
 req.onsuccess=()=>{
 const db=req.result,tx=db.transaction('photos',file===undefined?'readonly':'readwrite'),store=tx.objectStore('photos')
 const result=file===undefined?store.get(id):file===null?store.delete(id):store.put(file,id)
 tx.oncomplete=()=>{resolve(result.result);db.close()}
 tx.onabort=()=>{reject(tx.error);db.close()}
 }
 })
}
function setPhoto(file){
 if(!$('shopPhoto'))return
 if(photoURL)URL.revokeObjectURL(photoURL)
 photoURL=URL.createObjectURL(file)
 $('shopPhoto').src=photoURL;$('photoSource').textContent='Your storefront photo · This device only'
 $('resetPhoto').hidden=false
}
async function choosePhoto(input){
 const file=input.files[0]
 if(!file||!file.type.startsWith('image/'))return
 setPhoto(file)
 try{await localPhoto(active.id,file)}catch{$('photoSource').textContent='Photo available for this visit only'}
}
async function resetPhoto(){
 try{await localPhoto(active.id,null)}catch{}
 innPhoto()
}
function fallbackPhoto(img){
 img.onerror=null;img.src='tavern.webp';$('photoSource').textContent='Tavern artwork · No aerial photo available'
}
function innPhoto(){
 const o=active,src=o.test?null:imagery(o)
 $('lootName').textContent=o.label||'The Golden Stag'
 $('lootInfo').innerHTML=`<img referrerpolicy="no-referrer" id="shopPhoto" onerror="fallbackPhoto(this)" src="${src?.url||'tavern.webp'}" alt="Tavern location"><em id="photoSource">${src?'Aerial view · '+src.name:'Tavern artwork'}</em><label class="local">Use my storefront photo<input hidden type="file" accept="image/*" onchange="choosePhoto(this)"></label><button id="resetPhoto" hidden onclick="resetPhoto()">Remove photo</button>`
 if(!$('lootDetail').open)$('lootDetail').showModal()
 const img=$('shopPhoto')
 localPhoto(o.id).then(file=>{if(file&&active===o&&img===$('shopPhoto'))setPhoto(file)}).catch(()=>{})
}
function tavernDrops(){
 const pool=['bandages','potions','ether','logs','ores','gems']
 const loot=[['gold',5+Math.floor(Math.random()*21)]]
 const count=2+Math.floor(Math.random()*2)
 for(let i=0;i<count;i++){
 const k=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
 loot.push([k,k==='gems'?1:1+Math.floor(Math.random()*3)])
 }
 return loot
}
function rollLoot(id){
 if(cooldown(id))return []
 const loot=tavernDrops()
 for(const [k,n] of loot)giveItem(k,n)
 progress('knocks');s.claims[id]=Date.now()+300000
 for(const [k,t] of Object.entries(s.claims))if(t<=Date.now())delete s.claims[k]
 draw();return loot
}
const lootNotes={
 scaleShard:'Forge Dragonscale, Elder Dragonhide, Dragonfire or Dawnscale gear.',moonFang:'A crafting relic from the Werewolf.',hellHeart:'A crafting relic from the Demon.',crozier:'Priest only · +3 attack.',
 fish:'Cook at a campfire to make Cooked River Trout. Each cooked fish restores 20 HP.',
 ...Object.fromEntries(classHats.map(k=>[k,hatClass[k]+' only. +5 Combat while equipped. Replaces your current headgear.'])),
 gold:'Spend gold at the General Store on armor and healing draughts.',
 bones:'Animal bones collected after battle. Sell them at the General Store for gold.',
 pelts:'Thick wolf hide. Craft one pelt into a bandage, or combine two pelts with six iron ore to make Warden plate.',
 meat:'Raw wolf meat. You can sell it at the General Store. It cannot be eaten raw.',
 bandages:'Use a bandage from your backpack to recover 20 HP.',
 potions:'Drink a healing draught to recover 45 HP. You can also use one during battle.',
 ether:'Drink this potion from your backpack to restore 40 mana.',
 logs:'Use oak logs to craft a Warden helm or a healing draught. Campfires use Big Logs instead.',
 ores:'Use three iron ore and one oak log for a Warden helm, or six ore and two pelts for Warden plate.',
 gems:'Turn a gem into a mana potion with Crafting, or sell it at the General Store.'
}
function inspectDrop(k){
 if(!Object.prototype.hasOwnProperty.call(lootNotes,k))return
 const [icon,name,price]=k==='gold'?[3,'Gold',0]:items[k]
 const sheet=$('lootDetail')
 $('lootName').textContent=name
 $('lootInfo').innerHTML=art(icon,'large')+'<p>'+lootNotes[k]+'</p><strong>Owned · '+s[k].toLocaleString()+'</strong>'+(price?'<em>Sell for '+gold(price)+' each</em>':'')
 if(!sheet.open)sheet.showModal()
 $('lootScroll').scrollTop=0
}
function dropMarkup(loot){
 return loot.map(([k,n],i)=>{
  const [icon,name]=k==='gold'?[3,'Gold']:items[k]
  return '<div style="animation-delay:'+i*70+'ms"><button class="inspectDrop" aria-label="Inspect '+name+', gained '+n+'" onclick="inspectDrop(\''+k+'\')">'+art(icon)+'<strong>+'+n+'</strong><em>'+name+'</em></button></div>'
 }).join('')
}



let previousCycle=cycle()
setInterval(()=>{
 if(cycle()===previousCycle)return
 previousCycle=cycle()
 s.wins={}
 if(party)leaveParty('The siege has ended.')
 if(s.foe?.boss){s.foe=null;if($('sheet').open)show('Siege ended','<p>A new round of tavern encounters has begun.</p>')}
 draw();window.realm?.repaint()
},10000)

if(!s.lesson)grantClassWeapon()
draw()
$('sheet').addEventListener?.('cancel',e=>{
 e.preventDefault()
 if(menuTrail.length>1)menuBack()
 else if(!s.lesson)closePanel()
})
if(s.lesson){
 resumeLesson()
}else startGPS()

// Always check the published HTML, even when an old Safari tab or bookmark supplied its own version.
function watchRelease(){
 const current=Number(document.documentElement.dataset.release)
 let checking=false,pending=0,busyUntil=0,changing=false
 const fingers=new Set()
 function apply(){
  if(changing||pending<=current||document.hidden||$('sheet').open||fingers.size||Date.now()<busyUntil||!$('saveWarning').hidden)return
  const url=new URL(location.href)
  url.searchParams.set('v',pending)
  url.searchParams.set('fresh',Date.now())
  changing=true
  location.replace(url.href)
 }
 async function check(){
  if(checking||changing||document.hidden||navigator.onLine===false)return
  checking=true
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000)
  try{
   const response=await fetch('./index.html?check='+Date.now(),{cache:'no-store',signal:controller.signal})
   if(!response.ok)return
   const source=await response.text()
   const next=Number(source.match(/data-release="(\d+)"/)?.[1])
   if(next>current&&source.includes('game.js?v='+next+'"')&&source.includes('map.js?v='+next+'"')){
    pending=next
    apply()
   }
  }catch{}finally{clearTimeout(timer);checking=false}
 }
 document.addEventListener('pointerdown',e=>fingers.add(e.pointerId),true)
 for(const type of ['pointerup','pointercancel'])document.addEventListener(type,e=>{fingers.delete(e.pointerId);busyUntil=Date.now()+1500},true)
 document.addEventListener('visibilitychange',()=>{fingers.clear();if(!document.hidden)check()})
 window.addEventListener('pageshow',check)
 window.addEventListener('online',check)
 setInterval(check,90000)
 setInterval(()=>{if(pending&&navigator.onLine!==false)apply()},2000)
}
watchRelease()
