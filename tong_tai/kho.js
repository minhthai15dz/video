// KHO NHÂN VẬT: thêm kiểu tóc, trang phục, nét mặt và danh sách vai. Nạp sau nhan_vat.js
const KHO = [
  ['HIỆN ĐẠI · NAM', [
    ['tong_tai', 'Tổng tài', { ao: '#23283a', quan: '#1b1f2d', toc: 'nguoc', do: 'vest', cavat: '#7a1622' }, 'lanh'],
    ['thieu_gia', 'Thiếu gia ăn chơi', { ao: '#f3efe6', quan: '#e4ddcf', toc: 'roi', mau: '#c98a3a', do: 'vestmo', so: '#c3283a', giay: '#6b3d22' }, 'vua'],
    ['chang_re', 'Chàng rể bị khinh', { ao: '#8fa3b8', quan: '#4a5160', toc: 'nam', mau: '#2a2320', do: 'tapde', td: '#d9b36a' }, 'thuong'],
    ['tro_ly', 'Trợ lý', { ao: '#7d8798', quan: '#4a5160', toc: 'nam', do: 'vest', cavat: '#2f62b0', kinh: 1 }, 'n'],
    ['ve_si', 'Vệ sĩ', { ao: '#17171c', quan: '#111116', toc: 'cua', do: 'vest', cavat: '#17171c', kinhden: 1, tai: 1, to: 1.14 }, 'lanh'],
    ['quan_gia', 'Quản gia', { ao: '#2b2b33', quan: '#1c1c22', toc: 'nguoc', mau: '#a9a59d', do: 'vestno', gang: '#fff', ria: '#a9a59d' }, 'n'],
    ['lao_gia', 'Lão gia chủ tịch', { da: '#f6dfc6', ao: '#6b1d25', quan: '#2b2430', toc: 'hoi', do: 'tau', rau: 1, gay: 1 }, 'gian'],
    ['bac_si', 'Bác sĩ', { ao: '#fbfbf8', quan: '#4a5a6c', toc: 'nam', do: 'blouse', kinh: 1 }, 'n'],
    ['dai_ca', 'Đại ca xã hội', { ...AI.chuno, bung: 1.32 }, 'gian'],
  ]],
  ['DU HỌC', [
    ['dhs_nam', 'Du học sinh nam', { ao: '#e07b39', quan: '#3f5680', toc: 'roi', mau: '#231d1b', do: 'hoodie', balo: '#2f6f73', giay: '#f4f4f0' }, 'n'],
    ['dhs_nu', 'Du học sinh nữ', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'duoi', do: 'hoodie', balo: '#c65b6b', giay: '#f4f4f0' }, 'n'],
    ['dhs_nam_nha', 'Du học sinh nam ở phòng', { ao: '#e07b39', quan: '#3f5680', toc: 'roi', mau: '#231d1b', do: 'hoodie', giay: '#f4f4f0' }, 'n'],
    ['dhs_nu_nha', 'Du học sinh nữ ở phòng', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'duoi', do: 'hoodie', giay: '#f4f4f0' }, 'n'],
    ['ban_cung_phong', 'Bạn cùng phòng', { ao: '#5b8f6a', quan: '#4a4a55', toc: 'cua', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['tu_van_vien', 'Anh tư vấn', { ao: '#24458c', quan: '#1f2b44', toc: 'nguoc', do: 'vest', cavat: '#c8202c' }, 'cuoi'],
    ['chu_quan', 'Chủ quán Đài Loan', { ao: '#f3efe6', quan: '#3a3a42', toc: 'nguoc', mau: '#4b4643', do: 'tapde', td: '#c0392b', bung: 1.18, da: '#f8e3cb' }, 'gian'],
    ['bo_que', 'Bố quê', { da: '#efcfa8', ao: '#8b9a7a', quan: '#4a4338', toc: 'nam', mau: '#8d8780', do: 'nut', giay: '#7a4a2a' }, 'thuong'],
  ]],
  ['HIỆN ĐẠI · NỮ', [
    ['nu_ngheo', 'Nữ chính nghèo', { nu: 1, ao: '#a9c3d8', quan: '#4f6fa3', toc: 'duoi', do: 'nut', giay: '#f4f4f0' }, 'thuong'],
    ['nu_lot_xac', 'Nữ chính lột xác', { nu: 1, son: '#c8202c', ao: '#b3162a', vay: '#b3162a', toc: 'xoan', mau: '#2a1a18', do: 'dam', tay0: 1, khuyen: '#ffd24a', giay: '#b3162a' }, 'vua'],
    ['tra_xanh', 'Nữ phụ trà xanh', { nu: 1, son: '#e0607a', ao: '#f7c1d3', vay: '#f7c1d3', toc: 'dai', mau: '#5a3826', do: 'dam', no: '#fff', giay: '#fff' }, 'khoc'],
    ['nu_tong_tai', 'Nữ tổng tài', { nu: 1, son: '#b3162a', ao: '#f4f1ea', quan: '#f0ece2', toc: 'bob', do: 'vestmo', so: '#22222a', giay: '#17171c', khuyen: '#dfe6ee' }, 'lanh'],
    ['me_chong', 'Mẹ chồng phu nhân', { nu: 1, son: '#a3122a', da: '#fbe9d6', ao: '#3b2a55', vay: '#3b2a55', toc: 'bui', mau: '#2b2226', do: 'long', ngoc: 1, khuyen: '#f1eee8', giay: '#1c1c22' }, 'gian'],
    ['co_dau', 'Cô dâu', { nu: 1, son: '#d3405a', ao: '#ffffff', vay: '#ffffff', toc: 'dai', do: 'dam', tay0: 1, voan: 1, xoe: 1, ngoc: 1 }, 'cuoi'],
    ['bao_mau', 'Bảo mẫu', { nu: 1, ao: '#5f7fa8', vay: '#5f7fa8', toc: 'bui', do: 'tapde', td: '#fff', giay: '#222' }, 'n'],
    ['y_ta', 'Y tá', { nu: 1, ao: '#cfe8f2', quan: '#cfe8f2', toc: 'bob', mau: '#3b2a24', do: 'nut', muyta: 1, giay: '#fff' }, 'ngo'],
    ['me_que', 'Mẹ quê', { ...AI.me }, 'cuoi'],
  ]],
  ['TRẺ EM · CAO THỦ', [
    ['be_trai', 'Bé trai thiên tài', { be: .72, ao: '#2f4a7a', quan: '#8a6a45', toc: 'nam', do: 'vest', cavat: '#c8202c' }, 'vua'],
    ['be_gai', 'Bé gái', { be: .7, nu: 1, ao: '#f6c84a', vay: '#f6c84a', toc: 'haibim', do: 'dam', xoe: 1, giay: '#e0607a' }, 'yeu'],
    ['than_y', 'Thần y xuống núi', { ao: '#f3f0e4', vay: '#f3f0e4', vien: '#3f7a5c', toc: 'bui_nam', do: 'bao', gio: 1, giay: '#3b332f' }, 'vua'],
    ['su_phu', 'Sư phụ', { da: '#f6dfc6', ao: '#8fa7b8', vay: '#8fa7b8', vien: '#f4f1ea', toc: 'bui_nam', mau: '#e9e5dd', do: 'bao', rau: 1, giay: '#3b332f' }, 'cuoi'],
    ['chien_than', 'Chiến thần', { ao: '#3d4a37', quan: '#2f3a2b', toc: 'cua', do: 'linh', choang: '#1d231b', seo: 1, giay: '#17130f', to: 1.1 }, 'lanh'],
    ['sat_thu', 'Sát thủ', { ao: '#1c1c22', quan: '#17171c', toc: 'trum', do: 'dai', khau: 1, giay: '#111' }, 'gian'],
    ['bao_ve', 'Bảo vệ', { ao: '#7fa8cf', quan: '#26365a', toc: 'mu', do: 'nut', bung: 1.15 }, 'ngo'],
    ['co_hang_xom', 'Cô hàng xóm', { ...AI.colanh }, 'ngo'],
    ['ong_hang_xom', 'Ông hàng xóm', { ...AI.ongtu }, 'ngo'],
  ]],
  ['ĐỜI THƯỜNG · XÓM TRỌ', [
    ['ba_cu', 'Bà cụ xóm trọ', { nu: 1, da: '#fbe9d6', ao: '#8c4f8f', quan: '#3a3340', toc: 'bui', mau: '#c9c2b8', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
    ['chau_gai', 'Cháu gái', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'duoi', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['shipper', 'Shipper giao hàng', { ao: '#e07b39', quan: '#3a3f4a', toc: 'mu', do: 'nut', giay: '#2b2b2b' }, 'cuoi'],
    ['chang_trai_que', 'Chàng trai quê', { ao: '#3f6f8f', quan: '#3a3f4a', toc: 'nam', mau: '#2a2320', do: 'hoodie', balo: '#8a6a45', giay: '#f4f4f0' }, 'thuong'],
    ['co_ban_tra', 'Cô bán trà', { nu: 1, ao: '#c65b6b', quan: '#4f6fa3', toc: 'duoi', mau: '#3b2a24', do: 'tapde', td: '#fff3d6', giay: '#7a4a2a' }, 'cuoi'],
    ['nhan_vien_ga', 'Nhân viên ga', { nu: 1, ao: '#2f6f8f', quan: '#26365a', toc: 'bob', mau: '#2b2226', do: 'nut', giay: '#17171c' }, 'n'],
  ]],
  ['KHOA HỌC VIỄN TƯỞNG · AI', [
    ['robot', 'Robot', { da: '#dfe6ee', ao: '#8fa3b8', quan: '#5a6b7d', toc: 'anten', do: 'nut', robot: 1, giay: '#3a4654' }, 'cuoi'],
    ['ky_su_tre', 'Kỹ sư trẻ', { nu: 1, ao: '#2f8f7a', quan: '#33414f', toc: 'duoi', mau: '#2b2226', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['thu_thu', 'Thủ thư', { nu: 1, ao: '#7a5a8c', vay: '#7a5a8c', toc: 'bui', mau: '#4b4643', do: 'nut', kinh: 1, giay: '#3a3340' }, 'cuoi'],
    ['ky_thuat_vien', 'Kỹ thuật viên', { ao: '#e07b39', quan: '#3a3f4a', toc: 'nam', mau: '#2a2320', do: 'nut', giay: '#2b2b2b' }, 'n'],
  ]],
  ['TRINH THÁM · BÍ ẨN', [
    ['tham_tu', 'Thám tử', { nu: 1, ao: '#6b4a2f', quan: '#3a3340', toc: 'bob', mau: '#2b2226', do: 'vestmo', so: '#f4ead2', giay: '#2b2b2b' }, 'lanh'],
    ['hoa_si', 'Họa sĩ', { ao: '#4a5a6c', quan: '#3a3f4a', toc: 'roi', mau: '#3b2a24', do: 'nut', giay: '#7a4a2a' }, 'n'],
    ['chu_quan_ca_phe', 'Chủ quán cà phê', { nu: 1, ao: '#7a4a2a', quan: '#4f3a2a', toc: 'bui', mau: '#2b2226', do: 'tapde', td: '#f4ead2', giay: '#2b2b2b' }, 'cuoi'],
    ['khach_quen', 'Ông khách quen', { da: '#f6dfc6', ao: '#5a6b7d', quan: '#3a3f4a', toc: 'hoi', mau: '#a9a59d', do: 'vest', cavat: '#7a1622', ria: '#a9a59d', giay: '#2b2b2b' }, 'thuong'],
  ]],
  ['KỲ ẢO · RỒNG', [
    ['rong_con', 'Rồng con', { da: '#7fd8c8', ao: '#2f9e8f', quan: '#2f9e8f', toc: 'sung_rong', do: 'nut', rong: 1, giay: '#2f9e8f' }, 'cuoi'],
    ['co_be_lang', 'Cô bé làng', { nu: 1, be: .78, ao: '#f2c14e', vay: '#e07b39', toc: 'haibim', do: 'dam', xoe: 1, giay: '#7a4a2a' }, 'cuoi'],
    ['truong_lang', 'Trưởng làng', { da: '#f6dfc6', ao: '#6b4a2f', quan: '#3a3340', toc: 'hoi', mau: '#a9a59d', do: 'nut', ria: '#a9a59d', giay: '#2b2b2b' }, 'n'],
    ['tho_ren', 'Thợ rèn', { ao: '#4a4a55', quan: '#2b2b33', toc: 'cua', do: 'tapde', td: '#8a6a45', bung: 1.15, giay: '#17171c' }, 'n'],
  ]],
  ['KINH DỊ · SCP', [
    ['thuc_the_bong', 'Thực thể bóng', { da: '#eef3f8', ao: '#dfe8f2', quan: '#dfe8f2', toc: 'trum', do: 'nut', ma: 1, giay: '#dfe8f2' }, 'lanh'],
    ['nhan_vien_luu_tru', 'Nhân viên lưu trữ', { nu: 1, ao: '#33414f', quan: '#26303a', toc: 'duoi', mau: '#2b2226', do: 'hoodie', giay: '#f4f4f0' }, 'n'],
    ['doi_truong_quan_thuc', 'Đội trưởng quản thúc', { ao: '#23283a', quan: '#1c2029', toc: 'nam', mau: '#2a2320', do: 'vestmo', so: '#8a94a6', giay: '#17171c' }, 'lanh'],
    ['bao_ve_kho', 'Bảo vệ kho', { ao: '#2f4a5a', quan: '#26303a', toc: 'mu', do: 'nut', giay: '#2b2b2b' }, 'cuoi'],
  ]],
  ['THANH MAI TRÚC MÃ', [
    ['co_gai_hang_xom', 'Cô gái hàng xóm', { nu: 1, ao: '#f7c1d3', vay: '#e0607a', toc: 'dai', mau: '#3b2a24', do: 'dam', xoe: 1, giay: '#fff' }, 'cuoi'],
    ['chang_trai_hang_xom', 'Chàng trai hàng xóm', { ao: '#2f8f7a', quan: '#3a4a5a', toc: 'nam', mau: '#2a2320', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['ba_hang_xom', 'Bà hàng xóm', { nu: 1, da: '#fbe9d6', ao: '#5f7fa8', quan: '#3a3340', toc: 'bui', mau: '#c9c2b8', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
    ['ban_than_nu', 'Bạn thân nữ', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'bob', mau: '#2b2226', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
  ]],
  ['THI CỬ · HỌC ĐƯỜNG', [
    ['hoc_sinh_nam', 'Học sinh nam', { ao: '#fff', quan: '#2b3a55', toc: 'nam', mau: '#2a2320', do: 'nut', balo: '#2f62b0', giay: '#17171c' }, 'cuoi'],
    ['hoc_sinh_nu', 'Học sinh nữ', { nu: 1, ao: '#fff', vay: '#2b3a55', toc: 'duoi', mau: '#3b2a24', do: 'nut', balo: '#e0607a', giay: '#17171c' }, 'cuoi'],
    ['ban_cung_ban', 'Bạn cùng bàn', { ao: '#fff', quan: '#3a4a3a', toc: 'cua', mau: '#1d1816', do: 'nut', balo: '#e07b39', giay: '#f4f4f0' }, 'cuoi'],
    ['co_giao', 'Cô giáo', { nu: 1, ao: '#7a3a5a', vay: '#5a2a44', toc: 'bui', mau: '#3b2a24', do: 'nut', kinh: 1, giay: '#17171c' }, 'cuoi'],
    ['thay_giao', 'Thầy giáo', { ao: '#33414f', quan: '#26303a', toc: 'nam', mau: '#2a2320', do: 'nut', kinh: 1, giay: '#17171c' }, 'n'],
    ['bao_ve_truong', 'Bác bảo vệ trường', { da: '#f6dfc6', ao: '#2f5a8c', quan: '#26365a', toc: 'mu', mau: '#8d8780', do: 'nut', ria: '#8d8780', bung: 1.08, giay: '#17171c' }, 'cuoi'],
  ]],
  ['GIỚI THIỆU TRUYỆN · TIỆM SÁCH', [
    ['nhan_vien_tiem_sach', 'Nhân viên tiệm sách', { nu: 1, ao: '#2f8f7a', vay: '#25705e', toc: 'bob', mau: '#3b2a24', do: 'nut', kinh: 1, giay: '#3a3340' }, 'cuoi'],
    ['khach_tre_nu', 'Khách trẻ đọc truyện nữ', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'duoi', mau: '#3b2a24', do: 'hoodie', balo: '#e0607a', giay: '#f4f4f0' }, 'cuoi'],
    ['khach_tre_nam', 'Khách trẻ đọc truyện nam', { ao: '#3f6f8f', quan: '#3a3f4a', toc: 'nam', mau: '#2a2320', do: 'hoodie', balo: '#2f62b0', giay: '#f4f4f0' }, 'cuoi'],
    ['khach_doc_truyen', 'Khách đọc truyện', { ao: '#8fa3b8', quan: '#4a5160', toc: 'cua', mau: '#1d1816', do: 'nut', giay: '#17171c' }, 'cuoi'],
  ]],
  ['CÔNG NGHỆ · TIỆM SỬA ĐIỆN THOẠI', [
    ['ky_thuat_vien_nu', 'Kỹ thuật viên nữ', { nu: 1, ao: '#14546e', quan: '#33414f', toc: 'duoi', mau: '#2b2226', do: 'tapde', td: '#dcebf2', giay: '#17171c' }, 'cuoi'],
    ['shipper_tre', 'Shipper trẻ', { ao: '#2f8f7a', quan: '#3a3f4a', toc: 'mu', do: 'nut', balo: '#e07b39', giay: '#2b2b2b' }, 'cuoi'],
    ['khach_mua_dien_thoai', 'Khách mua điện thoại', { ao: '#f2c14e', quan: '#4f6fa3', toc: 'nam', mau: '#2a2320', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['khach_sua_dien_thoai_nu', 'Khách sửa điện thoại nữ', { nu: 1, ao: '#c65b6b', quan: '#4f6fa3', toc: 'bob', mau: '#3b2a24', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
  ]],
  ['ĐỜI THƯỜNG · QUÁN CƠM ĐẦU HẺM', [
    ['chu_quan_com', 'Chủ quán cơm nữ', { nu: 1, ao: '#c65b6b', quan: '#4a3a34', toc: 'bui', mau: '#2b2226', do: 'tapde', td: '#f4ead2', giay: '#2b2b2b' }, 'cuoi'],
    ['tho_sua_xe', 'Thợ sửa xe trẻ', { ao: '#3f6f8f', quan: '#33414f', toc: 'nam', mau: '#2a2320', do: 'nut', giay: '#2b2b2b' }, 'cuoi'],
    ['khach_quan_com', 'Khách quán cơm', { ao: '#e07b39', quan: '#3a3f4a', toc: 'cua', mau: '#1d1816', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['co_le_hang_xom', 'Cô Lệ hàng xóm', { nu: 1, da: '#fbe9d6', ao: '#5f7fa8', quan: '#3a3340', toc: 'bui', mau: '#8a7f74', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
    ['khach_quan_com_nu', 'Khách quán cơm nữ', { nu: 1, ao: '#2f8f7a', quan: '#4f6fa3', toc: 'bob', mau: '#3b2a24', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
  ]],
  ['SINH VIÊN · XÓM TRỌ', [
    ['sinh_vien_nam', 'Sinh viên nam ở trọ', { ao: '#3f6fbf', quan: '#33414f', toc: 'nam', mau: '#1d1816', do: 'hoodie', balo: '#e07b39', giay: '#f4f4f0' }, 'cuoi'],
    ['ban_cung_phong_sv', 'Bạn cùng phòng sinh viên', { ao: '#2f8f7a', quan: '#3a3f4a', toc: 'cua', mau: '#2a2320', do: 'nut', giay: '#2b2b2b' }, 'cuoi'],
    ['quan_ly_xom_tro', 'Chị quản lý xóm trọ', { nu: 1, ao: '#8a5aa8', quan: '#3a3340', toc: 'bui', mau: '#2b2226', do: 'hoa', giay: '#2b2b2b' }, 'cuoi'],
    ['sinh_vien_nu', 'Sinh viên nữ ở trọ', { nu: 1, ao: '#e08ab0', quan: '#4f6fa3', toc: 'duoi', mau: '#2b2226', do: 'hoodie', balo: '#7a4a8c', giay: '#f4f4f0' }, 'cuoi'],
  ]],
  ['XÓM TRỌ · MÁY MAY', [
    ['tho_may_nu', 'Thợ may nữ xóm trọ', { nu: 1, ao: '#2f8f7a', quan: '#3a3340', toc: 'bui', mau: '#2b2226', do: 'hoa', giay: '#2b2b2b' }, 'cuoi'],
    ['cong_nhan_ca_dem', 'Công nhân ca đêm', { ao: '#5a6b7a', quan: '#33414f', toc: 'nam', mau: '#1d1816', do: 'hoodie', giay: '#2b2b2b' }, 'cuoi'],
    ['ba_chu_tro', 'Bà chủ trọ', { nu: 1, da: '#fbe9d6', ao: '#7a4a6b', quan: '#3a3340', toc: 'bui', mau: '#8a7f74', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
    ['co_dau_xom_tro', 'Cô dâu xóm trọ', { nu: 1, ao: '#ffffff', vay: '#f7eef4', toc: 'dai', mau: '#2b2226', do: 'dam', xoe: 1, giay: '#fff' }, 'cuoi'],
  ]],
  ['QUÊ · GIẾNG LÀNG', [
    ['be_gai_que', 'Bé gái quê', { nu: 1, be: .72, ao: '#e0607a', vay: '#f2c14e', toc: 'haibim', do: 'dam', xoe: 1, giay: '#7a4a2a' }, 'cuoi'],
    ['ong_lao_que', 'Ông lão quê', { da: '#f6dfc6', ao: '#6b7a5a', quan: '#4a4338', toc: 'hoi', mau: '#c9c2b8', do: 'nut', ria: '#c9c2b8', giay: '#5a3a22' }, 'cuoi'],
    ['ba_que_lang', 'Bà quê làng', { nu: 1, da: '#fbe9d6', ao: '#7a4a6b', quan: '#3a3340', toc: 'bui', mau: '#8a7f74', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
    ['dan_lang_nam', 'Dân làng nam', { ao: '#3f6f8f', quan: '#3a3f4a', toc: 'nam', mau: '#2a2320', do: 'nut', giay: '#2b2b2b' }, 'cuoi'],
    ['dan_lang_nu', 'Dân làng nữ', { nu: 1, ao: '#c65b6b', quan: '#4f6fa3', toc: 'duoi', mau: '#3b2a24', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
  ]],
  ['CHUNG CƯ · HỒ SƠ LẠ', [
    ['ky_thuat_vien_toa_nha', 'Kỹ thuật viên tòa nhà', { ao: '#1c4a6e', quan: '#33414f', toc: 'mu', mau: '#2a2320', do: 'tapde', td: '#e07b39', giay: '#17171c' }, 'n'],
    ['cu_dan_nu_chung_cu', 'Cư dân nữ chung cư', { nu: 1, ao: '#8a5aa8', quan: '#3a3340', toc: 'dai', mau: '#2b2226', do: 'hoa', giay: '#2b2b2b' }, 'cuoi'],
    ['bao_ve_chung_cu', 'Bảo vệ chung cư', { ao: '#2f5a8c', quan: '#26365a', toc: 'mu', mau: '#2a2320', do: 'nut', bung: 1.08, giay: '#17171c' }, 'cuoi'],
    ['cu_dan_nam_chung_cu', 'Cư dân nam chung cư', { ao: '#5a7a8c', quan: '#3a3f4a', toc: 'nam', mau: '#2a2320', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
  ]],
  ['THANH MAI TRÚC MÃ · BẠN THUỞ NHỎ', [
    ['co_gai_ban_tho_nho', 'Cô gái bạn thuở nhỏ', { nu: 1, ao: '#e08ab0', vay: '#c65b8c', toc: 'dai', mau: '#3b2a24', do: 'dam', xoe: 1, giay: '#fff' }, 'cuoi'],
    ['chang_trai_ban_tho_nho', 'Chàng trai bạn thuở nhỏ', { ao: '#2f6f8f', quan: '#33414f', toc: 'nam', mau: '#1d1816', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['ban_than_nu_hien_dai', 'Bạn thân nữ hiện đại', { nu: 1, ao: '#f2c14e', quan: '#4f6fa3', toc: 'bob', mau: '#2b2226', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['ban_than_nam_hien_dai', 'Bạn thân nam hiện đại', { ao: '#5b8f6a', quan: '#3a3f4a', toc: 'cua', mau: '#2a2320', do: 'nut', giay: '#2b2b2b' }, 'cuoi'],
  ]],
  ['KHOA HỌC VIỄN TƯỞNG · DRONE GIAO THUỐC', [
    ['dieu_duong_tram', 'Điều dưỡng trạm y tế', { nu: 1, ao: '#2f9e8f', quan: '#33414f', toc: 'bui', mau: '#2b2226', do: 'blouse', kinh: 1, giay: '#17171c' }, 'cuoi'],
    ['ky_thuat_drone', 'Kỹ thuật viên drone', { ao: '#2f6fbf', quan: '#33414f', toc: 'mu', mau: '#1d1816', do: 'hoodie', giay: '#2b2b2b' }, 'cuoi'],
    ['be_gai_ben_song', 'Bé gái bên sông', { nu: 1, be: .72, ao: '#f2c14e', vay: '#e07b39', toc: 'haibim', do: 'dam', xoe: 1, giay: '#c0392b' }, 'cuoi'],
    ['ong_cu_ben_song', 'Ông cụ bên sông', { da: '#f6dfc6', ao: '#6b7a5a', quan: '#4a4338', toc: 'hoi', mau: '#c9c2b8', do: 'nut', ria: '#c9c2b8', giay: '#5a3a22' }, 'cuoi'],
    ['drone_giao_thuoc', 'Drone giao thuốc', { da: '#dfe6ee', ao: '#2f9e8f', quan: '#33414f', toc: 'anten', do: 'nut', drone: 1, giay: '#33414f' }, 'cuoi'],
  ]],
  ['TRINH THÁM · BẾN XE VALI', [
    ['co_gai_ve_que', 'Cô gái về quê', { nu: 1, ao: '#e0607a', quan: '#4f6fa3', toc: 'duoi', mau: '#3b2a24', do: 'hoodie', balo: '#f2c14e', giay: '#f4f4f0' }, 'cuoi'],
    ['nhan_vien_ben_xe', 'Nhân viên bến xe', { nu: 1, ao: '#2f6f8f', quan: '#26365a', toc: 'bob', mau: '#2b2226', do: 'nut', kinh: 1, giay: '#17171c' }, 'n'],
    ['thanh_nien_ao_den', 'Thanh niên áo đen', { ao: '#23242b', quan: '#2b2b33', toc: 'cua', mau: '#1d1816', do: 'hoodie', giay: '#17171c' }, 'n'],
    ['ba_ban_nuoc_ben_xe', 'Bà bán nước bến xe', { nu: 1, da: '#fbe9d6', ao: '#7a4a6b', quan: '#3a3340', toc: 'bui', mau: '#8a7f74', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
  ]],
  ['KỲ ẢO · CÂY ĐA ĐẦU LÀNG', [
    ['be_gai_goc_da', 'Bé gái dưới gốc đa', { nu: 1, be: .74, ao: '#e0607a', vay: '#f2c14e', toc: 'haibim', do: 'dam', xoe: 1, giay: '#c0392b' }, 'cuoi'],
    ['ong_giu_cay', 'Ông lão giữ cây', { da: '#f6dfc6', ao: '#7a5a3a', quan: '#4a4338', toc: 'hoi', mau: '#e9e5dd', do: 'nut', ria: '#e9e5dd', gay: 1, giay: '#5a3a22' }, 'cuoi'],
    ['ky_su_cau_duong', 'Kỹ sư cầu đường', { nu: 1, ao: '#e07b39', quan: '#33414f', toc: 'duoi', mau: '#2b2226', do: 'tapde', td: '#f2c14e', giay: '#17171c' }, 'n'],
    ['truong_thon', 'Trưởng thôn', { da: '#f6dfc6', ao: '#3f6f8f', quan: '#3a3340', toc: 'nam', mau: '#4b4643', do: 'nut', giay: '#2b2b2b' }, 'n'],
  ]],
  ['TRINH THÁM · HỘP CƠM VĂN PHÒNG', [
    ['nhan_vien_ke_toan', 'Nhân viên kế toán văn phòng', { nu: 1, ao: '#7a5aa0', vay: '#33414f', toc: 'duoi', mau: '#2b2226', do: 'nut', giay: '#17171c' }, 'n'],
    ['nhan_vien_van_phong', 'Nhân viên văn phòng', { ao: '#f2c14e', quan: '#33414f', toc: 'nam', mau: '#2b2226', do: 'nut', giay: '#2b2b2b' }, 'n'],
    ['lao_cong_van_phong', 'Lao công văn phòng', { nu: 1, ao: '#5b8a72', quan: '#4a4338', toc: 'bob', mau: '#8d8780', do: 'tapde', td: '#c9d4dc', bung: 1.08, giay: '#3a3340' }, 'n'],
    ['bao_ve_ca_dem_vp', 'Bảo vệ ca đêm văn phòng', { ao: '#2f4a5a', quan: '#26303a', toc: 'mu', mau: '#8d8780', do: 'nut', ria: '#8d8780', bung: 1.1, giay: '#2b2b2b' }, 'cuoi'],
  ]],
  ['KINH DỊ · PHÒNG NHẠC TRƯỜNG', [
    ['giao_vien_am_nhac', 'Giáo viên âm nhạc', { nu: 1, ao: '#7a1f3a', vay: '#4a2436', toc: 'bob', mau: '#3b2a24', do: 'nut', khuyen: '#ffd24a', giay: '#17171c' }, 'cuoi'],
  ]],
  ['THANH MAI TRÚC MÃ · QUÁN CHÈ ĐẦU NGÕ', [
    ['co_giao_tre', 'Cô giáo trẻ', { nu: 1, ao: '#e08ab0', vay: '#7a3a5a', toc: 'dai', mau: '#3b2a24', do: 'nut', kinh: 1, khuyen: '#ffd24a', giay: '#7a2a44' }, 'cuoi'],
    ['thanh_nien_di_lam_xa', 'Thanh niên đi làm xa mới về', { ao: '#2f6f8f', quan: '#33414f', toc: 'nam', mau: '#2a2320', do: 'hoodie', balo: '#e07b39', giay: '#f4f4f0' }, 'cuoi'],
    ['ba_ban_che', 'Bà bán chè đầu ngõ', { nu: 1, da: '#fbe9d6', ao: '#8c4f6b', quan: '#3a3340', toc: 'bui', mau: '#c9c2b8', do: 'tapde', td: '#fff3d6', giay: '#7a4a2a' }, 'cuoi'],
  ]],
  ['KHOA HỌC VIỄN TƯỞNG · TIỆM CẮT TÓC GƯƠNG THÔNG MINH', [
    ['co_gai_sap_phong_van', 'Cô gái trẻ sắp phỏng vấn xin việc', { nu: 1, ao: '#2f6fbf', quan: '#26365a', toc: 'duoi', mau: '#211a18', do: 'nut', khuyen: '#ffd24a', giay: '#f4f4f0' }, 'cuoi'],
    ['co_gai_toc_ngang_vai', 'Cô gái trẻ tóc ngang vai', { nu: 1, ao: '#2f6fbf', quan: '#26365a', toc: 'bob', mau: '#211a18', do: 'nut', khuyen: '#ffd24a', giay: '#f4f4f0' }, 'cuoi'],
    ['co_gai_toc_ngang_vai_kep_hoa', 'Cô gái trẻ tóc ngang vai kẹp hoa cúc', { nu: 1, ao: '#2f6fbf', quan: '#26365a', toc: 'bob', mau: '#211a18', do: 'nut', khuyen: '#ffd24a', kep_hoa: 1, giay: '#f4f4f0' }, 'cuoi'],
    ['tho_cat_toc_tre', 'Thợ cắt tóc trẻ chủ tiệm nhỏ', { ao: '#2f9e8f', quan: '#33414f', toc: 'roi', mau: '#2a2320', do: 'tapde', td: '#26365a', giay: '#2b2b2b' }, 'cuoi'],
    ['me_cua_vy', 'Mẹ của Vy', { nu: 1, da: '#fbe9d6', ao: '#c65b6b', quan: '#3a3340', toc: 'bui', mau: '#8a7f74', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
  ]],
  ['ĐỜI THƯỜNG · XÓM TRỌ BÌNH NƯỚC', [
    ['sinh_vien_nam_cuoi_on_thi', 'Sinh viên năm cuối ôn thi', { nu: 1, ao: '#d95f7e', quan: '#33414f', toc: 'duoi', mau: '#2b2226', do: 'nut', kinh: 1, giay: '#f4f4f0' }, 'cuoi'],
    ['thanh_nien_phong_doi_dien', 'Thanh niên đi làm ở phòng đối diện', { ao: '#2f7a5c', quan: '#3a3f4a', toc: 'cua', mau: '#2a2320', do: 'nut', giay: '#2b2b2b' }, 'cuoi'],
    ['bac_bao_ve_ca_dem_xom_tro', 'Bác bảo vệ ca đêm xóm trọ', { da: '#f6dfc6', ao: '#2f5a8c', quan: '#26365a', toc: 'mu', mau: '#8d8780', do: 'nut', ria: '#8d8780', bung: 1.05, giay: '#17171c' }, 'cuoi'],
  ]],
  ['TRINH THÁM · THƯ VIỆN XÓM', [
    ['thu_thu_tre_xom', 'Thủ thư trẻ thư viện xóm', { nu: 1, ao: '#2f8f7a', quan: '#33414f', toc: 'duoi', mau: '#2b2226', do: 'nut', kinh: 1, giay: '#f4f4f0' }, 'cuoi'],
    ['hoc_sinh_doc_sach', 'Học sinh hay đọc sách ở thư viện', { ao: '#2f62b0', quan: '#3a3f4a', toc: 'cua', mau: '#2a2320', do: 'nut', balo: '#e07b39', giay: '#f4f4f0' }, 'cuoi'],
    ['hoc_sinh_muon_sach', 'Học sinh mượn sách cuối cùng', { nu: 1, ao: '#e0607a', quan: '#4f6fa3', toc: 'duoi', mau: '#33241e', do: 'nut', balo: '#f2c14e', giay: '#ffffff' }, 'cuoi'],
  ]],
  ['KỲ ẢO · ĐÈN LỒNG PHỐ CỔ', [
    ['be_gai_pho_co', 'Bé gái phố cổ làm đèn lồng', { nu: 1, be: .74, ao: '#2f8f7a', vay: '#f2c14e', toc: 'haibim', mau: '#2b2226', do: 'dam', xoe: 1, tui_vai: '#c65b6b', giay: '#c0392b' }, 'cuoi'],
    ['me_pho_co', 'Mẹ ở phố cổ đêm rằm', { nu: 1, da: '#fbe9d6', ao: '#c65b6b', quan: '#3a3340', toc: 'bui', mau: '#3b2a24', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
    ['cu_gia_cuoi_ngo', 'Cụ già hàng xóm cuối ngõ phố cổ', { da: '#f6dfc6', ao: '#6b7a5a', quan: '#4a4338', toc: 'hoi', mau: '#e9e5dd', do: 'nut', ria: '#e9e5dd', gay: 1, giay: '#5a3a22' }, 'cuoi'],
  ]],
  ['KINH DỊ · PHÒNG GIẶT 24 GIỜ', [
    ['sinh_vien_chung_cu_giat_dem', 'Sinh viên chung cư giặt đồ rạng sáng', { ao: '#3f6f8f', quan: '#33414f', toc: 'roi', mau: '#211a18', do: 'hoodie', giay: '#f4f4f0' }, 'cuoi'],
    ['bao_ve_chung_cu_ca_dem', 'Bảo vệ chung cư ca đêm', { da: '#f6dfc6', ao: '#2f5a8c', quan: '#26365a', toc: 'mu', mau: '#8d8780', do: 'nut', ria: '#8d8780', bung: 1.08, giay: '#17171c' }, 'cuoi'],
    ['chu_phong_giat', 'Chủ phòng giặt tự phục vụ 24 giờ', { nu: 1, da: '#fbe9d6', ao: '#c65b6b', quan: '#33414f', toc: 'bui', mau: '#2b2226', do: 'tapde', td: '#175c5a', giay: '#2b2b2b' }, 'cuoi'],
  ]],
  ['THI CỬ · LỚP TRƯỞNG VÀ ĐỒ DÙNG CHUNG', [
    ['lop_truong', 'Lớp trưởng', { nu: 1, ao: '#ffffff', vay: '#2b3a55', toc: 'duoi', mau: '#2a2320', do: 'nut', balo: '#2f62b0', giay: '#17171c' }, 'cuoi'],
    ['ban_cung_nhom_thi', 'Bạn cùng nhóm thi vẽ thuyết trình', { ao: '#ffffff', quan: '#2b3a55', toc: 'nam', mau: '#1d1816', do: 'nut', balo: '#e07b39', giay: '#17171c' }, 'cuoi'],
    ['ban_truc_nhat', 'Bạn trực nhật đổi ca', { nu: 1, ao: '#ffffff', vay: '#3a4a3a', toc: 'bob', mau: '#3b2a24', do: 'nut', balo: '#e0607a', giay: '#17171c' }, 'cuoi'],
    ['giao_vien_chu_nhiem', 'Giáo viên chủ nhiệm', { nu: 1, ao: '#175c5a', vay: '#134a48', toc: 'bui', mau: '#2b2226', do: 'nut', kinh: 1, giay: '#17171c' }, 'cuoi'],
  ]],
  ['CHUNG CƯ · THANG MÁY NHẬN DIỆN', [
    ['ong_cu_tang_bay', 'Ông cụ ở tầng bảy', { da: '#f6dfc6', ao: '#7a5a3c', quan: '#3f352c', toc: 'hoi', mau: '#d8d3cb', do: 'nut', rau: 1, kinh: 1, giay: '#5a4632' }, 'cuoi'],
    ['cu_dan_tre_chung_cu_sang', 'Cư dân trẻ chung cư sáng', { nu: 1, ao: '#2f8f7a', quan: '#26365a', toc: 'duoi', mau: '#2a2320', do: 'nut', balo: '#e07b39', giay: '#f4f4f0' }, 'cuoi'],
    ['bao_ve_chung_cu_ca_sang', 'Bảo vệ chung cư ca sáng', { ao: '#2f5a8c', quan: '#26365a', toc: 'mu', mau: '#2a2320', do: 'nut', bung: 1.08, giay: '#17171c' }, 'cuoi'],
    ['ba_gia_vien_duong_lao', 'Bạn già viện dưỡng lão', { nu: 1, da: '#f6dfc6', ao: '#8c4f8f', vay: '#5a3a5e', toc: 'bui', mau: '#d8d3cb', do: 'hoa', kinh: 1, giay: '#5a4632' }, 'cuoi'],
  ]],
  ['KỲ ẢO NHẸ · KÊNH QUÊ THUYỀN GIẤY', [
    ['co_gai_ban_hoa_sen_ven_kenh', 'Cô gái bán hoa sen ven kênh', { nu: 1, ao: '#e08ab0', quan: '#3a5a4a', toc: 'duoi', mau: '#3b2a24', do: 'hoa', giay: '#7a4a2a' }, 'cuoi'],
    ['thanh_nien_vot_rac_kenh', 'Thanh niên vớt rác trên kênh', { ao: '#2f6fbf', quan: '#33414f', toc: 'mu', mau: '#e07b39', do: 'nut', bung: 1.05, giay: '#17171c' }, 'cuoi'],
    ['ba_cu_cuoi_kenh', 'Bà cụ sống cuối kênh', { nu: 1, da: '#fbe9d6', ao: '#7a4a6b', vay: '#4a3a5e', toc: 'bui', mau: '#d8d3cb', do: 'hoa', kinh: 1, gay: 1, giay: '#5a4632' }, 'cuoi'],
    ['be_gai_dau_kenh', 'Bé gái sống đầu kênh', { nu: 1, be: .72, ao: '#7ec8e3', vay: '#f2c14e', toc: 'haibim', mau: '#2b2226', do: 'dam', xoe: 1, balo: '#2f8f7a', giay: '#c0392b' }, 'cuoi'],
  ]],
  ['ĐỜI THƯỜNG · TIỆM SỬA XE CHỢ SÁNG', [
    ['co_tho_sua_xe_tre_dau_hem', 'Cô thợ sửa xe trẻ ở tiệm đầu hẻm', { nu: 1, ao: '#2f7a8c', quan: '#33414f', toc: 'duoi', mau: '#2b2226', do: 'tapde', td: '#5a4632', giay: '#2b2b2b' }, 'cuoi'],
    ['anh_giao_hang_cho_sang', 'Anh giao hàng hay ghé tiệm bơm xe', { ao: '#e07b39', quan: '#3a3f4a', toc: 'mu', mau: '#2f62b0', do: 'nut', bung: 1.05, giay: '#17171c' }, 'cuoi'],
    ['chu_tiem_sua_xe_dau_hem', 'Chủ tiệm sửa xe đầu hẻm', { da: '#f6dfc6', ao: '#5a6b4a', quan: '#3a3340', toc: 'hoi', mau: '#a9a59d', do: 'nut', ria: '#a9a59d', bung: 1.12, giay: '#5a4632' }, 'cuoi'],
    ['nguoi_ban_xoi_bap_dau_cho', 'Người bán xôi bắp đầu chợ', { nu: 1, ao: '#c65b3a', quan: '#4a3a5e', toc: 'bui', mau: '#3b2a24', do: 'tapde', td: '#fff3d6', giay: '#7a4a2a' }, 'cuoi'],
  ]],
  ['KỲ ẢO · LÒ BÁNH MÌ', [
    ['tho_lam_banh_mi_tre', 'Thợ làm bánh mì trẻ ở lò bánh đầu phố', { nu: 1, ao: '#f3e2c2', quan: '#7a4a2a', toc: 'bui', mau: '#3b2a24', do: 'tapde', td: '#c65b3a', giay: '#5a3d1e' }, 'cuoi'],
    ['anh_giao_bot_mi', 'Anh giao bột mì mỗi sáng', { ao: '#2f8f7a', quan: '#3a3f4a', toc: 'mu', mau: '#c65b3a', do: 'nut', bung: 1.05, giay: '#17171c' }, 'cuoi'],
    ['chu_lo_banh_mi', 'Chủ lò bánh mì đầu phố', { da: '#f6dfc6', ao: '#8a6a3a', quan: '#4a3a2a', toc: 'hoi', mau: '#c9c2b8', do: 'tapde', td: '#fff3d6', ria: '#c9c2b8', bung: 1.12, giay: '#5a4632' }, 'cuoi'],
    ['rong_nho_giu_lua', 'Rồng nhỏ giữ lửa trong ống khói', { da: '#ffb27a', ao: '#e07b39', quan: '#e07b39', toc: 'sung_rong', do: 'nut', rong: 1, be: .75, giay: '#e07b39' }, 'cuoi'],
  ]],
  ['KHOA HỌC VIỄN TƯỞNG · TRẠM THU TÍN HIỆU', [
    ['ky_thuat_vien_tram_thu', 'Kỹ thuật viên trẻ ở trạm thu tín hiệu trên đồi', { ao: '#2b4a7a', quan: '#2a2f3a', toc: 'nam', mau: '#1c1c22', do: 'hoodie', kinh: 1, giay: '#17171c' }, 'cuoi'],
    ['nha_thien_van_tre', 'Nhà thiên văn trẻ phụ trách lịch vệ tinh', { nu: 1, ao: '#6b4a8f', quan: '#33414f', toc: 'duoi', mau: '#241a2e', do: 'nut', kinh: 1, giay: '#3a2a4a' }, 'cuoi'],
    ['truong_tram_thu_tin_hieu', 'Trưởng trạm thu tín hiệu từng phóng vệ tinh Mắt Sao', { da: '#f6dfc6', ao: '#4a5a4a', quan: '#3a3a32', toc: 'hoi', mau: '#c9c2b8', do: 'vest', ria: '#c9c2b8', kinh: 1, bung: 1.08, giay: '#2e2a24' }, 'cuoi'],
  ]],
  ['THANH MAI TRÚC MÃ · BẾN PHÀ QUÊ', [
    ['co_gai_ban_nha_cu_ba_ngoai', 'Cô gái về quê bán căn nhà cũ của bà ngoại', { nu: 1, ao: '#d46a4a', quan: '#3a4a5c', toc: 'duoi', mau: '#2e2118', do: 'nut', giay: '#5a3d1e' }, 'cuoi'],
    ['ban_thuo_nho_lai_pha', 'Bạn thuở nhỏ lái phà ở bến quê', { ao: '#2f7a5a', quan: '#4a4232', toc: 'mu', mau: '#8a6a3a', do: 'nut', bung: 1.04, giay: '#3a2c1e' }, 'cuoi'],
    ['hang_xom_gia_nha_cu', 'Hàng xóm già cạnh nhà cũ của bà ngoại', { da: '#f6dfc6', ao: '#7a5a3a', quan: '#3a3a32', toc: 'hoi', mau: '#c9c2b8', do: 'vest', ria: '#c9c2b8', bung: 1.08, giay: '#2e2a24' }, 'cuoi'],
  ]],
  ['CỔ TRANG · XUYÊN KHÔNG', [
    ['hoang_de', 'Hoàng đế', { ao: '#e8b42e', vay: '#e8b42e', vien: '#a8201e', toc: 'vua', do: 'bao', theu: '#a8201e', ria: '#1d1816', rau2: 1 }, 'lanh'],
    ['hoang_hau', 'Hoàng hậu', { nu: 1, son: '#b3162a', ao: '#b01f2e', vay: '#b01f2e', vien: '#e8b42e', toc: 'phuong', do: 'bao', theu: '#e8b42e' }, 'vua'],
    ['vuong_gia', 'Vương gia lạnh lùng', { ao: '#262b4a', vay: '#262b4a', vien: '#9fb2d8', toc: 'dai_nam', do: 'bao' }, 'lanh'],
    ['tieu_thu', 'Tiểu thư xuyên không', { nu: 1, son: '#e0607a', ao: '#bfe0d2', vay: '#eaf5ee', vien: '#6fb39a', toc: 'co_nu', do: 'bao' }, 'soc'],
    ['quy_phi', 'Quý phi độc ác', { nu: 1, son: '#8a1030', ao: '#7a3a8c', vay: '#7a3a8c', vien: '#f0c0e0', toc: 'phuong', do: 'bao', bac: 1 }, 'gian'],
    ['cung_nu', 'Cung nữ', { nu: 1, ao: '#f0a9a0', vay: '#f7d9cf', vien: '#c65a5a', toc: 'haibui', do: 'bao' }, 'thuong'],
    ['thai_giam', 'Thái giám', { ao: '#3c5f6e', vay: '#3c5f6e', vien: '#1c2a32', toc: 'mu_quan', do: 'bao' }, 'cuoi'],
    ['tuong_quan', 'Tướng quân', { ao: '#8d99a8', vay: '#8f2a2a', vien: '#c9d2dc', toc: 'mu_tru', do: 'giap', choang: '#a8201e', to: 1.1 }, 'gian'],
    ['thai_tu', 'Thái tử', { ao: '#f1ead6', vay: '#f1ead6', vien: '#c79a2e', toc: 'bui_nam', do: 'bao', theu: '#c79a2e' }, 'vua'],
  ]],
];
KHO.forEach(([, L]) => L.forEach(([ma, ten, c, e]) => { AI[ma] = { da: '#fdf3e6', giay: '#17171c', ...c, ten, e }; if (AI[ma].tay === undefined) AI[ma].tay = c.tay0 ? 0 : c.do === 'tapde' ? c.ao : c.ao; }));

const _ts = tocSau, _tt = tocTruoc, _mat = mat, _ng = nguoi;
const M = (c, d) => c.mau || d;
tocSau = function (g, k, c = {}) {
  _ts(g, k, c); const m = M(c, '#211a18');
  if (c.voan) duong(g, 'M-120 -90C-190 40 -200 250 -170 330L170 330C200 250 190 40 120 -90Z', 'rgba(255,255,255,.78)', 6);
  if (k === 'dai' || k === 'co_nu' || k === 'dai_nam') duong(g, 'M-126 -40C-160 70 -150 170 -126 222L126 222C150 170 160 70 126 -40Z', m, 7);
  if (k === 'xoan') duong(g, 'M-122 -40C-176 0 -150 40 -168 80C-184 120 -146 140 -160 180C-150 214 -110 206 -92 190L92 190C110 206 150 214 160 180C146 140 184 120 168 80C150 40 176 0 122 -40Z', m, 7);
  if (k === 'duoi') duong(g, 'M-90 -100C-190 -130 -214 -20 -186 70C-172 30 -150 0 -112 -30Z', m, 7);
  if (k === 'bob' ) duong(g, 'M-124 -40C-152 40 -146 90 -122 112L122 112C146 90 152 40 124 -40Z', m, 7);
  if (k === 'haibim') [-1, 1].forEach(s => { duong(g, `M${s * 112} -20C${s * 176} 10 ${s * 170} 80 ${s * 150} 130C${s * 128} 110 ${s * 116} 60 ${s * 104} 20Z`, m, 7); elip(g, s * 134, 0, 13, 13, '#e0607a', 5); });
  if (k === 'haibui') [-1, 1].forEach(s => elip(g, s * 84, -132, 38, 38, m, 7));
  if (k === 'phuong') { duong(g, 'M-126 -40C-150 40 -140 90 -112 110L112 110C140 90 150 40 126 -40Z', m, 7); elip(g, 0, -150, 74, 56, m, 7); }
  if (k === 'trum') duong(g, 'M-150 110C-184 -110 -80 -176 0 -186C80 -176 184 -110 150 110Z', '#2a2a32', 8);
};
const maiNu = (g, m) => { duong(g, 'M-130 14C-150 -104 -80 -150 0 -146C82 -148 150 -104 130 14C120 -26 92 -60 34 -100C4 -64 -78 -52 -106 -34C-118 -18 -122 0 -130 14Z', m, 6); co(g, -76, -92, -36, -122, 16, -122, 6, 'rgba(255,255,255,.28)'); };
tocTruoc = function (g, k, c = {}) {
  const m = M(c, '#211a18'); if (['vuot', 'bui', 'hoi', 'troc', 'non'].includes(k)) { _tt(g, k, c); }
  if (k === 'nam') { if (c.mau) { duong(g, 'M-130 6C-150 -110 -80 -152 4 -148C92 -148 146 -100 128 6C118 -10 112 -34 108 -52L-100 -50C-112 -32 -118 -12 -130 6Z', m, 6); co(g, -60, -48, -40, -80, -16, -100, 6, '#6d5f57'); co(g, 30, -50, 48, -78, 66, -92, 6, '#6d5f57'); } else _tt(g, k); }
  if (k === 'nguoc') { duong(g, 'M-128 -6C-146 -120 -70 -164 10 -160C92 -160 146 -110 128 -6C118 -44 100 -84 70 -98C20 -84 -50 -84 -86 -92C-104 -72 -118 -40 -128 -6Z', m, 6);[-70, -30, 12, 52].forEach(x => co(g, x, -92, x - 8, -126, x + 14, -150, 5, 'rgba(255,255,255,.3)')); }
  if (k === 'roi') { duong(g, 'M-130 0C-160 -100 -96 -150 -60 -146C-50 -176 -10 -180 4 -158C34 -182 74 -168 74 -146C130 -140 150 -70 128 -4C112 -20 110 -44 98 -60C86 -46 70 -46 58 -72C44 -48 14 -44 -4 -74C-20 -44 -50 -40 -62 -66C-80 -40 -104 -42 -110 -20Z', m, 6); co(g, -60, -110, -30, -134, 0, -128, 6, 'rgba(255,255,255,.4)'); }
  if (k === 'cua') { duong(g, 'M-124 -26C-126 -108 -66 -138 0 -138C70 -138 126 -108 122 -26C112 -70 80 -96 0 -98C-80 -96 -112 -70 -124 -26Z', '#2b2624', 6); }
  if (['dai', 'xoan', 'duoi', 'haibim', 'haibui', 'co_nu', 'phuong'].includes(k)) maiNu(g, m);
  if (k === 'bob') { duong(g, 'M-132 60C-156 -100 -84 -150 0 -146C84 -150 156 -100 132 60C116 40 112 0 104 -46L-100 -46C-112 0 -116 40 -132 60Z', m, 6);[-54, -10, 40].forEach(x => co(g, x, -46, x + 4, -74, x + 14, -96, 5, 'rgba(255,255,255,.25)')); }
  if (k === 'bui_nam' || k === 'dai_nam') { elip(g, 0, -164, 34, 34, m, 7); duong(g, 'M-128 0C-146 -110 -70 -150 0 -146C76 -150 146 -110 128 0C116 -40 96 -84 40 -96L0 -84L-40 -96C-96 -84 -116 -40 -128 0Z', m, 6); duong(g, 'M-26 -150h52v-20h-52z', c.vien || '#c79a2e', 5); if (k === 'dai_nam') [-1, 1].forEach(s => duong(g, `M${s * 118} -40C${s * 138} 30 ${s * 132} 90 ${s * 124} 140C${s * 108} 100 ${s * 110} 30 ${s * 104} -40Z`, m, 6)); }
  if (k === 'co_nu') { elip(g, -40, -158, 32, 26, m, 7, -.3); elip(g, 40, -158, 32, 26, m, 7, .3); [[-62, -118], [62, -118]].forEach(([x, y]) => { for (let i = 0; i < 5; i++) elip(g, x + Math.cos(i * 1.257) * 11, y + Math.sin(i * 1.257) * 11, 8, 8, '#f7a8b8', 3); elip(g, x, y, 6, 6, '#ffd93b'); }); }
  if (k === 'haibui') [-1, 1].forEach(s => elip(g, s * 84, -108, 10, 10, '#c65a5a', 4));
  if (k === 'phuong') { const v = c.bac ? '#dfe3ee' : '#ffcf33', r = c.bac ? '#b06ad0' : '#d3222f'; duong(g, 'M-96 -116L-112 -176L-62 -150L-34 -206L0 -160L34 -206L62 -150L112 -176L96 -116Q0 -142 -96 -116Z', v, 6); [-62, 0, 62].forEach(x => elip(g, x, -142, 9, 9, r, 4)); [-1, 1].forEach(s => { g.lineWidth = 4; g.strokeStyle = v; g.beginPath(); g.moveTo(s * 104, -120); g.lineTo(s * 142, -40); g.stroke(); elip(g, s * 142, -34, 8, 11, r, 4); }); }
  if (k === 'vua') { duong(g, 'M-128 -4C-140 -80 -110 -120 -90 -126L90 -126C110 -120 140 -80 128 -4C114 -50 100 -86 80 -92L-80 -92C-100 -86 -114 -50 -128 -4Z', m, 6); duong(g, 'M-84 -108L-70 -176L70 -176L84 -108Z', '#ffcf33', 7); elip(g, 0, -140, 14, 14, '#d3222f', 5); duong(g, 'M-150 -196L150 -196L138 -172L-138 -172Z', '#17130f', 6); for (let i = 0; i < 7; i++) { const x = -126 + i * 42; g.lineWidth = 3; g.strokeStyle = '#ffcf33'; g.beginPath(); g.moveTo(x, -172); g.lineTo(x, -128); g.stroke(); for (let j = 0; j < 3; j++) elip(g, x, -162 + j * 16, 5, 5, j % 2 ? '#fff' : '#d3222f', 2); } }
  if (k === 'mu_quan') { duong(g, 'M-128 -44C-120 -80 -90 -96 0 -98C90 -96 120 -80 128 -44L118 -104L-118 -104Z', m, 6); duong(g, 'M-122 -84Q0 -118 122 -84L104 -186Q0 -204 -104 -186Z', '#1c2a32', 7); elip(g, 0, -136, 15, 15, '#4fc0a0', 5); }
  if (k === 'mu_tru') { duong(g, 'M-138 20C-156 -120 -70 -160 0 -160C70 -160 156 -120 138 20L108 6C112 -50 96 -76 60 -80L0 -62L-60 -80C-96 -76 -112 -50 -108 6Z', '#aab4c0', 8); duong(g, 'M-12 -158L0 -200L12 -158Z', '#e8b42e', 6); duong(g, 'M0 -196C40 -250 90 -230 96 -190C70 -206 40 -196 0 -186Z', '#d3222f', 6); elip(g, 0, -106, 14, 18, '#e8b42e', 5); }
  if (k === 'trum') duong(g, 'M-134 60C-160 -96 -80 -158 0 -162C80 -158 160 -96 134 60C120 -40 90 -78 0 -84C-90 -78 -120 -40 -134 60Z', '#2a2a32', 8);
  if (k === 'mu') { duong(g, 'M-124 -20C-124 -60 -112 -78 -100 -84L100 -84C112 -78 124 -60 124 -20L108 -70L-108 -70Z', '#2a2320', 5); duong(g, 'M-122 -74Q-128 -160 0 -166Q128 -160 122 -74Z', '#26365a', 7); duong(g, 'M-116 -78Q20 -104 150 -62Q90 -50 -116 -62Z', '#17203a', 6); elip(g, 8, -124, 17, 17, '#ffcf33', 5); }
  if (k === 'anten') { duong(g, 'M-128 -30C-140 -110 -80 -150 0 -150C80 -150 140 -110 128 -30C118 -70 96 -104 40 -112L0 -102L-40 -112C-96 -104 -118 -70 -128 -30Z', '#aebccb', 7); duong(g, 'M0 -148L0 -208', 0, 10, '#5a6b7d'); elip(g, 0, -220, 17, 17, '#ffcf33', 6); [-1, 1].forEach(s => duong(g, `M${s * 126} -52h${s * 26}v64h${-s * 26}z`, '#8fa3b8', 7)); }
  if (c.muyta) { duong(g, 'M-66 -116L-54 -170Q0 -184 54 -170L66 -116Q0 -134 -66 -116Z', '#fff', 6); g.fillStyle = '#d3222f'; g.fillRect(-6, -164, 12, 34); g.fillRect(-17, -153, 34, 12); }
  if (c.kep_hoa) { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; elip(g, 112 + Math.cos(a) * 26, -64 + Math.sin(a) * 26, 17, 12, '#ffffff', 4, a); } elip(g, 112, -64, 17, 17, '#ffd93b', 5); }
  if (c.voan) { duong(g, 'M-72 -120Q0 -158 72 -120L58 -150L34 -138L0 -168L-34 -138L-58 -150Z', '#eef3f8', 5); [-34, 0, 34].forEach(x => elip(g, x, -138, 5, 5, '#8fd0f5', 2)); }
};
mat = function (g, e, m, c, t) {
  const L = { x: -26, y: -12 }, R = { x: 62, y: -12 };
  if (c.robot) { g.save(); g.translate(20, 6); duong(g, 'M-92 -58h184v104q0 22 -22 22h-140q-22 0 -22 -22z', '#26365a', 8); const mau = e === 'khoc' || e === 'thuong' ? '#8fd0f5' : e === 'soc' ? '#ffcf33' : '#5ff2c8'; for (const x of [-46, 42]) { elip(g, x, -18, e === 'soc' ? 21 : 17, e === 'soc' ? 21 : 13, mau, 5); elip(g, x - 5, -24, 5, 5, '#fff'); } if (m >= .12) { for (let i = -3; i <= 3; i++) { const h = 6 + 16 * Math.abs(Math.sin(t * 12 + i)); g.fillStyle = mau; g.fillRect(i * 15 - 4, 38 - h / 2, 8, h); } } else co(g, -24, 40, 4, e === 'khoc' ? 28 : 54, 32, 40, 8, mau); g.restore(); return; }
  if (e === 'lanh' && !c.kinhden) { // lạnh lùng
    g.save(); g.translate(20, 6); for (const p of [{ x: -46, y: -16 }, { x: 42, y: -16 }]) { g.save(); g.beginPath(); g.rect(p.x - 40, p.y - 8, 80, 40); g.clip(); elip(g, p.x, p.y, 27, 19, '#fff', 6); elip(g, p.x + 2, p.y + 2, 11, 12, DEN); elip(g, p.x - 2, p.y - 2, 3.5, 3.5, '#fff'); g.restore(); co(g, p.x - 32, p.y - 5, p.x, p.y - 14, p.x + 32, p.y - 5, 10); } co(g, -82, -56, -50, -58, -16, -38, 16); co(g, 80, -56, 48, -58, 14, -38, 16); co(g, 4, 2, 20, 26, 2, 30, 7); if (m < .12) co(g, -18, 62, 6, 58, 30, 62, 9); g.restore(); if (m >= .12) _mieng(g, m); 
  } else if (e === 'khoc' || e === 'yeu' ) {
    g.save(); g.translate(20, 6); const y = e === 'yeu'; for (const x of [-46, 42]) { elip(g, x, -18, 27, 30, '#fff', 6); elip(g, x + 2, -14, 18, 21, DEN); elip(g, x - 5, -23, 7, 8, '#fff'); elip(g, x + 8, -6, 4, 4, '#fff'); if (!y) { duong(g, `M${x - 14} 14C${x - 18} 50 ${x - 14} 84 ${x - 12} 100L${x + 10} 100C${x + 12} 80 ${x + 14} 44 ${x + 12} 14Z`, '#8fd0f5', 4); } } if (y) { co(g, -76, -62, -48, -76, -20, -64, 9); co(g, 18, -64, 44, -76, 72, -62, 9); } else { co(g, -80, -46, -50, -72, -20, -74, 11); co(g, 18, -74, 46, -72, 76, -46, 11); } co(g, 4, 4, 18, 24, 2, 28, 6); if (m < .12) y ? co(g, -16, 54, 6, 74, 28, 54, 8) : co(g, -20, 68, 6, 46, 32, 68, 9); g.globalAlpha = .45; elip(g, -76, 26, 20, 12, '#f08a7c'); elip(g, 74, 26, 20, 12, '#f08a7c'); g.globalAlpha = 1; g.restore(); if (m >= .12) _mieng(g, m);
  } else _mat(g, e, m, c, t);
  if (c.nu && !['cuoi'].includes(e)) { for (const [x, s] of [[-26, -1], [62, 1]]) { co(g, x + s * 24, -18, x + s * 34, -24, x + s * 44, -38, 8); co(g, x + s * 26, -10, x + s * 38, -12, x + s * 46, -22, 7); } }
  if (c.son && m < .12 && ['lanh', 'n', 'vua', 'thuong'].includes(e)) { const v = e === 'vua' ? 4 : 0; duong(g, `M8 ${68 - v}Q18 ${60 - v} 26 ${65 - v}Q34 ${60 - v} 44 ${66 - v * 2}Q26 ${82 - v} 8 ${68 - v}Z`, c.son, 3); }
  if (c.khau) { duong(g, 'M-104 22Q20 6 122 20L100 84Q20 128 -76 92Z', '#2a2a32', 7); co(g, -60, 46, 20, 34, 96, 44, 5, '#4a4a55'); }
  if (c.ria) duong(g, 'M-22 50C-4 34 14 38 24 44C34 38 52 34 70 50C52 54 38 52 24 50C10 52 -4 54 -22 50Z', c.ria, 4);
  if (c.seo) { co(g, 74, -62, 66, -30, 84, 30, 9, '#c2604f'); co(g, 64, -10, 74, -14, 86, -16, 5, '#c2604f'); }
};
function _mieng(g, m) { g.save(); g.translate(20, 6); const b = 6 + 28 * m; g.beginPath(); g.ellipse(6, 62, 27, b, 0, 0, TAU); g.fillStyle = '#5d1420'; g.fill(); g.save(); g.clip(); elip(g, 8, 62 + b * .95, 20, b * .6, '#e0616b'); g.fillStyle = '#fff'; g.fillRect(-21, 62 - b, 54, Math.min(9, b * .45)); g.restore(); g.beginPath(); g.ellipse(6, 62, 27, b, 0, 0, TAU); g.lineWidth = 6; g.strokeStyle = DEN; g.stroke(); g.restore(); }
function aoThem(g, c, bung) { // chạy khi đã cắt theo thân
  const V = c.vien || '#fff', cx = 6;
  if (c.do === 'vestmo') { duong(g, 'M-26 -224L6 -110L40 -224Z', c.so, 5); duong(g, 'M-10 -224L6 -180L24 -224Z', c.da, 4); duong(g, 'M6 -112L6 -70', 0, 5); co(g, -30, -214, -20, -160, 4, -112, 6); co(g, 44, -214, 34, -160, 8, -112, 6); }
  if (c.do === 'vestno') { duong(g, 'M-24 -224L6 -120L36 -224Z', '#fff', 5); duong(g, 'M6 -196L-16 -208L-16 -184ZM6 -196L28 -208L28 -184Z', '#17171c', 4); duong(g, 'M6 -120L6 -70', 0, 5); [-108, -92].forEach(y => elip(g, 16, y, 4, 4, '#e9c25a')); }
  if (c.do === 'tapde') { duong(g, 'M-16 -222L6 -198L28 -222', 0, 5); duong(g, 'M-34 -178L46 -178L56 -60L-46 -60Z', c.td, 6); duong(g, 'M-34 -178L-26 -222M46 -178L36 -222', 0, 7); duong(g, 'M-14 -132h40v30h-40z', 0, 4); }
  if (c.do === 'hoodie') { duong(g, 'M-50 -222Q6 -176 58 -222L50 -204Q6 -158 -42 -204Z', c.ao, 5); duong(g, 'M-6 -186L-8 -150', 0, 5, '#fff'); duong(g, 'M20 -186L22 -150', 0, 5, '#fff'); duong(g, 'M-30 -118L40 -118L52 -84L-42 -84Z', 0, 5); if (c.balo) { duong(g, 'M-46 -224L-52 -110', 0, 17); duong(g, 'M-46 -224L-52 -110', 0, 9, c.balo); duong(g, 'M54 -224L58 -110', 0, 17); duong(g, 'M54 -224L58 -110', 0, 9, c.balo); } }
  if (c.do === 'tau') { duong(g, 'M6 -222L6 -70', 0, 5); [-190, -160, -130, -100].forEach(y => duong(g, `M-10 ${y}h32`, 0, 6, '#e8b42e')); g.globalAlpha = .35; [[-34, -150], [44, -120], [-30, -100]].forEach(([x, y]) => { elip(g, x, y, 15, 15, '#e8b42e'); elip(g, x, y, 8, 8, c.ao); }); g.globalAlpha = 1; }
  if (c.do === 'blouse') { duong(g, 'M-20 -222L6 -150L32 -222Z', '#8fc4d8', 5); duong(g, 'M6 -150L6 -70', 0, 5); duong(g, 'M24 -130h28v26h-28z', 0, 4); duong(g, 'M-22 -214C-30 -150 -6 -140 -4 -124', 0, 6, '#33414f'); elip(g, -4, -118, 9, 9, '#aeb8c2', 4); }
  if (c.do === 'dam') { if (c.tay0) { duong(g, 'M-70 -230L-70 -178Q-30 -196 6 -172Q42 -196 76 -178L76 -230Z', c.da, 6); } else duong(g, 'M-24 -226Q6 -178 36 -226Z', c.da, 5); duong(g, 'M-70 -104Q6 -90 76 -104', 0, 9, 'rgba(0,0,0,.22)'); if (c.no) duong(g, 'M6 -166L-20 -180L-20 -152ZM6 -166L32 -180L32 -152Z', c.no, 5); }
  if (c.do === 'long') { duong(g, 'M-24 -226L6 -160L36 -226Z', c.da, 5); duong(g, 'M-24 -226L6 -160L36 -226', 0, 13, '#ffcf33'); duong(g, 'M6 -158L6 -100', 0, 4); elip(g, -34, -170, 9, 9, '#4fc0a0', 4); duong(g, 'M-70 -96Q6 -84 76 -96', 0, 8, '#ffcf33'); }
  if (c.do === 'linh') { duong(g, 'M-20 -222L6 -186L32 -222', 0, 6); duong(g, 'M6 -186L6 -70', 0, 5); [[-32, -164], [42, -164]].forEach(([x, y]) => duong(g, `M${x - 15} ${y}h30v26h-30z`, 0, 5)); ['#d3222f', '#ffcf33', '#5fa8d8'].forEach((m, i) => { g.fillStyle = m; g.fillRect(29 + i * 9, -182, 8, 10); }); duong(g, 'M-80 -100h170v18h-170z', '#17130f'); duong(g, 'M-6 -102h26v22h-26z', '#e8b42e', 4); }
  if (c.do === 'dai') { duong(g, 'M6 -222L6 -70', 0, 5, '#4a4a55'); duong(g, 'M-60 -212L58 -100', 0, 13, '#4a3a30'); duong(g, 'M-80 -100h170v16h-170z', '#4a3a30', 4); }
  if (c.do === 'bao') { duong(g, 'M-30 -230L10 -120L44 -230Z', '#fffdf6', 5); duong(g, 'M-36 -226L18 -104', 0, 20); duong(g, 'M-36 -226L18 -104', 0, 12, V); duong(g, 'M48 -226L4 -122', 0, 20); duong(g, 'M48 -226L4 -122', 0, 12, V); duong(g, 'M-90 -112h190v30h-190z', V, 5); elip(g, 6, -97, 10, 10, '#4fc0a0', 4); if (c.theu) [-46, 56].forEach(x => { elip(g, x, -150, 15, 15, c.theu, 3); elip(g, x, -150, 8, 8, c.ao, 2); }); }
  if (c.do === 'giap') { for (let y = -196; y < -80; y += 22) for (let x = -72 + ((y / 22) % 2 ? 11 : 0); x < 84; x += 22) duong(g, `M${x} ${y}h20v12q-10 12 -20 0z`, '#a5b0bd', 3); elip(g, 6, -158, 24, 24, '#e8b42e', 6); elip(g, 6, -158, 11, 11, '#a8201e', 4); duong(g, 'M-90 -104h190v22h-190z', '#6b2a1f', 5); }
  if (c.ngoc) for (let i = 0; i < 9; i++) elip(g, -30 + i * 9, -204 + Math.sin(i / 8 * Math.PI) * 24, 6, 6, '#fff', 3);
}
// bản mở rộng của nguoi(): cùng cách gọi, thêm váy, áo choàng, đạo cụ, cỡ người
nguoi = function (g, ten, p) {
  const c = AI[ten];
  if (c.rong) { veRong(g, c, p); return; }
  if (c.ma) { veBong(g, c, p); return; }
  if (c.drone) { veDrone(g, c, p); return; }
  _ng(g, ten, { ...p, s: (p.s || 1) * (c.be || c.to || 1) });
  if (c.tui_vai) { const z = (p.s || 1) * (c.be || c.to || 1); g.save(); g.translate(p.x, p.y); g.scale(z * (p.lat ? -1 : 1), z);
    duong(g, 'M44 -214L-72 -118', 0, 17); duong(g, 'M44 -214L-72 -118', 0, 9, c.tui_vai);
    [['#e0607a', -112, -176, -.18], ['#2f9e8f', -88, -186, .06], ['#5fb8d8', -64, -174, .22]].forEach(([m, x, y, r]) => { g.save(); g.translate(x, y); g.rotate(r); duong(g, 'M-13 0h26v64h-26z', m, 5); g.restore(); });
    duong(g, 'M-132 -142Q-132 -156 -118 -156L-58 -156Q-44 -156 -44 -142L-48 -66Q-50 -52 -64 -52L-112 -52Q-126 -52 -128 -66Z', c.tui_vai, 7);
    duong(g, 'M-132 -142L-44 -142L-48 -108L-128 -108Z', 'rgba(255,246,220,.35)', 5);
    duong(g, 'M-88 -96l7 15l16 2l-12 11l3 16l-14 -8l-14 8l3 -16l-12 -11l16 -2Z', '#ffd93b', 4);
    g.restore(); }
};
// Rồng con: thân uốn sóng, cánh, sừng, đuôi, vuốt — không ép tay chân người. Gốc ở mặt đất, cao ~470.
function veRong(g, c, p) {
  const t = p.t || 0, s = (p.s || 1) * 1.02 * (c.be || 1), m = p.m || 0, e = p.e || 'cuoi';
  g.save(); g.translate(p.x, p.y);
  if (!p.bay) { g.globalAlpha = .28; elip(g, 0, 4, 110 * s, 15 * s, '#000'); g.globalAlpha = 1; }
  g.scale(s * (p.lat ? -1 : 1), s);
  const nhip = Math.sin(t * 2.6) * 6, vay = Math.sin(t * 5) * .16;
  // đuôi uốn
  co(g, -52, -70 + nhip * .4, -150, -36 + nhip, -196, -118 + nhip * 1.6, 44, c.ao);
  duong(g, `M-196 ${-118 + nhip * 1.6}l-34 -44l58 8l-24 36z`, '#f2c14e', 7);
  // cánh sau + cánh trước
  for (const [dx, mau, ph] of [[-34, '#57b8a6', 1], [18, '#8fe3d4', -1]]) {
    g.save(); g.translate(dx, -238 + nhip); g.rotate(-.5 + vay * ph);
    duong(g, 'M0 0C-96 -118 -176 -128 -224 -96C-178 -62 -196 -28 -150 -6C-186 4 -170 44 -118 34C-70 26 -26 16 0 0Z', mau, 8);
    co(g, -8, -4, -90, -70, -196, -88, 7, '#2f9e8f'); co(g, -8, 2, -76, -22, -140, -6, 6, '#2f9e8f');
    g.restore();
  }
  // thân uốn
  duong(g, `M-64 -18C-92 -110 -58 -196 -6 -252C34 -292 30 -338 66 -372L150 -318C104 -282 92 -238 96 -186C100 -112 78 -44 44 -14Q-10 8 -64 -18Z`, c.ao, 9);
  duong(g, `M-16 -34C-30 -112 -6 -188 34 -238C58 -268 62 -300 84 -326L122 -296C88 -262 76 -220 78 -172C80 -104 62 -50 34 -28Q6 -14 -16 -34Z`, '#eafaf3', 6);
  for (let i = 0; i < 5; i++) co(g, -2 + i * 4, -70 - i * 44 + nhip * .2, 30 + i * 5, -62 - i * 44, 62 + i * 2, -74 - i * 42, 6, '#bfe8d8');
  // vây lưng
  for (let i = 0; i < 4; i++) { const x = -44 + i * 16, y = -150 - i * 52 + nhip * .3; duong(g, `M${x} ${y}l-40 -18l16 44z`, '#f2c14e', 6); }
  // chân vuốt nhỏ
  for (const [x, y] of [[-34, -16], [52, -12]]) { duong(g, `M${x - 20} ${y - 42}h44l8 42h-60z`, c.ao, 8); [-16, 2, 20].forEach(dx => duong(g, `M${x + dx} ${y}l10 12l-20 2z`, '#fff6df', 5)); }
  // tay vuốt trước (điểm cầm đồ ở tay phải)
  const tp = p.tayP || [.22, .1], a = .55 + tp[0] * .55, hx = 74 + Math.sin(a) * 86, hy = -196 + Math.cos(a) * 86 + nhip * .4;
  co(g, 66, -208 + nhip * .4, 104, -196 + nhip * .4, hx, hy, 34, c.ao);
  [-14, 0, 14].forEach(dx => duong(g, `M${hx + dx} ${hy + 8}l8 18l-18 -2z`, '#fff6df', 5));
  co(g, 30, -216 + nhip * .4, -6, -190, -22, -140 + nhip * .5, 30, '#57b8a6');
  // đầu
  g.save(); g.translate(104, -356 + nhip); g.rotate((p.dau || 0) + Math.sin(t * 1.8) * .03);
  for (const sd of [-1, 1]) { duong(g, `M${sd * 34 - 8} -66C${sd * 58} -118 ${sd * 44} -150 ${sd * 20} -172C${sd * 52} -132 ${sd * 70} -104 ${sd * 66} -62Z`, '#f2c14e', 7); elip(g, sd * 78, -18, 20, 30, '#57b8a6', 7, sd * .5); }
  duong(g, 'M-72 -34C-78 -96 -34 -128 22 -124C78 -120 112 -84 106 -30C102 8 128 26 118 54C104 92 40 104 -8 88C-58 72 -68 18 -72 -34Z', c.da || '#7fd8c8', 9);
  duong(g, 'M28 34C62 22 112 30 118 54C104 92 40 104 -8 88C6 62 12 46 28 34Z', '#eafaf3', 6);
  elip(g, 88, 22, 10, 7, '#2f9e8f', 4); elip(g, 62, 16, 8, 6, '#2f9e8f', 4);
  // mắt theo cảm xúc
  const matY = -38;
  if (e === 'cuoi') { co(g, -44, matY + 8, -22, matY - 20, 0, matY + 8, 11); co(g, 26, matY + 8, 48, matY - 20, 70, matY + 8, 11); }
  else { const r = e === 'soc' ? 21 : 16; for (const x of [-22, 48]) { elip(g, x, matY, r + 6, r + 8, '#fff', 6); elip(g, x + 3, matY + 3, r * .55, r * .55, DEN); elip(g, x - 2, matY - 3, 4, 4, '#fff'); }
    if (e === 'gian') { co(g, -48, matY - 34, -22, matY - 22, 2, matY - 30, 12); co(g, 24, matY - 30, 48, matY - 22, 72, matY - 34, 12); }
    if (e === 'khoc' || e === 'thuong') { co(g, -46, matY - 26, -22, matY - 38, 0, matY - 34, 10); co(g, 26, matY - 34, 48, matY - 38, 70, matY - 26, 10); }
    if (e === 'khoc') for (const x of [-22, 48]) duong(g, `M${x - 8} ${matY + 22}C${x - 12} ${matY + 52} ${x - 8} ${matY + 76} ${x - 6} ${matY + 88}L${x + 8} ${matY + 88}C${x + 10} ${matY + 70} ${x + 10} ${matY + 44} ${x + 8} ${matY + 22}Z`, '#8fd0f5', 4);
  }
  g.globalAlpha = .45; elip(g, -48, 18, 18, 11, '#f08a7c'); g.globalAlpha = 1;
  // miệng + răng nanh, mở khi nói
  if (m >= .12) { const b = 8 + 26 * m; g.beginPath(); g.ellipse(52, 62, 34, b, 0, 0, TAU); g.fillStyle = '#5d1420'; g.fill(); g.lineWidth = 6; g.strokeStyle = DEN; g.stroke(); duong(g, `M30 ${62 - b + 4}l10 20l12 -18zM74 ${62 - b + 4}l8 18l12 -16z`, '#fff', 4); }
  else co(g, 22, e === 'khoc' || e === 'thuong' ? 76 : 58, 52, e === 'khoc' || e === 'thuong' ? 58 : 78, 86, e === 'khoc' || e === 'thuong' ? 76 : 54, 9);
  g.restore();
  if (p.cam) { g.save(); g.translate(hx, hy); p.cam(g, a); g.restore(); }
  if (p.camTruoc) { g.save(); g.translate(hx, hy); p.camTruoc(g, a, c); g.restore(); }
  g.restore();
}

// Thực thể bóng: thân khăn trắng lượn sóng, mắt đen, tay mờ — không ép chân người. Gốc ở mặt đất, cao ~470, lơ lửng nhẹ.
function veBong(g, c, p) {
  const t = p.t || 0, s = (p.s || 1) * 1.02, m = p.m || 0, e = p.e || 'lanh';
  g.save(); g.translate(p.x, p.y);
  g.globalAlpha = .3; elip(g, 0, 4, 92 * s, 13 * s, '#000'); g.globalAlpha = 1;
  g.scale(s * (p.lat ? -1 : 1), s);
  const troi = Math.sin(t * 1.9) * 12 - 16, song = Math.sin(t * 3.4) * 10;
  g.globalAlpha = .94;
  // tay mờ hai bên
  const tp = p.tayP || [.22, .1], a = .55 + tp[0] * .55, hx = 66 + Math.sin(a) * 92, hy = -212 + Math.cos(a) * 92 + troi;
  co(g, -58, -238 + troi, -128, -196 + troi + song, -142, -118 + troi, 40, '#cfdce9');
  co(g, 58, -238 + troi, 96, -224 + troi, hx, hy, 40, '#e6eef6');
  // thân khăn lượn sóng ở gấu
  duong(g, `M-96 ${-36 + troi}C-118 -170 -104 -300 -52 -372C-16 -420 52 -424 88 -374C132 -312 118 -170 96 ${-36 + troi}C72 ${-66 + troi + song} 48 ${-22 + troi - song} 24 ${-52 + troi}C2 ${-80 + troi + song} -22 ${-26 + troi} -46 ${-54 + troi}C-66 ${-78 + troi - song} -82 ${-30 + troi} -96 ${-36 + troi}Z`, '#eef3f8', 9);
  duong(g, `M-70 ${-120 + troi}C-84 -220 -70 -320 -34 -368C-58 -300 -56 -200 -44 ${-116 + troi}Z`, 'rgba(160,180,205,.35)', 0);
  // mắt đen theo cảm xúc
  const matY = -322 + troi;
  if (e === 'cuoi') { co(g, -62, matY + 10, -38, matY - 18, -14, matY + 10, 12, '#1c2432'); co(g, 14, matY + 10, 38, matY - 18, 62, matY + 10, 12, '#1c2432'); }
  else { const r = e === 'soc' ? 24 : 19; for (const x of [-38, 38]) { elip(g, x, matY, r * .72, r, '#141b28', 5); elip(g, x - 4, matY - 7, 4.5, 4.5, '#bfe0f2'); }
    if (e === 'gian' || e === 'lanh') { co(g, -64, matY - 38, -38, matY - 26, -12, matY - 34, 11, '#1c2432'); co(g, 12, matY - 34, 38, matY - 26, 64, matY - 38, 11, '#1c2432'); }
    if (e === 'khoc' || e === 'thuong') { co(g, -62, matY - 30, -38, matY - 42, -14, matY - 38, 10, '#1c2432'); co(g, 14, matY - 38, 38, matY - 42, 62, matY - 30, 10, '#1c2432'); }
    if (e === 'khoc') for (const x of [-38, 38]) duong(g, `M${x - 7} ${matY + 24}C${x - 11} ${matY + 54} ${x - 7} ${matY + 78} ${x - 5} ${matY + 90}L${x + 7} ${matY + 90}C${x + 9} ${matY + 70} ${x + 9} ${matY + 44} ${x + 7} ${matY + 24}Z`, '#8fd0f5', 4);
  }
  g.globalAlpha = .35; elip(g, -66, matY + 44, 17, 10, '#9fb8cc'); elip(g, 66, matY + 44, 17, 10, '#9fb8cc'); g.globalAlpha = .94;
  // miệng mở khi nói
  if (m >= .12) { const b = 8 + 30 * m; g.beginPath(); g.ellipse(0, matY + 66, 24, b, 0, 0, TAU); g.fillStyle = '#141b28'; g.fill(); g.lineWidth = 6; g.strokeStyle = DEN; g.stroke(); }
  else co(g, -24, matY + (e === 'khoc' || e === 'thuong' ? 80 : 58), 0, matY + (e === 'khoc' || e === 'thuong' ? 60 : 78), 24, matY + (e === 'khoc' || e === 'thuong' ? 80 : 58), 10, '#1c2432');
  g.globalAlpha = 1;
  if (p.cam) { g.save(); g.translate(hx, hy); p.cam(g, a); g.restore(); }
  if (p.camTruoc) { g.save(); g.translate(hx, hy); p.camTruoc(g, a, c); g.restore(); }
  g.restore();
}

// Drone giao hàng: thân bo tròn, 4 tay cánh quạt quay, mắt camera, đèn tín hiệu
// theo cảm xúc (lo = đỏ chớp pin yếu, cười = xanh), càng kẹp dưới bụng cầm đồ,
// lơ lửng trên mặt đất — không ép tay chân người. Gốc ở mặt đất, thân bay cao ~300.
function veDrone(g, c, p) {
  const t = p.t || 0, s = (p.s || 1) * 1.05, e = p.e || 'cuoi';
  g.save(); g.translate(p.x, p.y);
  g.globalAlpha = .3; elip(g, 0, 4, 120 * s, 16 * s, '#000'); g.globalAlpha = 1;
  g.scale(s * (p.lat ? -1 : 1), s);
  const troi = -372 + Math.sin(t * 2.4) * 14, nghieng = Math.sin(t * 1.7) * .05;
  g.translate(0, troi); g.rotate(nghieng);
  // 4 tay + cánh quạt quay (đĩa mờ + 2 cánh)
  for (const [dx, dy] of [[-150, -52], [150, -52], [-128, 26], [128, 26]]) {
    co(g, dx * .32, dy * .4, dx * .7, dy * .8, dx, dy, 22, '#33414f');
    elip(g, dx, dy - 8, 86, 15, 'rgba(200,220,235,.4)');
    const a = t * 34 + dx;
    co(g, dx - Math.cos(a) * 80, dy - 8 - Math.sin(a) * 11, dx, dy - 8, dx + Math.cos(a) * 80, dy - 8 + Math.sin(a) * 11, 11, '#5a6b7d');
    elip(g, dx, dy - 8, 15, 15, '#23283a', 5);
  }
  // thân bo tròn
  duong(g, 'M-118 -38Q-118 -96 0 -100Q118 -96 118 -38Q118 34 52 52L-52 52Q-118 34 -118 -38Z', '#f4f6f8', 10);
  duong(g, 'M-118 -38Q0 -66 118 -38L118 -8Q0 -36 -118 -8Z', '#2f9e8f', 7);
  // mắt camera giữa thân, nhìn theo cảm xúc
  elip(g, 0, 8, 40, 40, '#23283a', 8); elip(g, 0, 8, 24, 24, '#14546e', 5);
  elip(g, e === 'soc' ? 0 : 6, 0, 10, 10, '#bfeaff');
  // đèn tín hiệu: lo/thương = đỏ chớp (pin yếu), cười = xanh, sốc = vàng
  const den = e === 'cuoi' ? '#2fbf5f' : e === 'soc' ? '#ffcf33' : '#d3222f';
  const chop = e === 'cuoi' ? 1 : .35 + .65 * Math.abs(Math.sin(t * 5));
  for (const dx of [-88, 88]) { g.globalAlpha = .3 * chop; elip(g, dx, 30, 26, 26, den); g.globalAlpha = 1; elip(g, dx, 30, 13, 13, den, 5); }
  // càng kẹp dưới bụng: điểm cầm đồ
  const hx = 0, hy = 118;
  co(g, -34, 48, -30, 86, -14, hy - 6, 17, '#33414f'); co(g, 34, 48, 30, 86, 14, hy - 6, 17, '#33414f');
  duong(g, `M-26 ${hy - 14}h52v20h-52z`, '#23283a', 6);
  if (p.cam) { g.save(); g.translate(hx, hy + 6); p.cam(g, 0); g.restore(); }
  if (p.camTruoc) { g.save(); g.translate(hx, hy + 6); p.camTruoc(g, 0, c); g.restore(); }
  g.restore();
}
