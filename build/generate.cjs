const fs=require('fs')
const icons={}
for(const name of 'book-open bookmark download search arrow-right shield-user square-pen landmark heart-pulse chevron-right files log-in key-round newspaper user-round-cog images file-text menu x arrow-left check printer list bookmark-check users calendar-days languages settings message-square-text folder-open layout-grid'.split(' ')){
 icons[name]=fs.readFileSync(__dirname+'/node_modules/lucide-static/icons/'+name+'.svg','utf8').match(/<svg[\s\S]*<\/svg>/)[0].replace('<svg','<svg aria-hidden="true"')
}
const titles={
235:'Đăng nhập hệ thống',241:'Đổi mật khẩu',245:'Quản lý tài khoản người dùng',257:'Phân quyền người dùng',267:'Cấu hình website',271:'Tùy biến giao diện và module',
283:'Quản lý chuyên mục nội dung',327:'Thiết lập banner và chân trang',352:'Kiểm duyệt phản hồi bài viết',378:'Soạn thảo và đăng tin bài',417:'Hiển thị tin tức trên trang chủ',480:'Xử lý thông tin liên hệ',493:'Quản lý liên kết website',505:'Duyệt tin từ cổng thành viên',
531:'Quản lý thư viện hình ảnh',611:'Quản lý thư viện video',615:'Quản lý thư viện âm thanh',620:'Tạo và quản lý bình chọn',654:'Quản lý quảng cáo',681:'Quản lý khách hàng tiêu biểu',699:'Quản lý hỏi đáp đơn giản',716:'Quản lý biểu mẫu thông tin',727:'Quản lý lịch công tác',743:'Nhắn tin SMS cho nhân viên',746:'Cập nhật chứng chỉ năng lực của doanh nghiệp',
750:'Quản lý thủ tục hành chính công',779:'Tạo và tra cứu công báo',809:'Quản lý văn bản điều hành',833:'Thiết lập gửi nhận văn bản nội bộ',872:'Tiếp nhận và trả lời câu hỏi của người dân',885:'Lấy ý kiến dự thảo văn bản',906:'Tổ chức đối thoại trực tuyến',922:'Tra cứu giá đất',
969:'Lập báo cáo khám bệnh',984:'Lập báo cáo điều trị',997:'Tra cứu lịch sử thao tác báo cáo',1007:'Thiết lập ngôn ngữ',1015:'Tạo banner đa ngôn ngữ',1021:'Tạo chuyên mục đa ngôn ngữ',1027:'Soạn tin tức đa ngôn ngữ',1033:'Tạo quảng cáo đa ngôn ngữ'}
const comparisons={300:[17,'Tin đơn mục','Tin đa mục'],1019:[146,'Banner tiếng Việt','Banner tiếng Anh'],1025:[149,'Menu tiếng Việt','Menu tiếng Anh'],1031:[152,'Bài viết tiếng Việt','Bài viết tiếng Anh']}
const steps={
235:['Mở trang quản trị của đơn vị tại /Admin/Login.aspx.','Nhập tên đăng nhập, mật khẩu và chọn Đăng nhập.','Kiểm tra các chức năng được cấp trên thanh menu.'],
241:['Trong Thông tin chung, mở Thông tin người dùng.','Chọn Thêm mới và nhập mật khẩu muốn thay đổi.','Chọn Cập nhật để lưu.'],
245:['Vào Quản trị → Danh sách người dùng → Thêm mới.','Điền thông tin cá nhân, tên đăng nhập, mật khẩu và email.','Chọn Cập nhật để tạo tài khoản.'],
257:['Trong Phân quyền, chọn phân quyền theo chức năng hoặc theo module.','Chọn chức năng hoặc người dùng cần phân quyền.','Đánh dấu các quyền cần cấp rồi chọn Cập nhật.'],
283:['Chọn Thêm mới nút cha hoặc chọn chuyên mục có sẵn rồi thêm nút con.','Điền tên, mô tả và thiết lập trang hiển thị.','Chọn các tùy chọn hiển thị nội dung và phản hồi phù hợp.'],
378:['Vào Quản trị tin tức, bài viết và chọn Thêm mới.','Nhập tiêu đề, chọn ảnh đại diện, viết tóm tắt và nội dung.','Chọn chuyên mục bên phải, thời gian hiển thị và tùy chọn duyệt theo quyền được cấp.','Chọn Cập nhật để lưu bài viết.'],
531:['Tạo chủ đề để phân loại ảnh.','Trở về danh sách thư viện ảnh, chọn Thêm mới để tạo bộ sưu tập.','Thêm ảnh vào bộ sưu tập và cấu hình module hiển thị trên trang.'],
750:['Tạo cơ quan thực hiện và lĩnh vực của thủ tục.','Chọn lĩnh vực và thêm dịch vụ công.','Nhập thông tin thủ tục rồi kiểm tra bằng chức năng tìm kiếm.'],
833:['Thiết lập phòng ban và thêm người dùng vào từng phòng.','Khai báo ký hiệu, người ký và gắn người ký với tài khoản hệ thống.','Phân quyền gửi nhận và kiểm tra Lịch sử thao tác khi cần.'],
872:['Tiếp nhận câu hỏi đang chờ xử lý.','Soạn câu trả lời và chuyển sang chờ kiểm duyệt.','Sau khi kiểm duyệt, xuất bản để câu hỏi chuyển sang Đã trả lời.'],
997:['Mở Quản trị lịch sử thao tác báo cáo và chọn đơn vị y tế.','Chọn loại hoạt động, thời gian và thao tác muốn kiểm tra.','Chọn Thống kê để xem kết quả.']
}
for(const id of [969,984]){
 const type=id===969?'khám bệnh':'điều trị'
 steps[id]=['Trong Danh sách module, mở Quản trị danh sách '+type+'.','Chọn Thêm mới, nhập thông tin và chọn Cập nhật.','Mở Báo cáo '+type+', chọn khoảng thời gian và xuất Excel hoặc PDF.']
}

const guides=[]
let g
for(let [id,s,t] of require('./raw.json')){
 if(titles[id]){
 let role=id<245?0:id<283||[327,417,493,1007,1015].includes(id)?1:id>=727&&id<969?3:id>=969&&id<1007?4:2
 let category=id<245?'Cơ bản':id<283?'Hệ thống':id<529?'Tin tức':id<619?'Đa phương tiện':id<749?'Tiện ích':id<968?'Chính quyền':id<1006?'Y tế':'Đa ngôn ngữ'
 guides.push(g={id,steps:steps[id],title:titles[id],role,category,body:[]})
 if(id===235)g.body.push(['note','Theo tài liệu, tài khoản sẽ bị khóa 10 phút sau 5 lần đăng nhập sai.'])
 continue
 }
 if(comparisons[id]){
 const [num,left,right]=comparisons[id]
 if(t)g.body.push(['p',t])
 for(const [j,label] of [left,right].entries())g.body.push(['p','|media/image'+(num+j)+'.png|'],['caption',label])
 continue
 }
 if(!t.trim()||s==='Style1')continue
 if(id===236||id===237||id===242)continue;
 t=t.normalize('NFC').replace(/\s+/g,' ').trim().replace(/soản thảo/g,'soạn thảo').replace('phần quyền','phân quyền').replace('thành viên thành viên','thành viên')
 g.body.push([s==='Heading3'||/^[a-z]\. /.test(t)?'h':s==='hinh2'?'caption':s.startsWith('List')?'li':'p',t])
}
const published=guides.filter(g=>g.role!==4)
fs.writeFileSync('data.js','const icons='+JSON.stringify(icons)+',guides='+JSON.stringify(published))
console.log(published.length)

module.exports={icons,guides:published}
