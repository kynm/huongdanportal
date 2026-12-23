const fs=require('node:fs')
const {icons}=require('./generate.cjs')
const services=require('./services.cjs')
const lessons=require('./video/page.cjs')
const {filename,navigation,escapeHTML}=require('../guide.js')(icons)
const guideTemplate=fs.readFileSync(__dirname+'/guide.html','utf8')
const videoTemplate=fs.readFileSync(__dirname+'/video/template.html','utf8')
const paths=new Set()
function publish(path,html,title,description,canonical,brand="vnPortal"){
 if(paths.has(path)||!/^([a-z0-9-]+\/)?[a-z0-9-]+\.html$/.test(path))throw Error(path)
 paths.add(path)
 const head=[
  `<title>${escapeHTML(title)} | ${escapeHTML(brand)}</title>`,
  `<meta name="description" content="${escapeHTML(description)}">`,
  canonical?`<link rel="canonical" href="${canonical}">`:'<meta name="robots" content="noindex">'
 ]
 fs.writeFileSync(path,html.replace(/<title>.*?<\/title>/,()=>head.join('\n')))
}
const reserved=new Set(['build','assets','media','videos'])
for(const service of services){
 const {slug,name,guides,storage,document,videos}=service
 if(reserved.has(slug)||!/^[a-z0-9-]+$/.test(slug)||!guides.length)throw Error(slug)
 reserved.add(slug)
 const ids=new Set()
 for(const g of guides){
  if(!Number.isSafeInteger(g.id)||ids.has(g.id)||['index.html','da-luu.html'].includes(filename(g)))throw Error(slug+' '+g.title)
  ids.add(g.id)
 }
 fs.mkdirSync(slug,{recursive:true})
 fs.writeFileSync(slug+'/data.js','const icons='+JSON.stringify(icons)+',guides='+JSON.stringify(guides)+',service='+JSON.stringify({name,storage:storage||slug+'-saved',videos}))
 const template=guideTemplate.replaceAll('vnPortal',escapeHTML(name))
  .replace(/<a class="download".*?<\/a>/,document?`<a class="download" aria-label="Tải tài liệu" download href="../${escapeHTML(document)}"></a>`:'')
 const view=require('../guide.js')(icons,service)
 function page(file,html,title,description,canonical){
  publish(slug+'/'+file,html,title,description,canonical,name)
  if(slug==='portal'){
   const dest='portal/'+file
   publish(file,`<!doctype html><html lang="vi"><meta charset="utf-8"><title></title>
<script>location.replace("${dest}"+location.search+location.hash)</script>
<meta http-equiv="refresh" content="0;url=${dest}"><a href="${dest}">Mở hướng dẫn vnPortal</a></html>`,title,description,canonical&&dest)
  }
 }
 guides.forEach((g,i)=>{
  const summary=g.steps?.join(' ')||g.body.find(([type,t])=>type==='p'&&!t.includes('|media/'))?.[1]||''
  const description=`Hướng dẫn ${g.title[0].toLowerCase()+g.title.slice(1)} trên ${name}. ${summary}`.trim()
  const html=template.replace('</nav>',()=>navigation(guides,g)+'</nav>')
   .replace('</main>',()=>view.article(g,0,guides[i+1])+'</main>')
  page(filename(g),html,g.title,description.length>160?description.slice(0,157).replace(/\s+\S*$/,'')+'…':description,filename(g))
 })
 fs.copyFileSync(slug+'/'+filename(guides[0]),slug+'/index.html')
 page('da-luu.html',template,'Hướng dẫn đã lưu',`Các bài hướng dẫn ${name} bạn đã lưu trên trình duyệt.`)
}
require('./home.cjs')(services,icons)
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
