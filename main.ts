import fs from"fs"
let a="/input/",[i]=fs.readdirSync(a)
fs.writeFileSync("/output/"+i.slice(0,-2)+"out",(fs.readFileSync(a+i)+"").replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:""))