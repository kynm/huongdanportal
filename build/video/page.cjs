const fs=require('fs')
const sections=fs.readFileSync('videos/kich-ban.md','utf8').split('\n## ').slice(1)
const lessons=sections.map(section=>{
const [role,title]=section.split('\n')[0].split(' — ')
const id=section.match(/\((.+)\.mp4\)/)[1]
const steps=section.split('\n').filter(row=>row.startsWith('| 00')).map(row=>row.split('|').slice(1,4).map(s=>s.trim()))
return {role,title,id,steps}
})
fs.writeFileSync('videos/lessons.js','const lessons='+JSON.stringify(lessons,null,2))

module.exports=lessons
