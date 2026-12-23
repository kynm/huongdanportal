const {norm}=guideView({})
const form=document.querySelector('form')
const input=form.elements.q
if(innerWidth>680)input.placeholder='Tìm theo dịch vụ, chủ đề hoặc từ khóa...'
document.addEventListener('click',event=>{
 for(const menu of document.querySelectorAll('details[open]'))if(!menu.contains(event.target))menu.open=false
})
const results=document.querySelector('#results')
const reset=results.querySelector('button')
const rows=[...results.querySelectorAll('a')].map(a=>({
 a,featured:!a.hidden,key:norm([a.querySelector('span').firstChild.textContent,a.querySelector('small').textContent,a.dataset.category].join(' '))
}))
function search(){
 const query=norm(input.value.trim())
 const words=query.split(/\s+/)
 let count=0
 for(const {a,featured,key} of rows){
  a.hidden=query?!words.every(w=>key.includes(w)):!featured
  if(!a.hidden)count++
 }
 results.querySelector('h2 span').textContent=query?'Kết quả tìm kiếm ('+count+')':'Hướng dẫn nổi bật'
 results.querySelector('p').hidden=!!count
 reset.hidden=!query
 document.querySelector('.columns').classList.toggle('searching',!!query)
}
function submit(){
 search()
 const url=new URL(location.href)
 url.hash=''
 url.search=input.value.trim()?'?'+new URLSearchParams({q:input.value.trim()}):''
 history.replaceState(null,'',url)
 if(input.value.trim())results.scrollIntoView({block:'nearest'})
}
form.onsubmit=e=>{e.preventDefault();submit()}
input.oninput=search
input.onsearch=submit
for(const b of document.querySelectorAll('.topics button'))b.onclick=()=>{input.value=b.textContent;submit()}
reset.onclick=()=>{input.value='';submit();input.focus()}
document.querySelector('a[href="#services"]').onclick=reset.onclick
const params=new URLSearchParams(location.search)
if(params.has('saved')||params.has('role')||/^#(article|role|home|all|saved)\b/.test(location.hash))location.replace('portal/index.html'+location.search+location.hash)
input.value=params.get('q')||''
search()
