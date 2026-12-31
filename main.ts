const f=require('fs')
const n=f.readdirSync('/input')[0]
f.writeFileSync('/output/'+n.slice(0,-2)+'out',f.readFileSync('/input/'+n).map(x=>(x|32)>96&(x|32)<123?x^32:x))