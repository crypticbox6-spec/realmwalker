function seats(p,memberName,partyRole,art,paths){const partySize=5;
 const slots=Array.from({length:partySize},(_,i)=>{
  const m=p.members[i]
  if(!m)return '<div class="seat emptySeat">◆ &nbsp; Open seat</div>'
  const role=partyRole(m)
  return '<div class="seat">'+art(paths[m.role]?.[0]||20)+'<div><strong>'+memberName(m)+' · '+m.role+'</strong><em>Lv '+m.level+' · '+role+(m.bot?' · Bot':'')+'</em></div><b>'+(m.ready?'Ready':'Waiting')+'</b></div>'
 }).join('')
return slots}
