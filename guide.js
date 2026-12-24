function guideView(icons,config={}){
const I=name=>icons[name]
const jobs={235:'log-in',241:'key-round',245:'users',257:'user-round-cog',378:'newspaper',531:'images',727:'calendar-days',1007:'languages',872:'message-square-text',271:'layout-grid',267:'settings'}
const escapeHTML=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const norm=t=>t.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d')
const filename=g=>norm(g.title).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.html'
function navigation(items,active,link=filename,searching=false){
 let category=''
 return items.map(g=>{
 const heading=category!==g.category&&!searching?`<h2>${g.category}</h2>`:''
 category=g.category
 return heading+`<a href="${link(g)}" ${g===active?'aria-current="page"':''}>${I(jobs[g.id]||'file-text')}<span>${g.title}</span></a>`
 }).join('')||'<p>Không có hướng dẫn phù hợp.</p><a href="index.html">Xem tất cả hướng dẫn</a>'
}
function content(g){
 let n=0
 const overview=g.steps?'<div class="steps"><h2>Các bước thực hiện</h2><ol>'+g.steps.map(t=>'<li>'+t+'</li>').join('')+'</ol></div>':''
 const heads=g.body.filter(b=>b[0]==='h')
 const jump=heads.length>1?'<div class="jump">'+heads.map(([_,text],i)=>'<button data-index="'+i+'">'+text+'</button>').join('')+'</div>':''
 return (g.summary?'<p class="summary">'+escapeHTML(g.summary)+'</p>':'')+overview+jump+g.body.map(([s,t],i)=>{
 const block=/^\|media[^|]+\|$/.test(t)
 if(block)n++
 let html=escapeHTML(t).replace(/\|(media\/image\d+\.(png|jpeg))\|/g,(_,src)=>block?`<button class="picture" aria-label="Phóng to hình ${n}"><img loading="lazy" src="../${src}" alt="${g.body[i+1]?.[0]==='caption'?escapeHTML(g.body[i+1][1]):g.title+' – hình '+n}"></button>`:` <img class="inline" src="../${src}" alt="biểu tượng thao tác"> `)
 if(block)return html
 if(s==='h')return '<h2>'+html+'</h2>'
 if(s==='li')html=html.replace(/^([^:<]{2,46}:)/,'<strong>$1</strong>')
 return `<p class="${s}">${html}</p>`
 }).join('')
}
function zaloSupport(){
 if(!config.zaloGroup)return ''
 return `<a class="zalo-support" href="${escapeHTML(config.zaloGroup)}" target="_blank" rel="noopener noreferrer">
 <strong>Hỗ trợ ${escapeHTML(config.name)}</strong>
 <span class="zalo-hint">Quét mã QR để vào nhóm</span>
 <img src="zalo-qr.svg" width="148" height="148" alt="Mã QR nhóm Zalo">
 <span class="zalo-action">Mở nhóm Zalo ${I('arrow-right')}</span>
 </a>`
}
function article(g,role=0,next=null){
 return `<article>
 <div class="toolbar"><div class="crumb">${I('book-open')} Hướng dẫn ${I('chevron-right')} ${g.category}</div>
 <div class="actions">${config.videos?`<a href="../${config.videos}/${['quan-tri','quan-tri','bien-tap','chinh-quyen'][g.role||role||0]}.html">${I('images')} Video theo vai trò</a>`:''}<button id="save"></button><button id="print" aria-label="In hướng dẫn" title="In hướng dẫn">${I('printer')}</button></div></div>
 <h1>${g.title}</h1>${zaloSupport()}
 <div class="guide-content">${content(g)}
 <div class="next">${next?`<a href="${filename(next)}">${next.title} ${I('arrow-right')}</a>`:''}</div>
 </div>
 </article>`
}
return {filename,navigation,article,content,norm,escapeHTML}
}
if(typeof module!=='undefined')module.exports=guideView
