const fs=require('node:fs')
const seo=require('./seo.cjs')
module.exports=(services,icons,publish)=>{
 const {filename,escapeHTML:e}=require('../guide.js')(icons)
 const directory=require('./communes.cjs')
 const shortcut=`<a class="directory-link" href="${directory.path}">${icons.globe}${directory.title}${icons['arrow-right']}</a>`
 function menu(items,label,icon,href,css){
  if(!items.length)return ''
  const caption=icons[icon]+label
  if(items.length===1)return `<a class="${css}" href="${href(items[0])}">${caption}</a>`
  return `<details><summary class="${css}">${caption}</summary><div>${items.map(s=>`<a href="${href(s)}">${e(s.name)}</a>`).join('')}</div></details>`
 }
 const cards=services.map(s=>`<a class="card" href="${s.slug}/index.html">
 <img src="${e(s.image)}" alt="">
 <div><h3>${e(s.name)}</h3><p>${e(s.description)}</p>
 <small>${icons['book-open']} ${s.guides.length} bài hướng dẫn</small>
 <strong>Xem hướng dẫn ${icons['arrow-right']}</strong></div></a>
 ${s.zaloGroup?`<a class="directory-link" href="${e(s.zaloGroup)}" target="_blank" rel="noopener noreferrer">${icons['message-square-text']}Nhóm Zalo hỗ trợ ${e(s.name)}${icons['arrow-right']}</a>`:''}
 ${s.slug==='portal'?shortcut:''}`).join('')
 const rows=services.flatMap(s=>s.guides.map(g=>({
  name:s.name,title:g.title,url:s.slug+'/'+filename(g),category:g.category,
  rank:s.featured?.indexOf(g.id)??-1
 })))
 const guideCount=rows.length
 const logo=fs.readFileSync(__dirname+'/guide.html','utf8').match(/<svg.*?<\/svg>/)[0]
 if(services.some(s=>s.slug==='portal')){
  const {path,title,units,render}=directory
  publish(path,render(icons,logo),title,`Tìm website và liên kết đăng nhập quản trị vnPortal của ${units.length} xã, phường theo tên hoặc tên miền.`,path,'vnPortal',{'@type':'CollectionPage'})
  rows.push({name:'vnPortal',title,url:path,category:'admin link '+units.flat().join(' '),rank:-1})
 }
 const list=rows.sort((a,b)=>(a.rank<0?Infinity:a.rank)-(b.rank<0?Infinity:b.rank)).map(r=>
 `<a href="${r.url}" data-category="${e(r.category)}" ${r.rank<0?'hidden':''}>${icons['file-text']}<span>${e(r.title)}<small>${e(r.name)}</small></span>${icons['chevron-right']}</a>`).join('')
 fs.writeFileSync('index.html',`<!doctype html>
<html lang="vi">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${seo.head('','Hướng dẫn sử dụng '+services.map(s=>s.name).join(', ')+' | Tài liệu và video',
 'Tra cứu '+guideCount+' bài hướng dẫn sử dụng '+services.map(s=>s.name).join(', ')+'. Xem cách đăng nhập, phân quyền, đăng tin và quản trị cổng thông tin điện tử qua hình ảnh và video.',
 {'@type':'WebSite',name:'Trung tâm hướng dẫn sử dụng'},'assets/trang-chu.jpg')}
<link rel="stylesheet" href="home.css">
<header><div class="wrap">
<a href="index.html" class="brand">${logo}Hướng dẫn sử dụng</a>
<a href="#services">Dịch vụ</a>
${menu(services.filter(s=>s.videos),'Video hướng dẫn','circle-play',s=>s.videos+'/index.html','video')}
${menu(services,'Đã lưu','bookmark',s=>s.slug+'/da-luu.html','saved')}
</div></header>
<main>
<section class="hero">
<h1>Bạn cần hỗ trợ gì?</h1>
<p>Tìm hướng dẫn sử dụng các dịch vụ tại một nơi</p>
<form role="search">${icons.search}<input name="q" type="search" aria-label="Tìm hướng dẫn" placeholder="Tìm hướng dẫn..." autocomplete="off"><button>Tìm kiếm</button></form>
<div class="topics">Gợi ý <button>Đăng nhập</button><button>Đổi mật khẩu</button><button>Phân quyền</button></div>
</section>
<div class="wrap columns">
<section id="services"><h2>${icons['layout-grid']}Danh mục dịch vụ</h2>${cards}</section>
<section id="results"><h2>${icons['trending-up']}<span aria-live="polite">Hướng dẫn nổi bật</span></h2>
<div class="rows${services.length>1?' multiple':''}">${list}</div>
<p hidden>Không tìm thấy hướng dẫn. Hãy thử từ khóa khác.</p>
<button hidden>Xem tất cả dịch vụ</button></section>
</div>
</main>
<footer>huongdansudung.io.vn</footer>
<script src="guide.js"></script><script src="home.js"></script>
</html>`)
}
