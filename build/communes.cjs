const units=[
 ['Phường Châu Sơn','phuongchauson'],
 ['Phường Duy Hà','phuongduyha'],
 ['Phường Duy Tân','phuongduytan'],
 ['Phường Duy Tiên','phuongduytien'],
 ['Phường Đồng Văn','phuongdongvan'],
 ['Phường Hà Nam','phuonghanam'],
 ['Phường Kim Bảng','phuongkimbang'],
 ['Phường Kim Thanh','phuongkimthanh'],
 ['Phường Lê Hồ','phuongleho'],
 ['Phường Liêm Tuyền','phuonglientuyen'],
 ['Phường Lý Thường Kiệt','phuonglythuongkiet'],
 ['Phường Nguyễn Úy','phuongnguyenuy'],
 ['Phường Phủ Lý','phuongphuly'],
 ['Phường Phù Vân','phuongphuvan'],
 ['Phường Tam Chúc','phuongtamchuc'],
 ['Phường Tiên Sơn','phuongtienson'],
 ['Xã Bắc Lý','xabacly'],
 ['Xã Bình An','xabinhan'],
 ['Xã Bình Giang','xabinhgiang'],
 ['Xã Bình Lục','xabinhluc'],
 ['Xã Bình Mỹ','xabinhmy'],
 ['Xã Bình Sơn','xabinhson'],
 ['Xã Liêm Hà','xaliemha'],
 ['Xã Lý Nhân','xalynhan'],
 ['Xã Nam Lý','xanamly'],
 ['Xã Nam Xang','xanamxang'],
 ['Xã Nhân Hà','xanhanha'],
 ['Xã Tân Thanh','xatanthanh'],
 ['Xã Thanh Bình','xathanhbinh'],
 ['Xã Thanh Lâm','xathanhlam'],
 ['Xã Thanh Liêm','xathanhliem'],
 ['Xã Trần Thương','xatranthuong'],
 ['Xã Vĩnh Trụ','xavinhtru']
]
const title='Website và trang quản trị xã, phường'
const path='portal/xa-phuong.html'
function render(icons,logo){
 const filters=['','Phường','Xã'].map(type=>{
  const count=units.filter(([name])=>name.startsWith(type)).length
  return `<button value="${type}" aria-pressed="${!type}">${type||'Tất cả'} <b>${count}</b></button>`
 }).join('')
 const rows=units.map(([name,prefix])=>{
  const host=prefix+'web.vnptninhbinh.com.vn'
  return `<li><h2>${name}</h2>
<a href="https://${host}" target="_blank" rel="noopener noreferrer">${icons.globe}${host}</a>
<a class="saved" href="https://${host}/Admin/Login.aspx" target="_blank" rel="noopener noreferrer" aria-label="Quản trị ${name}">${icons['log-in']}Quản trị</a></li>`
 }).join('\n')
 return `<!doctype html>
<html lang="vi">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title></title>
<link rel="stylesheet" href="../home.css">
<link rel="stylesheet" href="../communes.css">
<header><div class="wrap"><a class="brand" href="../index.html">${logo}Hướng dẫn sử dụng</a>
<a href="index.html">${icons['book-open']}vnPortal</a></div></header>
<main>
<section class="hero"><h1>${title}</h1>
<p>Tra cứu cổng thông tin điện tử của ${units.length} đơn vị</p>
<form role="search" hidden>${icons.search}<input type="search" aria-label="Tìm theo tên đơn vị hoặc tên miền" placeholder="Tìm tên xã, phường hoặc tên miền"></form></section>
<div class="wrap directory">
<div class="filters" hidden role="group" aria-label="Loại đơn vị">${filters}</div>
<p role="status"></p>
<ul>${rows}</ul></div>
</main>
<script src="../guide.js"></script><script src="../communes.js"></script>
</html>`
}
module.exports={units,path,title,render}
