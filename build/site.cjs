const fs=require('node:fs')
const {icons,guides}=require('./generate.cjs')
const lessons=require('./video/page.cjs')
const {filename,navigation,article,escapeHTML}=require('../guide.js')(icons)
const guideTemplate=fs.readFileSync(__dirname+'/guide.html','utf8')
const videoTemplate=fs.readFileSync(__dirname+'/video/template.html','utf8')
const paths=new Set()
function publish(path,html,title,description,canonical){
 if(paths.has(path)||!/^([a-z0-9-]+\/)?[a-z0-9-]+\.html$/.test(path))throw Error(path)
 paths.add(path)
 const head=[
  `<title>${escapeHTML(title)} | vnPortal</title>`,
  `<meta name="description" content="${escapeHTML(description)}">`,
  canonical?`<link rel="canonical" href="${canonical}">`:'<meta name="robots" content="noindex">'
 ]
 fs.writeFileSync(path,html.replace(/<title>.*?<\/title>/,()=>head.join('\n')))
}
function guidePage(g,i){
 return guideTemplate.replace('</nav>',()=>navigation(guides,g)+'</nav>')
  .replace('</main>',()=>article(g,0,guides[i+1])+'</main>')
}
guides.forEach((g,i)=>{
 const summary=g.steps?.join(' ')||g.body.find(([type,t])=>type==='p'&&!t.includes('|media/'))?.[1]||''
 const description=`Hướng dẫn ${g.title[0].toLowerCase()+g.title.slice(1)} trên vnPortal. ${summary}`.trim()
 publish(filename(g),guidePage(g,i),g.title,description.length>160?description.slice(0,157).replace(/\s+\S*$/,'')+'…':description,filename(g))
})
fs.copyFileSync(filename(guides[0]),'index.html')
publish('da-luu.html',guideTemplate,'Hướng dẫn đã lưu','Các bài hướng dẫn vnPortal bạn đã lưu trên trình duyệt.')
for(const lesson of lessons){
 const {id,title,steps,role}=lesson
 const links=lessons.map(l=>`<a href="${l.id}.html"${l===lesson?' aria-current="page"':''}>${escapeHTML(l.role)}</a>`).join('')
 const script=steps.map(([time,label,line])=>`<article><button>${escapeHTML(time)} · ${escapeHTML(label)}</button><p>${escapeHTML(line)}</p></article>`).join('\n')
 const html=videoTemplate.replace('</nav>',links+'</nav>').replace('</h1>',escapeHTML(title)+'</h1>')
  .replace('<video ',`<video src="${id}.mp4" aria-label="${escapeHTML(title)}" `)
  .replace('id="download"',`id="download" href="${id}.mp4"`).replace('</section>',script+'</section>')
 publish('videos/'+id+'.html',html,'Video hướng dẫn '+title,`Video vnPortal dành cho ${role.toLowerCase()}. ${title}. ${steps[0][2]}`,id+'.html')
}
fs.copyFileSync('videos/'+lessons[0].id+'.html','videos/index.html')
