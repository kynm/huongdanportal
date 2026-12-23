const lessons=[
  {
    "role": "Quản trị viên",
    "title": "Tạo tài khoản và phân quyền",
    "id": "quan-tri",
    "steps": [
      [
        "00:00 – 00:07",
        "Mở danh sách người dùng",
        "Bạn cần tạo tài khoản cho một biên tập viên mới. Trong mục Quản trị, chọn Danh sách người dùng, rồi chọn Thêm mới."
      ],
      [
        "00:07 – 00:14",
        "Khai báo tài khoản",
        "Nhập họ tên, tên đăng nhập, mật khẩu và địa chỉ thư điện tử. Kiểm tra lại thông tin rồi chọn Cập nhật."
      ],
      [
        "00:14 – 00:20",
        "Chọn chức năng",
        "Mở Phân quyền, chọn Phân quyền sử dụng chức năng. Chọn chức năng mà biên tập viên sẽ sử dụng."
      ],
      [
        "00:20 – 00:27",
        "Cấp quyền theo công việc",
        "Tìm đúng dòng tài khoản. Nếu người này chỉ soạn tin, hãy chọn quyền xem và cập nhật, để trống quyền duyệt."
      ],
      [
        "00:27 – 00:34",
        "Lưu quyền đã chọn",
        "Nhấn Cập nhật trên thanh công cụ. Mở lại chức năng vừa chọn và kiểm tra các ô quyền của tài khoản mới."
      ],
      [
        "00:34 – 00:43",
        "Kiểm tra quyền theo mô-đun",
        "Nếu cần phân quyền quản trị mô-đun, chọn người dùng trước. Đánh dấu quyền cho từng mô-đun rồi nhấn Cập nhật. Chỉ cấp quyền xuất bản khi được giao nhiệm vụ."
      ]
    ]
  },
  {
    "role": "Biên tập viên",
    "title": "Soạn và lưu một bản tin",
    "id": "bien-tap",
    "steps": [
      [
        "00:00 – 00:07",
        "Tạo bản tin",
        "Để đăng thông báo về lịch làm việc, mở Quản trị tin tức, bài viết. Chọn Thêm mới ở góc trên bên trái."
      ],
      [
        "00:07 – 00:14",
        "Viết tiêu đề và tóm tắt",
        "Nhập tiêu đề nêu rõ tuần làm việc. Trong phần tóm tắt, ghi ngắn gọn thời gian và đối tượng cần theo dõi."
      ],
      [
        "00:14 – 00:21",
        "Chọn ảnh đại diện",
        "Chọn Ảnh đại diện để mở kho tài nguyên. Chọn thư mục, chọn ảnh, xem trước ở bên phải rồi nhấn Thêm."
      ],
      [
        "00:21 – 00:28",
        "Soạn nội dung",
        "Trong vùng Nội dung bài viết, nhập lịch theo từng ngày. Kiểm tra giờ, địa điểm và người phụ trách của từng hoạt động."
      ],
      [
        "00:28 – 00:36",
        "Gắn chuyên mục",
        "Trong cây chuyên mục bên phải, chọn mục phù hợp với bản tin. Ví dụ, chọn Hoạt động của đơn vị nếu có trong danh sách."
      ],
      [
        "00:36 – 00:44",
        "Hẹn thời gian hiển thị",
        "Đặt ngày bắt đầu và ngày kết thúc nếu tin chỉ có hiệu lực trong tuần. Chỉ chọn Duyệt hiển thị khi bạn có quyền duyệt."
      ],
      [
        "00:44 – 00:52",
        "Lưu và kiểm tra",
        "Chọn Cập nhật để lưu. Quay lại danh sách, tìm theo tiêu đề và kiểm tra chuyên mục cùng trạng thái duyệt của bản tin."
      ]
    ]
  },
  {
    "role": "Cán bộ chính quyền",
    "title": "Tiếp nhận và trả lời câu hỏi",
    "id": "chinh-quyen",
    "steps": [
      [
        "00:00 – 00:07",
        "Kiểm tra câu hỏi mới",
        "Đơn vị nhận được câu hỏi về hồ sơ hành chính. Mở Quản trị Hỏi đáp và chọn thẻ Chờ tiếp nhận."
      ],
      [
        "00:07 – 00:16",
        "Xác định cách xử lý",
        "Đọc nội dung và kiểm tra đơn vị nhận. Tiếp nhận câu hỏi hợp lệ. Câu hỏi không hợp lệ được chuyển sang trạng thái Không hợp lệ, Đã xóa."
      ],
      [
        "00:16 – 00:25",
        "Soạn câu trả lời",
        "Ở thẻ Đang trả lời, mở câu hỏi đã tiếp nhận. Nêu rõ giấy tờ cần chuẩn bị và nơi nộp hồ sơ, rồi chuyển câu trả lời đi kiểm duyệt."
      ],
      [
        "00:25 – 00:33",
        "Kiểm duyệt nội dung",
        "Tại thẻ Chờ kiểm duyệt, người có quyền duyệt kiểm tra nội dung và căn cứ trả lời. Sau khi duyệt, câu hỏi chuyển sang Chờ xuất bản."
      ],
      [
        "00:33 – 00:40",
        "Xuất bản câu trả lời",
        "Người có quyền xuất bản mở thẻ Chờ xuất bản, đối chiếu câu hỏi với câu trả lời lần cuối rồi xuất bản."
      ],
      [
        "00:40 – 00:48",
        "Xác nhận kết quả",
        "Mở thẻ Đã trả lời và tìm lại câu hỏi vừa xử lý. Kiểm tra nội dung hiển thị trên chuyên trang Hỏi đáp của đơn vị."
      ]
    ]
  },
  {
    "role": "Người dân",
    "title": "Gửi câu hỏi đến cơ quan phụ trách",
    "id": "nguoi-dan",
    "steps": [
      [
        "00:00 – 00:08",
        "Tra cứu trước khi gửi",
        "Mở chuyên trang Hỏi đáp. Chọn đơn vị phụ trách và xem danh sách câu hỏi đã trả lời để tìm thông tin bạn cần."
      ],
      [
        "00:08 – 00:13",
        "Mở biểu mẫu",
        "Nếu chưa có câu trả lời phù hợp, chọn nút Gửi câu hỏi ở đầu trang."
      ],
      [
        "00:13 – 00:20",
        "Chọn nơi nhận",
        "Ở dòng Gửi đến, chọn đúng cơ quan phụ trách. Điền họ tên, địa chỉ và các thông tin liên hệ có dấu sao."
      ],
      [
        "00:20 – 00:28",
        "Viết câu hỏi",
        "Nhập tiêu đề và nội dung cụ thể. Ví dụ, tôi cần chuẩn bị những giấy tờ nào để đăng ký khai sinh cho con?"
      ],
      [
        "00:28 – 00:35",
        "Kiểm tra và gửi",
        "Nhập mã kiểm tra trên màn hình. Đọc điều kiện tham gia, đánh dấu nếu đồng ý rồi chọn Gửi câu hỏi."
      ],
      [
        "00:35 – 00:44",
        "Xem phản hồi",
        "Sau khi cơ quan xuất bản câu trả lời, trở lại chuyên trang Hỏi đáp. Chọn đơn vị nhận và tìm tiêu đề câu hỏi của bạn trong danh sách."
      ]
    ]
  }
]