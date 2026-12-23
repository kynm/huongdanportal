const cp=require('child_process'), ff=require('@ffmpeg-installer/ffmpeg').path
const puppeteer=require('puppeteer-core')
;(async()=>{
const browser=await puppeteer.launch({executablePath:process.env.CHROME,headless:true})
try{
const page=await browser.newPage()
page.on('pageerror',console.error)
await page.setViewport({width:320,height:720})
await page.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href+'#article/378')
await page.waitForSelector('main[data-id="378"]')
await page.click('.actions a')
await page.waitForSelector('video')

console.log(page.url())
for(const [id] of require('./lessons.cjs')){
if(id==='y-te')continue
cp.execFileSync(ff,['-v','error','-xerror','-i','videos/'+id+'.mp4','-map','0:v','-map','0:a','-f','null','-'])
await page.click('nav a[href="'+id+'.html"]')
await page.waitForFunction(id=>document.querySelector('video').src.endsWith(id+'.mp4')&&(video.readyState||video.error),{timeout:4000},id)
console.log(id,await page.evaluate(()=>[video.duration,video.error?.message,document.body.scrollWidth,document.querySelectorAll('article').length]))
if(id==='bien-tap'&&!await page.evaluate(()=>video.error?.message)){await page.click('article:nth-child(3) button');await page.waitForFunction(()=>video.currentTime>12&&!video.paused)}
}
}finally{await browser.close()}
})()

