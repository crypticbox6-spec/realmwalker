'use strict'
const $=id=>document.getElementById(id),B=Book,A=$('app')
let state,u,p,page='Vale',modal='',busy=false,stamp=0,last='',timer,slot=0,secret='',role='Warrior',demo=true,mode='register',queued=null,polling=false,market='Friends'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
function btn(text,op,k='',cls='',off=false,more={}){
 return `<button type="button" data-a="${esc(JSON.stringify({op,k,...more}))}" class="${cls}" ${off?'disabled':''}>${text}</button>`
}
const link=(text,k,cls='')=>btn(text,'page',k,cls)
const action=(text,op,extra={},cls='',off=false)=>btn(text,op,'',cls,off,extra)
const icon=(i,src='icons',n=4)=>`<i class="art" style="background-image:url(../${src}.webp);background-size:${100*n}% ${100*n}%;background-position:${(i%n)*100/(n-1)}% ${Math.floor(i/n)*100/(n-1)}%"></i>`
const face=r=>r==='Priest'?icon(0,'priest',2):icon([0,1,2][B.classes.indexOf(r)],'skills',3)
const card=(body,c='')=>'<section class="card '+c+'">'+body+'</section>'
const row=(a,b,c='',pic='')=>`<div class="row">${pic}<div><strong>${a}</strong><small>${b}</small></div>${c}</div>`
const bar=(n,m,c='')=>`<div class="bar ${c}"><i style="width:${Math.max(0,Math.min(100,n/m*100))}%"></i></div>`
const header=title=>`<header>${link('‹','Vale','minor')}<h2>${title}</h2><span class="gold">${u.gold} g</span>${link('×','Vale','minor')}</header>`
const input=(id,placeholder,value='',type='text')=>`<input id="${id}" type="${type}" autocorrect="off" autocomplete="off" autocapitalize="none" placeholder="${placeholder}" value="${esc(value)}" maxlength="32">`
const select=(id,arr)=>`<select id="${id}">${arr.map(x=>'<option>'+esc(x)+'</option>').join('')}</select>`
function toast(s){clearTimeout(timer);$('toast').textContent=s;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,2750)}
function login(){
 return `<div class="intro"><div class="kicker">Realmwalker · Solo preview</div><h1>The Hollow Vale</h1><p>Enter the Forgotten Crypt</p>
 ${card(`<div class="two">${btn('New traveler','mode','register',mode==='register'?'selected':'')}${btn('Resume','mode','login',mode==='login'?'selected':'')}</div>
 ${input('name','Traveler name',mode==='register'?'vale'+Math.floor(Math.random()*90000+10000):(window.travelers()[0]||''))}
 ${mode==='login'?'<small>Saved here · '+(window.travelers().map(esc).join(', ')||'No travelers yet')+'</small>':`<div class="four">${B.classes.map(r=>btn(face(r)+r,'role',r,'tile '+(r===role?'selected':''))).join('')}</div>
 <div class="two">${btn('Demo · Lv 50','demoMode','yes',demo?'selected':'')}${btn('Fresh · Lv 5','demoMode','no',demo?'':'selected')}</div>
 <small>${demo?'Try every level, preview gear and test events. Bram and Lyra join you in the Crypt.':'Earn levels and unlock the Crypt at Combat 10.'}</small>`}
 ${btn(mode==='login'?'Resume journey':'Enter the Vale','auth','','primary')}
 <small>Fictional trail · Saved in this browser only. Use a made-up name.</small>`)}
 <a href="../">Open live game · v90</a></div>`
}
function vale(){
 const e=B.enemies[u.monster],env=state.env
 const menu=[['Loadout',2],['Gear',0],['Creatures',4],['Companions',5],['Home',7],['Expeditions',1],['Journal',11],['Settings',15]]
 const spot=(k,name,img)=>{const s=u.spots[k];return btn(img+name+'<small>'+(s?(s.rare?'✦ Rare · ':'')+s.hits+'/'+s.goal:'Walk to refresh')+'</small>','gather',k,'tile '+(s?.rare?'rare':''),!s)}
 return `<div class="field"><div class="banner">
 <div class="between"><div class="badge"><strong>${u.id} · ${u.role}</strong><small>Combat ${u.level} · ${u.gold} g</small>${bar(u.level===100?1:u.skills.Combat,u.level===100?1:u.level*100,'xp')}</div>${link(env.weather+' · '+(env.night?'Night':'Day')+'<small>'+u.steps+' steps</small>','Settings','minor')}</div>
 <div class="waypoint">${link('⌖  Trail map','Trail map','minor')}</div></div>
 <div class="wrap"><div class="between"><div><span class="kicker">Test trail · ${u.trail+1} / 8</span><h2>${B.places[u.trail]}</h2></div>${action('Walk 25 steps','walk',{n:25},'good')}</div>
 <div class="trail">${B.places.map((x,i)=>'<i class="'+(i===u.trail?'on':'')+'"></i>').join('')}</div>
 <p>${esc(u.notice)}</p>
 ${u.find?card(row(u.find,({Chest:'Open a roadside cache',Merchant:'Two portal scrolls · 45 g',Spring:'Bottle spring water',Ambush:'A wild enemy blocks the trail','Meteor shower':'Uncover a rare ore vein'})[u.find],u.find==='Ambush'?action('Fight','create',{kind:'wild'}):btn('Inspect','find',u.find,'good'))):''}
 <div class="two">${action('Fight<br>'+e.name,'create',{kind:'wild'},'primary')}${link('Forgotten Crypt<br><small>'+(u.trail===2?'Entrance here':'Portal · '+(u.bag['Portal scroll']||0))+'</small>','Expeditions','primary')}</div>
 <div class="grid">${spot('tree','Chop',icon(3,'skills',3))}${spot('rock','Mine',icon(8,'skills',3))}${spot('fish','Fish',icon(4,'skills',3))}</div>
 <div class="four">${menu.map(([label,i])=>link(icon(i)+label,label,'tile')).join('')}</div>

 ${u.mapGoal!==null?'<p>Treasure at '+B.places[u.mapGoal]+' · '+((8+u.mapGoal-u.trail)%8*25)+' steps ahead</p>':btn('Read treasure map × '+(u.bag['Treasure map']||0),'track','','',!u.bag['Treasure map'])}
 <small>Fictional trail · ${u.demo?'Demo':'Progression'} · No GPS</small></div></div>`
}
function expeditions(){
 const remote=u.trail!==2,n=u.bag['Portal scroll']||0
 return card(`<span class="kicker">Combat 10 · 4 rooms</span><h2>The Forgotten Crypt</h2><p>Skeleton guards · Undead archers · Giant Spider · Skeleton King</p>
 <small>Gravewarden equipment · 5% Crypt Stag chance</small>
 ${action(remote?'Remote entry · 1 scroll':'Enter at the Abbey','create',{kind:'crypt'},'primary',u.level<10||(remote&&!n))}
 <p>${remote?'Walk '+((10-u.trail)%8*25)+' steps to Abbey Ruins for free entry.':'You are at the entrance.'} ${n} scrolls left. Charged at battle start.</p>${btn('Buy a scroll · 80 g','scroll','','',u.gold<80)}`)+
 card(`<h3>Combat 25</h3>${action('Tavern boss','create',{kind:'boss'},'',u.level<25)}`)
}
const me=()=>p.members.find(m=>m.id===u.id)
const partyRole=m=>m.role==='Warrior'?'Tank':m.role==='Priest'?'Healer':'Damage'
const memberName=m=>m.left?'Departed':m.id===u.id?'You':m.bot?m.id==='tank'?'Bram':'Lyra':m.id
function statusLine(m,f){
 const active=[]
 if(m.renew)active.push('Renew '+m.renew)
 if(m.rage)active.push('Rage '+m.rage)
 if(m.save)active.push('Death ward')
 if(m.haste)active.push('Speed '+m.haste+'%')
 if(m.evade)active.push('Evade '+m.evade)
 if(m.guard)active.push('Guard')
 if(m.dot)active.push('Wounded '+m.dot)
 if(m.weak||m.slow)active.push('Weakened')
 if(f.dot)active.push('Enemy DOT '+f.dot)
 if(f.shield)active.push('Enemy shield '+f.shield)
 if(f.stun)active.push('Enemy stunned')
 if(f.slow)active.push('Chilled '+f.slow)
 if(p.taunt)active.push('Taunt')
 return active.join(' · ')
}
function group(){
 const title={duel:'Friendly duel',crypt:'Forgotten Crypt',raid:'Guild raid',boss:'Tavern boss',wild:'Encounter'}[p.kind]
 if(p.phase==='lobby'){
  const html=seats(p,memberName,partyRole,face,Object.fromEntries(B.classes.map(r=>[r,[r]])))
  return `<div class="wrap"><div class="kicker">Party lobby · <span id="timer"></span></div><h1>${title}</h1>${card(`<h3>Solo expedition</h3>${p.kind==='duel'?html.split('<div class="seat emptySeat">')[0]:html}<small>${p.kind==='duel'?'Ask a friend to join.':'Bram and Lyra fill spare seats. Each player has ten seconds. A basic attack plays on timeout.'}</small>
 ${me().remote?'<p>Spends 1 portal scroll at the start.</p>':''}${btn(me().ready?'Ready ✓':'Ready up','ready','','primary',me().ready)}${btn('Leave lobby','leave')}`)}</div>`
 }
 if(p.phase==='end')return `<div class="wrap"><span class="kicker">${title}</span><h1>${u.receipt.title}</h1>${card(u.receipt.items.map(i=>row(i,'','✦')).join('')+btn('Return to the Vale','leave','','primary'))}${card(p.log.map(s=>'<p>'+s+'</p>').join(''))}</div>`
 const self=me(),foe=p.foe||p.members.find(m=>m!==self),actor=p.members[p.index],mine=p.phase==='turn'&&actor===self
 const cmd=(k,label,cls,off)=>action(label,'move',{seq:p.seq,k},cls,!mine||off)
 const skill=k=>{if(!k)return '<span></span>';const a=B.ability[k];return btn(rune(a)+k+'<small>'+a.mp+' MP</small>','cast',k,'spell',!mine||self.mp<a.mp,{seq:p.seq})}
 return `<div class="field"><div class="banner"><div class="headbox"><small>${p.kind==='crypt'?'Room '+(p.room+1)+' / 4':title} · Round ${p.round}</small><h2>${foe.name||foe.id}</h2>${bar(foe.hp,foe.max)}<small>${foe.hp} / ${foe.max} HP ${p.round%3===0&&p.foe?' · '+(p.kind==='raid'&&foe.hp<=foe.max*.35?'Eclipse nova':B.enemies[p.enemy].skill):''}</small></div>
 <button id="attack" aria-label="Basic attack" data-a='${JSON.stringify({op:"move",k:"Basic",seq:p.seq})}' ${mine?'':'disabled'}></button></div>
 <div class="wrap battle"><div class="team">${p.members.map(m=>'<div class="'+(actor===m?'active':'')+'">'+memberName(m)+bar(m.hp,m.max)+m.hp+' HP</div>').join('')}</div>
 <div class="log">${p.log[0]||title}</div><div class="effects">${statusLine(self,foe)}</div>
 <div class="between"><strong>${mine?'Your turn':p.phase==='turn'?memberName(actor)+' acts':'Resolving'} · <span id="timer"></span></strong>${btn('Retreat','quit','','minor')}</div>
 <div class="four">${[0,1,2,3].map(i=>skill(self.bar[i])).join('')}</div>
 <div class="grid">${cmd('Basic',({Priest:'Smite',Warrior:'Strike',Mage:'Air blast',Archer:'Quick shot'})[self.role],'primary')}${cmd('Potion','Potion × '+(u.bag.Potion||0),'',!u.bag.Potion)}${cmd('Cooked trout','Trout × '+(u.bag['Cooked trout']||0),'',!u.bag['Cooked trout'])}</div>
 ${card(`<div class="between"><strong>${self.hp} / ${self.max} HP</strong><span>${self.shield||0} shield · ${self.mp} MP</span></div>${bar(self.hp,self.max)}${bar(self.mp,100,'mp')}`)}
 <small>${p.log.slice(1,4).join('  /  ')}</small></div></div>`
}

function loadout(){
 return card(`<span class="kicker">Select a slot, then a skill</span><div class="four">${[0,1,2,3].map(i=>btn(u.bar[i]||'Empty','slot',i,'spell '+(slot===i?'selected':''))).join('')}</div>`)+card(Object.values(B.ability).filter(x=>x.role===u.role).map(x=>row(x.name,'Lv '+x.level+' · '+x.mp+' MP · '+x.desc,action(x.level>u.level?'Locked':'Slot '+(slot+1),'bar',{slot,k:x.name},'',x.level>u.level||slot>u.bar.length),rune(x))).join(''))
}
function gear(){
 const eq=state.equipment
 return card(`<h3>+${eq.power} attack · +${eq.def} defense</h3><small>${Object.entries(eq.stats).map(([k,v])=>k+' '+v+(k==='Mana regen'?' MP':'%')).join(' · ')}</small><small>Speed fills an extra-hit meter. Gravewarden · ${eq.set}/4 · Two pieces grant +5 defense, three grant +12 attack.</small><p>Rune dust × ${u.bag['Rune dust']||0}</p>`)+u.gear.slice().reverse().map(g=>card(`<div class="row">${icon((g.slot==='Weapon'?8:g.slot==='Crown'?0:4)+B.classes.indexOf(g.role),g.slot==='Weapon'||g.slot==='Greaves'?'relics':'regalia')}<div><strong style="color:${B.colors[g.r]}">${g.name} +${g.plus}</strong><small>${B.rarities[g.r]} · ${g.slot} · +${g.slot==='Weapon'?2+g.r*2+g.plus:Math.ceil((2+g.r*2+g.plus)/2)} ${g.slot==='Weapon'?'attack':'defense'}</small></div></div>
 <small>${g.mods.map(x=>x.key+' +'+x.value+(x.key==='Mana regen'?' MP':'%')).join(' · ')}</small>
 <div class="flow">${u.worn[g.slot]===g.id?'<span class="goodText">Equipped</span>':btn('Equip','equip',g.id,'good')+btn('Salvage','salvage',g.id)}${btn(g.plus===10?'Max +10':'Enchant · '+(g.plus+1)+' dust + '+10*(g.plus+1)+' g','enchant',g.id,'',g.plus===10)}</div>`)).join('')
}
function creatures(){return card(B.enemies.slice(0,23).map(e=>row(e.name,'Lv '+e.min+' · '+e.skill+' · '+e.loot,u.demo?action('Find','demo',{k:'enemy',n:e.id},'',e.min>u.level):'',`<b style="color:${e.color}">◆</b>`)).join(''))}
function settings(){
 return card(`<h3>${u.id} · ${u.demo?'Demo':'Progression'}</h3><small>Only simulated waypoints are used. No GPS. Your home placement stays private.</small>${btn('Sign out','signOut')}${btn(window.score?.muted()?'Enable sound':'Mute sound','sound')}<a href="../">Open live game · v90</a>`)+(u.demo?card(`<h3>Playtest controls</h3><p>Combat level · changing this resets your skill slots and XP within this level.</p><div class="flow">${[5,10,20,25,30,40,50,70,75,90,100].map(n=>action(n,'demo',{k:'level',n},n===u.level?'selected':'')).join('')}</div>${[['time',['Auto','Day','Night']],['sky',['Auto',...B.weather]],['event',['Chest','Merchant','Spring','Meteor shower','Ambush']]].map(([k,list])=>'<h3>'+k+'</h3><div class="flow">'+list.map(value=>action(value,'demo',{k,value},u[k]===value?'selected':'')).join('')+'</div>').join('')}${btn('Glow tree and rock','demo','rare')}${action('Walk 100 steps','walk',{n:100})}`):'')
}
function journal(){return card(Object.entries(u.skills).map(([k,n])=>row(k,n+' XP')).join(''))+card('<h3>Backpack</h3>'+Object.entries(u.bag).map(([k,n])=>row(k,'× '+n)).join(''))}

function companions(){
 return card(`<h3>Walking eggs</h3>${u.eggs.map(e=>row(e.name,e.left+' steps to hatch')).join('')||'<p>Win fights to find eggs.</p>'}${u.mount?btn(u.riding?'Dismount':'Ride Crypt Stag','mount'):'<p>Defeat the Skeleton King for a chance at a Crypt Stag.</p>'}`)+card(Object.entries(B.pets).map(([k,v])=>row(k,v,btn(u.pet===k?'Following':u.pets.includes(k)?'Follow':'Locked','pet',k,u.pet===k?'good':'',!u.pets.includes(k)))).join(''))
}
function home(){
 if(u.home===null)return card('<h3>'+B.places[u.trail]+'</h3><p>Choose your permanent, private homestead on the fictional trail.</p>'+btn('Settle here','home','','good'))
 if(u.home!==u.trail)return card('<h3>'+B.places[u.home]+'</h3>'+btn('Return home','visit','','good'))
 const storage=(bag,op)=>Object.entries(bag).map(([k,n])=>row(k,'× '+n,action('1',''+op,{k,n:1})+action('All',op,{k,n}))).join('')
 return card(`<h3>${B.places[u.home]} · Homestead</h3><p>${u.furniture.join(' · ')||'Build furniture below'}</p><small>Hunting trophies</small>${Object.entries(u.trophies).map(([k,n])=>'🏆 '+k+' × '+n).join(' · ')||'No trophies yet'}`)+
 card(`<h3>Garden & kitchen</h3>${u.garden?btn(u.garden>state.now?'Growing · <span data-time="'+u.garden+'"></span>':'Harvest moonmint','reap','','good',u.garden>state.now):btn('Plant moonmint · 60s','plant')}${btn('Brew 2 potions · 2 moonmint','brew')}${btn('Cook trout × 1','cook')}`)+
 card(`<h3>Forge</h3><p>3 ore and 2 timber each · ${u.bag.Ore||0} ore · ${u.bag.Timber||0} timber</p><div class="two">${['Weapon','Crown','Mantle','Greaves'].map(k=>btn(k,'craft',k)).join('')}</div><p>Furniture · 4 timber and 2 ore</p><div class="two">${['Oak table','Stone hearth','Library','Trophy wall'].map(k=>btn(k,'furnish',k,'',u.furniture.includes(k))).join('')}</div>`)+
 card('<h3>Bank · Withdraw</h3>'+storage(u.bank,'withdraw')+'<h3>Bag · Deposit</h3>'+storage(u.bag,'deposit'))
}
function community(){
 const {friends,offers,listings,guild}=state
 const tabs='<nav>'+['Friends','Trades','Auctions','Guild'].map(t=>btn(t,'market',t,t===market?'selected':'')).join('')+'</nav>'
 const pending=u.requests.map(id=>row(id,'Friend request',btn('Accept','accept',id,'good')+btn('×','ignore',id))).join('')
 const options=Object.keys(u.bag).filter(k=>k!=='Portal scroll')
 const deal=(trade)=>!options.length?'<p>No tradable supplies.</p>':card(`<h3>${trade?'Sell to a friend':'Start an auction'}</h3>
 ${trade?select('friend',u.friends):''}
 ${select('what',options)}
 <div class="two"><label>Quantity${input('qty','Quantity',1,'number')}</label><label>${trade?'Total gold':'Starting bid'}${input('price','Gold',10,'number')}</label></div>
 <small>${trade?'They can accept or decline.':'Highest bid wins after 2 minutes. Outbid gold is refunded.'} Items are held until settlement.</small>
 ${btn(trade?'Send offer':'List item','deal',trade?'offer':'list','primary')}`)
 if(market==='Friends')return tabs+card(`<h3>Find a traveler</h3>${input('who','Exact traveler name')}${btn('Send friend request','person','request')}<small>Use the same server and mode. Your made-up trail stop is ${u.share?'shared with friends':'hidden'}.</small>`)+
 (pending?card(pending):'')+card('<h3>Friends</h3>'+friends.map(f=>row(f.id,'Lv '+f.level+' '+f.role+' · '+(f.waypoint||'Private'),btn('Remove','unfriend',f.id),face(f.role))).join('')+action('Create friendly duel lobby','create',{kind:'duel'},'',!friends.length)+link('Join by invite code','Expeditions'))
 if(market==='Trades')return tabs+(friends.length?deal(true):card('<p>Add a friend to start trading.</p>'))+card('<h3>Trade offers</h3>'+offers.map(x=>row(x.qty+' '+x.item,x.from+' → '+x.to+' · '+x.price+' g',(x.to===u.id?btn('Buy','buyTrade',x.id,'good'):'')+btn(x.to===u.id?'Decline':'Cancel','cancelTrade',x.id))).join(''))
 if(market==='Auctions')return tabs+deal(false)+card('<h3>Live auctions</h3>'+listings.map(x=>row(x.qty+' '+x.item+' · '+x.price+' g',x.from+' · '+(x.bidder||'No bids')+' · <span data-time="'+x.end+'"></span>',x.from===u.id?btn('Cancel','cancelAuction',x.id,'',!!x.bidder):action(x.bidder===u.id?'Leading':'Bid '+(x.price+Number(!!x.bidder))+' g','bid',{k:x.id,price:x.price+Number(!!x.bidder)},'good',x.bidder===u.id))).join(''))
 return tabs+(guild?card(`<h2>${guild.name}</h2><p>Guild level ${1+Math.floor(guild.xp/2000)} · ${guild.xp} shared XP</p>${bar(guild.xp%2000,2000,'xp')}<small>All member victories earn guild XP.</small><p>${guild.members.join(' · ')}</p>${action('Raid · Ancient Dragon','create',{kind:'raid'},'primary',u.level<25)}${link('Join raid by code','Expeditions')}${btn('Leave guild','resign')}`):card(`<h3>Find or found a guild</h3>${input('who','Guild name')}<div class="two">${btn('Create','person','found')}${btn('Join','person','enroll')}</div>`))
}
function screenMarkup(){
 if(!u)return login()
 if(p)return group()
 if(page==='Vale')return vale()
 const tabs={'Trail map':routeMap,Loadout:loadout,Gear:gear,Settings:settings,Creatures:creatures,Expeditions:expeditions,Journal:journal,Companions:companions,Home:home,Community:community}
 return header(page)+(page==='Home'&&u.home===u.trail?'<div class="tour"></div>':'')+'<div class="wrap">'+tabs[page]()+'</div>'
}
function clock(){
 for(const s of document.querySelectorAll('[data-time]'))s.textContent=Math.max(0,Math.ceil((Number(s.dataset.time)-state.now-(Date.now()-stamp))/1000))+'s'
 if($('timer')&&p)$('timer').textContent=Math.max(0,Math.ceil((p.until-state.now-(Date.now()-stamp))/1000))+'s'}
function render(reset=false){
 const top=A.scrollTop
 const stage=$('stage')
 const fighting=p&&['anim','turn','counter'].includes(p.phase)
 stage.className=!u?'cover':fighting?p.kind==='wild'?'':'dark':page==='Home'&&u.home===u.trail?'home':p||page!=='Vale'?'hidden':state.env.night?'night':''
 stage.dataset.weather=u&&!p&&page==='Vale'?state.env.weather:''
 A.innerHTML=screenMarkup()+(modal?'<div class="overlay">'+card(modal)+'</div>':'')
 A.scrollTop=reset?0:top
 clock()
 if(page==='Home'&&u.home===u.trail)window.score?.innMusic()
 else window.score?.bossMusic(!!(fighting&&p.kind!=='wild'))
 if(window.drawRealm)window.drawRealm(state,page)
 if(fighting&&p.event&&last!==p.id+p.seq){
  last=p.id+p.seq
  const e=p.event
  window.score?.play(e.restored?'heal':e.actor==='foe'?'counter':e.name==='Smite'?'smite':e.hits>1?'bow':e.fx?'staff':'sword')
  if(e.damage)window.score?.play('hit',.32)
  const fx=$('fx');fx.textContent=p.event.damage?'−'+p.event.damage:p.event.restored?'+'+p.event.restored:p.event.name
  fx.style.color=p.event.restored?'#9bffbe':'#ffe590'
  fx.style.animation='none';void fx.offsetWidth;fx.style.animation='rise .83s both'
 }
}
function choose(a){
 const skill=B.ability[a.k]
 const targets=p.kind!=='duel'&&['heal','ward','cleanse','save','renew','revive'].includes(skill.fx)
 if(!targets)return send({...a,op:'move',target:u.id})
 modal='<h2>'+a.k+'</h2>'+p.members.map(m=>row(memberName(m)+' · '+partyRole(m),m.hp+' / '+m.max+' HP'+bar(m.hp,m.max),action('Cast','move',{k:a.k,target:m.id,seq:p.seq},'good',m.left||(skill.fx==='revive'?!!m.hp:!m.hp||skill.fx==='heal'&&m.hp===m.max)),face(m.role))).join('')+btn('Cancel','cancel')
 render()
}
async function send(a){
 if(busy){if(polling&&a.op!=='state')queued=a;return}
 busy=true;polling=a.op==='state'
 try{
  const data=window.phoneAction(a)
  if(data.error){toast(data.error);return}
  if(data.signedOut&&u)mode='login'
  if(a.op==='gather')window.score?.play(a.k==='tree'?'chop':a.k==='rock'?'mine':'cast')
  if(['equip','craft','enchant','bid'].includes(a.op))window.score?.play('equip')
  const old=p?.phase
  if(a.op==='state'&&u&&data.u&&JSON.stringify(data.p)===JSON.stringify(p)&&data.u.rev===u.rev&&JSON.stringify(state.env)===JSON.stringify(data.env)&&data.u.notice===u.notice&&JSON.stringify(data.guild)===JSON.stringify(state.guild)&&JSON.stringify(data.friends)===JSON.stringify(state.friends)&&JSON.stringify(data.listings)===JSON.stringify(state.listings)&&JSON.stringify(data.offers)===JSON.stringify(state.offers)&&!(page==='Home'&&u.garden>state.now&&u.garden<=data.now)){stamp=Date.now();state.now=data.now;return}
  stamp=Date.now();state=data;u=data.u;p=data.p
  if(a.op!=='state'||old!==p?.phase)modal=''
  if(data.code){
   secret=data.code
   modal='<h2>Save your playtest code</h2><p>Use this with '+u.id+' to resume on another device. It appears only once.</p><code>'+secret+'</code>'+btn('I saved it · continue','cancel','','primary')
   delete data.code
  }
  if(!a.stay&&['register','login','leave','logout','walk','track','pet','mount'].includes(a.op)||a.op==='demo'&&a.k!=='level')page='Vale'
  if(u&&!p&&!['state','register','login'].includes(a.op))toast(u.notice)
  render(old!==p?.phase&&(!p||p.phase==='end'||old==='lobby')||a.op==='register'||a.op==='login')
 }catch(err){console.error(err);toast('Allow browser storage to save your traveler.')}
 finally{busy=false;polling=false;if(queued){const next=queued;queued=null;send(next)}}
}
function route(a){
 const name=$('name')?.value
 switch(a.op){
 case 'sound':window.score?.toggle();return render()
 case 'page':page=a.k;modal='';slot=0;return render(true)
 case 'cancel':modal='';secret='';return render()
 case 'signOut':modal='<h2>Sign out of '+u.id+'?</h2><p>Resume by name in this browser. Your progress stays here.</p>'+btn('Sign out','logout')+btn('Stay','cancel','','good');return render()
 case 'quit':modal='<h2>Leave this fight?</h2><p>Your teammates can continue. Spent scrolls stay spent.</p>'+btn('Retreat','leave')+btn('Stay','cancel','','good');return render()
 case 'mode':mode=a.k;return render()
 case 'demoMode':demo=a.k==='yes';render();$('name').value=name;return
 case 'role':role=a.k;render();$('name').value=name;return
 case 'auth':return send({op:mode,id:name,role,demo,code:$('code')?.value.trim()})
 case 'joinForm':return send({op:'join',k:$('party').value.trim().toLowerCase()})
 case 'market':market=a.k;render(true);return
 case 'person':return send({op:a.k,k:$('who').value.trim().toLowerCase()})
 case 'deal':return send({op:a.k,k:$('what').value,qty:Number($('qty').value),price:Number($('price').value),to:$('friend')?.value})
 case 'slot':slot=a.k;return render()
 case 'cast':return choose(a)
 default:return send(a)
 }
}
let press,inspected=false
function lift(){clearTimeout(press)}
A.addEventListener('pointerdown',e=>{
 lift();inspected=false
 const b=e.target.closest('.spell[data-a]')
 if(!b)return
 const a=JSON.parse(b.dataset.a)
 if(a.op!=='cast')return
 const skill=B.ability[a.k]
 press=setTimeout(()=>{inspected=true;toast(a.k+' · '+skill.mp+' MP · '+skill.desc)},410)
})
for(const name of ['pointerup','pointercancel','pointermove'])A.addEventListener(name,lift)
A.addEventListener('click',e=>{if(inspected){inspected=false;return}const b=e.target.closest('[data-a]');if(b&&!b.disabled)route(JSON.parse(b.dataset.a))})
setInterval(clock,250)
setInterval(()=>{if(!document.hidden&&u&&!busy&&(p||(!document.activeElement?.matches('input,select')&&!modal))&&(p||Date.now()-stamp>=1500))send({op:'state'})},400)
send({op:'state'})


