const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const {base}=require('./seo.cjs')
const urls=[...fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const pending=new Set(urls)
assert.equal(pending.size,urls.length)
assert.ok(fs.readFileSync('robots.txt','utf8').includes('Sitemap: '+base+'sitemap.xml'))
const directory=fs.readFileSync('llms.txt','utf8')
const services=require('./services.cjs')
for(const dir of ['.',...services.map(s=>s.slug),'videos']){
 const files=fs.readdirSync(dir).filter(f=>f.endsWith('.html'))
 for(const file of files){
  const html=fs.readFileSync(path.join(dir,file),'utf8')
  const communes=require('./communes.cjs')
  const external=[]
  if(dir+'/'+file===communes.path){
   for(const [,prefix] of communes.units){
    const origin='https://'+prefix+'web.vnptninhbinh.com.vn'
    external.push(origin,origin+'/Admin/Login.aspx')
   }
   assert.equal(new Set(external).size,communes.units.length*2)
  }else{
   for(const {slug,zaloGroup} of services){
    if(!zaloGroup)continue
    if(dir===slug||(dir==='.'&&file==='index.html'))external.push(zaloGroup)
    if(dir===slug&&file!=='da-luu.html'){
     external.push(zaloGroup)
     assert.ok(html.includes('src="zalo-qr.svg"'),file)
    }
   }
  }
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   const index=external.indexOf(url)
   if(index!==-1){external.splice(index,1);continue}
   if(url.startsWith('#'))assert.ok(html.includes('id="'+url.slice(1)+'"'))
   else if(url.startsWith(base))assert.ok(urls.includes(url),url)
   else assert.ok(fs.existsSync(path.resolve(dir,url)),file+' '+url)
  }
  assert.deepEqual(external,[],file)
  if(file==='da-luu.html')assert.match(html,/name="robots" content="noindex"/)
  if(dir==='.'&&file!=='index.html'){
   assert.ok(html.includes('location.replace("portal/'+file+'"'))
   continue
  }
  if(file==='da-luu.html')continue
  assert.match(html,/<h1>[^<]+<\/h1>/)
  assert.match(html,/<meta name="description" content="[^"]+">/)
  const url=dir==='.'?base:base+dir+'/'+file
  const entity=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'][0]
  assert.ok(html.includes('rel="canonical" href="'+entity.url+'"'))
  assert.ok(html.includes('property="og:url" content="'+entity.url+'"'))
  for(const asset of [entity.image,entity.thumbnailUrl,entity.contentUrl].filter(Boolean))
   assert.ok(asset.startsWith(base)&&fs.existsSync(asset.slice(base.length)),asset)
  if(dir!=='.'&&file==='index.html')continue
  assert.equal(entity.url,url)
  assert.ok(pending.delete(url),url)
  if(dir!=='.')assert.ok(directory.includes('('+url+')'),url)
 }
 console.log(dir,files.length,'pages OK')
}

assert.equal(pending.size,0)
