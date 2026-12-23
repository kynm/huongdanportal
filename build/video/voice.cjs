const fs=require('fs'),cp=require('child_process')
for(let [id,,,steps] of require('./lessons.cjs'))steps.forEach(([title,line],i)=>{
let file=id+i+'.wav'
if(!fs.existsSync(file))cp.execFileSync('bin/piper/piper.exe',['-m','model.onnx','-c','compat.json','--length_scale','1.16','-f',file],{input:line.replace('Excel','ích xen').replace('PDF','pê đê ép')+'\n',stdio:['pipe','ignore','pipe']})
})
