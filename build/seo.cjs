const fs=require('node:fs')
const {escapeHTML:e}=require('../guide.js')({})
const base='https://'+fs.readFileSync(__dirname+'/../CNAME','utf8').trim()+'/'
const site='Trung tâm hướng dẫn sử dụng'
const pages=new Map()

function head(path,title,description,entity,image){
 const url=base+path
 const tags=[`<title>${e(title)}</title>`,`<meta name="description" content="${e(description)}">`]
 if(!entity) return tags.concat(path?`<link rel="canonical" href="${url}">`:'<meta name="robots" content="noindex">').join('\n')
 if(pages.has(url))throw Error(url)
 pages.set(url,{title,description})
 tags.push(`<link rel="canonical" href="${url}">`)
 const graph=[{name:title,url,description,inLanguage:'vi',...entity}]
 if(path){
  graph[0].mainEntityOfPage=url
  graph.push({'@type':'BreadcrumbList',itemListElement:[site,title].map((name,i)=>({
   '@type':'ListItem',position:i+1,name,item:i?url:base
  }))})
 }
 const meta={'og:title':title,'og:description':description,'og:url':url,'og:locale':'vi_VN',
  'og:site_name':site,'og:type':entity['@type']==='TechArticle'?'article':'website'}
 if(image){
  meta['og:image']=base+image
  graph[0].image=base+image
 }
 for(const [key,value] of Object.entries(meta))tags.push(`<meta property="${key}" content="${e(value)}">`)
 tags.push(`<meta name="twitter:card" content="${image?'summary_large_image':'summary'}">`)
 const json=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
 return tags.concat(`<script type="application/ld+json">${json}</script>`).join('\n')
}

function write(){
 const entries=[...pages].sort(([a],[b])=>a.localeCompare(b))
 fs.writeFileSync('robots.txt',`User-agent: *
Allow: /
Disallow: /build/

Sitemap: ${base}sitemap.xml
`)
 fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(([url])=>'  <url><loc>'+e(url)+'</loc></url>').join('\n')}
</urlset>
`)
 const lines=['# '+site,'','> '+pages.get(base).description]
 for(const [dir,label] of [...require('./services.cjs').map(s=>[s.slug,'Bài hướng dẫn '+s.name]),['videos','Video vnPortal theo vai trò']]){
  lines.push('','## '+label,'')
  for(const [url,p] of entries)if(url.startsWith(base+dir+'/'))lines.push(`- [${p.title}](${url}): ${p.description}`)
 }
 fs.writeFileSync('llms.txt',lines.join('\n')+'\n')
}
module.exports={base,head,write}
