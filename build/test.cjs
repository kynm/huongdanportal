const puppeteer=require('puppeteer-core')
;(async()=>{
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true})
try{
const assert=require('node:assert/strict')
const page=await browser.newPage()
page.on('pageerror',e=>{throw e})
page.on('requestfailed',r=>console.log(r.url()))
await page.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
const root=page.url()
for(const width of [390,1280]){
 await page.setViewport({width,height:920})
 await page.evaluate(()=>document.fonts.ready)
 await page.screenshot({path:'build/home'+width+'.png'})
 assert.equal(await page.evaluate(()=>document.body.scrollWidth),width)
}
await page.type('input','liem tuyen')
await page.click('#results a[href="portal/xa-phuong.html"]')
const visible=()=>page.$$eval('li:not([hidden])',items=>items.length)
assert.equal(await visible(),33)
for(const width of [320,390,768,1024,1280]){
 await page.setViewport({width,height:920})
 await page.evaluate(()=>document.fonts.ready)
 assert.equal(await page.evaluate(()=>document.body.scrollWidth),width)
}
await page.click('button[value="Xã"]')
assert.equal(await visible(),17)
await page.type('input','dong van')
assert.equal(await visible(),0)
await page.click('button[value="Phường"]')
assert.equal(await visible(),1)
assert.equal(await page.$eval('li:not([hidden]) .saved',a=>a.href),'https://phuongdongvanweb.vnptninhbinh.com.vn/Admin/Login.aspx')
await page.goto(root)
await page.type('input','doi mat khau')
assert.equal((await page.$$('.rows a:not([hidden])')).length,1)
await page.click('#results button')
await page.click('.card')
await page.waitForSelector('main[data-id="235"]')
assert.equal(page.url(),new URL('portal/index.html',root).href)
await page.goto(new URL('doi-mat-khau.html?role=2',root).href)
await page.waitForSelector('main[data-id="241"]')
assert.ok(page.url().endsWith('portal/doi-mat-khau.html?role=2'))
await page.goto(new URL('portal/index.html',root).href)
for(const width of [320,390,761,768,1024,1091,1271,1440]){
 await page.setViewport({width,height:960})
 console.log(width,await page.evaluate(()=>[document.body.scrollWidth,document.querySelector('main').scrollWidth]))
 const support=await page.$eval('.zalo-support',a=>({
  href:a.href,qrLoaded:a.querySelector('img').naturalWidth>0,
  left:a.getBoundingClientRect().left,right:a.getBoundingClientRect().right,
  contentRight:document.querySelector('.guide-content').getBoundingClientRect().right
 }))
 assert.equal(support.href,await page.$eval('.zalo',a=>a.href))
 assert.ok(support.qrLoaded&&support.right<=width)
 if(width>=1200)assert.ok(support.left>support.contentRight)
 if(width===1440||width===390)await page.screenshot({path:'build/'+width+'.png'})
}

assert.equal((await page.$$('nav a')).length,38)
await page.click('nav a[href="doi-mat-khau.html"]')
await page.waitForSelector('main[data-id="241"]')
await page.screenshot({path:'build/article.png'})
assert.equal(await page.$('#roles input[value="4"]'),null)
assert.equal(await page.evaluate(()=>guides.some(g=>g.role===4)),false)
const checkRole=id=>page.click(`#roles input[value="${id}"]`)
const checked=()=>page.$$eval('#roles :checked',boxes=>boxes.map(b=>b.value))
assert.deepEqual(await checked(),['0'])
await checkRole(3)
assert.ok((await page.$$('nav a')).length<38)
await checkRole(2)
assert.deepEqual(await checked(),['2','3'])
assert.equal(await page.evaluate(()=>filtered().every(g=>[0,2,3].includes(g.role))&&filtered().some(g=>g.role===2)),true)
await checkRole(0)
assert.equal((await page.$$('nav a')).length,38)
await checkRole(3)
await checkRole(2)
await page.type('input','dang nhap')
await page.click('nav a')
await page.waitForSelector('main[data-id="235"]')
await page.reload()
assert.deepEqual(await checked(),['2','3'])
await page.click('#save')
await page.click('.picture')
await page.waitForSelector('dialog[open]')
await page.keyboard.press('Escape')
await page.click('#saved')
await page.waitForSelector('#saved[href="index.html"]')
await page.waitForSelector('.zalo-support img',{visible:true})
await page.reload()
assert.equal((await page.$$('nav a')).length,1)
await page.setViewport({width:320,height:800})
await page.click('#toggle')
await Promise.all([page.waitForNavigation(),page.click('nav a')])
await page.waitForSelector('main[data-id="235"]',{visible:true})
await Promise.all([page.waitForNavigation(),page.click('#saved')])
await page.waitForSelector('#saved[href="da-luu.html"]')
console.log(await page.evaluate(()=>{
 let overflow=[]
 for(const g of guides){
 main.innerHTML=article(g)
 if(main.scrollWidth>320)overflow.push(g.id)
 }
 return overflow
}))
console.log(await page.evaluate(async()=>{
 main.innerHTML=guides.map(g=>content(g)).join('')
 const imgs=[...main.querySelectorAll('img')]
 await Promise.all(imgs.map(img=>{img.loading='eager';return new Promise(resolve=>{if(img.complete)resolve();else img.onload=img.onerror=resolve})}))
 return [imgs.length,new Set(imgs.map(i=>i.src)).size,imgs.filter(i=>!i.naturalWidth).map(i=>i.src),document.body.scrollWidth]
}))
}finally{await browser.close()}
})()
