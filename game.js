const $=id=>document.getElementById(id),key='realmwalker.road.1'
const s={mana:100,ether:1,bandages:0,ores:0,gems:0,claims:{},hp:100,wood:0,combat:0,fishing:0,travel:0,gold:0,logs:0,pelts:0,fish:0,potions:3,head:0,body:0,helm:0,armor:0,guild:'',distance:0,rolls:0,kills:0,wins:{},foe:null}
try{Object.assign(s,JSON.parse(localStorage.getItem(key)))}catch{}
let lastFix=0,session=0,watch=null,anchor=null,statusText='',page='',active=null,accuracyM=Infinity,arrival='',lastHarvest=0
const live=()=>watch!==null
const lvl=x=>Math.min(100,1+Math.floor(x/100))
const level=()=>lvl(s.combat+s.wood+s.fishing+s.travel)
const maxHP=()=>100+(level()-1)*5
window.wardenGear=()=>({head:s.head,body:s.body})
const armor=()=>s.head*2+s.body*4
const gold=n=>n.toLocaleString()+' g'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const art=(i,cls='')=>i>=16?'<span class="art loot '+cls+'" style="background-position:'+i%2*100+'% '+Math.floor((i-16)/2)*100+'%"></span>':`<span aria-hidden="true" class="art ${cls}" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></span>`
const btn=(label,fn,cls='primary',off=false)=>`<button class="${cls}" onclick="${fn}" ${off?'disabled':''}>${label}</button>`
const row=(icon,name,detail,action='')=>`<div class="row">${art(icon)}<div><strong>${name}</strong><em>${detail}</em></div>${action}</div>`
const bar=(n,max)=>`<div class="meter"><b style="width:${Math.min(100,100*n/max)}%"></b></div>`
function draw(){
 try{localStorage.setItem(key,JSON.stringify(s))}catch{$('saveWarning').hidden=false}
 document.documentElement.classList.toggle('waiting',!live()||!lastFix)
 $('hp').style.width=100*s.hp/maxHP()+'%'
 $('level').textContent='Lv '+level()+' · '+s.hp+' HP'
 $('coins').textContent=gold(s.gold)+' · '+s.mana+' MP';$('mp').style.width=s.mana+'%'
 if(s.foe?.boss&&s.foe.slot!==cycle())s.foe=null
 const f=s.foe
 window.realm?.foe?.(f?.boss?null:f?.icon)
 $('encounter').hidden=!f
 $('encounter').innerHTML=f?art(f.icon)+'<span>'+f.name+' · Lv '+f.level+'</span>':''
}
function hide(){$('sheet').close();page='';if(photoURL){URL.revokeObjectURL(photoURL);photoURL=''}}
function show(title,body,actions='',tag='Realmwalker'){
 const sheet=$('sheet')
 $('content').innerHTML='<small>'+tag+'</small><h2>'+title+'</h2>'+body+actions
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
const notice=msg=>msg?'<p class="notice">'+msg+'</p>':''
const items={
 bandages:[16,'Bandages',0],ether:[17,'Mana potion',0],ores:[18,'Iron ore',15],gems:[19,'Gems',40],
 potions:[14,'Healing draught',0],fish:[12,'River trout',8],logs:[13,'Oak logs',6],pelts:[5,'Wolf pelts',12],
 helm:[15,'Warden helm',0],armor:[2,'Warden plate',0]
}
const skills=[['combat',15,'Combat','Win encounters'],['wood',13,'Woodcutting','Chop enchanted oaks'],['fishing',12,'Fishing','Cast near waterways'],['travel',1,'Exploration','Walk with GPS']]
function panel(id,msg=''){
 page=id
 if(id==='gps')return show('Location','<p>'+esc(statusText||'GPS paused')+'</p><p>Stay on public paths and stop before interacting. You can play from nearby. No need to enter buildings or approach the water.</p><p>OpenFreeMap, Esri and local GIS services receive your IP and map area. The photo view requests the mapped shop area from Oregon OSIP or USGS. Exact GPS fixes stay in memory on this device. Progress pauses above 25 m uncertainty.</p>',live()?btn('Pause GPS','stopGPS();hide()'):btn('Retry GPS','startGPS()'))
 if(id==='bag'){
  const slots=Object.entries(items).filter(([k])=>s[k]>0).map(([k,[i,n]])=>btn(art(i)+'<b>'+s[k]+'</b><span>'+n+'</span>',"item('"+k+"')",'slot'))
  show('Backpack',notice(msg)+'<div class="grid">'+slots.join('')+'<div class="slot empty"></div>'.repeat(12-slots.length)+'</div><p>Tap an item to inspect or use it.</p>',btn('Marketplace',"panel('market')"),gold(s.gold)+' • '+slots.length+' / 12 stacks')
 }
 if(id==='skills')show('Skills','<div class="skills">'+skills.map(([k,i,name,help])=>'<div>'+art(i)+'<strong>'+name+'</strong><b>Level '+lvl(s[k])+'</b>'+bar(lvl(s[k])===100?100:s[k]%100,100)+'<em>'+Math.floor(s[k])+' XP · '+help+'</em></div>').join('')+'</div>',btn('Guild hall',"panel('guild')"),'Total level '+level())
 if(id==='equipment'){
  show('Equipment',notice(msg)+model()+gear('head','helm')+gear('body','armor'),btn('Armor shop',"panel('shop')"),'Defense +'+armor()+' • '+s.hp+' / '+maxHP()+' HP')
 }
 if(['shop','market','guild'].includes(id)){
  const tabs='<div class="tabs">'+[['shop','Outfitter'],['market','Market'],['guild','Guilds']].map(([k,n])=>btn(n,"panel('"+k+"')",id===k?'active':'')).join('')+'</div>'
  let body=''
  if(id==='shop')for(const [k,cost] of Object.entries(prices)){
   const [i,n]=items[k],owned=k!=='potions'&&s[k]
   body+=row(i,n,k==='helm'?'+2 defense':k==='armor'?'+4 defense':'Restores 45 HP',btn(owned?'Owned':gold(cost),"buy('"+k+"')",'buy',owned||cost>s.gold))
  }
  if(id==='market'){
   body='<p>Sell supplies to the traveling merchant.</p>'
   for(const [k,[i,n,c]] of Object.entries(items))if(c)body+=row(i,n+' × '+s[k],gold(c)+' each',btn('Sell all',"sell('"+k+"')",'buy',!s[k]))
  }
  if(id==='guild'){
   body='<p>Join one guild at a time. Earn 25% more XP in its specialty. Switch freely.</p>'
   for(const [k,i,n] of skills)body+=row(i,guilds[k],n,btn(s.guild===k?'Joined':'Join',"join('"+k+"')",'buy',s.guild===k))
  }
  show(id==='shop'?'Shop':id==='market'?'Marketplace':'Guild hall',tabs+notice(msg)+body,'',gold(s.gold)+' • Level '+level())
 }
}
const prices={helm:45,armor:100,potions:12}
const guilds={combat:'Iron Vigil',wood:'Greenwardens',fishing:'Tidecallers',travel:'Wayfinders'}
function gain(k,x){const xp=Math.round(x*(s.guild===k?1.25:1));s[k]+=xp;return xp}
function join(k){s.guild=k;draw();panel('guild','Welcome to the '+guilds[k]+'.')}
function buy(k){
 if(!(k in prices)||prices[k]>s.gold||k!=='potions'&&s[k])return
 s.gold-=prices[k];s[k]++;draw();panel('shop',items[k][1]+' added to your backpack.')
}
function sell(k){
 const total=s[k]*items[k][2]
 if(!total)return
 s.gold+=total;s[k]=0;draw();panel('market','Received '+gold(total)+'.')
}
function gear(slot,k){
 const [i,n]=items[k]
 return row(i,slot==='head'?'Head':'Chest',s[slot]?n:'Empty slot',btn(s[slot]?'Remove':s[k]?'Equip':'Shop',s[k]?"equip('"+k+"')":"panel('shop')",'buy'))
}
function equip(k){if(!s[k])return;const slot=k==='helm'?'head':'body';s[slot]=s[slot]?0:1;draw();panel('equipment')}
function item(k){
 const [i,n,c]=items[k],eat=['fish','potions','bandages','ether'].includes(k),wear=k==='helm'||k==='armor'
 show(n,art(i,'large')+'<p>Owned × '+s[k]+'<br>'+(eat?k==='ether'?'Restores 40 MP':'Restores '+(k==='potions'?45:20)+' HP':wear?'Wear this in Equipment.':'Market value · '+gold(c)+' each')+'</p>',(eat?btn('Use',"consume('"+k+"')",'primary',k==='ether'?s.mana>=100:s.hp>=maxHP()):wear?btn('Equipment',"panel('equipment')"):btn('Market',"panel('market')"))+btn('Back',"panel('bag')",''))
}
function consume(k){
 if(k==='ether'){if(s[k]&&s.mana<100){s[k]--;s.mana=Math.min(100,s.mana+40);draw()}}else if(s[k]&&s.hp<maxHP()){s[k]--;s.hp=Math.min(maxHP(),s.hp+(k==='potions'?45:20));draw()}
 panel('bag')
}
function model(){return window.realm?.model?'<canvas id="modelPreview" width="420" height="420"></canvas>':'<img src="hero.png" alt="Road warden">'}
function character(){show('Road warden',model()+'<p>Level '+level()+' · '+s.hp+' HP · '+s.kills+' victories<br>'+esc(guilds[s.guild]||'No guild')+'</p>',btn('Guild hall',"panel('guild')")+btn('Equipment',"panel('equipment')",''))}
const period=7200000
const cycle=()=>Math.floor(Date.now()/period)
function hash(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);h=Math.imul(h^(h>>>16),2246822507);return (h^(h>>>13))>>>0}
const names=['Goblin','Wolf','Highwayman','Tavern','Dragon','Werewolf','Demon']
function bossFor(id){
 const slot=cycle(),seed=id+'/'+slot
 if(s.wins[id]===slot||hash(seed)%4!==0)return null
 const icon=8+hash(seed+'type')%3
 return {name:names[icon-4],icon,level:25+hash(seed+'level')%76,slot,id,boss:true}
}
const validFix=()=>live()&&lastFix>0&&accuracyM<=25&&Date.now()-lastFix<90000
const inReach=o=>validFix()&&window.realm.range(o)<=65
function siteName(o){return o.kind==='inn'?'The Golden Stag':o.kind==='fish'?'Fishing waters':'Enchanted forest'}
let siteList=[]
function onSites(list,scouting){
 if(scouting||!validFix()||document.hidden)return
 const inn=list.find(o=>o.kind==='inn'&&inReach(o))
 if(inn)recoverAt=inn
 if(!inn){if(!list.some(o=>o.id===arrival&&window.realm.range(o)<85))arrival='';return}
 if(list.some(o=>o.id===arrival&&window.realm.range(o)<85)||$('sheet').open||s.foe)return
 arrival=inn.id
 visitSite(inn)
}
function nearbyPanel(){
 siteList=window.realm.sites().sort((a,b)=>window.realm.range(a)-window.realm.range(b)).slice(0,10)
 show('Nearby',siteList.map((o,i)=>{
  const boss=o.kind==='inn'&&bossFor(o.id)
  return row(boss?boss.icon:o.kind==='inn'?7:o.kind==='fish'?12:11,boss?boss.name+' · Lv '+boss.level:siteName(o),Math.round(window.realm.range(o))+' m'+(o.label?' · '+esc(o.label):''),btn('View','visitSite(siteList['+i+'])','buy'))
 }).join('')||'<p>Explore to discover shops, parks and water.</p>',btn('Map guide','mapInfo()'),'Within the map area')
}
function visitSite(o,msg=''){
 active=o
 const boss=o.kind==='inn'&&bossFor(o.id)
 const near=inReach(o)
 const detail=near?'Within reach':!validFix()?'Waiting for precise GPS':'Within 65 m to interact · '+Math.round(window.realm.range(o))+' m away'
 const label=esc(o.label||siteName(o))
 if(boss){
  const mins=Math.max(1,Math.ceil(((boss.slot+1)*period-Date.now())/60000))
  return show(boss.name+' · Lv '+boss.level,art(boss.icon,'large')+'<p>'+label+'<br>'+detail+'<br>Boss departs in '+mins+' min</p>'+notice(msg),btn('Challenge','challenge()','primary',!near||!!s.foe)+(s.foe?btn('Current encounter','battle()',''):''),'Tavern siege')
 }
 if(o.kind==='inn'){
  if(near){arrival=o.id;return innView(o)}
  return show('The Golden Stag',art(7,'large')+'<p>'+label+' · '+detail+'</p>',btn('Close','hide()'),'Wayside tavern')
 }
 const fish=o.kind==='fish'
 show(siteName(o),art(fish?12:11,'large')+notice(msg)+'<p>'+detail+'<br>Stay on a public path to gather.</p>',btn(fish?'Cast line':'Chop oak','gather()','primary',!near)+btn('Backpack',"panel('bag')",''),fish?'Fishing':'Woodcutting')
}
function gather(){
 if(!inReach(active))return visitSite(active)
 if(Date.now()-lastHarvest<1100)return
 lastHarvest=Date.now()
 const fish=active.kind==='fish',k=fish?'fishing':'wood',count=1+Math.floor(lvl(s[k])/10)
 s[fish?'fish':'logs']+=count
 const xp=gain(k,15);draw();visitSite(active,'+'+count+(fish?' trout':' oak logs')+' · +'+xp+' XP')
}
function challenge(){
 const boss=bossFor(active.id)
 if(!boss||!inReach(active)||s.foe)return visitSite(active)
 spawn(boss);battle()
}
function spawn(f){
 const hp=f.boss?120+f.level*8:24+f.level*5
 s.foe={...f,hp,max:hp,guard:false,turn:0};draw()
}
function walk(m){
 s.distance+=m
 while(s.distance>=18){
  s.distance-=18;gain('travel',3)
  if(s.foe)continue
  if(Math.random()<.4||++s.rolls>=5){
   s.rolls=0
   const rank=level(),icon=4+Math.floor(Math.random()*3)
   const enemy=Math.max(1,Math.min(rank<=10?10:100,rank+Math.floor(Math.random()*3)-1))
   spawn({icon,name:names[icon-4],level:enemy})
  }
 }
 draw()
}
function battle(note=''){
 const f=s.foe
 if(!f)return hide()
 if(f.boss&&f.slot!==cycle()){s.foe=null;draw();return show('The siege has ended','<p>The tavern is quiet again.</p>')}
 const power=12+level()*2+lvl(s.combat)
 const warning=f.turn%3===2
 show(f.name+' · Lv '+f.level,art(f.icon,'large')+bar(f.hp,f.max)+'<p>'+f.hp+' / '+f.max+' HP</p>'+notice(note)+'<p>You · '+s.hp+' / '+maxHP()+' HP · '+s.mana+' MP<br>'+(f.guard?'Counter ready · Double damage':warning?'Heavy attack coming. Brace now.':'Choose your move.')+'</p>',btn('Strike · '+power*(f.guard?2:1),'fight(0)')+btn('Arcane · 20 MP','fight(3)','',s.mana<20)+btn('Brace','fight(1)','',f.guard)+btn('Heal × '+s.potions,'fight(2)','',!s.potions||s.hp>=maxHP())+btn('Retreat','retreat()',''),f.boss?'Tavern siege':'Road encounter')
}
function retreat(){s.foe=null;draw();hide();window.realm.repaint()}
function fight(action){
 const f=s.foe
 if(!f)return
 if(f.boss&&f.slot!==cycle())return battle()
 if(action===1&&!f.guard){f.guard=true;f.turn++;draw();return battle('Blocked the attack.')}
 if(action===2){
  if(!s.potions||s.hp===maxHP())return
  s.potions--;s.hp=Math.min(maxHP(),s.hp+45);draw();return battle('You drank a healing draught.')
 }
 if(action===3){if(s.mana<20)return;s.mana-=20}
 f.hp-=(12+level()*2+lvl(s.combat))*(f.guard?2:1)*(action===3?2:1);f.guard=false
 if(f.hp<=0){
  const reward=f.boss?100+f.level*3:8+f.level*2,xp=gain('combat',f.boss?160:35)
  s.gold+=reward;s.kills++;if(f.icon===5)s.pelts++
  if(f.boss)s.wins[f.id]=cycle()
  s.foe=null;draw();window.realm.repaint()
  return show('Victory',art(3,'large')+'<p>+'+gold(reward)+' · +'+xp+' combat XP'+(f.icon===5?'<br>+1 wolf pelt':'')+'</p>',btn('Continue','hide()'))
 }
 const damage=Math.max(1,Math.round((f.boss?14+f.level*1.6:6+f.level*.86)-armor()))*(f.turn++%3===2?2:1)
 s.hp-=damage
 if(s.hp<=0){
  s.hp=Math.ceil(maxHP()/2);s.foe=null;draw()
  return show('You withdrew','<p>You recover at half health. Your items are safe.</p>',btn('Continue','hide()'))
 }
 draw();battle('You took '+damage+' damage.')
}

function stopGPS(){
 if(live())navigator.geolocation.clearWatch(watch)
 session++;lastFix=0;watch=null;anchor=null;window.realm?.clear();draw()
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
 if(!window.isSecureContext||!navigator.geolocation)return show('GPS unavailable','<p>Open this game in Safari over HTTPS with location services enabled.</p>',btn('Close','hide()'))
 if(!resume)hide();statusText='Finding'
 const current=++session
 watch=navigator.geolocation.watchPosition(fix=>{if(current===session)gpsFix(fix)},err=>{
  if(!live()||current!==session)return
  if(err.code!==1){
   statusText='Searching';anchor=null;lastFix=0;window.realm?.clear('Looking for GPS…');draw();return
  }
  stopGPS();show('Allow location','<p>Enable location for this site in Safari and switch on Precise Location. The game needs a real position to show your street.</p>',btn('Retry GPS','startGPS()'))
 },{enableHighAccuracy:true,maximumAge:0,timeout:25000})
 draw()
}
document.addEventListener('visibilitychange',()=>{
 anchor=null
 if(!document.hidden&&live()){stopGPS();startGPS(true)}
})
function mapInfo(){
 show('Explore the realm','<p>'+esc(window.realm.details())+'</p>'+row(7,'Taverns','Clusters of shops share a stop. Rest within 65 m. Every two hours some taverns host a boss.')+row(11,'Enchanted forests','Gather wood near mapped parks. Individual trees are decorative.')+row(12,'Fishing','Cast from a public path within 65 m of mapped water.')+'<p>Swipe to turn, pinch to zoom or Scout to pan. Tap the compass to reset north. Walking may attract foes.</p><em>Local GIS data by Jackson County, Ashland, Medford and RVCOG. Map coverage varies. Stop walking before interacting.</em>',btn('Location',"panel('gps')")+btn('Refresh map','realm.retry();hide()',''))
}
function inspectSite(k){
 show(['Woodland cabin','Wayside tavern','Stone stronghold'][k],'<p>Buildings follow mapped footprints. Look for a tankard or boss marker to visit a tavern.</p>',btn('Nearby','nearbyPanel()'))
}
let knocks=0,photoURL='',recoverAt=null
const cooldown=id=>Math.max(0,(s.claims[id]||0)-Date.now())
const clockText=ms=>Math.floor(Math.ceil(ms/1000)/60)+':'+String(Math.ceil(ms/1000)%60).padStart(2,'0')
function hearth(){
 if(!recoverAt||!inReach(recoverAt)||bossFor(recoverAt.id)||s.foe||document.hidden)return false
 const hp=s.hp,mp=s.mana
 s.hp=Math.min(maxHP(),s.hp+Math.ceil(maxHP()/10))
 s.mana=Math.min(100,s.mana+10)
 if(s.hp!==hp||s.mana!==mp)draw()
 return true
}
function updateInn(){
 const ready=hearth()
 if(!$('sheet').open||!$('resting')||!active)return
 $('resting').textContent=(ready?'By the hearth':'Recovery paused')+' · '+s.hp+' HP · '+s.mana+' MP'
 const wait=cooldown(active.id)
 if($('timer'))$('timer').textContent=wait?'Loot returns in '+clockText(wait):'Knock for loot'
 if($('knock')){
  $('knock').disabled=!!wait||!inReach(active)||!!bossFor(active.id)
  if(!wait&&knocks===10){knocks=0;$('percent').textContent='Tap to knock';$('fill').style.width='0%';$('drops').innerHTML=''}
  const repeat=$('timer')?.parentElement
  if(repeat?.classList?.contains('again')){repeat.hidden=!wait;repeat.disabled=true}
 }
}
setInterval(updateInn,1000)
function innView(o){
 recoverAt=o;knocks=0
 show('The Golden Stag','<img class="interior" src="tavern.png" alt="A glowing hearth and friendly innkeeper"><p id="resting"></p><p>“Welcome in, traveler. Knock on the sign for your bundle.”</p>',btn('<span id="timer">Knock for loot</span>','beginKnock()')+btn('Shop',"panel('shop')",''),esc(o.label||'Wayside tavern'))
 updateInn()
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
 beginKnock()
}
function fallbackPhoto(img){
 img.onerror=null;img.src='tavern.png';$('photoSource').textContent='Tavern artwork · No aerial photo available'
}
function beginKnock(){
 const o=active
 if(!inReach(o)||bossFor(o.id))return visitSite(o)
 knocks=0
 const src=imagery(o)
 show('Knock for loot',`<p id="resting"></p><button id="knock" onclick="tapTavern()" aria-label="Knock on the tavern"><img referrerpolicy="no-referrer" id="shopPhoto" onerror="fallbackPhoto(this)" src="${src?.url||'tavern.png'}" alt="Tavern location"><span id="percent">Tap to knock</span></button><div class="meter knockBar"><b id="fill" style="width:0%"></b></div><em id="photoSource">${src?'Aerial view · '+src.name:'Tavern artwork'}</em><label class="local">Use my storefront photo<input hidden type="file" accept="image/*" onchange="choosePhoto(this)"></label><button id="resetPhoto" hidden onclick="resetPhoto()">Remove photo</button><div id="drops"></div>`,btn('<span id="timer">Knock for loot</span>','beginKnock()','again')+btn('Inside','visitSite(active)',''),esc(o.label||'The Golden Stag'))
 updateInn()
 localPhoto(o.id).then(file=>{if(file&&active===o)setPhoto(file)}).catch(()=>{})
}
function rollLoot(id){
 if(cooldown(id))return []
 const pool=['bandages','potions','ether','logs','ores','gems']
 const loot=[['gold',5+Math.floor(Math.random()*21)]]
 const count=2+Math.floor(Math.random()*2)
 for(let i=0;i<count;i++){
 const k=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
 loot.push([k,k==='gems'?1:1+Math.floor(Math.random()*3)])
 }
 for(const [k,n] of loot)s[k]+=n
 s.claims[id]=Date.now()+300000
 for(const [k,t] of Object.entries(s.claims))if(t<=Date.now())delete s.claims[k]
 draw();return loot
}
function tapTavern(){
 const o=active
 if(!o||o.kind!=='inn'||!inReach(o)||bossFor(o.id)||cooldown(o.id)||knocks>=10)return
 knocks++
 const img=$('shopPhoto')
 if(img.animate&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)img.animate([{transform:'translateX(-5px) rotate(-1deg) scale(1.05)'},{transform:'translateX(5px) rotate(1deg) scale(1.05)'},{transform:'none'}],140)
 $('percent').textContent=$('fill').style.width=knocks*10+'%'
 if(knocks!==10)return
 const loot=rollLoot(o.id)
 $('drops').innerHTML=loot.map(([k,n],i)=>'<div style="animation-delay:'+i*70+'ms">'+art(k==='gold'?3:items[k][0])+'<strong>+'+n+'</strong><em>'+(k==='gold'?'Gold':items[k][1])+'</em></div>').join('')
 $('knock').disabled=true
 updateInn()
}

let previousCycle=cycle()
setInterval(()=>{
 if(cycle()===previousCycle)return
 previousCycle=cycle()
 s.wins={}
 if(s.foe?.boss){s.foe=null;if($('sheet').open)show('Siege ended','<p>A new round of tavern encounters has begun.</p>')}
 draw();window.realm?.repaint()
},10000)

draw()
startGPS()
