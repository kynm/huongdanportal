# Trung tâm hướng dẫn sử dụng

Trang chủ tại https://huongdansudung.io.vn/ hiển thị danh mục dịch vụ và tìm theo tên dịch vụ, tiêu đề bài hoặc chuyên mục. Trang vnPortal nằm tại /portal/index.html. Các trang bài viết cũ ở thư mục gốc chuyển tiếp đến /portal/ và giữ tham số truy vấn.

## Thêm dịch vụ

Thêm một phần tử vào mảng trong `build/services.cjs`. Ví dụ minh họa

```js
{
  slug: 'ten-dich-vu',
  name: 'Tên dịch vụ',
  description: 'Mô tả ngắn',
  image: 'assets/ten-dich-vu.svg',
  featured: [1],
  guides: [
    { id: 1, title: 'Bắt đầu sử dụng', category: 'Cơ bản', role: 0,
      steps: ['Mở trang đăng nhập.'],
      body: [['p', 'Nội dung hướng dẫn.']] }
  ]
}
```

Đặt ảnh vào đường dẫn đã khai báo. Dùng mã bài dạng số nguyên duy nhất trong từng dịch vụ và giữ ổn định để bảo toàn bài đã lưu. Tên tệp được tạo từ tiêu đề không dấu. Bài đầu tiên là trang vào. Có thể tách danh sách bài sang tệp JSON và nạp qua `require`. Chỉ dùng dữ liệu do người quản trị kiểm soát.

Trường `document` tùy chọn trỏ đến tài liệu tải xuống. Trường `videos` trỏ đến thư mục video theo cấu trúc vai trò của vnPortal. Các đường dẫn này tính từ gốc website.

## Dựng website

Chạy tại thư mục gốc với Node.js và npm.

```sh
npm ci --prefix build
node build/site.cjs
node build/check-links.cjs
```

Đưa các tệp HTML, CSS, JS ở gốc, các thư mục dịch vụ, assets, media, videos và tài liệu tải xuống lên máy chủ tĩnh. Không cần đưa thư mục build lên web. Dùng HTTPS và trỏ tên miền đến máy chủ này.

Kiểm tra giao diện bằng `node build/test.cjs` và `node build/test-services.cjs` với puppeteer-core và biến môi trường CHROME trỏ tới Chrome. Bài kiểm tra thứ hai dựng một dịch vụ mẫu trong thư mục tạm.

## SEO và GEO

Chạy `node build/site.cjs` để tạo lại các trang, sitemap.xml, robots.txt và llms.txt theo tên miền trong CNAME. Triển khai cả ba tệp ở gốc website. Danh mục llms.txt hỗ trợ tra cứu nội dung công khai và không thay thế sitemap.

Các bài vnPortal có danh sách bước hoặc đoạn tóm tắt trong build/answers.cjs theo mã bài. Khi thay video, cập nhật ảnh xem trước assets/<mã video>.jpg và ngày công bố trong build/site.cjs. Ảnh chia sẻ trang chủ là assets/trang-chu.jpg. Chạy `node build/check-links.cjs` trước khi phát hành để kiểm tra liên kết, URL chính, JSON-LD và tài nguyên.
