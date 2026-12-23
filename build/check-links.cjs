const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
for(const dir of ['.','videos']){
 const files=fs.readdirSync(dir).filter(f=>f.endsWith('.html'))
 for(const file of files){
  const html=fs.readFileSync(path.join(dir,file),'utf8')
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   assert.ok(!url.includes('#')&&fs.existsSync(path.resolve(dir,url)),file+' '+url)
  }
  if(file==='da-luu.html')continue
  assert.match(html,/<h1>[^<]+<\/h1>/)
  assert.match(html,/<meta name="description" content="[^"]+">/)
  if(file!=='index.html')assert.ok(html.includes('rel="canonical" href="'+file+'"'),file)
 }
 console.log(dir,files.length,'pages OK')
}
