// Fictional loop. Nothing in this module reads device coordinates.
function atlas(u,env){
 const points=[[93,270],[71,173],[156,84],[272,77],[382,144],[379,282],[258,312],[186,216]]
 const road='M93 270 Q38 226 71 173 T156 84 Q198 38 272 77 T382 144 Q449 201 379 282 T258 312 Q235 248 186 216 Q124 203 93 270Z'
 const building=(x,y,c)=>`<g transform="translate(${x} ${y})"><path fill="#e1a765" d="M-16 1v20H16V1Z"/><path fill="${c}" d="M-23 1 -7 -16H12L23 1Z"/><path fill="#5f362c" d="M-16 1H16V6H-16ZM-4 21V9H4V21Z"/><rect fill="#ffec94" x="8" y="8" width="5" height="7"/></g>`
 const landmarks=[
 building(0,-12,'#88402e')+'<path fill="#5d3723" d="M-14 -24V-34H-8V-23Z"/>',
 '<path fill="#6a452c" d="M-6 8l4-33H4L8 8Z"/><circle cy="-21" r="15" fill="#bb6f26"/><circle cx="-10" cy="-12" r="11" fill="#dac046"/><circle cx="10" cy="-13" r="12" fill="#e0a138"/>',
 '<path fill="#918c91" d="M-23 7V-28H-18V-23H-12V-28H-7V-18H7V-28H12V-23H18V-28H23V7Z"/><path fill="#201c31" d="M-7 7V-3Q0 -16 7 -3V7Z"/><path stroke="#ffdb68" d="M0 -36V-20M-6 -29H6"/>',
 '<ellipse cy="1" rx="22" ry="9" fill="#9295ad"/><ellipse cy="-2" rx="16" ry="6" fill="#8ceaff"/><path stroke="#c7ffff" fill="none" stroke-width="4" d="M-12 -5Q-8 -23 0 -6Q9 -28 13 -5"/>',
 building(0,-12,'#88402e')+'<path stroke="#ffedb2" stroke-width="5" d="M-18 -33L18 -1M18 -33L-18 -1"/>',
 '<path fill="#6c6270" d="M-28 7L-6 -30L3 -13L12 -22L29 7Z"/><path fill="#f9e8cf" d="M-15 -15L-6 -30L3 -13L-6 -18Z"/>',
 building(-9,-10,'#88523e')+building(13,-7,'#785238'),
 '<ellipse rx="26" ry="11" fill="#4c93ab"/><path d="M-11 -5Q-7 -11 1 -6L13 -13L10 -4L13 2L1 -3Q-9 2 -11 -5Z" fill="#a9fdff"/>'
 ]
 const woods=Array.from({length:95},(_,i)=>{
  const x=(i*139+Math.sin(i)*38)%460,y=24+(i*71+Math.cos(i)*33)%332
  if(points.some(([a,b])=>Math.hypot(a-x,b-y)<41))return ''
  return `<use href="#fir" x="${x}" y="${y}" fill="${['#306445','#345439','#67813d'][i%3]}"/>`
 }).join('')
 const labels=points.map(([x,y],i)=>{
  const here=i===u.trail,goal=i===u.mapGoal
  return `<g transform="translate(${x} ${y})"><ellipse rx="25" ry="10" cy="5" fill="#37291655"/>
  ${here||goal?'<ellipse cy="4" rx="31" ry="14" stroke-width="3" stroke="'+(here?'#87ffe5':'#fdd158')+'" fill="none"/>':''}
  ${landmarks[i]}
  <text y="30" text-anchor="middle" stroke="#2b231c" stroke-width="4" paint-order="stroke" fill="${here?'#8effdd':'#fff1c7'}" font-size="14" font-family="Georgia">${B.places[i]}</text>
  <text y="-38" text-anchor="middle" font-size="17" fill="#ffe184" stroke="#32261c" stroke-width="3" paint-order="stroke">${here?'▼':goal?'✦':i===u.home?'⌂':''}</text></g>`
 }).join('')
 return `<svg class="atlas ${env.night?'midnight':''}" viewBox="0 0 460 370" role="img" aria-label="Trail map at ${B.places[u.trail]}">
 <defs><radialGradient id="land"><stop stop-color="#a9ac5e"/><stop offset="1" stop-color="#657540"/></radialGradient>
 <g id="fir"><ellipse rx="7" ry="3" fill="#2d281c55"/><path d="M-7 0L-4 -7H-6L0 -20L6 -7H4L7 0Z"/></g></defs>
 <rect width="460" height="370" fill="url(#land)"/>
 <path d="M-15 52Q130 96 168 184T318 206T495 246" stroke-width="25" stroke="#96d2b5" fill="none"/><path d="M-15 52Q130 96 168 184T318 206T495 246" stroke-width="18" stroke="#589aa6" fill="none"/>${woods}
 <path d="${road}" fill="none" stroke="#6c5036" stroke-width="15"/><path d="${road}" fill="none" stroke="#dcaf6a" stroke-width="11"/>
 <path d="${road}" fill="none" stroke="#ffe0a1" stroke-width="2" stroke-dasharray="4 6"/>${labels}
 </svg>`
}
function routeMap(){
 const next=B.places[(u.trail+1)%8]
 return card(`<div class="between"><h3>Hollow Vale</h3><small>${state.env.weather} · ${state.env.night?'Night':'Day'}</small></div>
 ${atlas(u,state.env)}
 <p>${B.places[u.trail]} → ${next}</p>${action('Walk 25 test steps','walk',{n:25,stay:true},'good')}
 ${u.trail===2?link('Enter the Abbey · Forgotten Crypt','Expeditions','primary'):''}
 ${u.mapGoal!==null?'<p>✦ Treasure at '+B.places[u.mapGoal]+'</p>':btn('Use treasure map','track','','',!u.bag['Treasure map'])}
 <small>▼ Your position · ⌂ Private home · ✦ Treasure<br>Fictional map. No location permission required.</small>`)+card(`<h3>Field notes</h3><p>Rain doubles fish, mist doubles timber, storms double ore and attract magical creatures. Undead and wolves are more common after dark.</p><small>Automatic weather changes every 15 minutes. Daylight follows Pacific time.</small>`)
}
