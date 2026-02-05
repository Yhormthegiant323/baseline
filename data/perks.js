export const PERKS = [

/* COMBAT */
{
 id:"gunslinger",
 name:"Gunslinger",
 category:"combat",
 ranks:[
  "+2 Guns, Pistols -1 AP",
  "+3 Guns, Pistols -1 AP",
  "+4 Guns, Pistols -2 AP"
 ],
 requirements:[{minLevel:3,minSkills:{guns:3},minSpecial:{}}]
},
{
 id:"commando",
 name:"Commando",
 category:"combat",
 ranks:[
  "+2 Guns (Rifles), Ignore 1 DR",
  "+3 Guns (Rifles), Ignore 2 DR",
  "+4 Guns (Rifles), Ignore 3 DR"
 ],
 requirements:[{minLevel:3,minSkills:{guns:3},minSpecial:{}}]
},
{
 id:"shotgun_surgeon",
 name:"Shotgun Surgeon",
 category:"combat",
 ranks:[
  "Ignore 2 DR",
  "Ignore 3 DR",
  "Ignore 4 DR"
 ],
 requirements:[{minLevel:6,minSkills:{guns:4},minSpecial:{}}]
},
{
 id:"laser_commander",
 name:"Laser Commander",
 category:"combat",
 ranks:[
  "+1 hit/dmg (Energy)",
  "+2 hit/dmg (Energy)",
  "+3 hit/dmg (Energy)"
 ],
 requirements:[{minLevel:6,minSkills:{science:3},minSpecial:{}}]
},
{
 id:"demolition_expert",
 name:"Demolition Expert",
 category:"combat",
 ranks:[
  "+1 explosive dmg die",
  "+2 explosive dmg die",
  "+3 explosive dmg die"
 ],
 requirements:[{minLevel:3,minSkills:{explosives:3},minSpecial:{}}]
},
{
 id:"super_slam",
 name:"Super Slam",
 category:"combat",
 ranks:[
  "Knock prone on crit",
  "Knock prone on hit",
  "Stun on crit"
 ],
 requirements:[{minLevel:6,minSkills:{melee:3},minSpecial:{STR:7}}]
},
{
 id:"slayer",
 name:"Slayer",
 category:"combat",
 ranks:[
  "+1 melee/unarmed dmg",
  "+2 melee/unarmed dmg",
  "+3 melee/unarmed dmg"
 ],
 requirements:[{minLevel:6,minSkills:{melee:4},minSpecial:{AGI:6}}]
},
{
 id:"sniper",
 name:"Sniper",
 category:"combat",
 ranks:[
  "Ignore half cover",
  "Ignore 3/4 cover",
  "Ignore all cover"
 ],
 requirements:[{minLevel:6,minSkills:{guns:4},minSpecial:{PER:7}}]
}

];