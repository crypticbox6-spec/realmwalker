// Rules shared by the server and the client-side field guide.
const Book=(()=>{
const classes=['Warrior','Archer','Mage','Priest'],levels=[5,10,20,30,40,50,75,100]
const ability={}
function school(role,rows){
 rows.forEach(([name,mp,desc,power,fx],i)=>ability[name]={role,level:levels[i],name,mp,desc,power,fx})
}
school('Warrior',[
 ['Shield Slam',15,'190% damage. Halve the next hit.',1.9,'guard'],
 ['Taunt',10,'Draw enemy focus and cut damage by 60%.',.65,'taunt'],
 ['Cleave',18,'Sweep twice for 105% each, bleeding for 2 rounds.',2.1,'bleed'],
 ['Fortify',20,'Shield 40% of max HP and regenerate 3 turns.',0,'fortify'],
 ['Charge',25,'225% damage and stun for a turn.',2.25,'stun'],
 ['Execute',24,'Double damage, or 500% against a target below 35%.',2,'execute'],
 ['Berserker',30,'Strike and double attack for three more turns.',1,'rage'],
 ["Titan's Wrath",48,'450% damage and a 25% shield.',4.5,'titan']
])
school('Archer',[
 ['Volley',20,'Three arrows for 170% total.',1.7,'volley'],
 ['Poison Arrow',12,'Poison for 3 rounds after the hit.',1.1,'poison'],
 ['Rapid Fire',24,'Four rapid hits, 65% each.',2.6,'rapid'],
 ['Evasion',12,'Evade the next two strikes.',0,'evade'],
 ['Explosive Arrow',27,'250% damage and ignite for two rounds.',2.5,'fire'],
 ['Piercing Shot',27,'310% damage, ignoring armor.',3.1,'pierce'],
 ['Arrow Storm',36,'Eight hits for 360% and bleeding.',3.6,'storm'],
 ['Celestial Barrage',48,'Ten star arrows, 500% and a guaranteed critical.',5,'stars']
])
school('Mage',[
 ['Starfall',25,'Call down a star for 260%.',2.6,'star'],
 ['Frostbolt',15,'150% damage. Slow enemy attacks for two rounds.',1.5,'slow'],
 ['Fireball',23,'215% damage plus burning.',2.15,'fire'],
 ['Ice Barrier',18,'Shield 35% of max health and chill the enemy.',0,'ice'],
 ['Chain Lightning',27,'Three lightning strikes at 100% each.',3,'chain'],
 ['Blizzard',32,'280% damage. Freeze for one round.',2.8,'freeze'],
 ['Meteor',39,'400% damage plus burning.',4,'meteor'],
 ['Arcane Apocalypse',55,'Shatter defenses for 620% damage.',6.2,'arcane']
])
school('Priest',[
 ['Heal',20,'Restore 30% of a living ally’s max HP.',0,'heal'],
 ['Holy Shield',16,'Protect an ally for 30% of max HP.',0,'ward'],
 ['Renew',14,'Heal 12% each round for three rounds.',0,'renew'],
 ['Purify',12,'Remove harmful effects, heal 14% and restore 12 MP.',0,'cleanse'],
 ['Mass Heal',34,'Restore 24% to every living ally.',0,'mass'],
 ['Resurrection',40,'Bring a fallen companion back with half health.',0,'revive'],
 ['Divine Intervention',35,'Prevent a lethal hit and heal 20%.',0,'save'],
 ['Ascension',52,'Radiant blast for 340% and heal everyone 40%.',3.4,'ascend']
])
const enemies=[
 ['Goblin',1,'Club rush','bash','Wooden buckle','#8ba936'],
 ['Wolf',1,'Hamstring','bleed','Wolf pelt','#a5b6c1'],
 ['Highwayman',1,'Ambush','crit','Stolen brooch','#733f30'],
 ['Skeleton',10,'Rattling guard','armor','Rune bone','#dbc796'],
 ['Giant Spider',10,'Venom bite','poison','Venom sac','#664689'],
 ['Bandit',10,'Sand toss','weaken','Bandit sash','#974331'],
 ['Orc',20,'War cry','rage','Orc tusk','#839447'],
 ['Dire Wolf',20,'Pack frenzy','multi','Dire fang','#495775'],
 ['Dark Wizard',20,'Siphon','drain','Inkstone','#724fb2'],
 ['Troll',30,'Regrowth','regen','Moss chunk','#527362'],
 ['Wraith',30,'Spirit leech','leech','Ectoplasm','#70ccec'],
 ['Forest Golem',30,'Root prison','weaken','Heartwood','#728c37'],
 ['Vampire',40,'Blood feast','leech','Crimson vial','#a3264d'],
 ['Minotaur',40,'Gore','bleed','Ivory horn','#924525'],
 ['Ogre',40,'Quake','aoe','Ogre idol','#8f8360'],
 ['Necromancer',50,'Grave curse','poison','Grave dust','#87c870'],
 ['Elemental',50,'Lava surge','burn','Molten core','#ff6c28'],
 ['Wyvern',50,'Acid plume','drain','Wing membrane','#38a594'],
 ['Death Knight',70,'Black shield','armor','Black iron','#5b6991'],
 ['Demon General',70,'Infernal command','aoe','Abyss seal','#c93225'],
 ['Ancient Dragon',90,'Solar breath','burn','Ancient scale','#e8ac36'],
 ['Fallen Angel',90,'Judgment','multi','Broken halo','#b6a2de'],
 ['Skeleton Guard',10,'Shield wall','armor','Guard crest','#cfc5a2'],
 ['Undead Archer',10,'Bone volley','multi','Bone bow','#65b597'],
 ['Skeleton King',10,'Sepulchral storm','aoe','Royal shard','#ffc556'],
 ['Dragon',25,'Fire breath','burn','Dragon scale','#b52623'],
 ['Werewolf',25,'Raking claws','multi','Moon fang','#8e7e88'],
 ['Demon',25,'Hellfire orb','burn','Demon heart','#d64d28']
].map(([name,min,skill,fx,loot,color],id)=>({name,min,skill,fx,loot,color,id}))
const pets={'Baby Wolf':'+5% Combat XP','Baby Dragon':'+5% damage',Otter:'+10% Fishing XP',Beaver:'+10% Woodcutting XP','Rock Golem':'+10% Mining XP',Fairy:'+5% healing'}
const rarities=['Common','Uncommon','Rare','Epic','Legendary','Mythic','Divine']
const stats=['Critical strike','Attack speed','Lifesteal','Mana regen','Healing','Dodge']
const colors=['#ede5d9','#92dc7d','#75bffc','#d09df9','#ffaf5e','#ff8385','#ffdf75']
const places=['Golden Stag','Hollow Oak','Abbey Ruins','Moonwell','Windmill','Ash Ridge','Gatehouse','Starfall Lake']
const rooms=[22,23,4,24], weather=['Clear','Rain','Mist','Thunderstorm']
const unlocked=(role,level)=>Object.values(ability).filter(a=>a.role===role&&a.level<=level)
return {classes,levels,ability,enemies,pets,rarities,stats,colors,places,rooms,weather,unlocked}
})()
if(typeof module!=='undefined')module.exports=Book
