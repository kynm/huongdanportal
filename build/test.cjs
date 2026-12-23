const puppeteer=require('puppeteer-core')
;(async()=>{
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true})
try{
const page=await browser.newPage()
page.on('pageerror',e=>console.log(e.message))
page.on('requestfailed',r=>console.log(r.url()))
await page.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
await page.evaluate(()=>document.fonts.ready)
for(const width of [320,390,761,768,1024,1091,1271,1440]){
 await page.setViewport({width,height:960})
 console.log(width,await page.evaluate(()=>[document.body.scrollWidth,document.querySelector('main').scrollWidth]))
 if(width===1440||width===390)await page.screenshot({path:'build/'+width+'.png'})
}

const assert=require('node:assert/strict')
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
await page.reload()
assert.equal((await page.$$('nav a')).length,1)
await page.setViewport({width:320,height:800})
await page.click('#toggle')
await page.click('nav a')
await page.waitForSelector('main',{visible:true})
await page.click('#saved')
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




