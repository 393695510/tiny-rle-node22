import f from'fs'
f.globSync('/inp*/*').map(x=>f.writeFileSync(x.replace(/in/g,'out'),(''+f.readFileSync(x)).replace(/\d+\n|(.)\1*/g,(m,c)=>m.length+c||'')))