const f=require('fs'),n=f.readdirSync('/input')[0]
f.writeFileSync('/output/'+n.slice(0,-2)+'out',f.readFileSync('/input/'+n).map(c=>(c|32)>96&(c|32)<123?c^32:c))