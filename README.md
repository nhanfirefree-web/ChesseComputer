# CheeseComputer - Hệ thống Quản lý Toàn diện

## Tổng quan
Hệ thống quản lý toàn diện cho cửa hàng máy tính CheeseComputer với đa dạng giao diện người dùng dựa trên vai trò.

## Các loại tài khoản và giao diện

### 1. Giao diện Công khai (Không cần đăng nhập)
- **Mục đích**: Cho phép khách hàng tiềm năng xem sản phẩm và thông tin cửa hàng
- **Tính năng**:
  - Xem danh sách sản phẩm
  - Thông tin về cửa hàng
  - Liên hệ
  - Đăng ký tài khoản

### 2. Khách hàng Cá nhân (Personal Customer)
- **Email**: tuan@gmail.com
- **Mật khẩu**: cus123
- **Tính năng**:
  - Xem và mua sản phẩm
  - Lịch sử đơn hàng
  - Thanh toán
  - Đặt trước sản phẩm
  - Bảo hành
  - Chat hỗ trợ

### 3. Khách hàng Doanh nghiệp (Business Customer)
- **Email**: contact@abc.com
- **Mật khẩu**: b2b123
- **Tính năng**:
  - Hồ sơ doanh nghiệp
  - Quản lý người dùng
  - Sản phẩm B2B
  - Đặt hàng số lượng lớn
  - Quản lý công nợ
  - Hỗ trợ doanh nghiệp

### 4. Nhân viên Kho (Warehouse Staff)
- **Email**: kho@cheesecomputer.com
- **Mật khẩu**: kho123
- **Tính năng**:
  - Quản lý tồn kho
  - Nhập hàng
  - Xuất hàng
  - Báo cáo kho

### 5. Quản trị viên (Admin)
- **Email**: admin@cheesecomputer.com
- **Mật khẩu**: admin123
- **Tính năng**:
  - Quản lý sản phẩm
  - Quản lý nhân viên
  - Báo cáo tổng hợp
  - Quản lý truy cập
  - Tạo phiếu nhập kho

## Cách sử dụng

1. **Truy cập giao diện công khai**: Mở `index.html` trong trình duyệt
2. **Đăng nhập**: Click vào nút "Đăng nhập" và sử dụng thông tin tài khoản phù hợp
3. **Điều hướng**: Sử dụng sidebar bên trái để truy cập các tính năng theo vai trò

## Tạo tài khoản nhân viên mới

1. Đăng nhập với tài khoản Admin
2. Chọn "Quản lý nhân viên" từ sidebar
3. Click "Thêm nhân viên mới"
4. Điền thông tin và mật khẩu
5. Hệ thống sẽ tự động tạo tài khoản với quyền tương ứng

## Tài khoản mẫu bổ sung

### Khách hàng Doanh nghiệp khác:
- **Email**: info@xyz.com
- **Mật khẩu**: b2b456

### Nhân viên Kho khác:
- **Email**: nhap@cheesecomputer.com
- **Mật khẩu**: nhap123

### Khách hàng Cá nhân khác:
- **Email**: lan@gmail.com
- **Mật khẩu**: cus456

## Công nghệ sử dụng
- HTML5, CSS3, JavaScript (Vanilla)
- Font Awesome cho icons
- Responsive design

## Cấu trúc file
```
html/
├── index.html    # Giao diện chính
├── script.js     # Logic JavaScript
└── style.css     # Styling
```

## Lưu ý
- Hệ thống sử dụng localStorage để lưu trữ dữ liệu mẫu
- Tất cả mật khẩu đều được mã hóa trong môi trường production thực tế
- Giao diện responsive, hoạt động tốt trên mobile và desktop