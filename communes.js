const {norm}=guideView({})
const form=document.querySelector('form')
const input=form.querySelector('input')
const filters=document.querySelector('.filters')
const statusLine=document.querySelector('[role=status]')
const rows=[...document.querySelectorAll('li')].map(row=>({
 row,name:row.querySelector('h2').textContent,host:row.querySelector('a').hostname
}))
function filter(){
 const type=filters.querySelector('[aria-pressed=true]').value
 const words=norm(input.value.trim()).split(/\s+/)
 let count=0
 for(const {row,name,host} of rows){
  const key=norm(name)+' '+host
  row.hidden=!name.startsWith(type)||!words.every(word=>key.includes(word))
  if(!row.hidden)count++
 }
 statusLine.textContent=count?`Hiển thị ${count} / ${rows.length} đơn vị`:'Không tìm thấy đơn vị. Hãy đổi từ khóa hoặc chọn Tất cả.'
}
for(const button of filters.querySelectorAll('button')){
 button.onclick=()=>{
  filters.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false')
  button.setAttribute('aria-pressed','true')
  filter()
 }
}
form.onsubmit=event=>event.preventDefault()
input.oninput=filter
form.hidden=filters.hidden=false
filter()
