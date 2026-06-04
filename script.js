// CÂU 2: Nhấn vào một mục bên Sidebar thì đổi chữ ở ô "Mục đang chọn"
function bamSidebar(tenMuc) {
    document.getElementById('menu-hien-tai').innerText = tenMuc;
}

// CÂU 3: Nhấn nút Chi tiết của 3 hoạt động thì đổi kết quả ở cuối trang và sidebar
function xemChiTiet(tenHoatDong, diemThuong) {
    // Đổi tên hoạt động ở khung kết quả dưới trang
    document.getElementById('res-activity').innerText = tenHoatDong;
    
    // Đổi số điểm ở khung kết quả dưới trang
    document.getElementById('res-points').innerText = diemThuong;
    
    // Đồng bộ đổi luôn chữ ở ô trạng thái trên Sidebar
    document.getElementById('menu-hien-tai').innerText = tenHoatDong;
}

// TỰ ĐỘNG CHẠY KHI MỞ TRANG: Lấy ngày giờ thực tế gán vào Footer
window.onload = function() {
    var bayGio = new Date();
    
    // Định dạng ngày/tháng/năm giờ:phút:giây
    var chuoiThoiGian = bayGio.getDate() + "/" + (bayGio.getMonth() + 1) + "/" + bayGio.getFullYear() + " " + bayGio.getHours() + ":" + bayGio.getMinutes() + ":" + bayGio.getSeconds();
    
    // Điền vào footer
    document.getElementById('current-time').innerText = chuoiThoiGian;
}