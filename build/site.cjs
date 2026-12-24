const fs=require('node:fs')
const {renderSVG}=require('uqr')
const {icons}=require('./generate.cjs')
const services=require('./services.cjs')
const lessons=require('./video/page.cjs')
const {filename,navigation,escapeHTML}=require('../guide.js')(icons)
const guideTemplate=fs.readFileSync(__dirname+'/guide.html','utf8')
const videoTemplate=fs.readFileSync(__dirname+'/video/template.html','utf8')
const seo=require('./seo.cjs')
const paths=new Set()
function publish(path,html,title,description,canonical,brand="vnPortal",entity,image){
 if(paths.has(path)||!/^([a-z0-9-]+\/)?[a-z0-9-]+\.html$/.test(path))throw Error(path)
 paths.add(path)
 const head=seo.head(canonical,title+' | '+brand,description,entity,image)
 fs.writeFileSync(path,html.replace(/<title>.*?<\/title>/,()=>head))
}
const reserved=new Set(['build','assets','media','videos'])
for(const service of services){
 const {slug,name,guides,storage,document,videos,zaloGroup}=service
 if(reserved.has(slug)||!/^[a-z0-9-]+$/.test(slug)||!guides.length)throw Error(slug)
 reserved.add(slug)
 const ids=new Set()
 for(const g of guides){
  if(!Number.isSafeInteger(g.id)||ids.has(g.id)||['index.html','da-luu.html'].includes(filename(g)))throw Error(slug+' '+g.title)
  ids.add(g.id)
 }
 fs.mkdirSync(slug,{recursive:true})
 if(zaloGroup)fs.writeFileSync(slug+'/zalo-qr.svg',renderSVG(zaloGroup,{ecc:'M',border:4,pixelSize:1,blackColor:'#122340'}))
 fs.writeFileSync(slug+'/data.js','const icons='+JSON.stringify(icons)+',guides='+JSON.stringify(guides)+',service='+JSON.stringify({name,storage:storage||slug+'-saved',videos,zaloGroup}))
 const template=guideTemplate.replaceAll('vnPortal',escapeHTML(name))
  .replace('<a class="zalo"></a>',zaloGroup?`<a class="zalo" href="${escapeHTML(zaloGroup)}" target="_blank" rel="noopener noreferrer" aria-label="Nhóm Zalo hỗ trợ ${escapeHTML(name)}">${icons['message-square-text']}<span><span>Hỗ trợ qua </span>Zalo</span></a>`:'')
  .replace(/<a class="download".*?<\/a>/,document?`<a class="download" aria-label="Tải tài liệu" download href="../${escapeHTML(document)}"></a>`:'')
 const view=require('../guide.js')(icons,service)
 function page(file,html,title,description,guide){
  const canonical=guide?slug+'/'+file:null
  const image=guide?.body.map(([,t])=>t.match(/^\|(media\/image\d+\.(?:png|jpeg))\|$/)?.[1]).find(Boolean)
  const entity=guide&&{'@type':'TechArticle',headline:title,articleSection:guide.category,about:{'@type':'SoftwareApplication',name}}
  publish(slug+'/'+file,html,title,description,canonical,name,entity,image)
  if(slug==='portal'){
   const dest='portal/'+file
   publish(file,`<!doctype html><html lang="vi"><meta charset="utf-8"><title></title>
<script>location.replace("${dest}"+location.search+location.hash)</script>
<meta http-equiv="refresh" content="0;url=${dest}"><a href="${dest}">Mở hướng dẫn vnPortal</a></html>`,title,description,canonical,name)
  }
 }
 guides.forEach((g,i)=>{
  const summary=g.summary||g.steps?.join(' ')||g.body.find(([type,t])=>type==='p'&&!t.includes('|media/'))?.[1]||''
  const description=`Hướng dẫn ${g.title[0].toLowerCase()+g.title.slice(1)} trên ${name}. ${summary}`.trim()
  const html=template.replace('</nav>',()=>navigation(guides,g)+'</nav>')
   .replace('</main>',()=>view.article(g,0,guides[i+1])+'</main>')
  page(filename(g),html,g.title,description.length<=160?description:(g.summary?name+' — '+summary:description.slice(0,160).replace(/([.!?])\s[^.!?]*$/,'$1')),g)
 })
 fs.copyFileSync(slug+'/'+filename(guides[0]),slug+'/index.html')
 page('da-luu.html',template,'Hướng dẫn đã lưu',`Các bài hướng dẫn ${name} bạn đã lưu trên trình duyệt.`)
}
require('./home.cjs')(services,icons,publish)
for(const lesson of lessons){
 const {id,title,steps,role}=lesson
 const image='assets/'+id+'.jpg'
 const entity={'@type':'VideoObject',name:title,thumbnailUrl:seo.base+image,
  contentUrl:seo.base+'videos/'+id+'.mp4',uploadDate:'2026-12-23',
  transcript:steps.map(s=>s[2]).join(' ')}
 const links=lessons.map(l=>`<a href="${l.id}.html"${l===lesson?' aria-current="page"':''}>${escapeHTML(l.role)}</a>`).join('')
 const script=steps.map(([time,label,line])=>`<article><button>${escapeHTML(time)} · ${escapeHTML(label)}</button><p>${escapeHTML(line)}</p></article>`).join('\n')
 const html=videoTemplate.replace('</nav>',links+'</nav>').replace('</h1>',escapeHTML(title)+'</h1>')
  .replace('<video ',`<video poster="../${image}" src="${id}.mp4" aria-label="${escapeHTML(title)}" `)
  .replace('id="download"',`id="download" href="${id}.mp4"`).replace('</section>',script+'</section>')
 publish('videos/'+id+'.html',html,'Video hướng dẫn '+title[0].toLowerCase()+title.slice(1),`vnPortal dành cho ${role.toLowerCase()} — ${title}. ${steps[0][2]}`, 'videos/'+id+'.html','vnPortal',entity,image)
}
fs.copyFileSync('videos/'+lessons[0].id+'.html','videos/index.html')

seo.write()
