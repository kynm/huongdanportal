const $=q=>document.querySelector(q), I=name=>icons[name], main=$('main')
const roles=['Tất cả vai trò','Quản trị viên','Biên tập viên','Cán bộ chính quyền']
const {filename,navigation,article,content,norm}=guideView(icons,service)
const find=id=>guides.find(g=>g.id===Number(id))
let saved=[]
try{saved=JSON.parse(localStorage.getItem(service.storage)||'[]').filter(find)}catch{}
function matches(items,q){
 const key=norm(q.trim()),words=key.split(/\s+/)
 return items.filter(g=>{
 const all=norm([g.title,g.category,...g.body.map(b=>b[1].replace(/\|media[^|]+\|/g,''))].join(' '))
 return words.every(w=>all.includes(w))
 }).sort((a,b)=>Number(norm(b.title).includes(key))-Number(norm(a.title).includes(key)))
}
function saveButton(id){
 const active=saved.includes(id)
 $('#save').innerHTML=active?I('bookmark-check')+' Đã lưu':I('bookmark')+' Lưu bài'
 $('#save').setAttribute('aria-pressed',active)
 $('#save').onclick=()=>{
 saved=active?saved.filter(x=>x!==id):[id,...saved]
 try{localStorage.setItem(service.storage,JSON.stringify(saved))}catch{alert('Trình duyệt chỉ cho phép lưu trong phiên này.')}
 if(onlySaved&&location.pathname.endsWith('/da-luu.html'))render()
 else if(onlySaved)location.replace('da-luu.html'+location.search)
 else saveButton(id)
 }
}
const input=$('#search input'),role=$('#roles'),nav=$('nav'),toggle=$('#toggle')
let onlySaved=false
$('#search').insertAdjacentHTML('afterbegin',I('search'))
const roleIcons=['layout-grid','shield-user','square-pen','landmark']
role.innerHTML=roles.map((name,i)=>`<label><input type="checkbox" value="${i}">${I(roleIcons[i])}<span>${name}</span>${I('check')}</label>`).join('')
const [allRoles,...choices]=role.querySelectorAll('input')
let selected=[]
function setRoles(values){
 selected=[]
 for(const box of choices){
  box.checked=values.includes(box.value)
  if(box.checked)selected.push(Number(box.value))
 }
 allRoles.checked=!selected.length
}
if($('.download'))$('.download').innerHTML=I('download')+' Tải tài liệu'

function menu(open){
 $('#sidebar').classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
 toggle.innerHTML=I(open?'x':'list')+(open?'Đóng mục lục':'Mục lục')
}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')==='false')

function filtered(){
 const items=guides.filter(g=>(!selected.length||!g.role||selected.includes(g.role))&&(!onlySaved||saved.includes(g.id)))
 return input.value.trim()?matches(items,input.value):items
}
function link(g){
 const params=new URLSearchParams()
 if(onlySaved)params.set('saved','1')
 for(const id of selected)params.append('role',id)
 if(input.value.trim())params.set('q',input.value.trim())
 return filename(g)+(params.toString()?'?'+params:'')
}
function list(active){
 const items=filtered()
 nav.innerHTML=navigation(items,active,link,!!input.value.trim())
}
function refresh(){
 const active=find(main.dataset.id)
 list(active)
 if(active)updateNext()
 nav.scrollTop=0
}
function updateNext(){
 const next=nav.querySelector('[aria-current] + a, [aria-current] + h2 + a')
 $('.next').innerHTML=next?`<a href="${next.getAttribute('href')}">${next.textContent} ${I('arrow-right')}</a>`:''
}
input.oninput=refresh
role.onchange=e=>{
 setRoles(e.target===allRoles?[]:choices.filter(box=>box.checked).map(box=>box.value))
 refresh()
}
$('form').onsubmit=e=>{
 e.preventDefault()
 nav.querySelector('a span')?.closest('a').click()
}
nav.onclick=$('.brand').onclick=e=>{
 const a=e.target.closest('a')
 if(a&&a.href===location.href&&!e.ctrlKey&&!e.metaKey){e.preventDefault();render()}
}
function render(){
 const file=location.pathname.split('/').pop()
 const params=new URLSearchParams(location.search)
 onlySaved=file==='da-luu.html'||params.has('saved')
 setRoles(params.getAll('role'))
 input.value=params.get('q')||''
 const items=filtered()
 const g=guides.find(item=>filename(item)===file)||items[0]
 menu(false)
 $('#saved').innerHTML=onlySaved?I('list')+' Tất cả':I('bookmark')+' Đã lưu'
 $('#saved').href=onlySaved?'index.html':'da-luu.html'
 main.dataset.id=g?.id||''
 list(g)
 const current=nav.querySelector('[aria-current]')
 if(current)current.scrollIntoView({block:'nearest'})
 else nav.scrollTop=0
 if(!g||selected.length||$('main h1')?.textContent!==g.title){
  main.innerHTML=g?article(g,selected[0]):`<article><h1>${onlySaved&&!saved.length?'Chưa có hướng dẫn nào được lưu':'Không tìm thấy hướng dẫn'}</h1><a href="index.html">Xem tất cả hướng dẫn</a></article>`
 }
 document.title=$('h1').textContent+' | '+service.name
 if(g){
 updateNext()
 saveButton(g.id)
 document.querySelectorAll('.jump button').forEach((b,i)=>b.onclick=()=>document.querySelectorAll('article h2:not(.steps h2)')[i].scrollIntoView())
 $('#print').onclick=()=>window.print()
 }
 main.scrollTop=0
 main.focus({preventScroll:true})
}
const viewer=$('#viewer')
document.addEventListener('click',e=>{
 if(e.target.closest('.picture')){
 const img=e.target.closest('.picture').querySelector('img')
 viewer.querySelector('img').src=img.src
 viewer.querySelector('img').alt=img.alt
 viewer.showModal()
 }
})
viewer.querySelector('button').innerHTML=I('x')
viewer.onclick=e=>{if(e.target.tagName==='IMG')viewer.classList.toggle('zoom');else viewer.close()}
viewer.onclose=()=>viewer.classList.remove('zoom')

document.onkeydown=e=>{if(e.key==='Escape'&&$('#sidebar').classList.contains('open')){menu(false);$('#toggle').focus()}}
function route(){
 const [path,query]=location.hash.slice(1).split(/\?(.*)/s)
 const [page,id,...rest]=path.split('/')
 if(['article','role','home','all','saved'].includes(page)){
  const params=new URLSearchParams(query)
  if(page==='role'){
   params.set('role',id)
   if(rest.length)try{params.set('q',decodeURIComponent(rest.join('/')))}catch{}
  }
  const guide=page==='article'&&find(id)
  const file=guide?filename(guide):page==='saved'?'da-luu.html':'index.html'
  location.replace(file+(params.size?'?'+params:''))
  return
 }
 render()
}
window.onhashchange=route
route()
