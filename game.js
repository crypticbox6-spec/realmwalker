const $=id=>document.getElementById(id), key='realmwalker.road.1'
const fresh=()=>({m:0,hp:100,enemy:48,logs:0,guard:false,done:false})
let s={...fresh(),wood:0,combat:0,gold:0,pelts:0,runs:0}
try{Object.assign(s,JSON.parse(localStorage.getItem(key)))}catch{}
let lastFix=0,session=0,watch=null,anchor=null,statusText='',page=''
const live=()=>watch!==null
const lvl=x=>1+Math.floor(x/100)
const remaining=n=>Math.max(0,Math.ceil(n-s.m))
const next=()=>s.logs<3?'oak':s.enemy?'wolf':'keep'
const target=()=>({oak:12,wolf:24,keep:60}[next()])
function draw(){
 try{localStorage.setItem(key,JSON.stringify(s))}catch{$('saveWarning').hidden=false}
 document.documentElement.classList.toggle('waiting',!live()||!lastFix)
 $('hp').style.width=s.hp+'%'
 $('level').textContent='Lv '+lvl(s.wood+s.combat)+' · '+s.hp+' HP'
 $('gps').textContent=live()?'GPS · '+statusText:'Retry GPS'
 $('gps').className=live()?'on':''
 for(const [id,name,n] of [['oak','Oak',12],['wolf','Wolf',24],['keep','Highkeep',60]]){
  $(id).textContent=name+' · '+(remaining(n)?remaining(n)+' m':s.done?'✓':id==='oak'?s.logs+'/3':id==='wolf'?'Fight':'Enter')
  $(id).className='pin'+(remaining(n)?'':' ready')
 }
 $('oak').hidden=s.done||s.logs>=3||!!remaining(12)
 $('keep').hidden=!s.done&&(!!remaining(60)||s.logs<3||!!s.enemy)
 $('wolf').hidden=$('beast').hidden=!s.enemy||!!remaining(24)||s.logs<3
 const objective=s.done?'Reward claimed':next()==='oak'?'Gather oak logs · '+s.logs+'/3':next()==='wolf'?'Defeat the wolf':'Finish patrol · Supply Highkeep'
 $('task').innerHTML='<small>Patrol · '+Math.floor(s.m)+' / 60 m</small>'+objective
 $('step').textContent=s.done?'Next patrol':remaining(target())?(!live()?'Retry GPS':!lastFix?'Finding GPS…':'Patrol journal'):({oak:'Chop oak',wolf:'Face wolf',keep:'Claim reward'}[next()])
}
function walk(m){if(!s.done){s.m=Math.min(60,s.m+m);draw()}}
function step(){
 if(s.done)return panel('keep')
 if(!remaining(target()))return panel(next())
 if(!live())return startGPS()
 panel('keep')
}
function hide(){$('sheet').close();page=''}
function show(title,body,actions=''){
 $('content').innerHTML='<small>Realmwalker</small><h2>'+title+'</h2>'+body+actions
 if(!$('sheet').open)$('sheet').showModal()
}
const btn=(label,fn)=>'<button class="primary" onclick="'+fn+'">'+label+'</button>'
function panel(id){
 page=id
 
 if(id==='gps')return show('Walking mode','<p>Walk in any safe direction with this page open. Stop before interacting. Stay on public paths. This fantasy map is not for navigation.</p><p>OpenFreeMap, Esri and, near Central Point, Jackson County receive your IP and nearby map tile requests. Exact GPS fixes stay in memory on this device. Walking credit pauses if accuracy is worse than 25 m. '+(live()?'Signal · '+statusText:'GPS is required to move.')+'</p>',live()?btn('Stop GPS','stopGPS();hide()'):btn('Enable GPS','startGPS()'))
 if(id==='bag')return show('Travel pack','<p>Oak logs · '+s.logs+' / 3<br>Wolf pelts · '+s.pelts+'<br>Gold · '+s.gold+'</p><p>Completed patrols · '+s.runs+'</p>',btn('Return to road','hide()'))
 if(id==='skills')return show('Skills',['Woodcutting','Combat'].map((name,i)=>{
  const xp=i?s.combat:s.wood
  return '<p>'+name+' · Level '+lvl(xp)+'<progress max="100" value="'+xp%100+'"></progress>'+xp%100+' / 100 XP</p>'
 }).join('')+'<p>Each skill level improves your '+ 'harvest XP or combat damage.</p>',btn('Return to road','hide()'))
 if(id==='keep'){
  if(s.done)return show('Highkeep supplied','<p>The carpenter takes your oak logs. The bridge will hold another winter.</p><p>+30 gold · Health restored</p>',btn('Start another patrol','again()'))
  return show('The King’s Road','<p>The bridge needs repairs. Bring three logs to Highkeep and clear the road.</p><p>'+s.logs+'/3 oak logs · '+(s.enemy?'Wolf at large':'Wolf defeated')+'<br>Patrol · '+Math.floor(s.m)+' / 60 m</p>',remaining(60)||s.enemy||s.logs<3?btn('Back to road','hide()'):btn('Deliver for 30 gold','claim()'))
 }
 const d=remaining(id==='oak'?12:24)
 if(d)return show(id==='oak'?'Old oak':'Grey wolf','<p>Travel another '+d+' m to reach this encounter.</p>',btn('Back to road','hide()'))
 if(id==='oak')return show('Old oak','<p>Gathered '+s.logs+' of 3 logs</p>',btn('Chop · +'+(19+lvl(s.wood))+' XP','chop()'))
 if(id==='wolf'&&s.enemy)fightView('')
}
function chop(){
 if(s.done||remaining(12)||s.logs>=3)return
 s.wood+=19+lvl(s.wood);s.logs++;draw()
 if(s.logs===3)show('Timber gathered','<p>Three oak logs are in your pack.</p>',btn('Continue','hide()'))
 else panel('oak')
}
function fightView(note){
 show('Grey wolf','<img src="wolf.png" alt=""><p>Wolf · '+s.enemy+' HP<progress max="48" value="'+s.enemy+'"></progress>You · '+s.hp+' HP</p><p>'+note+'</p><p>'+(s.guard?'Your next strike is doubled.':'Brace to block and double your next strike.')+'</p>',btn('Strike · '+((15+lvl(s.combat))*(s.guard?2:1)),'fight(false)')+(s.guard?'':btn('Brace','fight(true)')))
}
function fight(brace){
 if(remaining(24)||!s.enemy)return
 if(brace){s.guard=true;draw();return fightView('You blocked the wolf.')}
 s.enemy=Math.max(0,s.enemy-(15+lvl(s.combat))*(s.guard?2:1));s.guard=false
 if(!s.enemy){
  s.combat+=40;s.pelts++;draw()
  return show('Road cleared','<p>+40 combat XP · +1 wolf pelt</p>',btn('Continue','hide()'))
 }
 s.hp-=18;draw();fightView('The wolf bites for 18 damage.')
}
function claim(){
 if(s.done||s.enemy||s.logs!==3||remaining(60))return
 s.done=true;s.gold+=30;s.runs++;s.hp=100;s.logs=0;draw();panel('keep')
}
function again(){if(s.done){Object.assign(s,fresh());hide();draw()}}
function stopGPS(){
 if(live())navigator.geolocation.clearWatch(watch)
 session++;lastFix=0;watch=null;anchor=null;window.realm?.clear();draw()
}
function gpsFix({coords:c,timestamp:t}){
 if(!live()||document.hidden)return
 if(t<=lastFix)return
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
function startGPS(){
 if(live())return
 if(!window.isSecureContext||!navigator.geolocation)return show('GPS unavailable','<p>Open this game in Safari over HTTPS with location services enabled.</p>',btn('Close','hide()'))
 hide();statusText='Finding'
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
 if(!document.hidden&&live()){stopGPS();startGPS()}
})
draw()
startGPS()
function mapInfo(){
 show('The realm around you','<p>'+realm.details()+'</p><p>Cabins mark small buildings. Larger footprints become taverns and tall or sprawling buildings become castles. Dirt trails follow mapped streets.</p><p>Swipe sideways to turn, or tap the arrows. Follow points the camera along your walking direction. Scout lets you drag the map. Pinch to zoom, twist to rotate, or tap N to face north. Tap 1:1 for mapped outlines. The blue circle shows GPS uncertainty. Tap a roof to identify it. Local GIS data by Jackson County, Ashland, Medford and RVCOG. OpenStreetMap and Microsoft supplement coverage. Buildings can be missing or outdated. Walk anywhere safe to unlock encounters. The patrol destination is fictional.</p>',live()?btn('Refresh map','realm.retry();hide()'):btn('Use GPS',"panel(&quot;gps&quot;)"))
}
function inspectSite(kind){
 show(['Woodland cabin','Wayside tavern','Stone stronghold'][kind],'<p>'+['A small building','A larger building','A tall or expansive building'][kind]+' on the map. This landmark is scenery. No visit is needed.</p>',btn('Continue','hide()'))
}

function character(){show('Road warden',(realm.model?'<canvas id="modelPreview" width="420" height="420"></canvas>':'<img src="hero.png" alt="Road warden">')+'<p>Level '+lvl(s.wood+s.combat)+' · '+s.hp+' HP</p>',btn('Continue','hide()'))}
